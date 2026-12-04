pkill -f "devsrv/dev.mjs"; sleep 1
cd /home/claude/b && (CSP=1 CARD_PLANNER_PASS_SECRET=local-dev-only-pass-secret-for-tests VITE_SUPABASE_URL=https://example-test.supabase.co VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_test nohup node --experimental-strip-types devsrv/dev.mjs 8790 > /tmp/dev.log 2>&1 &); sleep 4
