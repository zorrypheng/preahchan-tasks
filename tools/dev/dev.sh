#!/bin/sh
# Local test copy of the app: PocketBase 0.26.6 with this repo's migrations, hooks and built pages.
#   sh tools/dev/dev.sh start    start (fresh database the first time) on http://127.0.0.1:8099
#   sh tools/dev/dev.sh seed     add test users for every role + sample data (needs a running server)
#   sh tools/dev/dev.sh check    run the browser checks (tools/dev/check.js)
#   sh tools/dev/dev.sh stop     stop the server
#   sh tools/dev/dev.sh reset    stop and delete the test database
# Everything lives in tools/dev/.pb (git-ignored). Test passwords are made up here, at random, and kept in
# tools/dev/.pb/secret.json: never real accounts, never committed. Telegram stays off (no token is set).
set -e
cd "$(dirname "$0")/../.."
R=$(pwd); D=$R/tools/dev/.pb; VER=0.26.6; PORT=${PC_PORT:-8099}
mkdir -p "$D"
need_pb() {
  [ -x "$D/pocketbase" ] && return
  echo "Downloading PocketBase $VER ..."
  curl -sSL -o "$D/pb.zip" "https://github.com/pocketbase/pocketbase/releases/download/v$VER/pocketbase_${VER}_linux_amd64.zip"
  (cd "$D" && unzip -oq pb.zip pocketbase && rm pb.zip && chmod +x pocketbase)
}
secret() {
  [ -f "$D/secret.json" ] || python3 -c "import json,secrets;json.dump({'su':'su@test.local','pw':secrets.token_urlsafe(12)},open('$D/secret.json','w'))"
  python3 -c "import json;print(json.load(open('$D/secret.json'))['pw'])"
}
case "$1" in
  start)
    need_pb; python3 tools/build.py >/dev/null
    PW=$(secret); "$D/pocketbase" superuser upsert su@test.local "$PW" --dir "$D/data" --migrationsDir "$R/pb_migrations" --hooksDir "$R/pb_hooks" >/dev/null
    pkill -f "pocketbase serve --http 127.0.0.1:$PORT" 2>/dev/null || true
    nohup "$D/pocketbase" serve --http "127.0.0.1:$PORT" --dir "$D/data" --migrationsDir "$R/pb_migrations" --hooksDir "$R/pb_hooks" --publicDir "$R/pb_public" > "$D/pb.log" 2>&1 &
    sleep 3; curl -sf "http://127.0.0.1:$PORT/api/health" >/dev/null && echo "Running on http://127.0.0.1:$PORT (log: tools/dev/.pb/pb.log)" || { tail -20 "$D/pb.log"; exit 1; } ;;
  seed)  python3 tools/dev/seed.py "$D" "$PORT" ${2:-} ;;
  check) node tools/dev/check.js "$D" "$PORT" ;;
  stop)  pkill -f "pocketbase serve --http 127.0.0.1:$PORT" && echo stopped || echo "not running" ;;
  reset) pkill -f "pocketbase serve --http 127.0.0.1:$PORT" 2>/dev/null || true; rm -rf "$D/data" "$D/users.json"; echo "test database deleted" ;;
  *) sed -n 2,9p "$0"; exit 1 ;;
esac
