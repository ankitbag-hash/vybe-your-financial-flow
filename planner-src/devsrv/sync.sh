cd "$(dirname "$0")/.."
mkdir -p devsrv/tmp
sed -e 's#from "./bundle.server"#from "./bundle.server.ts"#' -e 's#from "./dataset-seed.server"#from "./dataset-seed.server.ts"#' -e 's#from "./search-seed.server"#from "./search-seed.server.ts"#' lovable/src/server/card-planner/planner.server.ts > devsrv/tmp/planner.server.ts
cp lovable/src/server/card-planner/bundle.server.ts lovable/src/server/card-planner/dataset-seed.server.ts lovable/src/server/card-planner/search-seed.server.ts devsrv/tmp/
