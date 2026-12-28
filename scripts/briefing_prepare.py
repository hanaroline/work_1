# -*- coding: utf-8 -*-
"""시세 자료에서 **판이 쓸 값을 전부 계산한다.**

빌더가 문장 안에 숫자를 손으로 적지 않게 하려는 것이다. 비율·개수·주도 종목·
날짜 이름표·기본 문장까지 여기서 만들고, 빌더는 받아 쓰기만 한다.
그래서 자료를 갈아 끼우면 판 전체가 함께 바뀐다(지침 7-2-1 ④).
"""
import datetime
import re

from briefing_lib import (
    CORE, VF_OK, VF_MD, VF_C, VF_1, VF_N,
    d, DK, DE, DD, DS, n, pct, bp, eok, eokc, jo, esc,
    L, TH, THP, perf_cells, perf_line, tbl, sparkline, bar)

# 생성형 AI 고지. 2026-09-30 에 넣었다.
#
# **자리를 히어로 바로 밑으로 잡은 이유.** 이 판은 사내 배포를 거쳐 아티팩트
# 링크로도 나가고, 전체본은 인쇄하면 21쪽이다. 꼬리말에만 두면 끝까지 내려간
# 사람만 본다 — 첫 쪽만 보고 고객 응대에 쓰는 것이 이 판의 실제 쓰임이므로,
# 그 자리에서 이미 지나가 있어야 «분명히 고지»가 된다. 히어로 다음이면 첫
# 화면과 인쇄 1쪽에 반드시 걸리고, 그날의 결론(01절)보다는 앞이다.
#
# **판을 가리지 않는다.** 모닝·장마감·해외 판이 모두 같은 방식으로 만들어지므로
# 모닝에만 달면 나머지 판이 고지 없이 나간다. 그래서 kind 를 보지 않는다.
#
# 문구는 **받은 그대로** 싣는다 — 줄이거나 바꾸지 않는다. 영문은 같은 뜻을
# 옮긴 것이고, 한/영 짝 검사(recheck·sweep)가 1:1 이어야 하므로 반드시 둘 다 둔다.
AI_NOTICE_KO = ("본 자료는 생성형 AI를 활용하여 신뢰할 수 있는 자료를 기반으로 "
                "작성되었으나, 정확성이나 완전성을 보장할 수 없는 점을 분명히 고지합니다.")
AI_NOTICE_EN = ("This material was prepared with the use of generative AI from sources "
                "believed to be reliable; we expressly disclose that its accuracy and "
                "completeness cannot be guaranteed.")
AI_NOTICE = ('<div class="ai-notice">\n'
             '  <span class="lbl">' + L("유의", "Notice") + '</span>\n'
             '  <p>' + L(AI_NOTICE_KO, AI_NOTICE_EN) + '</p>\n'
             '</div>')



class _Blank(dict):
    """없는 열쇠에 None 을 돌려주는 빈 사전 — 빠진 원천을 `—` 로 내보낸다."""
    def __missing__(self, k):
        return None

def cm_foot(I, lang, short=False):
    """원자재 표 꼬리말 &mdash; 브렌트가 보도된 정산가로 바뀌어 있으면 그 사실을 적는다.

    늘 「야후 일봉 종가」라고만 쓰면, 브렌트를 정산가로 고쳐 넣은 날에 꼬리말이
    표와 어긋난다. 출처 메모(`source_note`)가 있을 때만 문구를 바꾼다.
    """
    settled = bool((I.get("brent") or {}).get("source_note"))
    if lang == "ko":
        if settled:
            s = ("<strong>브렌트는 보도된 선물 정산가</strong>이고, 나머지 유가·원자재는 "
                 "<strong>야후 일봉 종가</strong>입니다 &mdash; 기준이 섞여 있으니 폭을 인용하실 때 "
                 "어느 기준인지 밝혀 주십시오 ")
        elif short:
            s = ("유가는 <strong>야후 일봉 종가</strong>입니다 &mdash; 국내 보도가 쓰는 "
                 "<strong>선물 정산가</strong>와 폭이 다를 수 있습니다 ")
        else:
            s = ("유가는 <strong>야후 일봉 종가</strong>입니다. 국내 보도는 <strong>선물 정산가</strong>를 "
                 "쓰는 일이 많아 폭이 다를 수 있습니다 &mdash; <strong>틀린 값이 아니라 기준이 다른 "
                 "값</strong>이므로, 폭을 인용하실 때 어느 기준인지 밝혀 주십시오 ")
    else:
        if settled:
            s = ("<strong>Brent is the reported futures settlement</strong>; other crude and commodities "
                 "are <strong>Yahoo daily closes</strong> &mdash; the bases are mixed, so name the basis "
                 "when quoting a move ")
        elif short:
            s = ("Crude is the <strong>Yahoo daily close</strong>, which differs from the "
                 "<strong>futures settlement</strong> Korean coverage quotes ")
        else:
            s = ("Crude is at the <strong>Yahoo daily close</strong>. Korean coverage often quotes "
                 "<strong>futures settlements</strong>, which differ &mdash; <strong>a different basis, "
                 "not a wrong one</strong> ")
    return s + VF_MD + "."


def _pos52(close, fw):
    lo, hi = fw.get("low"), fw.get("high")
    if not lo or not hi or hi <= lo:
        return None
    return (close - lo) / (hi - lo) * 100.0


def _hi52_foot(ks, ksi):
    """국내 지수 표 꼬리말 — 52주 최고(네이버, 장중 고가)를 1년 일봉 종가와 맞춰 본다.

    2026-12-29: 검사기가 최근 20거래일 종가만 보고 52주 최고 9,385.59 를
    「20% 넘게 높다」고 경고했다. 야후 1년 일봉의 종가 최고(9,114.55)와 견주면
    장중 고가라 조금 높을 뿐 같은 범위였다. 두 원천이 맞으면 그 사실을 적고,
    안 맞을 때만 「검증 노트를 보십시오」로 보낸다."""
    fw = (ksi or {}).get("fifty_two_week") or {}
    nhi = fw.get("high")
    yhi = ((ks or {}).get("pos1y") or {}).get("hi")
    if nhi and yhi and yhi <= nhi <= yhi * 1.08:
        a = "{:,.2f}".format(nhi)
        b = "{:,.2f}".format(yhi)
        return ("<strong>52주 최고 " + a + "</strong>는 네이버 표기(장중 고가)이며 "
                "야후 1년 종가 최고 " + b + "와 맞춰 보았습니다.",
                "<strong>52-week high " + a + "</strong> is Naver&rsquo;s intraday figure, "
                "checked against Yahoo&rsquo;s 1-year closing high of " + b + ".")
    return ("<strong>52주 최고는 네이버 지수 페이지 표기 그대로</strong>이며 1년 일봉 종가와 "
            "맞춰 보지 못했습니다 &mdash; 검증 노트를 보십시오.",
            "<strong>The 52-week high is as published by Naver</strong> and could not be checked "
            "against 1-year daily closes &mdash; see the verification notes.")


# 순매수·순매도 색 범례. 값은 eokc 가 부호대로 칠한다.
FLOW_LEGEND_KO = ('<span class="up">빨강은 순매수</span>, '
                  '<span class="down">파랑은 순매도</span>입니다.')
FLOW_LEGEND_EN = ('<span class="up">Red is net buying</span>, '
                  '<span class="down">blue is net selling</span>.')

# 종목표는 **부호가 아니라 순위로** 자른다(위 k · 아래 k). 그래서 칸 이름을
# 「오른 쪽·내린 쪽」이 아니라 「상승률 상위·하위」로 단다 — 다 같이 오른 날은
# 하위 칸에도 오른 종목이, 다 같이 내린 날은 상위 칸에도 내린 종목이 들어가기
# 때문이다(2026-10-27 요청). 꼬리말에도 한 줄 적는다. 지역 카드(sec_regions)는
# 부호로 가르므로 「오른 쪽·내린 쪽」 그대로다.
RANK_NOTE_KO = ("<strong>「상승률 상위&middot;하위」는 순위의 위&middot;아래</strong>입니다 &mdash; "
                "대부분 오른 날은 하위에도 오른 종목이, 대부분 내린 날은 상위에도 "
                "내린 종목이 들어갈 수 있으니 <strong>등락률의 부호를 보십시오.</strong>")
RANK_NOTE_EN = ("<strong>Top and bottom are positions in the ranking</strong>, not a split by "
                "sign &mdash; on a broad up day the bottom names can still be up, and on a broad down day "
                "the top names can still be down. <strong>Check the sign.</strong>")

_KNUM = {6: "여섯", 8: "여덟", 10: "열", 12: "열둘"}

# 등락 종목 수 추이에 세우는 거래일 수. 캡션의 「최근 N거래일」도 이 값에서
# 나오므로, 늘리거나 줄일 때 문구를 따로 고칠 일이 없습니다.
BREADTH_DAYS = 5


def _md(s):
    """「2026-10-26」·「26.10.26」 어느 쪽이 와도 다른 표와 같은 「10/26」 으로."""
    m = re.match(r"(?:\d{2,4})[-.](\d{1,2})[-.](\d{1,2})$", (s or "").strip())
    return "%d/%d" % (int(m.group(1)), int(m.group(2))) if m else esc(s or "")


def _split(dct, k=8):
    """등락률로 정렬해 위 k · 아래 k. **표 하나에 마흔 줄을 싣지 않는다.**"""
    items = [(nm, v) for nm, v in dct.items() if v.get("change_pct") is not None]
    items.sort(key=lambda kv: -kv[1]["change_pct"])
    return items[:k], items[-k:]


def _prefer_daily(idx, daily):
    """국내 지수는 **거래소 일별시세를 우선한다**(지침 0-1절).

    야후 지수 심볼은 마감 뒤에도 한동안 어제 봉을 물고 있습니다 —
    2026-09-15 장마감 수집(16:13)에서 `indices.kosdaq` 이 9/14 종가
    806.79(&minus;1.69%)였는데 같은 파일의 `index_daily` 는 9/15 종가
    812.41(+0.70%)이었습니다. **부호가 반대**였고, 그대로 두면 코스닥이
    오른 날 판에 「내렸다」가 실립니다.

    일별시세가 같거나 더 새것이면 종가·등락률·날짜를 덮어씁니다. 장중 고저는
    `market_internals.*.intraday` 가 따로 들고 있으므로 건드리지 않습니다.
    """
    rows = (daily or {}).get("series") or []
    if not rows or not idx:
        return idx
    top = rows[0]
    # 같은 날짜여도 일별시세가 기준이다 — 2026-11-19 수능일(16:30 마감) 수집에서
    # 야후는 날짜만 11/19 로 바꾸고 종가를 장중값 5118.96 에 묶어 두었는데
    # 일별시세는 확정 종가 5137.89 였다. 날짜가 **더 오래된** 때만 건너뛴다.
    if not top.get("date") or top["date"] < (idx.get("date") or ""):
        return idx
    out = dict(idx)
    out["date"] = top["date"]
    if top.get("close") is not None:
        out["close"] = top["close"]
    if top.get("change_pct") is not None:
        out["change_pct"] = top["change_pct"]
    out["daily_basis"] = True          # 검증 노트에서 이 자국을 봅니다
    return out


# 업종 등락률이 이 값을 넘으면 **원천이 잘못 준 것**입니다. 국내 주식의 하루
# 가격제한폭이 ±30% 이므로, 종목을 시가총액으로 묶은 업종 지수는 어떤 날에도
# 30% 를 넘을 수 없습니다. 넘으면 산술이 아니라 수집이 틀린 것입니다.
SECTOR_LIMIT_PCT = 30.0


def _sectors(sec):
    """업종 등락률에서 **불가능한 값을 걸러낸다.**

    네이버 업종 API 가 이따금 한 업종에 터무니없는 값을 실어 보냅니다.
    2026-09-23 수집에서 「가정용품」이 **+162.93%** 였고(12종목 중 오른 것 5
    내린 것 5), 이틀 전인 9/21 에도 같은 업종이 **+145.12%** 였습니다. 그
    사이 9/22 는 &minus;0.15% 로 멀쩡했습니다 — 계속 틀린 것이 아니라
    **하루씩 튀는 고장**입니다. 9/21 판이 「소프트웨어 +19.54%」를 같은 이유로
    실었는데, 그 값도 나중에 +1.93% 로 고쳐졌습니다.

    그대로 두면 「오른 업종」 표 맨 윗줄에 +162.93% 가 찍힙니다. 표가 한 줄
    때문에 통째로 못 믿을 것이 되므로, **가격제한폭을 넘는 줄만 빼고** 남은
    것에서 위아래 다섯을 다시 셉니다. 자료 파일은 건드리지 않습니다 — 뺀
    개수를 돌려주므로 검증 노트에 몇 줄을 왜 뺐는지 적으십시오.
    """
    rows = [r for r in (sec.get("all") or []) if r.get("change_pct") is not None]
    if not rows:                       # `all` 이 없으면 종전대로 원천의 top5/bottom5
        return (sec.get("top5") or []), (sec.get("bottom5") or []), []
    ok = [r for r in rows if abs(r["change_pct"]) <= SECTOR_LIMIT_PCT]
    dropped = [r for r in rows if abs(r["change_pct"]) > SECTOR_LIMIT_PCT]
    ok.sort(key=lambda r: -r["change_pct"])
    # 원천의 `bottom5` 와 같은 차례로 돌려줍니다 — 덜 내린 것이 위, 가장 크게
    # 내린 것이 아래입니다. 뒤집으면 지난 판들과 표가 거꾸로 섭니다.
    return ok[:5], ok[-5:], dropped


def prepare(D, H, N, today, now, kind):
    I = D["indices"]
    _dly = D.get("index_daily") or {}
    I["kospi"] = _prefer_daily(I.get("kospi"), _dly.get("kospi"))
    I["kosdaq"] = _prefer_daily(I.get("kosdaq"), _dly.get("kosdaq"))
    KS, KQ = I["kospi"], I["kosdaq"]
    # 네이버가 페이지 구조를 바꾸면 `market_internals` 가 통째로 빠진다
    # (2026-09-11 아침에 실제로 그랬다 — 업종·증시자금·기사까지 함께 실패했다).
    # 그때 판을 못 짓는 것이 아니라, **없는 칸을 「—」로 두고 나머지를 낸다.**
    # 값을 지어내지 않는 것이 규칙이므로 0 으로 채우지 않고 None 으로 둔다.
    _EMPTY_B = {"advancing": None, "declining": None, "unchanged": None,
                "limit_up": None, "limit_down": None}
    MI = D.get("market_internals") or {}
    KSI = MI.get("kospi") or {}
    KQI = MI.get("kosdaq") or {}
    KSI.setdefault("breadth", dict(_EMPTY_B))
    KQI.setdefault("breadth", dict(_EMPTY_B))
    KSI.setdefault("fifty_two_week", {})
    KQI.setdefault("fifty_two_week", {})
    ksb, kqb = KSI["breadth"], KQI["breadth"]
    # 투자자별은 `investors_kospi`(다른 원천)에 남아 있는 일이 있다 — 있으면 살려 쓴다.
    _iv = (D.get("investors_kospi") or [])
    kf = KSI.get("investor_flows") or (
        {k: _iv[0].get(k) for k in ("retail", "foreign", "institution")} if _iv else {})
    qf = KQI.get("investor_flows") or {}
    KSI.setdefault("investor_flows", kf)
    KQI.setdefault("investor_flows", qf)
    # 연기금·기타법인 — 투자자별 일별 API(investors_kospi/kosdaq)에서 **같은 날**
    # 줄만 가져온다. 외국인 값이 지수 화면 값과 어긋나면 다른 날·다른 집계이므로
    # 붙이지 않고 빈칸으로 둔다(틀린 값보다 빈칸).
    _d8 = str(KS.get("date") or "").replace("-", "")

    def _flow_extra(rows, flows):
        r = next((x for x in rows or []
                  if "20" + str(x.get("date") or "").replace(".", "") == _d8), None)
        if not r:
            return
        a, b = flows.get("foreign"), r.get("foreign")
        if isinstance(a, (int, float)) and isinstance(b, (int, float)) \
                and abs(a - b) > max(5, abs(b) * 0.01):
            return
        for k in ("pension", "corp", "fin_invest", "trust"):
            if isinstance(r.get(k), (int, float)):
                flows.setdefault(k, r[k])

    _flow_extra(D.get("investors_kospi"), kf)
    _flow_extra(D.get("investors_kosdaq"), qf)
    # 미 재무부 곡선이 빠진 날(2026-12-02 재무부 CSV HTTP 404) 판이 통째로 멈추지
    # 않게 한다. 빈 칸은 `—` 로 나가고 곡선 표는 「받지 못함」 한 줄로 나간다.
    # **전날 곡선을 끌어오지 않습니다** — 묵은 수를 오늘 값처럼 적게 됩니다.
    ru = D.get("rates_us") or {"curve": _Blank(), "change_bp": _Blank(), "perf": {},
                               "missing": True}
    ec, rk = D.get("rates_ecos", {}), D.get("rates_kr", {})
    S = D["stocks"]
    US = D["us_stocks"]
    mfl = (D.get("money_flow") or {}).get("latest") or {}
    FX = D["fx"]
    byk = {r["key"]: r for r in FX["rows"]}

    prev_kr = d(KS["date"])
    prev_us = d(I["sp500"]["date"])

    # 거래대금 — 며칠째 줄고 있는지 **세어서** 말한다.
    #
    # **원천이 빠져도 판은 나와야 합니다.** 2026-09-18 아침에 네이버 일별시세가
    # HTTP 410(Gone) 으로 끊기자 이 줄이 KeyError 를 내며 빌더가 통째로
    # 멈췄습니다 — 거래대금 한 항목 때문에 그날 브리핑이 아예 안 나오는
    # 상태였습니다. 없으면 `—` 로 두고 나머지를 냅니다(지침의 graceful
    # degradation). **0 으로 채우지 않습니다** — 0 은 「거래가 없었다」는
    # 뜻이 되어 버립니다.
    ser = ((D.get("index_daily") or {}).get("kospi") or {}).get("series") or []
    tv = [(r["date"], r["value_mn_krw"] / 1e6) for r in ser[:5]
          if r.get("value_mn_krw") is not None]
    if not tv:
        word = None                      # 표·문장에서 `—` 로 나갑니다
    else:
        down = 0
        for i in range(len(tv) - 1):
            if tv[i][1] < tv[i + 1][1]:
                down += 1
            else:
                break
        # down 은 「줄어든 횟수」입니다. 한 번 줄면 전일 대비 감소, 두 번
        # 이어 줄어야 이틀 연속입니다(2026-11-20 재검증: 16.46→15.11→15.66
        # →13.42 를 「이틀 연속 감소」로 냈던 하나 어긋난 셈을 고침).
        word = {0: "", 1: "전일 대비 감소", 2: "이틀 연속 감소", 3: "사흘 연속 감소",
                4: "나흘 연속 감소"}.get(down, "감소")
        if down == 0:
            word = "전일 대비 증가" if len(tv) > 1 and tv[0][1] > tv[1][1] else "보합"

    def _ten(b):
        """열에 몇이 올랐나. 등락 종목 수가 없으면 **지어내지 않고 None 을 낸다.**"""
        adv, dec = b.get("advancing"), b.get("declining")
        if adv is None or dec is None:
            return None
        tot = adv + dec + (b.get("unchanged") or 0)
        return round(adv / max(1, tot) * 10)

    adv10, adv10q = _ten(ksb), _ten(kqb)

    IV = D.get("investors_kospi") or []
    fgn1 = IV[1]["foreign"] if len(IV) > 1 else None
    fgn2 = IV[2]["foreign"] if len(IV) > 2 else None

    kr_top, kr_bot = _split(S, 8)
    us_top, us_bot = _split(US, 6)
    sec_top, sec_bot, sec_dropped = _sectors(D.get("sectors") or {})

    ktb10 = (ec.get("ktb10y") or {}).get("value")
    gap = (ktb10 - ru["curve"]["ust10y"]) * 100 if ktb10 and ru["curve"].get("ust10y") is not None else None

    usdkrw = byk.get("usdkrw") or {"close": None, "change_pct": None}

    C = {
        "D": D, "H": H, "N": N, "I": I, "KS": KS, "KQ": KQ, "S": S, "US": US,
        "MI": MI, "KSI": KSI, "KQI": KQI, "ksb": ksb, "kqb": kqb,
        "kf": kf, "qf": qf, "ru": ru, "ec": ec, "rk": rk, "mfl": mfl,
        "FX": FX, "byk": byk, "usdkrw": usdkrw,
        "today": today, "now": now, "kind": kind,
        "prev_kr": prev_kr, "prev_us": prev_us,
        # 거래대금 원천이 끊긴 날에는 네 자리 모두 `—` 로 나갑니다(위 주석 참고).
        # **`turnover_now` 를 쓰십시오** — `turnover[0][1]` 을 직접 집으면
        # 계열이 빈 날 IndexError 로 빌더가 멈춥니다(2026-09-18 에 그랬습니다).
        "turnover": tv,
        "turnover_now": (n(tv[0][1]) + "조") if tv else "&mdash;",
        "turnover_word": ('<span class="na">&mdash;</span>' if word is None else
                          '<span class="down">' + word + '</span>' if down
                          else '<span class="flat">' + word + '</span>'),
        "turnover_trail": (" &rarr; ".join(n(x[1]) for x in reversed(tv[:4]))
                           if tv else "&mdash;"),
        "turnover_trail_en": ("KRW " + n(tv[0][1]) + "tn") if tv else "&mdash;",
        # 카드에서 「날짜 · 금액」 두 열로 싣는 원재료(오래된 날 → 최근).
        "turnover_rows": list(reversed(tv[:4])),
        "adv_per_ten": adv10, "adv_per_ten_q": adv10q,
        "fgn1": fgn1, "fgn2": fgn2,
        "kr_top": kr_top, "kr_bot": kr_bot, "us_top": us_top, "us_bot": us_bot,
        "sec_top": sec_top, "sec_bot": sec_bot,
        "pos52_ks": _pos52(KS["close"], KSI["fifty_two_week"]),
        "pos52_kq": _pos52(KQ["close"], KQI["fifty_two_week"]),
        "hi52_foot": _hi52_foot(KS, KSI),
        "kr_us_gap": gap,
        "why": N.d.get("why") or {},
        "price_of": lambda nm: (n(S[nm]["close"], 0) + "원" if nm in S else
                                ("$" + n(US[nm]["close"]) if nm in US else "")),
    }

    _tables(C)
    _fallbacks(C)
    _hero(C)
    return C


# ══════════════════════════════════════════════════════════════════
# 표 — 빌더가 그대로 끼워 넣기만 하게 미리 만든다
# ══════════════════════════════════════════════════════════════════
def _tables(C):
    from build_briefing import _brow, _cell, _stock_table, build_supply
    D, I, C_ = C["D"], C["I"], C
    ru, rk, ec = C["ru"], C["rk"], C["ec"]

    # 업종 상·하위
    sh = [TH("업종", "Sector", "wrap"), TH("등락률", "Change %", "n"),
          TH("1주 누적", "1W cumulative", "n"), TH("검증", "Verified", "n opt")]
    srows = []
    for label_ko, label_en, grp in (("오른 업종", "Leaders", C["sec_top"]),
                                    ("내린 업종", "Laggards", list(reversed(C["sec_bot"])))):
        srows.append('      <tr class="grp"><th class="wrap" colspan="4">' + L(label_ko, label_en) + '</th></tr>')
        for s in grp:
            srows.append('      <tr><th class="wrap">' + esc(s["name"]) + '</th>'
                         '<td class="n">' + pct(s["change_pct"]) + '</td>'
                         '<td class="n">' + pct((s.get("perf") or {}).get("w1")) + '</td>'
                         '<td class="n opt">' + VF_MD + '</td></tr>')
    C["sector_tbl"] = tbl("업종 상위 &middot; 하위 &mdash; " + DK(C["prev_kr"]),
                          "Sector leaders and laggards &mdash; " + DE(C["prev_kr"]),
                          sh, srows, cls="data compact",
                          foot_ko="「1주 누적」은 <strong>일간 등락률을 더한 값</strong>이지 지수 계열이 "
                                  "아닙니다 &mdash; 네이버 업종은 지수를 주지 않습니다 " + VF_C + ".",
                          foot_en="The weekly column <strong>sums daily moves</strong>; Naver publishes no sector "
                                  "index series " + VF_C + ".")

    # 등락 종목 수 추이
    bh = [TH("날짜", "Date", "wrap"), TH("코스피 %", "KOSPI %", "n"), TH("상승", "Adv", "n"),
          TH("하락", "Dec", "n"), TH("코스닥 %", "KOSDAQ %", "n"), TH("상승", "Adv", "n"),
          TH("하락", "Dec", "n"), TH("검증", "Verified", "n opt")]
    brows = []
    # **아직 안 끝난 장은 줄로 세우지 않는다.** 아침 판을 장중에 만들면
    # history 에 오늘 줄이 이미 들어 있어(개편 뒤 수집은 장중에도 값을 준다)
    # 「오늘 마감」인 양 읽힌다. 마지막 마감일까지만 싣는다.
    last_kr = (C["KS"] or {}).get("date") or ""
    # **한 주치만 싣는다(2026-09-14).** 넉 달치 history 를 그대로 세우니 서른
    # 줄 가까이가 나왔고, 「지수 방향과 폭이 어긋난 날을 찾아 보십시오」라는
    # 꼬리말이 가리키기에는 너무 길어 아무도 읽지 않는 표가 됐습니다. 최근
    # 다섯 거래일이면 이번 주 안에서 어긋난 날이 곧바로 보입니다.
    hist = [r for r in (C["H"].get("rows") or [])
            if not (last_kr and r.get("date", "") > last_kr)]
    for r in hist[-BREADTH_DAYS:]:
        # 수집이 네이버를 못 받은 날은 `breadth` 자체가 없는 줄이 남는다
        # (2026-09-10 저녁 수집 셋이 그랬다). 그런 줄에서 죽지 말고, 값이
        # 0 으로 들어온 날과 똑같이 «—» 로 비워 둔다 — 지수 등락률은 있으므로
        # 줄을 통째로 버리면 추이에 구멍이 생긴다.
        b = r.get("breadth") or {}
        zero = {"advancing": 0, "declining": 0}
        ks_, kq_ = b.get("kospi") or zero, b.get("kosdaq") or zero
        miss = (ks_.get("advancing", 0) + ks_.get("declining", 0)) == 0
        dash = '<span class="mut">&mdash;</span>'
        brows.append('      <tr><th class="wrap">' + _md(r["date"]) + '</th>'
                     '<td class="n">' + pct(r["kospi"]["change_pct"]) + '</td>'
                     '<td class="n">' + (dash if miss else n(ks_["advancing"], 0)) + '</td>'
                     '<td class="n">' + (dash if miss else n(ks_["declining"], 0)) + '</td>'
                     '<td class="n">' + pct(r["kosdaq"]["change_pct"]) + '</td>'
                     '<td class="n">' + (dash if miss else n(kq_["advancing"], 0)) + '</td>'
                     '<td class="n">' + (dash if miss else n(kq_["declining"], 0)) + '</td>'
                     '<td class="n opt">' + VF_MD + '</td></tr>')
    C["breadth_trend"] = tbl("등락 종목 수 추이 &mdash; 최근 %d거래일" % BREADTH_DAYS,
                             "Breadth over the last %d sessions" % BREADTH_DAYS, bh, brows,
                             cls="data compact",
                             foot_ko="<strong>지수 방향과 폭이 어긋난 날</strong>을 찾아 보십시오 &mdash; "
                                     "그런 날은 대형주 몇 개가 지수를 움직인 것입니다.",
                             foot_en="<strong>Look for days when the index and breadth disagree</strong> &mdash; "
                                     "on those days a few heavyweights moved the index.")

    # 투자자별 추이
    ih = [TH("날짜", "Date", "wrap"), TH("개인", "Retail", "n"), TH("외국인", "Foreign", "n"),
          TH("기관", "Inst.", "n"), TH("연기금", "Pension", "n"),
          TH("기타법인", "Corp.", "n")] + ([] if CORE[0] else [TH("검증", "Verified", "n opt")])
    # 핵심본은 이 표를 반 칸에 세운다. 검증 배지 칸(120px)까지 두면 940~1340px 에서
    # 20px 남짓 넘쳐, 핵심본에서만 뺀다 — 같은 표가 전체 판에는 배지와 함께 있다.
    # 이 표는 제목에 「단위 억원」을 달고 칸에는 숫자만 둔다. 연기금·기타법인 두 칸이
    # 늘면서 칸마다 「억/조」가 붙으면 340~440px 과 핵심본 반 칸(940~1220px)에서
    # 30~67px 넘쳤다(2026-12-10). 조 단위로 바꾸지 않아 줄끼리 자릿수도 맞는다.
    def _ek(v):
        if v is None:
            return '<span class="mut">&mdash;</span>'
        cls = "up" if v > 0 else ("down" if v < 0 else "flat")
        return '<span class="%s">%s%s</span>' % (cls, "&minus;" if v < 0 else "+", n(abs(v), 0))
    irows = ['      <tr><th class="wrap">' + _md(r["date"]) + '</th>'
             '<td class="n">' + _ek(r["retail"]) + '</td>'
             '<td class="n">' + _ek(r["foreign"]) + '</td>'
             '<td class="n">' + _ek(r["institution"]) + '</td>'
             '<td class="n">' + _ek(r.get("pension")) + '</td>'
             '<td class="n">' + _ek(r.get("corp")) + '</td>'
             + ('' if CORE[0] else '<td class="n opt">' + VF_MD + '</td>') + '</tr>'
             for r in (D.get("investors_kospi") or [])[:10]]
    C["inv_trend"] = tbl("코스피 투자자별 순매수 &mdash; 최근 10거래일, 단위 억원",
                         "KOSPI net buying by investor type &mdash; last 10 sessions",
                         ih, irows, cls="data compact flows",
                         foot_ko=FLOW_LEGEND_KO + " <strong>하루치가 아니라 방향이 언제 바뀌었는지를 보십시오.</strong> 외국인이 "
                                 "며칠째 같은 쪽인지, 그 흐름이 끊긴 날이 언제인지가 위 표의 하루치보다 "
                                 "오래 갑니다 " + VF_MD + ". 개인과 외국인이 <strong>거울처럼 반대</strong>인 "
                                 "구간은 손이 바뀌고 있다는 뜻입니다.",
                         foot_en=FLOW_LEGEND_EN + " <strong>Read the turn, not the day.</strong> How many sessions foreigners have "
                                 "stayed on one side, and when that run broke, outlasts any single day&rsquo;s "
                                 "figure " + VF_MD + ". Stretches where retail mirrors foreign flow are the "
                                 "market changing hands.")

    C["supply_tbl"] = build_supply(C)
    C["holiday_tbl"], C["holiday_note"] = _holidays(C)

    # 환율 — 원화 쪽만 본문에, 달러 상대는 상세로
    fh = [TH("통화쌍", "Pair", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
          TH("현재", "Level", "n"), TH("등락률", "Change %", "n"), THP(),
          TH("검증", "Verified", "n opt")]

    def _fxrow(key, extra_ko="", extra_en=""):
        r = C["byk"].get(key)
        if not r:
            return ""
        dp = 4 if (r["close"] or 0) < 10 else (1 if (r["close"] or 0) < 3000 else 0)
        nk = (r.get("note_ko") or "") + ((" &mdash; " + extra_ko) if extra_ko else "")
        ne = (r.get("note_en") or "") + ((" &mdash; " + extra_en) if extra_en else "")
        # 핵심본은 기간 열을 접으므로 이름 밑에 줄로 되살린다(전체 판은 열이 산다).
        pl = perf_line(r.get("perf")) if CORE[0] else ""
        return ('      <tr' + (' class="hl"' if key == "usdkrw" else '') + '>'
                '<th class="wrap">' + L(r["name_ko"], r["name_en"]) + pl + '</th>'
                '<td class="n note">' + L(nk or "&nbsp;", ne or "&nbsp;") + '</td>'
                '<td class="n">' + n(r["close"], dp) + '</td>' + _cell(r.get("change_pct"))
                + perf_cells(r.get("perf")) + '<td class="n opt">' + VF_MD + '</td></tr>')

    # 꼬리말의 「읽는 법」 예시는 **표에 선 값 그대로** 쓴다. 손으로 적으면
    # 다음 날 어긋난다 — 실제로 1,384 가 박힌 채 1,341 짜리 표 밑에 서 있었다.
    _uk = (C["byk"].get("usdkrw") or {}).get("close")
    _usdkrw_ex = n(_uk, 0) if _uk else "1,340"
    # 핵심본에는 접는 상세가 없다. 「아래 상세에 따로 두었다」고 적으면 있지도
    # 않은 자리를 가리킨다 — 핵심본은 그 표를 이 표 **바로 아래**에 세운다.
    _usdfx_where_ko = ("<strong>바로 아래</strong>에 따로 두었습니다" if CORE[0]
                       else "아래 상세에 따로 두었습니다")
    _usdfx_where_en = ("sit <strong>just below</strong>" if CORE[0]
                       else "sit in the detail below")

    C["fx_tbl"] = tbl("원화 환율 &mdash; 오늘 아침 " + DK(C["today"]),
                      "The won &mdash; this morning, " + DE(C["today"]), fh,
                      [x for x in (_fxrow("usdkrw"), _fxrow("jpykrw"), _fxrow("cnykrw"),
                                   _fxrow("eurkrw"), _fxrow("audkrw"),
                                   _fxrow("brlkrw")) if x],
                      cls="data compact",
                      # 읽는 법을 보이는 예로 드는 자리다. **손으로 적은 1,384 가 박혀 있었다** —
                      # 표에는 오늘 값이 서는데 꼬리말만 옛 값이라 나란히 어긋났다(지침 7절).
                      # 표와 같은 자리에서 뽑아 쓴다.
                      foot_ko="<strong>이 표는 뒤 통화가 1개입니다</strong> &mdash; 원/달러 " + _usdkrw_ex
                              + " 은 달러 1개를 사는 데 " + _usdkrw_ex + "원이 든다는 뜻이라, "
                                "<strong>숫자가 내려가면 원화가 세진 것</strong>입니다. "
                                "원화 크로스 다섯은 받아 온 값이 아니라 <strong>원/달러에서 계산한 재정환율</strong>입니다 "
                              + VF_C + " &mdash; 원화는 달러 말고 직접 거래되는 시장이 사실상 없어 국내 고시 환율도 "
                                       "전부 그렇게 만듭니다. <strong>달러 상대 통화는 빗금 방향이 반대</strong>라 "
                              + _usdfx_where_ko + ".",
                      foot_en="<strong>In this table the second currency is the unit</strong> &mdash; USD/KRW "
                              + _usdkrw_ex + " means one dollar costs " + _usdkrw_ex + " won, so "
                                "<strong>a lower number is a stronger won</strong>. "
                                "The five crosses are <strong>computed from USD/KRW</strong> " + VF_C + ", as Korean "
                                "published rates are. <strong>The dollar crosses read the other way round</strong> and "
                              + _usdfx_where_en + ".")

    uh = [TH("통화쌍 &middot; 지수", "Pair or index", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
          TH("현재", "Level", "n"), TH("등락률", "Change %", "n"), THP(), TH("검증", "Verified", "n opt")]
    C["usdfx_tbl"] = tbl("달러 상대 통화", "The dollar against others", uh,
                         [x for x in (_fxrow("dxy", "<strong>이 줄만 통화쌍이 아니라 지수</strong>이고, "
                                             "미국 장중에만 갱신돼 시각 기준이 다릅니다",
                                             "<strong>An index, not a pair</strong>, and on a different clock"),
                                      _fxrow("usdjpy"), _fxrow("usdcny"), _fxrow("usdtwd"),
                                      _fxrow("eurusd", "<strong>여기만 반대입니다</strong> &mdash; 올라가면 달러 약세",
                                             "<strong>Reversed</strong> &mdash; up means a weaker dollar"),
                                      _fxrow("gbpusd", "<strong>여기만 반대입니다</strong>",
                                             "<strong>Reversed</strong>")) if x],
                         cls="data compact",
                         foot_ko="<strong>이 표는 빗금 앞이 1개입니다</strong> &mdash; 달러/엔 159 는 달러 1개가 "
                                 "159엔. 그래서 <strong>달러가 앞이면 숫자↑ = 달러 강세</strong>이고, 달러가 뒤인 "
                                 "<strong>유로/달러&middot;파운드/달러만 반대</strong>입니다. 위의 원화 표와 규칙이 "
                                 "다르다는 점을 함께 보십시오. <strong>맨 윗줄만 통화쌍이 아닙니다.</strong>",
                         foot_en="<strong>Here the first currency is the unit</strong> &mdash; USD/JPY 159 means one "
                                 "dollar buys 159 yen, so <strong>up is a stronger dollar</strong>, except in "
                                 "<strong>EUR/USD and GBP/USD</strong>. Note this is the opposite convention to the "
                                 "won table above. <strong>The top row is an index, not a pair.</strong>")

    # 원자재
    ch = [TH("항목", "Item", "wrap"), TH("읽는 법", "How to read it", "note wrap"),
          TH("종가", "Close", "n"), TH("등락률", "Change %", "n"), THP(), TH("검증", "Verified", "n opt")]
    CM = [("brent", "브렌트유", "Brent", "물가와 금리에 곧바로 닿습니다", "It feeds inflation and rates", True),
          ("wti", "WTI", "WTI", "미국 기준 유종", "The US benchmark", False),
          ("gold", "금", "Gold", "재정&middot;통화 불신의 온도계", "A gauge of fiscal and monetary distrust", False),
          ("silver", "은", "Silver", "금과 갈라지면 산업 수요가 원인입니다",
           "When it parts from gold, industrial demand is the reason", False),
          ("copper", "구리", "Copper", "제조업 경기의 대리 지표", "A proxy for industrial demand", False),
          ("natgas", "천연가스", "Nat gas", "난방&middot;발전 수요와 유가를 갈라 봅니다",
           "It separates heating and power demand from crude", False),
          ("btc", "비트코인", "Bitcoin", "위험 선호의 끝단", "The far end of risk appetite", False)]
    crows = []
    for k, ko, en, nk, ne, hl in CM:
        v = I.get(k)
        if not v:
            continue
        crows.append('      <tr' + (' class="hl"' if hl else '') + '><th class="wrap">' + L(ko, en) + '</th>'
                     '<td class="n note">' + L(nk, ne) + '</td>'
                     '<td class="n">' + n(v["close"]) + '</td>' + _cell(v.get("change_pct"))
                     + perf_cells(v.get("perf")) + '<td class="n opt">' + VF_MD + '</td></tr>')
    C["cm_tbl"] = tbl("원자재 &middot; 기타 &mdash; " + DK(C["prev_us"]),
                      "Commodities and others &mdash; " + DE(C["prev_us"]), ch, crows,
                      cls="data compact",
                      foot_ko=cm_foot(I, "ko"), foot_en=cm_foot(I, "en"))

    # 미 국채 곡선 전체
    LAB = [("ust1m", "1개월", "1M"), ("ust3m", "3개월", "3M"), ("ust6m", "6개월", "6M"),
           ("ust1y", "1년", "1Y"), ("ust2y", "2년", "2Y"), ("ust3y", "3년", "3Y"),
           ("ust5y", "5년", "5Y"), ("ust7y", "7년", "7Y"), ("ust10y", "10년", "10Y"),
           ("ust20y", "20년", "20Y"), ("ust30y", "30년", "30Y")]
    curows = []
    for k, ko, en in LAB:
        if k not in ru["curve"]:
            continue
        p = (ru.get("perf") or {}).get(k) or {}
        curows.append('      <tr' + (' class="hl"' if k in ("ust2y", "ust10y", "ust30y") else '') + '>'
                      '<th class="wrap">' + L(ko, en) + '</th>'
                      '<td class="n">' + n(ru["curve"][k], 3) + '%</td>'
                      '<td class="n">' + bp(ru["change_bp"].get(k)) + '</td>'
                      + perf_cells(p, "bp") + '<td class="n opt">' + VF_OK + '</td></tr>')
    if not curows:
        curows.append('      <tr><td colspan="8" class="wrap">'
                      + L("오늘은 미 재무부 곡선을 받지 못했습니다(원천 응답 없음). 전날 값을 옮겨 적지 않았습니다.",
                          "The US Treasury curve was not received today; prior-day values were not carried over.")
                      + '</td></tr>')
    C["curve_tbl"] = tbl("미 재무부 확정 곡선 &mdash; " + DK(C["prev_us"]),
                         "US Treasury official curve &mdash; " + DE(C["prev_us"]),
                         [TH("만기", "Maturity", "wrap"), TH("수익률", "Yield", "n"),
                          TH("전일 대비", "Change", "n"),
                          TH("1주", "1W", "n perf"), TH("1개월", "1M", "n perf"),
                          TH("3개월", "3M", "n perf"), TH("연초", "YTD", "n perf"),
                          TH("검증", "Verified", "n opt")], curows, cls="data compact",
                         foot_ko="<strong>금리는 기간 「수익률」이 아니라 기간 「변화(bp)」로 냅니다</strong> &mdash; "
                                 "4.20% 가 4.50% 가 된 것은 +7.1% 가 아니라 <strong>+30bp</strong> 입니다. "
                                 "<strong>짧은 쪽이 더 움직였으면 정책 기대</strong>, 장기물까지 같이 움직였으면 "
                                 "<strong>성장&middot;물가 전망</strong>이 움직인 것입니다.",
                         foot_en="<strong>Rates are shown as change in basis points, not percentage return</strong>. "
                                 "<strong>The front end moving means policy expectations</strong>; the long end "
                                 "moving means the growth and inflation view.")

    # 미국 업종 ETF · 유럽 · 일본 · 중국
    eh = [TH("업종", "Sector", "wrap"), TH("무엇이 들어 있나", "What it holds", "note wrap"),
          TH("등락률", "Change %", "n"), THP(), TH("검증", "Verified", "n opt")]
    erows = ['      <tr><th class="wrap">' + esc(k) + '</th>'
             '<td class="n note">' + L(v.get("note_ko") or "&nbsp;", v.get("note_en") or "&nbsp;") + '</td>'
             + _cell(v.get("change_pct")) + perf_cells(v.get("perf"))
             + '<td class="n opt">' + VF_MD + '</td></tr>'
             for k, v in sorted(D["us_sectors"].items(), key=lambda kv: -(kv[1].get("change_pct") or 0))]
    C["us_sec_tbl"] = tbl("S&amp;P 500 업종 ETF &mdash; " + DK(C["prev_us"]),
                          "S&amp;P 500 sector ETFs &mdash; " + DE(C["prev_us"]),
                          eh, erows, cls="data compact",
                          foot_ko="<strong>금리가 오른 날은 부동산&middot;유틸리티가 먼저 밀립니다</strong> &mdash; "
                                  "배당으로 사는 자산이기 때문입니다 " + VF_C + ".",
                          foot_en="<strong>When yields rise, real estate and utilities give way first</strong> "
                                  "&mdash; they are bought for yield " + VF_C + ".")

    def _region(key, tko, ten, note):
        dct = D.get(key) or {}
        if not dct:
            return ""
        h = [TH("종목", "Name", "wrap"), TH("핵심", "What it does", "note wrap"),
             TH("종가", "Close", "n"), TH("등락률", "Change %", "n"), THP(),
             TH("검증", "Verified", "n opt")]
        rows = ['      <tr><th class="wrap">' + esc(k) + '</th>'
                '<td class="n note">' + L(v.get("note_ko") or "&nbsp;", v.get("note_en") or "&nbsp;") + '</td>'
                '<td class="n">' + n(v["close"]) + '</td>' + _cell(v.get("change_pct"))
                + perf_cells(v.get("perf")) + '<td class="n opt">' + VF_MD + '</td></tr>'
                for k, v in sorted(dct.items(), key=lambda kv: -(kv[1].get("change_pct") or 0))]
        return tbl(tko, ten, h, rows, cls="data compact", foot_ko=note[0], foot_en=note[1])

    C["eu_tbl"] = _region("eu_stocks", "유럽 주요 종목 &mdash; <strong>거래 통화 기준</strong>",
                          "European stocks &mdash; <strong>in local trading currency</strong>",
                          ("<strong>통화가 섞여 있습니다</strong>(EUR&middot;GBp&middot;CHF&middot;DKK) &mdash; "
                           "영국 종목은 펜스 표시라 파운드로 보려면 100으로 나눕니다. "
                           "<strong>비교는 종가가 아니라 등락률로</strong> 하십시오.",
                           "<strong>Mixed currencies</strong> (EUR, GBp, CHF, DKK) &mdash; UK names are in pence. "
                           "<strong>Compare by percentage, not by price.</strong>"))
    C["jp_tbl"] = _region("jp_stocks", "일본 주요 종목 &mdash; 단위 엔", "Japanese stocks &mdash; in yen",
                          ("도쿄는 15:30 KST 에 닫습니다 &mdash; <strong>미국 장중 소식을 모르는 채 끝난 값</strong>입니다.",
                           "Tokyo closes at 15:30 KST &mdash; <strong>before the US session</strong>."))
    C["cn_tbl"] = _region("cn_stocks", "중국 &middot; 홍콩 주요 종목", "Chinese and Hong Kong stocks",
                          ("<strong>본토는 CNY, 홍콩은 HKD</strong> 라 종가를 견주면 안 됩니다.",
                           "<strong>Mainland in CNY, Hong Kong in HKD</strong> &mdash; do not compare price levels."))

    # 데이터 계보
    lh = [TH("항목", "Item", "wrap"), TH("출처", "Source", "wrap"), TH("검증", "Verified", "n")]
    LIN = [("지수&middot;종목 종가", "Index and stock closes", "야후 파이낸스 + 네이버", "Yahoo + Naver", VF_OK),
           ("등락 종목 수&middot;상한가", "Breadth and limit moves", "네이버 금융", "Naver Finance", VF_MD),
           ("투자자별 수급&middot;프로그램", "Investor and programme flows", "네이버 매매동향", "Naver", VF_MD),
           ("예탁금&middot;신용융자", "Deposits and margin", "네이버 증시자금동향 (" + (C["mfl"].get("date") or "") + ")",
            "Naver, as of " + (C["mfl"].get("date") or ""), VF_MD),
           ("매물대", "Supply bands", "일별 종가&middot;거래대금에서 계산 &mdash; <strong>근사</strong>",
            "Computed from daily close and turnover &mdash; <strong>approximate</strong>", VF_C),
           ("실적&middot;컨퍼런스콜", "Results and calls", "기사 본문 원문 인용", "Quoted from article text", VF_1),
           ("미 국채 곡선", "US Treasury curve", "미 재무부 확정 고시", "US Treasury official fixing", VF_OK),
           ("국고채&middot;CD", "Korean bonds", "한국은행 ECOS", "Bank of Korea ECOS", VF_MD),
           ("환율", "Exchange rates", "야후 (24시간)", "Yahoo (24-hour)", VF_MD),
           ("VKOSPI", "VKOSPI", "KRX 인증키가 없어 받지 못했습니다", "No KRX key", VF_N),
           ("미수금&middot;반대매매", "Forced liquidation", "금투협 웹방화벽이 막습니다", "Blocked by KOFIA", VF_N)]
    C["lineage"] = tbl("데이터 계보", "Data lineage", lh,
                       ['      <tr><th class="wrap">' + L(a, b) + '</th>'
                        '<td class="wrap">' + L(c, e) + '</td><td class="n">' + f + '</td></tr>'
                        for a, b, c, e, f in LIN], cls="data compact",
                       foot_ko="<strong>브리핑 세션은 시세 사이트에 직접 붙지 못하지만</strong>, 정책 바깥에서 도는 "
                               "수집 서버가 대신 받아 저장소에 커밋합니다 &mdash; <strong>허용 목록을 바꾸지 않아도 "
                               "시세가 확보됩니다.</strong>",
                       foot_en="<strong>The briefing session cannot reach market sites directly</strong>, but a "
                               "collector outside that policy fetches and commits the data.")


# ══════════════════════════════════════════════════════════════════
# 자료에서 만든 기본 문장 — 서술이 비었을 때 대신 나간다
# ══════════════════════════════════════════════════════════════════
def _fallbacks(C):
    I, KS, KQ, ksb, kqb, kf = C["I"], C["KS"], C["KQ"], C["ksb"], C["kqb"], C["kf"]
    ru, S = C["ru"], C["S"]
    # 등락 종목 수가 없으면 「지수와 폭이 같은 쪽인가」를 판정할 수 없다 — None 으로 둔다.
    agree = (None if ksb.get("advancing") is None or ksb.get("declining") is None
             else (KS["change_pct"] > 0) == (ksb["advancing"] > ksb["declining"]))
    agree_ko = "같은" if agree else ("다른" if agree is False else "말할 수 없는")
    agree_en = "agree" if agree else ("disagree" if agree is False else "cannot be compared")
    lead = C["kr_top"][0] if C["kr_top"] else None
    lag = C["kr_bot"][0] if C["kr_bot"] else None

    C["fallback_today"] = [
        ("<strong>국내.</strong> 코스피 " + pct(KS["change_pct"]) + " (" + n(KS["close"]) + "), 코스닥 "
         + pct(KQ["change_pct"]) + " 입니다. 오른 종목 " + n(ksb["advancing"], 0) + " 대 내린 종목 "
         + n(ksb["declining"], 0) + " 로 <strong>지수와 폭이 " + agree_ko
         + " 쪽</strong>을 봤습니다 " + VF_MD + ". 거래대금은 " + C["turnover_now"] + "입니다.",
         "<strong>Korea.</strong> The KOSPI was " + pct(KS["change_pct"]) + " and the KOSDAQ "
         + pct(KQ["change_pct"]) + ", with " + n(ksb["advancing"], 0) + " advancers against "
         + n(ksb["declining"], 0) + " &mdash; <strong>index and breadth "
         + agree_en + "</strong> " + VF_MD + "."),
        ("<strong>수급.</strong> 외국인 " + eok(kf.get("foreign")) + ", 기관 " + eok(kf.get("institution"))
         + ", 개인 " + eok(kf.get("retail")) + " 입니다 " + VF_MD
         + (". 그 앞 거래일 외국인은 " + eok(C["fgn1"]) + " 였습니다." if C["fgn1"] is not None else "."),
         "<strong>Flows.</strong> Foreigners " + eok(kf.get("foreign")) + ", institutions "
         + eok(kf.get("institution")) + ", retail " + eok(kf.get("retail")) + " " + VF_MD + "."),
        ("<strong>간밤 해외.</strong> 다우 " + pct(I["dow"]["change_pct"]) + ", S&amp;P "
         + pct(I["sp500"]["change_pct"]) + ", 나스닥 " + pct(I["nasdaq"]["change_pct"]) + ", SOX "
         + pct(I["sox"]["change_pct"]) + " 입니다. 미 10년물은 " + n(ru["curve"]["ust10y"], 3) + "%("
         + bp(ru["change_bp"]["ust10y"]) + "), 브렌트 " + pct(I["brent"]["change_pct"]) + " 입니다 " + VF_MD + ".",
         "<strong>Overnight.</strong> Dow " + pct(I["dow"]["change_pct"]) + ", S&amp;P "
         + pct(I["sp500"]["change_pct"]) + ", NASDAQ " + pct(I["nasdaq"]["change_pct"]) + ", SOX "
         + pct(I["sox"]["change_pct"]) + "; the 10-year at " + n(ru["curve"]["ust10y"], 3) + "% and Brent "
         + pct(I["brent"]["change_pct"]) + " " + VF_MD + "."),
    ]

    C["fb_korea"] = (
        "코스피는 " + pct(KS["change_pct"]) + " 로 " + n(KS["close"]) + ", 코스닥은 " + pct(KQ["change_pct"])
        + " 입니다 " + VF_MD + ". 오른 종목이 " + n(ksb["advancing"], 0) + "개, 내린 종목이 "
        + n(ksb["declining"], 0) + "개로 <strong>열에 " + n(C["adv_per_ten"], 0) + "이 올랐습니다</strong>."
        + (" 가장 크게 오른 것은 " + esc(lead[0]) + " " + pct(lead[1]["change_pct"]) + " 이고, 가장 크게 빠진 것은 "
           + esc(lag[0]) + " " + pct(lag[1]["change_pct"]) + " 입니다." if lead and lag else ""),
        "The KOSPI was " + pct(KS["change_pct"]) + " at " + n(KS["close"]) + " and the KOSDAQ "
        + pct(KQ["change_pct"]) + " " + VF_MD + ", with " + n(ksb["advancing"], 0) + " advancers against "
        + n(ksb["declining"], 0) + ".")

    C["fb_flows"] = (
        "외국인 " + eok(kf.get("foreign")) + ", 기관 " + eok(kf.get("institution")) + ", 개인 "
        + eok(kf.get("retail")) + " 입니다 " + VF_MD + ". <strong>수급은 잔액이 아니라 변화로 읽으십시오</strong> "
        "&mdash; 팔던 손이 멎는 것만으로 지수가 움직입니다.",
        "Foreigners " + eok(kf.get("foreign")) + ", institutions " + eok(kf.get("institution")) + ", retail "
        + eok(kf.get("retail")) + " " + VF_MD + ". <strong>Read the change, not the level.</strong>")

    C["fb_global"] = (
        "다우 " + pct(I["dow"]["change_pct"]) + ", S&amp;P " + pct(I["sp500"]["change_pct"]) + ", 나스닥 "
        + pct(I["nasdaq"]["change_pct"]) + ", SOX " + pct(I["sox"]["change_pct"]) + " 입니다 " + VF_MD
        + ". 유럽은 STOXX 600 " + pct(I["stoxx600"]["change_pct"]) + ", 아시아는 니케이 "
        + pct(I["nikkei"]["change_pct"]) + " &middot; 항셍 " + pct(I["hangseng"]["change_pct"]) + " 입니다.",
        "Dow " + pct(I["dow"]["change_pct"]) + ", S&amp;P " + pct(I["sp500"]["change_pct"]) + ", NASDAQ "
        + pct(I["nasdaq"]["change_pct"]) + ", SOX " + pct(I["sox"]["change_pct"]) + " " + VF_MD + ".")

    C["fb_macro"] = (
        "미 국채는 2년 " + bp(ru["change_bp"].get("ust2y")) + ", 10년 " + bp(ru["change_bp"]["ust10y"])
        + ", 30년 " + bp(ru["change_bp"]["ust30y"]) + " 입니다 " + VF_OK + ". 원/달러는 "
        + n(C["usdkrw"]["close"], 2) + "원(" + pct(C["usdkrw"]["change_pct"]) + "), 브렌트는 "
        + pct(I["brent"]["change_pct"]) + " 입니다.",
        "The 2-year " + bp(ru["change_bp"].get("ust2y")) + ", 10-year " + bp(ru["change_bp"]["ust10y"])
        + ", 30-year " + bp(ru["change_bp"]["ust30y"]) + " " + VF_OK + ".")

    # 표 꼬리말도 자료에서
    C["kr_idx_foot_ko"] = ("<strong>「1주」 열은 최근 5거래일 기준</strong>이라 「직전 금요일 종가 대비」와 "
                           "다를 수 있습니다 &mdash; <strong>자가 다르면 자가 다르다고 읽으십시오</strong> " + VF_C + ".")
    C["kr_idx_foot_en"] = ("<strong>The 1W column is a trailing five sessions</strong>, which differs from a "
                           "week-to-date measure &mdash; <strong>two rulers, not two answers</strong> " + VF_C + ".")
    # 몇 개를 싣는지는 판마다 다르다 &mdash; 전체 판은 위아래 여덟, 핵심본은 두 표를
    # 나란히 세워 열씩. 꼬리말에 숫자를 박아 두면 **표와 어긋난다**(실제로 어긋났다).
    _k = 10 if CORE[0] else 8
    C["kr_stk_foot_ko"] = ("<strong>수집한 " + n(len(C["S"]), 0) + " 종목을 다 싣지 않고 위아래 "
                           + _KNUM[_k] + "씩만</strong> "
                           "보입니다 &mdash; 가운데 종목은 그날을 설명하지 못합니다. "
                           "「사유」는 <strong>확인된 것만</strong> 답니다. " + RANK_NOTE_KO)
    C["kr_stk_foot_en"] = ("<strong>Only the top and bottom " + str(_k) + "</strong> &mdash; the middle of the "
                           "list does not explain the day. A reason is shown "
                           "<strong>only where verified</strong>. " + RANK_NOTE_EN)
    C["us_stk_foot_ko"] = ("<strong>이 표는 미국 정규장 마감 값</strong>입니다 &mdash; 마감 뒤에 나온 실적이나 "
                           "시간외 움직임은 들어 있지 않습니다. <strong>「실적&middot;컨퍼런스콜」 절과 함께 "
                           "보십시오.</strong> " + RANK_NOTE_KO)
    C["us_stk_foot_en"] = ("<strong>These are regular-session closes</strong> &mdash; after-hours moves and "
                           "post-close results are not in them. <strong>Read alongside the results section.</strong> "
                           + RANK_NOTE_EN)
    # 선물 투자자별을 받은 날에는 「받지 못한다」고 적으면 본문과 어긋난다(11-03 재검증).
    _fut = ((C["D"].get("futures") or {}).get("investors") or {})
    _fut = _fut if isinstance(_fut.get("foreign"), (int, float)) else None
    if _fut:
        _fut_ko = ("<strong>선물 외국인 " + ("+" if _fut["foreign"] >= 0 else "&minus;")
                   + format(abs(int(round(_fut["foreign"]))), ",") + "억원</strong>(표에는 싣지 않음) &mdash; "
                   "프로그램 비차익과 함께 보십시오 ")
        _fut_en = ("<strong>Foreign futures " + ("+" if _fut["foreign"] >= 0 else "&minus;")
                   + format(abs(int(round(_fut["foreign"]))), ",") + "억 KRW</strong> (not in the table) &mdash; "
                   "read with non-arb programme trading ")
    C["flow_foot_ko"] = (FLOW_LEGEND_KO + " <strong>연기금·금융투자·투신은 기관 안에 든 몫</strong>이라 기관과 따로 더하지 않습니다. "
                         "개인+외국인+기관+기타법인을 더하면 0 에 가깝습니다. "
                         + (_fut_ko if _fut else
                            "<strong>선물 외국인은 받지 못하므로 프로그램 비차익을 대용</strong>으로 봅니다 ") + VF_1 + ".")
    C["flow_foot_en"] = (FLOW_LEGEND_EN + " <strong>Pensions, broker-dealers and asset managers are part of institutions</strong>, not additional to them. "
                         "Retail + foreign + institutions + other corporates sum to roughly zero. "
                         + (_fut_en if _fut else
                            "<strong>Foreign futures flow is unavailable; non-arb programme trading stands in</strong> ")
                         + VF_1 + ".")

    C["fb_talking"] = [
        {"q_ko": "어제 제 계좌는 왜 지수와 달랐나요?",
         "q_en": "Why did my account not track the index?",
         "a_ko": "<strong>무엇을 담고 계셨느냐로 갈렸습니다.</strong> 코스피가 " + pct(KS["change_pct"])
                 + " 인 날 오른 종목이 " + n(ksb["advancing"], 0) + "개, 내린 종목이 " + n(ksb["declining"], 0)
                 + "개였습니다 " + VF_MD + ". <strong>시가총액 큰 종목 몇 개가 지수를 만들기 때문에</strong> "
                   "지수와 계좌는 자주 어긋납니다. <strong>확정된 투자 판단이 아닙니다.</strong>",
         "a_en": "<strong>It came down to what you held.</strong> On a day the KOSPI was " + pct(KS["change_pct"])
                 + ", " + n(ksb["advancing"], 0) + " stocks rose and " + n(ksb["declining"], 0) + " fell "
                 + VF_MD + ". <strong>A handful of heavyweights make the index.</strong>"},
        {"q_ko": "지금 들어가기에 비싼 자리인가요?",
         "q_en": "Is this an expensive level to enter?",
         "a_ko": "<strong>52주 구간에서 코스피는 " + n(C["pos52_ks"], 1) + "%, 코스닥은 " + n(C["pos52_kq"], 1)
                 + "% 자리</strong>에 있습니다 " + VF_C + ". <strong>두 시장이 다른 자리에 있으므로 같은 말씀을 "
                   "드리면 어긋납니다.</strong> 매물대 표에서 <strong>현재가 위에 쌓인 비중</strong>도 함께 "
                   "보십시오 &mdash; 위가 두꺼우면 올라갈 때 저항을 만납니다. <strong>확정된 투자 판단이 "
                   "아닙니다.</strong>",
         "a_en": "<strong>The KOSPI sits at " + n(C["pos52_ks"], 1) + "% of its 52-week range and the KOSDAQ at "
                 + n(C["pos52_kq"], 1) + "%</strong> " + VF_C + ". <strong>The two are in different places</strong>, "
                   "so one answer will not fit both."},
    ]


# 판 이름은 한 곳에서만 정한다. 세 군데에 흩어 두면 하나만 고치고 지나간다.
KIND_NAME = {
    "morning": ("모닝 마켓 브리핑", "Morning Market Briefing"),
    "close":   ("장마감 시황 브리핑", "Market Close Briefing"),
    "global":  ("해외 증시 브리핑", "Global Market Briefing"),
}


def _hero(C):
    """머리말 — 날짜와 작성 시각은 **시계에서** 만든다."""
    now, today, I = C["now"], C["today"], C["I"]
    N, KS = C["N"], C["KS"]
    kindko, kinden = KIND_NAME[C["kind"]]
    a, b = N.get("hero", C["fallback_today"][0][0], C["fallback_today"][0][1])
    tone_ko, tone_en = N.get("tone",
                             "지수보다 <strong>무엇이 움직였는지</strong>를 보십시오",
                             "Look at <strong>what moved</strong>, not the index")

    # 첫 줄은 **그날의 한마디**다. 「모닝 마켓 브리핑」은 판 이름일 뿐이라
    # 첫 쪽에서 가장 큰 글자가 매일 같은 말을 하고 있었다 — 받아 보는 쪽에
    # 아무것도 알려 주지 않는 자리다. 판 이름은 위 kicker 에 이미 있으므로,
    # 큰 글자는 그날 시장이 한 일을 말하게 한다(narrative 의 headline).
    # 없으면 예전처럼 판 이름으로 떨어진다 — **지어내지 않는다.**
    if N.has("headline"):
        hl_ko, hl_en = N.get("headline", kindko, kinden)
    else:
        hl_ko, hl_en = kindko, kinden
    C["hero"] = (
        '<div class="hero">\n'
        '  <p class="hero-kicker">' + L("%d년 %s" % (today.year, DK(today, True)),
                                        "%s %d" % (DE(today, True), today.year))
        + ' &middot; ' + L("미래에셋증권 마포WM &middot; " + kindko,
                           "Mirae Asset Securities, Mapo WM &middot; " + kinden) + '</p>\n'
        '  <h1 class="hero-title">' + L(hl_ko, hl_en) + '</h1>\n'
        '  <p class="hero-lede">' + L(a, b) + '</p>\n'
        '  <p class="hero-meta"><span class="tone mixed">' + L(tone_ko, tone_en) + '</span> &nbsp; '
        + L(("기준: 국내는 오늘 " + DK(today) + " 마감 &middot; 해외는 " + DK(C["prev_us"], True)
             + " 마감(아직 열지 않았습니다) &middot; 환율은 오늘 마감"
             if C["kind"] == "close" else
             # 보통 아침에는 국내 마지막 마감과 미국 마지막 마감이 같은 날이다
             # (월요일 국내 마감과 월요일 미국 마감은 둘 다 «월요일»이다). 그런데
             # **연휴 뒤에는 어긋난다** — 2026-09-28 모닝 판이 국내 마지막 거래일
             # 9/23 을 두고 «국내·해외 모두 9월 25일 마감»이라고 찍었다. 추석에
             # 국내만 9/24~25 를 쉬었기 때문이다. 두 날짜가 다르면 갈라 적는다.
             ("기준: 국내&middot;해외 모두 " + DK(C["prev_us"], True) + " 마감"
              if C["prev_kr"] == C["prev_us"] else
              "기준: 국내는 " + DK(C["prev_kr"], True) + " 마감(그 뒤 휴장) &middot; "
              "해외는 " + DK(C["prev_us"], True) + " 마감")
             + " &middot; 환율은 오늘 아침 " + DK(today))
            + " &middot; 시세 파일 " + C["D"]["generated_at_kst"][5:16] + " 수집 &middot; 작성 "
            + now.strftime("%Y-%m-%d") + "(" + "월화수목금토일"[now.weekday()] + ") "
            + now.strftime("%H:%M") + " KST"
            + (" &middot; <strong>오늘 09:00 국내 증시 개장</strong>" if C["kind"] == "morning" else "")
            + (" &middot; <strong>오늘 15:30 국내 증시 마감</strong>" if C["kind"] == "close" else ""),
            ("Basis: Korea closed today; overseas closes of " + DE(C["prev_us"], True)
             + " (not yet open); FX at today&rsquo;s close"
             if C["kind"] == "close" else
             ("Basis: closes of " + DE(C["prev_us"], True)
              if C["prev_kr"] == C["prev_us"] else
              "Basis: Korea's close of " + DE(C["prev_kr"], True) + " (shut since); "
              "overseas closes of " + DE(C["prev_us"], True))
             + "; FX as of this morning")
            + "; data collected "
            + C["D"]["generated_at_kst"][5:16] + "; compiled " + now.strftime("%H:%M") + " KST")
        + '</p>\n</div>\n' + AI_NOTICE)


def _holidays(C):
    """휴장일 표 — **자료 파일에서 읽는다**(`data/market/holidays.json`).

    빌더에 문자열로 박아 두면 날마다 복사되면서 틀린 채로 굴러다닌다. 실제로
    그랬다 — 중국 국경절이 10/1~10/8 로, 일본 9월 연휴가 이틀로 적혀 있었고
    국내 10/5 대체공휴일은 아예 없었다.

    **시장별이 아니라 날짜순으로 세운다** — 응대에서 필요한 것은 「어느 시장이
    언제 쉬나」가 아니라 「그날 어디가 닫혀 있나」이기 때문이다.
    """
    import json as _json
    import os as _os
    path = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))),
                         "data", "market", "holidays.json")
    if not _os.path.exists(path):
        return "", None
    try:
        HJ = _json.load(open(path, encoding="utf-8"))
    except Exception:                                             # noqa: BLE001
        return "", None

    today = C["today"]
    horizon = today + datetime.timedelta(days=126)                # 넉 달
    rows = []
    for m in HJ.get("markets", []):
        for day in m.get("days", []):
            try:
                dt = d(day["date"])
            except Exception:                                     # noqa: BLE001
                continue
            if dt < today or dt > horizon:
                continue
            rows.append((dt, m, day))
    if not rows:
        return "", None
    rows.sort(key=lambda x: (x[0], x[1]["key"]))

    KIND = {"full": ("종일 휴장", "Closed"),
            "early": ("조기마감", "Early close"),
            "weekend": ("주말과 겹침", "Falls on a weekend")}
    out = []
    for dt, m, day in rows:
        kk, ke = KIND.get(day.get("kind"), ("휴장", "Closed"))
        if day.get("close_local"):
            kk += " (" + day["close_local"] + ")"
            ke += " (" + day["close_local"] + ")"
        extra_k = (" &mdash; " + day["note_ko"]) if day.get("note_ko") else ""
        extra_e = (" &mdash; " + day["note_en"]) if day.get("note_en") else ""
        is_kr = m["key"] == "kr"
        out.append('      <tr' + (' class="hl"' if is_kr else '') + '>'
                   '<th class="wrap">' + DS(dt) + " (" + "월화수목금토일"[dt.weekday()] + ")" + '</th>'
                   '<td class="wrap">' + L(m["name_ko"], m["name_en"]) + '</td>'
                   '<td class="wrap">' + L(day["ko"] + extra_k, day["en"] + extra_e) + '</td>'
                   '<td class="n">' + L(kk, ke) + '</td>'
                   '<td class="n opt">' + VF_1 + '</td></tr>')

    # 국내가 쉬는 사이 해외가 몇 번 마감하는지 — 재개장 아침이 며칠치를 받는지
    kr_off = sorted({x[0] for x in rows if x[1]["key"] == "kr" and x[2].get("kind") == "full"})
    nxt = kr_off[0] if kr_off else None
    note = None
    if nxt:
        # 국내 휴장일 그날 미국 장이 열리면 재개장 아침이 이틀치를 받는다
        us_off = {x[0] for x in rows if x[1]["key"] == "us" and x[2].get("kind") == "full"}
        opens = 0 if (nxt in us_off or nxt.weekday() >= 5) else 1
        note = (nxt, opens)

    head = [TH("날짜", "Date", "wrap"), TH("시장", "Market", "wrap"),
            TH("무슨 날", "What", "wrap"), TH("구분", "Type", "n"),
            TH("검증", "Verified", "n opt")]
    foot_ko = ("<strong>국내 줄을 표시해 두었습니다</strong> &mdash; 국내가 쉬는 날 해외가 열리면 "
               "<strong>재개장 아침에 이틀치를 한꺼번에 받습니다.</strong> ")
    foot_en = ("<strong>Korean rows are highlighted</strong> &mdash; when Korea is shut and others trade, "
               "<strong>the reopening morning takes in two sessions at once.</strong> ")
    if note and note[1]:
        foot_ko += ("다음 국내 휴장일은 <strong>" + DS(note[0]) + "(" + "월화수목금토일"[note[0].weekday()]
                    + ")</strong> 이고, 그날 뉴욕은 <strong>열립니다</strong>. ")
        foot_en += ("The next Korean closure is <strong>" + DE(note[0]) + "</strong>, and New York <strong>trades "
                    "that day</strong>. ")
    foot_ko += ("<strong>거래소가 일정을 바꿉니다 &mdash; 주문 직전 다시 확인하십시오.</strong> "
                "확인 시점은 " + (HJ.get("verified_at") or "&mdash;") + " 입니다 " + VF_1 + ".")
    foot_en += ("<strong>Exchanges move these dates &mdash; reconfirm before acting.</strong> Verified "
                + (HJ.get("verified_at") or "&mdash;") + " " + VF_1 + ".")
    return tbl("휴장일 &mdash; 앞으로 넉 달 (" + DK(today) + " 이후)",
               "Market holidays &mdash; the next four months", head, out, cls="data compact",
               foot_ko=foot_ko, foot_en=foot_en), note
