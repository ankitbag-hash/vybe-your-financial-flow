# Builds the planner into the app and fixes the boot-script hash in the security headers.
# Usage: bash planner-src/tools/build.sh            (skips redrawing the share picture, which is slow)
#        FULL=1 bash planner-src/tools/build.sh     (also redraws og.jpg; do this when card data or the brand changed)
set -e
cd "$(dirname "$0")/.."
[ -e lovable ] || { echo "Run tools/setup.sh first"; exit 1; }
if [ "$FULL" = 1 ]; then bash split/build_all.sh; else SKIP_OG=1 bash split/build_all.sh; fi
python3 tools/csp_fix.py
echo "Built. Check with: bash tools/run_tests.sh quick"
