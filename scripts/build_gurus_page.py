#!/usr/bin/env python3
"""투자자 노트(튜더 존스·드러켄밀러·막스·달리오·테퍼) — data/gurus/ptj-druckenmiller.json 에서 gurus.html 을 짓는다.
파일 이름은 모닝 브리핑이 읽는 경로라 사람이 늘어도 그대로 둔다. 사람 목록은 JSON 의 people 에서 읽는다.

    python3 scripts/build_gurus_page.py            # 시세는 origin/main 의 data/market 에서
    python3 scripts/build_gurus_page.py --ref HEAD # 다른 가지의 시세로
    python3 scripts/build_gurus_page.py --check    # 판정 표만 찍고 파일은 쓰지 않음

「지금까지」 칸은 손으로 적지 않는다. 견해가 나온 날의 저장 스냅샷
(data/market/<날짜>.json)과 지금의 latest.json 을 견줘 계산한다. 스냅샷이 없으면
비워 둔다 — 지어내지 않는다. 표준 라이브러리만 쓴다.
"""
import argparse
import html
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "data", "gurus", "ptj-druckenmiller.json")
OUT = os.path.join(ROOT, "gurus.html")

# JSON 에 people 이 없을 때의 기본값. 있으면 build() 가 그것으로 덮는다(순서도 JSON 순서)
WHO = {"druckenmiller": "스탠리 드러켄밀러", "tudor_jones": "폴 튜더 존스"}
FIRM = {"druckenmiller": "Duquesne Family Office", "tudor_jones": "Tudor Investment"}
SHORT = {"druckenmiller": "드러켄밀러", "tudor_jones": "튜더 존스"}
VIEW = {"long": "강세", "short": "약세", "neutral": "중립", "watch": "시점 견해", "position": "보유(공시)"}
HORIZON = {"near": "몇 주~몇 달", "yearend": "연말까지", "long": "구조적"}
KEYNAME = {"wti": "WTI", "sp500": "S&P 500", "ust10y": "미 10년물", "btc": "비트코인",
           "gold": "금", "copper": "구리", "dxy": "달러지수",
           "kospi": "코스피", "sox": "필라델피아 반도체"}


def read_market(ref, name):
    """ref 가지의 data/market/<name> 을 읽는다. 없으면 작업 트리, 그래도 없으면 None."""
    path = "data/market/" + name
    if ref:
        try:
            raw = subprocess.run(["git", "-C", ROOT, "show", "%s:%s" % (ref, path)],
                                 capture_output=True, check=True).stdout
            return json.loads(raw)
        except (subprocess.CalledProcessError, ValueError):
            pass
    p = os.path.join(ROOT, path)
    if os.path.exists(p):
        with open(p, encoding="utf-8") as fp:
            return json.load(fp)
    return None


def judge(st, ref, now):
    """견해 한 줄의 「그 뒤 시장」과 판정. 값을 못 찾으면 빈칸."""
    ck = st.get("check")
    out = {"base": None, "now": None, "move": "", "verdict": "", "tone": "none"}
    if not ck:
        out["verdict"] = "견줄 지표 없음"
        return out
    snap = read_market(ref, ck["from"] + ".json")
    b = ((snap or {}).get("indices") or {}).get(ck["key"])
    n = ((now or {}).get("indices") or {}).get(ck["key"])
    if not b or not n or not b.get("close") or not n.get("close"):
        out["verdict"] = "시세 스냅샷 없음"
        return out
    out["base"], out["now"] = b, n
    bp = ck["key"] == "ust10y"
    diff = n["close"] - b["close"]
    pct = diff / b["close"] * 100
    out["move"] = ("%+.0fbp" % (diff * 100)) if bp else ("%+.1f%%" % pct)
    view, hz = st["view"], st["horizon"]
    up = diff > 0
    if ck.get("higher_is") == "short":     # 금리가 오르면 채권 약세 견해가 맞는 쪽
        view = {"short": "long", "long": "short"}.get(view, view)
    small = abs(diff * 100) < 5 if bp else abs(pct) < 0.5
    if view not in ("long", "short"):
        out["verdict"] = "판정 안 함 · %s" % VIEW[st["view"]]
    elif hz == "long":
        out["verdict"] = "판정 안 함 · 구조적 견해"
    elif small:
        out["verdict"], out["tone"] = "아직 차이 없음", "flat"
    elif (view == "long") == up:
        out["verdict"], out["tone"] = "지금까지 맞는 쪽", "good"
    else:
        out["verdict"], out["tone"] = "지금까지 어긋난 쪽", "bad"
    if hz == "yearend" and out["tone"] == "none":
        out["verdict"] = "연말에 판정"
    return out


def e(s):
    return html.escape(str(s), quote=True)


def fmt_val(key, v):
    if v is None:
        return "—"
    if key == "ust10y":
        return "%.2f%%" % v
    if key in ("btc", "sp500", "gold", "kospi", "sox"):
        return "{:,.0f}".format(v)
    return "{:,.2f}".format(v)


def link(url, label):
    return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (e(url), e(label))


CSS = r"""
/* 한눈에 → 자산별 → 사람별 → 견해 흐름 → 13F 순으로 내려가고, 원문과 읽는 법은 접어 둔다 */
:root{
  --paper:#f5f6f8; --sheet:#ffffff; --ink:#18202b; --muted:#4f5b6b; --rule:#d9dee6;
  --accent:#0f5c6e; --accent-soft:#e3f0f2;
  --good:#1d6b3f; --good-soft:#e2f2e8; --bad:#a3361f; --bad-soft:#f8e6e1; --flat:#6a5a12; --flat-soft:#f4efd6;
  --f-body:"IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;
  --f-num:"IBM Plex Mono",ui-monospace,Menlo,monospace;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --paper:#11161d; --sheet:#18202a; --ink:#e7ebf0; --muted:#a6b0bd; --rule:#2c3643;
  --accent:#6cc3d4; --accent-soft:#163039;
  --good:#7fd3a0; --good-soft:#163024; --bad:#f19a85; --bad-soft:#3a1d16; --flat:#e3cf74; --flat-soft:#332d12; color-scheme:dark}}
:root[data-theme="dark"]{
  --paper:#11161d; --sheet:#18202a; --ink:#e7ebf0; --muted:#a6b0bd; --rule:#2c3643;
  --accent:#6cc3d4; --accent-soft:#163039;
  --good:#7fd3a0; --good-soft:#163024; --bad:#f19a85; --bad-soft:#3a1d16; --flat:#e3cf74; --flat-soft:#332d12; color-scheme:dark}
body{background:var(--paper);color:var(--ink);font:15px/1.65 var(--f-body);margin:0}
.wrap{max-width:1080px;margin:0 auto;padding-block:28px 56px;
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));
  display:grid;gap:36px}
header h1{font-size:1.75rem;line-height:1.25;margin:0 0 6px;text-wrap:balance;font-weight:700}
header p{margin:0;color:var(--muted)}
h2{font-size:1.15rem;margin:0 0 4px;text-wrap:balance}
.sub{color:var(--muted);margin:0 0 14px;font-size:.92rem}
.wrap>*{min-width:0}
.people{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
.person{background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:18px 20px;min-width:0;display:grid;gap:10px;align-content:start}
.person h3{margin:0;font-size:1.1rem}
.person .firm{color:var(--muted);font-size:.85rem;margin:0}
.person .last{margin:0;font-weight:600}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{font-size:.8rem;padding:2px 9px;border-radius:999px;border:1px solid var(--rule);white-space:nowrap}
.chip b{font-weight:600}
.v-long{background:var(--good-soft);border-color:transparent}
.v-short{background:var(--bad-soft);border-color:transparent}
.v-neutral,.v-watch{background:var(--flat-soft);border-color:transparent}
.v-position{background:var(--accent-soft);border-color:transparent}
.tbl{overflow-x:auto;background:var(--sheet);border:1px solid var(--rule);border-radius:10px}
table{border-collapse:collapse;width:100%;min-width:760px;font-size:.9rem}
th,td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--rule);vertical-align:top}
th{font-size:.78rem;letter-spacing:.04em;color:var(--muted);font-weight:600;background:var(--paper)}
tr:last-child td{border-bottom:0}
td:nth-child(2),td.c-asset{white-space:nowrap}
td.num{font-family:var(--f-num);font-variant-numeric:tabular-nums;white-space:nowrap}
.date{font-family:var(--f-num);font-variant-numeric:tabular-nums;white-space:nowrap}
.verdict{font-weight:600;white-space:nowrap;padding:2px 8px;border-radius:6px}
.t-good{color:var(--good);background:var(--good-soft)}
.t-bad{color:var(--bad);background:var(--bad-soft)}
.t-flat{color:var(--flat);background:var(--flat-soft)}
.t-none{color:var(--muted)}
.basis{color:var(--muted);font-size:.8rem;display:block}
.filings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
.filing{background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:16px 18px;min-width:0}
.filing h3{margin:0 0 2px;font-size:1rem}
.filing dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 14px;margin:12px 0}
.filing dt{color:var(--muted);font-size:.85rem}
.filing dd{margin:0;min-width:0}
.items{display:grid;gap:14px}
.item{background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:18px 20px;min-width:0}
.item .meta{display:flex;flex-wrap:wrap;gap:6px 12px;color:var(--muted);font-size:.85rem;margin-bottom:4px}
.item h3{margin:0 0 10px;font-size:1.05rem;text-wrap:balance}
.item ul{margin:0;padding-left:1.2em;display:grid;gap:4px}
.item .disputed{margin:12px 0 0;font-size:.88rem;color:var(--muted)}
.item .links{margin:12px 0 0;display:flex;flex-wrap:wrap;gap:6px 16px;font-size:.9rem}
.tag{font-size:.75rem;padding:1px 7px;border-radius:4px;background:var(--accent-soft);color:var(--accent);font-weight:600}
a{color:var(--accent);text-underline-offset:2px}
a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.filter{display:flex;flex-wrap:wrap;gap:8px;margin:0}
.filter button{font:inherit;font-size:.88rem;padding:6px 14px;border-radius:999px;border:1px solid var(--rule);
  background:var(--sheet);color:var(--ink);cursor:pointer;min-height:36px}
.filter button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--sheet);font-weight:600}
.filter button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
[hidden]{display:none!important}
.glance ul{list-style:none;margin:0;padding:0;background:var(--sheet);border:1px solid var(--rule);border-radius:10px}
.glance li{display:grid;grid-template-columns:6.5em 1fr auto;gap:4px 12px;padding:11px 16px;border-bottom:1px solid var(--rule);align-items:baseline}
.glance li:last-child{border-bottom:0}
.glance li b{font-weight:700}
.glance li .date{color:var(--muted);font-size:.82rem}
.assets{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:14px}
.asset{background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:14px 18px;min-width:0}
.asset h3{margin:0 0 8px;font-size:1rem}
.asset ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.asset li{display:grid;grid-template-columns:5.5em max-content 1fr;gap:4px 10px;align-items:baseline;font-size:.92rem}
.asset li em{font-style:normal;color:var(--muted)}
.tbl.folded tr.more{display:none}
.more-btn{margin-top:10px;font:inherit;font-size:.9rem;padding:8px 14px;min-height:40px;border-radius:8px;
  border:1px solid var(--rule);background:var(--sheet);color:var(--accent);cursor:pointer}
.more-btn:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.fold-13f{background:var(--sheet);border:1px solid var(--rule);border-radius:10px;min-width:0}
.fold-13f>summary{padding:12px 16px;cursor:pointer;line-height:1.5}
.fold-13f>summary b{margin-right:6px}
.fold-13f[open]>summary{border-bottom:1px solid var(--rule)}
.fold-13f .filing{border:0;border-radius:0 0 10px 10px}
.filings{align-items:start}
.fold>summary{cursor:pointer;list-style-position:inside}
.fold>summary h2{display:inline;margin:0}
.fold>summary small{font-size:.8rem;color:var(--muted);font-weight:400;margin-left:4px}
.fold[open]>summary{margin-bottom:12px}
footer p{margin:0;color:var(--muted);font-size:.82rem}
.notes{color:var(--muted);font-size:.88rem;display:grid;gap:4px;margin:0;padding-left:1.2em}
/* 휴대폰: 아홉 칸짜리 표를 가로로 밀지 않고 한 줄 = 카드 한 장으로 읽는다 */
@media (max-width:640px){
  body{font-size:16px}
  .wrap{padding-block:18px 40px;gap:28px}
  header h1{font-size:1.4rem}
  .person,.item,.filing{padding:16px}
  .tbl{overflow:visible;background:none;border:0;border-radius:0}
  table,tbody{display:block;min-width:0;font-size:.95rem}
  thead{display:none}
  tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 12px;
     grid-template-areas:"asset asset asset" "verdict verdict verdict" "date who who" "view view view" "text text text" "base now move";
     background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:14px 16px;margin-bottom:12px}
  td{display:block;padding:0;border:0;min-width:0}
  td:nth-child(2){white-space:normal}
  .c-asset{grid-area:asset;font-weight:700;font-size:1.05rem}
  .c-verdict{grid-area:verdict;margin-top:-2px}
  .c-date{grid-area:date;color:var(--muted);font-size:.85rem}
  .c-who{grid-area:who;color:var(--muted);font-size:.85rem}
  .c-view{grid-area:view}
  .c-view .basis{display:inline;margin-left:8px}
  .c-text{grid-area:text}
  .c-base{grid-area:base}.c-now{grid-area:now}.c-move{grid-area:move}
  .c-base,.c-now,.c-move{white-space:normal;border-top:1px solid var(--rule);padding-top:8px}
  .c-base .basis,.c-now .basis{white-space:normal;font-family:var(--f-body);font-size:.75rem;line-height:1.35;margin-top:2px}
  td[data-label]::before{content:attr(data-label);display:block;font-family:var(--f-body);font-size:.75rem;color:var(--muted)}
  .glance li{grid-template-columns:1fr auto;padding:10px 14px}
  .glance li span:not(.date){grid-column:1/-1;grid-row:2}
  .asset li{grid-template-columns:max-content 1fr}
  .asset li>span:last-child{grid-column:1/-1}
  .item .links a{display:inline-block;padding:6px 0}
  .filing dl{grid-template-columns:1fr;gap:2px}
  .filing dd{margin-bottom:8px}
}
"""


FILTER_JS = r"""
// 사람 단추: 고른 사람의 카드·견해·13F·소식만 남긴다. 스크립트가 없으면 전부 보인다.
(function(){
  var bar=document.querySelector('.filter'); if(!bar) return; bar.hidden=false;
  var btns=bar.querySelectorAll('button');
  function pick(w){
    btns.forEach(function(b){b.setAttribute('aria-pressed', String(b.dataset.who===w));});
    document.querySelectorAll('[data-who]:not(button)').forEach(function(el){
      el.hidden = !(w==='all' || el.dataset.who===w);});
    try{localStorage.setItem('gurus-who', w);}catch(e){}
  }
  btns.forEach(function(b){b.addEventListener('click', function(){pick(b.dataset.who);});});
  var w='all'; try{w=localStorage.getItem('gurus-who')||'all';}catch(e){}
  if(!bar.querySelector('[data-who="'+w+'"]')) w='all';
  pick(w);
})();

// 「더 보기」: 판정하지 않은 줄을 접어 둔다. 스크립트가 없으면 전부 보인다.
(function(){
  var t=document.getElementById('flow'), b=document.querySelector('.more-btn'); if(!t||!b) return;
  t.classList.add('folded'); b.hidden=false;
  b.addEventListener('click', function(){
    var open=t.classList.toggle('folded')===false;
    b.setAttribute('aria-expanded', String(open)); b.textContent=open?b.dataset.open:b.dataset.closed;});
})();
// 주소 끝 #소식id 로 들어오면 접힌 칸을 열고 그 자리로 간다
(function(){
  function go(){var id=decodeURIComponent(location.hash.slice(1)); if(!id) return;
    var el=document.getElementById(id); if(!el) return;
    for(var p=el.parentElement;p;p=p.parentElement){ if(p.tagName==='DETAILS') p.open=true; }
    el.scrollIntoView();}
  go(); window.addEventListener('hashchange', go);
})();
"""


DIRECTIONAL = ("long", "short", "neutral")
# 「자산별 모아 보기」 묶음. 자산 이름(과 반도체는 본문 종목명)으로만 기계적으로 나눈다 — 손으로 고르지 않는다
GROUPS = [
    ("금", lambda st: st["asset"].startswith("금")),
    ("국채", lambda st: "국채" in st["asset"]),
    ("미국 주식", lambda st: "미국 주식" in st["asset"] or "미국 기술주" in st["asset"]),
    ("반도체", lambda st: "반도체" in st["asset"] or any(
        k in st["text"] for k in ("반도체", "TSMC", "AMD", "마이크론", "엔비디아", "램리서치"))),
    ("AI", lambda st: "AI" in st["asset"]),
]


def latest_by_asset(stances, who):
    """그 사람의 자산마다 가장 최근 견해 하나(stances 는 날짜 내림차순)."""
    out = {}
    for st in stances:
        if st["who"] == who and st["asset"] not in out:
            out[st["asset"]] = st
    return list(out.values())


def pick_chips(latest, n=3):
    """방향 견해 → 공시 보유 → 시점 견해 순으로 n 개."""
    order = {"long": 0, "short": 0, "neutral": 0, "position": 1, "watch": 2}
    return sorted(latest, key=lambda st: order.get(st["view"], 3))[:n]


def gist(latest, last_item):
    """한눈에 한 줄 — 기록된 견해의 자산·방향만 이어 붙인다. 방향도 보유도 없으면 가장 최근 소식 제목."""
    parts = ["%s %s" % (st["asset"], VIEW[st["view"]]) for st in latest if st["view"] in DIRECTIONAL][:3]
    if len(parts) < 3:
        parts += ["%s 보유(13F)" % st["asset"] for st in latest if st["view"] == "position"][:3 - len(parts)]
    if parts:
        return " · ".join(parts)
    return last_item["headline"] if last_item else "기록 없음"


def filing_line(f):
    """13F 한 줄 — 신규·전량 매도만. 둘 다 없으면 첫 줄. 괄호 속 수치는 펼친 칸에서 본다."""
    rows = [(a, b) for a, b in f["rows"] if a in ("신규", "전량 매도")] or f["rows"][:1]
    return " / ".join("%s %s" % (a, re.sub(r"\s*\([^)]*\)", "", b)) for a, b in rows)


def build(d, ref):
    people = d.get("people") or {}
    if people:
        WHO.clear(); FIRM.clear(); SHORT.clear()
        for k, v in people.items():
            WHO[k], FIRM[k], SHORT[k] = v["name"], v["firm"], v.get("short") or v["name"]
    now = read_market(ref, "latest.json")
    stamp = (now or {}).get("generated_at_kst", "")
    seen = sorted(d["seen"], key=lambda x: x["date"], reverse=True)
    stances = sorted(d.get("stances", []), key=lambda x: (x["date"], x["who"]), reverse=True)
    rows = [(st, judge(st, ref, now)) for st in stances]
    latest = {w: latest_by_asset(stances, w) for w in WHO}
    last = {w: next((x for x in seen if x["who"] == w), None) for w in WHO}
    bd = d.get("baseline_date", "")
    updated = ("%d/%d 갱신" % (int(bd[5:7]), int(bd[8:10]))) if len(bd) == 10 else "갱신일 확인 못 함"

    # 받아 간 파일을 휴대폰에서 바로 열어도 폭이 맞도록 문서 머리를 온전히 갖춘다
    out = ['<!doctype html>', '<html lang="ko">', '<head>', '<meta charset="utf-8">',
           '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
           '<meta name="color-scheme" content="light dark">',
           '<title>투자 대가 노트</title>',
           '<meta name="claude:viewport-fit-sides" content="cover">',
           '<link rel="preconnect" href="https://fonts.googleapis.com">',
           '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500'
           '&family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap">',
           "<style>" + CSS + "</style>", '</head>', '<body>', '<div class="wrap">']
    out.append('<header><h1>투자 대가 노트</h1><p>%s</p></header>' % e(updated))
    out.append('<nav class="filter" aria-label="사람별로 보기" hidden><button type="button" data-who="all">전체</button>%s</nav>'
               % "".join('<button type="button" data-who="%s">%s</button>' % (e(k), e(v)) for k, v in SHORT.items()))

    # 0. 한눈에 — 사람마다 한 줄
    out.append('<section class="glance"><h2>한눈에</h2><ul>')
    for w in WHO:
        dt = max((st["date"] for st in latest[w]), default=(last[w] or {}).get("date", ""))
        out.append('<li data-who="%s"><b>%s</b><span>%s</span><span class="date">%s</span></li>'
                   % (e(w), e(SHORT[w]), e(gist(latest[w], last[w])), e(dt[5:].replace("-", "/"))))
    out.append('</ul></section>')

    # 1. 자산별 모아 보기
    out.append('<section><h2>자산별 모아 보기</h2>'
               '<p class="sub">사람마다 그 자산의 가장 최근 견해 한 줄입니다. 「보유(공시)」는 전망이 아니라 분기 말 포트폴리오입니다.</p>'
               '<div class="assets">')
    allst = [st for w in WHO for st in latest[w]]
    used = set()
    groups = []
    for name, fn in GROUPS:
        hit = [st for st in allst if fn(st)]
        used.update(id(st) for st in hit)
        groups.append((name, hit))
    groups.append(("그 밖", [st for st in allst if id(st) not in used]))
    for name, hit in groups:
        if not hit:
            continue
        lis = "".join('<li data-who="%s"><b>%s</b><span class="chip v-%s">%s</span><span>%s%s</span></li>'
                      % (e(st["who"]), e(SHORT[st["who"]]), st["view"], e(VIEW[st["view"]]),
                         ('<em>%s</em> ' % e(st["asset"])) if st["asset"] != name else "", e(st["text"]))
                      for st in hit)
        out.append('<div class="asset"><h3>%s</h3><ul>%s</ul></div>' % (e(name), lis))
    out.append('</div></section>')

    # 2. 사람별 — 제목과 칩 두세 개
    out.append('<section><h2>사람별</h2><div class="people">')
    for w in WHO:
        chips = "".join('<span class="chip v-%s">%s <b>%s</b></span>' % (st["view"], e(st["asset"]), e(VIEW[st["view"]]))
                        for st in pick_chips(latest[w]))
        out.append('<article class="person" data-who="%s"><h3>%s</h3><p class="last">%s</p><div class="chips">%s</div></article>'
                   % (e(w), e(WHO[w]), e(last[w]["headline"] if last[w] else "기록 없음"), chips))
    out.append("</div></section>")

    # 3. 견해 흐름과 그 뒤 시장 — 판정한 줄만 펼쳐 두고 나머지는 「더 보기」.
    #    줄 순서는 날짜순 그대로 둔다(브리핑룸 NEW 표시가 c-text 칸을 순서대로 읽는다)
    nmore = sum(1 for _, j in rows if j["tone"] == "none")
    out.append('<section><h2>견해 흐름과 그 뒤 시장</h2>'
               '<p class="sub">견해가 나온 날의 저장 시세와 지금 시세를 견줬습니다. 몇 주~몇 달짜리 견해만 판정합니다.</p>'
               '<div class="tbl" id="flow"><table><thead><tr><th>날짜</th><th>누가</th><th>자산</th><th>견해</th>'
               '<th>내용</th><th>그날</th><th>지금</th><th>변화</th><th>판정</th></tr></thead><tbody>')
    for st, j in rows:
        key = (st.get("check") or {}).get("key")
        b, n = j["base"], j["now"]
        out.append('<tr data-who="%s"%s><td class="date c-date">%s</td><td class="c-who">%s</td><td class="c-asset">%s</td>'
                   '<td class="c-view"><span class="chip v-%s">%s</span><span class="basis">%s · %s</span></td>'
                   '<td class="c-text">%s</td><td class="num c-base" data-label="그날">%s<span class="basis">%s</span></td>'
                   '<td class="num c-now" data-label="지금">%s<span class="basis">%s</span></td>'
                   '<td class="num c-move" data-label="변화">%s</td>'
                   '<td class="c-verdict"><span class="verdict t-%s">%s</span></td></tr>'
                   % (e(st["who"]), ' class="more"' if j["tone"] == "none" else "",
                      e(st["date"]), e(WHO[st["who"]]), e(st["asset"]),
                      st["view"], e(VIEW[st["view"]]), e(st["basis"]), e(HORIZON[st["horizon"]]),
                      e(st["text"]),
                      e(fmt_val(key, b and b["close"])), e((KEYNAME.get(key, "") + " " + b["date"]) if b else ""),
                      e(fmt_val(key, n and n["close"])), e(n["date"] if n else ""),
                      e(j["move"]), j["tone"], e(j["verdict"])))
    out.append('</tbody></table></div>'
               '<button type="button" class="more-btn" aria-controls="flow" aria-expanded="false" hidden '
               'data-open="접기" data-closed="더 보기 — 연말·구조적 견해와 공시 보유 %d줄">더 보기 — 연말·구조적 견해와 공시 보유 %d줄</button>'
               '</section>' % (nmore, nmore))

    # 4. 13F — 사람마다 한 줄, 펼치면 전체
    out.append('<section><h2>13F 분기 변화</h2>'
               '<p class="sub">분기 말 미국 상장 롱 포지션만 나옵니다. 줄을 누르면 전체 변화와 공시 원본이 열립니다. 다음 제출 예정: %s</p>'
               '<div class="filings">' % e(d.get("next_13f_due", "")))
    for f in d.get("filings", []):
        dl = "".join("<dt>%s</dt><dd>%s</dd>" % (e(a), e(b)) for a, b in f["rows"])
        out.append('<details class="fold-13f" data-who="%s"><summary><b>%s</b> %s</summary>'
                   % (e(f["who"]), e(SHORT[f["who"]]), e(filing_line(f))))
        out.append('<article class="filing" data-who="%s"><h3>%s</h3><p class="firm">%s 기준 · %s 제출%s</p><dl>%s</dl>%s</article>'
                   % (e(f["who"]), e(WHO[f["who"]]), e(f["period"]), e(f["filed"]),
                      " · 원본 정보표를 직전 분기와 직접 대조" if f.get("verified") else " · 기사 보도 기준(원본 표와 아직 대조 안 함)",
                      dl, link(f["url"], "SEC 공시 원본")))
        out.append('</details>')
    out.append('</div></section>')

    # 5. 소식 원문 — 접어 둔다
    out.append('<section><details class="fold"><summary><h2>소식과 원문 <small>%d건</small></h2></summary>'
               '<p class="sub">따옴표는 본인 발언, 「보도:」는 기사가 옮긴 내용입니다.</p><div class="items">' % len(seen))
    for it in seen:
        pts = "".join("<li>%s</li>" % e(p) for p in it["points"])
        links = []
        if it.get("full_text"):
            links.append(link(it["full_text"], "전문"))
        elif it.get("full_text_note"):
            links.append('<span>전문 없음 — %s</span>' % e(it["full_text_note"]))
        links += [link(c["url"], c["name"]) for c in it.get("coverage", [])]
        disp = ('<p class="disputed">엇갈리는 점: %s</p>' % e(it["disputed"])) if it.get("disputed") else ""
        out.append('<article class="item" id="%s" data-who="%s"><div class="meta"><span class="date">%s</span><span>%s</span>'
                   '<span>%s</span><span class="tag">%s</span></div><h3>%s</h3><ul>%s</ul>%s'
                   '<p class="links">%s</p></article>'
                   % (e(it["id"]), e(it["who"]), e(it["date"]), e(WHO[it["who"]]), e(it["venue"]),
                      e(it["kind"] + (" · 직접" if it.get("direct") else " · 보도만")),
                      e(it["headline"]), pts, disp, " · ".join(links)))
    out.append("</div></details></section>")

    out.append('<section><details class="fold"><summary><h2>읽는 법</h2></summary><ul class="notes">'
               '<li>「지금까지 맞는 쪽」은 그 뒤 시세 방향이 견해와 같다는 뜻일 뿐, 수익률이나 매매 시점을 말하지 않습니다.</li>'
               '<li>연말·구조적 견해와 공시 보유는 판정하지 않고 움직임만 보입니다.</li>'
               '<li>「한눈에」와 「자산별 모아 보기」는 기록된 견해의 자산·방향을 그대로 모은 것이고, 따로 요약해 쓴 문장이 아닙니다.</li>'
               '<li>13F 는 공매도·헤지·매매 시점이 빠지고, 제출은 분기 말 뒤 최대 45일입니다.</li>'
               '<li>시세는 저장소가 모은 스냅샷이고 수집 시각 기준이라 종가와 조금 다를 수 있습니다. 스냅샷이 없는 날은 비웁니다.</li>'
               '<li>매수·매도 권유가 아닙니다. 고객에게 옮길 때는 「직접 발언」과 「보도」를 구분해 말하십시오.</li>'
               '</ul></details></section>')
    out.append('<footer><p>%s · 발언·13F 공시 %d건 · 마지막 점검 %s · 시세 기준 %s</p></footer></div>'
               % (e(" · ".join(WHO.values())), len(seen), e(bd), e(stamp or "확인 못 함")))
    out += ['<script>' + FILTER_JS + '</script>', '</body>', '</html>']
    return "\n".join(out) + "\n", rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ref", default="origin/main")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--out", default=OUT)
    a = ap.parse_args()
    with open(SRC, encoding="utf-8") as fp:
        d = json.load(fp)
    page, rows = build(d, a.ref)
    for st, j in rows:
        print("%s %-6s %-12s %-8s %-7s %s" % (st["date"], st["who"][:6], st["asset"], st["view"], j["move"], j["verdict"]))
    if not a.check:
        with open(a.out, "w", encoding="utf-8") as fp:
            fp.write(page)
        print("→", os.path.relpath(a.out, ROOT))


if __name__ == "__main__":
    sys.exit(main())
