# -*- coding: utf-8 -*-
"""마포WM 브리핑을 짓는다 — 10절 구조.

  python3 scripts/build_briefing.py [--date YYYY-MM-DD] [--kind morning|close|global]

**판을 물려 짓지 않는다.** 어제 파일을 복사해 고치는 방식이 글을 굳게 만들었으므로
(지침 7-2-1), 표와 날짜 이름표와 파생 수치는 전부 이 파일이 시세 자료에서 만들고,
그날의 서술만 `data/briefing/narrative-<날짜>.json` 에서 받는다.

서술 파일이 없거나 어떤 키가 비면 **어제 문장이 남는 것이 아니라** 자료에서 계산한
한 줄이 대신 나가고, 어느 키가 비었는지 검증 노트에 적힌다. 굳을 자리를 없앤 것이다.

절 열 개(지침 7절):
  01 today     오늘의 결론
  02 korea     국내 증시
  03 flows     수급 · 증시 주변자금
  04 global    간밤 해외
  05 earnings  실적 · 컨퍼런스콜
  06 macro     금리 · 환율 · 원자재
  07 deep      심층 분석            ← 조건부
  08 calendar  일정 · 체크포인트
  09 talking   고객 응대
  10 verify    데이터 · 검증
"""
import argparse
import datetime
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))

from briefing_lib import (  # noqa: E402
    KST, WD, VF_OK, VF_MD, VF_C, VF_1, VF_N,
    d, DK, DE, DD, DS, n, pct, bp, eok, eokc, jo, esc,
    L, TH, THP, perf_cells, perf_line, tbl, exp as _exp, P, lede, stat, card, callout,
    sparkline, bar, Doc, Narrative, assemble)
import briefing_lib as _lib  # noqa: E402
import briefing_v2 as V2  # noqa: E402  고도화 블록 — --legacy 로 끈다
from briefing_prepare import prepare, KIND_NAME, RANK_NOTE_KO, RANK_NOTE_EN, cm_foot  # noqa: E402


# ══════════════════════════════════════════════════════════════════
# 핵심본 (--core) — 같은 자료, 같은 서술, **다섯 쪽**
# ══════════════════════════════════════════════════════════════════
# 전체 판은 브리핑을 준비하는 사람이 읽는 것이고, 핵심본은 **개장 전에
# 한 번 훑는 것**이다. 그래서 줄이는 기준이 「덜 중요한 것」이 아니라
# **「지금 결정에 닿지 않는 것」** 이다.
#
#   접는 상세(exp)   → 통째로 뺀다. 근거는 전체 판에 그대로 있다
#   종목 표          → 위아래 여덟씩에서 **넷씩**으로
#   05 실적          → 절을 빼고 01 에 한 줄로 남긴다
#   10 검증          → 노트 전체 대신 **한 문단** + 전체 판으로 가는 길
#
# **서술은 한 글자도 줄이지 않는다.** 그날 손으로 쓴 문장이 핵심본의
# 본론이고, 걷어내는 것은 근거 표 쪽이다.
CORE = _lib.CORE      # 표를 만드는 쪽 전부가 같은 스위치를 본다

CORE_CSS = """
<style id="core-density">
/* ── 핵심본 밀도 ────────────────────────────────────────────────
   전체 판은 앉아서 읽는 문서라 호흡이 넓다. 핵심본은 **개장 전에 한 번
   훑는 시트**라 같은 내용을 절반의 자리에 넣는다. 줄인 것은 여백과 글자
   크기이지 내용이 아니다 — 표의 설명 줄(.sub)은 그대로 둔다. 그것을
   없애면 「이 지수가 무엇인지」가 PDF 에서 통째로 사라진다(지침 4-3절).

   껍데기 CSS 뒤에 붙이므로 같은 우선순위에서 이긴다(지침 6절).        */
.section{margin-top:26px}
/* 기간 사다리 — 핵심본은 열 넷을 세울 자리가 없으므로 **이름 밑의 한 줄**로
   낸다. `fold_perf.py` 의 `.perfline` 과 모양은 같지만 그쪽은 화면 폭에 따라
   열과 번갈아 보이느라 인쇄에서 숨는다. 이 줄은 대신할 열이 아예 없으니
   화면에서도 종이에서도 **항상 보인다**. 한 쌍은 붙여 두고 쌍 사이에서만
   넘긴다 — 「1개월」과 「-5.1%」가 갈라지면 읽히지 않는다. */
table.data .perfrow{display:inline;margin-left:6px;font-size:11.5px;font-weight:400;
  line-height:1.45;color:var(--muted);white-space:normal;word-break:keep-all;
  overflow-wrap:anywhere}
table.data .perfrow .p{white-space:nowrap}
table.data .perfrow .k{opacity:.72;margin-right:1px}
table.data .perfrow .up{color:var(--up)}
table.data .perfrow .down{color:var(--down)}
table.data .perfrow .flat{opacity:.6}
table.data .perfrow i{font-style:normal;opacity:.35;padding:0 3px}
@media print{
  table.data .perfrow{font-size:5.9pt;line-height:1.14;margin-left:4px}
  table.data .perfrow i{padding:0 2px}
  .section{margin-top:15px}
}
/* 좁은 표를 나란히 세운다. 화면이 좁아지면 스스로 한 단으로 풀린다 —
   폭 훑기에서 340px 까지 넘침 0 이어야 하므로 고정 2·3단을 쓰지 않는다. */
.duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(430px,100%),1fr));gap:0 14px}
.trio{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(232px,100%),1fr));gap:0 12px}
.duo > *,.trio > *{min-width:0}
/* 격자 칸 안에서는 표가 min-width 를 고집하면 안 된다 — 칸보다 넓어져
   700~1080px 구간에서 62 곳이 넘쳤다. 폭을 풀고 글자를 한 치수 줄인다. */
.duo table.data,.trio table.data{min-width:0!important;width:100%}
/* 칸보다 넓은 표는 **제 상자 안에서 밀어 보게** 둔다. `visible` 로 두면
   칸 밖으로 삐져나와 쪽 전체가 가로로 밀린다 — 증시 주변자금 표(여섯 칸)가
   되살아나자 핵심본 940~1100px 구간에서 27 곳이 넘쳤다.             */
.duo .table-wrap,.trio .table-wrap{overflow-x:auto}
.trio table.data th,.trio table.data td{padding:3px 5px;font-size:12px}
.trio table.data caption{font-size:12.5px}
/* 반 칸에 들어가려면 표가 350px 안쪽이어야 한다. 글자와 여백을 한 치수 줄이고,
   스파크라인 칸은 통째로 뺀다 &mdash; 132px 짜리 그림 하나가 표를 574px 로
   밀어 올려 혼자 223px 넘쳤다. 추이 그림은 전체 판에 그대로 있다.        */
.duo table.data th,.duo table.data td{padding:2px 5px;font-size:11.5px;line-height:1.3}
.duo table.data caption{font-size:12.5px}
.duo table.data .sparkcell,.duo table.data th.sparkcell{display:none}
.duo table.data .sub{font-size:10.5px}
.duo table.data .wrap,.trio table.data .wrap{white-space:normal;word-break:keep-all;overflow-wrap:anywhere}
.duo table.data .n,.trio table.data .n{overflow-wrap:normal;white-space:nowrap}
.hol{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:2px 14px;
  margin:0 0 10px;padding:0;list-style:none}
.hol li{font-size:12.5px;line-height:1.45;padding:1px 0;border-bottom:1px solid var(--hairline-soft)}
.hol li b{font-weight:600;color:var(--ink)}
.hol li em{font-style:normal;color:var(--primary-active);font-weight:600}
/* 오늘의 결론 — **여섯 값을 한 줄에.** 껍데기는 3단 두 줄로 세우는데, 그러면
   첫 쪽에서 카드 여섯이 세로로 두 뼘을 먹는다. 개장 전에 훑는 시트에서 지수·
   거래대금·외국인·금리·환율은 **한 눈에 나란히** 놓여야 견줄 수 있다.
   auto-fit 이라 좁은 화면에서는 스스로 줄을 접는다(340px 까지 넘침 0).      */
.stat-grid.six{grid-template-columns:repeat(auto-fit,minmax(min(152px,100%),1fr))!important}
.stat-grid.six .stat{padding:8px 10px}
.stat-grid.six .stat-label{font-size:11.5px;letter-spacing:.3px}
.stat-grid.six .stat-value{font-size:19px}
.stat-grid.six .stat-chg{font-size:12px}
.stat-grid.six .stat-note{font-size:10.5px;line-height:1.3;margin-top:3px}
@media print{ .stat-grid.six{grid-template-columns:repeat(6,1fr)!important}
  .stat-grid.six .stat{padding:5px 6px}
  .stat-grid.six .stat-label{font-size:6.6pt} .stat-grid.six .stat-value{font-size:12pt}
  .stat-grid.six .stat-chg{font-size:7.4pt} .stat-grid.six .stat-note{font-size:6.2pt;line-height:1.2} }
h3.mini{font-size:15px;font-weight:600;color:var(--ink);margin:14px 0 6px}
@media print{ h3.mini{font-size:10pt;margin:9px 0 4px;break-after:avoid} }
@media print{
  .duo{grid-template-columns:1fr 1fr;gap:0 10px}
  .duo table.data th,.duo table.data td{padding:1.5px 4px;font-size:7.6pt}
  .duo table.data caption{font-size:8.4pt}
  .trio{grid-template-columns:1fr 1fr 1fr;gap:0 9px}
  .hol{grid-template-columns:1fr 1fr 1fr 1fr;gap:1px 9px}
  .hol li{font-size:7.3pt;line-height:1.22}
}
/* 머리말 — 큰 글자가 그날의 한마디를 하므로 46px 은 두 줄로 넘친다.
   한 치수 줄이되 **여전히 쪽에서 가장 큰 글자**로 둔다.                  */
.hero h1{font-size:34px;line-height:1.2;margin:0 0 12px}
.hero-kicker{font-size:14px;margin:0 0 9px}
.hero-lede{font-size:17.5px;line-height:1.5}
.hero{margin-top:18px;padding-bottom:16px}
.hero-meta{margin-top:12px;font-size:12.5px}
@media print{
  .hero h1{font-size:19pt;line-height:1.18;margin-bottom:6px}
  .hero-kicker{font-size:8pt;margin-bottom:5px}
  .hero-lede{font-size:10.4pt;line-height:1.42}
  .hero-meta{margin-top:6px;font-size:6.8pt}
  .hero{margin-top:0;padding-bottom:7px}
}
.shell > main > .section:first-child{margin-top:14px}
.sec-num{font-size:12px;letter-spacing:1px}
.section-title{font-size:20px}
p.lede{font-size:15.5px;line-height:1.5;margin:0 0 11px}
.section > p{font-size:15.5px;line-height:1.55;margin:0 0 9px}
.stat-grid{margin:0 0 13px}
.stat{padding:10px 12px}
.stat-label{font-size:12.5px;margin:0 0 2px}
.stat-value{font-size:23px;line-height:1.05;margin:0}
.stat-chg{font-size:13px;margin:1px 0 0}
.stat-note{font-size:11.5px;line-height:1.35;margin:4px 0 0}
.stat-note .flow{display:grid;grid-template-columns:auto auto;justify-content:start;column-gap:14px;row-gap:1px}
.stat-note .fl-k{white-space:nowrap}
.stat-note .fl-x{grid-column:1/-1;font-size:.92em}
.stat-note .fl-v{white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}
.callout{padding:16px 18px;margin:0}
.callout-title{font-size:16.5px;margin:0 0 7px}
.callout p{font-size:15px;line-height:1.55;margin:0 0 8px}
.callout p:last-child{margin-bottom:0}
.table-wrap{margin:0 0 11px}
table.data caption{font-size:13.5px;padding-bottom:4px}
table.data th,table.data td{padding:4px 8px;font-size:13px;line-height:1.35}
table.data .sub{font-size:11px;line-height:1.28}
.tbl-foot,table.data tfoot td{font-size:11px;line-height:1.4;padding:5px 8px}
.soft-grid{gap:9px}
.soft-card{padding:12px 14px}
.soft-card .q{font-size:15px;margin:0 0 5px}
.soft-card p{font-size:14px;line-height:1.5;margin:0}
footer.foot{margin-top:22px;padding:16px 0 24px;font-size:11px}
@media print{
  .section{margin-top:22px}
  .section{margin-top:4px}
  table.data th,table.data td{padding:1.1px 4.5px;font-size:7.9pt;line-height:1.08}
  table.data .sub{font-size:6.7pt;line-height:1.1}
  table.data caption{font-size:8.7pt;padding-bottom:2px}
  .tbl-foot,table.data tfoot td{font-size:6.4pt;line-height:1.2}
  p.lede{font-size:9.1pt;line-height:1.33;margin-bottom:4px}
  .section > p{font-size:9.1pt;line-height:1.33;margin-bottom:3px}
  .stat-grid{margin-bottom:5px}
  .callout{padding:8px 11px}
  .callout p{font-size:9.0pt;line-height:1.36;margin-bottom:4px}
  .soft-card{padding:6px 8px}
  .soft-card p{font-size:8.5pt;line-height:1.3}
  .soft-card .q{font-size:9.6pt}
  .stat{padding:7px 9px}
  .stat-value{font-size:14.5pt}
  .stat-note{font-size:7pt;line-height:1.25}
  .section-title{font-size:14.5pt}
  .table-wrap{margin-bottom:3px}
  footer.foot{margin-top:6px;padding:5px 0 2px;break-before:avoid}
  /* 다섯 쪽에 맞추려면 **블록을 통째로 붙들면 안 된다.** 전체 판은 짧은 표를
     붙들어 쪽 가운데가 갈리지 않게 하지만, 그 대가로 앞 쪽에 빈 띠가 남는다.
     핵심본은 자리가 없으므로 이어붙이고, **줄만 쪼개지지 않게** 한다.     */
  table.data,.table-wrap,.callout,.soft-grid,.soft-card,.stat-grid{break-inside:auto!important}
  table.data tbody tr,table.data thead tr{break-inside:avoid}
  table.data thead{display:table-header-group}
  table.data caption{break-after:avoid}
  /* 인쇄용 「브리핑 목록」은 전체 판의 기능이다. 핵심본은 다섯 쪽짜리 시트라
     서른 줄짜리 목록을 실을 자리가 없다 — 화면에서는 사이드바에 그대로 있다. */
  .archive-print{display:none!important}
  /* 나란히 세우기 — 좁은 표는 한 단씩 쓰면 자리가 아깝다. 유럽·일본·중화권
     셋을 3단으로 세우면 셋이 한 표 높이에 들어간다.                     */
  .duo,.trio{break-inside:auto!important}
}
</style>
"""



def exp(tko, ten, body):
    """핵심본에서는 접는 상세를 아예 싣지 않는다."""
    return "" if CORE[0] else _exp(tko, ten, body)


def _cut(seq, k=2):
    """핵심본이면 앞에서 k 개만. 전체 판은 그대로 둔다."""
    return seq[:k] if CORE[0] else seq


# ══════════════════════════════════════════════════════════════════
# 자료
# ══════════════════════════════════════════════════════════════════
MARKET = [None]     # --market 로 지정한 시세 파일. 없으면 latest.json


def load():
    """시세를 읽는다.

    **판을 다시 지을 때는 그 판의 기준 시각 스냅샷을 쓰십시오.** `latest.json` 은
    수집이 돌 때마다 덮어써지므로, 개장 뒤에 아침 판을 다시 지으면 표만 조용히
    **장중값**으로 굴러가고 글은 종가 이야기에 멈춰 있습니다 &mdash; 2026-08-31 에
    실제로 그랬습니다(07:40 수집분은 삼성전자 &minus;3.38%, 09:24 수집분은
    &minus;3.70%). 지침 4-3절의 「표는 자료에서 나오고 글은 안 나온다」가 휴장이
    아니라 **같은 날 안에서** 터지는 경우입니다.

        git show <수집 커밋>:data/market/latest.json > /tmp/snap.json
        python3 scripts/build_briefing.py --market /tmp/snap.json
    """
    D = json.load(io.open(MARKET[0] or (ROOT + "/data/market/latest.json"), encoding="utf-8"))
    try:
        H = json.load(io.open(ROOT + "/data/market/history.json", encoding="utf-8"))
    except Exception:                                             # noqa: BLE001
        H = {"rows": []}
    return D, H


def narrative_for(day, kind="morning"):
    """그날의 서술 파일을 읽는다 — **판 이름을 붙인 것을 먼저 본다.**

    예전에는 `narrative-<날짜>.json` 하나뿐이었다. 그런데 모닝과 장마감은
    서로 다른 예약이 서로 다른 창에서 돌고, 같은 날 둘 다 나온다. 2026-08-28
    에 실제로 장마감 판의 서술이 모닝 판의 서술 파일을 덮어썼다 — 같은
    이름이었기 때문이다. 발행된 판은 이미 만들어진 뒤라 무사했지만, 그날
    아침에 무엇을 썼는지는 저장소에서 사라졌다.

    이제 `narrative-<날짜>-<판>.json` 을 먼저 찾고, 없으면 옛 이름으로
    떨어진다(지난 판들이 그 이름으로 남아 있다).
    """
    base = ROOT + "/data/briefing/narrative-%s" % day.isoformat()
    for p in ("%s-%s.json" % (base, kind), "%s.json" % base):
        if os.path.exists(p):
            return json.load(io.open(p, encoding="utf-8"))
    return {}


# ══════════════════════════════════════════════════════════════════
# 절
# ══════════════════════════════════════════════════════════════════

# 지역별 요약 카드 — **해외판에만** 세운다(지침 7-3절).
#
# 「01번 핵심 카드 바로 아래에 미국·유럽·일본·중국 넉 장을 `views` 로 놓고,
# 각 카드는 대표 지수 등락 · 그날의 주도·부진 종목 · 한 줄 해석으로 구성한다.
# **숫자는 손으로 적지 말고 시세 파일에서 계산하십시오** — 손으로 적으면 아래
# 표와 어긋납니다.」
#
# 8월 29일 판부터 이 카드가 통째로 빠져 있었다(8/08~8/23 에는 있었다). 빠진
# 까닭은 그때 카드가 **빌더가 아니라 서술 파일에 손으로 적혀 있었기** 때문이다
# — 서술을 새로 쓰면서 같이 사라졌고, 열두 판이 그대로 나갔다. 그래서 여기로
# 옮긴다. 숫자는 전부 시세 파일에서 세고, 손으로 쓰는 것은 한 줄 해석뿐이다.
REGION_SPEC = (
    ("region_us", "미국", "United States", "us_stocks",
     (("sp500", "S&amp;P 500", "S&amp;P 500"), ("nasdaq", "나스닥", "NASDAQ"),
      ("dow", "다우", "Dow"), ("sox", "SOX (반도체)", "SOX"))),
    ("region_eu", "유럽", "Europe", "eu_stocks",
     (("stoxx600", "STOXX 600", "STOXX 600"), ("dax", "DAX", "DAX"),
      ("cac", "CAC 40", "CAC 40"), ("ftse", "FTSE 100", "FTSE 100"))),
    ("region_jp", "일본", "Japan", "jp_stocks",
     (("nikkei", "니케이 225", "Nikkei 225"),)),
    ("region_cn", "중화권", "Greater China", "cn_stocks",
     (("hangseng", "항셍", "Hang Seng"), ("shanghai", "상하이", "Shanghai"))),
)


def _asof(dt, base):
    """기준일이 대표 지수와 다를 때만 날짜를 덧붙인다.

    중화권이 그렇다 — 홍콩은 열고 본토는 국경절로 닫혀 있어 한 카드 안에서
    기준일이 갈린다. 다른 날짜를 말없이 나란히 놓으면 같은 날로 읽힌다.
    """
    return "" if dt == base else ' <span class="mut">(' + DS(dt) + ')</span>'


def _region_card(C, key, ko, en, skey, specs):
    I, N = C["I"], C["N"]
    idx = [(iko, ien, v) for k, iko, ien in specs
           for v in (I.get(k),) if v and v.get("change_pct") is not None]
    if not idx:
        return ""
    lead = idx[0]
    base = d(lead[2]["date"])

    head_ko = ko + " &mdash; " + lead[0] + " " + pct(lead[2]["change_pct"])
    head_en = en + " &mdash; " + lead[1] + " " + pct(lead[2]["change_pct"])
    rest_ko = " &middot; ".join(x[0] + " " + pct(x[2]["change_pct"])
                                + _asof(d(x[2]["date"]), base) for x in idx[1:])
    rest_en = " &middot; ".join(x[1] + " " + pct(x[2]["change_pct"])
                                + _asof(d(x[2]["date"]), base) for x in idx[1:])

    dct = {k: v for k, v in (C["D"].get(skey) or {}).items()
           if v.get("change_pct") is not None}
    order = sorted(dct.items(), key=lambda kv: -kv[1]["change_pct"])
    k = 3 if len(order) >= 6 else max(1, len(order) // 2)

    def _names(grp):
        return " &middot; ".join(
            esc(nm) + " " + pct(v["change_pct"]) + _asof(d(v["date"]), base)
            for nm, v in grp)

    def _syms(grp):
        return " &middot; ".join(
            esc(v.get("symbol") or nm) + " " + pct(v["change_pct"])
            + _asof(d(v["date"]), base) for nm, v in grp)

    # **오른 종목이 모자란다고 내린 쪽에서 꿔 오지 않는다.** 위아래로 셋씩
    # 잘라 놓으면 열한 개가 오른 날 「내린 쪽」 칸에 <span class="up">+0.30%</span>
    # 가 들어앉는다 — 실제로 그렇게 나왔다. 부호로 가르고, 없으면 없다고 적는다.
    ups = [x for x in order if x[1]["change_pct"] > 0][:k]
    dns = [x for x in order if x[1]["change_pct"] < 0][-k:][::-1]
    body = ['  <p class="view-who num">' + L(rest_ko, rest_en) + '</p>'] if rest_ko else []
    for lko, len_, grp, noko, noen in (
            ("오른 쪽", "Up", ups, "오른 종목이 없습니다", "No names closed higher"),
            ("내린 쪽", "Down", dns, "내린 종목이 없습니다", "No names closed lower")):
        body.append('  <p class="view-body">' + L(
            "<strong>" + lko + "</strong> " + (_names(grp) if grp else noko),
            "<strong>" + len_ + "</strong> " + (_syms(grp) if grp else noen)) + '</p>')

    # 한 줄 해석이 없으면 **세어서** 말한다. 지어낸 말이 아니라 같은 자료에서
    # 나온 개수이므로, 서술을 못 받은 날에도 틀린 말이 나가지 않는다.
    up = sum(1 for _, v in order if v["change_pct"] > 0)
    dn = sum(1 for _, v in order if v["change_pct"] < 0)
    iu = sum(1 for x in idx if x[2]["change_pct"] > 0)
    fb_ko = ("수집한 %d 종목 가운데 <strong>%d개가 오르고 %d개가 내렸습니다</strong> &mdash; "
             "대표 지수는 %d개 가운데 %d개가 올랐습니다." % (len(order), up, dn, len(idx), iu))
    fb_en = ("Of %d names collected, <strong>%d rose and %d fell</strong> &mdash; %d of %d "
             "headline indices closed higher." % (len(order), up, dn, iu, len(idx)))
    a, b = N.get(key, fb_ko, fb_en)
    body.append('  <p class="view-body">' + L(a, b) + '</p>')

    return ('<div class="view">\n  <p class="view-firm">' + L(head_ko, head_en) + '</p>\n'
            + "\n".join(body) + '\n</div>')


def sec_regions(C):
    """지역별 요약 넉 장. 자료가 없는 지역은 조용히 빠진다."""
    cards = [x for x in (_region_card(C, *spec) for spec in REGION_SPEC) if x]
    if not cards:
        return ""
    return '<div class="views">\n' + "\n".join(cards) + '\n</div>'


def _flow(rows):
    """카드 아래 보조 숫자 — 이름 왼쪽 · 값 오른쪽 끝 두 열로 맞춘다.

    rows 의 항목: (이름, 금액) → 금액을 억/조로 적는다 · (이름, 값, True) → 값이
    None 이면 줄을 뺀다(없는 값을 「—」로 채우지 않는다) · (이름, "html", "raw") →
    이미 만든 값을 그대로 싣는다 · ("", 문구, "note") → 두 열을 가로지르는 덧말.
    """
    out = []
    for r in rows:
        kind = r[2] if len(r) == 3 else None
        if kind == "note":
            out.append('<span class="fl-x mut">' + r[1] + '</span>')
            continue
        if kind is True and r[1] is None:
            continue
        v = r[1] if kind == "raw" else eokc(r[1])
        out.append('<span class="fl-k">' + r[0] + '</span><span class="fl-v">' + v + '</span>')
    return '<span class="flow">' + "".join(out) + '</span>'


def _breadth(b, ko, ten=None):
    """상승·하락 종목 수와 배수 — 두 열."""
    adv, dec = n(b.get("advancing"), 0), n(b.get("declining"), 0)
    if ko:
        rows = [("상승", adv, "raw"), ("하락", dec, "raw"), ("상승÷하락", _adr(b) + "배", "raw")]
        if ten is not None:
            rows.append(("10종목 중 상승", n(ten, 0), "raw"))
    else:
        rows = [("Up", adv, "raw"), ("Down", dec, "raw"), ("Up/down", _adr(b) + "x", "raw")]
    return _flow(rows)


def _turnover(C, ko):
    rows = C.get("turnover_rows") or []
    if not rows:
        return C["turnover_trail"] if ko else C["turnover_trail_en"]
    return _flow([(d[5:7] + "/" + d[8:10], n(v) + ("조" if ko else "tn"), "raw") for d, v in rows])


def sec_today(C):
    """01 오늘의 결론 — 카드 여섯 + 세 줄.

    **여기서 쓴 숫자를 뒤에서 다시 적지 않는다**(지침 7-2-1 ①). 뒤 절은 표가
    말하게 두고, 이 절만 「그래서 무엇을 할 것인가」를 말한다.
    """
    I, KS, KQ, ksb, kqb, kf = C["I"], C["KS"], C["KQ"], C["ksb"], C["kqb"], C["kf"]
    N, ru, S = C["N"], C["ru"], C["S"]
    ten = C["adv_per_ten"]

    cards = [
        stat("코스피 (" + DS(C["prev_kr"]) + ")", "KOSPI (" + DE(C["prev_kr"]) + ")",
             n(KS["close"]), pct(KS["change_pct"]),
             # 배수를 함께 싣는다. 핵심본에는 「시장의 폭」 표가 없어서
             # 여기가 상승/하락 배수가 실리는 유일한 자리다.
             _breadth(ksb, True, ten), _breadth(ksb, False)),
        stat("코스닥", "KOSDAQ", n(KQ["close"]), pct(KQ["change_pct"]),
             _breadth(kqb, True), _breadth(kqb, False)),
        stat("거래대금", "Turnover", C["turnover_now"], C["turnover_word"],
             _turnover(C, True), _turnover(C, False)),
        stat("외국인 순매수", "Foreign net", eokc(kf.get("foreign")), "",
             # 주체별 금액은 이름 왼쪽 · 금액 오른쪽 끝 정렬로 한 줄에 하나씩 싣는다(좁은 폭에서
             # 「기타법/인」처럼 이름이 끊기지 않게). 연기금·기타법인은 자료에 있을 때만 붙인다 —
             # 없는 값을 「—」로 채우지 않는다.
             _flow([("기관", kf.get("institution")), ("개인", kf.get("retail")),
                    ("연기금", kf.get("pension"), True), ("기타법인", kf.get("corp"), True)]),
             _flow([("Institutions", kf.get("institution")), ("Retail", kf.get("retail")),
                    ("Pensions", kf.get("pension"), True), ("Other corp.", kf.get("corp"), True)])),
        stat("미 10년물", "US 10-year", (n(ru["curve"]["ust10y"], 3) + "%" if ru["curve"]["ust10y"] is not None else n(None)),
             bp(ru["change_bp"]["ust10y"]),
             _flow([("2년", bp(ru["change_bp"].get("ust2y")), "raw"), ("30년", bp(ru["change_bp"]["ust30y"]), "raw")]),
             _flow([("2y", bp(ru["change_bp"].get("ust2y")), "raw"), ("30y", bp(ru["change_bp"]["ust30y"]), "raw")])),
        stat("원/달러", "USD/KRW", n(C["usdkrw"]["close"], 2), pct(C["usdkrw"]["change_pct"]),
             # 달러인덱스는 미국 장중에만 갱신된다. 전체 판은 환율표 주석이
             # 그 사실을 달지만 핵심본에는 그 표가 없어, 카드에 한 마디 붙인다.
             _flow([("달러인덱스", pct(I["dxy"]["change_pct"]), "raw"), ("", "미 장중 기준", "note")]),
             _flow([("Dollar index", pct(I["dxy"]["change_pct"]), "raw")])),
    ]

    paras = []
    for i, key in enumerate(("today_1", "today_2", "today_3")):
        fb_ko, fb_en = C["fallback_today"][i]
        a, b = N.get(key, fb_ko, fb_en)
        paras.append(P(a, b))

    grid = "stat-grid six"
    # 해외판은 카드 바로 아래에 지역별 요약 넉 장이 온다(지침 7-3절).
    regions = (sec_regions(C) + "\n") if C["kind"] == "global" else ""
    # 고도화 블록(v2) — 서술·자료가 있을 때만 서고, --legacy 면 하나도 서지 않는다.
    v2_head = V2.summary3(N)
    v2_tail = "".join("\n" + x for x in (V2.preopen(C), V2.signal_check(N), V2.risk_board(C)) if x)
    return ((v2_head + "\n" if v2_head else "")
            + '<div class="' + grid + '">\n' + "\n".join(cards) + '\n</div>\n' + regions
            # 장마감 판에 「09시 개장에 들고 갈 것」은 맞지 않는다. **주말·휴장일
            # 판도 마찬가지다** — 오늘 09시에는 열리지 않는다(2026-09-13 에
            # 일요일 판이 그대로 「오늘 09시 개장」을 달고 나갈 뻔했다).
            + callout({"close": "오늘 마감에서 들고 갈 것",
                       "global": "다음 개장에 들고 갈 것"}.get(C["kind"],
                                                       "오늘 09시 개장에 들고 갈 것"),
                      {"close": "What to carry from today&rsquo;s close",
                       "global": "What to carry into the next open"}.get(
                          C["kind"], "What to carry into the 09:00 open"),
                      paras)
            + v2_tail)


def sec_korea(C):
    """02 국내 증시 — 지수·폭·종목. 종목표는 **주도와 부진 여덟씩**으로 줄인다."""
    I, KS, KQ, ksb, kqb, N, S = C["I"], C["KS"], C["KQ"], C["ksb"], C["kqb"], C["N"], C["S"]
    idx_head = [TH("지수", "Index", "wrap"), TH("설명", "What it says", "note wrap"),
                TH("종가", "Close", "n"), TH("등락률", "Change %", "n"), THP(),
                TH("검증", "Verified", "n opt")]
    rows = []
    for k, ko, en, nk, ne in (
            ("kospi", "코스피", "KOSPI", "대형주 중심. 삼성전자·SK하이닉스가 절반 가까이",
             "Large caps; two chipmakers are nearly half of it"),
            ("kosdaq", "코스닥", "KOSDAQ", "중소형·성장주 중심",
             "Small and mid-cap growth")):
        v = I[k]
        rows.append('      <tr><th class="wrap">' + L(ko, en) + '</th>'
                    '<td class="n note">' + L(nk, ne) + '</td>'
                    '<td class="n">' + n(v["close"]) + '</td>' + _cell(v["change_pct"])
                    + perf_cells(v.get("perf")) + '<td class="n opt">' + VF_MD + '</td></tr>')
    kr_idx = tbl("국내 지수 &mdash; " + DK(C["prev_kr"], True) + " 마감",
                 "Korean indices &mdash; " + DE(C["prev_kr"], True) + " close",
                 idx_head, rows, cls="data compact",
                 foot_ko=C["kr_idx_foot_ko"], foot_en=C["kr_idx_foot_en"])

    # 폭 · 52주 위치 — 한 표로 합쳐 절 수를 줄인다
    br_head = [TH("항목", "Measure", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
               TH("코스피", "KOSPI", "n"), TH("코스닥", "KOSDAQ", "n"),
               TH("검증", "Verified", "n opt")]
    br_rows = [
        _brow("상승 / 하락 종목", "Advancing / declining",
              "지수 방향과 어긋나면 대형주 몇 개가 지수를 움직인 것입니다",
              "If it disagrees with the index, a few heavyweights moved it",
              n(ksb.get("advancing"), 0) + " / " + n(ksb.get("declining"), 0),
              n(kqb.get("advancing"), 0) + " / " + n(kqb.get("declining"), 0), True),
        _brow("오른 종목 비율", "Share advancing",
              "열 종목 가운데 몇 개가 올랐는지",
              "How many in ten rose",
              "열에 " + n(C["adv_per_ten"], 0), "열에 " + n(C["adv_per_ten_q"], 0)),
        # 상승/하락 «배수» — 1.00 이 갈림선이다. 개수만 싣던 동안 재검증기가
        # 「비율을 판에서 찾지 못했다」를 날마다 냈다. 세어 놓고 안 적은 것이다.
        _brow("상승 / 하락 배수", "Advance / decline ratio",
              "1.00 이 갈림선입니다. 1 보다 크면 오른 종목이 더 많습니다",
              "1.00 is the dividing line; above it, more rose than fell",
              _adr(ksb), _adr(kqb)),
        _brow("52주 구간 내 위치", "Position in the 52-week range",
              "(종가 &minus; 저) &divide; (고 &minus; 저). 지금이 비싼 자리인지",
              "(close &minus; low) / (high &minus; low)",
              n(C["pos52_ks"], 1) + "%", n(C["pos52_kq"], 1) + "%"),
        _brow("상한 / 하한", "Limit up / down", "&nbsp;", "&nbsp;",
              n(ksb.get("limit_up"), 0) + " / " + n(ksb.get("limit_down"), 0),
              n(kqb.get("limit_up"), 0) + " / " + n(kqb.get("limit_down"), 0)),
    ]
    breadth = tbl("시장의 폭 &mdash; " + DK(C["prev_kr"]), "Market breadth &mdash; " + DE(C["prev_kr"]),
                  br_head, br_rows, cls="data compact",
                  foot_ko="<strong>52주 최고는 네이버 지수 페이지 표기 그대로</strong>이며 최근 종가 흐름과 "
                          "차이가 큽니다 &mdash; 검증 노트를 보십시오 " + VF_N + ".",
                  foot_en="<strong>The 52-week high is as published by Naver</strong> and sits far above recent "
                          "closes &mdash; see the verification notes " + VF_N + ".")

    kr_stk = _stock_table("국내 주요 종목 &mdash; " + DK(C["prev_kr"]) + " 마감, 단위 원",
                          "Korean stocks &mdash; " + DE(C["prev_kr"]) + " close, in won",
                          C["kr_top"], C["kr_bot"], C["why"],
                          foot_ko=C["kr_stk_foot_ko"], foot_en=C["kr_stk_foot_en"], dp=0)

    a, b = N.get("korea_lede", C["fb_korea"][0], C["fb_korea"][1])
    if CORE[0]:
        # 「시장의 폭」을 되살렸다 — 52주 구간 내 위치는 「지금이 비싼 자리인가」에
        # 답하는 유일한 값이고, 카드로는 담기지 않는다(재검증기도 이 값을 찾는다).
        # 종목은 **옆으로 세워 스무 개**를 싣는다(네 개로는 아무 말도 못 한다).
        # **지수표와 폭표를 하나로 합친다.** 둘 다 「코스피/코스닥이 지금 어떤
        # 상태인가」를 말하는데 캡션과 꼬리말을 따로 달고 있었고, 지수표가 두
        # 줄뿐이라 옆 칸에 맞춰 늘어나며 103px 이 비었다. 한 표로 합치면 그
        # 빈자리가 사라지고, 옆 칸에는 업종표가 들어간다.
        snap = _kr_snapshot_core(C, kr_idx, breadth)
        return (lede(a, b) + '\n<div class="duo">\n' + snap + "\n"
                + (_sector_kr_core(C) or "") + '\n</div>\n'
                + _stock_core("국내 종목 &mdash; " + DK(C["prev_kr"]) + " 마감, 원",
                              "Korean stocks &mdash; " + DE(C["prev_kr"]) + ", in won",
                              *_wide(C["S"], 10), why=C["why"],
                              foot_ko=C["kr_stk_foot_ko"], foot_en=C["kr_stk_foot_en"], dp=0)
                # 등락 종목 수 추이도 핵심본에 싣는다(2026-09-12). 하루치 폭은
                # 위 표가 말하지만 **「며칠째 그런가」는 추이만 말한다** — 지수와
                # 폭이 어긋난 날을 찾는 것이 이 표의 쓸모다. 접는 자리가 없으므로
                # 표를 그대로 세운다.
                + ("\n" + C["breadth_trend"] if C.get("breadth_trend") else ""))
    return (lede(a, b) + "\n" + kr_idx + "\n" + breadth + "\n" + kr_stk + "\n"
            + exp("업종 상위·하위와 등락 종목 수 추이",
                  "Sector leaders and laggards, and breadth over time",
                  C["sector_tbl"] + "\n" + C["breadth_trend"]))


def sec_flows(C):
    """03 수급 · 증시 주변자금 — 요건 8. 외국인/기관/개인 · 예탁금 · 신용 · 매물대."""
    N, kf, qf, KSI, mfl = C["N"], C["kf"], C["qf"], C["KSI"], C["mfl"]
    head = [TH("주체 &middot; 항목", "Who / what", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
            TH("코스피", "KOSPI", "n"), TH("코스닥", "KOSDAQ", "n"), TH("검증", "Verified", "n opt")]
    rows = [
        _brow("외국인 순매수", "Foreign net buying",
              "방향보다 <strong>전날 대비 변화</strong>가 큽니다 &mdash; 팔던 손이 멎는 것만으로 지수가 움직입니다",
              "The change matters more than the level",
              eokc(kf.get("foreign")), eokc(qf.get("foreign")), True),
        _brow("기관 순매수", "Institutions", "연기금·투신·보험", "Pensions, funds, insurers",
              eokc(kf.get("institution")), eokc(qf.get("institution"))),
        _brow("&nbsp;&nbsp;└ 연기금", "&nbsp;&nbsp;of which pensions",
              "국민연금 등 &mdash; 하락장에서 받치는 손인지 보십시오", "NPS and other pension funds",
              eokc(kf.get("pension")), eokc(qf.get("pension"))),
        _brow("&nbsp;&nbsp;└ 금융투자", "&nbsp;&nbsp;of which broker-dealers",
              "증권사 자기매매 &mdash; ETF 설정·차익거래가 섞여 방향 해석은 조심",
              "Prop desks; ETF creation and arbitrage blur the signal",
              eokc(kf.get("fin_invest")), eokc(qf.get("fin_invest"))),
        _brow("&nbsp;&nbsp;└ 투신", "&nbsp;&nbsp;of which asset managers", "공모펀드 자금",
              "Mutual-fund money", eokc(kf.get("trust")), eokc(qf.get("trust"))),
        _brow("기타법인", "Other corporates",
              "일반 법인 &mdash; 자사주 매입·지분 취득이 여기 잡힙니다",
              "Non-financial companies; buybacks and stake purchases land here",
              eokc(kf.get("corp")), eokc(qf.get("corp"))),
        _brow("개인 순매수", "Retail", "외국인·기관이 판 것을 누가 받았는지",
              "Who absorbed what the others sold", eokc(kf.get("retail")), eokc(qf.get("retail"))),
        _brow("프로그램 비차익", "Non-arb programme",
              "크게 마이너스면 <strong>바스켓 매도</strong>가 지수를 눌렀다는 신호입니다",
              "Deeply negative means basket selling weighed on the index",
              eokc((KSI.get("program_trading") or {}).get("non_arb")),
              eokc((C["KQI"].get("program_trading") or {}).get("non_arb"))),
    ]
    flow_tbl = tbl("투자자별 순매수 &mdash; " + DK(C["prev_kr"]) + ", 단위 원",
                   "Net buying by investor type &mdash; " + DE(C["prev_kr"]),
                   head, rows, cls="data compact",
                   foot_ko=C["flow_foot_ko"], foot_en=C["flow_foot_en"])

    # 증시 주변자금 — 예탁금·신용·펀드. **증감은 *_delta 를 쓴다**(지침 1절).
    mh = [TH("항목", "Item", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
          TH("잔액", "Level", "n"), TH("전일 대비", "Change", "n"),
          TH("10영업일 흐름", "10 sessions", "n sparkcell"), TH("검증", "Verified", "n opt")]
    ser = (C["D"].get("money_flow") or {}).get("series") or []

    def _sp(key):
        vals = [r.get(key) for r in ser if r.get(key) is not None]
        return sparkline(vals[::-1] if vals else [])

    mrows = [
        _mrow("고객예탁금", "Customer deposits",
              "<strong>증시로 들어와 대기 중인 돈</strong>입니다. 늘면 살 힘이 붙습니다",
              "Cash parked and waiting to buy",
              jo(mfl.get("deposit")) + "원", eok(mfl.get("deposit_delta")), _sp("deposit"), True),
        _mrow("신용융자 잔고", "Margin loans",
              "<strong>빌려서 산 돈</strong>입니다. 늘면 오를 때도 내릴 때도 폭이 커집니다",
              "Money borrowed to buy; it amplifies both directions",
              jo(mfl.get("credit_balance")) + "원", eok(mfl.get("credit_balance_delta")),
              _sp("credit_balance")),
        _mrow("주식형 펀드", "Equity funds", "간접 투자 쪽 자금", "Indirect flows",
              jo(mfl.get("fund_equity")) + "원", eok(mfl.get("fund_equity_delta")),
              _sp("fund_equity")),
        _mrow("채권형 펀드", "Bond funds", "위험을 덜 때 이쪽이 늡니다",
              "This grows when risk comes off",
              jo(mfl.get("fund_bond")) + "원", eok(mfl.get("fund_bond_delta")),
              _sp("fund_bond")),
    ]
    # 원천이 통째로 실패하면 **표를 빼고** 그 사실을 판에 적는다 — 빈 「비고」 칸을
    # 남기거나 잔액을 「—」로 채워 넣는 것이 가장 나쁘다(지침 3절 2번).
    if not mfl.get("date"):
        money_tbl = ('<p class="tbl-foot">' + L(
            "<strong>증시 주변자금(예탁금&middot;신용융자&middot;펀드)은 오늘 확보하지 못했습니다</strong> "
            "&mdash; 수집기가 원천에서 항목을 찾지 못했습니다. 값을 지어내지 않고 표를 뺐습니다 "
            "<span class=\"vf none\">NOT FOUND</span>.",
            "<strong>Deposits, margin loans and fund flows are unavailable today</strong> &mdash; the collector "
            "could not find the items at the source. The table is omitted rather than filled with invented "
            "values <span class=\"vf none\">NOT FOUND</span>.") + '</p>')
        return _flows_body(C, N, flow_tbl, money_tbl)
    money_tbl = tbl("증시 주변자금 &mdash; " + DK(d(mfl["date"])) + " 기준",
                    "Money around the market &mdash; as of " + DE(d(mfl["date"])),
                    mh, mrows, cls="data compact",
                    foot_ko="<strong>신용융자와 예탁금은 결제일 기준</strong>이라 종가일보다 1~2영업일 "
                            "늦습니다 " + VF_MD + ". 증감은 네이버가 주는 부호 없는 값이 아니라 "
                            "<strong>계열에서 계산한 실제 증감</strong>입니다 " + VF_C + ". "
                            "스파크라인의 세로 축은 <strong>줄마다 따로 맞췄으므로 높이를 줄끼리 견주지 마십시오.</strong>",
                    foot_en="<strong>Deposits and margin balances are on a settlement basis</strong>, one to two "
                            "sessions behind the close " + VF_MD + ". Changes are computed from the series, not "
                            "taken from the unsigned figure Naver publishes " + VF_C + ". "
                            "<strong>Each sparkline is scaled to its own row</strong> &mdash; do not compare heights.")

    return _flows_body(C, N, flow_tbl, money_tbl)


def _flows_body(C, N, flow_tbl, money_tbl):
    """03절 본문 조립 — 증시 주변자금 표가 빠진 날에도 같은 순서로 낸다."""
    body = lede(*N.get("flows_lede", C["fb_flows"][0], C["fb_flows"][1]))
    if CORE[0]:
        # 핵심본에도 **투자자별 추이와 매물대**를 싣는다(2026-09-12). 하루치
        # 수급은 위 표가 말하지만 「팔던 손이 멎었는가」는 추이라야 보이고,
        # 매물대는 「올라갈 때 어디서 물량을 만나는가」에 답한다.
        #
        # **짝은 재서 짓는다.** [당일|주변자금] [추이|매물대] 로 두었더니
        # 인쇄 폭 718px 에서 105px 이 한쪽에서만 비었다. 「수급 둘」과
        # 「자금·매물대 둘」로 갈라 놓으면 높이가 맞고, 읽는 순서도
        # 「오늘 → 열흘」 「있는 돈 → 쌓인 물량」으로 이어진다.
        rows = [[flow_tbl, C.get("inv_trend")], [money_tbl, C.get("supply_tbl")]]
        for pair in rows:
            cells = [t for t in pair if t]
            if cells:
                body += '\n<div class="duo">\n' + "\n".join(cells) + '\n</div>'
        return body
    body += "\n" + flow_tbl + "\n" + money_tbl
    # 매물대는 근사이고, 그날의 결정보다 추이로 읽는 값이다.
    if C["supply_tbl"]:
        body += "\n" + C["supply_tbl"]
    body += "\n" + exp("투자자별 순매수 추이 &mdash; 최근 10거래일",
                       "Net buying by investor type &mdash; last 10 sessions", C["inv_trend"])
    return body


# 순위 유의 문구(RANK_NOTE)는 **한 판에 한 번만** 온문장으로 둔다(2026-12-19 사용자
# 요청 「중복되는 게 있으면 줄이고」). 국내 종목 표 꼬리말이 이미 그 문장을 실었으면
# 해외 쪽은 짧은 가리킴으로 바꾼다 &mdash; 같은 마흔 자짜리 문장이 국내·해외에 두 번
# 서던 것을 걷는다. 국내 표가 그 문장을 싣지 않은 날(주말 판 등)은 해외에 온문장을 둔다.
RANK_PTR_KO = ("<strong>「상위&middot;하위」는 순위</strong>라 하위에도 오른 종목이 들 수 있습니다 "
               "&mdash; 국내 종목 표와 같습니다.")
RANK_PTR_EN = ("<strong>Top and bottom are ranks</strong> &mdash; read the sign, as in the Korean table.")


def _kr_has_rank(C):
    return RANK_NOTE_KO in (C.get("kr_stk_foot_ko") or "")


def _rank_note_ko(C):
    return RANK_PTR_KO if _kr_has_rank(C) else RANK_NOTE_KO


def _rank_note_en(C):
    return RANK_PTR_EN if _kr_has_rank(C) else RANK_NOTE_EN


def _us_foot(C, strip=False):
    """미국 종목 표 꼬리말. strip=True 면(핵심본 3단 표가 있는 날) 순위 문구를 아예
    빼고 3단 꼬리말에 맡긴다. 아니면 국내 표에 이미 있을 때 짧은 가리킴으로 바꾼다."""
    ko, en = C["us_stk_foot_ko"], C["us_stk_foot_en"]
    if strip:
        return ko.replace(" " + RANK_NOTE_KO, ""), en.replace(" " + RANK_NOTE_EN, "")
    if _kr_has_rank(C):
        return ko.replace(RANK_NOTE_KO, RANK_PTR_KO), en.replace(RANK_NOTE_EN, RANK_PTR_EN)
    return ko, en


def sec_global(C):
    """04 간밤 해외 — 미국·유럽·아시아를 **한 절에** 넣는다(지침 7절 압축)."""
    I, N = C["I"], C["N"]
    idx_head = [TH("지수", "Index", "wrap"), TH("지역", "Region", "wrap"),
                TH("종가", "Close", "n"), TH("등락률", "Change %", "n"), THP(),
                TH("검증", "Verified", "n opt")]
    # 핵심본에서도 **아시아와 유럽 지수를 빼지 않는다.** 여섯 개만 세웠더니
    # 옆의 업종표보다 65px 짧아 칸 아래가 비었는데, 정작 홍콩&middot;상하이
    # &middot;가권&middot;DAX 는 실려 있지도 않았다 &mdash; 중화권 개별 종목은
    # 3단에 있으면서 그 지수가 없는 판이었다. 빈자리에 그것을 넣는다.
    CORE_KEYS = ("dow", "sp500", "nasdaq", "sox", "vix", "stoxx600", "dax",
                 "nikkei", "hangseng", "shanghai", "taiwan")
    SPEC = [("dow", "다우", "Dow", "미국", "US"), ("sp500", "S&amp;P 500", "S&amp;P 500", "미국", "US"),
            ("nasdaq", "나스닥", "NASDAQ", "미국", "US"), ("sox", "SOX (반도체)", "SOX", "미국", "US"),
            ("vix", "VIX", "VIX", "미국", "US"),
            ("stoxx600", "STOXX 600", "STOXX 600", "유럽", "Europe"),
            ("dax", "DAX", "DAX", "유럽", "Europe"), ("ftse", "FTSE 100", "FTSE 100", "유럽", "Europe"),
            ("nikkei", "니케이", "Nikkei", "아시아", "Asia"),
            ("hangseng", "항셍", "Hang Seng", "아시아", "Asia"),
            ("shanghai", "상하이", "Shanghai", "아시아", "Asia"),
            ("taiwan", "가권", "Taiwan", "아시아", "Asia")]
    rows = []
    for k, ko, en, rk, re_ in SPEC:
        v = I.get(k)
        if not v:
            continue
        if CORE[0] and k not in CORE_KEYS:
            continue
        hl = ' class="hl"' if k in ("sox", "taiwan") else ''
        rows.append('      <tr' + hl + '><th class="wrap">' + L(ko, en) + '</th>'
                    '<td class="wrap">' + L(rk, re_) + '</td>'
                    '<td class="n">' + n(v["close"]) + '</td>' + _cell(v["change_pct"])
                    + perf_cells(v.get("perf")) + '<td class="n opt">' + VF_MD + '</td></tr>')
    gidx = tbl("해외 지수 &mdash; " + DK(C["prev_us"]) + " 현지 마감",
               "Overseas indices &mdash; local close, " + DE(C["prev_us"]),
               idx_head, rows, cls="data compact",
               foot_ko="<strong>아시아는 미국보다 먼저 닫습니다</strong> &mdash; 같은 날짜라도 아시아는 "
                       "미국 장중에 나온 소식을 모르는 채 거래를 끝냅니다 " + VF_C + ". "
                       "<strong>가권은 TSMC 비중이 커 반도체 투심의 대리 지표</strong>로 봅니다.",
               foot_en="<strong>Asia closes before New York</strong> &mdash; on the same date, Asia trades without "
                       "knowing what the US session brings " + VF_C + ". <strong>Taiwan, TSMC-heavy, reads as a "
                       "proxy for semiconductor sentiment.</strong>")

    us_stk = _stock_table("미국 주요 종목 &mdash; " + DK(C["prev_us"]) + ", 단위 달러",
                          "US stocks &mdash; " + DE(C["prev_us"]) + ", in dollars",
                          C["us_top"], C["us_bot"], C["why"],
                          foot_ko=_us_foot(C)[0], foot_en=_us_foot(C)[1])

    a, b = N.get("global_lede", C["fb_global"][0], C["fb_global"][1])
    if CORE[0]:
        trio = "".join(x for x in (
            _region_core(C, "eu_stocks", "유럽 &mdash; 거래 통화 기준", "Europe &mdash; local currency"),
            _region_core(C, "jp_stocks", "일본 &mdash; 단위 엔", "Japan &mdash; in yen"),
            _region_core(C, "cn_stocks", "중화권 &mdash; 본토 CNY &middot; 홍콩 HKD",
                         "Greater China &mdash; CNY and HKD"),
        ) if x)
        trio_foot = ('<p class="tbl-foot">' + L(
            "세 표는 <strong>통화가 다 다릅니다</strong>(EUR&middot;GBp&middot;CHF&middot;JPY&middot;CNY"
            "&middot;HKD) &mdash; <strong>종가는 견주지 말고 등락률로 견주십시오.</strong> 도쿄와 홍콩은 "
            "국내 오후에 닫으므로 <strong>미국 장중 소식을 모르는 값</strong>입니다 " + VF_MD + ". "
            "<strong>위 미국 표까지 네 표 모두</strong> &mdash; " + _rank_note_ko(C),
            "The three tables are in <strong>different currencies</strong> (EUR, GBp, CHF, JPY, CNY, HKD) "
            "&mdash; <strong>compare percentages, not price levels.</strong> Tokyo and Hong Kong close "
            "before the US session " + VF_MD + ". <strong>For all four tables, the US one above "
            "included</strong> &mdash; " + _rank_note_en(C)) + '</p>')
        # 순위 유의 문구는 바로 아래 3단 표 꼬리말에 한 번만 둔다 &mdash; 미국 표에도
        # 달면 같은 절에 같은 문장이 두 번 선다(2026-10-27 요청). 3단 표가 없는 날만
        # 미국 표에 남긴다.
        us_foot_ko, us_foot_en = _us_foot(C, strip=bool(trio))
        # 업종 ETF 는 「어느 업종에 돈이 붙었나」를 한 표로 말한다 &mdash; 금리가
        # 움직인 날에는 이것이 지수보다 많은 것을 설명한다(은행↑ 유틸리티↓).
        # 해외 지수와 업종 ETF 는 둘 다 열이 적어 나란히 세운다 &mdash; 「어디가
        # 얼마나」와 「어느 업종에 돈이 붙었나」를 한눈에 붙여 읽게 된다.
        # 업종은 **여섯으로 줄여 왼쪽 지수표와 줄 수를 맞춘다**(_sector_core).
        return (lede(a, b) + '\n<div class="duo">\n' + gidx + "\n"
                + (_sector_core(C, keep=8) or "") + '\n</div>\n'
                + _stock_core("미국 종목 &mdash; " + DK(C["prev_us"]) + ", 달러",
                              "US stocks &mdash; " + DE(C["prev_us"]) + ", in dollars",
                              C["us_top"], C["us_bot"], C["why"],
                              foot_ko=us_foot_ko, foot_en=us_foot_en)
                + ("\n<div class=\"trio\">\n" + trio + "\n</div>\n" + trio_foot if trio else ""))
    return (lede(a, b) + "\n" + gidx + "\n" + us_stk + "\n"
            + exp("미국 업종 ETF &middot; 유럽 &middot; 일본 &middot; 중국 개별 종목",
                  "US sector ETFs, and single stocks in Europe, Japan and China",
                  C["us_sec_tbl"] + "\n" + C["eu_tbl"] + "\n" + C["jp_tbl"] + "\n" + C["cn_tbl"]))


def sec_earnings(C):
    """05 실적 · 컨퍼런스콜 — 요건 3. **기사 원문 그대로** 싣는다."""
    N = C["N"]
    E = (C["D"].get("earnings") or {})
    items = E.get("items") or []
    a, b = N.get("earnings_lede",
                 ("오늘 수집분에서 실적&middot;컨퍼런스콜을 다룬 대목이 <strong>" + str(len(items))
                  + "건</strong> 나왔습니다"
                  + ("(컨퍼런스콜 언급 " + str(E.get("with_call", 0)) + "건)." if items else ".")
                  + " 아래는 <strong>기사 본문을 그대로</strong> 옮긴 것입니다 " + VF_1 + "."
                  if items else
                  "<strong>오늘 수집분에는 실적&middot;컨퍼런스콜을 다룬 기사가 없습니다</strong> " + VF_N
                  + " &mdash; 지어내지 않고 비워 둡니다."),
                 ("Today&rsquo;s collection contains <strong>" + str(len(items))
                  + "</strong> passages on results and calls; the text below is quoted verbatim " + VF_1 + "."
                  if items else
                  "<strong>No article in today&rsquo;s collection covers results or calls</strong> " + VF_N + "."))
    if not items:
        return lede(a, b)

    VERD = {"beat": ("<span class=\"vf ok\">상회</span>", "<span class=\"vf ok\">BEAT</span>"),
            "miss": ("<span class=\"vf bad\">하회</span>", "<span class=\"vf bad\">MISS</span>")}
    head = [TH("기업", "Company", "wrap"), TH("기사에서", "From the article", "wrap"),
            TH("판정", "Verdict", "n"), TH("컨콜", "Call", "n"), TH("검증", "Verified", "n opt")]
    rows = []
    for e in items[:8]:
        vk, ve = VERD.get(e.get("verdict"), ("&mdash;", "&mdash;"))
        px = C["price_of"](e["company"])
        rows.append('      <tr' + (' class="hl"' if e.get("has_call") else '') + '>'
                    '<th class="wrap">' + esc(e["company"])
                    + ('<span class="sub">' + px + '</span>' if px else '') + '</th>'
                    '<td class="wrap">' + esc(e["quotes"][0])[:220] + '</td>'
                    '<td class="n">' + L(vk, ve) + '</td>'
                    '<td class="n">' + ("&#9679;" if e.get("has_call") else "&mdash;") + '</td>'
                    '<td class="n opt">' + VF_1 + '</td></tr>')
    t = tbl("실적 &middot; 컨퍼런스콜 &mdash; 오늘 수집분",
            "Results and calls &mdash; from today&rsquo;s collection", head, rows,
            cls="data compact",
            foot_ko="<strong>판정은 기사에 「상회」·「하회」라고 적혀 있을 때만</strong> 답니다 &mdash; "
                    "컨센서스를 저희가 다시 계산한 것이 아닙니다 " + VF_1 + ". 「컨콜」 표시는 그 기사에 "
                    "컨퍼런스콜 발언이 인용된 경우입니다. <strong>이름 밑 숫자는 그 종목의 직전 마감</strong>입니다.",
            foot_en="<strong>A verdict appears only where the article itself says beat or miss</strong> &mdash; we do "
                    "not recompute consensus " + VF_1 + ". The call marker means the article quotes the earnings "
                    "call. <strong>The figure under each name is that stock&rsquo;s last close.</strong>")

    calls = [e for e in items if e.get("call_quotes")]
    body = lede(a, b) + "\n" + t
    if calls:
        cc = "\n".join(
            card(e["company"] + " &mdash; 컨퍼런스콜", e["company"] + " &mdash; earnings call",
                 " ".join(esc(q) for q in e["call_quotes"][:2])[:420] + " " + VF_1,
                 " ".join(esc(q) for q in e["call_quotes"][:2])[:420] + " " + VF_1)
            for e in calls[:3])
        body += '\n<div class="soft-grid">\n' + cc + '\n</div>'
    return body


def sec_macro(C):
    """06 금리 · 환율 · 원자재 — 세 절이던 것을 하나로(지침 7절 압축)."""
    I, ru, N, ec, rk = C["I"], C["ru"], C["N"], C["ec"], C["rk"]
    h = [TH("항목", "Item", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
         TH("현재", "Level", "n"), TH("전일 대비", "Change", "n"),
         TH("검증", "Verified", "n opt")]
    # 핵심본에서는 2년·10년을 바로 아래 「핵심 만기」 곡선표가 기간 변화와 함께
    # 싣는다 &mdash; 금리표에도 두면 같은 숫자가 한 칸에 두 번 선다(2026-12-19).
    ust_rows = [
        _brow("미 국채 2년", "US 2-year",
              "<strong>정책금리 기대</strong>가 가장 먼저 붙는 만기입니다",
              "Where policy expectations show up first",
              (n(ru["curve"].get("ust2y"), 3) + "%" if ru["curve"].get("ust2y") is not None else n(None)), bp(ru["change_bp"].get("ust2y")), True),
        _brow("미 국채 10년", "US 10-year",
              "국내 성장주&middot;반도체의 <strong>할인율</strong>입니다",
              "The discount rate on Korean growth and semis",
              (n(ru["curve"]["ust10y"], 3) + "%" if ru["curve"]["ust10y"] is not None else n(None)), bp(ru["change_bp"]["ust10y"]), True),
    ]
    rows = ([] if CORE[0] else ust_rows) + [
        # 30년은 바로 아래(핵심본)·상세(전체 판)의 곡선표에 있다 &mdash; 여기선 뺀다
        # (2026-12-19 「중복 줄이기」). 2년·10년은 기울기를 읽는 자리라 남긴다.
        _brow("10년 &minus; 2년", "10s minus 2s",
              "<strong>기울기</strong>. 가팔라지면 성장&middot;물가 쪽, 눌리면 정책 쪽입니다",
              "The slope &mdash; steepening is growth, flattening is policy",
              bp(ru.get("spread_10y_2y_bp"), 0), "&mdash;"),
        _brow("국고채 10년", "Korea 10-year", "한미 금리차가 원화 방향과 직결됩니다",
              "The Korea&ndash;US gap drives the won",
              n((ec.get("ktb10y") or {}).get("value"), 3) + "%",
              bp(((rk.get("perf") or {}).get("ktb10y") or {}).get("w1"))),
        _brow("한미 10년 금리차", "Korea minus US, 10-year",
              "마이너스면 <strong>국내 금리가 미국보다 낮다</strong>는 뜻이고 원화에 부담입니다",
              "Negative means Korean yields sit below US yields",
              bp(C["kr_us_gap"], 1), "&mdash;"),
        _brow("COFIX (신규취급액)", "COFIX, new loans",
              "<strong>고객 대출금리에 직결</strong>됩니다", "Feeds directly into retail loan rates",
              n(rk.get("cofix_new"), 2) + "%", "&mdash;"),
    ] + ([] if CORE[0] else [
        _brow("MOVE", "MOVE", "채권판 VIX. 금리가 움직여도 이게 죽어 있으면 안도입니다",
              "The VIX of bonds", n(I["move"]["close"]), pct(I["move"]["change_pct"]))
    ]) + [
    ]
    rates = tbl("금리 &mdash; " + DK(C["prev_us"]) + " 확정",
                "Rates &mdash; official fixings, " + DE(C["prev_us"]), h, rows,
                cls="data compact",
                foot_ko="미 국채는 <strong>재무부 확정 고시</strong>이고 " + VF_OK + ", 국고채는 한국은행 "
                        "ECOS 입니다. <strong>한미 금리차는 같은 만기끼리 뺀 값</strong>입니다 " + VF_C + ". "
                        + ("미 국채 2년&middot;10년을 비롯한 <strong>핵심 만기는 바로 아래 곡선표</strong>에, "
                           "만기 열한 개 전부는 전체 판에 있습니다."
                           if CORE[0] else "만기 열한 개 전부는 아래 상세에 있습니다."),
                foot_en="US yields are <strong>Treasury official fixings</strong> " + VF_OK + "; Korean yields come "
                        "from ECOS. <strong>The gap is same-maturity subtraction</strong> " + VF_C + ". "
                        + ("The <strong>key US maturities, 2- and 10-year included, are just below</strong>; "
                           "all eleven are in the full edition."
                           if CORE[0] else "The full eleven-point curve is in the detail below."))

    a, b = N.get("macro_lede", C["fb_macro"][0], C["fb_macro"][1])
    val = V2.valuation(N)                 # 밸류에이션 위치(v2) — 공식 출처가 있을 때만
    val = ("\n" + val) if val else ""
    if CORE[0]:
        # 원자재를 한 줄로 깔면 표 하나가 쪽 폭을 통째로 먹는다. 열이 여덟인
        # 준비 단계 표(cm_tbl)는 반 칸에 넣으면 넘치므로(700~1600px 에서 최대
        # 246px) **이름·종가·등락률 셋으로 줄인 판**을 따로 만들어 오른 칸에
        # 환율 밑으로 세운다.
        #
        # **어느 표를 어느 칸에 두는지는 재서 정한다.** 격자 한 줄의 높이는 두 칸
        # 중 **큰 쪽**이므로, 짝을 잘못 지으면 반대쪽 아래가 그대로 빈다. 기간
        # 줄이 들어오면서 곡선표(만기 열하나)가 커져 「환율+곡선」 쪽이 931px,
        # 「금리+원자재」 쪽이 648px 이 됐다 — 283px 이 한쪽에서만 비었고 그것이
        # 여섯 쪽을 일곱 쪽으로 넘겼다. 짝을 **금리+곡선 / 환율+원자재** 로 바꾸면
        # 806 대 773 으로 맞고, 덤으로 금리 이야기가 한 칸에 모인다.
        # 달러 상대 통화도 핵심본에 싣는다(2026-09-12). 원화 표의 꼬리말이
        # 「빗금 방향이 반대」라고 말해 놓고 정작 그 표가 없으면, 읽는 사람이
        # 규칙만 듣고 대조할 자리를 못 찾는다.
        #
        # **다만 그것을 오른 칸에 얹자 균형이 깨졌다.** 인쇄 폭 718px 에서
        # 왼 칸 693px · 오른 칸 1301px 이 되어 **왼쪽 아래가 611px 비었다.**
        # 격자 한 줄의 높이는 큰 쪽을 따르므로 그 빈자리가 그대로 종이에
        # 남는다. 원자재를 왼 칸으로 옮겨 둘을 맞춘다 — 덤으로 금리 이야기와
        # 값 이야기가 한 칸씩 모인다.
        return (lede(a, b) + '\n<div class="duo">\n'
                + '<div>\n' + rates + "\n" + (_curve_core(C) or "") + "\n"
                + (_cm_core(C) or "") + '\n</div>\n'
                + '<div>\n' + C["fx_tbl"] + "\n" + C["usdfx_tbl"] + '\n</div>\n</div>'
                + val)
    return (lede(a, b) + "\n" + rates + "\n" + C["fx_tbl"] + "\n" + C["cm_tbl"] + "\n"
            + exp("미 재무부 곡선 만기 11개 &middot; 달러 상대 통화",
                  "The full US curve and the dollar crosses",
                  C["curve_tbl"] + "\n" + C["usdfx_tbl"]) + val)


def sec_deep(C):
    """07 심층 분석 — 요건 6. **큰 이벤트가 있는 날만** 실린다."""
    N = C["N"]
    dp = N.d.get("deep")
    if not isinstance(dp, dict) or not dp.get("title_ko"):
        return None
    N.used.add("deep")
    # 핵심판에도 특별판을 **블록·표까지 전부** 싣는다(2026-11-27 사용자 지시
    # 「앞으로 핵심본에도 특별판 블록 전부 넣어줘」). 예전에 핵심판을 줄이던
    # full_only · core_all · core_blocks2 · table2_full_only 는 이제 읽지 않는다 —
    # 옛 서술 파일에 남아 있어도 무시된다.
    # 고정 다섯 칸(v2) — 쓰면 lede 바로 밑에 한눈 표로 서고, 깊은 블록(4개 이하)은
    # 그 밑에 그대로 남는다. 칸이 블록을 대신하지 않는다(블록이 빠지면 ⑦ 이 막는다).
    slots = V2.deep_slots(dp)
    blocks = [lede(dp.get("lede_ko", ""), dp.get("lede_en", "")) + ("\n" + slots if slots else "")]
    for row in dp.get("blocks", []):
        blocks.append(card(row.get("q_ko", ""), row.get("q_en", ""),
                           row.get("a_ko", ""), row.get("a_en", "")))
    body = blocks[0] + '\n<div class="soft-grid">\n' + "\n".join(blocks[1:]) + '\n</div>'
    if dp.get("table"):
        body += "\n" + dp["table"]
    # 제2부(선택) — 같은 특별판 안에서 표 뒤에 이어지는 두 번째 주제.
    # 카드가 표보다 앞서 버리지 않도록 lede2 · blocks2 · table2 를 따로 받는다.
    b2 = dp.get("blocks2") or []
    if b2:
        cards2 = [card(r.get("q_ko", ""), r.get("q_en", ""), r.get("a_ko", ""), r.get("a_en", ""))
                  for r in b2]
        body += ("\n" + lede(dp.get("lede2_ko", ""), dp.get("lede2_en", ""))
                 + '\n<div class="soft-grid">\n' + "\n".join(cards2) + '\n</div>')
        if dp.get("table2"):
            body += "\n" + dp["table2"]
    return (dp["title_ko"], dp.get("title_en", dp["title_ko"]), body)


def _holiday_dates(C):
    """휴장일 자료(holidays.json)에서 오늘부터 넉 달 안의 휴장·조기마감 날짜 모음."""
    import json as _json
    path = ROOT + "/data/market/holidays.json"
    out = set()
    try:
        HJ = _json.load(io.open(path, encoding="utf-8"))
    except Exception:                                             # noqa: BLE001
        return out
    today = C["today"]
    horizon = today + datetime.timedelta(days=126)
    for m in HJ.get("markets", []):
        for day in m.get("days", []):
            try:
                dt = d(day["date"])
            except Exception:                                     # noqa: BLE001
                continue
            if today <= dt <= horizon and day.get("kind") != "weekend":
                out.add(dt)
    return out


def sec_calendar(C):
    """08 일정 — **지난 줄은 스스로 빠진다**(지침 7-2-1 ③)."""
    N, today = C["N"], C["today"]
    rows_in = N.d.get("calendar") or []
    head = [TH("일시 (KST)", "When", "wrap"), TH("왜 보는가", "Why it matters", "note wrap"),
            TH("구분", "Type", "wrap"), TH("일정", "Event", "wrap"), TH("검증", "Verified", "n opt")]
    kept, dropped, hol_dup = [], 0, 0
    hol_days = _holiday_dates(C)
    for r in rows_in:
        last = _cal_last(r.get("when_ko", ""), today.year, today)
        if last and last < today:
            dropped += 1
            continue
        # 휴장·폐장 줄은 바로 아래 휴장일 표(목록)가 이미 싣는다 &mdash; 그 날짜가
        # 휴장일 자료에 있으면 일정 표에서 걷는다(2026-12-19 「중복 줄이기」).
        # 휴장일 자료에 없는 날짜는 남긴다 &mdash; 걷으면 아무 데도 안 남는다.
        if (last and last in hol_days
                and re.search(r"휴장|폐장|조기\s*마감", re.sub(r"<[^>]+>", "", r.get("what_ko", "")))):
            hol_dup += 1
            continue
        xk, xe = V2.cal_extra(r)
        kept.append('      <tr' + (' class="hl"' if r.get("hl") else '') + '>'
                    '<th class="wrap">' + r.get("when_ko", "") + '</th>'
                    '<td class="n note">' + L(r.get("why_ko", "&nbsp;") + xk, r.get("why_en", "&nbsp;") + xe) + '</td>'
                    '<td class="wrap">' + L(r.get("type_ko", ""), r.get("type_en", "")) + '</td>'
                    '<td class="wrap">' + L(r.get("what_ko", ""), r.get("what_en", "")) + '</td>'
                    '<td class="n opt">' + VF_1 + '</td></tr>')
    C["cal_dropped"] = dropped

    if not kept:
        return lede("<strong>오늘 실을 예정 일정이 서술 파일에 없습니다</strong> " + VF_N
                    + " &mdash; 지어내지 않고 비워 둡니다.",
                    "<strong>No forward calendar was supplied for today</strong> " + VF_N + ".")
    t = tbl("예정 일정 &mdash; " + DK(today) + " 이후 (한국시간)",
            "Scheduled events from " + DE(today) + ", KST", head, kept, cls="data compact",
            foot_ko="<strong>지난 줄은 스스로 빠집니다</strong> &mdash; 오늘 " + str(dropped) + "줄을 걷어냈습니다 "
                    + VF_C + ". "
                    + (("휴장&middot;조기마감 " + str(hol_dup) + "건은 <strong>아래 휴장일 목록</strong>에만 둡니다. ")
                       if hol_dup else "") + "<strong>컨센서스와 전망은 결과가 아닙니다.</strong> 거래소가 일정을 바꾸므로 "
                            "주문 직전 다시 확인하십시오.",
            foot_en="<strong>Elapsed rows drop out on their own</strong> &mdash; " + str(dropped)
                    + " removed today " + VF_C + ". "
                    + ((str(hol_dup) + " holiday rows are listed only in the holiday list below. ")
                       if hol_dup else "") + "<strong>Forecasts are not results.</strong> Exchanges move "
                      "dates; reconfirm before acting.")
    a, b = N.get("calendar_lede",
                 "앞으로 2주 이상을 봅니다. <strong>날짜가 정해져 있고 시장을 움직일 수 있는 것</strong>만 "
                 "넣었습니다 &mdash; 매일 같은 시각에 열리는 개장&middot;마감은 넣지 않습니다.",
                 "Two weeks or more ahead. <strong>Only dated events that can move the market</strong> &mdash; "
                 "recurring opens and closes are left out.")
    body = lede(a, b) + "\n" + t
    # 휴장일은 **자료 파일**에서 온다(지침 7-3절). 이 절 안에 접어서 둔다.
    if CORE[0]:
        hol = _holidays_core(C)
        if hol:
            body += ('\n<h3 class="mini">' + L("휴장일 &mdash; 국내&middot;해외 가까운 순",
                                              "Market holidays &mdash; Korea and overseas") + "</h3>\n" + hol)
        return body
    if C.get("holiday_tbl"):
        body += "\n" + exp("휴장일 &mdash; 국내&middot;해외 앞으로 넉 달",
                           "Market holidays &mdash; Korea and overseas, next four months",
                           C["holiday_tbl"])
    return body


# 고객 응대는 **양이 아니라 질**(2026-12-15 사용자 지시 「양으로 승부하지 말고
# 질로 승부해줘」) — 전체 판 5~6문항, 핵심본은 앞 3문항. 문항마다 근거·판단이
# 바뀌는 신호·「지금은」(고객이 할 일)을 갖춘다(지침 「매번 지킬 것」 2번).
# 6문항을 넘게 써 오면 여기서 잘리지만, 재검증 ⑦ 이 오류로 먼저 막는다 —
# 무엇을 뺄지는 빌더가 아니라 쓰는 쪽이 고른다.
# (예전: 2026-11-12 10·5 → 2026-12-15 6·3)
TALK_FULL, TALK_CORE = 6, 3


def sec_talking(C):
    """09 고객 응대 — 서술 파일의 `talking` 을 전체 판 6·핵심본 3문항까지 싣는다.
    **이 판의 표와 기사에서 나온 숫자로만** 답한다."""
    N = C["N"]
    qs = N.d.get("talking") or []
    if qs:
        N.used.add("talking")
    else:
        qs = C["fb_talking"]
    cards = "\n".join(card("Q. " + q.get("q_ko", ""), "Q. " + q.get("q_en", ""),
                           q.get("a_ko", ""), q.get("a_en", "")) for q in qs[:TALK_CORE if CORE[0] else TALK_FULL])
    a, b = N.get("talking_lede",
                 "아래 답변은 <strong>모두 이 판의 표에서 나온 숫자로만</strong> 만들었습니다. "
                 "<strong>확정된 투자 판단이 아닙니다.</strong>",
                 "Every answer below is built only from the tables in this edition. "
                 "<strong>None of it is a settled investment judgement.</strong>")
    acc = V2.accounts(N)
    acc = (acc + "\n") if acc else ""
    if CORE[0]:
        return acc + '<div class="soft-grid">\n' + cards + '\n</div>'
    return acc + lede(a, b) + '\n<div class="soft-grid">\n' + cards + '\n</div>'


# 서술 슬롯 개수는 **판을 다 짓고 나서** 채운다. 검증 절 안에서 바로 세면
# 그 절 자신의 서술(verify_lede)이 아직 비기 전이라 하나 적게 나온다 —
# 실제로 「자료에서 만든 자리 2곳」이라 적고 3곳이 나갔다.
NUSED, NFB = "<!--n-used-->", "<!--n-fb-->"


def sec_verify_core(C):
    """핵심본의 10절 — 노트 전체 대신 **한 문단**.

    줄인다고 검증을 감추지는 않는다. 무엇을 어디서 가져왔는지, 오늘 무엇을
    확인하지 못했는지, 그리고 **전체 판 어디를 보면 되는지**는 남긴다.
    """
    N = C["N"]
    notes = N.d.get("verify") or []
    if notes:
        N.used.add("verify")
    heads_ko = "; ".join(re.sub(r"<[^>]+>", "", x.get("t_ko", "")) for x in notes[:4])
    heads_en = "; ".join(re.sub(r"<[^>]+>", "", x.get("t_en", "")) for x in notes[:4])
    more_ko = (" 외 %d건" % (len(notes) - 4)) if len(notes) > 4 else ""
    more_en = (" and %d more" % (len(notes) - 4)) if len(notes) > 4 else ""
    return "\n".join((
        # 쪽수를 문장에 박지 않는다(지침 7-0). 「다섯 쪽」이라고 적어 두었는데 실제로는
        # 여섯~일곱 쪽으로 나가고 있었다 — 빌드 시점에 셀 수 없는 수는 아예 말하지 않는다.
        lede("<strong>이것은 핵심본입니다 &mdash; 그날의 결론만 한 장에 담았습니다.</strong> "
             "표의 근거, 만기별 곡선, 지역별 종목표, 검증 노트 전체는 <strong>같은 날짜의 전체 판</strong>에 "
             "그대로 있습니다.",
             "<strong>This is the core edition &mdash; the day's conclusions on a single sheet.</strong> "
             "Supporting tables, the full maturity curve, regional stock tables and the complete "
             "verification notes remain in <strong>the full edition of the same date</strong>."),
        P("<strong>어디서 왔나.</strong> 시세는 야후&middot;네이버&middot;한국은행 ECOS, 미 국채는 "
          "<strong>재무부 일별 고시 확정치</strong>, 사유&middot;일정은 그날 수집한 기사 본문입니다 "
          + VF_MD + ". 누적&middot;스프레드&middot;비율은 <strong>계산</strong>입니다 " + VF_C + ".",
          "<strong>Where it comes from.</strong> Prices from Yahoo, Naver and the Bank of Korea's ECOS; US "
          "Treasuries from <strong>Treasury's official daily par yields</strong>; reasons and calendar items "
          "from article text collected that morning " + VF_MD + ". Cumulative figures, spreads and ratios are "
          "<strong>computed</strong> " + VF_C + "."),
        P("<strong>오늘 짚어 둔 것.</strong> " + (heads_ko + more_ko if notes else
          "그날에만 있는 검증 항목은 없습니다") + ". <strong>받지 못하는 항목</strong>은 VKOSPI("
          "무료 원천 없음, VIX 로 대신합니다)와 미수금&middot;반대매매(금융투자협회 방화벽, 신용융자로 "
          "대신합니다), 한국은행 기준금리(ECOS 샘플 인증키가 0행을 돌려줍니다)입니다 " + VF_N + ".",
          "<strong>Flagged today.</strong> " + (heads_en + more_en if notes else
          "No date-specific verification items") + ". <strong>Still unavailable</strong>: VKOSPI (no free source; "
          "we use the VIX), unpaid balances and forced liquidations (KOFIA firewall; we use margin loans), and the "
          "BOK policy rate (ECOS returns zero rows on the sample key) " + VF_N + "."),
    ))


def sec_verify(C):
    """10 데이터 · 검증 — **대부분 접는다**(지침 7절 압축)."""
    N, D = C["N"], C["D"]
    notes = N.d.get("verify") or []
    if notes:
        N.used.add("verify")
    fixed = [
        ("(a) 묶음마다 기준일이 다릅니다", "(a) The basis date differs by group",
         # 주말·휴장일 판에 「오늘 09시 개장 전」은 틀린 말이다 — 오늘은 열리지 않는다.
         ("<strong>국내 장이 열리지 않는 날이라 「오늘 시세」가 없습니다.</strong> "
          if C["kind"] == "global" else
          "<strong>오늘 09시 개장 전이라 「오늘 시세」는 아직 없습니다.</strong> ") +
         "국내&middot;해외 지수와 종목, "
         "업종 ETF, 미 국채 곡선, 원자재는 모두 <strong>" + DK(C["prev_us"], True) + " 마감</strong>이고, "
         "<strong>환율만 24시간 시장이라 오늘 아침(" + DK(C["today"]) + ") 값</strong>입니다 " + VF_MD + ". "
         + (("예탁금&middot;신용융자는 <strong>" + DK(d(C["mfl"]["date"])) + "</strong> 기준입니다. ")
          if C["mfl"].get("date") else
          "<strong>예탁금&middot;신용융자는 오늘 확보하지 못했습니다</strong> &mdash; 표를 뺐습니다. ") +
         "<strong>기준일이 다른 값을 섞어 읽지 마십시오</strong> &mdash; 표마다 날짜를 달아 두었습니다.",
         "<strong>Korea has not opened, so there is no &lsquo;today&rsquo; price.</strong> Indices, single stocks, "
         "sector ETFs, the Treasury curve and commodities are all at the <strong>" + DE(C["prev_us"], True)
         + " close</strong>; <strong>only FX, a 24-hour market, is as of this morning</strong> " + VF_MD + ". "
         "Deposits and margin balances carry their own date. <strong>Do not mix bases</strong> &mdash; every "
         "table carries its date."),
        ("(b) 서술은 날마다 새로 씁니다", "(b) The prose is written fresh each day",
         "이 판은 <strong>어제 파일을 복사해 만들지 않습니다.</strong> 표&middot;날짜 이름표&middot;비율&middot;"
         "개수는 전부 <code>build_briefing.py</code> 가 시세 자료에서 만들고, 그날의 서술만 따로 받습니다. "
         "오늘 <strong>손으로 쓴 자리가 " + NUSED + "곳</strong>, <strong>자료에서 만든 문장이 대신 "
         "나간 자리가 " + NFB + "곳</strong>입니다 " + VF_C + ". "
         "<strong>비면 어제 문장이 남는 것이 아니라 자료에서 계산한 한 줄이 나갑니다</strong> &mdash; 굳을 자리를 "
         "없앤 것입니다(지침 7-2-1).",
         "This edition is <strong>not built by copying yesterday&rsquo;s file.</strong> Tables, date labels, ratios "
         "and counts are all derived from the market data by <code>build_briefing.py</code>; only the day&rsquo;s "
         "prose is supplied separately. Today <strong>" + NUSED + " passages were written by hand</strong> "
         "and <strong>" + NFB + " fell back to a data-derived line</strong> " + VF_C + ". "
         "<strong>A gap yields a computed sentence, never yesterday&rsquo;s</strong>."),
        # (c) 매물대 근사 노트는 걷었다 &mdash; 매물대 표 꼬리말이 쓰는 자리에서 같은 말을
        # 한다(2026-12-19 「중복 줄이기」).
        ("(c) 확인하지 못한 것", "(c) What we could not verify",
         "VKOSPI(KRX 인증키 없음 &mdash; VIX 로 대용), 미수금&middot;반대매매 금액(금투협 웹방화벽 &mdash; "
         "신용잔고로 대용), 한국은행 기준금리(ECOS 샘플키가 0행을 돌려줌). "
         "<strong>셋 다 지어내지 않고 비워 두었습니다</strong> " + VF_N + ".",
         "VKOSPI (no KRX key &mdash; VIX used instead), forced-liquidation amounts (KOFIA firewall &mdash; margin "
         "balances used instead) and the Bank of Korea policy rate (the ECOS sample key returns no rows). "
         "<strong>All three are left blank rather than filled in</strong> " + VF_N + "."),
    ]
    all_notes = [(x.get("t_ko"), x.get("t_en"), x.get("b_ko"), x.get("b_en")) for x in notes] + fixed
    cards = "\n".join(card(a, b, c, e) for a, b, c, e in all_notes)
    ok = sum(1 for s in D["sources"].values() if s.get("ok"))
    a, b = N.get("verify_lede",
                 "시세는 <strong>" + D["generated_at_kst"][:16] + " 수집분</strong>이고, 원천 "
                 + str(len(D["sources"])) + "곳 가운데 <strong>" + str(ok) + "곳</strong>이 응답했습니다 "
                 + VF_MD + ". 아래는 <strong>이 판이 무엇을 알고 무엇을 모르는지</strong>입니다.",
                 "Prices were collected at <strong>" + D["generated_at_kst"][:16] + "</strong>; <strong>"
                 + str(ok) + "</strong> of " + str(len(D["sources"])) + " sources responded " + VF_MD + ". "
                 "Below is <strong>what this edition knows and what it does not</strong>.")
    return (lede(a, b) + "\n"
            + exp("검증 노트 &mdash; " + str(len(all_notes)) + "건",
                  "Verification notes &mdash; " + str(len(all_notes)) + " items",
                  '<div class="soft-grid">\n' + cards + '\n</div>')
            + exp("데이터 계보 &mdash; 어느 숫자가 어디서 왔나",
                  "Data lineage &mdash; where each number came from", C["lineage"]))


# ══════════════════════════════════════════════════════════════════
# 조각
# ══════════════════════════════════════════════════════════════════
def _cell(v):
    return '<td class="n">' + pct(v) + '</td>'


def _adr(b):
    """상승/하락 «배수». 하락이 0 이면 나눌 수 없으므로 비워 둔다."""
    dec = (b or {}).get("declining") or 0
    adv = (b or {}).get("advancing") or 0
    if not dec:
        return '<span class="na">&mdash;</span>'
    return "%.2f" % (adv / float(dec))


def _brow(ko, en, nk, ne, a, b, hl=False):
    # 두 칸이 다 비었으면 **배지도 MARKET DATA 가 아니라 NOT FOUND** 여야 한다.
    # 값이 없는 줄에 「거래소 자료」 배지를 달면, 못 받은 것을 받은 것처럼 보이게 한다.
    def _empty(x):
        return not re.sub(r'<[^>]+>|&mdash;|&nbsp;|[%\s/]', '', x or '')
    vf = VF_N if (_empty(a) and _empty(b)) else VF_MD
    return ('      <tr' + (' class="hl"' if hl else '') + '><th class="wrap">' + L(ko, en) + '</th>'
            '<td class="n note">' + L(nk, ne) + '</td>'
            '<td class="n">' + a + '</td><td class="n">' + b + '</td>'
            '<td class="n opt">' + vf + '</td></tr>')


def _mrow(ko, en, nk, ne, lvl, chg, spark, hl=False):
    return ('      <tr' + (' class="hl"' if hl else '') + '><th class="wrap">' + L(ko, en) + '</th>'
            '<td class="n note">' + L(nk, ne) + '</td>'
            '<td class="n">' + lvl + '</td><td class="n">' + chg + '</td>'
            '<td class="n sparkcell">' + spark + '</td>'
            '<td class="n opt">' + VF_MD + '</td></tr>')


def _cal_last(txt, year, today=None):
    """일정 칸의 「M/D」 중 가장 늦은 날짜. today 를 주면 **해를 넘긴다** &mdash;
    12월 판의 「1/1」은 올해 1월이 아니라 내년 1월이다(2026-12-18 판에서 신정 줄이
    「지난 줄」로 잘못 걷혔다). 오늘보다 반년 넘게 앞선 월은 내년으로 본다."""
    import re as _re
    days = []
    for mm, dd in _re.findall(r"(\d{1,2})/(\d{1,2})", txt or ""):
        y = year
        if today is not None and int(mm) < today.month - 6:
            y += 1
        try:
            days.append(datetime.date(y, int(mm), int(dd)))
        except ValueError:
            pass
    return max(days) if days else None


def _ncols(head):
    """머리행이 **실제로 세우는 열 수**를 마크업에서 센다.

    항목 개수로 세면 안 된다 &mdash; `THP()` 는 한 항목이 네 열(1주·1개월·
    3개월·연초)을 내고, 핵심본에서는 빈 문자열이라 아예 열을 내지 않는다.
    구분 행의 colspan 을 이 값으로 맞추지 않으면 재검증기가 열 수 불일치를
    낸다(전체 판 8칸, 핵심본 4칸 — 둘 다 실제로 걸렸다).
    """
    h = "".join(head)
    total = 0
    for m in re.finditer(r'(?is)<th\b([^>]*)>', h):
        cs = re.search(r'(?i)\bcolspan\s*=\s*"?(\d+)"?', m.group(1))
        total += int(cs.group(1)) if cs else 1
    return max(1, total)


def _region_core(C, key, tko, ten):
    """핵심본용 지역 종목 표 — **좁게** 만든다.

    전체 판의 지역 표는 종목 열두 개에 「핵심」 설명까지 달려 한 표가 400px 을
    넘는다. 셋을 그대로 실으면 여섯 쪽에 들어가지 않는다. 그래서 핵심본에서는
    **가장 오른 셋과 가장 내린 셋**만, 이름&middot;종가&middot;등락률 세 칸으로
    세우고 3단으로 나란히 놓는다. 설명과 나머지 종목은 전체 판에 그대로 있다.
    """
    dct = (C["D"].get(key) or {})
    if not dct:
        return ""
    order = sorted(dct.items(), key=lambda kv: -(kv[1].get("change_pct") or 0))
    if len(order) < 4:
        return ""
    head = [TH("종목", "Name", "wrap"), TH("종가", "Close", "n"), TH("등락률", "Change %", "n")]
    rows = []
    for label_ko, label_en, grp in (("상승률 상위", "Top", order[:3]), ("상승률 하위", "Bottom", order[-3:])):
        rows.append('      <tr class="grp"><th class="wrap" colspan="3">'
                    + L(label_ko, label_en) + '</th></tr>')
        for k, v in grp:
            rows.append('      <tr><th class="wrap">' + esc(k) + '</th>'
                        '<td class="n">' + n(v["close"]) + '</td>' + _cell(v.get("change_pct"))
                        + '</tr>')
    # 꼬리말은 표마다 달지 않는다 &mdash; 세 표가 각자 두 줄씩 달면 여섯 줄이
    # 되는데, 하는 말은 「통화가 다르니 등락률로 견주라」 하나다. 부르는 쪽이
    # 3단 아래에 한 문단으로 붙인다.
    return tbl(tko, ten, head, rows, cls="data compact")


def _wide(dct, k=10):
    """핵심본 종목표용 재정렬 — **옆으로 세우니 더 실을 수 있다.**

    준비 단계는 전체 판 기준으로 위아래 여덟씩을 뽑아 둔다. 핵심본은 두 표를
    나란히 세우므로 같은 높이에 열씩 들어간다 &mdash; 수집한 쉰다섯 종목에서
    다시 뽑는다. 원본 dict 가 그대로 있으므로 손실 없이 넓힐 수 있다.
    """
    items = [(nm, v) for nm, v in dct.items() if v.get("change_pct") is not None]
    items.sort(key=lambda kv: -kv[1]["change_pct"])
    return items[:k], items[-k:]


def _stock_core(tko, ten, top, bot, why, foot_ko="", foot_en="", k=10, dp=2):
    """핵심본용 종목표 — **상위와 하위를 나란히 세워 개수를 늘린다.**

    한 표에 세로로 쌓으면 종목 하나가 한 줄씩 자리를 먹어, 여섯 쪽에 맞추려고
    네 개까지 줄여 놓았었다. 네 개로는 「무엇이 움직였나」에 답하지 못한다.
    같은 자리에 두 표를 옆으로 놓으면 **같은 높이에 두 배**가 들어간다 &mdash;
    열을 이름&middot;종가&middot;등락률 셋으로 줄이면 반 칸에 들어간다.
    사유는 있는 종목만 이름 밑에 붙인다(설명 열을 따로 세우지 않는다).
    """
    head = [TH("종목", "Name", "wrap"), TH("종가", "Close", "n"), TH("등락률", "Change %", "n")]

    def one(cap_ko, cap_en, group):
        rows = []
        for name, v in group[:k]:
            wk, we = why.get(name, ("", ""))
            sub = L('<span class="sub">' + wk + '</span>', '<span class="sub">' + we + '</span>') if wk else ""
            rows.append('      <tr><th class="wrap">' + esc(name) + sub + perf_line(v.get("perf")) + '</th>'
                        '<td class="n">' + n(v["close"], dp) + '</td>' + _cell(v.get("change_pct"))
                        + '</tr>')
        return tbl(cap_ko, cap_en, head, rows, cls="data compact")

    return ('<div class="duo">\n'
            + one("상승률 상위 &middot; " + tko, "Top by change &middot; " + ten, top) + "\n"
            + one("상승률 하위 &middot; " + tko, "Bottom by change &middot; " + ten, list(reversed(bot))) + "\n"
            '</div>\n'
            + ('<p class="tbl-foot">' + L(foot_ko, foot_en) + '</p>' if foot_ko else ""))


def _sector_core(C, keep=6):
    """핵심본용 미국 업종 ETF — **주요 업종만.**

    열한 업종을 다 실으면 왼쪽 해외 지수표(여섯 줄)보다 다섯 줄이 길어, 나란히
    세운 두 칸의 아래가 어긋난다. 그날 **가장 오른 셋과 가장 내린 셋**만 남기면
    줄 수가 지수표와 맞고, 「어느 업종에 돈이 붙고 어디서 빠졌나」라는 이 표의
    쓸모는 그대로다 &mdash; 가운데 여섯은 어차피 지수와 같이 움직인 것들이다.
    열한 업종 전부는 전체 판에 있다.
    """
    SEC = C["D"].get("us_sectors") or {}
    items = [(k, v) for k, v in SEC.items() if v.get("change_pct") is not None]
    if not items:
        return ""
    items.sort(key=lambda kv: -kv[1]["change_pct"])
    h = keep // 2
    pick = items[:h] + items[-h:] if len(items) > keep else items
    head = [TH("업종", "Sector", "wrap"), TH("무엇이 들어 있나", "What it holds", "note wrap"),
            TH("등락", "Chg %", "n")]
    rows = ['      <tr><th class="wrap">' + esc(k) + '</th>'
            '<td class="n note">' + L(v.get("note_ko") or "&nbsp;", v.get("note_en") or "&nbsp;") + '</td>'
            + _cell(v.get("change_pct")) + '</tr>' for k, v in pick]
    return tbl("S&amp;P 500 주요 업종 &mdash; 오른 " + str(h) + " &middot; 내린 " + str(h),
               "S&amp;P 500 sectors &mdash; top and bottom " + str(h),
               head, rows, cls="data compact",
               foot_ko="<strong>금리가 오른 날은 부동산&middot;유틸리티가 먼저 밀립니다</strong> &mdash; "
                       "배당으로 사는 자산이기 때문입니다. 열한 업종 전부는 전체 판에 있습니다 " + VF_C + ".",
               foot_en="<strong>When yields rise, real estate and utilities give way first</strong> &mdash; "
                       "they are bought for yield. All eleven sectors are in the full edition " + VF_C + ".")


def _curve_core(C):
    """핵심본용 미 국채 곡선 &mdash; **금리표 밑의 빈자리를 채운다.**

    금리표는 일곱 줄이고 오른 칸의 환율+원자재는 열두 줄이라, 격자가 두 칸을
    같은 높이로 늘리면서 왼쪽 아래에 173px 이 비어 있었다. 거기에 들어갈 것이
    마침 있다 &mdash; 금리표 꼬리말이 「만기 열한 개 전부는 아래 상세에」라고
    가리키는데 **핵심본에는 상세가 없다.** 가리키는 곳이 없는 문장이었다.
    만기&middot;수익률&middot;전일 대비 셋으로 줄여 그 자리에 세운다.
    """
    ru = C["ru"]
    # 열한 만기 전부는 전체 판 상세에 있다. 핵심본은 **읽는 자리가 다른 넷**만
    # 싣는다(2026-12-19 「핵심적인 것 위주로」) &mdash; 3개월(기준금리 바로 옆),
    # 2년(정책 기대), 10년(할인율), 30년(장기 물가&middot;재정). 1·6개월·1·3·5·7·20년은
    # 이웃 만기와 거의 같이 움직여 핵심본에서 따로 읽을 것이 없다.
    LAB = [("ust3m", "3개월", "3M"), ("ust2y", "2년", "2Y"),
           ("ust10y", "10년", "10Y"), ("ust30y", "30년", "30Y")]
    rows = []
    for k, ko, en in LAB:
        if k not in ru["curve"]:
            continue
        p = (ru.get("perf") or {}).get(k) or {}
        rows.append('      <tr' + (' class="hl"' if k in ("ust2y", "ust10y", "ust30y") else '') + '>'
                    '<th class="wrap">' + L(ko, en) + perf_line(p, "bp") + '</th>'
                    '<td class="n">' + n(ru["curve"][k], 3) + '%</td>'
                    '<td class="n">' + bp(ru["change_bp"].get(k)) + '</td></tr>')
    if not rows:
        return ""
    return tbl("미 국채 핵심 만기 &mdash; 재무부 확정",
               "Key US Treasury maturities &mdash; official fixings",
               [TH("만기", "Maturity", "wrap"), TH("수익률", "Yield", "n"),
                TH("전일 대비", "Change", "n")], rows, cls="data compact",
               foot_ko="3개월은 기준금리 바로 옆, <strong>2년은 정책금리 기대</strong>, "
                       "<strong>10년은 국내 성장주&middot;반도체의 할인율</strong>, 30년은 장기 물가&middot;재정 걱정이 "
                       "붙는 자리입니다. <strong>짧은 쪽이 더 움직였으면 정책 기대</strong>, 장기물까지 같이 "
                       "움직였으면 성장&middot;물가 전망이 움직인 것입니다 " + VF_OK + ".",
               foot_en="3M sits next to the policy rate, <strong>2Y carries policy expectations</strong>, "
                       "<strong>10Y is the discount rate on Korean growth and semis</strong>, and 30Y carries "
                       "long-run inflation and fiscal worry. <strong>The front end moving means policy "
                       "expectations</strong>; the long end moving means the growth and inflation view " + VF_OK + ".")


def _kr_snapshot_core(C, kr_idx, breadth):
    """핵심본용 국내 상태표 &mdash; **지수와 폭을 한 표로.**

    두 표는 같은 질문에 답한다 &mdash; 「코스피&middot;코스닥이 지금 어떤 상태인가」.
    그런데 캡션 둘, 꼬리말 둘을 달고 있었고, 지수표는 두 줄뿐이라 옆 칸(네 줄)에
    맞춰 늘어나며 103px 을 비웠다. 종가&middot;등락률을 폭표와 같은
    「항목 &times; 코스피&middot;코스닥」 꼴로 바꿔 한 표에 넣는다.

    `kr_idx`&middot;`breadth` 는 전체 판이 쓰는 두 표다 &mdash; 받아만 두고 쓰지
    않는다. 인자로 받는 것은 **부르는 쪽이 둘 다 만들었다는 것을 드러내기 위해서**다.

    「295 / 594」의 빗금 양옆은 좁은 띄어쓰기(&thinsp;)다 &mdash; 보통 띄어쓰기로는
    11/25 핵심본이 940px 에서 1px 넘쳤다(칸 넓이 합 430 &gt; 429).
    """
    KS, KQ, ksb, kqb = C["KS"], C["KQ"], C["ksb"], C["kqb"]
    rows = [
        _brow("종가", "Close", "코스피는 대형주 중심 &mdash; <strong>삼성전자&middot;SK하이닉스가 절반 "
                              "가까이</strong>입니다. 코스닥은 중소형&middot;성장주 중심입니다",
              "KOSPI is large-cap heavy; KOSDAQ is small and mid-cap growth",
              n(KS["close"]), n(KQ["close"]), True),
        _brow("등락률", "Change %", "&nbsp;", "&nbsp;",
              pct(KS["change_pct"]), pct(KQ["change_pct"])),
        _brow("상승 / 하락 종목", "Advancing / declining",
              "지수 방향과 어긋나면 대형주 몇 개가 지수를 움직인 것입니다",
              "If it disagrees with the index, a few heavyweights moved it",
              n(ksb.get("advancing"), 0) + "&thinsp;/&thinsp;" + n(ksb.get("declining"), 0),
              n(kqb.get("advancing"), 0) + "&thinsp;/&thinsp;" + n(kqb.get("declining"), 0)),
        _brow("오른 종목 비율", "Share advancing", "열 종목 가운데 몇 개가 올랐는지",
              "How many in ten rose",
              "열에 " + n(C["adv_per_ten"], 0), "열에 " + n(C["adv_per_ten_q"], 0)),
        _brow("52주 구간 내 위치", "Position in the 52-week range",
              "(종가 &minus; 저) &divide; (고 &minus; 저). <strong>지금이 비싼 자리인지</strong>",
              "(close &minus; low) / (high &minus; low)",
              n(C["pos52_ks"], 1) + "%", n(C["pos52_kq"], 1) + "%"),
        _brow("상한 / 하한", "Limit up / down", "&nbsp;", "&nbsp;",
              n(ksb.get("limit_up"), 0) + "&thinsp;/&thinsp;" + n(ksb.get("limit_down"), 0),
              n(kqb.get("limit_up"), 0) + "&thinsp;/&thinsp;" + n(kqb.get("limit_down"), 0)),
    ]
    head = [TH("항목", "Measure", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
            TH("코스피", "KOSPI", "n"), TH("코스닥", "KOSDAQ", "n"),
            TH("검증", "Verified", "n opt")]
    return tbl("국내 지수 &mdash; " + DK(C["prev_kr"], True) + " 마감",
               "Korean indices &mdash; " + DE(C["prev_kr"], True) + " close",
               head, rows, cls="data compact",
               foot_ko="<strong>52주 최고는 네이버 지수 페이지 표기 그대로</strong>이며 최근 종가 흐름과 "
                       "차이가 큽니다 &mdash; 검증 노트를 보십시오 " + VF_N + ".",
               foot_en="<strong>The 52-week high is as published by Naver</strong> and sits far above recent "
                       "closes &mdash; see the verification notes " + VF_N + ".")


def _sector_kr_core(C, k=5):
    """핵심본용 국내 업종 상위&middot;하위 &mdash; **국내 지수표 밑의 빈자리를 채운다.**

    국내 지수표는 두 줄뿐이라 옆의 「시장의 폭」(네 줄)에 맞춰 늘어나면서 73px 이
    비었다. 업종 표는 전체 판에서 접힌 상세 안에 들어 있어 PDF 를 받는 쪽은 보지
    못했다 &mdash; 「지수가 아니라 무엇이 올랐나」에 가장 곧바로 답하는 표다.
    오른 셋&middot;내린 셋만 세 열로 세운다.
    """
    top, bot = C["sec_top"][:k], list(reversed(C["sec_bot"]))[:k]
    if not top and not bot:
        return ""
    head = [TH("업종", "Sector", "wrap"), TH("등락", "Chg %", "n"), TH("1주 누적", "1W", "n")]

    rows = []
    for label_ko, label_en, grp in (("오른 업종", "Leaders", top), ("내린 업종", "Laggards", bot)):
        if not grp:
            continue
        rows.append('      <tr class="grp"><th class="wrap" colspan="3">'
                    + L(label_ko, label_en) + '</th></tr>')
        rows += ['      <tr><th class="wrap">' + esc(x["name"]) + '</th>'
                 '<td class="n">' + pct(x["change_pct"]) + '</td>'
                 '<td class="n">' + pct((x.get("perf") or {}).get("w1")) + '</td></tr>' for x in grp]
    return tbl("업종 &mdash; " + DK(C["prev_kr"]), "Sectors &mdash; " + DE(C["prev_kr"]),
               head, rows, cls="data compact",
               foot_ko="「1주 누적」은 <strong>일간 등락률을 더한 값</strong>이지 지수 계열이 아닙니다 "
                       "&mdash; 네이버는 업종 지수를 주지 않습니다 " + VF_C + ".",
               foot_en="The weekly column <strong>sums daily moves</strong>; Naver publishes no sector "
                       "index series " + VF_C + ".")


def _cm_core(C):
    """핵심본용 원자재 — **좁게.** 읽는 법 열을 빼고 이름&middot;종가&middot;등락률 셋으로
    줄여 환율 옆에 세운다. 한 줄로 깔면 표 하나가 쪽 폭을 통째로 먹는다.
    은까지 넣는다 &mdash; 금만 있으면 「귀금속이 오른 것」인지 「금만 오른 것」인지
    가려지지 않는다."""
    I = C["I"]
    CM = [("brent", "브렌트유", "Brent", True), ("wti", "WTI", "WTI", False),
          ("gold", "금", "Gold", False), ("silver", "은", "Silver", False),
          ("copper", "구리", "Copper", False), ("natgas", "천연가스", "Nat gas", False),
          ("btc", "비트코인", "Bitcoin", False)]
    rows = []
    for k, ko, en, hl in CM:
        v = I.get(k)
        if not v:
            continue
        rows.append('      <tr' + (' class="hl"' if hl else '') + '>'
                    '<th class="wrap">' + L(ko, en) + perf_line(v.get("perf")) + '</th>'
                    '<td class="n">' + n(v["close"]) + '</td>' + _cell(v.get("change_pct")) + '</tr>')
    if not rows:
        return ""
    return tbl("원자재 &middot; 기타 &mdash; " + DK(C["prev_us"]),
               "Commodities &mdash; " + DE(C["prev_us"]),
               [TH("항목", "Item", "wrap"), TH("종가", "Close", "n"), TH("등락률", "Change %", "n")],
               rows, cls="data compact",
               foot_ko=cm_foot(I, "ko", True), foot_en=cm_foot(I, "en", True))


def _earn_core(C, k=6):
    """핵심본용 실적 &mdash; 기사에서 옮긴 대목을 **한 줄로** 줄여 옆에 세운다.

    전체 판은 기사 본문을 220자까지 그대로 싣는다. 핵심본에서는 「누가 · 상회인가
    하회인가 · 컨콜이 있었나」만 있으면 고객 전화에 답할 수 있다. 인용 원문은
    전체 판에 그대로 있다.
    """
    E = (C["D"].get("earnings") or {})
    items = E.get("items") or []
    if not items:
        return ""
    VERD = {"beat": ('<span class="vf ok">상회</span>', '<span class="vf ok">BEAT</span>'),
            "miss": ('<span class="vf bad">하회</span>', '<span class="vf bad">MISS</span>')}
    head = [TH("기업", "Company", "wrap"), TH("기사에서", "From the article", "wrap"),
            TH("판정", "Verdict", "n"), TH("컨콜", "Call", "n")]
    rows = []
    for e in items[:k]:
        vk, ve = VERD.get(e.get("verdict"), ("&mdash;", "&mdash;"))
        px = C["price_of"](e["company"])
        rows.append('      <tr' + (' class="hl"' if e.get("has_call") else '') + '>'
                    '<th class="wrap">' + esc(e["company"])
                    + ('<span class="sub">' + px + '</span>' if px else '') + '</th>'
                    '<td class="wrap">' + esc(e["quotes"][0])[:170] + '</td>'
                    '<td class="n">' + L(vk, ve) + '</td>'
                    '<td class="n">' + ("&#9679;" if e.get("has_call") else "&mdash;") + '</td></tr>')
    return tbl("실적 &middot; 컨퍼런스콜 &mdash; 오늘 수집분",
               "Results and calls &mdash; today&rsquo;s collection", head, rows, cls="data compact",
               foot_ko="<strong>판정은 기사에 「상회」&middot;「하회」라고 적혀 있을 때만</strong> 답니다 &mdash; "
                       "컨센서스를 저희가 다시 계산한 것이 아닙니다. 인용 원문은 전체 판에 있습니다 " + VF_1 + ".",
               foot_en="<strong>A verdict appears only where the article says beat or miss</strong> &mdash; we do "
                       "not recompute consensus. The quotations are in the full edition " + VF_1 + ".")


def _holidays_core(C):
    """핵심본용 휴장일 — 표가 아니라 **촘촘한 목록**으로.

    전체 판의 휴장일 표는 넉 달치 서른두 줄이라 그것만으로 한 쪽 가까이 먹는다.
    핵심본은 「그날 어디가 닫혀 있나」만 알면 되므로 <날짜 · 시장 · 이름> 한 줄로
    줄여 3단으로 세운다. 조기마감도 함께 싣는다 &mdash; 주문 시각이 달라진다.
    """
    import json as _json
    path = ROOT + "/data/market/holidays.json"
    if not os.path.exists(path):
        return ""
    try:
        HJ = _json.load(io.open(path, encoding="utf-8"))
    except Exception:                                             # noqa: BLE001
        return ""
    today, out = C["today"], []
    horizon = today + datetime.timedelta(days=126)
    for m in HJ.get("markets", []):
        for day in m.get("days", []):
            try:
                dt = d(day["date"])
            except Exception:                                     # noqa: BLE001
                continue
            if dt < today or dt > horizon or day.get("kind") == "weekend":
                continue
            out.append((dt, m.get("name_ko", ""), m.get("name_en", ""),
                        day.get("ko", ""), day.get("en", ""), day.get("kind")))
    if not out:
        return ""
    out.sort(key=lambda r: r[0])
    items = []
    for dt, mk, me, ko, en, kind in out[:18]:
        mark = " <em>조기마감</em>" if kind == "early" else ""
        mark_en = " <em>early close</em>" if kind == "early" else ""
        items.append('  <li><b>' + DS(dt) + '</b> '
                     + L(mk.split(" (")[0] + " &middot; " + ko + mark,
                         me.split(" (")[0] + " &middot; " + en + mark_en) + '</li>')
    more = len(out) - len(items)
    tail = L("앞으로 넉 달 가운데 가까운 " + str(len(items)) + "건입니다"
             + ((" (나머지 " + str(more) + "건은 전체 판에)") if more > 0 else "")
             + ". <strong>거래소가 나중에 바꾸므로 주문 직전 다시 확인하십시오.</strong> " + VF_1,
             "The nearest " + str(len(items)) + " of the next four months"
             + ((", with " + str(more) + " more in the full edition") if more > 0 else "")
             + ". <strong>Exchanges revise these &mdash; reconfirm before acting.</strong> " + VF_1)
    return ('<ul class="hol">\n' + "\n".join(items) + '\n</ul>\n'
            + '<p class="tbl-foot">' + tail + '</p>')


def _stock_table(tko, ten, top, bot, why, foot_ko="", foot_en="", dp=2):
    """주도 여덟 · 부진 여덟만 싣는다. **표 하나에 마흔 줄을 싣지 않는다**(압축).

    `dp` 는 종가의 소수 자릿수다. **국내 종목은 0 으로 부르십시오** &mdash; 거래소
    호가가 정수라 `87,900.00` 처럼 없는 정밀도를 지어내 보이고, 자릿수가 길어져
    좁은 화면에서 열을 밀어냅니다. 미국·유럽 종목은 실제로 소수 둘째 자리까지
    거래되므로 그대로 2 입니다.
    """
    head = [TH("종목", "Name", "wrap"), TH("핵심 &middot; 사유", "What it does / why", "note wrap"),
            TH("종가", "Close", "n"), TH("등락률", "Change %", "n"), THP(),
            TH("검증", "Verified", "n opt")]
    rows = []
    for label_ko, label_en, group in (("상승률 상위", "Top by change", _cut(top)), ("상승률 하위", "Bottom by change", _cut(bot))):
        # colspan 은 **머리행에서 센다.** 9 로 박아 두면 핵심본처럼 열이 줄었을 때
        # 머리행과 어긋나 재검증기가 FAIL 을 낸다(실제로 났다).
        # colspan 은 **실제로 서는 머리 칸 수**에서 센다. 9 로 박아 두면 핵심본처럼
        # 열이 줄었을 때 어긋나고, len(head) 로 세면 빈 칸(THP() = "")까지 세어
        # 한 칸이 남는다. 둘 다 재검증기가 FAIL 로 잡았다.
        rows.append('      <tr class="grp"><th class="wrap" colspan="'
                    + str(_ncols(head))
                    + '">' + L(label_ko, label_en) + '</th></tr>')
        for name, v in group:
            nk = (v.get("note_ko") or "")
            ne = (v.get("note_en") or "")
            wk, we = why.get(name, ("", ""))
            if wk:
                nk += (" &mdash; " if nk else "") + '<span class="why">' + wk + '</span>'
                ne += (" &mdash; " if ne else "") + '<span class="why">' + we + '</span>'
            rows.append('      <tr><th class="wrap">' + esc(name) + '</th>'
                        '<td class="n note">' + L(nk or "&nbsp;", ne or "&nbsp;") + '</td>'
                        '<td class="n">' + n(v["close"], dp) + '</td>' + _cell(v.get("change_pct"))
                        + perf_cells(v.get("perf")) + '<td class="n opt">' + VF_MD + '</td></tr>')
    return tbl(tko, ten, head, rows, cls="data compact", foot_ko=foot_ko, foot_en=foot_en)


def build_supply(C):
    """매물대 근사 표 — 요건 8. 막대로 보이게 한다(요건 5)."""
    sb = (C["D"].get("supply_bands") or {}).get("kospi")
    if not sb:
        return None
    head = [TH("지수 구간", "Index band", "wrap"), TH("거래대금 비중", "Share of turnover", "n barcell"),
            TH("비중", "Share", "n"), TH("거래일", "Sessions", "n"), TH("검증", "Verified", "n opt")]
    last = sb["last_close"]
    rows = []
    for b in sorted(sb["bands"], key=lambda x: -x["low"]):
        here = b["low"] <= last <= b["high"]
        rows.append('      <tr' + (' class="hl"' if here else '') + '>'
                    '<th class="wrap">' + n(b["low"]) + ' ~ ' + n(b["high"])
                    + ('<span class="sub">현재가 이 구간</span>' if here else '') + '</th>'
                    '<td class="n barcell">' + bar(b["share_pct"]) + '</td>'
                    '<td class="n">' + n(b["share_pct"], 1) + '%</td>'
                    '<td class="n">' + n(b["days"], 0) + '</td>'
                    '<td class="n opt">' + VF_C + '</td></tr>')
    hv = sb["heaviest"]
    return tbl("매물대 근사 &mdash; 최근 " + str(sb["sessions"]) + "영업일 거래대금이 쌓인 자리",
               "Where turnover sat &mdash; last " + str(sb["sessions"]) + " sessions",
               head, rows, cls="data compact",
               foot_ko="<strong>가장 두꺼운 구간은 " + n(hv["low"]) + "~" + n(hv["high"]) + " 로 전체의 "
                       + n(hv["share_pct"], 1) + "%</strong> 이고, <strong>현재가 위쪽에 쌓인 비중은 "
                       + n(sb["overhead_share_pct"], 1) + "%</strong> 입니다 " + VF_C + ". 위쪽이 두꺼우면 "
                       "올라갈 때 <strong>본전에 팔려는 물량</strong>을 만납니다. "
                       "<strong>이것은 진짜 매물대가 아니라 근사입니다</strong> &mdash; 가격대별 거래량 분포는 "
                       "무료 원천이 없어, <strong>일별 (종가, 거래대금)을 지수대로 묶어</strong> 만든 것입니다 &mdash; 「몇 주가 물려 있다」가 아니라 「거래가 어디에 쌓였나」까지만 읽으십시오.",
               foot_en="<strong>The heaviest band is " + n(hv["low"]) + "&ndash;" + n(hv["high"]) + ", "
                       + n(hv["share_pct"], 1) + "% of the total</strong>, and <strong>"
                       + n(sb["overhead_share_pct"], 1) + "% sits above the current level</strong> " + VF_C + ". "
                       "A heavy band overhead means <strong>sellers waiting to get out at cost</strong>. "
                       "<strong>This is an approximation, not a true volume profile</strong> &mdash; daily (close, turnover) bucketed into bands; read it as where turnover sat, not as trapped supply.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", default=None)
    ap.add_argument("--kind", default="morning", choices=("morning", "close", "global"))
    ap.add_argument("--out", default=None)
    ap.add_argument("--market", default=None,
                    help="시세 파일 경로 — 판을 다시 지을 때 그 시각의 스냅샷을 박는다")
    ap.add_argument("--core", action="store_true",
                    help="핵심본 — 같은 자료·같은 서술을 다섯 쪽으로")
    ap.add_argument("--legacy", action="store_true",
                    help="고도화 블록(v2)을 하나도 세우지 않는다 — 2026-12-19 이전 모양(커밋 22d412908)")
    a = ap.parse_args()
    CORE[0] = a.core
    if a.legacy:
        V2.ON[0] = False
    MARKET[0] = a.market

    now = datetime.datetime.now(KST)
    today = d(a.date) if a.date else now.date()
    D, H = load()
    N = Narrative(narrative_for(today, a.kind))

    C = prepare(D, H, N, today, now, a.kind)
    doc = Doc()
    doc.sec("today", "오늘의 결론", "The Bottom Line", sec_today(C))
    # 절 순서는 판에 따라 다르다(지침 7-3절). **해외판은 01 다음이 해외**이고,
    # 02 는 「국내 증시 되짚기」로 이름을 바꿔 **직전 거래일** 마감을 담는다 —
    # 국내가 쉬는 날 「국내 증시」라는 이름으로 오늘 값인 양 앞에 놓으면,
    # 오늘 장이 섰던 것처럼 읽힌다. 번호는 `Doc` 이 문서 순서대로 다시 매기므로
    # 여기서 순서만 바꾸면 따라온다.
    kr_ko, kr_en = (("국내 증시 되짚기", "Korean Equities &mdash; A Look Back")
                    if a.kind == "global" else ("국내 증시", "Korean Equities"))
    if a.kind == "global":
        doc.sec("global", "간밤 해외", "Overnight Overseas", sec_global(C))
        doc.sec("korea", kr_ko, kr_en, sec_korea(C))
        doc.sec("flows", "수급 &middot; 증시 주변자금",
                "Flows and Money Around the Market", sec_flows(C))
    else:
        doc.sec("korea", kr_ko, kr_en, sec_korea(C))
        doc.sec("flows", "수급 &middot; 증시 주변자금",
                "Flows and Money Around the Market", sec_flows(C))
        doc.sec("global", "간밤 해외", "Overnight Overseas", sec_global(C))
    if not CORE[0]:
        doc.sec("earnings", "실적 &middot; 컨퍼런스콜", "Results and Calls", sec_earnings(C))
    else:
        # **핵심본도 이 절을 따로 세운다**(2026-09-12). 예전에는 머리말만 04 뒤에
        # 붙이고 표는 심층 분석 절로 옮겼는데, 그러면 「오늘 실적이 있었나」에
        # 답하는 자리가 판에서 사라진 것처럼 읽힌다. 표는 핵심본용 한 줄짜리를
        # 쓰고(인용 원문은 전체 판에 그대로 있다), 없는 날은 없다고 적는다.
        el = C["N"].get("earnings_lede", "", "")
        et = _earn_core(C)
        if el[0] or et:
            body = (lede(el[0], el[1]) if el[0] else "")
            body += ("\n" + et) if et else ("\n" + P(
                "<strong>오늘 수집분에 실적&middot;컨퍼런스콜 대목이 없습니다</strong> " + VF_N
                + " &mdash; 지어내지 않고 비워 둡니다.",
                "<strong>No results or call excerpts in today's collection</strong> " + VF_N + "."))
            doc.sec("earnings", "실적 &middot; 컨퍼런스콜", "Results and Calls", body.strip())
    doc.sec("macro", "금리 &middot; 환율 &middot; 원자재", "Rates, FX and Commodities", sec_macro(C))
    # 실적 표는 이제 **05절이 들고 있다** — 예전처럼 여기 한 번 더 붙이면
    # 같은 표가 판에 두 번 나온다(2026-09-12 에 실제로 그랬다).
    deep = sec_deep(C)
    if deep:
        doc.sec("deep", deep[0], deep[1], deep[2])
    doc.sec("calendar", "일정 &middot; 체크포인트", "Calendar", sec_calendar(C))
    doc.sec("talking", "고객 응대", "Talking Points", sec_talking(C))
    doc.sec("verify", "데이터 &middot; 검증", "Data and Verification",
            sec_verify_core(C) if CORE[0] else sec_verify(C))

    kindko, kinden = KIND_NAME[a.kind]
    suffix_ko = " 핵심본" if CORE[0] else ""
    suffix_en = " (Core)" if CORE[0] else ""
    title = "%s%s · %d년 %s | 미래에셋증권 마포WM" % (kindko, suffix_ko, today.year, DK(today, True))
    title_en = ("%s%s · %s %d | Mirae Asset Securities Mapo WM"
                % (kinden, suffix_en, DE(today, True), today.year))
    html = assemble(ROOT + "/docs/briefing-chrome", doc, title, C["hero"], now,
                    title_en=title_en)
    # 껍데기의 머리 칩은 「국내 개장일」로 굳어 있다. **주말·휴장일 판에는 틀린
    # 말이다** — 그날은 국내가 쉰다. 판에 맞춰 갈아 끼우고 1개를 찾았는지 본다.
    if a.kind == "global":
        chip_old = ("<span data-lang-ko>고객 브리핑용 · 국내 개장일</span>"
                    "<span data-lang-en>For client briefing · Korea trading</span>")
        chip_new = ("<span data-lang-ko>고객 브리핑용 &middot; 국내 휴장일</span>"
                    "<span data-lang-en>For client briefing &middot; Korea closed</span>")
        assert html.count(chip_old) == 1, "머리 칩을 한 개 찾지 못했다"
        html = html.replace(chip_old, chip_new, 1)
    if CORE[0]:
        # 이 판은 <head> 없는 아티팩트 본문이다. 껍데기 CSS 가 끝나는 자리
        # 바로 뒤에 붙여야 같은 우선순위에서 이긴다(지침 6절).
        i = html.find("</style>")
        assert i > 0, "껍데기 CSS 를 찾지 못했다"
        html = html[:i + 8] + "\n" + CORE_CSS + html[i + 8:]

    # 이제 모든 절이 서술을 다 꺼내 갔다. 그제서야 개수를 박는다.
    html = html.replace(NUSED, str(len(N.used))).replace(NFB, str(len(set(N.missing))))
    assert NUSED not in html and NFB not in html

    # 읽기 편하게 — 인코딩 선언 · 화면 글자 바닥 · 진한 회색(scripts/readability.py).
    # 핵심본 CSS 뒤, 맨 마지막 <style> 로 들어가야 이긴다.
    from readability import apply as _readable
    html = _readable(html)

    out = a.out or (ROOT + "/docs/briefings/%s-%s%s.html"
                    % (today.isoformat(), a.kind, "-core" if CORE[0] else ""))
    io.open(out, "w", encoding="utf-8").write(html)
    rep = N.report()
    print("만듦: %s (%d자, 절 %d개, 상세 %d개)"
          % (out, len(html), len(doc.secs), html.count('<details class="exp"')))
    print("  서술: 손으로 쓴 자리 %d · 자료에서 만든 자리 %d"
          % (len(rep["written"]), len(rep["fell_back"])))
    if rep["fell_back"]:
        print("  비어 있던 키: " + ", ".join(rep["fell_back"]))


if __name__ == "__main__":
    main()
