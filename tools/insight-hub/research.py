"""심층 리서치 (Gemini) — 브리핑룸 시험 기능. 종목 점검 화면의 두 번째 탭.

AI 버크셔(github.com/xbtlin/ai-berkshire, MIT 라이선스)의 `investment-research` 를 한국어로 옮겨
버핏·멍거·돤융핑·리루 네 사람의 관점으로 한 기업을 깊이 본다. 세 단계로 나눠 돈다.

  1단계  자료 찾기     — Gemini + Google 검색. 체크리스트 자료에 사업부·R&D·산업·밸류에이션 이력·동종사·금리를 더 모은다
  (사이) 검산         — PER·PBR·시가총액 등은 checklist.compute() 가 다시 계산한다(같은 코드)
  2단계  4대가 관점    — 검색 없이: 사업 본질(돤융핑)·해자(버핏)·역발상과 리스크(멍거)·경영진·문명 추세(리루)
  3단계  밸류에이션·결론 — 검색 없이: 3년 시나리오 가정, 할인율 r·영구성장률 g·ROIC 가정, 매수/관망/회피
  (끝)   가격 범위     — 3년 뒤 가치를 오늘로 할인한 값, 역DCF, 터미널 PER, r±2%p 민감도는 모두 파이썬이 계산한다

대가의 말은 인용하지 않는다 — 검색 결과로 원문을 확인할 길이 없어 지어낸 인용이 섞일 수 있기 때문이다.

저장은 체크리스트와 같은 ai_cache 표에 `rs:`(분석)·`rsq:`(하루 한도)·`rsa:`(이름 고침) 줄로 둔다.
되돌리기: docs/handover/브리핑룸-체크리스트-원복.md 의 「심층 리서치」 절.
  · 가장 빠른 길: 관리 → 새 기능에서 「심층 리서치」 끄기(기본값이 꺼짐)
  · 코드까지 빼기: 이 기능을 넣은 커밋 하나를 git revert
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import sys
import time
import traceback

import checklist as CK

S = None  # server 모듈 — install() 이 넣어 준다

FEATURE_KEY = "research"
FEATURE_LABEL = "🔬 심층 리서치 (4대가 관점 · Gemini · 시험)"
PER_USER = max(1, int(os.environ.get("INSIGHT_RESEARCH_PER_USER", "3")))     # 관리자 1명 하루 새 리서치 수
PER_MEMBER = max(0, int(os.environ.get("INSIGHT_RESEARCH_PER_MEMBER", "1")))  # 일반 직원 1명 하루 새 리서치 수
PER_DAY = max(1, int(os.environ.get("INSIGHT_RESEARCH_PER_DAY", "8")))       # 센터 전체 하루 새 리서치 수
STAGES = 3
STALE_SEC = CK.STALE_SEC
NAME_MAX = CK.NAME_MAX
LICENSE_NOTE = "AI 버크셔 investment-research(MIT) 한국어판"
MARGIN = 0.30          # 매수 검토 구간 = 오늘 가치(중립)에서 이만큼 깎은 가격 이하
KEY_RE = re.compile(r"rs:\d{4}-\d{2}-\d{2}:[0-9a-f]{12}")


# ───────────────────────────── 프롬프트 ─────────────────────────────

GATHER_SYSTEM = CK.GATHER_SYSTEM.replace("'매수 전 체크리스트'에\n쓸", "'심층 리서치'에\n쓸") + """
추가 규칙(심층 리서치)
- 사업부별 매출(segments)은 회사가 공시한 구분 그대로 씁니다. 비중(%)을 계산해 지어내지 말고 공시·보도 값만 씁니다.
- 과거 밸류에이션 범위(valuation_history)는 출처가 밝힌 기간과 값만 씁니다. 못 찾으면 null.
- 동종사(peers)는 같은 사업을 하는 상장사 2~4곳, 각 값에 기준일·출처.
- 금리(rates)는 해당 통화의 10년 국고채(또는 미국채) 금리를 기준일과 함께 찾습니다. 할인율의 근거로만 씁니다.
- 대가(버핏 등)의 발언은 모으지 않습니다."""

GATHER_SHAPE = {
    **CK.GATHER_SHAPE,
    "segments": [{"name": "사업부", "revenue": None, "share_pct": None, "margin_note": "", "period": "", "source": ""}],
    "rnd": {"value": None, "pct_of_revenue": None, "year": "", "source": ""},
    "industry": {"tam": "시장 규모와 기준(금액·연도·출처 매체)", "growth": "성장 전망(출처 매체)", "value_chain": "가치사슬에서의 위치",
                 "source": ""},
    "concentration": [{"fact": "주요 고객·공급사 집중도", "source": ""}],
    "valuation_history": {"per_low": None, "per_high": None, "per_median": None, "pbr_low": None, "pbr_high": None,
                          "period": "예: 최근 5년", "source": ""},
    "peers": [{"name": "", "per": None, "pbr": None, "ev_sales": None, "as_of": "", "source": ""}],
    "geo_risks": [{"fact": "지정학·규제·공급망 리스크", "source": ""}],
    "decisions": [{"when": "YYYY", "decision": "경영진의 핵심 결정(투자·M&A·자사주·배당)", "result": "", "source": ""}],
    "rates": {"gov_10y_pct": None, "currency": "", "as_of": "", "source": ""},
}

LENS_SYSTEM = f"""당신은 증권사 WM 센터의 리서치 보조입니다. {LICENSE_NOTE} 절차로 한 기업을 네 대가의 관점으로 깊이 봅니다.
근거는 함께 받은 [수집 자료]와 [파이썬 검산값]뿐입니다. 검색하지 않고, 기억으로 숫자를 보태지 않습니다.
자료에 없는 숫자는 쓰지 말고 "자료 없음"이라고 씁니다. null 을 "미공시"라고 단정하지 않습니다.
대가의 말을 인용하거나 "버핏이라면 ~라고 말할 것" 같은 대사를 지어내지 마십시오. 관점(질문의 틀)만 빌립니다.

0. 편향 점검 — 확신이 사업 본질에서 오나 자료량에서 오나? 자료가 절반이면 결론이 바뀌나? 결론이 시장 컨센서스와 같다면 정보 우위는?
1. 사업 본질(돤융핑 '옳은 사업') — 한 문장 정의, 매출 구조, 수익성 추이, 반복 매출 여부, 고객 락인, 동종 대비 마진과 이유, 영업 레버리지.
   추궁: 이 사업은 무엇이 좋은가?
2. 해자(버핏) — 브랜드/가격결정력·전환비용·네트워크·규모·기술 각각 보유 여부(있음/약함/없음), 증거, 넓어짐/좁아짐/불명.
   추궁: 10년 뒤에도 이 해자가 있을까? 무엇이 무너뜨릴 수 있나?
3. 역발상과 리스크(멍거) — 실패 경로(확률 낮음/중간/높음, 영향), 비슷한 위치였던 역사적 기업과 결말(널리 알려진 사실만),
   내러티브·앵커링·생존 편향 점검, 약세 측 핵심 논거. 추궁: 내가 가장 틀리기 쉬운 지점은? 똑똑한 사람이 왜 안 사나?
4. 경영진(돤융핑 '옳은 사람' + 버핏 정직성) — 핵심 결정 복기(자료의 decisions 만, 점수 1~5), 자본배분, 주주 이해 일치, 핵심 인재 리스크.
   추궁: CEO 가 떠나도 경쟁력이 유지되나?
5. 문명 추세(리루) — 패러다임 전환 위치, TAM 과 천장, 가치사슬 위치, 기술 경로 리스크, 고객·공급사 집중.
   추궁: 20년 뒤 이 회사는 이 시대의 스탠더드 오일인가, 반짝했던 3Com 인가?
사이클 업종은 정점 이익의 착시를 짚습니다. 문체: 직설적, 한국어 존댓말. 출력은 아래 모양의 JSON 객체 하나만."""

LENS_SHAPE = {
    "grade_note": "정보 풍부도 등급의 의미와 이 종목에서 경계할 점 한 문장",
    "bias": {"source": "확신의 근원", "half_data": "자료가 절반이면", "vs_consensus": "컨센서스와의 차이·정보 우위"},
    "business": {"one_line": "한 문장 정의", "points": ["근거 3~5개(자료 숫자 인용)"], "answer": "추궁에 대한 답"},
    "moat": {"rows": [{"type": "브랜드|전환비용|네트워크|규모|기술", "has": "있음|약함|없음", "evidence": "", "trend": "넓어짐|좁아짐|불명"}],
             "outlook": "향후 5년 전망", "answer": ""},
    "inversion": {"fail_paths": [{"path": "", "prob": "낮음|중간|높음", "impact": ""}],
                  "analogs": [{"company": "", "outcome": ""}], "biases": ["점검한 편향"], "bear_case": ["약세 논거"], "answer": ""},
    "management": {"decisions": [{"when": "", "decision": "", "result": "", "score": 3}], "alignment": "", "key_person_risk": "",
                   "answer": ""},
    "civilization": {"paradigm": "", "tam": "", "position": "", "tech_risk": "", "concentration": "", "answer": ""},
}

DECIDE_SYSTEM = f"""당신은 증권사 WM 센터의 리서치 보조입니다. {LICENSE_NOTE} 절차의 밸류에이션과 종합 의사결정 메모를 씁니다.
근거는 [수집 자료]·[파이썬 검산값]·[4대가 관점 정리]뿐입니다. 검색하지 않고, 기억으로 숫자를 보태지 않습니다.
가치 계산은 하지 마십시오 — 서버의 파이썬이 가정으로 계산합니다. 당신은 가정과 근거만 냅니다.

3년 시나리오: 비관·중립·낙관 각각 '3년 뒤 연간 순이익(money_unit 단위 숫자)', 'PER', '순현금(모르면 null)', 근거 한 줄.
순이익은 반드시 '연간' 값이고 [시나리오 기준점]과 견주어 why 에 "기준점 대비 몇 % 수준인지와 그 이유"를 적습니다.
비관 ≤ 중립 ≤ 낙관. 사이클 업종의 비관은 업황 하강을 반영하되 근거 없이 기준점의 몇 분의 일로 떨어뜨리지 않습니다.

장기 가정(10년 스트레스 테스트용 — 비중 판단의 참고일 뿐 3년 결론을 뒤집는 근거가 아닙니다):
- r(할인율, %): 현금흐름과 같은 통화. 원화·달러는 [수집 자료]의 10년 국채 금리 + 위험프리미엄으로 정하고 근거를 씁니다.
  달러 기준 참고 범위 9~11.5%. 사고 싶어서 r 을 낮추지 않습니다.
- g(영구성장률, %): 달러 4% 이하, 원화는 근거를 적어 보수적으로(3% 이하).
- roic(%): 장기 평균 투하자본이익률 가정과 근거.
- 상장폐지·공급 차단·규제 같은 이산 리스크는 r 에 넣지 말고 tail_risks 에 따로 씁니다.

결론(decision): buy(매수) / watch(관망) / avoid(회피) / na(비상장·매수 불가) 중 하나. 회피하지 말고 고릅니다.
가격 범위는 서버가 시나리오로 계산해 붙입니다. 결론과 메모는 '현재가가 그 범위의 어디쯤인지'를 전제로 쓰십시오.
confidence: "AI 분석 신뢰도"(자료량에 좌우)와 "투자 확실성"(사업 본질에 좌우)을 구분해 씁니다.
정보 풍부도 C 이면 primary_questions 에 1차 검증 질문(현장·제품 체험·공급망 인터뷰 등)을 씁니다.
매수·매도를 권유하는 문장이 아니라 판단 보조 메모로 씁니다. 출력은 아래 모양의 JSON 객체 하나만."""

DECIDE_SHAPE = {
    "one_line": "결론 한 줄",
    "decision": "buy|watch|avoid|na",
    "decision_why": "2~3문장",
    "scenarios": CK.ANALYZE_SHAPE["scenarios"],
    "long": {"r_pct": None, "r_why": "", "g_pct": None, "g_why": "", "roic_pct": None, "roic_why": ""},
    "tail_risks": ["이산 리스크"],
    "memo": [{"dim": "사업 품질(돤융핑)|해자(버핏)|경영진|최대 리스크(멍거)|문명 추세(리루)|밸류에이션", "conclusion": "", "confidence": "높음|중간|낮음"}],
    "strategy": {"no_position": "미보유자", "holder": "보유자", "sell_signal": "매도 신호", "add_signal": "추가 매수 신호"},
    "confidence": {"ai_reliability": "", "investment_certainty": ""},
    "primary_questions": ["1차 검증 질문(C 등급일 때)"],
    "watch": ["다음 확인 사항(날짜가 자료에 있으면 함께)"],
}


# ───────────────────────────── 정리·계산 ─────────────────────────────

def tidy(v, depth=0):
    """모델이 돌려준 JSON 을 길이·깊이 상한 안으로 자른다(화면은 textContent 로만 그린다)."""
    if depth > 4:
        return None
    if isinstance(v, dict):
        return {str(k)[:40]: tidy(x, depth + 1) for k, x in list(v.items())[:20]}
    if isinstance(v, list):
        return [tidy(x, depth + 1) for x in v[:10]]
    if isinstance(v, str):
        return v.strip()[:700]
    if isinstance(v, bool) or v is None:
        return v
    return CK.num(v)


def _clip(v, lo, hi):
    return min(hi, max(lo, v))


def long_params(dc: dict, data: dict) -> tuple[dict, list[str]]:
    """r·g·ROIC 가정을 받아 범위를 지키게 하고, 고친 것은 알린다."""
    notes = []
    lg = dc.get("long") if isinstance(dc.get("long"), dict) else {}
    cur = str(CK._g(data, "company", "currency") or "").upper()
    r, g, roic = CK.num(lg.get("r_pct")), CK.num(lg.get("g_pct")), CK.num(lg.get("roic_pct"))
    gmax = 4.0 if cur == "USD" else 3.0
    if r is None:
        return {}, ["할인율 r 가정이 없어 10년 스트레스 테스트를 하지 않았습니다"]
    if not 5 <= r <= 15:
        notes.append(f"할인율 r {r:g}%가 5~15% 밖이라 {_clip(r, 5, 15):g}%로 고쳐 계산했습니다")
        r = _clip(r, 5, 15)
    if g is None:
        g = 2.0
        notes.append("영구성장률 g 가정이 없어 2%로 계산했습니다")
    if g > gmax or g < 0:
        notes.append(f"영구성장률 g {g:g}%가 0~{gmax:g}% 밖이라 {_clip(g, 0, gmax):g}%로 고쳐 계산했습니다")
        g = _clip(g, 0, gmax)
    if roic is None or roic <= g:
        notes.append("ROIC 가정이 없거나 g 이하라 15%로 계산했습니다")
        roic = 15.0
    return {"r": r, "g": g, "roic": roic, "r_why": str(lg.get("r_why") or "")[:300],
            "g_why": str(lg.get("g_why") or "")[:300], "roic_why": str(lg.get("roic_why") or "")[:300]}, notes


def terminal_per(r: float, g: float, roic: float):
    """터미널 PER = (1 − g/ROIC) / (r − g). r·g·ROIC 는 % 숫자."""
    r, g, roic = r / 100, g / 100, roic / 100
    if r - g <= 0.005:
        return None
    return (1 - g / roic) / (r - g)


def implied_growth(ni0: float, mcap: float, r: float, g: float, roic: float):
    """역DCF: 지금 시가총액이 정당하려면 앞으로 10년 순이익이 해마다 몇 % 늘어야 하나.
    해마다 순이익 × (1 − g/ROIC) 를 주주에게 돌려준다고 보고, 10년 뒤에는 터미널 PER 로 판다고 본다."""
    tp = terminal_per(r, g, roic)
    if not (ni0 and ni0 > 0 and mcap and mcap > 0 and tp):
        return None
    rr, pay = r / 100, 1 - (g / 100) / (roic / 100)

    def value(x):
        v, ni = 0.0, ni0
        for t in range(1, 11):
            ni *= 1 + x
            v += ni * pay / (1 + rr) ** t
        return v + ni * tp / (1 + rr) ** 10

    lo, hi = -0.5, 1.5
    if value(lo) > mcap:
        return lo * 100        # 이익이 해마다 반으로 줄어도 지금 가격보다 비싸다 → 하한으로 표시
    if value(hi) < mcap:
        return None
    for _ in range(80):
        mid = (lo + hi) / 2
        if value(mid) < mcap:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2 * 100


def zone(price, today_base):
    if not price or not today_base or today_base <= 0:
        return None
    if price <= today_base * (1 - MARGIN):
        return "buy"
    return "watch" if price <= today_base else "avoid"


ZONE_TXT = {"buy": "매수 검토 구간", "watch": "관망 구간", "avoid": "회피 구간"}


def valuation(dc: dict, data: dict, met: dict) -> dict:
    """가격 범위·역DCF·터미널 PER·민감도. 숫자는 전부 여기서 계산한다."""
    rows = CK.scenarios(dc, data, met)
    lp, notes = long_params(dc, data)
    price = CK.num(CK._g(data, "price", "value"))
    out = {"scenarios": rows, "long": lp, "notes": notes, "price": price}
    if not lp:
        return out
    r, g, roic = lp["r"], lp["g"], lp["roic"]
    disc = (1 + r / 100) ** 3
    for s_ in rows:   # 3년 뒤 가치를 r 로 오늘 값으로
        s_["today"] = s_["per_share"] / disc if s_.get("per_share") else None
    base = next((s_ for s_ in rows if s_["label"] == "중립"), {})
    bt = base.get("today")
    if bt:
        out["bands"] = {"buy_max": bt * (1 - MARGIN), "fair": bt, "bear": rows[0].get("today"), "bull": rows[2].get("today")}
        out["zone"] = zone(price, bt)
        # r 을 ±2%p 바꾸면 구간이 바뀌나
        alt = {}
        for d in (-2, 2):
            r2 = _clip(r + d, 1, 20)
            alt[f"{d:+d}"] = zone(price, base["per_share"] / (1 + r2 / 100) ** 3)
        out["zone_alt"] = alt
        out["rate_sensitive"] = len({out["zone"], *alt.values()} - {None}) > 1
    tp = {}
    for d in (-2, 0, 2):
        v = terminal_per(_clip(r + d, 1, 20), g, roic)
        tp[f"{d:+d}"] = v
    out["terminal_per"] = tp
    out["r_minus_g"] = r - g
    if r - g < 5:
        notes.append(f"r − g 가 {r - g:.1f}%p 로 5%p 미만 — 장기 평가는 참고용입니다")
    ni0, mcap = met.get("ttm_ni"), met.get("mcap_used")
    out["implied_growth"] = {f"{d:+d}": implied_growth(ni0, mcap, _clip(r + d, 1, 20), g, roic) for d in (-2, 0, 2)}
    out["implied_basis"] = "최근 4분기 순이익" if ni0 else ""
    return out


def finalize(dc: dict, data: dict, val: dict) -> dict:
    """결론을 규칙으로 바로잡는다: 비상장이면 na, 현재가가 오늘 가치(중립)보다 비싼데 '매수'면 관망."""
    s = lambda v, n=600: str(v or "").strip()[:n]
    dec = s(dc.get("decision"), 8).lower()
    if dec not in ("buy", "watch", "avoid", "na"):
        dec = "watch"
    forced = ""
    if CK._g(data, "company", "listed") is False:
        dec = "na"
    elif dec == "buy" and val.get("zone") in ("watch", "avoid"):
        dec, forced = "watch", "현재가가 서버가 계산한 매수 검토 구간(오늘 가치의 70% 이하)보다 높아 '관망'으로 바꿨습니다(규칙)"
    elif dec == "buy" and not val.get("zone"):
        dec, forced = "watch", "가격 범위를 계산하지 못해 '매수'를 '관망'으로 바꿨습니다(규칙)"
    t = tidy(dc) or {}
    t.pop("scenarios", None)
    t.pop("long", None)
    t.update(decision=dec, forced=forced, one_line=s(dc.get("one_line"), 200), decision_why=s(dc.get("decision_why"), 800))
    return t


# ───────────────────────────── 단계 ─────────────────────────────

def run_gather(job: dict) -> None:
    user = (f"종목: {job['name']}\n오늘(한국시간): {job['day']}\n\n"
            "아래 JSON 모양 그대로 채워 주십시오(값은 예시가 아니라 검색으로 확인한 실제 값, 모르면 null).\n"
            + json.dumps(GATHER_SHAPE, ensure_ascii=False))
    data, cand = CK._gemini(GATHER_SYSTEM, user, True, ["medium", "low"])
    job["sources"], job["queries"] = CK._sources(cand)
    job["data"] = data
    job["metrics"] = CK.compute(data)


def _ctx(job: dict) -> str:
    met = job.get("metrics") or {}
    shown = {k: v for k, v in met.items() if k != "mult"}
    return (f"종목: {job['name']}\n오늘(한국시간): {job['day']}\n\n[수집 자료]\n{json.dumps(job.get('data') or {}, ensure_ascii=False)}\n\n"
            f"[파이썬 검산값] (금액은 {met.get('unit') or '수집 자료의 money_unit'} 단위, 비율은 %)\n{json.dumps(shown, ensure_ascii=False)}")


def run_lens(job: dict) -> None:
    user = _ctx(job) + "\n\n아래 JSON 모양으로 써 주십시오.\n" + json.dumps(LENS_SHAPE, ensure_ascii=False)
    an, _ = CK._gemini(LENS_SYSTEM, user, False, ["high", "medium"])
    job["lens"] = tidy(an)


def run_decide(job: dict) -> None:
    data, met = job.get("data") or {}, job.get("metrics") or {}
    user = (_ctx(job) + "\n\n[4대가 관점 정리]\n" + json.dumps(job.get("lens") or {}, ensure_ascii=False)
            + "\n\n아래 JSON 모양으로 써 주십시오.\n" + json.dumps(DECIDE_SHAPE, ensure_ascii=False))
    refs = CK.scenario_refs(met)
    if refs:
        user += ("\n\n[시나리오 기준점] (연간, " + (met.get("unit") or "") + ")\n"
                 + "\n".join(f"- {k}: {v:,.0f}" for k, v in refs.items()))
    dc, _ = CK._gemini(DECIDE_SYSTEM, user, False, ["high", "medium"])
    probs = CK.scenario_problems(dc, met)
    job["scenario_retry"] = False
    if probs and time.time() < (getattr(S._run_ctx, "deadline", None) or 0) - 80:
        fix = (user + "\n\n[앞선 답의 문제 — 서버 검산]\n" + "\n".join("- " + p for p in probs)
               + "\n앞선 시나리오: " + json.dumps(dc.get("scenarios"), ensure_ascii=False)
               + "\n위 문제를 고쳐 같은 JSON 모양 전체를 다시 쓰십시오. 기준점과의 관계를 why 에 밝히십시오.")
        try:
            dc2, _ = CK._gemini(DECIDE_SYSTEM, fix, False, ["high", "medium"])
            probs2 = CK.scenario_problems(dc2, met)
            if len(probs2) <= len(probs):
                dc, probs = dc2, probs2
            job["scenario_retry"] = True
        except S.AIError as e:
            print(f"[리서치] 시나리오 고쳐 쓰기 실패: {str(e)[:120]}", file=sys.stderr)
    job["scenario_warnings"] = probs
    job["valuation"] = valuation(dc, data, met)
    job["decision"] = finalize(dc, data, job["valuation"])


RUNNERS = {1: run_gather, 2: run_lens, 3: run_decide}


# ───────────────────────────── 저장·한도 ─────────────────────────────

_ASK_RS = re.compile(r"(?:\s*(?:의|에\s*대한|에\s*대해|관련))?\s+(?:투자\s*)?(?:심층\s*)?(?:리서치|연구|딥\s*다이브)\s*(.*)$")


def clean_name(name: str) -> str:
    """「SK하이닉스 심층 리서치 해줘」 → 「SK하이닉스」."""
    t = CK.norm_name(name)
    c = _ASK_RS.sub("", t).strip()
    return CK.clean_name(c) if c else CK.clean_name(t)


def job_key(day: str, name: str) -> str:
    return f"rs:{day}:" + hashlib.sha1(CK.norm_name(name).upper().replace(" ", "").encode()).hexdigest()[:12]


def user_limit(u) -> int:
    return PER_USER if u["role"] == "admin" else PER_MEMBER


def quota(u, day: str) -> dict:
    lim = user_limit(u)
    return {"user_left": max(0, lim - CK.count(f"rsq:{day}:{u['id']}")), "day_left": max(0, PER_DAY - CK.count(f"rsq:{day}")),
            "per_user": lim, "per_day": PER_DAY}


def brief(key: str, job: dict) -> dict:
    dc = job.get("decision") or {}
    return {"key": key, "name": job.get("name"), "day": job.get("day"), "status": job.get("status"),
            "stage": job.get("stage"), "stages": STAGES, "msg": job.get("msg", ""), "by": job.get("by"),
            "by_name": job.get("by_name"), "created": job.get("created"), "updated": job.get("updated"),
            "verdict": dc.get("decision"), "one_line": dc.get("one_line", "")}


def alias_of(key: str):
    row = S.cache_get("rsa:" + key)
    try:
        v = json.loads(row["body"]) if row else None
    except ValueError:
        return None
    return v if isinstance(v, str) and KEY_RE.fullmatch(v) else None


def _name_ok(name: str) -> bool:
    return bool(name) and len(name) <= NAME_MAX and not re.search(r"[<>{}\\]|https?:|\n", name)


# ───────────────────────────── API ─────────────────────────────

def _need(h):
    u = h.need_user()
    S.need_feature(FEATURE_KEY)
    return u


def api_list(h, qs):
    """GET /api/research — 최근 리서치 목록, ?key= 면 그 리서치 전체, ?q= 면 종목명 검색."""
    u = _need(h)
    key = (qs.get("key") or [""])[0]
    if key:
        if not KEY_RE.fullmatch(key):
            raise S.HTTPError_(400, "잘못된 주소입니다")
        job = CK.load(key)
        if not job:
            raise S.HTTPError_(404, "리서치를 찾지 못했습니다(누가 지웠을 수 있습니다)")
        viewers = CK._viewed(key, u, (qs.get("seen") or [""])[0] == "1")
        item = {**job, "key": key}
        if u["role"] == "admin":
            item["viewers"] = viewers
        return h.send_json(200, {"item": item})
    try:   # 지난 날의 한도 기록(rsq:)만 지운다 — 리서치 자체는 지우지 않는다
        S.xn("DELETE FROM ai_cache WHERE key LIKE ? AND created_at<?", ("rsq:%", S.now() - CK.QUOTA_KEEP_DAYS * 86400))
    except Exception:
        traceback.print_exc()
    term = " ".join((qs.get("q") or [""])[0].split())[:NAME_MAX].lower()
    if term:
        like = "%" + term.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_") + "%"
        rows = S.q("SELECT key, body FROM ai_cache WHERE key LIKE ? AND LOWER(body) LIKE ? ESCAPE '\\' "
                   "ORDER BY created_at DESC LIMIT 400", ("rs:%", like))
    else:
        rows = S.q("SELECT key, body FROM ai_cache WHERE key LIKE ? ORDER BY created_at DESC LIMIT 80", ("rs:%",))
    items = []
    for r in rows:
        try:
            job = json.loads(r["body"])
        except ValueError:
            continue
        if term:
            co = ((job.get("data") or {}).get("company") or {})
            if not any(term in str(x).lower() for x in (job.get("name"), job.get("orig_name"), co.get("name"), co.get("ticker")) if x):
                continue
        items.append(brief(r["key"], job))
        if len(items) >= CK.SEARCH_MAX:
            break
    items.sort(key=lambda i: i.get("created") or 0, reverse=True)
    day = S.kst_day(S.now())
    h.send_json(200, {"items": items, "quota": quota(u, day), "model": CK.model(), "me": u["id"],
                      "admin": u["role"] == "admin", "stale_sec": STALE_SEC})


def api_create(h, qs):
    """POST /api/research {name} — 오늘 같은 종목 리서치가 있으면 그것을 돌려준다(한도를 쓰지 않음)."""
    u = _need(h)
    name = clean_name(str(h.body_json().get("name") or ""))
    if not _name_ok(name):
        raise S.HTTPError_(400, f"종목명 또는 티커를 {NAME_MAX}자 안으로 넣어 주십시오(예: SK하이닉스, NVDA)")
    day = S.kst_day(S.now())
    key = job_key(day, name)
    if not S.lock_take("rsmk:" + key, 30):
        raise S.HTTPError_(409, "같은 종목을 방금 누가 요청했습니다 — 잠시 뒤 목록을 새로 고쳐 주십시오")
    try:
        job = CK.load(key)
        if not job:
            real = alias_of(key)
            if real and CK.load(real):
                key, job = real, CK.load(real)
        if job and job.get("status") != "failed":
            return h.send_json(200, {"key": key, "reused": True, "item": brief(key, job)})
        if job:
            job.update(status="queued", stage=job.get("stage") or 1, msg="다시 시도합니다")
        else:
            qt = quota(u, day)
            if qt["day_left"] <= 0:
                raise S.HTTPError_(429, f"오늘 센터 전체 리서치 한도({PER_DAY}건)를 다 썼습니다. 내일 다시 할 수 있습니다")
            if qt["user_left"] <= 0:
                raise S.HTTPError_(429, f"오늘 한 사람 리서치 한도({qt['per_user']}건)를 다 썼습니다. 오늘 나온 리서치는 목록에서 볼 수 있습니다")
            S.cache_put(f"rsq:{day}:{u['id']}", "", CK.count(f"rsq:{day}:{u['id']}") + 1)
            S.cache_put(f"rsq:{day}", "", CK.count(f"rsq:{day}") + 1)
            job = {"name": name, "day": day, "status": "queued", "stage": 1, "msg": "", "by": u["id"],
                   "by_name": u["name"], "created": S.now(), "model": CK.model()}
        CK.save(key, job)
        print(f"[리서치] 접수 {name} ({u['name']})", file=sys.stderr)
        h.send_json(200, {"key": key, "reused": False, "item": brief(key, job)})
    finally:
        S.lock_drop("rsmk:" + key)


def api_run(h, qs):
    """POST /api/research/run {key} — 한 번 부를 때 한 단계만 한다(서버리스 시간 제한)."""
    _need(h)
    key = str(h.body_json().get("key") or "")
    if not KEY_RE.fullmatch(key):
        raise S.HTTPError_(400, "잘못된 요청입니다")
    job = CK.load(key)
    if not job:
        raise S.HTTPError_(404, "리서치를 찾지 못했습니다")
    if job.get("status") in ("done", "failed"):
        return h.send_json(200, {"item": brief(key, job)})
    if job.get("status") == "running" and S.now() - (job.get("updated") or 0) < STALE_SEC:
        return h.send_json(200, {"item": brief(key, job), "busy": True})
    if not S.lock_take("rsrun:" + key, STALE_SEC):
        return h.send_json(200, {"item": brief(key, job), "busy": True})
    stage = job.get("stage") if job.get("stage") in RUNNERS else 1
    try:
        job.update(status="running", stage=stage, msg="")
        CK.save(key, job)
        S._run_ctx.deadline = time.time() + CK.step_budget()
        t0 = time.time()
        RUNNERS[stage](job)
        if stage < STAGES:
            job.update(status="queued", stage=stage + 1)
        else:
            job.update(status="done", done_at=S.now())
        job.setdefault("timing", {})[f"stage{stage}"] = round(time.time() - t0, 1)
        print(f"[리서치] {job['name']} {stage}단계 끝 {time.time() - t0:.0f}s", file=sys.stderr)
    except S.AIError as e:
        job.update(status="failed", msg=S.ai_error_text(e) or f"AI 오류: {str(e)[:300]}")
        print(f"[리서치] {job['name']} {stage}단계 실패: {str(e)[:200]}", file=sys.stderr)
    except Exception as e:
        traceback.print_exc()
        job.update(status="failed", msg=f"서버 오류: {type(e).__name__}")
    finally:
        S._run_ctx.deadline = None
        CK.save(key, job)
        S.lock_drop("rsrun:" + key)
    h.send_json(200, {"item": brief(key, job)})


def api_rename(h, qs):
    """POST /api/research/rename {key, name} — 요청한 사람이나 관리자만. 이름만 고친다."""
    u = _need(h)
    d = h.body_json()
    key = str(d.get("key") or "")
    if not KEY_RE.fullmatch(key):
        raise S.HTTPError_(400, "잘못된 요청입니다")
    name = clean_name(str(d.get("name") or ""))
    if not _name_ok(name):
        raise S.HTTPError_(400, f"종목명 또는 티커를 {NAME_MAX}자 안으로 넣어 주십시오")
    job = CK.load(key)
    if not job:
        raise S.HTTPError_(404, "리서치를 찾지 못했습니다")
    if job.get("by") != u["id"] and u["role"] != "admin":
        raise S.HTTPError_(403, "요청한 사람이나 관리자만 이름을 고칠 수 있습니다")
    if job.get("status") not in ("done", "failed"):
        raise S.HTTPError_(409, "리서치가 끝난 뒤에 고칠 수 있습니다")
    nk = job_key(job.get("day") or S.kst_day(S.now()), name)
    if nk != key:
        other = CK.load(nk)
        if other:
            raise S.HTTPError_(409, f"같은 날 「{other.get('name')}」 리서치가 이미 있습니다 — 이 리서치는 지우는 편이 낫습니다")
        S.cache_put("rsa:" + nk, "", key)
    old = job.get("name")
    job["name"] = name
    job.setdefault("orig_name", old)
    job["renamed"] = {"by_name": u["name"], "at": S.now()}
    CK.save(key, job)
    h.send_json(200, {"ok": True, "item": brief(key, job)})


def api_delete(h, qs):
    """POST /api/research/delete {key} — 요청한 사람이나 관리자만."""
    u = _need(h)
    key = str(h.body_json().get("key") or "")
    if not KEY_RE.fullmatch(key):
        raise S.HTTPError_(400, "잘못된 요청입니다")
    job = CK.load(key)
    if not job:
        return h.send_json(200, {"ok": True})
    if job.get("by") != u["id"] and u["role"] != "admin":
        raise S.HTTPError_(403, "요청한 사람이나 관리자만 지울 수 있습니다")
    S.xn("DELETE FROM ai_cache WHERE key=? OR key=?", (key, "ckv:" + key))
    S.xn("DELETE FROM ai_cache WHERE key LIKE ? AND body=?", ("rsa:%", json.dumps(key)))
    h.send_json(200, {"ok": True})


def install(srv) -> None:
    """server.py 에 붙인다. checklist.install() 이 먼저 불려 있어야 한다(같은 화면·같은 도우미를 쓴다)."""
    global S
    S = srv
    srv.FEATURES[FEATURE_KEY] = FEATURE_LABEL
    srv.FEATURES_DEFAULT_OFF.add(FEATURE_KEY)
    for name, fn in (("api_research_list", api_list), ("api_research_create", api_create), ("api_research_run", api_run),
                     ("api_research_delete", api_delete), ("api_research_rename", api_rename)):
        setattr(srv.Handler, name, fn)
    srv.ROUTES[("GET", r"/api/research")] = api_list
    srv.ROUTES[("POST", r"/api/research")] = api_create
    srv.ROUTES[("POST", r"/api/research/run")] = api_run
    srv.ROUTES[("POST", r"/api/research/delete")] = api_delete
    srv.ROUTES[("POST", r"/api/research/rename")] = api_rename
