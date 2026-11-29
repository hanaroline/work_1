#!/usr/bin/env bash
# 투자 대가 노트를 데이터 가지 gurus-data 에 올린다(부모 없는 커밋 하나로 갈아끼움).
# 인사이트룸(Vercel)의 「🧭 투자 대가」 메뉴가 이 가지의 data/gurus/page.html 을 받아 보여 주므로,
# 이것만 돌리면 다시 배포하지 않아도 운영 화면이 새 판이 된다(서버가 10분까지 들고 있음).
#
#   python3 scripts/build_gurus_page.py      # gurus.html 을 짓고
#   bash scripts/publish_gurus_data.sh       # 같은 것을 데이터 가지에 올린다
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
[ -s gurus.html ] || { echo "gurus.html 이 없다 — build_gurus_page.py 가 먼저다" >&2; exit 1; }
cp gurus.html data/gurus/page.html
trap 'rm -f data/gurus/page.html' EXIT
DATA_DIR=data/gurus DATA_BRANCH=gurus-data \
PUBLISH_FILES="page.html ptj-druckenmiller.json" KEEP_FILES="page.html ptj-druckenmiller.json" \
COMMIT_TITLE="투자 대가 노트" FETCHERS="scripts/build_gurus_page.py" \
  bash scripts/publish_data_branch.sh
