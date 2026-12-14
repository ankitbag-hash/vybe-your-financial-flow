# Keeps the planner page's Content-Security-Policy in step with its inline boot script.
# The page has exactly one inline script (the boot loader). Browsers run it only if its sha256 hash is listed in the CSP,
# which is written in four places. Each build can change that script, so after every build this script:
#   1. hashes the boot script in the freshly built page,
#   2. keeps the hash of the version that is live now (from git HEAD) so pages cached mid-release still load,
#   3. replaces the older, no longer needed hash with the new one.
# If you skip this after a boot-script change, the live planner shows a blank page. Run: python3 tools/csp_fix.py
import base64, hashlib, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.normpath(os.path.join(HERE, '..'))
APP = os.path.realpath(os.path.join(SRC, 'lovable'))  # the app (repo root), linked by tools/setup.sh
def boot_hash(html):
    h = [base64.b64encode(hashlib.sha256(m.group(1).encode()).digest()).decode()
         for m in re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', html, re.S)
         if m.group(1).strip() and 'ld+json' not in m.group(0)]
    assert len(h) == 1, 'expected exactly one inline script in the planner page, found %d' % len(h)
    return h[0]
new = boot_hash(open(os.path.join(APP, 'public/creditcardplanner/index.html'), encoding='utf8').read())
try:
    live = boot_hash(subprocess.run(['git', '-C', APP, 'show', 'HEAD:public/creditcardplanner/index.html'], capture_output=True, text=True, check=True).stdout)
except Exception:
    live = None
files = [os.path.join(SRC, 'split/planner_headers.txt'), os.path.join(APP, 'public/_headers'), os.path.join(APP, 'src/routes/creditcardplanner.ts')]
if os.path.exists(os.path.join(SRC, 'out/csp.txt')): files.append(os.path.join(SRC, 'out/csp.txt'))
cur = re.findall(r"'sha256-([A-Za-z0-9+/=]+)'", open(files[0], encoding='utf8').read())
print('boot hash now:', new, '| live:', live, '| listed:', cur)
if new in cur:
    print('CSP already lists the boot script. Nothing to change.'); sys.exit(0)
assert live, 'could not read the live page from git HEAD; edit the CSP by hand'
old = [c for c in cur if c != live]
assert old, 'no spare hash to replace; edit the CSP by hand'
for f in files:
    s = open(f, encoding='utf8').read(); n = s.count(old[0])
    open(f, 'w', encoding='utf8').write(s.replace(old[0], new)); print('updated', os.path.relpath(f, APP), n, 'place(s)')
