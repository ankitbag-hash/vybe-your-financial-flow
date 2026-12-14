# One-time setup of a working copy, run from the repo after cloning: bash planner-src/tools/setup.sh
# Needs Node 22 or newer, Python 3, git and bash (macOS, Linux, or Windows with WSL / Git Bash).
set -e
cd "$(dirname "$0")/.."
node -e 'const [a]=process.versions.node.split(".").map(Number); if (a < 22) { console.error("Node 22+ is needed (found " + process.versions.node + ")"); process.exit(1); }'
# The build writes straight into the app (public/creditcardplanner, src/server/card-planner, src/data). Every script
# reaches the app as "lovable/", so point that name at the repo root.
if [ ! -e lovable ]; then ln -s .. lovable; fi
[ -f lovable/src/routes/creditcardplanner.ts ] || { echo "lovable/ does not point at the app folder"; exit 1; }
mkdir -p out devsrv/tmp
npm install --no-audit --no-fund
npx playwright install chromium
echo "Ready. Next: bash tools/build.sh, then bash tools/run_tests.sh quick"
