#!/usr/bin/env python3
"""Phones only: a smaller type scale, generated from every font-size in shell.html.
Re-run after CSS changes: python3 split/phone_type.py  (replaces <style id="phone-type">).
Inputs keep 16px so iPhones do not zoom when a field is tapped."""
import os, re, sys
P = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'shell.html')
src = open(P, encoding='utf8').read()
src = re.sub(r'<style id="phone-type">.*?</style>\n?', '', src, flags=re.S)
PHONE = 412  # OnePlus 12 and most Android phones in CSS pixels

def sc(x):
    # A4: nothing under 12 px on phones (decorative sizes under 9 px are left alone)
    if 9 <= x < 12: return 12
    if x <= 12: return x
    if x <= 14: return max(12, x - 1)
    if x <= 18: return round(x * 0.94 * 2) / 2
    return round(x * 0.84, 1)

def fmt(v): return ('%g' % v)

def scale_val(v):
    v = v.strip()
    imp = '!important' if v.endswith('!important') else ''
    core = v[:-10].strip() if imp else v
    m = re.fullmatch(r'([\d.]+)px', core)
    if m:
        x = float(m.group(1)); y = sc(x)
        return fmt(y) + 'px' + imp
    m = re.fullmatch(r'clamp\(\s*([\d.]+)px\s*,\s*([\d.]+)vw\s*,\s*([\d.]+)px\s*\)', core)
    if m:
        a, b, c = map(float, m.groups())
        return 'clamp(%spx,%svw,%spx)%s' % (fmt(sc(a)), fmt(round(b * 0.84, 2)), fmt(sc(c)), imp)
    return None

def applies(q):
    q = q.lower()
    for v in re.findall(r'min-width\s*:\s*(\d+)px', q):
        if int(v) > PHONE: return False
    for v in re.findall(r'max-width\s*:\s*(\d+)px', q):
        if int(v) < 360: return False
    if 'print' in q or 'hover:hover' in q.replace(' ', '') or 'pointer:fine' in q.replace(' ', ''): return False
    return True

SKIP = re.compile(r'input|select|textarea|\.inp\b|\.money|\.search\b|contenteditable')
out = []
changed = set()
def walk(css, cond):
    i = 0
    while i < len(css):
        j = css.find('{', i)
        if j < 0: break
        head = css[i:j].strip()
        # matching brace
        d, k = 1, j + 1
        while d and k < len(css):
            d += {'{': 1, '}': -1}.get(css[k], 0); k += 1
        body = css[j + 1:k - 1]
        if head.startswith('@media'):
            q = head[6:].strip()
            if applies(q): walk(body, cond + [q])
        elif head.startswith('@'):
            pass
        elif not SKIP.search(head):
            for dm in re.finditer(r'(?:^|;)\s*font-size\s*:\s*([^;]+)', body):
                # a size that stays the same is re-stated only when an earlier rule for the same selector
                # was changed, so the cascade still ends where it was written
                nv = scale_val(dm.group(1)); raw = dm.group(1).strip()
                sels = {x.strip() for x in head.split(',')}
                if nv and nv != raw:
                    out.append((cond, head, nv)); changed.update(sels)
                elif sels & changed:
                    out.append((cond, head, nv or raw))
        i = k

for m in re.finditer(r'<style[^>]*>(.*?)</style>', src, re.S):
    walk(re.sub(r'/\*.*?\*/', '', m.group(1), flags=re.S), [])

rules, run, rc = [], [], None
def flush():
    if not run: return
    r = ''.join(run)
    for c in reversed(rc): r = '@media %s{%s}' % (c, r)
    rules.append(r)
for cond, sel, v in out:  # neighbouring rules under the same media query share one wrapper; order is kept
    if cond != rc: flush(); run, rc = [], cond
    run.append('%s{font-size:%s}' % (sel, v))
flush()
# density: a little less padding and gap so more of each section fits on screen
extra = ('body,html[data-ux=everyday] body{font-size:14px}.app{padding-inline:12px}.view{gap:16px}.sheet{padding:16px}.btn{min-height:44px}.btn.sm{min-height:38px}'
         '.chip{min-height:36px;padding:0 12px}.subnav button{min-height:36px;padding:0 12px}.sec-h{margin-bottom:-6px}'
         '#v-home .hx-strip{gap:10px;padding-top:12px;padding-bottom:8px}#v-home .hx-strip .art{width:min(48vw,196px);border-radius:12px}')
import os
dense = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'phone_dense.css'), encoding='utf8').read()
dense = re.sub(r'/\*.*?\*/', '', dense, flags=re.S)
dense = re.sub(r'\s*\n\s*', '', dense)
block = '<style id="phone-type">@media (max-width:480px){%s%s}%s</style>\n' % (''.join(rules), extra, dense)
i = src.rindex('</style>') + len('</style>')  # after the last stylesheet, so it wins ties
src = src[:i] + '\n' + block.rstrip('\n') + src[i:]
open(P, 'w', encoding='utf8').write(src)
print(len(rules), 'rules,', len(block), 'bytes')
