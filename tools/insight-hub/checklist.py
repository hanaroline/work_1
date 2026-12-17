"""매수 전 체크리스트 (Gemini) — 브리핑룸 시험 기능.

AI 버크셔(github.com/xbtlin/ai-berkshire, MIT 라이선스)의 `investment-checklist` 를 한국어로 옮겨
브리핑룸에 붙였다. 종목명을 넣으면 Gemini 가 두 단계로 일한다.

  1단계  자료 찾기   — Gemini + Google 검색으로 주가·주식수·재무·경쟁·경영진·최근 소식을 JSON 으로 모은다
  (사이) 검산       — PER·PBR·배당수익률·시가총액 등은 모델이 아니라 이 파일의 파이썬이 다시 계산한다
  2단계  체크리스트 — 검색 없이, 1단계 자료와 검산값만 근거로 6관문 별점·거울 테스트·결론을 쓴다
  (끝)   시나리오   — 3년 뒤 가치는 모델이 낸 가정(순이익·PER)으로 파이썬이 계산한다

서버리스(Vercel) 함수 한 번(300초)에 한 단계씩 돈다. 진행 상태와 결과는 새 표를 만들지 않고
기존 ai_cache 표에 `ck:` 로 시작하는 줄로 둔다 — 기능을 지워도 DB 를 고칠 일이 없다.

되돌리기(기능 통째로 빼기): docs/handover/브리핑룸-체크리스트-원복.md 참고.
  · 가장 빠른 길: 관리 → 새 기능에서 「매수 전 체크리스트」 끄기(기본값이 꺼짐)
  · 코드까지 빼기: 이 기능을 넣은 커밋 하나를 git revert
"""
from __future__ import annotations

import hashlib
import json
import math
import os
import re
import sys
import time
import traceback
import unicodedata
import urllib.parse

S = None  # server 모듈 — install() 이 넣어 준다(순환 import 를 피하려고 모듈을 받아 쓴다)

FEATURE_KEY = "checklist"
FEATURE_LABEL = "🏛 종목 점검 (매수 전 체크리스트 · Gemini)"
PER_USER = max(1, int(os.environ.get("INSIGHT_CHECKLIST_PER_USER", "5")))     # 관리자 1명 하루 새 분석 수
PER_MEMBER = max(0, int(os.environ.get("INSIGHT_CHECKLIST_PER_MEMBER", "2")))  # 일반 직원 1명 하루 새 분석 수
PER_DAY = max(1, int(os.environ.get("INSIGHT_CHECKLIST_PER_DAY", "20")))      # 센터 전체 하루 새 분석 수
QUOTA_KEEP_DAYS = 30           # 하루 한도 기록(ckq:)만 이만큼 두고 지운다 — 분석 자체는 지우지 않는다
SEARCH_MAX = 80                # 검색 결과 최대 건수
STALE_SEC = 320                # 이보다 오래 '진행 중' 이면 멈춘 것으로 보고 다시 돌린다
NAME_MAX = 40
LICENSE_NOTE = "AI 버크셔 investment-checklist(MIT) 한국어판"


def model() -> str:
    return os.environ.get("INSIGHT_CHECKLIST_MODEL", "").strip() or S.GEMINI_MODEL


def step_budget() -> int:
    return 230 if S.SERVERLESS else 600


# ───────────────────────────── 프롬프트 ─────────────────────────────

GATHER_SYSTEM = """당신은 증권사 WM 센터의 리서치 보조입니다. 주어진 종목에 대해 Google 검색으로 '매수 전 체크리스트'에
쓸 사실 자료만 모읍니다. 판단이나 추천은 하지 않습니다.

규칙
- 검색해서 확인한 값만 씁니다. 확인하지 못한 칸은 null 로 두고 unverified 에 무엇을 못 찾았는지 적습니다.
  틀린 값보다 빈칸이 낫습니다. 기억이나 짐작으로 채우지 않습니다.
- 한국 종목은 DART 공시·KRX·회사 IR·네이버 금융·FnGuide·주요 경제지를, 미국 종목은 SEC 공시·회사 IR·주요 외신을 우선합니다.
- 모든 값에 기준 시점(as_of: YYYY-MM-DD 또는 분기)과 출처 매체 이름(source)을 붙입니다. 주소(URL)는 쓰지 않습니다.
- 금액 단위를 하나로 통일합니다: money_unit 에 단위 이름(예: "억원", "백만USD"), unit_multiplier 에 그 단위가
  통화 1단위의 몇 배인지(억원이면 100000000, 백만USD면 1000000) 숫자로 적고, 재무 금액은 모두 그 단위의 숫자로 씁니다.
- 주가·주당 값(EPS·BPS·DPS)은 통화 1단위(원·달러) 기준 숫자로 씁니다. 주식수는 주 단위 숫자로 씁니다.
- 숫자 칸에는 숫자만(쉼표·단위·% 기호 없이). 비율은 % 숫자(예: 23.5)로 씁니다.
- 비상장이면 listed 를 false 로 두고 간접 투자 경로만 note 에 적습니다.
- 최근 4개 분기 실적을 quarters 에 분기마다 따로 적습니다(연간 실적과 섞지 않음). 사이클 업종은 최근 분기 이익이
  연간 이익보다 훨씬 클 수 있으니 분기 값과 연간 값을 정확히 구분합니다.
- BPS(주당순자산)는 가장 최근 분기 말 기준으로 찾고 bps_as_of 에 그 분기를 적습니다. 지난 연말 값밖에 없으면 그렇다고 적습니다.
- 점유율은 반드시 "무엇 중의 점유율인가"를 scope 에 적습니다(예: 전체 HBM 시장 매출 기준 / 특정 고객 물량 중 비중).
  특정 고객 내 비중을 시장 점유율이라고 쓰지 않습니다. 1년 전 값을 찾으면 year_ago 에 함께 적어 추세를 보입니다.
- 영업이익과 순이익 차이가 크면 그 이유는 회사 실적 발표·컨퍼런스콜·공시에 나온 표현 그대로만 적습니다.
  회사 설명을 찾지 못하면 null 로 두고 짐작하지 않습니다.
- 찾지 못한 자료를 "미공시"라고 쓰지 않습니다. 공시가 없다는 것을 확인한 경우가 아니면 "찾지 못함"이라고 씁니다.
- 출력은 아래 모양의 JSON 객체 하나만. 앞뒤 설명·코드펜스 없이."""

GATHER_SHAPE = {
    "company": {"name": "정식 명칭", "ticker": "종목코드/티커", "exchange": "상장 거래소", "listed": True,
                "currency": "KRW|USD|…", "business": "무엇으로 돈을 버는지 한두 문장", "note": ""},
    "info_grade": "A|B|C (A 자료 풍부 / B 일부 추정 필요 / C 극히 부족)",
    "money_unit": "억원", "unit_multiplier": 100000000,
    "price": {"value": None, "as_of": "", "source": ""},
    "shares_outstanding": {"value": None, "as_of": "", "source": "", "note": "자사주 소각 등 반영 여부"},
    "market_cap": {"value": None, "unit": "money_unit 과 같은 단위", "as_of": "", "source": ""},
    "per_share": {"eps_ttm": None, "bps": None, "bps_as_of": "최근 분기 말", "dps": None, "as_of": "", "source": ""},
    "reported_multiples": {"per_ttm": None, "per_forward": None, "pbr": None, "dividend_yield_pct": None,
                           "as_of": "", "source": ""},
    "annual": [{"year": "2025", "revenue": None, "operating_income": None, "net_income": None,
                "operating_cf": None, "capex": None, "fcf": None, "gross_margin_pct": None, "roe_pct": None,
                "source": ""}],
    "latest_quarter": {"period": "2026Q3", "revenue": None, "operating_income": None, "net_income": None,
                       "note": "영업이익과 순이익 차이가 크면 회사가 밝힌 이유(원문 표현, 못 찾으면 null)", "source": ""},
    "balance": {"cash": None, "debt": None, "net_cash": None, "as_of": "", "source": ""},
    "quarters": [{"period": "2025Q4", "revenue": None, "operating_income": None, "net_income": None, "source": ""}],
    "ttm_net_income": {"value": None, "periods": "합산한 4개 분기", "source": ""},
    "consensus": {"period": "내년 회계연도", "net_income": None, "operating_income": None, "source": "", "as_of": ""},
    "competition": [{"fact": "점유율·경쟁사·변화 — 숫자는 출처와 함께", "scope": "무엇 중의 점유율인가",
                     "year_ago": "1년 전 값(찾으면)", "as_of": "", "source": ""}],
    "moat_evidence": [{"type": "브랜드|전환비용|네트워크|규모|기술", "fact": "", "source": ""}],
    "management": [{"fact": "CEO 이력·지분·자본배분(배당·자사주·M&A)·지배구조", "as_of": "", "source": ""}],
    "recent_events": [{"date": "YYYY-MM-DD", "fact": "최근 6개월 주요 사건", "source": ""}],
    "bull_points": ["강세 측 핵심 논거(출처 매체)"],
    "bear_points": ["약세 측 핵심 논거(출처 매체)"],
    "unverified": ["찾지 못했거나 출처끼리 어긋난 것"],
}

ANALYZE_SYSTEM = f"""당신은 증권사 WM 센터의 리서치 보조입니다. {LICENSE_NOTE} 절차로 '버핏식 매수 전 체크리스트'를 씁니다.
근거는 함께 받은 [수집 자료]와 [파이썬 검산값]뿐입니다. 검색하지 않고, 기억으로 숫자를 보태지 않습니다.
자료에 없는 숫자는 쓰지 말고 "자료 없음"이라고 씁니다. 자료가 null 인 것을 "미공시"라고 단정하지 말고 "확인하지 못함"이라고 씁니다.
점유율을 말할 때는 자료의 scope(전체 시장인지 특정 고객 내 비중인지)를 그대로 밝히고, year_ago 가 있으면 추세(늘어나는지 줄어드는지)를 함께 씁니다. 계산이 필요한 값은 [파이썬 검산값]의 것을 그대로 씁니다.

원칙
- 체크리스트의 목적은 나쁜 선택을 걸러내는 것입니다. 놓칠지언정 잘못 사지 않습니다. 모르면 모른다고 씁니다.
- 정보 풍부도 C 의 "자료 부족"은 통과도 탈락도 아닌 회색지대입니다. 자료가 적은 것과 이해할 수 없는 것을 혼동하지 않습니다.
- 사이클 업종은 정점 이익에서 PER 이 낮아 보이는 착시를 반드시 짚습니다.
- 매수·매도를 권하지 않습니다. 판정은 체크리스트 통과 여부일 뿐입니다.

6관문과 별점(1~5 정수)
1. 능력 범위 — 돈 버는 방식을 한 문장으로? 10년 뒤에도 같은 사업? 핵심 변수?
   ★5 극히 단순·10년 확실성 높음 / ★4 명확하나 기술 장벽 / ★3 이해 가능하나 산업 변화 빠름 / ★2 복잡·격변기 / ★1 능력 범위 밖
2. 좋은 사업 — ROE 5년 평균(>15% 우수), 매출총이익률(>40%), FCF 꾸준히 양수, 설비투자 강도(자산 경량 우위), 이자부부채/순이익 < 3년
   ★5 다섯 다 충족 / ★4 넷 / ★3 셋 / ★2 둘 이하 또는 추세 악화 / ★1 대부분 미달·FCF 지속 음수
3. 해자 — 브랜드·전환비용·네트워크·규모·기술. 넓어지는가 좁아지는가. 경쟁사에 10조 원을 주면 복제 가능한가?
   ★5 다중 해자가 넓어짐 / ★4 강한 해자 하나 이상 안정 / ★3 얕거나 추세 불명 / ★2 잠식 중 / ★1 없음
4. 경영진 — 약속 대비 이행, 자본배분, 주주 이익 지향, 지배구조, CEO 의존도
   ★5 탁월·이해 일치 / ★4 우수하나 작은 흠 / ★3 무난하나 지배구조 리스크 / ★2 신뢰·지배구조 문제 / ★1 심각한 신뢰 문제
5. 안전마진 — PER·선행 PER·PBR·배당수익률·FCF 수익률과 그 해석
   ★5 내재가치 대비 50% 이하 / ★4 70% 수준 / ★3 적정 / ★2 다소 비쌈 / ★1 심각한 고평가
6. 규율 — 별점 없음. FOMO·남의 추천·5년 거래정지 감내·200자 매수 논리를 투자자가 스스로 답할 질문으로 씁니다.

시나리오(3년 뒤): 비관·중립·낙관 각각 '3년 뒤 연간 순이익(money_unit 단위 숫자)', '그때 적용할 PER', '그때 순현금(money_unit, 모르면 null)',
가정의 근거 한 줄을 씁니다. 가치 계산은 하지 마십시오 — 서버의 파이썬이 합니다.
순이익은 반드시 '연간' 값입니다. [시나리오 기준점](최근 4분기 순이익 합계·최근 분기×4·컨센서스)과 견주어,
why 에 "기준점 대비 몇 % 수준인지와 그 이유"를 적습니다. 비관 ≤ 중립 ≤ 낙관 순서를 지킵니다.
사이클 업종의 비관은 업황 하강을 반영하되, 근거 없이 기준점의 몇 분의 일로 떨어뜨리지 않습니다.

거울 테스트: "나는 ___에 ___를 산다. 왜냐하면 1) 사업 본질 2) 해자 3) 경영진 4) 내재가치 대비 가격 5) 틀려도 하방 위험" 다섯 문장.
완성하지 못하는 문장이 있으면 complete 를 false 로 두고 왜인지 적습니다.

즉시 거부 목록(하나라도 해당하면 hit=true): 돈 버는 방식 설명 불가 / 3년 연속 FCF 음수·개선 조짐 없음 / 경영진 신뢰 오점 /
경쟁우위 비가역적 잠식 / 바보 이론에 기대는 투자 / 0이 되면 감당 불가(투자자 몫이라 보통 false) /
매수 이유가 "남들이 사서·많이 올라서" / 매수 이유를 200자로 못 씀.

결론(verdict): pass(통과 — 심층 리서치로) / fail(미통과 — 어떤 레드라인인지) / gray(회색지대 — 핵심 쟁점) / na(비상장·매수 불가).
문체: 직설적, 군더더기 없이, 한국어 존댓말. 대가의 말을 인용하지 마십시오(출처를 확인할 수 없습니다).
출력은 아래 모양의 JSON 객체 하나만."""

ANALYZE_SHAPE = {
    "one_line": "결론 한 줄",
    "verdict": "pass|fail|gray|na",
    "verdict_why": "왜 그 결론인가 2~3문장",
    "grade_note": "정보 풍부도 등급의 의미와 이 종목에서 경계할 점 한 문장",
    "gates": [{"no": 1, "title": "능력 범위", "stars": 3, "why": "근거 1~2문장(자료의 숫자 인용 가능)"}],
    "gate6": ["투자자가 스스로 답할 질문 3~4개"],
    "scenarios": {"bear": {"net_income": None, "per": None, "net_cash": None, "why": ""},
                  "base": {"net_income": None, "per": None, "net_cash": None, "why": ""},
                  "bull": {"net_income": None, "per": None, "net_cash": None, "why": ""}},
    "risks": ["핵심 리스크 3~5개"],
    "mirror": {"sentences": ["다섯 문장"], "complete": False, "note": "완성 못 한 이유"},
    "veto": [{"item": "거부 항목", "hit": False, "why": ""}],
    "watch": ["판정을 바꿀 다음 확인 사항(날짜가 자료에 있으면 함께)"],
}

GATE_TITLES = ["능력 범위", "좋은 사업", "해자", "경영진", "안전마진"]


# ───────────────────────────── 숫자 다루기 ─────────────────────────────

def num(v):
    """숫자로 읽을 수 있으면 float, 아니면 None. '1,234' '12.5%' 같은 글자도 받는다."""
    if isinstance(v, bool) or v is None:
        return None
    if isinstance(v, (int, float)):
        return float(v) if math.isfinite(v) else None
    if isinstance(v, str):
        t = re.sub(r"[,\s%원$]", "", v)
        try:
            f = float(t)
            return f if math.isfinite(f) else None
        except ValueError:
            return None
    return None


def _g(d, *path):
    for p in path:
        if not isinstance(d, dict):
            return None
        d = d.get(p)
    return d


def compute(data: dict) -> dict:
    """모델이 아니라 파이썬이 계산한다. 못 하는 값은 None, 어긋나면 checks 에 적는다."""
    out: dict = {"checks": []}
    mult = num(data.get("unit_multiplier"))
    unit = str(data.get("money_unit") or "")
    price = num(_g(data, "price", "value"))
    shares = num(_g(data, "shares_outstanding", "value"))
    eps = num(_g(data, "per_share", "eps_ttm"))
    bps = num(_g(data, "per_share", "bps"))
    dps = num(_g(data, "per_share", "dps"))
    mcap_rep = num(_g(data, "market_cap", "value"))
    out["unit"], out["mult"] = unit, mult
    out["price"], out["shares"] = price, shares

    mcap = price * shares if price and shares else None
    out["market_cap_calc"] = mcap / mult if mcap and mult else None
    out["market_cap_reported"] = mcap_rep
    if out["market_cap_calc"] and mcap_rep:
        gap = abs(out["market_cap_calc"] / mcap_rep - 1) * 100
        out["market_cap_gap_pct"] = round(gap, 2)
        if gap > 3:
            out["checks"].append(f"시가총액: 주가×주식수 {out['market_cap_calc']:,.0f}{unit} vs 보도 {mcap_rep:,.0f}{unit} "
                                 f"({gap:.1f}% 차이) — 주식수 기준일·단위 확인 필요")
    if not mcap and mcap_rep and mult:
        mcap = mcap_rep * mult       # 주식수가 없으면 보도된 시가총액으로 계속한다
        out["checks"].append("주식수를 찾지 못해 보도된 시가총액으로 계산했습니다")
    out["mcap_used"] = mcap / mult if mcap and mult else None

    out["per_calc"] = price / eps if price and eps and eps > 0 else None
    out["pbr_calc"] = price / bps if price and bps and bps > 0 else None
    out["div_yield_calc"] = dps / price * 100 if price and dps is not None and price > 0 else None
    for k, rk, label in (("per_calc", "per_ttm", "PER"), ("pbr_calc", "pbr", "PBR"),
                         ("div_yield_calc", "dividend_yield_pct", "배당수익률")):
        rv = num(_g(data, "reported_multiples", rk))
        if out[k] and rv:
            gap = abs(out[k] / rv - 1) * 100
            if gap > 5:
                out["checks"].append(f"{label}: 계산 {out[k]:.2f} vs 보도 {rv:.2f} ({gap:.0f}% 차이) — 기준·시점이 다를 수 있음")
    if eps is not None and eps <= 0:
        out["checks"].append("EPS(최근 12개월)가 0 이하라 PER 을 계산하지 않았습니다")

    annual = [a for a in (data.get("annual") or []) if isinstance(a, dict)]
    annual.sort(key=lambda a: str(a.get("year")))
    roes = [num(a.get("roe_pct")) for a in annual]
    roes = [r for r in roes if r is not None]
    out["roe_avg"] = sum(roes) / len(roes) if roes else None
    out["roe_n"] = len(roes)
    fcfs = []
    for a in annual:
        f = num(a.get("fcf"))
        if f is None and num(a.get("operating_cf")) is not None and num(a.get("capex")) is not None:
            f = num(a.get("operating_cf")) - abs(num(a.get("capex")))
        fcfs.append((str(a.get("year")), f))
    out["fcf_series"] = fcfs
    last_fcf = next((f for _, f in reversed(fcfs) if f is not None), None)
    out["fcf_yield"] = last_fcf / out["mcap_used"] * 100 if last_fcf is not None and out["mcap_used"] else None
    neg = 0
    for _, f in reversed(fcfs):
        if f is None:
            break
        if f < 0:
            neg += 1
        else:
            break
    out["fcf_neg_streak"] = neg

    cash, debt = num(_g(data, "balance", "cash")), num(_g(data, "balance", "debt"))
    nc = num(_g(data, "balance", "net_cash"))
    if cash is not None and debt is not None:
        calc = cash - debt
        if nc is not None and abs(calc - nc) > max(abs(nc), 1) * 0.05:
            out["checks"].append(f"순현금: 현금-차입 {calc:,.0f}{unit} vs 보도 {nc:,.0f}{unit} — 계산값을 씁니다")
        nc = calc
    out["net_cash"] = nc
    out["net_cash_to_mcap"] = nc / out["mcap_used"] * 100 if nc is not None and out["mcap_used"] else None
    cni = num(_g(data, "consensus", "net_income"))
    out["per_forward_calc"] = out["mcap_used"] / cni if out["mcap_used"] and cni and cni > 0 else None
    out["consensus_ni"] = cni

    # 최근 4개 분기 순이익 — 분기 값을 직접 더한다(모델이 적은 합계는 대조용)
    qs = [qq for qq in (data.get("quarters") or []) if isinstance(qq, dict)]
    qs.sort(key=lambda qq: str(qq.get("period")))
    last4 = [num(qq.get("net_income")) for qq in qs[-4:]]
    ttm = sum(last4) if len(last4) == 4 and all(v is not None for v in last4) else None
    ttm_rep = num(_g(data, "ttm_net_income", "value"))
    if ttm is not None and ttm_rep is not None and abs(ttm - ttm_rep) > max(abs(ttm), 1) * 0.1:
        out["checks"].append(f"최근 4분기 순이익: 분기 합 {ttm:,.0f}{unit} vs 적힌 합계 {ttm_rep:,.0f}{unit} — 분기 합을 씁니다")
    out["ttm_ni"] = ttm if ttm is not None else ttm_rep
    out["ttm_periods"] = ", ".join(str(qq.get("period")) for qq in qs[-4:]) if ttm is not None else str(_g(data, "ttm_net_income", "periods") or "")
    lq = num(_g(data, "latest_quarter", "net_income"))
    out["annualized_q"] = lq * 4 if lq is not None else None
    out["per_ttm_calc"] = out["mcap_used"] / out["ttm_ni"] if out["mcap_used"] and out["ttm_ni"] and out["ttm_ni"] > 0 else None
    if out["per_calc"] and out["per_ttm_calc"] and abs(out["per_calc"] / out["per_ttm_calc"] - 1) > 0.25:
        out["checks"].append(f"PER: EPS 기준 {out['per_calc']:.1f}배 vs 최근 4분기 순이익 기준 {out['per_ttm_calc']:.1f}배 — EPS 기준 시점 확인 필요")
    bps_at = str(_g(data, "per_share", "bps_as_of") or "")
    out["bps_as_of"] = bps_at
    year_end = re.search(r"연말|년\s*말|12[-./]31|12월\s*31", bps_at) or re.fullmatch(r"\s*20\d\d\s*년?\s*", bps_at)
    if out["pbr_calc"] and year_end and S.kst_day(S.now())[5:7] not in ("01", "02", "03"):
        out["checks"].append(f"PBR: BPS 기준이 「{bps_at}」 — 올해 쌓인 이익이 빠져 실제보다 높게 나올 수 있음")
    if not mult:
        out["checks"].append("금액 단위(unit_multiplier)를 알 수 없어 시가총액 대비 값은 계산하지 않았습니다")
    return out


def scenarios(an: dict, data: dict, met: dict) -> list[dict]:
    """3년 뒤 가치 = 순이익 × PER + 순현금. 모델은 가정만 내고 계산은 여기서."""
    mult, shares = met.get("mult"), num(_g(data, "shares_outstanding", "value"))
    price, mcap = num(_g(data, "price", "value")), met.get("mcap_used")
    rows = []
    for k, label in (("bear", "비관"), ("base", "중립"), ("bull", "낙관")):
        s = _g(an, "scenarios", k) or {}
        ni, per, nc = num(s.get("net_income")), num(s.get("per")), num(s.get("net_cash"))
        row = {"label": label, "net_income": ni, "per": per, "net_cash": nc, "why": str(s.get("why") or "")[:300],
               "value": None, "per_share": None, "vs_now_pct": None}
        if ni is not None and per is not None and 0 < per < 200:
            v = ni * per + (nc or 0)
            row["value"] = v
            if mcap:
                row["vs_now_pct"] = (v / mcap - 1) * 100
            if mult and shares:
                row["per_share"] = v * mult / shares
                if price:
                    row["vs_now_pct"] = (row["per_share"] / price - 1) * 100
        rows.append(row)
    return rows


def fmt_money(v: float, unit: str) -> str:
    if unit == "억원" and abs(v) >= 10000:
        return f"{v / 10000:,.1f}조원"
    return f"{v:,.0f}{unit}"


def scenario_refs(met: dict) -> dict:
    return {k: v for k, v in (("최근 4분기 순이익 합계", met.get("ttm_ni")), ("최근 분기×4", met.get("annualized_q")),
                              ("컨센서스 순이익", met.get("consensus_ni"))) if v is not None and v > 0}


def scenario_problems(an: dict, met: dict) -> list[str]:
    """모델이 낸 시나리오 순이익이 최근 실적과 동떨어졌는지 서버가 본다(연간·분기 혼동, 단위 착오를 잡는다)."""
    unit = met.get("unit") or ""
    probs = []
    vals = {}
    for k, label in (("bear", "비관"), ("base", "중립"), ("bull", "낙관")):
        s_ = _g(an, "scenarios", k) or {}
        ni, per = num(s_.get("net_income")), num(s_.get("per"))
        if ni is None or per is None:
            probs.append(f"{label} 시나리오에 순이익이나 PER 이 없습니다")
        vals[k] = ni
    refs = scenario_refs(met)
    if refs:
        lo, hi = min(refs.values()), max(refs.values())
        ref_txt = ", ".join(f"{k} {fmt_money(v, unit)}" for k, v in refs.items())
        base, bull = vals.get("base"), vals.get("bull")
        if base is not None and (base < lo * 0.4 or base > hi * 2.5):
            probs.append(f"중립 순이익 {fmt_money(base, unit)}이 기준점({ref_txt})과 크게 다릅니다 — 연간·분기 혼동이나 단위를 확인하십시오")
        if bull is not None and bull < lo * 0.6:
            probs.append(f"낙관 순이익 {fmt_money(bull, unit)}이 기준점 가운데 가장 작은 값의 60%에도 못 미칩니다")
    b_, m_, u_ = vals.get("bear"), vals.get("base"), vals.get("bull")
    if None not in (b_, m_, u_) and not (b_ <= m_ <= u_):
        probs.append("순이익이 비관 ≤ 중립 ≤ 낙관 순서가 아닙니다")
    return probs


# ───────────────────────────── Gemini 부르기 ─────────────────────────────

def _json_from(text: str) -> dict:
    text = re.sub(r"^```(?:json)?\s*|\s*```$", "", (text or "").strip())
    try:
        d = json.loads(text)
    except json.JSONDecodeError:
        m = re.search(r"\{.*\}", text, re.S)
        if not m:
            raise S.AIError("AI 응답을 해석하지 못했습니다")
        try:
            d = json.loads(m.group(0))
        except json.JSONDecodeError:
            raise S.AIError("AI 응답을 해석하지 못했습니다") from None
    if not isinstance(d, dict):
        raise S.AIError("AI 응답을 해석하지 못했습니다")
    return d


def _gemini(system: str, user: str, search: bool, levels: list) -> tuple[dict, dict]:
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        raise S.AIError("GEMINI_API_KEY 가 설정되지 않았습니다")
    body = {"system_instruction": {"parts": [{"text": system}]},
            "contents": [{"role": "user", "parts": [{"text": user}]}],
            "generationConfig": {"temperature": 0.2}}
    if search:
        body["tools"] = [{"google_search": {}}]
    else:
        body["generationConfig"]["responseMimeType"] = "application/json"
    url = f"{S.GEMINI_BASE}/v1beta/models/{urllib.parse.quote(model())}:generateContent"
    resp = None
    # 모델이 모르는 생각 수준이면(HTTP 400) 다음 수준 → 설정 없음 순으로 내려간다
    for i, lv in enumerate(levels + [None]):
        if lv:
            body["generationConfig"]["thinkingConfig"] = {"thinkingLevel": lv}
        else:
            body["generationConfig"].pop("thinkingConfig", None)
        try:
            resp = S._post_json(url, {"x-goog-api-key": key}, body, timeout=step_budget())
            break
        except S.AIError as e:
            if i == len(levels) or not str(e).startswith("HTTP 400"):
                raise
    cands = resp.get("candidates") or []
    if not cands:
        reason = (resp.get("promptFeedback") or {}).get("blockReason", "응답 없음")
        raise S.AIError(f"Gemini 가 응답하지 않았습니다 ({reason})")
    if cands[0].get("finishReason") == "MAX_TOKENS":
        raise S.AIError("응답이 길이 상한에서 잘렸습니다")
    text = "".join(p.get("text", "") for p in ((cands[0].get("content") or {}).get("parts") or []) if not p.get("thought"))
    return _json_from(text), cands[0]


def _sources(cand: dict) -> list[dict]:
    """검색 근거 — 모델이 적은 주소가 아니라 API 가 돌려준 실제 검색 결과만 링크로 쓴다."""
    out, seen = [], set()
    for ch in (cand.get("groundingMetadata") or {}).get("groundingChunks") or []:
        w = ch.get("web") or {}
        uri, title = str(w.get("uri") or ""), str(w.get("title") or "")
        if not uri.startswith("https://") or uri in seen:
            continue
        seen.add(uri)
        out.append({"title": title[:120] or urllib.parse.urlsplit(uri).netloc, "url": uri})
    queries = [str(q)[:80] for q in ((cand.get("groundingMetadata") or {}).get("webSearchQueries") or [])][:12]
    return out[:20], queries


def run_gather(job: dict) -> None:
    user = (f"종목: {job['name']}\n오늘(한국시간): {job['day']}\n\n"
            "아래 JSON 모양 그대로 채워 주십시오(값은 예시가 아니라 검색으로 확인한 실제 값, 모르면 null).\n"
            + json.dumps(GATHER_SHAPE, ensure_ascii=False))
    data, cand = _gemini(GATHER_SYSTEM, user, True, ["medium", "low"])
    srcs, queries = _sources(cand)
    job["data"], job["sources"], job["queries"] = data, srcs, queries
    job["metrics"] = compute(data)


def run_analyze(job: dict) -> None:
    data, met = job.get("data") or {}, job.get("metrics") or {}
    shown = {k: v for k, v in met.items() if k not in ("mult",)}
    user = (f"종목: {job['name']}\n오늘(한국시간): {job['day']}\n\n[수집 자료]\n{json.dumps(data, ensure_ascii=False)}\n\n"
            f"[파이썬 검산값] (금액은 {met.get('unit') or '수집 자료의 money_unit'} 단위, 비율은 %)\n"
            f"{json.dumps(shown, ensure_ascii=False)}\n\n아래 JSON 모양으로 써 주십시오.\n"
            + json.dumps(ANALYZE_SHAPE, ensure_ascii=False))
    refs = scenario_refs(met)
    if refs:
        user += ("\n\n[시나리오 기준점] (연간, " + (met.get("unit") or "") + ")\n"
                 + "\n".join(f"- {k}: {v:,.0f}" for k, v in refs.items()))
    an, _ = _gemini(ANALYZE_SYSTEM, user, False, ["high", "medium"])
    probs = scenario_problems(an, met)
    job["scenario_retry"] = False
    if probs and time.time() < (getattr(S._run_ctx, "deadline", None) or 0) - 80:
        # 한 번만 고쳐 쓰게 한다 — 무엇이 틀렸는지 알려 주고 같은 모양으로 전체를 다시 받는다
        fix = (user + "\n\n[앞선 답의 문제 — 서버 검산]\n" + "\n".join("- " + p for p in probs)
               + "\n앞선 시나리오: " + json.dumps(an.get("scenarios"), ensure_ascii=False)
               + "\n위 문제를 고쳐 같은 JSON 모양 전체를 다시 쓰십시오. 기준점과의 관계를 why 에 밝히십시오.")
        try:
            an2, _ = _gemini(ANALYZE_SYSTEM, fix, False, ["high", "medium"])
            probs2 = scenario_problems(an2, met)
            if len(probs2) <= len(probs):
                an, probs = an2, probs2
            job["scenario_retry"] = True
        except S.AIError as e:   # 고쳐 쓰기가 실패해도 첫 답과 경고로 마친다
            print(f"[체크리스트] 시나리오 고쳐 쓰기 실패: {str(e)[:120]}", file=sys.stderr)
    job["scenario_warnings"] = probs
    job["analysis"] = normalize(an, data)
    job["scenarios"] = scenarios(an, data, met)


def normalize(an: dict, data: dict) -> dict:
    """모양을 고르고, 규칙으로 정할 수 있는 것은 파이썬이 정한다(거부 항목이 하나라도 있으면 미통과)."""
    def s(v, n=600):
        return str(v or "").strip()[:n]

    def strs(v, k=8, n=300):
        return [s(x, n) for x in (v or []) if isinstance(x, (str, int, float)) and s(x, n)][:k]

    gates = []
    by_no = {}
    for g in an.get("gates") or []:
        if isinstance(g, dict):
            try:
                by_no[int(g.get("no"))] = g
            except (TypeError, ValueError):
                pass
    for i, t in enumerate(GATE_TITLES, 1):
        g = by_no.get(i, {})
        st = num(g.get("stars"))
        gates.append({"no": i, "title": t, "stars": int(min(5, max(1, round(st)))) if st else None, "why": s(g.get("why"))})
    veto = [{"item": s(v.get("item"), 120), "hit": v.get("hit") is True, "why": s(v.get("why"), 300)}
            for v in (an.get("veto") or []) if isinstance(v, dict) and s(v.get("item"))][:10]
    verdict = s(an.get("verdict"), 8).lower()
    if verdict not in ("pass", "fail", "gray", "na"):
        verdict = "gray"
    listed = _g(data, "company", "listed")
    if listed is False:
        verdict = "na"
    forced = ""
    if verdict in ("pass", "gray") and any(v["hit"] for v in veto):
        verdict, forced = "fail", "즉시 거부 항목에 해당해 미통과로 바꿨습니다(규칙)"
    mir = an.get("mirror") if isinstance(an.get("mirror"), dict) else {}
    if verdict == "pass" and mir.get("complete") is False:
        verdict, forced = "gray", "거울 테스트를 완성하지 못해 회색지대로 바꿨습니다(규칙)"
    return {"one_line": s(an.get("one_line"), 200), "verdict": verdict, "verdict_why": s(an.get("verdict_why"), 800),
            "forced": forced, "grade_note": s(an.get("grade_note"), 300), "gates": gates,
            "gate6": strs(an.get("gate6"), 5), "risks": strs(an.get("risks"), 6),
            "mirror": {"sentences": strs(mir.get("sentences"), 6, 400), "complete": mir.get("complete") is True,
                       "note": s(mir.get("note"), 300)},
            "veto": veto, "watch": strs(an.get("watch"), 6)}


# ───────────────────────────── 저장(ai_cache) ─────────────────────────────

def norm_name(name: str) -> str:
    t = unicodedata.normalize("NFKC", name or "").strip()
    t = re.sub(r"\s+", " ", t)
    return t


_ASK_WORDS = re.compile(
    r"(?:\s*(?:의|에\s*대한|에\s*대해|관련))?\s+(?:매수\s*전\s*)?(?:버핏식\s*)?"
    r"(?:체크\s*리스트|체크|점검|분석|검토|평가)?\s*"
    r"(?:좀\s*)?(?:을|를)?\s*(?:돌려|해|진행해|부탁해|실행해|만들어)?\s*(?:줘|주세요|줄래|주라|봐|봐줘|볼래)?\s*[.!?~]*$")


def clean_name(name: str) -> str:
    """「SK하이닉스 매수 전 체크리스트 돌려줘」 → 「SK하이닉스」. 다 지우면 원래 글자를 둔다."""
    t = norm_name(name)
    c = _ASK_WORDS.sub("", t).strip()
    return c if c else t


def job_key(day: str, name: str) -> str:
    return f"ck:{day}:" + hashlib.sha1(norm_name(name).upper().replace(" ", "").encode()).hexdigest()[:12]


def load(key: str):
    r = S.cache_get(key)
    return json.loads(r["body"]) if r else None


def save(key: str, job: dict) -> None:
    job["updated"] = S.now()
    S.cache_put(key, "", job)


def count(key: str) -> int:
    r = S.cache_get(key)
    try:
        return int(json.loads(r["body"])) if r else 0
    except (ValueError, TypeError):
        return 0


def user_limit(u) -> int:
    return PER_USER if u["role"] == "admin" else PER_MEMBER


def quota(u, day: str) -> dict:
    lim = user_limit(u)
    return {"user_left": max(0, lim - count(f"ckq:{day}:{u['id']}")), "day_left": max(0, PER_DAY - count(f"ckq:{day}")),
            "per_user": lim, "per_day": PER_DAY}


def brief(key: str, job: dict) -> dict:
    an = job.get("analysis") or {}
    return {"key": key, "name": job.get("name"), "day": job.get("day"), "status": job.get("status"),
            "stage": job.get("stage"), "msg": job.get("msg", ""), "by": job.get("by"), "by_name": job.get("by_name"),
            "created": job.get("created"), "updated": job.get("updated"), "verdict": an.get("verdict"),
            "one_line": an.get("one_line", "")}


def cleanup() -> None:
    """지난 날의 한도 기록만 지운다. 분석(ck:)·조회 기록(ckv:)·이름 고침(cka:)은 계속 둔다."""
    cut = S.now() - QUOTA_KEEP_DAYS * 86400
    try:
        S.xn("DELETE FROM ai_cache WHERE key LIKE ? AND created_at<?", ("ckq:%", cut))
    except Exception:
        traceback.print_exc()


# ───────────────────────────── API ─────────────────────────────

KEY_RE = re.compile(r"ck:\d{4}-\d{2}-\d{2}:[0-9a-f]{12}")


def _need(h):
    u = h.need_user()
    S.need_feature(FEATURE_KEY)
    return u


def _viewed(key: str, u, record: bool) -> list:
    """세부 내역을 연 사람을 남긴다(ckv:<key>). 남기다 실패해도 보는 일은 막지 않는다."""
    vk = "ckv:" + key
    try:
        row = S.cache_get(vk)
        v = json.loads(row["body"]) if row else {}
    except Exception:
        v = {}
    if not isinstance(v, dict):
        v = {}
    if not record:     # 진행 중 새로 고침은 조회로 세지 않는다
        return sorted(({"id": k, **r} for k, r in v.items()), key=lambda r: r.get("last") or 0, reverse=True)
    try:
        t = S.now()
        r = v.get(u["id"]) or {"first": t, "n": 0}
        r.update(name=u["name"], last=t, n=int(r.get("n") or 0) + 1)
        v[u["id"]] = r
        S.cache_put(vk, "", v)
    except Exception:
        traceback.print_exc()
    return sorted(({"id": k, **r} for k, r in v.items()), key=lambda r: r.get("last") or 0, reverse=True)


def api_list(h, qs):
    """GET /api/checklist — 최근 분석 목록(센터 전체가 함께 봄), ?key= 면 그 분석 전체."""
    u = _need(h)
    key = (qs.get("key") or [""])[0]
    if key:
        if not KEY_RE.fullmatch(key):
            raise S.HTTPError_(400, "잘못된 주소입니다")
        job = load(key)
        if not job:
            raise S.HTTPError_(404, "분석을 찾지 못했습니다(누가 지웠을 수 있습니다)")
        viewers = _viewed(key, u, (qs.get("seen") or [""])[0] == "1")
        item = {**job, "key": key}
        if u["role"] == "admin":          # 조회한 사람은 관리자에게만 보낸다
            item["viewers"] = viewers
        return h.send_json(200, {"item": item})
    cleanup()
    term = " ".join((qs.get("q") or [""])[0].split())[:NAME_MAX].lower()
    if term:   # 종목명 검색 — 지난 분석 전체에서 찾는다
        like = "%" + term.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_") + "%"
        rows = S.q("SELECT key, body FROM ai_cache WHERE key LIKE ? AND LOWER(body) LIKE ? ESCAPE '\\' "
                   "ORDER BY created_at DESC LIMIT 400", ("ck:%", like))
    else:
        rows = S.q("SELECT key, body FROM ai_cache WHERE key LIKE ? ORDER BY created_at DESC LIMIT 80", ("ck:%",))
    items = []
    for r in rows:
        try:
            job = json.loads(r["body"])
        except ValueError:
            continue
        if term:   # 본문 아무 데나 걸린 것은 빼고 종목명·티커에 든 것만
            co = ((job.get("data") or {}).get("company") or {})
            names = [job.get("name"), job.get("orig_name"), co.get("name"), co.get("ticker")]
            if not any(term in str(x).lower() for x in names if x):
                continue
        items.append(brief(r["key"], job))
        if len(items) >= SEARCH_MAX:
            break
    items.sort(key=lambda i: i.get("created") or 0, reverse=True)
    day = S.kst_day(S.now())
    h.send_json(200, {"items": items, "quota": quota(u, day), "model": model(), "me": u["id"],
                      "admin": u["role"] == "admin", "stale_sec": STALE_SEC})


def api_create(h, qs):
    """POST /api/checklist {name} — 오늘 같은 종목이 이미 있으면 그것을 돌려준다(한도를 쓰지 않음)."""
    u = _need(h)
    d = h.body_json()
    name = clean_name(str(d.get("name") or ""))
    if not name or len(name) > NAME_MAX or re.search(r"[<>{}\\]|https?:|\n", name):
        raise S.HTTPError_(400, f"종목명 또는 티커를 {NAME_MAX}자 안으로 넣어 주십시오(예: SK하이닉스, NVDA)")
    day = S.kst_day(S.now())
    key = job_key(day, name)
    if not S.lock_take("ckmk:" + key, 30):
        raise S.HTTPError_(409, "같은 종목을 방금 누가 요청했습니다 — 잠시 뒤 목록을 새로 고쳐 주십시오")
    try:
        job = load(key)
        if not job:   # 이름을 고친 분석이면 고친 이름으로 들어와도 그 분석을 보여 준다
            real = alias_of(key)
            if real and load(real):
                key, job = real, load(real)
        if job and job.get("status") != "failed":
            return h.send_json(200, {"key": key, "reused": True, "item": brief(key, job)})
        if job:   # 실패한 분석은 한도를 다시 쓰지 않고 다시 돌린다
            job.update(status="queued", stage=job.get("stage") or 1, msg="다시 시도합니다")
        else:
            qt = quota(u, day)
            if qt["day_left"] <= 0:
                raise S.HTTPError_(429, f"오늘 센터 전체 분석 한도({PER_DAY}건)를 다 썼습니다. 내일 다시 할 수 있습니다")
            if qt["user_left"] <= 0:
                raise S.HTTPError_(429, f"오늘 한 사람 분석 한도({qt['per_user']}건)를 다 썼습니다. 오늘 나온 분석은 목록에서 볼 수 있습니다")
            S.cache_put(f"ckq:{day}:{u['id']}", "", count(f"ckq:{day}:{u['id']}") + 1)
            S.cache_put(f"ckq:{day}", "", count(f"ckq:{day}") + 1)
            job = {"name": name, "day": day, "status": "queued", "stage": 1, "msg": "", "by": u["id"],
                   "by_name": u["name"], "created": S.now(), "model": model()}
        save(key, job)
        print(f"[체크리스트] 접수 {name} ({u['name']})", file=sys.stderr)
        h.send_json(200, {"key": key, "reused": False, "item": brief(key, job)})
    finally:
        S.lock_drop("ckmk:" + key)


def api_run(h, qs):
    """POST /api/checklist/run {key} — 한 번 부를 때 한 단계(자료 찾기 또는 체크리스트)만 한다."""
    _need(h)
    key = str(h.body_json().get("key") or "")
    if not KEY_RE.fullmatch(key):
        raise S.HTTPError_(400, "잘못된 요청입니다")
    job = load(key)
    if not job:
        raise S.HTTPError_(404, "분석을 찾지 못했습니다")
    if job.get("status") in ("done", "failed"):
        return h.send_json(200, {"item": brief(key, job)})
    if job.get("status") == "running" and S.now() - (job.get("updated") or 0) < STALE_SEC:
        return h.send_json(200, {"item": brief(key, job), "busy": True})
    if not S.lock_take("ckrun:" + key, STALE_SEC):
        return h.send_json(200, {"item": brief(key, job), "busy": True})
    stage = 2 if job.get("stage") == 2 else 1
    try:
        job.update(status="running", stage=stage, msg="")
        save(key, job)
        S._run_ctx.deadline = time.time() + step_budget()
        t0 = time.time()
        if stage == 1:
            run_gather(job)
            job.update(status="queued", stage=2)
        else:
            run_analyze(job)
            job.update(status="done", stage=2, done_at=S.now())
        job.setdefault("timing", {})[f"stage{stage}"] = round(time.time() - t0, 1)
        print(f"[체크리스트] {job['name']} {stage}단계 끝 {time.time() - t0:.0f}s", file=sys.stderr)
    except S.AIError as e:
        job.update(status="failed", msg=S.ai_error_text(e) or f"AI 오류: {str(e)[:300]}")
        print(f"[체크리스트] {job['name']} {stage}단계 실패: {str(e)[:200]}", file=sys.stderr)
    except Exception as e:  # 화면에는 짧게, 기록에는 자세히
        traceback.print_exc()
        job.update(status="failed", msg=f"서버 오류: {type(e).__name__}")
    finally:
        S._run_ctx.deadline = None
        save(key, job)
        S.lock_drop("ckrun:" + key)
    h.send_json(200, {"item": brief(key, job)})


def alias_of(key: str):
    """cka:<고친 이름의 키> → 원래 분석 키."""
    row = S.cache_get("cka:" + key)
    try:
        v = json.loads(row["body"]) if row else None
    except ValueError:
        return None
    return v if isinstance(v, str) and KEY_RE.fullmatch(v) else None


def api_rename(h, qs):
    """POST /api/checklist/rename {key, name} — 요청한 사람이나 관리자만. 분석은 다시 돌리지 않고 이름만 고친다."""
    u = _need(h)
    d = h.body_json()
    key = str(d.get("key") or "")
    if not KEY_RE.fullmatch(key):
        raise S.HTTPError_(400, "잘못된 요청입니다")
    name = clean_name(str(d.get("name") or ""))
    if not name or len(name) > NAME_MAX or re.search(r"[<>{}\\]|https?:|\n", name):
        raise S.HTTPError_(400, f"종목명 또는 티커를 {NAME_MAX}자 안으로 넣어 주십시오(예: 현대오토에버)")
    job = load(key)
    if not job:
        raise S.HTTPError_(404, "분석을 찾지 못했습니다")
    if job.get("by") != u["id"] and u["role"] != "admin":
        raise S.HTTPError_(403, "요청한 사람이나 관리자만 이름을 고칠 수 있습니다")
    if job.get("status") not in ("done", "failed"):
        raise S.HTTPError_(409, "분석이 끝난 뒤에 고칠 수 있습니다")
    nk = job_key(job.get("day") or S.kst_day(S.now()), name)
    if nk != key:
        other = load(nk)
        if other:
            raise S.HTTPError_(409, f"같은 날 「{other.get('name')}」 분석이 이미 있습니다 — 이 분석은 지우는 편이 낫습니다")
        S.cache_put("cka:" + nk, "", key)
    old = job.get("name")
    job["name"] = name
    job.setdefault("orig_name", old)
    job["renamed"] = {"by_name": u["name"], "at": S.now()}
    save(key, job)
    print(f"[체크리스트] 이름 고침 {old} → {name} ({u['name']})", file=sys.stderr)
    h.send_json(200, {"ok": True, "item": brief(key, job)})


def api_delete(h, qs):
    """POST /api/checklist/delete {key} — 요청한 사람이나 관리자만."""
    u = _need(h)
    key = str(h.body_json().get("key") or "")
    if not KEY_RE.fullmatch(key):
        raise S.HTTPError_(400, "잘못된 요청입니다")
    job = load(key)
    if not job:
        return h.send_json(200, {"ok": True})
    if job.get("by") != u["id"] and u["role"] != "admin":
        raise S.HTTPError_(403, "요청한 사람이나 관리자만 지울 수 있습니다")
    S.xn("DELETE FROM ai_cache WHERE key=? OR key=?", (key, "ckv:" + key))
    S.xn("DELETE FROM ai_cache WHERE key LIKE ? AND body=?", ("cka:%", json.dumps(key)))
    h.send_json(200, {"ok": True})


def install(srv) -> None:
    """server.py 에 이 기능을 붙인다. 붙이는 곳은 여기 한 군데뿐이다."""
    global S
    S = srv
    srv.FEATURES[FEATURE_KEY] = FEATURE_LABEL
    srv.FEATURES_DEFAULT_OFF.add(FEATURE_KEY)
    srv.STATIC_FILES["/checklist"] = ("checklist.html", "text/html; charset=utf-8")
    for name, fn in (("api_checklist_list", api_list), ("api_checklist_create", api_create),
                     ("api_checklist_run", api_run), ("api_checklist_delete", api_delete),
                     ("api_checklist_rename", api_rename)):
        setattr(srv.Handler, name, fn)
    srv.ROUTES[("GET", r"/api/checklist")] = api_list
    srv.ROUTES[("POST", r"/api/checklist")] = api_create
    srv.ROUTES[("POST", r"/api/checklist/run")] = api_run
    srv.ROUTES[("POST", r"/api/checklist/delete")] = api_delete
    srv.ROUTES[("POST", r"/api/checklist/rename")] = api_rename
