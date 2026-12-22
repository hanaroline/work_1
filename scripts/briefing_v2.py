"""브리핑 고도화 블록(v2) — 2026-12-19 사용자 지시 「너가 제시한 것 모두 진행해」.

**지난 판은 건드리지 않는다**(같은 날 「기존 판은 그대로 둬. 언제 원복할지 모르니까」).
그래서 여기 블록은 전부

  * **서술 파일에 해당 키가 있을 때만** 선다 — 키가 없는 옛 서술로 다시 지으면
    옛 모양 그대로 나온다. 예외는 자료만으로 만드는 위험 신호판과 개장 전 지표
    (EWY·미 지수선물)인데, 이 둘도 아래 스위치를 끄면 빠진다.
  * `build_briefing.py --legacy` 또는 환경 변수 `BRIEFING_LEGACY=1` 이면 **하나도
    서지 않는다** — 고도화 이전 모양(커밋 22d412908)으로 돌아간다.

블록과 서술 키(지침 「고도화 블록(v2)」 절에 쓰는 법이 있다):

  summary3       3분 요약 — 결론 한 줄 · 오늘 볼 숫자 셋 · 시간대별 체크포인트   (01 맨 앞)
  signal_check   어제 짚은 신호 점검 — 맞음/빗나감/아직                          (01 끝)
  (자료)         위험 신호판 — 지난 1년 중 자리(백분위) · 초록/노랑/빨강          (01 끝)
  preopen_*      개장 전 지표 — EWY · 미 지수선물(자료) + 야간선물 · NDF(서술)    (01, 모닝 판)
  accounts       그래서 내 계좌는 — 보유 유형별 방향 +/−/중립                    (고객 응대 맨 앞)
  valuation      밸류에이션 위치 — PER·PBR 와 5년 구간(공식 출처만)               (금리·환율 절 끝)
  calendar[].cons/prev/hi_ko/lo_ko  일정표 시장 예상치 · 직전치 · 높으면/낮으면     (일정 「왜 보는가」 칸)
  deep.slots     심층 고정 칸 — 새로 나온 것 → 왜 → 내 계좌에 → 남은 것 + 틀릴 수 있는 이유

**틀린 값보다 빈칸이 낫다.** 자료에 없는 값은 지어내지 않고 「자료 없음」으로 비운다.
매수·매도 권유는 쓰지 않는다 — 방향(우호/부담/중립)과 까닭만 적는다.
"""
import os

from briefing_lib import (  # noqa: E402
    VF_C, VF_MD, VF_1, VF_N, n, pct, bp, L, TH, tbl, P, lede, card, callout, CORE)

ON = [os.environ.get("BRIEFING_LEGACY", "") not in ("1", "true", "yes")]

# 화면에 찍는 표식 — 재검증 ⑦ 이 이 문자열로 블록이 섰는지 센다.
MARK = {
    "summary3": "v2-summary3", "signal_check": "v2-signal", "risk": "v2-risk",
    "preopen": "v2-preopen", "accounts": "v2-accounts", "valuation": "v2-valuation",
    "slots": "v2-slots",
}

_BADGE = {
    "red": '<span class="vf bad">경계</span>', "yellow": '<span class="vf solo">주의</span>',
    "green": '<span class="vf ok">안정</span>',
}
_BADGE_EN = {
    "red": '<span class="vf bad">ALERT</span>', "yellow": '<span class="vf solo">WATCH</span>',
    "green": '<span class="vf ok">CALM</span>',
}
_RES = {
    "hit": ('<span class="vf ok">맞음</span>', '<span class="vf ok">HIT</span>'),
    "miss": ('<span class="vf bad">빗나감</span>', '<span class="vf bad">MISSED</span>'),
    "open": ('<span class="vf none">아직</span>', '<span class="vf none">OPEN</span>'),
}
_DIR = {
    "+": ('<span class="up">우호 +</span>', '<span class="up">Tailwind +</span>'),
    "-": ('<span class="down">부담 &minus;</span>', '<span class="down">Headwind &minus;</span>'),
    "0": ('<span class="mut">중립</span>', '<span class="mut">Neutral</span>'),
}


def _wrap(key, html):
    return '<div class="' + MARK[key] + '">\n' + html + '\n</div>'


def _g(dct, k, en=False):
    """`x_ko`/`x_en` 쌍에서 하나를 꺼낸다. 영문이 없으면 국문을 쓴다."""
    ko = dct.get(k + "_ko", "") or ""
    return (dct.get(k + "_en") or ko) if en else ko


# ──────────────────────────────────────────────────────────────────
# 1. 3분 요약
# ──────────────────────────────────────────────────────────────────
def summary3(N):
    s = N.d.get("summary3") if ON[0] else None
    if not isinstance(s, dict) or not s.get("line_ko"):
        return ""
    N.used.add("summary3")
    paras = [P("<strong>" + s["line_ko"] + "</strong>", "<strong>" + _g(s, "line", True) + "</strong>")]
    nums = s.get("numbers") or []
    if nums:
        circ = ("&#9312;", "&#9313;", "&#9314;")
        nk = " ".join(circ[i] + " <strong>" + _g(x, "label") + " " + _g(x, "level") + "</strong> &mdash; "
                      + _g(x, "why") for i, x in enumerate(nums[:3]))
        ne = " ".join(circ[i] + " <strong>" + _g(x, "label", True) + " " + _g(x, "level", True)
                      + "</strong> &mdash; " + _g(x, "why", True) for i, x in enumerate(nums[:3]))
        paras.append(P("<strong>오늘 볼 숫자</strong> " + nk, "<strong>Numbers to watch</strong> " + ne))
    times = s.get("times") or []
    if times:
        t_ko = " &middot; ".join("<strong>" + x.get("at", "") + "</strong> " + _g(x, "what") for x in times[:5])
        t_en = " &middot; ".join("<strong>" + x.get("at", "") + "</strong> " + _g(x, "what", True)
                                 for x in times[:5])
        paras.append(P("<strong>시간대별</strong> " + t_ko, "<strong>Timeline</strong> " + t_en))
    return _wrap("summary3", callout("3분 요약", "Three-minute summary", paras))


# ──────────────────────────────────────────────────────────────────
# 2. 어제 짚은 신호 점검
# ──────────────────────────────────────────────────────────────────
def signal_check(N):
    rows_in = N.d.get("signal_check") if ON[0] else None
    if not isinstance(rows_in, list) or not rows_in:
        return ""
    N.used.add("signal_check")
    rows, cnt = [], {"hit": 0, "miss": 0, "open": 0}
    for r in rows_in[:4 if CORE[0] else 6]:
        res = r.get("result") if r.get("result") in _RES else "open"
        cnt[res] += 1
        rows.append('      <tr><th class="wrap">' + L(_g(r, "signal"), _g(r, "signal", True)) + "</th>"
                    '<td class="n">' + L(*_RES[res]) + "</td>"
                    '<td class="wrap note">' + L(_g(r, "evidence"), _g(r, "evidence", True)) + "</td></tr>")
    tally = N.d.get("signal_tally") or {}
    tk = ("맞음 %d &middot; 빗나감 %d &middot; 아직 %d" % (cnt["hit"], cnt["miss"], cnt["open"]))
    te = ("hit %d &middot; missed %d &middot; open %d" % (cnt["hit"], cnt["miss"], cnt["open"]))
    if all(isinstance(tally.get(k), int) for k in ("hit", "miss", "open")) and tally.get("since"):
        tk += (" &mdash; 누적(%s~) 맞음 %d &middot; 빗나감 %d &middot; 아직 %d"
               % (tally["since"], tally["hit"], tally["miss"], tally["open"]))
        te += (" &mdash; running since %s: %d / %d / %d"
               % (tally["since"], tally["hit"], tally["miss"], tally["open"]))
    head = [TH("어제 짚은 신호", "Signal flagged yesterday", "wrap"), TH("결과", "Result", "n"),
            TH("오늘 표에서 확인한 것", "What today's tables show", "wrap note")]
    return _wrap("signal_check", tbl(
        "어제 짚은 신호 점검", "Checking yesterday's signals", head, rows, cls="data compact",
        foot_ko=tk + ". 결과는 <strong>이 판의 표</strong>로만 판정합니다 " + VF_C + ".",
        foot_en=te + ". Judged only against the tables in this edition " + VF_C + "."))


# ──────────────────────────────────────────────────────────────────
# 3. 위험 신호판 — 자료만으로
# ──────────────────────────────────────────────────────────────────
def _color(pct_):
    return "red" if pct_ >= 80 else ("yellow" if pct_ >= 60 else "green")


def _hist_series(H, getter, key_date):
    """history.json 에서 날짜별 한 값 — 같은 기준일이 여러 줄이면 마지막 것."""
    seen = {}
    for r in H.get("rows") or []:
        v, dt = getter(r)
        if v is None or dt is None:
            continue
        seen[dt] = v
    return [seen[k] for k in sorted(seen)]


def _foreign_streak(H):
    """외국인(코스피) **연속 순매도 일수** 와 지난 기록 중 최장."""
    vals = _hist_series(H, lambda r: (((r.get("investors_kospi") or {}).get("foreign")),
                                      ((r.get("investors_kospi") or {}).get("date"))), None)
    if len(vals) < 20:
        return None
    runs, cur = [], 0
    for v in vals:
        cur = cur + 1 if v < 0 else 0
        runs.append(cur)
    return {"now": runs[-1], "max": max(runs), "n": len(vals)}


def risk_board(C):
    if not ON[0]:
        return ""
    D, H, I = C["D"], C["H"], C["I"]
    rows = []

    def row(ko, en, val, p, note_ko, note_en, col):
        rows.append('      <tr><th class="wrap">' + L(ko, en) + "</th>"
                    '<td class="n">' + val + "</td>"
                    '<td class="n">' + p + "</td>"
                    '<td class="n">' + L(_BADGE[col], _BADGE_EN[col]) + "</td>"
                    '<td class="wrap note">' + L(note_ko, note_en) + "</td></tr>")

    for key, ko, en, fmt, why_ko, why_en in (
            ("vix", "VIX (미 주식 변동성)", "VIX", lambda v: n(v),
             "높을수록 미국 주식의 불안이 큽니다", "Higher means more US equity stress"),
            ("ust10y", "미 10년물 금리", "US 10-year yield", lambda v: n(v, 3) + "%",
             "높을수록 성장주&middot;원화에 부담입니다", "Higher weighs on growth stocks and the won"),
            ("usdkrw", "원/달러", "USD/KRW", lambda v: n(v, 2),
             "높을수록(원화 약세) 외국인 매도 압력이 큽니다", "Higher (weaker won) adds foreign selling pressure")):
        q = I.get(key) or {}
        pos = q.get("pos1y")
        if not pos:
            continue
        row(ko, en, fmt(q.get("close")),
            L("1년 중 %s%%" % n(pos["pct"], 0), "%s pct of 1y" % n(pos["pct"], 0)),
            why_ko + " &middot; 구간 " + fmt(pos["lo"]) + "~" + fmt(pos["hi"]) + " (" + str(pos["n"]) + "거래일)",
            why_en + " &middot; range " + fmt(pos["lo"]) + "&ndash;" + fmt(pos["hi"]),
            _color(pos["pct"]))

    st = _foreign_streak(H)
    if st:
        col = "red" if st["now"] >= 5 else ("yellow" if st["now"] >= 3 else "green")
        row("외국인 연속 순매도 (코스피)", "Foreign net-selling streak (KOSPI)",
            L("%d일" % st["now"], "%d days" % st["now"]),
            L("최장 %d일" % st["max"], "longest %d" % st["max"]),
            "5일 이상 경계 &middot; 3~4일 주의 &middot; 지난 %d거래일 기록에서 셈" % st["n"],
            "5+ alert, 3&ndash;4 watch; counted over the last %d sessions" % st["n"], col)

    cb = _hist_series(H, lambda r: (((r.get("money_flow") or {}).get("credit_balance")),
                                    ((r.get("money_flow") or {}).get("date"))), None)
    if len(cb) >= 20:
        now = cb[-1]
        p = sum(1 for v in cb if v <= now) / len(cb) * 100
        row("신용융자 잔고", "Margin loan balance",
            L(n(now / 10000, 1) + "조원", "KRW " + n(now / 10000, 1) + "tn"),
            L("%d일 중 %s%%" % (len(cb), n(p, 0)), "%s pct of %d days" % (n(p, 0), len(cb))),
            "높을수록 급락 때 반대매매 위험이 큽니다 &middot; <strong>1년이 아니라 지난 %d거래일</strong> 기록입니다"
            % len(cb),
            "Higher means more forced-selling risk; <strong>last %d sessions, not a full year</strong>" % len(cb),
            _color(p))
    if not rows:
        return ""
    head = [TH("지표", "Gauge", "wrap"), TH("지금", "Now", "n"), TH("지난 기록 중 자리", "Where it sits", "n"),
            TH("신호", "Signal", "n"), TH("읽는 법", "How to read", "wrap note")]
    return _wrap("risk", tbl(
        "위험 신호판 &mdash; 지금 값이 지난 기록 중 어디쯤인가", "Risk board &mdash; where today sits in the record",
        head, rows, cls="data compact",
        foot_ko="자리는 <strong>지난 기록 가운데 오늘 값보다 낮거나 같은 날의 비율</strong>입니다 " + VF_C
                + ". 80% 이상 <strong>경계</strong> &middot; 60~80% <strong>주의</strong> &middot; 그 아래 "
                  "<strong>안정</strong>. 높다고 곧 떨어진다는 뜻이 아니라 <strong>평소보다 예민한 자리</strong>"
                  "라는 뜻입니다. VIX&middot;금리&middot;환율은 야후 일봉 1년, 수급&middot;신용은 저장소 기록입니다.",
        foot_en="Position = share of past readings at or below today " + VF_C
                + ". 80%+ alert, 60&ndash;80% watch, otherwise calm. A high reading means a "
                  "<strong>sensitive spot</strong>, not a forecast."))


# ──────────────────────────────────────────────────────────────────
# 5. 개장 전 지표 (모닝 판)
# ──────────────────────────────────────────────────────────────────
def preopen(C):
    if not ON[0] or C["kind"] != "morning":
        return ""
    N, I = C["N"], C["I"]
    rows = []

    def row(ko, en, lvl, chg, src_ko, src_en, badge):
        rows.append('      <tr><th class="wrap">' + L(ko, en) + "</th>"
                    '<td class="n">' + lvl + "</td><td class=\"n\">" + chg + "</td>"
                    '<td class="wrap note">' + L(src_ko, src_en) + " " + badge + "</td></tr>")

    for key, ko, en, src in (("ewy", "EWY (뉴욕 상장 한국 주식 ETF)", "EWY (Korea ETF, NY)", "야후 &middot; 뉴욕 마감"),
                             ("sp500_fut", "S&amp;P 500 선물", "S&amp;P 500 futures", "야후 &middot; 수집 시점"),
                             ("nasdaq_fut", "나스닥 100 선물", "NASDAQ 100 futures", "야후 &middot; 수집 시점")):
        q = I.get(key) or {}
        if q.get("close") is None:
            row(ko, en, '<span class="mut">&mdash;</span>', "", "자료 없음", "No data", VF_N)
            continue
        row(ko, en, n(q["close"]), pct(q.get("change_pct")),
            src + " (" + (q.get("date") or "")[5:] + ")", src, VF_MD)

    # 야간선물·NDF — 공개 수집 경로가 아직 없다. 서술이 출처와 함께 적어 오면 싣고,
    # 아니면 빈칸으로 둔다(틀린 값보다 빈칸).
    for key, ko, en in (("preopen_night_fut", "코스피200 야간선물", "KOSPI 200 night futures"),
                        ("preopen_ndf", "NDF 원/달러 (1개월)", "USD/KRW NDF (1M)")):
        v = N.d.get(key) if isinstance(N.d.get(key), dict) else None
        if v and v.get("level") and v.get("src"):
            N.used.add(key)
            row(ko, en, v["level"], v.get("chg", ""),
                '<a href="' + v["src"] + '">출처</a> ' + v.get("asof", ""),
                '<a href="' + v["src"] + '">source</a>', VF_1)
        else:
            row(ko, en, '<span class="mut">&mdash;</span>', "",
                "자료 없음 &mdash; 공개 수집 경로가 없어 비워 둡니다",
                "No public feed yet &mdash; left blank", VF_N)

    view = N.d.get("preopen_view") if isinstance(N.d.get("preopen_view"), dict) else {}
    head = [TH("개장 전 지표", "Pre-open gauge", "wrap"), TH("값", "Level", "n"), TH("등락", "Chg", "n"),
            TH("출처", "Source", "wrap note")]
    fk = ("<strong>오늘 시초가 방향</strong> &mdash; " + view["ko"]) if view.get("ko") else \
        "방향 판단은 서술에 없어 적지 않습니다 &mdash; 표의 값만 보십시오."
    fe = ("<strong>Opening direction</strong> &mdash; " + (view.get("en") or view["ko"])) if view.get("ko") else \
        "No directional call supplied; read the levels only."
    if view.get("ko"):
        N.used.add("preopen_view")
    return _wrap("preopen", tbl("개장 전 지표 &mdash; 오늘 시초가 방향", "Pre-open gauges &mdash; opening direction",
                                head, rows, cls="data compact", foot_ko=fk, foot_en=fe))


# ──────────────────────────────────────────────────────────────────
# 4. 그래서 내 계좌는
# ──────────────────────────────────────────────────────────────────
def accounts(N):
    rows_in = N.d.get("accounts") if ON[0] else None
    if not isinstance(rows_in, list) or not rows_in:
        return ""
    N.used.add("accounts")
    rows = []
    for r in rows_in[:5]:
        dk = r.get("dir") if r.get("dir") in _DIR else "0"
        rows.append('      <tr><th class="wrap">' + L(_g(r, "who"), _g(r, "who", True)) + "</th>"
                    '<td class="n">' + L(*_DIR[dk]) + "</td>"
                    '<td class="wrap note">' + L(_g(r, "why"), _g(r, "why", True)) + "</td></tr>")
    head = [TH("이런 자산을 들고 있다면", "If you hold", "wrap"), TH("오늘 방향", "Today", "n"),
            TH("까닭 (이 판의 숫자로)", "Why (from this edition)", "wrap note")]
    return _wrap("accounts", tbl(
        "그래서 내 계좌는", "So what for my account", head, rows, cls="data compact",
        foot_ko="<strong>매수&middot;매도 권유가 아닙니다.</strong> 오늘 하루 바람이 어느 쪽에서 부는지를 "
                "보유 유형별로 적은 것이고, 개인 사정(비중&middot;기간&middot;세금)에 따라 결론은 달라집니다.",
        foot_en="<strong>Not a buy or sell recommendation.</strong> Which way today's wind blows for each "
                "type of holding; your own weights, horizon and taxes change the answer."))


# ──────────────────────────────────────────────────────────────────
# 6. 밸류에이션 위치
# ──────────────────────────────────────────────────────────────────
def _num(v):
    """숫자 또는 숫자 글자("11.2", "1,234")를 수로. 아니면 None — 빈칸으로 둔다."""
    if isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        return float(v)
    if isinstance(v, str):
        try:
            return float(v.replace(",", "").strip())
        except ValueError:
            return None
    return None


def valuation(N):
    rows_in = N.d.get("valuation") if ON[0] else None
    if not isinstance(rows_in, list) or not rows_in:
        return ""
    rows = []
    for r in rows_in[:4]:
        if not r.get("src"):          # 출처 없는 값은 싣지 않는다
            continue

        def c(k):
            v = _num(r.get(k))
            return n(v) if v is not None else '<span class="mut">&mdash;</span>'
        rng = ((c("per_lo5") + "~" + c("per_hi5"))
               if _num(r.get("per_lo5")) is not None and _num(r.get("per_hi5")) is not None
               else '<span class="mut">&mdash;</span>')
        rows.append('      <tr><th class="wrap">' + L(_g(r, "name"), _g(r, "name", True)) + "</th>"
                    '<td class="n">' + c("per") + "</td><td class=\"n\">" + rng + "</td>"
                    '<td class="n">' + c("pbr") + "</td>"
                    '<td class="wrap note"><a href="' + r["src"] + '">' + L("출처", "source") + "</a> "
                    + r.get("asof", "") + " " + VF_1 + "</td></tr>")
    if not rows:
        return ""
    N.used.add("valuation")
    head = [TH("지수", "Index", "wrap"), TH("PER", "P/E", "n"), TH("PER 5년 구간", "P/E 5y range", "n"),
            TH("PBR", "P/B", "n"), TH("출처", "Source", "wrap note")]
    return _wrap("valuation", tbl(
        "밸류에이션 위치", "Valuation", head, rows, cls="data compact",
        foot_ko="<strong>공식 출처에서 확인한 값만</strong> 싣습니다. 확인하지 못한 칸은 &mdash; 로 비웁니다. "
                "PER 이 구간 위쪽이면 실적이 기대를 못 채울 때 더 크게 흔들린다는 뜻이지, 곧 내린다는 뜻은 아닙니다.",
        foot_en="Only values confirmed at an official source; unconfirmed cells are blank."))


# ──────────────────────────────────────────────────────────────────
# 7. 일정표 예상치 — 「왜 보는가」 칸에 붙인다(열을 늘리지 않는다)
# ──────────────────────────────────────────────────────────────────
def cal_extra(r):
    if not ON[0]:
        return "", ""
    bits_ko, bits_en = [], []
    if r.get("cons"):
        bits_ko.append("예상 <strong>" + r["cons"] + "</strong>")
        bits_en.append("cons. <strong>" + r["cons"] + "</strong>")
    if r.get("prev"):
        bits_ko.append("직전 " + r["prev"])
        bits_en.append("prior " + r["prev"])
    if r.get("hi_ko") or r.get("lo_ko"):
        bits_ko.append("높으면 " + r.get("hi_ko", "&mdash;") + " / 낮으면 " + r.get("lo_ko", "&mdash;"))
        bits_en.append("above: " + (r.get("hi_en") or r.get("hi_ko", "&mdash;"))
                       + " / below: " + (r.get("lo_en") or r.get("lo_ko", "&mdash;")))
    if not bits_ko:
        return "", ""
    return ('<br><span class="cons">' + " &middot; ".join(bits_ko) + "</span>",
            '<br><span class="cons">' + " &middot; ".join(bits_en) + "</span>")


# ──────────────────────────────────────────────────────────────────
# 3단계 — 심층 고정 칸
# ──────────────────────────────────────────────────────────────────
SLOTS = (("new", "무엇이 새로 나왔나", "What is new"),
         ("why", "왜 중요한가", "Why it matters"),
         ("account", "내 계좌에 어떻게", "What it means for my account"),
         ("left", "무엇이 남았나", "What is still open"),
         ("risk", "틀릴 수 있는 이유", "Why this could be wrong"))


def deep_slots(dp):
    s = dp.get("slots") if ON[0] else None
    if not isinstance(s, dict) or not s.get("new_ko"):
        return ""
    # 카드 다섯 장은 한 쪽을 통째로 먹었다(12-18 표본 시험). 두 칸 표 하나로 접는다.
    rows = ['      <tr><th class="wrap">' + L(ko, en) + '</th><td class="wrap">'
            + L(s.get(k + "_ko", ""), s.get(k + "_en") or s.get(k + "_ko", "")) + "</td></tr>"
            for k, ko, en in SLOTS if s.get(k + "_ko")]
    return _wrap("slots", tbl("한눈에 — 다섯 칸", "At a glance", [TH("칸", "Slot", "wrap"), TH("내용", "Note", "wrap")],
                              rows, cls="data compact"))
