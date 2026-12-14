# Starts (or restarts) the local planner server on port 8790 with the security headers on. Run from anywhere.
# It serves the built files from lovable/ (a link to the app folder made by tools/setup.sh) with throwaway test secrets.
cd "$(dirname "$0")/.." || exit 1
mkdir -p devsrv/tmp out
# the local server sends the same Content-Security-Policy as the live planner pages, taken from split/planner_headers.txt
grep -A3 '^/creditcardplanner/\*' split/planner_headers.txt | grep -m1 'Content-Security-Policy:' | sed 's/^ *Content-Security-Policy: //' | tr -d '\n' > out/csp.txt
bash devsrv/sync.sh
pkill -f "devsrv/dev.mjs" 2>/dev/null; sleep 1
(CSP=1 CARD_PLANNER_PASS_SECRET=local-dev-only-pass-secret-for-tests VITE_SUPABASE_URL=https://example-test.supabase.co VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_test nohup node --experimental-strip-types devsrv/dev.mjs 8790 > devsrv/tmp/dev.log 2>&1 &)
for i in $(seq 1 30); do curl -s -o /dev/null http://127.0.0.1:8790/creditcardplanner/ && break; sleep 0.5; done
