# Runs the planner's checks against the local server (tools/restart.sh is called before each browser suite).
# Usage: bash planner-src/tools/run_tests.sh quick      the engine checks plus the main screen checks (about 10 minutes)
#        bash planner-src/tools/run_tests.sh all        everything that is part of a release (about 40 minutes)
#        bash planner-src/tools/run_tests.sh r2_tests t3_tests   named suites only
# Against the live site instead: BASE=https://vybemoney.co.in node tests/cal14_tests.js
cd "$(dirname "$0")/.." || exit 1
ENGINE="invariants_tests dec12c_tests golden_releaseA golden_releaseB golden_releaseC golden_releaseD golden_releaseE golden_releaseF golden_releaseF1 golden_releaseF2 golden_releaseH2 golden_releaseH3 golden_releaseOQ2"
QUICK="run_ui_tests split_tests cal14_tests gem13_tests prem14_tests aud15_tests dec16_tests dec16b_tests dec16c_tests dec18_tests dec18b_tests dec18c_tests dec18d_tests"
BROWSER="run_ui_tests dec12_tests dec12b_tests t3_tests r2_tests rh_tests r1_tests account_tests acc_reload_tests seed_tests split_tests t1_tests aud13_tests ux13_tests pb13_tests gem13_tests cal14_tests prem14_tests aud15_tests dec16_tests dec16b_tests dec16c_tests dec18_tests dec18b_tests dec18c_tests dec18d_tests"
case "$1" in
  quick) set -- $ENGINE $QUICK ;;
  all|"") set -- $ENGINE $BROWSER ;;
esac
fail=0
for f in "$@"; do
  case " $ENGINE " in
    *" $f "*) r=$(timeout 400 node tests/$f.js 2>&1 | grep -E 'FAIL|passed|failed|Error' | tail -6 | tr '\n' ' ') ;;
    *) bash tools/restart.sh >/dev/null 2>&1
       if [ "$f" = run_ui_tests ]; then
         cat lovable/public/creditcardplanner/index.html ui.b.js core.b.js > devsrv/tmp/allsrc.html
         r=$(SRCFILE=devsrv/tmp/allsrc.html PORT=8790 timeout 600 node tests/run_ui_tests.js creditcardplanner/ 2>&1 | grep -E 'FAIL|passed|failed|Error' | tail -6 | tr '\n' ' ')
       else r=$(PORT=8790 timeout 600 node tests/$f.js 2>&1 | grep -E 'FAIL|passed|failed|Error' | tail -6 | tr '\n' ' '); fi ;;
  esac
  # a suite fails if it prints FAIL, an error, "N failed" with N above 0, or nothing at all
  if [ -z "$r" ] || echo "$r" | grep -qE 'FAIL|Error|(^|[^0-9])[1-9][0-9]* failed'; then fail=1; fi
  echo "$f: ${r:0:500}"
done
[ $fail = 0 ] && echo "ALL PASSED" || { echo "SOMETHING FAILED: fix it before pushing"; exit 1; }
