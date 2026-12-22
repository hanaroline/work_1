#!/usr/bin/env python3
"""장 마감 시세를 모아 data/market/ 아래에 JSON으로 저장한다.

이 스크립트는 GitHub Actions 러너에서 돈다. 브리핑을 만드는 Claude 세션은
사내 이그레스 정책 때문에 KRX·네이버·야후에 직접 붙지 못하므로, 러너가 대신
받아 저장소에 커밋하고 세션은 커밋된 파일을 읽는다.

원천이 하나 죽어도 나머지는 그대로 저장한다. 각 원천의 성공/실패는 결과
JSON의 "sources" 에 남기므로, 브리핑은 무엇이 확보됐고 무엇이 비었는지
그대로 알 수 있다.
"""

import html as html_mod
import csv
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone

KST = timezone(timedelta(hours=9))
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/125.0 Safari/537.36")
TIMEOUT = 20

# 지수·환율·원자재 — 야후 심볼
YAHOO_INDEX = {
    "kospi": "^KS11", "kosdaq": "^KQ11", "usdkrw": "KRW=X",
    "sp500": "^GSPC", "nasdaq": "^IXIC", "dow": "^DJI", "sox": "^SOX",
    "vix": "^VIX", "dxy": "DX-Y.NYB", "usdjpy": "JPY=X",
    "wti": "CL=F", "brent": "BZ=F", "gold": "GC=F",
    # ^IRX 는 2년물이 아니라 13주(3개월)물이다. 2년물은 야후에 지수 심볼이 없어
    # 미 재무부 원본 곡선으로 따로 받는다. 아래는 야후에 실제로 있는 만기만 적는다.
    "ust10y": "^TNX", "ust3m": "^IRX", "ust5y": "^FVX", "ust30y": "^TYX",
    # --- 아래는 모닝 브리핑용 (07:00 KST 시점에 미국장이 끝나 있고 선물이 열려 있다) ---
    "russell": "^RUT", "silver": "SI=F", "copper": "HG=F", "natgas": "NG=F",
    "nikkei": "^N225", "hangseng": "^HSI", "shanghai": "000001.SS", "taiwan": "^TWII",
    "eurostoxx": "^STOXX50E", "dax": "^GDAXI", "ftse": "^FTSE",
    "eurusd": "EURUSD=X", "usdcny": "CNY=X", "btc": "BTC-USD",
    # --- 토요일 해외 증시 브리핑용 ---
    # 유럽은 유로스톡스50(대형 50종목)만으로 부족하다. 기사에 가장 많이 나오는
    # 광의 지수는 STOXX 600 이고, 국가별로는 프랑스·이탈리아·스페인·스위스가
    # 빠지면 "유럽 증시" 라고 부르기 어렵다.
    "stoxx600": "^STOXX", "cac": "^FCHI", "ftsemib": "FTSEMIB.MI",
    "ibex": "^IBEX", "smi": "^SSMI", "aex": "^AEX",
    "sensex": "^BSESN", "asx200": "^AXJO",
    "eth": "ETH-USD", "platinum": "PL=F", "usdtwd": "TWD=X", "gbpusd": "GBPUSD=X",
    # 채권 변동성 — 주식의 VIX 에 해당한다. 금리가 내린 날 변동성까지 죽었으면
    # 안도이고, 금리는 내렸는데 변동성이 살아 있으면 관망이다. 둘은 다른 얘기다.
    "move": "^MOVE",
    # 지수선물 — 브리핑을 쓰는 시각에 유일하게 살아 있는 미국 가격
    "sp500_fut": "ES=F", "nasdaq_fut": "NQ=F", "dow_fut": "YM=F", "russell_fut": "RTY=F",
    # 연방기금 금리선물 — 내재 정책금리(100 - 가격)를 계산해 인하 기대를 가늠한다
    "fedfunds_fut": "ZQ=F",
    # 코스피200 현물 — 선물(naver_futures)에는 일별 계열이 없어 기간 수익률을
    # 낼 수 없다. 선물을 이야기할 때 되짚을 기준이 여기 있어야 한다.
    "kospi200": "^KS200",
    # 한국 주식 ETF(뉴욕 상장) — 07:00 KST 에 이미 끝나 있는 「한국 주식의 마지막
    # 가격」이다. 모닝 판 「개장 전 지표」가 오늘 시초가 방향을 가늠하는 데 쓴다.
    "ewy": "EWY",
}

# 값이 「가격」이 아니라 「금리(%)」인 심볼. 기간 변화를 수익률(%)이 아니라
# bp 로 낸다. 4.20 → 4.50 은 「+7.1%」가 아니라 「+30bp」다.
YIELD_SYMBOLS = {"^TNX", "^IRX", "^FVX", "^TYX"}

# 환율 — 달러 상대 통화쌍. 원화 크로스는 여기서 받지 않고 아래에서 **계산**한다.
# 국내에서 고시하는 원/엔·원/위안·원/유로가 실제로 그렇게 만들어진다(재정환율).
# 야후에 `JPYKRW=X` 같은 직접 심볼이 있기는 하나 호가가 얇고 결측이 잦다.
YAHOO_FX = {
    "usdbrl": "BRL=X",        # 브라질 국채를 든 고객이 실제로 보는 환율
    "audusd": "AUDUSD=X",
    "usdchf": "CHF=X",        # 안전자산 쏠림을 원화와 떼어 보는 대조군
    "usdinr": "INR=X",
    "usdvnd": "VND=X",
}

# 환율 표 — (키, 한글, 영문, 계산법, 배수, 설명)
#
# 계산법이 문자열이면 `indices`/`fx_pairs` 에서 그대로 가져온다. 튜플이면
# 원/달러에서 재정환율을 만든다: ("div", x) 는 원/달러 ÷ x, ("mul", x) 는 곱한다.
# 야후가 달러당 통화로 주는 쌍(JPY=X, CNY=X, BRL=X)은 나누고, 통화당 달러로
# 주는 쌍(EURUSD=X, AUDUSD=X, GBPUSD=X)은 곱한다.
#
# 배수는 **표시 단위**다. 원/엔은 1엔이 9.4원이라 자릿수가 안 맞는다. 국내는
# 100엔당으로 고시한다. 배수는 수준값에만 곱한다 — 등락률과 기간 수익률은
# 비율이라 배수에 영향받지 않는다.
FX_ROWS = [
    ("usdkrw", "원/달러", "KRW/USD", "usdkrw", 1,
     ("수입 물가와 외국인 수급을 동시에 흔드는 단일 변수",
      "The single variable that moves import prices and foreign flows at once")),
    ("jpykrw", "원/100엔", "KRW/100JPY", ("div", "usdjpy"), 100,
     ("엔 대비 원화. 일본 여행·엔화 예금과 수출 경쟁력이 함께 걸린다",
      "Won against yen — travel, yen deposits and export competitiveness")),
    ("cnykrw", "원/위안", "KRW/CNY", ("div", "usdcny"), 1,
     ("중국 경기와 원화가 같이 움직인다. 원화의 대리 통화로 읽힌다",
      "Won tracks the yuan; the won trades as a China proxy")),
    ("eurkrw", "원/유로", "KRW/EUR", ("mul", "eurusd"), 1,
     ("유럽 펀드·유로 표시 자산의 원화 환산값",
      "Won value of European funds and euro-denominated assets")),
    ("brlkrw", "원/헤알", "KRW/BRL", ("div", "usdbrl"), 1,
     ("브라질 국채 투자의 손익을 실제로 가르는 환율. 이자보다 크게 움직인다",
      "The rate that actually decides Brazilian bond P&L — it swings more than the coupon")),
    ("audkrw", "원/호주달러", "KRW/AUD", ("mul", "audusd"), 1,
     ("호주 자원·배당 상품의 환산 기준. 원자재 값과 같이 간다",
      "Conversion base for Australian resource and dividend products; tracks commodities")),
    ("dxy", "달러인덱스", "Dollar Index", "dxy", 1,
     ("주요 6개 통화 대비 달러. 원화가 약해진 것인지 달러가 세진 것인지 가른다",
      "Dollar against six majors — separates a weak won from a strong dollar")),
    ("eurusd", "유로/달러", "EUR/USD", "eurusd", 1,
     ("달러인덱스의 절반 이상을 차지한다. 사실상 달러의 반대편",
      "Over half the dollar index — effectively the other side of the dollar")),
    ("usdjpy", "달러/엔", "USD/JPY", "usdjpy", 1,
     ("일본은행 정책과 엔 캐리 자금의 방향계",
      "Barometer for BOJ policy and yen-carry money")),
    ("usdcny", "달러/위안", "USD/CNY", "usdcny", 1,
     ("인민은행 고시가 상단을 정한다. 위안 약세는 원화 약세로 옮는다",
      "PBOC fixing caps it; yuan weakness spills into the won")),
    ("usdbrl", "달러/헤알", "USD/BRL", "usdbrl", 1,
     ("헤알 자체의 강약. 원/헤알에서 원화 몫을 걷어낸 값",
      "The real's own strength, with the won's part stripped out")),
    ("gbpusd", "파운드/달러", "GBP/USD", "gbpusd", 1,
     ("영란은행 금리 경로가 실린다", "Carries the Bank of England rate path")),
    ("usdchf", "달러/스위스프랑", "USD/CHF", "usdchf", 1,
     ("위험회피의 온도계. 프랑이 세지면 돈이 숨는 중이다",
      "Risk-off thermometer — a strong franc means money is hiding")),
    ("usdtwd", "달러/대만달러", "USD/TWD", "usdtwd", 1,
     ("반도체 수출국 통화. 원화와 가장 비슷하게 움직인다",
      "The other semiconductor exporter's currency; the closest match to the won")),
    ("usdinr", "달러/루피", "USD/INR", "usdinr", 1,
     ("인도 펀드의 환 손익", "Currency P&L on India funds")),
    ("usdvnd", "달러/동", "USD/VND", "usdvnd", 1,
     ("베트남 펀드의 환 손익", "Currency P&L on Vietnam funds")),
]

# 미국 업종 — S&P500 섹터 ETF. 국내 개장 전 어느 업종에 돈이 붙었는지 본다.
YAHOO_US_SECTORS = {
    "기술": "XLK", "금융": "XLF", "에너지": "XLE", "헬스케어": "XLV",
    "임의소비재": "XLY", "필수소비재": "XLP", "산업재": "XLI", "소재": "XLB",
    "유틸리티": "XLU", "부동산": "XLRE", "커뮤니케이션": "XLC",
}

# ── 지역별 종목 표본 ─────────────────────────────────────────────
# 지역 카드의 「오른 쪽/내린 쪽」과 종목표가 이 표본에서 나온다. 표본이 낡으면
# 지수를 실제로 움직인 종목이 빠지고 이미 작아진 종목이 남는다.
# 고르는 규칙 (2026-12-15 기준으로 다시 맞춤, 시가총액은 companiesmarketcap.com):
#   ① 그 지역 시가총액 상위 — 지수를 움직이는 종목
#   ② 국내 반도체·배터리와 직접 엮이는 종목 — 상위 밖이라도 넣는다
#   ③ 같은 성격이 겹치면 하나만 (중국 4대 은행은 둘만)
#   ④ Yahoo 일봉이 실제로 오는 심볼만 (로슈는 ROG.SW 가 안 오고 RO.SW 가 온다)
# 반년에 한 번쯤, 또는 상위 종목에 큰 상장·탈락이 있으면 다시 맞춘다.
# 새로 상장한 종목은 1개월·3개월·연초 수익률이 비는 것이 정상이다(_perf 가 생략).

# 미국 — 시총 상위 10 + 마이크론·AMD(국내 메모리·AI 칩과 직결) + TSMC ADR.
# ASML 은 유럽 표본에 있으므로 여기서 뺐다(같은 회사가 두 번 세어지지 않게).
YAHOO_US_STOCKS = {
    "애플": "AAPL", "알파벳": "GOOGL", "마이크로소프트": "MSFT",
    "엔비디아": "NVDA", "아마존": "AMZN", "스페이스X": "SPCX",
    "메타": "META", "브로드컴": "AVGO", "앤트로픽": "ANT",
    "테슬라": "TSLA", "마이크론": "MU", "AMD": "AMD", "TSMC": "TSM",
}

# 유럽(EU·영국·스위스) — 유럽 상장 시총 상위 12. 린데는 미국에만 상장이라 뺐다.
# 접미사가 거래소를 가리킨다: .DE 프랑크푸르트, .PA 파리, .AS 암스테르담,
# .L 런던, .SW 취리히, .MC 마드리드.
YAHOO_EU_STOCKS = {
    "ASML": "ASML.AS", "로슈": "RO.SW", "노바티스": "NOVN.SW",
    "아스트라제네카": "AZN.L", "로레알": "OR.PA", "HSBC": "HSBA.L",
    "네슬레": "NESN.SW", "쉘": "SHEL.L", "SAP": "SAP.DE",
    "지멘스": "SIE.DE", "LVMH": "MC.PA", "인디텍스": "ITX.MC",
}

# 일본 — 시총 상위 10 + 도쿄일렉트론(국내 장비주 비교군) + 키옥시아(낸드, 국내
# 메모리와 직결). 접미사 .T 는 도쿄증권거래소다. 통화는 엔.
YAHOO_JP_STOCKS = {
    "도요타": "7203.T", "미쓰비시UFJ": "8306.T", "소니": "6758.T",
    "히타치": "6501.T", "패스트리테일링": "9983.T", "리크루트": "6098.T",
    "미쓰이스미토모": "8316.T", "소프트뱅크그룹": "9984.T",
    "어드반테스트": "6857.T", "미쓰비시상사": "8058.T",
    "도쿄일렉트론": "8035.T", "키옥시아": "285A.T",
}

# 중화권(본토·홍콩) — 시총 상위에서 은행은 둘만 + CATL·BYD(배터리) ·
# 샤오미 · 캠브리콘(AI 칩). 창신메모리(CXMT)는 국내 D램과 직접 경쟁한다.
# 홍콩 상장은 .HK(통화 HKD), 본토는 상하이 .SS / 선전 .SZ(통화 CNY).
# 같은 회사가 양쪽에 상장된 경우가 있어 어느 시장 값인지 반드시 밝혀야 한다.
YAHOO_CN_STOCKS = {
    "중국건설은행": "0939.HK", "창신메모리": "688825.SS", "텐센트": "0700.HK",
    "중국공상은행": "1398.HK", "귀주모태": "600519.SS",
    "차이나모바일": "0941.HK", "알리바바": "9988.HK",
    "페트로차이나": "0857.HK", "CATL": "300750.SZ", "BYD": "1211.HK",
    "샤오미": "1810.HK", "캠브리콘": "688256.SS",
}

# 종목 한 줄 설명 — 표에 이름만 있으면 고객 응대에서 "이 회사가 뭐 하는 곳이냐"
# 를 매번 다시 찾게 된다. 시세와 함께 내보내 브리핑이 그대로 쓰게 한다.
# 시황이 아니라 사업 내용이다. 실적·주가 전망은 여기 넣지 않는다 —
# 그런 것은 날마다 바뀌고, 이 표는 바뀌지 않는 것만 담는다.
STOCK_NOTES = {
    # --- 국내 ---
    "삼성전자": ("메모리·파운드리·스마트폰. 코스피 시총 1위",
              "Memory, foundry and handsets; largest KOSPI constituent"),
    "SK하이닉스": ("D램·낸드. HBM 시장 선두권, 엔비디아 주요 공급사",
                "DRAM and NAND; a leader in HBM and a key Nvidia supplier"),
    "LG에너지솔루션": ("이차전지 셀. 완성차에 배터리 공급",
                  "Battery cells supplied to global automakers"),
    "삼성바이오로직스": ("바이오의약품 위탁생산(CDMO) 세계 최대급",
                   "One of the world's largest biologics CDMOs"),
    "현대차": ("완성차. 미국·인도 판매 비중이 큼",
            "Automaker with heavy exposure to the US and India"),
    "KB금융": ("은행 중심 금융지주. 금리에 실적이 직결",
             "Bank-led financial group; earnings track interest rates"),
    "한화에어로스페이스": ("항공엔진·방산. 유럽 수출 확대",
                    "Aero engines and defence; expanding European exports"),
    "삼성전기": ("MLCC·반도체 기판. 삼성전자 공급망",
              "MLCCs and semiconductor substrates; Samsung supply chain"),
    "NAVER": ("검색·커머스·핀테크. 국내 최대 인터넷 기업",
              "Search, commerce and fintech; Korea's largest internet firm"),
    "셀트리온": ("바이오시밀러. 미국·유럽 처방 확대",
              "Biosimilars, with prescriptions growing in the US and Europe"),
    "LG전자": ("가전·TV·전장. 전장(차량 부품)이 성장축",
             "Appliances, TVs and auto parts; components are the growth engine"),
    "삼성에스디에스": ("IT 서비스·물류 BPO. 그룹 시스템 통합",
                 "IT services and logistics BPO; the group's systems integrator"),
    "SK스퀘어": ("SK하이닉스를 거느린 투자지주",
               "Investment holding company; SK hynix is its main asset"),
    "LG화학": ("석유화학·첨단소재. LG에너지솔루션 최대주주",
             "Petrochemicals and advanced materials; owns most of LG Energy Solution"),
    "삼성SDI": ("이차전지 셀·전자재료. 각형 배터리 중심",
              "Battery cells and electronic materials; focused on prismatic cells"),
    "POSCO홀딩스": ("철강 + 리튬·니켈 등 이차전지 소재 지주",
                 "Steel plus a battery-materials arm (lithium, nickel)"),
    "기아": ("완성차. 현대차그룹, 미국·유럽 판매 비중이 큼",
           "Automaker in the Hyundai group; large US and European sales"),
    "현대모비스": ("자동차 부품·모듈. 현대차·기아 공급",
               "Auto parts and modules supplied to Hyundai and Kia"),
    "신한지주": ("은행 중심 금융지주. KB금융과 1·2위 다툼",
              "Bank-led financial group; vies with KB for the top spot"),
    "하나금융지주": ("은행 중심 금융지주. 외환·기업금융 강점",
                "Bank-led financial group; strong in FX and corporate banking"),
    "우리금융지주": ("은행 비중이 가장 큰 금융지주. 증권업 재진출",
                "The most bank-weighted financial group; re-entering brokerage"),
    "메리츠금융지주": ("보험·증권 통합 지주. 높은 주주환원율",
                 "Insurance and brokerage holding company; high shareholder returns"),
    "삼성생명": ("국내 최대 생명보험사. 삼성전자 지분 보유",
              "Korea's largest life insurer; holds a stake in Samsung Electronics"),
    "삼성화재": ("국내 최대 손해보험사",
              "Korea's largest non-life insurer"),
    "HD현대중공업": ("조선. LNG선·특수선 수주 잔고가 실적을 좌우",
                 "Shipbuilding; LNG and naval order backlog drives earnings"),
    "HD현대": ("HD현대그룹 지주회사. 조선·정유·건설기계·전력기기를 거느린다",
             "HD Hyundai group holding company: shipbuilding, refining, "
             "construction equipment and power systems"),
    # 2026-08-27 에 국내 종목을 42 → 55 로 늘리면서 **설명을 같이 넣지
    # 않았다.** 그래서 아래 열셋만 「핵심」 칸이 석 주 동안 비어 있었다
    # (지침 4-1절·7-7절이 경고하는 바로 그 자리다). 2026-09-20 에 채운다.
    # 사업 내용만 적는다 — 실적·목표주가·전망은 날마다 바뀌므로 넣지 않는다.
    "HD한국조선해양": ("HD현대 조선 중간지주. 삼호·미포 등 조선 계열을 묶는다",
                  "HD Hyundai's shipbuilding intermediate holding company"),
    "한화오션": ("조선·해양플랜트. 특수선(잠수함)과 LNG선",
             "Shipbuilding and offshore; naval submarines and LNG carriers"),
    "삼성중공업": ("조선·해양. FLNG 등 해양플랜트 비중이 높다",
               "Shipbuilding and offshore; a large FLNG and offshore mix"),
    "현대로템": ("철도차량·방산(K2 전차)·플랜트",
              "Rolling stock, defence (K2 tanks) and plant engineering"),
    "한미반도체": ("HBM 본딩 장비(TC본더). 메모리 후공정 장비",
               "HBM bonding equipment (TC bonders) for memory back-end"),
    "이수페타시스": ("고다층 인쇄회로기판(MLB). AI 가속기용 기판",
                "High-layer-count PCBs (MLB) used in AI accelerators"),
    "HPSP": ("고압 수소 어닐링 장비. 반도체 전공정 틈새 1위",
             "High-pressure hydrogen annealing tools for chip front-end"),
    "주성엔지니어링": ("반도체·디스플레이 증착 장비(ALD)",
                 "Deposition equipment (ALD) for chips and displays"),
    "현대건설": ("국내 대형 건설사. 원전·플랜트와 주택",
              "A major Korean builder: nuclear, plant and housing"),
    "삼성E&A": ("플랜트 설계·조달·시공(EPC). 화공·에너지 인프라",
              "Plant EPC contractor in chemicals and energy infrastructure"),
    "카카오뱅크": ("인터넷전문은행. 모바일 기반 여수신",
               "An internet-only bank; mobile deposits and lending"),
    "LG디스플레이": ("OLED 패널. 스마트폰·TV·차량용 디스플레이",
                "OLED panels for handsets, TVs and vehicles"),
    "엔씨소프트": ("리니지 계열 온라인·모바일 게임 개발사",
               "Developer of the Lineage online and mobile game series"),
    "LG이노텍": ("카메라모듈·기판소재. 애플 공급 비중이 큰 전자부품사",
              "Camera modules and substrates; a major Apple supplier"),
    "두산에너빌리티": ("발전 설비. 원전·가스터빈, SMR 기대주",
                 "Power plant equipment; nuclear, gas turbines and SMRs"),
    "카카오": ("카카오톡 기반 플랫폼·핀테크·콘텐츠",
            "KakaoTalk-based platform, fintech and content"),
    "크래프톤": ("배틀그라운드 개발사. 해외 매출 비중이 높음",
             "Maker of PUBG; most revenue comes from overseas"),
    "SK텔레콤": ("이동통신 1위. 배당 매력이 큰 방어주",
              "The largest mobile carrier; a defensive, high-dividend name"),
    "삼성물산": ("건설·상사·패션. 삼성그룹 지배구조의 정점",
              "Construction, trading and fashion; top of the Samsung ownership chain"),
    "KT&G": ("담배·홍삼. 경기와 무관한 현금창출력",
             "Tobacco and red ginseng; cash generation independent of the cycle"),
    "SK이노베이션": ("정유·석유화학 + 배터리(SK온). 유가에 연동",
                 "Refining and chemicals plus batteries (SK On); tracks crude"),
    "한국전력": ("전력 독점 공급. 요금과 연료비 차이가 실적",
              "The electricity monopoly; earnings are the tariff-fuel cost gap"),
    "HMM": ("컨테이너 해운. 운임 지수에 실적이 직결",
            "Container shipping; earnings track freight rates"),
    "알테오젠": ("피하주사 전환 기술(ALT-B4) 라이선스. 코스닥 대표주",
              "Subcutaneous-conversion technology licensing; a KOSDAQ bellwether"),
    "에코프로비엠": ("이차전지 양극재. 하이니켈 중심",
                "Cathode materials for batteries, weighted to high-nickel"),
    "에코프로": ("에코프로비엠 등을 거느린 이차전지 소재 지주",
             "Battery-materials holding company; parent of Ecopro BM"),
    "HLB": ("항암 신약(리보세라닙) 개발. 허가 이벤트에 크게 움직임",
            "Oncology drug developer; moves sharply on regulatory events"),
    "리노공업": ("반도체 검사용 프로브핀. 높은 이익률",
              "Probe pins for chip testing; very high margins"),
    "레인보우로보틱스": ("협동로봇·휴머노이드. 삼성전자가 최대주주",
                   "Collaborative robots and humanoids; Samsung is top shareholder"),
    "펄어비스": ("검은사막 개발사. 신작 붉은사막에 기대",
             "Maker of Black Desert; hopes rest on Crimson Desert"),
    "실리콘투": ("K뷰티 화장품 역직구 유통. 미국 매출 급증",
             "Cross-border distributor of K-beauty; US sales growing fast"),
    # --- 미국 ---
    "엔비디아": ("AI 가속기(GPU) 사실상 표준. HBM 최대 수요처",
              "The de facto standard in AI accelerators; largest HBM buyer"),
    "애플": ("아이폰 중심. 서비스 매출 비중 확대",
           "iPhone-centred, with a growing services mix"),
    "마이크로소프트": ("애저 클라우드·오피스. AI 인프라 대규모 투자",
                 "Azure cloud and Office; a major AI infrastructure spender"),
    "브로드컴": ("맞춤형 AI 칩(ASIC)·네트워크 반도체",
              "Custom AI silicon (ASICs) and networking chips"),
    "AMD": ("CPU·AI 가속기. 엔비디아의 대항마",
            "CPUs and AI accelerators; Nvidia's main challenger"),
    "마이크론": ("미국 유일의 대형 D램 업체. HBM에서 국내 업체와 경쟁",
              "The only large US DRAM maker; competes with Korea in HBM"),
    "TSMC": ("세계 1위 파운드리. 엔비디아·애플 칩을 위탁생산",
             "The largest foundry; makes Nvidia and Apple silicon"),
    "알파벳": ("구글 검색·유튜브·클라우드. 자체 AI 칩(TPU) 보유",
            "Google search, YouTube and cloud; builds its own TPUs"),
    "아마존": ("전자상거래 + AWS 클라우드",
            "E-commerce plus AWS cloud"),
    "메타": ("페이스북·인스타그램. AI 인프라 투자 확대",
           "Facebook and Instagram; scaling AI infrastructure"),
    "스페이스X": ("로켓 발사·스타링크 위성통신",
              "Rocket launches and Starlink satellite internet"),
    "앤트로픽": ("AI 모델 Claude 개발사",
             "Developer of the Claude AI models"),
    "테슬라": ("전기차·에너지저장. 자율주행 기대가 밸류에이션에 반영",
            "EVs and energy storage; valuation carries autonomy expectations"),
    "ASML": ("EUV 노광장비 독점. 첨단 반도체 생산의 병목",
             "Monopoly in EUV lithography; the bottleneck in leading-edge chips"),
    # --- 유럽 ---
    "SAP": ("기업용 소프트웨어(ERP). 유럽 최대 IT 기업",
            "Enterprise software (ERP); Europe's largest tech company"),
    "지멘스": ("산업 자동화·전력 설비",
            "Industrial automation and power equipment"),
    "로슈": ("스위스 제약·진단. 항암제 강세",
           "Swiss pharma and diagnostics; strong in oncology"),
    "인디텍스": ("자라(ZARA) 모회사. 세계 최대 의류 소매",
             "Owner of Zara; the world's largest fashion retailer"),
    "LVMH": ("루이비통·디올 등 명품. 중국 소비에 민감",
             "Louis Vuitton and Dior; sensitive to Chinese consumption"),
    "로레알": ("화장품 세계 1위",
            "The world's largest cosmetics group"),
    "네슬레": ("세계 최대 식품기업",
            "The world's largest food company"),
    "쉘": ("석유·가스 메이저. 유가에 연동",
          "Oil and gas major; moves with crude"),
    "아스트라제네카": ("항암제 중심 제약",
                 "Pharma, weighted to oncology"),
    "HSBC": ("아시아 비중이 큰 영국계 은행",
             "UK-listed bank with heavy Asian exposure"),
    "노바티스": ("스위스 제약. 항암·심혈관",
             "Swiss pharma; oncology and cardiovascular"),
    # --- 일본 ---
    "도요타": ("세계 판매 1위 완성차. 하이브리드 강세",
            "The world's biggest carmaker by volume; strong in hybrids"),
    "소니": ("이미지센서·게임·엔터. 스마트폰 카메라 센서 1위",
           "Image sensors, games and entertainment; leads phone camera sensors"),
    "도쿄일렉트론": ("반도체 장비. 국내 장비주의 직접 비교군",
                "Semiconductor equipment; the comparable for Korean toolmakers"),
    "어드반테스트": ("반도체 검사장비. HBM 수요에 민감",
                "Chip test equipment; sensitive to HBM demand"),
    "소프트뱅크그룹": ("투자지주. 암(Arm) 최대 주주",
                  "Investment holding company; Arm's largest shareholder"),
    "미쓰비시UFJ": ("일본 최대 금융그룹. 금리 인상 수혜",
                 "Japan's largest banking group; benefits from higher rates"),
    "패스트리테일링": ("유니클로 모회사",
                 "Owner of Uniqlo"),
    "리크루트": ("인디드(Indeed) 등 채용 플랫폼·인력 서비스",
             "Job platforms led by Indeed, plus staffing services"),
    "미쓰이스미토모": ("일본 3대 금융그룹의 하나(SMFG). 금리 인상 수혜",
                 "One of Japan's three megabanks (SMFG); benefits from higher rates"),
    "미쓰비시상사": ("일본 최대 종합상사. 자원·에너지 비중이 큼",
               "Japan's largest trading house; heavy in resources and energy"),
    "키옥시아": ("낸드 플래시 메모리. 국내 메모리 업체와 직접 경쟁",
             "NAND flash memory; competes directly with Korean memory makers"),
    "히타치": ("전력·철도·IT 인프라",
            "Power, rail and IT infrastructure"),
    # --- 중국 ---
    "텐센트": ("위챗·게임. 중국 최대 인터넷 기업",
            "WeChat and games; China's largest internet company"),
    "알리바바": ("전자상거래·클라우드",
             "E-commerce and cloud"),
    "BYD": ("전기차 판매 세계 최대급. 배터리를 자체 생산",
            "Among the world's largest EV sellers; makes its own batteries"),
    "샤오미": ("스마트폰·가전에서 전기차로 확장",
            "Phones and appliances, expanding into EVs"),
    "창신메모리": ("중국 최대 D램 업체(CXMT). 국내 D램의 직접 경쟁자",
              "China's largest DRAM maker (CXMT); a direct rival to Korean DRAM"),
    "중국공상은행": ("4대 국유은행의 하나. 자산 기준 세계 최대 은행",
                "One of the big four state banks; the world's largest bank by assets"),
    "차이나모바일": ("중국 최대 이동통신사",
                "China's largest mobile carrier"),
    "페트로차이나": ("중국 최대 석유·가스 회사. 유가에 연동",
                "China's largest oil and gas producer; moves with crude"),
    "캠브리콘": ("중국 AI 가속기 칩 설계사",
             "Chinese designer of AI accelerator chips"),
    "중국건설은행": ("4대 국유은행의 하나. 부동산 대출 비중이 큼",
                "One of the big four state banks; large property loan book"),
    "귀주모태": ("백주(마오타이) 1위. 중국 소비심리의 대표 지표",
             "The top baijiu maker; a bellwether for Chinese consumption"),
    "CATL": ("세계 1위 배터리 제조사. 국내 배터리사의 최대 경쟁자",
             "The world's largest battery maker; Korea's chief rival"),
    # --- 미국 업종 ETF (S&P500 섹터) ---
    # 「기술이 올랐다」로는 응대가 안 된다. 무엇이 들어 있는 묶음인지 적어 둔다.
    "기술": ("S&P500 기술업종(XLK). 애플·MS·엔비디아가 큰 비중",
           "S&P 500 technology (XLK); Apple, Microsoft and Nvidia dominate"),
    "금융": ("S&P500 금융업종(XLF). 은행·보험·카드. 금리와 경기에 민감",
           "S&P 500 financials (XLF); banks, insurers and card networks"),
    "에너지": ("S&P500 에너지업종(XLE). 유가에 직접 연동",
            "S&P 500 energy (XLE); moves directly with crude"),
    "헬스케어": ("S&P500 헬스케어(XLV). 제약·의료기기·보험",
              "S&P 500 health care (XLV); pharma, devices and insurers"),
    "임의소비재": ("S&P500 경기소비재(XLY). 아마존·테슬라 비중이 큼",
                "S&P 500 consumer discretionary (XLY); Amazon and Tesla heavy"),
    "필수소비재": ("S&P500 필수소비재(XLP). 식품·생활용품. 대표적 방어업종",
                "S&P 500 consumer staples (XLP); the classic defensive sector"),
    "산업재": ("S&P500 산업재(XLI). 항공·기계·운송·방산",
            "S&P 500 industrials (XLI); aerospace, machinery and transport"),
    "소재": ("S&P500 소재업종(XLB). 화학·금속. 중국 경기에 민감",
           "S&P 500 materials (XLB); chemicals and metals, China-sensitive"),
    "유틸리티": ("S&P500 유틸리티(XLU). 전력·가스. 금리 내리면 유리",
              "S&P 500 utilities (XLU); benefits when rates fall"),
    "부동산": ("S&P500 부동산·리츠(XLRE). 금리에 가장 민감한 업종",
            "S&P 500 real estate (XLRE); the most rate-sensitive sector"),
    "커뮤니케이션": ("S&P500 커뮤니케이션(XLC). 알파벳·메타·넷플릭스",
                 "S&P 500 communication services (XLC); Alphabet, Meta, Netflix"),
    # --- 국내 상장 ETF ---
    "KODEX 200": ("코스피200을 그대로 따라가는 대표 지수 ETF",
                  "The benchmark ETF tracking the KOSPI 200"),
    "TIGER 200": ("코스피200 추종. KODEX 200과 같은 지수, 운용사만 다름",
                  "Also tracks the KOSPI 200; a different manager, same index"),
    "KODEX 코스닥150": ("코스닥150 추종. 중소형·바이오 비중이 큼",
                     "Tracks the KOSDAQ 150; heavy in small caps and biotech"),
    "KODEX 레버리지": ("코스피200 일간 수익률의 2배. 변동성이 크고 장기보유에 불리",
                    "Twice the KOSPI 200's daily move; unsuited to long holding"),
    "KODEX 200선물인버스2X": ("코스피200 일간 수익률의 -2배. 하락에 베팅하는 상품",
                          "Minus twice the KOSPI 200's daily move; a bearish bet"),
    "KODEX 반도체": ("국내 반도체 종목 묶음. 삼성전자·SK하이닉스 비중이 큼",
                  "A basket of Korean chip names, led by Samsung and SK hynix"),
    "TIGER 미국S&P500": ("미국 S&P500 추종. 환헤지를 하지 않아 환율도 같이 반영",
                      "Tracks the S&P 500 unhedged, so the won-dollar rate feeds in"),
    "TIGER 미국나스닥100": ("나스닥100 추종. 미국 기술주 집중",
                        "Tracks the Nasdaq 100; concentrated in US tech"),
    "TIGER 미국필라델피아반도체나스닥": ("필라델피아 반도체지수(SOX) 추종",
                                "Tracks the Philadelphia Semiconductor Index (SOX)"),
    "TIGER 리츠부동산인프라": ("국내 리츠·인프라 묶음. 배당과 금리에 민감",
                         "Korean REITs and infrastructure; driven by yield and rates"),
    "KODEX 미국채10년선물": ("미 국채 10년 선물. 금리가 내리면 오른다",
                        "US 10-year Treasury futures; rises when yields fall"),
    "KODEX 골드선물(H)": ("국제 금 선물, 환헤지형. 금값만 따라간다",
                      "Gold futures, currency-hedged, so only bullion moves it"),
}


def attach_note(name, quote):
    """시세에 회사 한 줄 설명을 붙인다. 없으면 조용히 넘어간다."""
    note = STOCK_NOTES.get(name)
    if note and quote:
        quote["note_ko"], quote["note_en"] = note
    return quote


# 시가총액 상위 — 야후는 코스피 종목에 .KS, 코스닥에 .KQ 를 쓴다
#
# 열 종목만 담던 것을 넓혔다. 고객이 들고 있는 종목이 표에 없으면 응대할 때
# 매번 따로 찾아야 했다. 코스피 대형주에 업종을 골고루 깔고(반도체·자동차·
# 금융·화학·조선·방산·통신·유통), 코스닥 상위를 붙였다.
YAHOO_STOCKS = {
    # --- 반도체·IT ---
    "삼성전자": "005930.KS", "SK하이닉스": "000660.KS",
    "삼성전기": "009150.KS", "LG전자": "066570.KS",
    "삼성에스디에스": "018260.KS", "SK스퀘어": "402340.KS",
    # --- 이차전지·화학 ---
    "LG에너지솔루션": "373220.KS", "LG화학": "051910.KS",
    "삼성SDI": "006400.KS", "POSCO홀딩스": "005490.KS",
    # --- 바이오·제약 ---
    "삼성바이오로직스": "207940.KS", "셀트리온": "068270.KS",
    # --- 자동차 ---
    "현대차": "005380.KS", "기아": "000270.KS", "현대모비스": "012330.KS",
    # --- 금융 ---
    "KB금융": "105560.KS", "신한지주": "055550.KS",
    "하나금융지주": "086790.KS", "우리금융지주": "316140.KS",
    "메리츠금융지주": "138040.KS", "삼성생명": "032830.KS",
    "삼성화재": "000810.KS",
    # --- 조선·방산·기계·원전 ---
    "한화에어로스페이스": "012450.KS", "HD현대중공업": "329180.KS",
    "두산에너빌리티": "034020.KS",
    # 조선은 HD현대중공업 하나로는 업종을 못 읽는다 — 삼사가 서로 다른 수주
    # 잔고와 선종을 들고 있어 같은 날 방향이 갈린다.
    "HD한국조선해양": "009540.KS", "한화오션": "042660.KS",
    "삼성중공업": "010140.KS", "현대로템": "064350.KS",
    # 2026-09-18 에 조선 노사 갈등이 터졌을 때 **지주회사가 사업회사보다 더
    # 크게 빠졌는데**(HD현대 −6.52% 대 HD현대중공업 −2.02%) 표에 없어서 쓰지
    # 못했다. 파업이 그룹 전체로 번지는 국면에서는 지주사가 먼저 반응한다.
    "HD현대": "267250.KS",
    # --- 반도체 소부장 --- HBM 이 이 판의 축인데 장비·기판이 통째로 빠져 있었다.
    "한미반도체": "042700.KS", "이수페타시스": "007660.KS",
    "HPSP": "403870.KQ", "주성엔지니어링": "036930.KQ",
    # --- 건설·인프라 --- 금리 국면에서 가장 먼저 움직이는 쪽인데 없었다.
    "현대건설": "000720.KS", "삼성E&A": "028050.KS",
    # --- 인터넷·게임·통신 ---
    "카카오뱅크": "323410.KS", "LG디스플레이": "034220.KS", "엔씨소프트": "036570.KS",
    # 반도체가 오르는 날 같이 움직이는 전자부품 쪽이 비어 있었다.
    "LG이노텍": "011070.KS",
    "NAVER": "035420.KS", "카카오": "035720.KS",
    "크래프톤": "259960.KS", "SK텔레콤": "017670.KS",
    # --- 지주·소비재·에너지·운송 ---
    "삼성물산": "028260.KS", "KT&G": "033780.KS",
    "SK이노베이션": "096770.KS", "한국전력": "015760.KS",
    "HMM": "011200.KS",
    # --- 코스닥 상위 ---
    "알테오젠": "196170.KQ", "에코프로비엠": "247540.KQ",
    "에코프로": "086520.KQ", "HLB": "028300.KQ",
    "리노공업": "058470.KQ", "레인보우로보틱스": "277810.KQ",
    "펄어비스": "263750.KQ", "실리콘투": "257720.KQ",
}

# 국내 상장 ETF — 고객이 실제로 사는 물건이다. 지수·업종·해외·채권·원자재를
# 한 줄씩 깔아 「무엇을 사면 이 시황을 사는 것인지」가 표에서 바로 보이게 한다.
YAHOO_KR_ETF = {
    "KODEX 200": "069500.KS", "TIGER 200": "102110.KS",
    "KODEX 코스닥150": "229200.KS", "KODEX 레버리지": "122630.KS",
    "KODEX 200선물인버스2X": "252670.KS",
    "KODEX 반도체": "091160.KS",
    "TIGER 미국S&P500": "360750.KS", "TIGER 미국나스닥100": "133690.KS",
    "TIGER 미국필라델피아반도체나스닥": "381180.KS",
    "TIGER 리츠부동산인프라": "329200.KS",
    "KODEX 미국채10년선물": "308620.KS",
    "KODEX 골드선물(H)": "132030.KS",
}


def _get(url, data=None, headers=None, referer=None, encoding="utf-8", timeout=None):
    """finance.naver.com 계열은 EUC-KR 이므로 encoding='cp949' 로 부른다."""
    h = {"User-Agent": UA, "Accept": "*/*",
         "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.8"}
    if referer:
        h["Referer"] = referer
    if headers:
        h.update(headers)
    body = urllib.parse.urlencode(data).encode() if data else None
    req = urllib.request.Request(url, data=body, headers=h)
    with urllib.request.urlopen(req, timeout=timeout or TIMEOUT) as r:
        return r.read().decode(encoding, "replace")


_DROP_TAGS = re.compile(r"(?is)<(script|style|noscript|template)\b[^>]*>.*?</\1\s*>")
_UNCLOSED_SCRIPT = re.compile(r"(?is)<(script|style)\b[^>]*>.*")


def _text(fragment):
    """태그를 걷어내고 글자만 남긴다.

    **<script>·<style> 는 태그만 지우면 안 되고 내용째 지워야 한다.** 태그만
    지우면 자바스크립트 소스가 본문 자리에 그대로 남는다. 네이버 뉴스 기사에서
    실제로 그랬다 — 나흘 동안 기사 「본문」이 페이지 스크립트였다.
    """
    frag = _DROP_TAGS.sub(" ", fragment)
    frag = _UNCLOSED_SCRIPT.sub(" ", frag)          # 닫히지 않은 채 잘린 조각
    # 문단 구분을 살려 둔다 — 다 지우면 한 줄로 붙어 인용하기 어렵다
    frag = re.sub(r"(?i)<br\s*/?>|</(p|div|li|h\d|article|tr)\s*>", "\n", frag)
    txt = html_mod.unescape(re.sub(r"<[^>]*>", " ", frag)).replace("\xa0", " ")
    txt = re.sub(r"[ \t​]+", " ", txt)
    return re.sub(r"\n{3,}", "\n\n", txt).strip()


def _slice_tag(html, needle):
    """`needle`(예: id="dic_area") 을 품은 태그의 여는 곳부터 짝이 맞는 닫는
    곳까지 잘라낸다.

    비탐욕 정규식으로 `</div>` 까지 자르면 안 된다 — 기사 본문 안에 이미지·
    표 컨테이너가 겹겹이 들어 있어 첫 `</div>` 에서 잘려 나간다. 같은 이름의
    태그를 세어 짝을 맞춘다.
    """
    i = html.find(needle)
    if i < 0:
        return None
    start = html.rfind("<", 0, i)
    if start < 0:
        return None
    m = re.match(r"<([a-zA-Z][\w-]*)", html[start:])
    if not m:
        return None
    tag = m.group(1)
    pat = re.compile(r"(?i)<(/?)%s\b" % re.escape(tag))
    depth = 0
    for mm in pat.finditer(html, start):
        depth += -1 if mm.group(1) else 1
        if depth == 0:
            return html[start:mm.end() + html[mm.end():].find(">") + 1]
    return html[start:]                              # 닫히지 않았으면 끝까지


def _num(x):
    return round(x, 4) if isinstance(x, float) else x


def _months_before(d, n):
    """d 에서 n 개월 전 같은 날. 말일 보정(3/31 - 1개월 = 2/28)."""
    y, m = d.year, d.month - n
    while m <= 0:
        y -= 1
        m += 12
    for day in range(d.day, 0, -1):
        try:
            return date(y, m, day)
        except ValueError:
            continue
    return date(y, m, 1)


def _iso(s):
    """'2026-08-14' 문자열을 date 로. 못 읽으면 None."""
    try:
        return date(*(int(x) for x in s.split("-")))
    except (ValueError, TypeError, AttributeError):
        return None


def _perf(bars, last_close, as_bp=False):
    """기간 수익률(%) — 달력으로 되짚어 그 날 **이전의 마지막 실봉**과 견준다.

    `as_bp=True` 면 비율이 아니라 **차이(bp)** 를 낸다. 금리에 %  수익률을
    붙이면 읽을 수 없는 숫자가 된다 — 4.20% 가 4.50% 가 된 것을 「+7.1%」라고
    적으면 아무도 못 알아본다. 금리는 「+30bp」다.

    거래일 수로 세지 않는다. 휴장일이 나라마다 달라 같은 「1개월」이 시장마다
    다른 기간이 되기 때문이다. 기준일이 휴장이면 그 앞의 마지막 거래일을 쓴다.

    bars 는 (date, close) 오름차순. 되짚을 구간이 자료 범위를 벗어나면 그
    항목만 빠진다 — 상장한 지 얼마 안 된 종목에서 그렇다.
    """
    if not bars or not last_close:
        return None
    d0 = bars[-1][0]

    def ref_before(target):
        v = None
        for dt, c in bars:
            if dt <= target:
                v = c
            else:
                break
        return v

    def diff(r):
        return round((last_close - r) * 100, 1) if as_bp else round((last_close / r - 1) * 100, 2)

    out = {}
    for key, back in (("w1", lambda: d0 - timedelta(days=7)),
                      ("m1", lambda: _months_before(d0, 1)),
                      ("m3", lambda: _months_before(d0, 3)),
                      ("m6", lambda: _months_before(d0, 6)),
                      ("y1", lambda: _months_before(d0, 12))):
        r = ref_before(back())
        if r:
            out[key] = diff(r)
    r = ref_before(date(d0.year, 1, 1) - timedelta(days=1))   # 전년 마지막 거래일
    if r:
        out["ytd"] = diff(r)
    if out:
        out["unit"] = "bp" if as_bp else "%"
        out["from"] = bars[0][0].isoformat()                  # 자료가 닿는 가장 이른 날
    return out or None


def _pos1y(bars, last_close):
    """지난 1년 일봉 종가 가운데 오늘 값의 자리(백분위).

    브리핑 「위험 신호판」이 쓴다 — VIX 25 가 높은지 낮은지는 숫자만 봐서는
    모른다. 지난 1년 종가 중 오늘보다 낮거나 같은 날의 비율(%)을 낸다.
    표본(n)과 구간(lo·hi·from)을 함께 실어 화면이 「지난 1년 N거래일 중」이라고
    정직하게 적게 한다. 1년이 다 차지 않으면(n<200) 싣지 않는다.
    """
    if not bars or last_close is None:
        return None
    d0 = bars[-1][0]
    start = _months_before(d0, 12)
    win = [c for dt, c in bars if dt > start and c is not None]
    if len(win) < 200:
        return None
    below = sum(1 for c in win if c <= last_close)
    return {"pct": round(below / len(win) * 100, 1), "n": len(win),
            "lo": _num(min(win)), "hi": _num(max(win)),
            "from": next(dt for dt, c in bars if dt > start).isoformat()}


def yahoo_quote(symbol):
    """일봉 2개를 받아 종가·전일대비·OHLC·거래량을 만든다.

    **마지막 봉의 종가가 비어 있어도 그 날을 버리지 않는다.** 지수 심볼은
    장이 끝난 뒤에도 일봉 종가가 한동안 `null` 로 오고 마감가는 `meta` 에만
    실린다. 8월 11일 아침에 ^KS11 ^KQ11 ^N225 ^HSI 000001.SS ^TWII ^BSESN
    ^AXJO ^STOXX 가 **전부** 그랬고, 같은 거래소의 개별 종목(005930.KS,
    7203.T, 600519.SS)은 멀쩡했다. 빈 봉을 건너뛰면 8월 7일 값을 8월 10일
    값으로 읽게 된다 — 실제로 그렇게 나갔다.

    그래서 마지막 봉이 비었고 `meta` 가 **같은 날** 장을 마쳤다고 하면
    `regularMarketPrice` 를 종가로 쓴다. 날짜가 어긋나면(아직 열리지 않은
    날의 빈 봉) 종전대로 마지막 실봉으로 물러선다.

    빈 봉인지 견주는 **날짜 비교만** 거래소 현지로 한다. 유럽은 취리히
    17:30 마감이 KST 로 다음 날 00:30 이라, KST 로 비교하면 같은 날인데도
    어긋난 것으로 보인다. 내보내는 `date` 는 종전대로 KST 다 — 지수는 두
    기준이 어차피 같고, 환율은 다르기 때문이다. `KRW=X` 는 거래소가
    Europe/London 인 24시간 시세라 마지막 봉이 **진행 중인 호가**인데,
    현지 기준으로 적으면 그 호가가 전날 마감인 것처럼 보인다.
    """
    url = ("https://query1.finance.yahoo.com/v8/finance/chart/"
           + urllib.parse.quote(symbol) + "?range=2y&interval=1d")
    j = json.loads(_get(url))
    res = j["chart"]["result"][0]
    meta = res["meta"]
    q = res["indicators"]["quote"][0]
    ts = res["timestamp"]

    off = meta.get("gmtoffset")
    ex_tz = timezone(timedelta(seconds=off)) if isinstance(off, int) else KST

    def day(t):                       # 내보내는 날짜 — KST
        return datetime.fromtimestamp(t, KST).strftime("%Y-%m-%d")

    def day_ex(t):                    # 빈 봉 대조용 날짜 — 거래소 현지
        return datetime.fromtimestamp(t, ex_tz).strftime("%Y-%m-%d")

    have = [i for i, c in enumerate(q["close"]) if c is not None]      # 실봉
    tail = len(ts) - 1                                                  # 마지막 봉
    rmt, rmp = meta.get("regularMarketTime"), meta.get("regularMarketPrice")

    # 마지막 봉이 비었는데 meta 가 그 날 마감을 들고 있는가
    from_meta = (tail >= 0 and q["close"][tail] is None
                 and rmt and rmp is not None and day_ex(ts[tail]) == day_ex(rmt))

    if from_meta:
        last = tail
        close = rmp
        prev_close = (q["close"][have[-1]] if have else meta.get("chartPreviousClose"))
        # 빈 봉은 OHLC 도 비어 있는 일이 많다. meta 에 있으면 그것을 쓴다.
        o = q["open"][last] if q["open"][last] is not None else meta.get("regularMarketOpen")
        hi = q["high"][last] if q["high"][last] is not None else meta.get("regularMarketDayHigh")
        lo = q["low"][last] if q["low"][last] is not None else meta.get("regularMarketDayLow")
        vol = q["volume"][last] if q["volume"][last] is not None else meta.get("regularMarketVolume")
    else:
        if not have:
            raise ValueError("no close data")
        last = have[-1]
        prev = have[-2] if len(have) > 1 else None
        close = q["close"][last]
        prev_close = q["close"][prev] if prev is not None else meta.get("chartPreviousClose")
        o, hi, lo, vol = (q["open"][last], q["high"][last],
                          q["low"][last], q["volume"][last])

    change = close - prev_close if prev_close else None
    out = {
        "symbol": symbol,
        "date": day(ts[last]),
        "close": _num(close),
        "open": _num(o),
        "high": _num(hi),
        "low": _num(lo),
        "volume": vol,
        "prev_close": _num(prev_close),
        "change": _num(change),
        "change_pct": _num(change / prev_close * 100) if prev_close else None,
        "currency": meta.get("currency"),
    }
    if from_meta:
        # 브리핑 검증 노트에서 구분할 수 있게 남긴다
        out["quote_basis"] = "meta.regularMarketPrice (일봉 종가 미기재)"

    # 기간 수익률 — 2년치 일봉에서 계산해 요약만 싣는다(원본 계열은 싣지 않는다)
    bars = [(datetime.fromtimestamp(ts[i], ex_tz).date(), q["close"][i]) for i in have]
    if from_meta:
        bars.append((datetime.fromtimestamp(ts[last], ex_tz).date(), close))
    perf = _perf(bars, close, as_bp=symbol in YIELD_SYMBOLS)
    if perf:
        out["perf"] = perf
    pos = _pos1y(bars, close)
    if pos:
        out["pos1y"] = pos
    if symbol in YIELD_SYMBOLS:
        out["quote_kind"] = "yield_pct"    # 값 자체가 % 다. 등락은 bp 로 읽는다.
        if change is not None:
            out["change_bp"] = round(change * 100, 1)
    return out


def naver_sectors():
    """업종별 등락률 — **모바일 JSON API 가 1순위**, 옛 화면이 물러설 자리.

    2026-09-10 에 `sise_group.naver` 도 React 앱으로 바뀌어 표가 사라졌다.
    `m.stock.naver.com/api/stocks/industry?page=1&pageSize=100` 이 같은 업종
    79 개를 JSON 으로 준다 — 이름·등락률·상승/하락 종목 수까지 함께 온다
    (2026-09-11 08:15 탐색에서 응답을 받아 확인했다).

    **개장 전에는 등락률이 전부 "0.00" 으로 온다.** 진행 중인 장을 주기
    때문이다. 그것을 그대로 실으면 전날 업종이 0 으로 덮이므로, 전부 0 이면
    받지 않은 것으로 보고 예외를 낸다 — 빈 것과 영은 다르다.
    """
    try:
        return _naver_sectors_api()
    except Exception as api_err:                                  # noqa: BLE001
        try:
            return _naver_sectors_html()
        except Exception:                                         # noqa: BLE001
            raise api_err


def _naver_sectors_api():
    url = "https://m.stock.naver.com/api/stocks/industry?page=1&pageSize=100"
    j = json.loads(_get(url, referer="https://m.stock.naver.com/"))
    out = []
    for g in j.get("groups") or []:
        name = (g.get("name") or "").strip()
        try:
            pct = float(str(g.get("changeRate")).replace(",", ""))
        except (TypeError, ValueError):
            continue
        if not name:
            continue
        row = {"name": name, "change_pct": pct, "source_url": url}
        for a, b in (("riseCount", "advancing"), ("fallCount", "declining"),
                     ("steadyCount", "unchanged"), ("totalCount", "total")):
            if isinstance(g.get(a), int):
                row[b] = g[a]
        out.append(row)
    if not out:
        raise ValueError("업종 행을 찾지 못함 (API)")
    if not any(r["change_pct"] for r in out):
        raise ValueError("업종 등락률이 전부 0 — 개장 전 응답이다(%d개)" % len(out))
    out.sort(key=lambda d: d["change_pct"], reverse=True)
    return out


def _naver_sectors_html():
    """옛 화면(EUC-KR HTML). 2026-09-10 부터 비어 있지만 되돌아올 수 있다."""
    s = _get("https://finance.naver.com/sise/sise_group.naver?type=upjong",
             referer="https://finance.naver.com/", encoding="cp949")
    out = []
    for row in re.findall(r"<tr>(.*?)</tr>", s, re.S):
        m = re.search(r"sise_group_detail[^>]*>(.*?)</a>", row, re.S)
        if not m:
            continue
        pct = re.search(r"([+\-]?\d+\.\d+)%", row)
        if not pct:
            continue
        out.append({"name": _text(m.group(1)), "change_pct": float(pct.group(1))})
    if not out:
        raise ValueError("업종 행을 찾지 못함")
    out.sort(key=lambda d: d["change_pct"], reverse=True)
    return out


def _investor_urls(now, back=0):
    """bizdate 없이 부르면 표 껍데기(1.6KB)만 오므로 날짜를 붙여 부른다.

    한 번 부르면 **열 줄**만 온다. 더 거슬러 올라가려면 bizdate 를 뒤로 옮겨
    다시 불러야 한다 — `back` 이 그 일수다.
    """
    base = "https://finance.naver.com/sise/investorDealTrendDay.naver"
    days = [(now - timedelta(days=back + i)).strftime("%Y%m%d") for i in range(0, 5)]
    return ["%s?bizdate=%s&sosok=" % (base, d) for d in days]


# 투자자 구분값. **짐작하지 않고 수집기가 이미 가진 값과 대조해 확정했다**
# (2026-09-18, 다섯 거래일 × 세 항목이 원 단위까지 일치).
#
#   개인   = 8000
#   외국인 = 9000 + 9001(기타외국인)   ← 9000 만 쓰면 하루 수십억씩 어긋난다
#   기관계 = 1000 금융투자 · 2000 보험 · 3000 투신 · 3100 사모
#            · 4000 은행 · 5000 기타금융 · 6000 연기금
#
# **7000·7100 은 기타법인이라 기관계에 넣지 않는다.** 7100 은 2026-09-17 에
# +1조 7,046억으로 기관계(+2,480억)보다 훨씬 컸다 — 잘못 더하면 수급 해석이
# 통째로 뒤집힌다.
INV_RETAIL = ("8000",)
INV_FOREIGN = ("9000", "9001")
INV_INST = ("1000", "2000", "3000", "3100", "4000", "5000", "6000")
INV_PENSION = ("6000",)
INV_CORP = ("7000", "7100")

TREND_DAILY = "https://stock.naver.com/api/domestic/market/trend/daily"


def naver_investors_api(now, market="KOSPI", days=30, dump_dir=None):
    """**투자자별 매매동향을 화면이 쓰는 그 API 에서 받는다.** 1순위.

    2026-09-18 아침에 옛 화면(`investorDealTrendDay.naver`)이 **HTTP 410
    (Gone)** 으로 끊겼다 — 「없어졌다」는 뜻이라 일시적 오류가 아니다.
    2026-09-10 개편으로 상한가 화면이 끊겼을 때와 같은 일이고, 같은 방법으로
    찾았다: 브라우저로 화면을 열어 오가는 요청을 그대로 적었다
    (`scripts/probe_daily_xhr.mjs` → `scripts/probe_daily_api.py`).

    옛 화면은 한 번에 **열 줄**만 줘서 bizdate 를 2주씩 옮겨 세 번 불러야
    했는데, 이 API 는 **한 번에 서른 줄**을 준다(총 5,357일치). 부르는 횟수가
    셋에서 하나로 줄었다.

    값은 **원 단위**로 오므로 억원으로 바꾼다 — 판과 지침이 모두 억원이다.
    """
    url = ("%s?tradeType=KRX&marketType=%s&bizdate=%s&startIdx=0&pageSize=%d"
           % (TREND_DAILY, market, now.strftime("%Y%m%d"), days))
    j = json.loads(_get(url, referer="https://stock.naver.com/",
                        headers={"Accept": "application/json"}))
    rows = j.get("content") or []
    if dump_dir:
        os.makedirs(dump_dir, exist_ok=True)
        with open(os.path.join(dump_dir, "investors_api_%s.json" % market.lower()),
                  "w", encoding="utf-8") as f:
            json.dump(rows[:3], f, ensure_ascii=False, indent=1)
    out = []
    for r in rows:
        amt = {x.get("investorGubun"): x.get("diffValue")
               for x in (r.get("netAmounts") or [])}

        def s(codes):
            """원 → 억원. 한 코드라도 없으면 **0 으로 때우지 않고 None 을 낸다.**"""
            got = [amt.get(c) for c in codes]
            if any(v is None for v in got):
                return None
            return round(sum(float(v) for v in got) / 1e8)

        b = str(r.get("bizdate") or "")
        if len(b) != 8:
            continue
        out.append({
            "date": "%s.%s.%s" % (b[2:4], b[4:6], b[6:8]),   # 옛 형식과 맞춘다
            "retail": s(INV_RETAIL),
            "foreign": s(INV_FOREIGN),
            "institution": s(INV_INST),
            # 기관 안쪽과 기타법인 — 2026-12-09 사용자 요청으로 더한다.
            # 연기금(6000)은 기관계에 **이미 들어 있는** 일부다. 따로 더하지 않는다.
            # 기타법인(7000+7100)은 기관계 **밖**이다 — 개인+외국인+기관+기타법인 ≈ 0.
            "pension": s(INV_PENSION),
            "corp": s(INV_CORP),
            "fin_invest": s(("1000",)),
            "trust": s(("3000",)),
            "private_eq": s(("3100",)),
            "insurance": s(("2000",)),
            "bank": s(("4000",)),
            "other_fin": s(("5000",)),
            "unit": "억원",
            "source_url": url,
        })
    if not out:
        raise ValueError("투자자별 API 가 빈 목록을 줬다 (%s)" % url[-60:])
    out.sort(key=lambda r: r["date"], reverse=True)
    return out


def naver_investors(now, dump_dir=None):
    """투자자별 매매동향 — 개인/외국인/기관 순매수, 단위 억원.

    **API 가 1순위, 옛 화면 긁기가 2순위**다. 옛 화면은 2026-09-18 부터 410
    이라 지금은 실패하지만, API 가 또 바뀌는 날 두 실패를 함께 보여 주는
    쪽이 한 줄짜리 오류보다 낫다.
    """
    try:
        return naver_investors_api(now, "KOSPI", 30, dump_dir)
    except Exception as e:                                    # noqa: BLE001
        _api_err = "api -> %s: %s" % (type(e).__name__, str(e)[:80])
    try:
        return _naver_investors_legacy(now, dump_dir)
    except Exception as e:                                    # noqa: BLE001
        raise ValueError("%s | legacy -> %s: %s"
                         % (_api_err, type(e).__name__, str(e)[:80]))


def _naver_investors_legacy(now, dump_dir=None):
    """옛 화면 긁기(2026-09-18 부터 410). 화면 한 장에 **열 줄**만 나오므로
    bizdate 를 2주씩 뒤로 옮겨 세 번 부르고 날짜로 합친다.
    """
    seen, merged = set(), []
    for back in (0, 14, 28):
        try:
            for r in _naver_investors_page(now, dump_dir, back):
                if r["date"] not in seen:
                    seen.add(r["date"])
                    merged.append(r)
        except Exception as e:                                # noqa: BLE001
            if not merged:
                raise
            merged[0].setdefault("partial", str(e)[:80])
    merged.sort(key=lambda r: r["date"], reverse=True)
    return merged


def _naver_investors_page(now, dump_dir=None, back=0):
    """투자자별 매매동향 한 장(열 줄).

    페이지 구조가 바뀌면 파싱이 빗나가므로, 실패 시 원본 HTML을 남겨
    다음 실행 때 무엇을 봐야 하는지 알 수 있게 한다.
    """
    errors = []
    for n_url, url in enumerate(_investor_urls(now, back)):
        try:
            s = _get(url, referer="https://finance.naver.com/sise/", encoding="cp949")
        except Exception as e:                                # noqa: BLE001
            errors.append("%s -> %s" % (url.split("?")[0][-32:], e))
            continue

        out = []
        for row in re.findall(r"<tr[^>]*>(.*?)</tr>", s, re.S):
            cells = [c for c in
                     (_text(c) for c in re.findall(r"<td[^>]*>(.*?)</td>", row, re.S)) if c]
            if len(cells) < 4:
                continue
            # 첫 칸이 날짜인 행만 (YY.MM.DD 또는 YYYY.MM.DD)
            if not re.match(r"^\d{2,4}\.\d{2}\.\d{2}$", cells[0]):
                continue

            def n(x):
                x = x.replace(",", "").replace("+", "").strip()
                try:
                    return int(x)
                except ValueError:
                    return None

            vals = [n(c) for c in cells[1:4]]
            if all(v is None for v in vals):
                continue
            out.append({"date": cells[0], "retail": vals[0],
                        "foreign": vals[1], "institution": vals[2],
                        "unit": "억원", "source_url": url})
        if out:
            return out
        errors.append("%s -> 날짜 행 없음(%d bytes)" % (url.split("?")[0][-32:], len(s)))
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            fn = os.path.join(dump_dir, "investors_%d_try%d.html" % (back, n_url))
            with open(fn, "w", encoding="utf-8") as f:
                f.write(s[:400000])
    raise ValueError(" | ".join(errors))



def _first_int(text, label, window=40):
    """라벨 뒤 window 글자 안에서 첫 정수를 뽑는다. 마크업이 아니라 텍스트를 본다."""
    i = text.find(label)
    if i < 0:
        return None
    m = re.search(r"([\d][\d,]*)", text[i + len(label): i + len(label) + window])
    return int(m.group(1).replace(",", "")) if m else None


def _first_float(text, label, window=40):
    i = text.find(label)
    if i < 0:
        return None
    m = re.search(r"([\d]+\.[\d]+)", text[i + len(label): i + len(label) + window])
    return float(m.group(1)) if m else None


def _signed(text, label):
    """라벨 뒤에서 부호 있는 정수를 뽑는다. 예: '외국인 -8,651 억'."""
    m = re.search(re.escape(label) + r"\s*([+\-\u2212]?[\d,]+)", text)
    if not m:
        return None
    v = m.group(1).replace(",", "").replace("\u2212", "-").lstrip("+")
    try:
        return int(v)
    except ValueError:
        return None


def _rate(text, *label_words):
    """공백이 들쭉날쭉한 라벨을 느슨하게 찾아 실수를 뽑는다."""
    pat = r"\s*".join(re.escape(w) for w in label_words) + r"\s*([\d,]+\.[\d]+)"
    m = re.search(pat, text)
    return float(m.group(1).replace(",", "")) if m else None


def naver_market_api(code, dump_dir=None):
    """지수 한 장을 **모바일 JSON API** 에서 뽑는다 — 새 1순위.

    2026-09-10 에 `sise_index.naver` 가 React 앱으로 바뀌면서 서버가 그리던
    표가 사라졌다. 118KB 를 받아도 안에 「상승」 「하락」 같은 말이 한 번도
    나오지 않고 종가조차 없다 — 숫자를 화면에서 나중에 불러온다. 그래서
    긁기로는 더 못 얻는다. 같은 날 업종·환율·금리·자금동향·뉴스도 함께
    깨졌고, 살아남은 것은 표를 그대로 내려 주는 옛 화면들뿐이다.

    선물에서 이미 쓰던 `m.stock.naver.com/api/index/<코드>/integration` 이
    같은 자료를 JSON 으로 준다. 선물 응답에는 `upDownStockInfo` 와
    `programTrendInfo` 가 null 로 들어 있는데, 이름 그대로라면 지수 쪽에서는
    등락 종목 수와 프로그램 매매가 여기 담긴다. `dealTrendInfo` 가 코스피
    현물에서도 나온다는 것은 `naver_futures` 주석에 이미 대조해 둔 사실이다.

    **응답 모양을 세션에서 확인하지 못했다**(사내 정책상 네이버에 직접 붙지
    못한다). 그래서 키 이름을 여러 갈래로 받아 보고, 무엇 하나라도 못 읽으면
    응답 전체를 `dump_dir` 에 남긴다 — 다음 실행 때 그 파일을 보고 고치면
    된다. 못 읽어도 예외를 내므로 호출 쪽이 옛 긁기로 물러설 수 있다.
    """
    url = "https://m.stock.naver.com/api/index/%s/integration" % code
    j = json.loads(_get(url, referer="https://m.stock.naver.com/"))

    def n(x):
        if x is None:
            return None
        try:
            return float(re.sub(r"[^\d.\-]", "", str(x).replace("−", "-")))
        except ValueError:
            return None

    def pick(d, *names):
        """이름이 어느 쪽으로 붙었는지 모르므로 여러 갈래로 찾는다."""
        for nm in names:
            if isinstance(d, dict) and d.get(nm) is not None:
                return d[nm]
        return None

    out = {"source_url": url, "unit": "억원"}

    ud = j.get("upDownStockInfo") or {}
    breadth = {}
    # 이름은 **짐작이 아니라 실제 응답으로 확정**했다(2026-09-11 08:15 탐색).
    #   upDownStockInfo = {upperCount, riseCount, lowerCount, fallCount, steadyCount}
    # 옛 짐작(risingCount·upCount…)은 하나도 맞지 않아 breadth 가 통째로 비었다.
    for key, names in (("limit_up", ("upperCount", "upperLimitCount", "limitUpCount")),
                       ("advancing", ("riseCount", "risingCount", "upCount")),
                       ("unchanged", ("steadyCount", "unchangedCount", "unchanged")),
                       ("declining", ("fallCount", "fallingCount", "downCount")),
                       ("limit_down", ("lowerCount", "lowerLimitCount", "limitDownCount"))):
        v = n(pick(ud, *names))
        if v is not None:
            breadth[key] = int(v)
    if breadth:
        out["breadth"] = breadth

    # **개장 전에는 이 API 가 「오늘 장」을 0 으로 준다.** 2026-09-11 08:15 응답이
    # bizdate=20260911 에 등락·수급·프로그램을 전부 "0" 으로 줬다. 그대로 저장하면
    # 전날 마감이 0 으로 덮여 판이 「아무도 사지 않은 날」이 된다.
    # **전부 0 인 묶음은 싣지 않는다** — 비어 있는 것과 영은 다르다.
    if breadth and not any(breadth.values()):
        out.pop("breadth", None)

    dt = j.get("dealTrendInfo") or {}
    if dt.get("bizdate"):
        out["bizdate"] = str(dt["bizdate"])          # 어느 장의 값인지 밝혀 둔다
    flows = {}
    for key, names in (("retail", ("personalValue",)), ("foreign", ("foreignValue",)),
                       ("institution", ("institutionalValue",))):
        v = n(pick(dt, *names))
        if v is not None:
            flows[key] = v
    if flows and any(flows.values()):
        out["investor_flows"] = flows

    pt = j.get("programTrendInfo") or {}
    program = {}
    # programTrendInfo = {indexDifferenceReal(차익), indexBiDifferenceReal(비차익),
    #                     indexTotalReal(전체)} — 같은 탐색에서 확정했다.
    for key, names in (("arb", ("indexDifferenceReal", "arbitrageValue")),
                       ("non_arb", ("indexBiDifferenceReal", "nonArbitrageValue")),
                       ("total", ("indexTotalReal", "totalValue"))):
        v = n(pick(pt, *names))
        if v is not None:
            program[key] = v
    if program and any(program.values()):
        out["program_trading"] = program

    info = {t.get("code"): t.get("value") for t in j.get("totalInfos") or []}
    hi, lo = n(info.get("highPrice")), n(info.get("lowPrice"))
    if hi and lo:
        out["intraday"] = {"high": hi, "low": lo}
    y_hi, y_lo = n(info.get("highPriceOf52Weeks")), n(info.get("lowPriceOf52Weeks"))
    if y_hi and y_lo:
        out["fifty_two_week"] = {"high": y_hi, "low": y_lo}

    # 등락 종목 수의 «상승·하락» 이 이 판의 핵심이다. 둘 중 하나라도 못 읽으면
    # 키 이름을 잘못 짚은 것이므로 **응답을 통째로 남긴다.** 2026-09-11 08:05
    # 실행이 그랬다 — 호출은 성공(OK)했는데 breadth 가 {'unchanged': 0} 하나뿐이라
    # 이름을 고칠 단서가 남지 않았다. 그때 조용히 넘어가면 다음 실행도 똑같이
    # 비어서 나온다.
    #
    # 다만 **예외를 내지는 않는다.** 52주 고저처럼 제대로 읽힌 것이 함께 있고,
    # 옛 긁기(2순위)는 이미 죽어서 물러설 자리가 없기 때문이다. 얻은 만큼 낸다.
    thin = out.get("breadth", {}).get("advancing") is None or \
        out.get("breadth", {}).get("declining") is None
    if thin and dump_dir:
        os.makedirs(dump_dir, exist_ok=True)
        with open(os.path.join(dump_dir, "index_api_%s.json" % code), "w",
                  encoding="utf-8") as f:
            json.dump(j, f, ensure_ascii=False, indent=1)
    if len(out) <= 2:
        raise ValueError("API 응답에서 아무것도 못 찾음 — 키 %s%s"
                         % (sorted(j.keys()), " (덤프함)" if dump_dir else ""))
    return out


def naver_market_page(code, dump_dir=None):
    """sise_index.naver 한 장에서 네 가지를 한 번에 뽑는다. **옛 방식(2순위).**

    2026-09-10 부터 이 화면이 React 앱으로 바뀌어 아무것도 안 나온다.
    되돌아올 수도 있으므로 물러설 자리로 남겨 둔다 — `naver_market_api` 를
    먼저 부르고, 그것이 실패했을 때만 이쪽으로 온다.

    등락 종목 수, 투자자별 매매동향, 프로그램 매매동향, 장중 고저.
    code 는 KOSPI 또는 KOSDAQ.
    """
    url = "https://finance.naver.com/sise/sise_index.naver?code=%s" % code
    s = _get(url, referer="https://finance.naver.com/sise/", encoding="cp949")
    t = re.sub(r"\s+", " ", _text(s))

    breadth = {}
    for label, key in (("상한종목수", "limit_up"), ("상승종목수", "advancing"),
                       ("보합종목수", "unchanged"), ("하락종목수", "declining"),
                       ("하한종목수", "limit_down")):
        v = _signed(t, label)
        if v is not None:
            breadth[key] = v

    flows = {}
    if "투자자별 매매동향" in t:
        seg = t[t.index("투자자별 매매동향"):]
        for label, key in (("개인", "retail"), ("외국인", "foreign"),
                           ("기관", "institution")):
            v = _signed(seg, label)
            if v is not None:
                flows[key] = v

    program = {}
    if "프로그램 매매동향" in t:
        pseg = t[t.index("프로그램 매매동향"):]
        # '차익' 은 '비차익' 의 일부이므로 앞에 '비' 가 없는 경우만 잡는다
        m = re.search(r"(?<!비)차익\s*([+\-\u2212]?[\d,]+)", pseg)
        if m:
            program["arb"] = int(m.group(1).replace(",", "").replace("\u2212", "-").lstrip("+"))
        for label, key in (("비차익", "non_arb"), ("전체", "total")):
            v = _signed(pseg, label)
            if v is not None:
                program[key] = v

    out = {"source_url": url, "unit": "억원"}
    if breadth:
        out["breadth"] = breadth
    if flows:
        out["investor_flows"] = flows
    if program:
        out["program_trading"] = program
    hi, lo = _rate(t, "장중최고"), _rate(t, "장중최저")
    if hi and lo:
        out["intraday"] = {"high": hi, "low": lo}
    y_hi, y_lo = _rate(t, "52주최고"), _rate(t, "52주최저")
    if y_hi and y_lo:
        out["fifty_two_week"] = {"high": y_hi, "low": y_lo}

    if len(out) <= 2:
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "market_%s.html" % code), "w",
                      encoding="utf-8") as f:
                f.write(s[:400000])
        raise ValueError("아무 항목도 못 찾음 (%d bytes)" % len(s))
    return out


BOND_LABELS = (
    (("CD금리", "(91일)"), "cd91"),
    (("콜", "금리"), "call"),
    (("국고채", "(3년)"), "ktb3y"),
    (("회사채", "(3년)"), "corp3y"),
    (("COFIX", "잔액"), "cofix_balance"),
    (("COFIX", "신규취급액"), "cofix_new"),
)
KTB10Y_URLS = [
    "https://finance.naver.com/marketindex/interestDetail.naver?marketindexCd=IRR_GOVT10Y",
    "https://kr.investing.com/rates-bonds/south-korea-10-year-bond-yield",
]


def naver_rates(dump_dir=None):
    """국내 시장금리 &mdash; **새 API 가 1순위**(2026-09-11 확정).

    네이버 시장지표가 Next.js 로 바뀌어 옛 표가 사라졌다. 묶음의 nlog 이름표가
    COFIX 를 `DMINTE`(국내금리) 아래 두는 것을 보고 분류명을 짚어,
    `stock.naver.com/api/securityService/marketindex/majors/domesticInterest`
    에서 **콜&middot;CD&middot;COFIX 셋(신규취급액&middot;잔액&middot;신잔액)** 을 받는다.
    국고채는 여기 없고 한국은행 ECOS(`rates_ecos`)가 이미 채운다.
    """
    try:
        api = ("https://stock.naver.com/api/securityService/marketindex/majors"
               "/domesticInterest")
        j = json.loads(_get(api, referer="https://stock.naver.com/market/marketindex",
                            headers={"Accept": "application/json"}))
        # 이름 → 우리 열쇠. 네이버 표기가 조금 바뀌어도 걸리게 넉넉히 본다.
        NAMES = (("콜", "call"), ("CD", "cd91"),
                 ("COFIX 신잔액", "cofix_new_balance"),
                 ("COFIX 신규", "cofix_new"), ("COFIX 잔액", "cofix_balance"))
        out, seen = {}, []
        for it in j if isinstance(j, list) else []:
            nm = (it.get("name") or "").strip()
            seen.append(nm)
            try:
                v = float(str(it.get("closePrice")).replace(",", ""))
            except (TypeError, ValueError):
                continue
            for word, key in NAMES:
                if word in nm and key not in out and 0 < v < 20:
                    out[key] = v
                    break
        if out:
            out["source_url"] = api
            out["unit"] = "%"
            out["items"] = seen          # 눈으로 대조할 수 있게 이름을 그대로 남긴다
            return _rates_add_ktb10y(out, dump_dir)
        raise ValueError("국내금리 API 에서 이름을 못 맞춤 — %s" % seen)
    except Exception as api_err:                                  # noqa: BLE001
        try:
            return _naver_rates_html(dump_dir)
        except Exception:                                         # noqa: BLE001
            raise api_err


def _naver_rates_html(dump_dir=None):
    """옛 시장지표 화면. 2026-09-10 부터 비어 있지만 물러설 자리로 남긴다."""
    url = "https://finance.naver.com/marketindex/"
    s = _get(url, referer="https://finance.naver.com/", encoding="cp949")
    t = re.sub(r"\s+", " ", _text(s))
    out = {}
    for words, key in BOND_LABELS:
        v = _rate(t, *words)
        if v is not None and 0 < v < 20:
            out[key] = v
    if not out:
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "rates.html"), "w", encoding="utf-8") as f:
                f.write(s[:400000])
        raise ValueError("금리 라벨 없음 (%d bytes)" % len(s))
    out["source_url"] = url
    out["unit"] = "%"

    return _rates_add_ktb10y(out, dump_dir)


def _rates_add_ktb10y(out, dump_dir=None):
    # 국고채 10년은 이 표에 없다. 후보를 따로 시도하고 실패해도 넘어간다.
    for n, u10 in enumerate(KTB10Y_URLS):
        try:
            s10 = _get(u10, referer="https://finance.naver.com/marketindex/",
                       encoding="cp949" if "naver" in u10 else "utf-8")
        except Exception as e:                                # noqa: BLE001
            out.setdefault("ktb10y_errors", []).append("%s -> %s" % (u10[-34:], e))
            continue
        t10 = re.sub(r"\s+", " ", _text(s10))
        v = _rate(t10, "국고채", "(10년)") or _rate(t10, "10년")
        if v and 0 < v < 20:
            out["ktb10y"] = v
            out["ktb10y_source"] = u10
            break
        out.setdefault("ktb10y_errors", []).append(
            "%s -> 값 없음(%d bytes)" % (u10[-34:], len(s10)))
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "ktb10y_try%d.html" % n), "w",
                      encoding="utf-8") as f:
                f.write(s10[:300000])
    return out


def krx_limit_names(kind, trdDd, dump_dir=None):
    """**상한가·하한가 종목명을 KRX 전종목 시세에서 추려 낸다.** 새 1순위.

    네이버 상한가 화면은 2026-09-10 개편 뒤 React 셸만 준다. 그래서 거래소
    원본으로 옮겼다 &mdash; KRX 에는 「상한가」 전용 표가 따로 없지만
    **전종목 시세에 등락률이 있으므로 거기서 골라내면 된다.**

    2026-09-14 탐색에서 이 경로가 **403 이 아니라 400** 을 돌려준 것이
    실마리였다. 러너 IP 가 막힌 것이 아니라 **`trdDd` 에 오늘(개장 전)을
    넣어서** 자료가 없었던 것이다. 직전 거래일을 넣어야 한다.
    (`krx:futures_investors` 의 403 은 OTP 경로라 사정이 다르다.)

    국내 가격제한폭은 ±30% 이고 호가 단위 때문에 정확히 30.00 이 되지는
    않는다. **29% 를 문턱으로 잡고, 찾은 개수를 등락 종목 수와 대조할 수
    있도록 함께 돌려준다** &mdash; 두 값이 어긋나면 판에 그 사실을 적는다.
    """
    want_up = kind == "upper"
    rows = krx_json("dbms/MDC/STAT/standard/MDCSTAT01501",
                    mktId="ALL", trdDd=trdDd, share="1", money="1")
    if dump_dir:
        os.makedirs(dump_dir, exist_ok=True)
        with open(os.path.join(dump_dir, "krx_allstocks_%s.json" % trdDd),
                  "w", encoding="utf-8") as f:
            json.dump(rows[:40], f, ensure_ascii=False, indent=1)
    names = []
    for r in rows:
        rt = _num(r.get("FLUC_RT"))
        if rt is None:
            continue
        if (rt >= 29.0) if want_up else (rt <= -29.0):
            code = (r.get("ISU_SRT_CD") or "").strip()
            name = _text(r.get("ISU_ABBRV") or "")
            if code and name:
                names.append({"code": code, "name": name,
                              "change_pct": rt,
                              "market": _text(r.get("MKT_NM") or "")})
    if not rows:
        raise ValueError("KRX 전종목 시세가 비었다 (trdDd=%s)" % trdDd)
    names.sort(key=lambda x: -abs(x["change_pct"]))
    return {"names": names[:40], "count": len(names), "date": trdDd,
            "source_url": "https://data.krx.co.kr (전종목 시세 MDCSTAT01501)",
            "basis": "전종목 등락률에서 %s29% 문턱으로 골라냈다 — 상한가 전용 표가 "
                     "따로 없다. 개수는 등락 종목 수와 대조하십시오"
                     % ("+" if want_up else "&minus;"),
            "note": None if names else "해당 종목 없음"}


def _is_next_shell(body):
    """받아 온 것이 값이 아니라 **React 셸**인지 가린다.

    개편된 네이버 화면은 표 대신 빈 껍데기를 내려보내고 값은 브라우저가
    나중에 API 로 채운다. 껍데기도 100KB 를 넘으므로 **크기로는 가릴 수
    없다** — 안에 `_next/static` 이나 `self.__next_f` 가 있는지로 본다.
    """
    return "_next/static" in body or "self.__next_f" in body


LIMIT_URLS = {
    "upper": ["https://finance.naver.com/sise/sise_upper.naver"],
    "lower": ["https://finance.naver.com/sise/sise_lower.naver"],
}

# 개편된 화면이 **실제로 부르는** 주소. 짐작이 아니라 브라우저로 보고 적었다
# (scripts/probe_limit_xhr.mjs · 2026-09-14 10:09 KST 관찰).
LIMIT_API = "https://stock.naver.com/api/domestic/market/stock/default"

# 네이버가 쓰는 등락 구분. 1 상한 · 2 상승 · 3 보합 · 4 하한 · 5 하락.
LIMIT_GB = {"upper": "1", "lower": "4"}
LIMIT_SOSOK = {"0": "코스피", "1": "코스닥"}


def _limit_num(x):
    """이 API 는 값을 **문자열로** 준다("30.0", "11310"). 숫자로 돌린다.

    `_num` 은 float 만 다듬고 문자열은 그대로 흘려보내므로, 그것에 맡기면
    등락률이 판까지 `"30.0"` 인 채로 실려 가 셈이 어긋난다.
    """
    try:
        return round(float(str(x).replace(",", "")), 4)
    except (TypeError, ValueError):
        return None


def naver_limit_api(kind, dump_dir=None):
    """**상한가·하한가 종목명을 화면이 쓰는 그 API 에서 받는다.** 1순위.

    2026-09-10 개편 뒤 옛 화면(`sise_upper.naver`)은 React 셸만 준다. 주소를
    다섯 바퀴 찍어 맞히려다 전부 빗나간 끝에 브라우저로 열어 오가는 요청을
    관찰했고, 화면이 부르는 것이 이 주소임을 **눈으로 확인했다**.

        .../market/stock/default?tradeType=KRX&marketType=ALL
            &orderType=up|down&startIdx=0&pageSize=100

    주의할 점 둘.

    **① 이 API 는 상한가만 주지 않는다.** 등락률로 정렬한 전체 목록이다
    (관찰 당시 100건 중 상한가는 여섯). 그래서 `upDownGb` 로 걸러야 한다 —
    등락률에 문턱을 두고 재는 것보다 낫다. 가격제한폭은 호가 단위 때문에
    정확히 30.00 이 되지 않아(29.81, 29.9 …) 문턱은 늘 어림이지만, 이 값은
    거래소가 매긴 구분이라 어림이 아니다.

    **② 정렬이 내림차순이라 상한가는 맨 앞에 몰린다.** 한 쪽(100건) 끝까지
    상한가면 다음 쪽이 더 있다는 뜻이므로 이어서 받는다. 상한가가 100개를
    넘는 날은 드물지만, 드물다고 빠뜨리면 그날의 판이 틀린다.
    """
    gb = LIMIT_GB[kind]
    order = "up" if kind == "upper" else "down"
    ref = ("https://stock.naver.com/market/stock/kr/stocklist/"
           + ("upper" if kind == "upper" else "lower"))
    names, seen, scanned, pages, status = [], set(), 0, [], None
    for page in range(4):                       # 400건이면 어느 날이든 넉넉하다
        url = ("%s?tradeType=KRX&marketType=ALL&orderType=%s"
               "&startIdx=%d&pageSize=100" % (LIMIT_API, order, page * 100))
        rows = json.loads(_get(url, referer=ref,
                               headers={"Accept": "application/json"}))
        if dump_dir and page == 0:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "limit_api_%s.json" % kind),
                      "w", encoding="utf-8") as f:
                json.dump(rows[:20], f, ensure_ascii=False, indent=1)
        if not isinstance(rows, list):
            raise ValueError("%s -> 목록이 아니다(%s)" % (url[-40:], type(rows)))
        pages.append(url)
        if not rows:
            break
        scanned += len(rows)
        # **이 명단이 장중 실시간인지 전 거래일 마감인지 적어 둔다.**
        # 수집은 개장 전(07:30)에도 돌고 장중에도 돈다. 같은 API 가 두 때에
        # 다른 것을 주므로, 판에 「오늘 상한가」라고 쓸지 「어제 상한가」라고
        # 쓸지는 이 표시를 보고 갈라야 한다.
        if status is None and rows:
            status = {"market_status": str(rows[0].get("marketStatus") or ""),
                      "session": str(rows[0].get("tradingSessionType") or "")}
        hit = 0
        for r in rows:
            if str(r.get("upDownGb") or "") != gb:
                continue
            code = str(r.get("itemcode") or "").strip()
            name = _text(str(r.get("itemname") or ""))
            if not (code and name) or code in seen:
                continue
            seen.add(code)
            hit += 1
            names.append({
                "code": code, "name": name,
                "change_pct": _limit_num(r.get("prevChangeRate")),
                "price": _limit_num(r.get("nowPrice")),
                "market": LIMIT_SOSOK.get(str(r.get("sosok") or ""), ""),
                # 며칠째 연달아 붙었는지. 판에서 「사흘째 상한가」를 쓸 수 있다.
                "continual": _limit_num(r.get("continualUpperLimit")),
            })
        # 이 쪽이 끝까지 상한가가 아니면 다음 쪽에는 더 없다(내림차순이므로).
        if hit < len(rows):
            break
    return {"names": names[:40], "count": len(names), "scanned": scanned,
            "source_url": pages[0] if pages else LIMIT_API,
            "market_status": (status or {}).get("market_status"),
            "session": (status or {}).get("session"),
            "basis": "화면이 부르는 API 에서 upDownGb=%s(%s) 로 골라냈다 — "
                     "등락률 문턱이 아니라 거래소가 매긴 구분이다"
                     % (gb, "상한" if kind == "upper" else "하한"),
            "note": None if names else "해당 종목 없음"}


def naver_limit_names(kind, dump_dir=None):
    """상한가·하한가 종목명. kind 는 'upper' 또는 'lower'.

    **API 가 1순위, 옛 화면 긁기가 2순위**다. 옛 화면은 개편 뒤 셸만 주므로
    지금은 거의 실패하지만, API 가 또 바뀌는 날 두 실패를 함께 보여 주는 쪽이
    한 줄짜리 오류보다 낫다.
    """
    errors = []
    try:
        return naver_limit_api(kind, dump_dir)
    except Exception as e:                                    # noqa: BLE001
        errors.append("api -> %s: %s" % (type(e).__name__, e))
    for n, url in enumerate(LIMIT_URLS[kind]):
        try:
            s = _get(url, referer="https://finance.naver.com/sise/", encoding="cp949")
        except Exception as e:                                # noqa: BLE001
            errors.append("%s -> %s" % (url[-24:], e))
            continue
        names, seen = [], set()
        for m in re.finditer(r'/item/main\.naver\?code=(\d{6})"[^>]*>([^<]+)</a>', s):
            code, name = m.group(1), _text(m.group(2))
            if name and code not in seen:
                seen.add(code)
                names.append({"code": code, "name": name})
        if names:
            return {"names": names[:40], "count": len(names), "source_url": url}
        # **크기로 「빈 날」과 「깨진 페이지」를 가르면 안 된다.** 2026-09-10
        # 개편 뒤 이 화면은 React 셸만 118KB 로 내려온다. 20,000 바이트를
        # 넘으므로 옛 규칙은 그것을 「해당 종목 없음」으로 읽었고, 등락 종목
        # 수가 상한가 열둘을 말하는 날에도 `ok: True · count: 0` 이 나갔다.
        # **실패를 없음으로 보고하는 것이 못 받는 것보다 나쁘다.**
        if _is_next_shell(s):
            errors.append("%s -> Next.js 셸만 옴(%d bytes) — 표가 없다"
                          % (url[-24:], len(s)))
        elif "코스피" in s and "코스닥" in s and len(s) > 20000:
            # 옛 화면이 온전히 내려왔는데 링크가 없으면 그날은 정말로 없다.
            return {"names": [], "count": 0, "source_url": url,
                    "note": "해당 종목 없음"}
        else:
            errors.append("%s -> 종목 링크 없음(%d bytes)" % (url[-24:], len(s)))
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "limit_%s_try%d.html" % (kind, n)), "w",
                      encoding="utf-8") as f:
                f.write(s[:300000])
    raise ValueError(" | ".join(errors))


def yahoo_intraday_at(symbol, target_date, hhmm="15:30"):
    """KST 특정 시각의 5분봉 종가. 유가·금의 '국내 마감 시점' 값을 만든다."""
    url = ("https://query1.finance.yahoo.com/v8/finance/chart/"
           + urllib.parse.quote(symbol) + "?range=5d&interval=5m")
    j = json.loads(_get(url))
    res = j["chart"]["result"][0]
    q = res["indicators"]["quote"][0]
    ts = res["timestamp"]
    hh, mm = (int(x) for x in hhmm.split(":"))
    best, best_gap = None, None
    for i, t in enumerate(ts):
        if q["close"][i] is None:
            continue
        dt = datetime.fromtimestamp(t, KST)
        if dt.strftime("%Y-%m-%d") != target_date:
            continue
        gap = abs((dt.hour * 60 + dt.minute) - (hh * 60 + mm))
        if best_gap is None or gap < best_gap:
            best, best_gap = (dt, q["close"][i]), gap
    if best is None or best_gap > 30:
        raise ValueError("%s: %s %s 부근 5분봉 없음" % (symbol, target_date, hhmm))
    return {"symbol": symbol, "at_kst": best[0].strftime("%Y-%m-%d %H:%M"),
            "close": _num(best[1]), "minutes_off": best_gap}


def naver_usdkrw():
    """원/달러 **매매기준율**. 2026-09-11 부터 새 API 가 1순위."""
    try:
        url = "https://stock.naver.com/api/securityService/marketindex/majors/exchange"
        j = json.loads(_get(url, referer="https://stock.naver.com/market/marketindex",
                            headers={"Accept": "application/json"}))
        for it in j if isinstance(j, list) else []:
            if it.get("reutersCode") == "FX_USDKRW" or "USD" in (it.get("name") or ""):
                v = float(str(it.get("closePrice")).replace(",", ""))
                return {"rate": v, "source_url": url, "note": "매매기준율"}
        raise ValueError("환율 목록에 USD 가 없음")
    except Exception:                                             # noqa: BLE001
        return _naver_usdkrw_html()


def _naver_usdkrw_html():
    """네이버 시장지표의 미국 USD 매매기준율 — 원/달러 두 번째 출처."""
    s = _get("https://finance.naver.com/marketindex/",
             referer="https://finance.naver.com/", encoding="cp949")
    t = re.sub(r"\s+", " ", _text(s))
    m = re.search(r"미국\s*USD\s*([\d,]+\.[\d]+)", t)
    if not m:
        raise ValueError("미국 USD 라벨 없음 (%d bytes)" % len(s))
    return {"rate": float(m.group(1).replace(",", "")),
            "source_url": "https://finance.naver.com/marketindex/",
            "note": "매매기준율"}


# 샘플 인증키는 **호출당 10건**까지다. ecos.bok.or.kr 에서 무료 인증키를 받아
# ECOS_API_KEY 로 넣으면 한 번에 다 온다 — 그러면 국내 금리 기간 변화를 월평균이
# 아니라 일별 실측으로 낼 수 있다.
ECOS_KEY = (os.environ.get("ECOS_API_KEY") or "").strip() or "sample"
ECOS_ROWS = 10 if ECOS_KEY == "sample" else 900


def _ecos_url(service, tail, start=1, rows=None):
    rows = rows or ECOS_ROWS
    return ("https://ecos.bok.or.kr/api/%s/%s/json/kr/%d/%d/%s"
            % (service, ECOS_KEY, start, start + rows - 1, tail))


def _ecos_at(code, target, span=16):
    """`target` 그 날 **이전의 마지막 실측 금리**를 한 번의 호출로 받는다.

    817Y002 는 일별 계열만 있다 — 월별(M)로 부르면 빈 응답이 온다. 그리고
    샘플 인증키는 호출당 10건이라 2년치를 한꺼번에 받을 수 없다. 그래서
    기준일마다 짧은 창(기본 16일)을 따로 부른다. 창 안의 마지막 값이 곧
    그 시점의 금리다 — 월평균이 아니라 **일별 실측**이다.
    """
    tail = "817Y002/D/%s/%s/%s" % ((target - timedelta(days=span)).strftime("%Y%m%d"),
                                   target.strftime("%Y%m%d"), code)
    url = _ecos_url("StatisticSearch", tail, rows=10)
    for attempt in (0, 1):                    # ECOS 는 자주 끊긴다. 한 번은 다시 본다.
        try:
            j = json.loads(_get(url, timeout=30))
            break
        except Exception:                                          # noqa: BLE001
            if attempt:
                raise
            time.sleep(2)
    rows = (j.get("StatisticSearch", {}) or {}).get("row", [])
    for r in reversed(rows):
        try:
            return float(r["DATA_VALUE"])
        except (KeyError, ValueError, TypeError):
            continue
    return None


def _ecos_targets(d0):
    """되짚을 기준일. 달력으로 센다(4-3절과 같다). 1주는 여기 없다 — 이미
    받아 둔 10영업일 계열에서 공짜로 뽑는다."""
    return {"m1": _months_before(d0, 1), "m3": _months_before(d0, 3),
            "m6": _months_before(d0, 6), "y1": _months_before(d0, 12),
            "ytd": date(d0.year, 1, 1) - timedelta(days=1)}


def _ecos_perf_bulk(code, now, spot):
    """정식 인증키가 있을 때 — **한 번의 호출**로 13개월치를 받아 모든 구간을
    그 안에서 뽑는다. 샘플 키(호출당 10행)로는 못 하는 방식이라 갈라 둔다."""
    d0 = now.date()
    start = _months_before(d0, 13)
    tail = "817Y002/D/%s/%s/%s" % (start.strftime("%Y%m%d"), d0.strftime("%Y%m%d"), code)
    j = json.loads(_get(_ecos_url("StatisticSearch", tail, rows=900), timeout=60))
    bars = []
    for r in (j.get("StatisticSearch", {}) or {}).get("row", []):
        t = str(r.get("TIME") or "")
        try:
            bars.append((date(int(t[:4]), int(t[4:6]), int(t[6:8])),
                         float(r["DATA_VALUE"])))
        except (KeyError, ValueError, TypeError):
            continue
    bars.sort()
    if len(bars) < 3:
        return None
    p = _perf(bars, spot, as_bp=True)
    if p:
        p["basis"] = "일별 실측 대비 (한국은행 ECOS 817Y002, 13개월 일괄)"
    return p


def _ecos_perf(code, now, spot, wants=None):
    """국내 금리의 기간 변화(bp). 되짚는 기준은 달력이다(4-3절과 같다).

    `wants` 로 어느 구간을 되짚을지 줄일 수 있다 — 샘플 인증키에서는 구간
    하나가 곧 호출 하나라, 계열이 늘면 예산을 나눠 써야 한다.
    """
    d0 = now.date()
    tg = _ecos_targets(d0)
    keys = tuple(wants) if wants is not None else tuple(tg)
    out = {}
    for key in keys:
        target = tg.get(key)
        if target is None:
            continue
        try:
            v = _ecos_at(code, target)
        except Exception:                                      # noqa: BLE001
            continue
        if v:
            out[key] = round((spot - v) * 100, 1)
    if out:
        out["unit"] = "bp"
        out["basis"] = "일별 실측 대비 (한국은행 ECOS 817Y002)"
    return out or None


def ecos_rates(now, dump_dir=None):
    """한국은행 ECOS 일별 시장금리(817Y002).

    샘플 인증키는 호출당 10건까지만 허용한다. 그래서 항목 목록을 먼저 받아
    국고채 계열 코드를 찾은 뒤, 항목별로 최근 10영업일을 따로 부른다.
    """
    end = now.strftime("%Y%m%d")
    start = (now - timedelta(days=12)).strftime("%Y%m%d")

    # 1) 항목 코드 목록
    items = {}
    try:
        j = json.loads(_get(_ecos_url("StatisticItemList", "817Y002", rows=100),
                            timeout=60))
        for row in (j.get("StatisticItemList", {}) or {}).get("row", []):
            items[row.get("ITEM_NAME", "")] = row.get("ITEM_CODE", "")
    except Exception as e:                                    # noqa: BLE001
        items = {}
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "ecos_items_err.txt"), "w",
                      encoding="utf-8") as f:
                f.write(str(e))

    # 목록에서 못 찾으면 널리 쓰이는 코드를 후보로 쓴다.
    #
    # 010320000 은 AA- 가 아니라 BBB- 다. 예전에 이 코드를 "회사채(3년,AA-)" 로
    # 적어 뒀는데, ECOS 가 돌려주는 항목명은 "회사채(3년, BBB-)" 이고 값도
    # 10.246% 로 네이버의 AA-(4.44%)와 6%p 가까이 벌어진다. 라벨만 믿고 쓰면
    # 브리핑에 "회사채 AA- 10.25%" 가 나간다. AA- 는 코드를 확신할 수 없으므로
    # 후보값 없이 항목목록에서만 찾고, 못 찾으면 조용히 빼는 대신 오류로 남긴다
    # (네이버 rates_kr.corp3y 가 AA- 를 채우고 있다).
    wanted = {"ktb1y": ("국고채(1년)", "010190000"),
              "ktb3y": ("국고채(3년)", "010200000"),
              "ktb5y": ("국고채(5년)", "010200001"),
              "ktb10y": ("국고채(10년)", "010210000"),
              # 키 이름을 `corp3y` 로 두면 네이버의 `rates_kr.corp3y`(AA-,
              # 4.54%)와 같은 이름이 되어, 브리핑이 10.356% 를 「회사채 3년」
              # 으로 적을 수 있다. 등급을 이름에 박아 헷갈릴 수 없게 한다.
              "corp3y_bbb": ("회사채(3년,BBB-)", "010320000"),
              "corp3y_aa": ("회사채(3년,AA-)", None),
              "cd91": ("CD(91일)", "010502000")}

    def _norm(t):
        """항목명 비교용 — ECOS 는 "회사채(3년, BBB-)" 처럼 공백을 섞어 준다."""
        return (t or "").replace(" ", "")

    out, tried, errs = {}, {}, []
    for key, (name, fallback) in wanted.items():
        head, grade = name.split("(")[0], _norm(name.split("(")[1].rstrip(")"))
        code = next((c for n, c in items.items()
                     if head in n and grade in _norm(n)), fallback)
        if code is None:
            errs.append("%s -> 항목목록에서 %s 를 찾지 못했다" % (key, name))
            continue
        url = _ecos_url("StatisticSearch",
                        "817Y002/D/%s/%s/%s" % (start, end, code))
        tried[key] = code
        try:
            j = json.loads(_get(url, timeout=60))
        except Exception as e:                                # noqa: BLE001
            errs.append("%s(%s) -> %s" % (key, code, e))
            continue
        rows = (j.get("StatisticSearch", {}) or {}).get("row", [])
        if not rows:
            errs.append("%s(%s) -> %s" % (key, code,
                        json.dumps(j, ensure_ascii=False)[:160]))
            continue
        last = rows[-1]
        # 코드가 기대한 항목을 돌려줬는지 확인한다. 등급이 다른 계열을 받아
        # 놓고 라벨만 우리 것으로 붙이면 틀린 값이 조용히 브리핑까지 간다.
        if grade and grade not in _norm(last.get("ITEM_NAME1")):
            errs.append("%s(%s) -> 항목명 불일치: 기대 %s, 응답 %s"
                        % (key, code, grade, last.get("ITEM_NAME1")))
            continue
        try:
            # 전 거래일 값도 같이 남긴다. 모닝 브리핑은 지난 거래일을 다루므로
            # 최신치만 있으면 "묵은 값"으로 적을 수밖에 없다.
            series = []
            for r in rows:
                try:
                    series.append({"date": r.get("TIME"),
                                   "value": float(r["DATA_VALUE"])})
                except (KeyError, ValueError, TypeError):
                    continue
            out[key] = {"value": float(last["DATA_VALUE"]),
                        "date": last.get("TIME"),
                        "item": last.get("ITEM_NAME1"), "code": code,
                        "series": series[-10:]}
        except (KeyError, ValueError, TypeError):
            continue

    # 기간 변화(bp). 예전에는 ktb3y·ktb10y **두 가지만** 되짚었다. 샘플
    # 인증키가 호출당 10행이라 기준일마다 따로 불러야 했고, 여섯 계열을 다
    # 하면 서른 번이 되어 ECOS 가 끊겼기 때문이다. 그 결과 브리핑의 국고채
    # 1년·5년, 회사채, CD 91일에는 기간 변화 칸이 늘 비어 있었다.
    #
    # 이제 두 갈래로 나눈다.
    #  · 정식 인증키(ECOS_API_KEY)가 있으면 계열당 **한 번**에 13개월치를 받아
    #    모든 구간을 그 안에서 뽑는다 — 여섯 번이면 끝이고 구간도 다 채운다.
    #  · 샘플 키면 1주는 이미 받아 둔 10영업일 계열에서 **공짜로** 뽑고(여섯
    #    계열 전부), 나머지 구간은 호출 예산 안에서 되짚는다.
    full = ECOS_KEY != "sample"
    budget = [40 if full else 22]                 # 남은 호출 수. 0 이 되면 멈춘다.
    for key in ("ktb3y", "ktb10y", "ktb1y", "ktb5y", "corp3y_bbb", "cd91"):
        if key not in out or key not in tried:
            continue
        spot = out[key]["value"]
        ser = out[key].get("series") or []
        p = None
        if full:
            try:
                budget[0] -= 1
                p = _ecos_perf_bulk(tried[key], now, spot)
            except Exception as e:                            # noqa: BLE001
                errs.append("%s 기간변화(일괄) -> %s" % (key, str(e)[:60]))
        if p is None:
            # 앞의 둘은 브리핑이 늘 인용하므로 여섯 구간을 다 되짚고, 나머지
            # 넷은 실제로 싣는 세 구간만 본다. 예산이 마르면 1주만 남는다.
            wants = ("m1", "m3", "m6", "y1", "ytd") if key in ("ktb3y", "ktb10y") \
                else ("m1", "m3", "ytd")
            wants = wants[:max(0, budget[0])]
            budget[0] -= len(wants)
            try:
                p = _ecos_perf(tried[key], now, spot, wants=wants) if wants else None
            except Exception as e:                            # noqa: BLE001
                errs.append("%s 기간변화 -> %s" % (key, str(e)[:60]))
                p = None
        # 1주는 받아 둔 10영업일 계열에서 바로 뽑는다(추가 호출 없음).
        # 되짚기가 통째로 실패해도 이것만은 여섯 계열 모두에 붙는다.
        if len(ser) >= 6:
            p = p or {"unit": "bp", "basis": "일별 실측 대비 (한국은행 ECOS 817Y002)"}
            p.setdefault("w1", round((spot - ser[-6]["value"]) * 100, 1))
        if p:
            out[key]["perf"] = p
        else:
            errs.append("%s 기간변화 -> 되짚은 값이 하나도 없다" % key)

    if errs:
        out["notes"] = errs[:12]          # 성공해도 무엇이 빠졌는지는 남긴다
    if not out:
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "ecos_debug.json"), "w",
                      encoding="utf-8") as f:
                json.dump({"items_found": items, "codes_tried": tried,
                           "errors": errs}, f, ensure_ascii=False, indent=2)
        raise ValueError("ECOS 실패 (항목목록 %d건) — %s" % (len(items), " | ".join(errs)[:400]))
    out["source"] = "한국은행 ECOS 817Y002 (샘플 인증키)"
    return out


def krx_futures_investors(now, dump_dir=None):
    """선물 투자자별 거래실적 — KRX OTP 발급 후 CSV 내려받는 정식 경로."""
    d = now.strftime("%Y%m%d")
    gen = "http://data.krx.co.kr/comm/fileDn/GenerateOTP/generate.cmd"
    dl = "http://data.krx.co.kr/comm/fileDn/download_csv/download.cmd"
    ref = "http://data.krx.co.kr/contents/MDC/MDI/mainChart/index.cmd"
    params = {"locale": "ko_KR", "trdDd": d, "prodId": "KRDRVFUK2I",
              "mktTpCd": "T", "share": "1", "money": "1", "csvxls_isNo": "false",
              "name": "fileDown", "url": "dbms/MDC/STAT/standard/MDCSTAT12502"}
    otp = _get(gen + "?" + urllib.parse.urlencode(params), referer=ref).strip()
    if not otp or "<" in otp[:20]:
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "krx_otp.txt"), "w", encoding="utf-8") as f:
                f.write(otp[:20000])
        raise ValueError("OTP 발급 실패 (%d bytes)" % len(otp))
    csv = _get(dl, data={"code": otp}, referer=ref, encoding="cp949")
    rows = [r for r in csv.splitlines() if r.strip()]
    if len(rows) < 2:
        raise ValueError("CSV 행 없음 (%d bytes)" % len(csv))
    return {"header": rows[0], "rows": rows[1:20], "trdDd": d}


def naver_money_flow(dump_dir=None):
    """증시자금동향 — 고객예탁금·신용잔고·펀드 설정액.

    반대매매 금액은 이 표에 없다(금투협 통계 소관). 신용잔고는 결제일 기준이라
    당일 종가 대비 하루이틀 늦게 실린다. 그래서 날짜를 값과 같이 돌려준다.
    """
    try:
        return _money_flow_api()
    except Exception as api_err:                                  # noqa: BLE001
        try:
            return _money_flow_html(dump_dir)
        except Exception:                                         # noqa: BLE001
            raise api_err


def _money_flow_api():
    """증시자금동향 — **새 API**(2026-09-11 확정).

    stock.naver.com/api/domestic/market/trendDeposit 가 20영업일치를 준다.
    `*Diff` 는 **부호가 살아 있는 증감**이라 그대로 `*_delta` 로 쓴다 —
    옛 화면이 주던 `*_chg` 는 부호 없는 절대값이라 감소를 증가로 읽었다.
    단위는 억원으로 옛 표와 같다.
    """
    url = ("https://stock.naver.com/api/domestic/market/trendDeposit"
           "?startIdx=0&pageSize=20")
    j = json.loads(_get(url, referer="https://stock.naver.com/market/stock/kr/deposit",
                        headers={"Accept": "application/json"}))
    rows = j.get("content") or []
    if not rows:
        raise ValueError("증시자금동향 API 가 행을 주지 않음")

    def f(x):
        try:
            return float(str(x).replace(",", ""))
        except (TypeError, ValueError):
            return None

    series = []
    for r in rows:
        bd = str(r.get("bizdate") or "")
        if len(bd) != 8:
            continue
        series.append({
            "date": "%s-%s-%s" % (bd[:4], bd[4:6], bd[6:]),
            "deposit": f(r.get("customerDeposit")),
            "deposit_chg": f(r.get("customerDepositDiffAbs")),
            "deposit_delta": f(r.get("customerDepositDiff")),
            "credit_balance": f(r.get("creditLoan")),
            "credit_chg": f(r.get("creditLoanDiffAbs")),
            "credit_balance_delta": f(r.get("creditLoanDiff")),
            "fund_equity": f(r.get("beneficiaryCertificateStock")),
            "fund_equity_delta": f(r.get("beneficiaryCertificateStockDiff")),
            "fund_mixed": f(r.get("beneficiaryCertificateMixing")),
            "fund_mixed_delta": f(r.get("beneficiaryCertificateMixingDiff")),
            "fund_bond": f(r.get("beneficiaryCertificateBond")),
            "fund_bond_delta": f(r.get("beneficiaryCertificateBondDiff")),
        })
    if not series:
        raise ValueError("증시자금동향 API 응답에 쓸 행이 없음")
    return {"latest": dict(series[0]), "series": series, "unit": "억원",
            "source_url": url,
            "columns": ["고객예탁금", "신용잔고", "주식형펀드", "채권형펀드"],
            "note": "증감은 원천이 주는 **부호 있는 값**(*Diff)을 그대로 쓴다.",
            "delta_note": "*_delta 는 부호 있는 증감, *_chg 는 절대값이다.",
            "missing": "반대매매·미수금은 이 원천에 없다(금투협 소관)"}


def _money_flow_html(dump_dir=None):
    """옛 화면(EUC-KR). 2026-09-10 부터 비어 있지만 물러설 자리로 남긴다."""
    html = _get("https://finance.naver.com/sise/sise_deposit.naver", encoding="cp949")
    tbl = re.search(r"(?is)<table[^>]*>(?:(?!</table>).)*?증시자금동향.*?</table>", html)
    if not tbl:
        tbl = re.search(r"(?is)<table.*?</table>", html)
    rows = []
    for tr in re.findall(r"(?is)<tr[^>]*>.*?</tr>", tbl.group(0) if tbl else html):
        cells = []
        for c in re.findall(r"(?is)<t[dh][^>]*>(.*?)</t[dh]>", tr):
            c = re.sub(r"&nbsp;?", " ", re.sub(r"(?s)<[^>]+>", " ", c))
            cells.append(re.sub(r"\s+", " ", c).strip())
        if len(cells) >= 11 and re.match(r"^\d\d\.\d\d\.\d\d$", cells[0]):
            rows.append(cells)
    if not rows:
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "deposit.html"), "w", encoding="utf-8") as f:
                f.write(html[:400000])
        raise ValueError("증시자금동향 행 없음 (%d bytes)" % len(html))

    def n(x):
        try:
            return float(x.replace(",", ""))
        except ValueError:
            return None

    # 열 이름을 읽어 **이름으로** 담는다. 자리번호로 담으면 네이버가 열을 하나
    # 끼워 넣는 순간 「주식형펀드」 자리에 미수금이 들어와도 아무도 모른다.
    # 읽어 낸 이름은 그대로 내보내 눈으로 대조할 수 있게 한다.
    head = []
    for tr in re.findall(r"(?is)<tr[^>]*>.*?</tr>", tbl.group(0) if tbl else html):
        hs = [re.sub(r"\s+", " ", _text(c)).strip()
              for c in re.findall(r"(?is)<th[^>]*>(.*?)</th>", tr)]
        if len(hs) >= 4:
            head = hs
            break

    # **자리번호로 담는다.** 이름으로 담으려다 한 번 틀렸다 — 이 표의 머리는
    # 두 줄짜리 묶음머리(날짜 | 고객예탁금 | 신용잔고 | 펀드)라, 이름이 붙은
    # 열과 실제 값 칸의 자리가 다르다. 이름만 보고 매기면 신용잔고 자리에
    # 예탁금 전일대비가 들어온다(실제로 들어왔다).
    #
    # 읽어 낸 머리행은 진단용으로 그대로 내보낸다. 「미수금」이 여기 없다는
    # 것이 곧 이 원천에 미수금이 없다는 증거다.
    series = []
    for r in rows[:20]:
        y, m, d = r[0].split(".")
        series.append({
            "date": "20%s-%s-%s" % (y, m, d),
            "deposit": n(r[1]), "deposit_chg": n(r[2]),          # 고객예탁금
            "credit_balance": n(r[3]), "credit_chg": n(r[4]),    # 신용잔고
            "fund_equity": n(r[5]), "fund_mixed": n(r[7]), "fund_bond": n(r[9]),
        })

    # 자리배치가 밀렸는지 값으로 잡는다. 예탁금은 조 단위(수십만 억원)이고
    # 신용잔고는 그보다 한 자리 작다. 신용잔고가 예탁금 증감과 같으면 밀린 것이다.
    s0 = series[0]
    if s0.get("credit_balance") is not None and s0["credit_balance"] == s0.get("deposit_chg"):
        raise ValueError("증시자금동향 열이 밀렸다 — 머리행 %s" % head)
    # 네이버 표의 「전일대비」(*_chg) 는 **부호가 없는 절대값**이다. 줄어든 날에도
    # 양수로 실려, 그대로 옮기면 감소가 증가로 나간다 — 8월 13일 판에서 예탁금
    # 3조 4,884억 「감소」를 「+34,884 증가」로 내보냈다. 값끼리 빼서 부호를 만든다.
    for i, r in enumerate(series):
        nxt = series[i + 1] if i + 1 < len(series) else None
        if not nxt:
            continue
        for base in ("deposit", "credit_balance", "margin_due",
                     "fund_equity", "fund_mixed", "fund_bond"):
            a, b = r.get(base), nxt.get(base)
            if a is not None and b is not None:
                r[base + "_delta"] = round(a - b, 1)

    return {"unit": "억원", "latest": series[0], "series": series,
            "columns": head,
            "source_url": "https://finance.naver.com/sise/sise_deposit.naver",
            "note": "신용잔고는 결제일 기준이라 종가일보다 1~2영업일 늦게 반영된다",
            "delta_note": "*_chg 는 네이버가 준 **절대값**이라 부호가 없다. 증감은 반드시 "
                          "*_delta (앞뒤 값의 차) 를 쓸 것",
            "missing": "미수금·반대매매는 이 표에 없다. 머리행이 날짜/고객예탁금/신용잔고/펀드 "
                       "뿐인 것으로 확인했다. 금투협(freesis.kofia.or.kr) 소관인데 웹방화벽이 "
                       "막는다 — 브리핑에서는 NOT FOUND 로 두고 신용잔고를 대용으로 쓸 것"}


_FUT_SENT = re.compile(r"[^.。\n]{0,110}선물[^.。\n]{0,150}?(?:계약|억원)[^.。\n]{0,60}")
_CREDIT_SENT = re.compile(
    r"[^.。\n]{0,90}(?:반대매매|미수금|신용거래융자|신용융자|예탁금)[^.。\n]{0,140}")


# 외국계 IB · 해외 투자전문가. 이름이 나온 **문장**을 통째로 건져 둔다.
#
# 브리핑에 "골드만삭스는 …" 을 쓰려면 그 말이 실제로 어느 기사 어느 문장에
# 있었는지가 있어야 한다. 기억으로 쓰면 출처를 댈 수 없다. 이름만 세는 것도
# 소용없다 — 문장이 있어야 인용이 된다.
_IB_NAMES = (
    # 투자은행 · 운용사
    "골드만삭스", "모건스탠리", "JP모건", "JP모간", "제이피모건", "뱅크오브아메리카",
    "BofA", "씨티", "시티그룹", "UBS", "도이체방크", "도이치방크", "바클레이스",
    "노무라", "미즈호", "HSBC", "BNP", "소시에테제네랄", "웰스파고", "제프리스",
    "번스타인", "번스타인리서치", "에버코어", "파이퍼샌들러", "레이먼드제임스",
    "블랙록", "뱅가드", "피델리티", "핌코", "PIMCO", "브리지워터", "인베스코",
    "칼라일", "블랙스톤", "KKR", "아폴로", "맥쿼리", "슈로더", "얼라이언스번스타인",
    # 사람
    "레이 달리오", "제프리 건들락", "빌 애크먼", "워런 버핏", "캐시 우드",
    "모하메드 엘에리언", "엘 에리언", "제러미 시걸", "래리 서머스", "제이미 다이먼",
    "데이비드 솔로몬", "켄 그리핀", "스탠리 드러켄밀러", "하워드 막스",
    "톰 리", "에드 야데니", "마이크 윌슨", "데이비드 코스틴", "사비타 서브라마니안",
    "폴 튜더 존스",
    # 같은 사람의 다른 표기 — 아래 _IB_ALIAS 가 대표 이름으로 모은다.
    # 국내 기사는 성만 쓰거나(「드러켄밀러는」) 붙여 쓰거나(「튜더존스」)
    # 「드러큰밀러」로 적기도 한다. 대표 이름만 찾으면 이 문장들이 빠진다.
    "드러켄밀러", "드러큰밀러", "폴 튜더존스", "튜더 존스", "튜더존스",
)
_IB_ALIAS = {
    "드러켄밀러": "스탠리 드러켄밀러", "드러큰밀러": "스탠리 드러켄밀러",
    "폴 튜더존스": "폴 튜더 존스", "튜더 존스": "폴 튜더 존스",
    "튜더존스": "폴 튜더 존스",
}
_IB_SENT = re.compile(
    r"[^.。\n]{0,120}(?:" + "|".join(re.escape(x) for x in _IB_NAMES)
    + r")[^.。\n]{0,200}")
# 「무슨 말을 했는가」가 담긴 문장인지. 사진 설명·인물 소개를 걸러 낸다.
_IB_CLAIM = re.compile(
    r"(?:했다|한다|이다|였다|밝혔|말했|전망|분석|경고|추산|제시|상향|하향|"
    r"내다봤|평가|지적|권고|조언|우려|기대|예상|목표가|투자의견|[“\"”])")

# 증권업종 — 미래에셋증권과 그 동종 상장사. 종목 뉴스 페이지에서 회사 자체의
# 이슈(실적·인수·제재·인사·자사주 등)를 받는다. 리서치 자료가 아니라 **회사
# 소식**이다.
MIRAE_CODE = "006800"

# 증권업 **동향**은 기사만으로는 안 된다 — 업권과 회사가 실제로 어떻게
# 움직였는지 수치가 있어야 한다. 업종 등락률(sectors 의 「증권」)과 함께
# 이 종목들의 주가·기간 수익률을 받아 둔다.
YAHOO_BROKER_STOCKS = {
    "미래에셋증권": "006800.KS", "삼성증권": "016360.KS",
    "NH투자증권": "005940.KS", "키움증권": "039490.KS",
    "한국금융지주": "071050.KS", "대신증권": "003540.KS",
    "한화투자증권": "003530.KS",
    # 메리츠증권(008560)은 넣지 않는다 — 메리츠금융지주로 합병돼 상장폐지라
    # 야후가 404 를 준다. 지주는 이미 `stocks` 에 들어 있다.
}

BROKER_CODES = {
    "006800": "미래에셋증권", "016360": "삼성증권", "005940": "NH투자증권",
    "039490": "키움증권", "071050": "한국금융지주", "008560": "메리츠증권",
    "003540": "대신증권", "003470": "유안타증권", "001720": "신영증권",
    "030610": "교보증권", "003530": "한화투자증권", "016610": "DB금융투자",
    "001510": "SK증권", "078020": "LS증권", "001500": "현대차증권",
    "030210": "다올투자증권", "001200": "유진투자증권", "003960": "iM증권",
}

_BODY_IDS = ('id="dic_area"', 'id="newsct_article"', 'id="articleBodyContents"',
             'id="comp_news_article"', 'class="newsct_article')

_TAIL_CUT = re.compile(
    r"(?m)^\s*(?:Copyright|저작권자|무단\s*전재|ⓒ|Ⓒ|▶|☞|\[ⓒ|<저작권자).*$")


def _news_body(html):
    """기사 몸통만 잘라 글자로 돌려준다. (본문, 어디서 건졌는지) 를 준다.

    껍데기 전체를 `_text` 에 넣으면 메뉴·안내문·연관기사가 섞인다. 본문
    컨테이너를 먼저 집어내고, 끝에 붙는 저작권 문구는 잘라 버린다.
    """
    for needle in _BODY_IDS:
        frag = _slice_tag(html, needle)
        if frag and len(frag) > 200:
            body = _text(frag)
            body = _TAIL_CUT.split(body)[0].strip()
            if len(body) >= 120:
                return body, needle.split('"')[-1] or needle
    # 마지막 수단 — 예전 방식. 무엇으로 건졌는지 남겨 품질을 눈으로 본다.
    # 여기서도 저작권 꼬리말은 잘라야 한다. 위쪽 길에만 잘라 두어서, 본문이
    # 짧아 fallback 으로 떨어진 기사(단신 공시가 그렇다)는 「…무단전재 및
    # 재배포 금지」까지 본문으로 들고 왔다.
    body = _text(html)
    i = body.find("기사원문")
    body = (body[i:] if i > 0 else body)
    return _TAIL_CUT.split(body)[0].strip(), "fallback"


def _news_title(html, default=""):
    for needle in ('id="title_area"', 'class="media_end_head_headline"'):
        frag = _slice_tag(html, needle)
        if frag:
            t = _text(frag).strip()
            if t:
                return t[:200]
    return default


def naver_news(now, limit=24):
    """그날 증시 기사 본문을 받아 둔다.

    브리핑 세션은 사내 이그레스 정책 때문에 언론사 사이트에 직접 못 붙는다.
    검색 요약 대신 원문을 인용할 수 있도록 본문과 URL을 같이 저장한다.
    선물 수급·신용융자처럼 시세 화면에 없는 수치도 여기서 건진다.
    """
    # **목록은 새 API 에서 받는다**(2026-09-11). 옛 화면은 Next.js 앱으로 바뀌어
    # 링크가 서버 HTML 에 없다. 앱이 쓰는 주소는 리다이렉트로 확인했다 —
    # finance.naver.com/news/mainnews.naver → stock.naver.com/news/mainnews 이고,
    # 목록은 같은 오리진의 /api/domestic/news/list 다.
    # **본문은 종전대로** n.news.naver.com 에서 받는다(그쪽은 안 바뀌었다).
    links = []
    try:
        j = json.loads(_get("https://stock.naver.com/api/domestic/news/list"
                            "?startIdx=0&pageSize=%d" % max(limit, 20),
                            referer="https://stock.naver.com/news/mainnews",
                            headers={"Accept": "application/json"}))
        for a in j.get("articles") or []:
            oid, aid = a.get("officeId"), a.get("articleId")
            if not (oid and aid):
                continue
            url = "https://n.news.naver.com/mnews/article/%s/%s" % (oid, aid)
            if url not in [u for _, u in links]:
                links.append(((a.get("title") or "").strip(), url))
    except Exception as api_err:                                  # noqa: BLE001
        lst = _get("https://finance.naver.com/news/mainnews.naver?date="
                   + now.strftime("%Y-%m-%d"), encoding="cp949")
        for aid, oid, title in re.findall(
                r'article_id=(\d+)[^"]*?office_id=(\d+)[^"]*"[^>]*>\s*([^<]{4,90})', lst):
            url = "https://n.news.naver.com/mnews/article/%s/%s" % (oid, aid)
            if url not in [u for _, u in links]:
                links.append((_text(title).strip(), url))
        if not links:
            raise ValueError("기사 목록 없음 — API %s, 옛 화면 %d bytes"
                             % (api_err, len(lst)))
    if not links:
        raise ValueError("기사 목록 없음 (API 가 기사를 주지 않음)")

    arts, fut, credit = [], [], []
    for title, url in links[:limit]:
        try:
            page = _get(url, referer="https://finance.naver.com/")
        except Exception:                                          # noqa: BLE001
            continue
        core, how = _news_body(page)
        arts.append({"title": _news_title(page, title), "url": url,
                     "chars": len(core), "extracted": how,
                     "body": core[:6000]})
        for m in _FUT_SENT.finditer(core):
            s = m.group(0).strip()
            if re.search(r"[\d,]{3,}\s*계약", s) or "선물시장" in s:
                fut.append({"title": title, "url": url, "sentence": s[:300]})
        for m in _CREDIT_SENT.finditer(core):
            s = m.group(0).strip()
            if re.search(r"\d", s) and "본문 바로가기" not in s:
                credit.append({"title": title, "url": url, "sentence": s[:300]})
    # 본문 추출이 깨지면 조용히 망가진다 — 「본문」 자리에 스크립트가 실려도
    # 글자 수는 오히려 늘어나기 때문이다. 어디서 건졌는지를 세어 같이 낸다.
    tally = {}
    for a in arts:
        tally[a["extracted"]] = tally.get(a["extracted"], 0) + 1
    if arts and tally.get("fallback", 0) > len(arts) // 2:
        raise ValueError("기사 본문 컨테이너를 못 찾았다 — 네이버 뉴스 구조가 바뀐 듯하다"
                         " (%d/%d 이 fallback)" % (tally["fallback"], len(arts)))
    return {"date": now.strftime("%Y-%m-%d"), "count": len(arts),
            "extraction": tally,
            "articles": arts, "futures_mentions": fut[:8],
            "credit_mentions": credit[:8]}


def _item_news_links(code, pages=1):
    """종목 뉴스 목록 — 그 회사 **자체**에 관한 기사다.

    finance.naver.com 의 종목 뉴스는 iframe 으로 실려 있어 사람이 보는 주소로는
    목록이 안 나온다. iframe 이 부르는 주소를 직접 부른다.
    """
    links, seen, errs = [], set(), []
    for page in range(1, pages + 1):
        try:
            s = _get("https://finance.naver.com/item/news_news.naver"
                     "?code=%s&page=%d&clusterId=" % (code, page),
                     referer="https://finance.naver.com/item/news.naver?code=" + code,
                     encoding="cp949")
        except Exception as e:                                     # noqa: BLE001
            errs.append(str(e)[:60])
            break

        def add(oid, aid, title=""):
            u = "https://n.news.naver.com/mnews/article/%s/%s" % (oid, aid)
            if u in seen:
                return
            seen.add(u)
            links.append((u, _text(title).strip()))

        # 제목까지 같이 건진다. 본문을 받기 **전에** 제목만 보고 거를 수 있어
        # 요청이 크게 줄고, 남은 요청이 쓸모 있는 기사에 쓰인다.
        for aid, oid, title in re.findall(
                r"article_id=(\d+)[^\"']*?office_id=(\d+)[^\"']*[\"'][^>]*>\s*([^<]{4,120})", s):
            add(oid, aid, title)
        # 차례가 반대이거나 제목을 못 붙인 경우도 놓치지 않는다
        for aid, oid in re.findall(r"article_id=(\d+)(?:&amp;|&)office_id=(\d+)", s):
            add(oid, aid)
        for oid, aid in re.findall(r"office_id=(\d+)(?:&amp;|&)article_id=(\d+)", s):
            add(oid, aid)
        for oid, aid in re.findall(r"/mnews/article/(\d+)/(\d+)", s):
            add(oid, aid)
    if errs and not links:
        raise ValueError("종목 %s 뉴스 목록: %s" % (code, errs[0]))
    return links


# 기사 제목이 회사를 부르는 **다른 이름**. 신문 제목은 정식 상호를 거의
# 쓰지 않는다 — 「퇴직연금 시장서 존재감 키우는 NH증권」이 그 예다. 정식
# 상호(NH투자증권)만 찾으면 이 기사는 회사 이름이 없는 것으로 세어져
# 「인용 기사」로 밀린다. 실제로는 그 회사의 사업 동향 기사다.
#
# 줄임말은 **손으로 적는다.** 「증권」을 떼어 기계로 만들면 삼성증권이
# 「삼성」이 되어 삼성전자 기사를 통째로 끌어온다. 한국금융지주는 자회사
# 이름(한국투자증권)으로 나가므로 그것까지 같은 회사로 본다.
_ALIASES = {
    "미래에셋증권": ("미래에셋證",),
    "삼성증권": ("삼성證",),
    "NH투자증권": ("NH증권", "NH투자", "NH證"),
    "키움증권": ("키움證", "키움"),
    "한국금융지주": ("한국투자증권", "한투증권", "한국투자", "한투"),
    "대신증권": ("대신證",),
    "한화투자증권": ("한화증권", "한화투자", "한화證"),
    "메리츠증권": ("메리츠證",),
    "유안타증권": ("유안타",),
    "신영증권": ("신영證",),
    "교보증권": ("교보證",),
    "DB금융투자": ("DB증권", "DB금투", "DB투자"),
    "SK증권": ("SK證",),
    "LS증권": ("LS證",),
    "현대차증권": ("현대차證",),
    "다올투자증권": ("다올증권", "다올투자", "다올證"),
    "유진투자증권": ("유진증권", "유진투자", "유진證"),
    "iM증권": ("iM證", "아이엠증권"),
}
# 「미래에셋」 뒤에 이것이 붙으면 **다른 계열사**다. 증권 기사가 아니다.
_NOT_SAME = ("자산운용", "생명", "캐피탈", "벤처", "컨설팅", "글로벌인베스트")


def _names_of(company):
    """정식 상호와 줄임말을 함께 준다. 긴 것부터 — 겹칠 때 긴 쪽이 이긴다."""
    return sorted((company,) + _ALIASES.get(company, ()), key=len, reverse=True)


def _mentions(text, company):
    """회사 이름(줄임말 포함)이 나온 자리를 준다. 다른 계열사는 세지 않는다."""
    t, out = text or "", []
    for nm in _names_of(company):
        for m in re.finditer(re.escape(nm), t):
            i = m.start()
            if any(t[m.end():m.end() + 8].startswith(x) for x in _NOT_SAME):
                continue
            if any(abs(i - j) < len(nm) for j in out):     # 긴 이름과 겹치는 자리
                continue
            out.append(i)
    return sorted(out)


def _title_promises_company(title, company):
    """본문을 받기 전에 **제목만** 보고 회사 기사일 만한지 가늠한다.

    확실할 필요는 없다 — 본문을 받을지 말지만 정하고, 진짜 판정은
    `_classify_broker` 가 본문을 보고 한다. 애매하면 받는 쪽으로 기운다.
    """
    t = title or ""
    if not t:
        return True                                # 제목을 못 건졌으면 받아 본다
    if _mentions(t, company):
        return True
    short = company.replace("증권", "").replace("투자", "")
    if len(short) >= 2 and short in t:
        return True
    # 회사 이름이 제목에 없어도, 회사가 한 행위를 다루는 기사는 받아 본다
    # (IPO 대표주관이 대표적이다 — 제목은 발행사 이름으로 나간다).
    return any(w in t for w in ("공모", "상장", "주관", "인수", "합병", "매각",
                                "제재", "과징금", "검사", "장애", "인사", "실적",
                                "증권", "발행어음", "IB"))


# 회사 **자체**에 무슨 일이 있었는지를 가리키는 말.
#
# 세기를 갈라 둔다. 처음에 한 뭉치로 두었더니 「수수료」·「출시」·「리테일」
# 같은 흔한 말 때문에 주말 투자 칼럼(그 증권사 연구원을 인용했을 뿐인 글)이
# 통째로 「회사 이슈」로 들어왔다. **강한 말은 회사가 한 행위**이고, 약한
# 말은 아무 기사에나 나온다.
_CORP_ACT = (            # 회사가 한 행위 — 이것이 있으면 회사 기사다
    "대표주관", "상장 주관", "주관사", "인수단", "유상증자", "자사주", "소각",
    "인수", "합병", "매각", "지분 취득", "제재", "과징금", "징계", "고발",
    "소송", "전산장애", "먹통", "대표이사", "조직개편", "임원 인사",
    "발행어음", "종합금융투자", "초대형 IB", "인가", "라이선스",
    "자기자본", "자본확충", "신종자본증권", "해외법인", "지점 통폐합",
    # 고객에게 매기는 값을 회사가 바꾸는 것도 회사가 한 행위다. 8/23 에
    # 「금융당국 고금리 지적에 증권사 매도담보대출 금리 줄인하」가 미래에셋증권
    # ·NH·삼성·키움 이름을 다 달고 나왔는데 인용 기사로 밀렸다 — 이 말들이
    # 어휘에 없었기 때문이다. 「금리」만 넣으면 시황 기사가 통째로 들어오므로
    # **회사가 정하는 값**을 가리키는 말만 좁게 넣는다.
    "매도담보대출", "매담대", "신용융자 금리", "예탁금 이용료",
    "수수료 인하", "수수료 인상", "우대 수수료",
)
# 회사의 **사업이 어디로 가고 있나** — 한 건의 사건은 아니지만 동향이다.
# 「증권업계 동향은 증권회사의 동향」이라는 주문에 맞춰 넣었다. 퇴직연금
# 잔고가 늘고 있다는 기사는 사건이 아니라서 위의 행위 목록에 걸리지 않는데,
# 회사가 어디로 가는지는 그런 기사에 들어 있다.
_CORP_BIZ = (
    "퇴직연금", "연금", "적립금", "자산관리", "예탁자산", "고객자산",
    "랩어카운트", "신탁", "ISA", "브로커리지", "위탁매매",
    "IB 부문", "WM 부문", "PB센터", "순유입", "판매액", "약정",
)
_CORP_WEAK = (           # 있으면 거들지만 그것만으로는 모자란 말
    "실적", "영업이익", "순이익", "당기순", "배당", "주주환원", "점유율",
    "수수료", "리테일", "출시", "진출", "신사업", "채용", "MTS", "HTS",
)
# 그 회사 사람이 **논평자로** 나온 기사. 회사 이야기가 아니다.
_QUOTE_MARK = ("연구원", "애널리스트", "센터장", "리서치센터", "연구위원",
               "투자전략", "스트래티지스트", "이코노미스트", "지수 담당")

# 사람 이름 없이 **회사가 직접 말하는** 꼴 — 「미래에셋증권은 … 분석했습니다」.
# 위의 표지는 사람 직함만 잡으므로 이런 문장은 그대로 새어 나간다. 8/23 의
# 선데이 칼럼이 그랬다: 곁에 있던 「자사주·소각」은 SK하이닉스가 한 일인데
# 미래에셋증권 회사 소식으로 잡혔다. 회사 이름 뒤 한 문장 안에 이 말이 있으면
# 그 회사가 **낸 의견**이지 그 회사의 **소식**이 아니다.
# 「미래에셋증권은 …할인율이 25.2%로 …좁혀질 가능성이 있다고 **분석했습니다**」
# 처럼 서술어가 90자 뒤에 오는 문장이 흔하다. 그래서 창을 문장 하나로 잡는다.
#
# 문장 끝을 `[^.\n]` 로 막으면 안 된다 — **25.2% 의 소수점에 걸려** 그 앞에서
# 끊긴다. 실제로 그래서 위 문장을 못 잡았다. 숫자 뒤의 마침표는 문장 끝이
# 아니므로 앞 글자가 숫자가 아닌 마침표만 문장 끝으로 본다.
_SENT_END = re.compile(r"(?<![0-9])\.\s|\n")
_FIRM_VERB = ("분석했", "전망했", "추정했", "평가했", "내다봤", "진단했",
              "제시했", "추천했", "권고했", "예상했", "리포트에서", "보고서에서",
              "의견을 냈", "목표가를", "라고 했", "라고 밝혔", "라고 말했",
              # 8/26 에 새어 나간 꼴 — 「미래에셋증권은 자사주 매입 여력이 풍부한
              # 기업의 조건으로 …를 꼽았다」. 이것도 그 회사가 **낸 분석**이다.
              "꼽았", "짚었", "지목했", "거론했")


def _firm_says(window):
    """회사 이름으로 시작하는 **그 한 문장** 안에 논평 서술어가 있는가."""
    m = _SENT_END.search(window)
    sent = window[:m.start()] if m else window
    return any(v in sent for v in _FIRM_VERB)


# 「리서치 콜」 제목 꼴. 이것이 걸리면 점수와 무관하게 인용으로 본다.
#
# 8/22 에 「교보證 "SK하이닉스 40조 자사주 소각, 시장 기대 웃돌아"」가
# 회사 이슈로 들어왔다. 「자사주·소각」은 **SK하이닉스**가 한 일인데 교보증권
# 이름 곁에 있었기 때문이다. 국내 기사에서 이 꼴 — 증권사 이름(또는 「○○證」)
# 뒤에 따옴표, 또는 제목의 목표가·투자의견 — 은 언제나 리서치 의견이다.
_CALL_WORD = ("목표가", "목표주가", "투자의견", "눈높이", "비중확대", "비중축소",
              "매수 의견", "리포트", "보고서", "전망치", "실적 전망", "상향", "하향")
_CALL_QUOTE = re.compile(r'(?:증권|證|투자|금융지주)\s*[“"\'‘]')


def _looks_like_research_call(title, company):
    t = title or ""
    if _CALL_QUOTE.search(t):
        return True
    short = company.replace("증권", "").replace("투자", "").replace("금융지주", "")
    named = (bool(_mentions(t, company))
             or (len(short) >= 2 and (short + "證") in t))
    return named and any(w in t for w in _CALL_WORD)


def _spans(text, company):
    """회사 이름이 나온 자리를 (시작, 끝)으로 준다.

    줄임말이 긴 이름 안에 들어 있으므로(「한국투자」 ⊂ 「한국투자증권」) 긴 것을
    먼저 잡고 겹치는 짧은 것은 버린다. 안 그러면 「한국투자」의 뒷말이
    「증권 등 대형…」으로 잡혀 뒷말 판단이 통째로 어긋난다.
    """
    t, out = text or "", []
    for nm in sorted(_names_of(company), key=len, reverse=True):
        for m in re.finditer(re.escape(nm), t):
            if any(t[m.end():m.end() + 8].startswith(x) for x in _NOT_SAME):
                continue
            if any(m.start() < e and s < m.end() for s, e in out):
                continue
            out.append((m.start(), m.end()))
    return sorted(out)


def _listing_only(text, company):
    """이름이 나올 때마다 「… 등 <다른 명사>」 꼴이면 참."""
    sp = _spans(text, company)
    return bool(sp) and all(re.match(r"\s*등\s+[가-힣]", (text or "")[e:e + 8])
                            for _, e in sp)


# 제목이 **업계 전체의 시각**을 인용하는 꼴. 「증권가」·「증권사」·「금융투자업계」는
# 지침 4-2 절에 적어 둔 대로 **출처를 대는 말**이지 그 회사를 가리키는 말이
# 아니다. 회사 이름이 제목에 없는데 이 말만 있으면, 그 기사는 업계가 무엇을
# 보는지에 대한 것이지 이 회사가 무엇을 했는지에 대한 것이 아니다.
#   「"자사주 소각 효과 증명"…**증권가** '제2의 SK하이닉스' 찾기 분주」 (8/26)
_HOUSE_VIEW = ("증권가", "증권사", "금융투자업계", "증권업계", "여의도")


def _looks_like_house_view(title, company):
    t = title or ""
    return (not _mentions(t, company)) and any(w in t for w in _HOUSE_VIEW)


def _classify_broker(title, body, company):
    """그 회사 **자체** 기사인지, 그 회사 사람을 인용한 기사인지 가른다.

    네이버 종목뉴스는 두 가지를 섞어 준다. 증권사 종목뉴스는 특히 그렇다 —
    「미래에셋증권 ○○○ 연구원은…」 한 줄 때문에 시황 기사가 통째로 딸려
    온다. 그것은 리서치 자료이지 회사 소식이 아니다.

    (판정, 점수, 근거) 를 준다. 버리지 않고 갈라만 놓는다 — 판단은 글 쓰는
    쪽이 한다.
    """
    t, b = title or "", body or ""
    if _looks_like_research_call(t, company):
        return "quoted", -9, "리서치 콜 제목 — 이 회사가 낸 의견이지 이 회사 소식이 아니다"
    if _looks_like_house_view(t, company):
        return "quoted", -8, "업계 시각을 대는 제목 — 이 회사가 한 일이 아니다"
    score, why = 0, []
    if _mentions(t, company):                     # 가장 센 신호다 (줄임말 포함)
        score += 4
        why.append("제목에 회사 이름")
    hits = _mentions(b, company)
    if not hits:
        return "quoted", score, "본문에 회사 이름 없음"

    # **나열 속의 이름**은 그 회사 소식이 아니다.
    #   「코인원 역시 **한국투자증권 등 대형 증권사** 자본을 확보하며」
    # 여기서 주어는 코인원이고 증권사는 딸린 말이다. 「등」 뒤에 조사가 아니라
    # 다른 명사가 이어지면 나열의 한 자리일 뿐이다. 반대로 「미래에셋증권
    # 등도 … 주주환원에 나섰다」는 「등도」로 주어가 되니 그 회사 소식이 맞다.
    if not _mentions(t, company) and _listing_only(b, company):
        return "quoted", score, "나열 속의 이름 — 다른 회사 이야기에 딸려 나왔다"

    # **창을 좁게 잡는다.** ±150/200 자로 두었더니 같은 문단에 있는 **다른
    # 회사가 한 일**이 그대로 이 회사 것이 되었다. 8/26 에 이렇게 새어 나갔다 —
    #   「자사주 소각 효과 증명…증권가 제2의 SK하이닉스 찾기」 → 미래에셋증권
    #   「대기업이 스테이블코인에 뛰어든 이유」 → 삼성증권(「인수」가 걸렸다)
    #   「[증시 인사이트] 주주환원에도 삼성전자 급락」 → 메리츠증권(「자사주」)
    # 셋 다 그 증권사가 한 일이 아니다. 한 문장 안에서 이름과 붙어 있어야
    # 그 회사가 한 행위다 — 「상장 주관 업무는 한국투자증권이다」처럼.
    near = lambda w: any(w in b[max(0, i - 45):i + 45] for i in hits)
    act = sorted({w for w in _CORP_ACT if near(w)})
    biz = sorted({w for w in _CORP_BIZ if near(w)})
    weak = sorted({w for w in _CORP_WEAK if near(w)})
    if act:
        score += 3
        why.append("회사가 한 행위 — " + "·".join(act[:4]))
    elif biz:
        score += 2
        why.append("사업 동향 — " + "·".join(biz[:4]))
    elif weak:
        score += 1
        why.append("곁의 말: " + "·".join(weak[:4]))
    if len(hits) >= 3:
        score += 1
        why.append("본문에 %d번" % len(hits))

    def _is_quote(i):
        w = b[i:i + 300]
        # 「미래에셋증권**에 따르면** …」 — 회사 이름 바로 뒤의 「에 따르면」은
        # 그 회사를 **출처로 대는** 말이다. 회사가 한 일이 아니라 회사가 낸 것.
        for nm in sorted(_names_of(company), key=len, reverse=True):
            if w.startswith(nm) and re.match(r"\s*에\s*따르면", w[len(nm):]):
                return True
        return any(q in w[:80] for q in _QUOTE_MARK) or _firm_says(w)

    quoted = sum(1 for i in hits if _is_quote(i))
    if quoted == len(hits):
        score -= 4
        why.append("이름이 나올 때마다 논평 — 이 회사가 낸 의견이다")
    elif quoted:
        score -= 1
        why.append("일부는 논평 인용")
    # 문턱 3. 「제목에 회사 이름」(+4) 하나로도 서고, 「회사가 한 행위」(+3)
    # 하나로도 선다. 8/22 자료로 맞춰 본 값이다 — IPO 대표주관처럼 제목에
    # 회사 이름이 안 나오는 회사 소식이 실제로 여기에 걸린다. 인용 표지가
    # 섞이면(-1) 행위 하나만으로는 못 서게 되는데, 그게 맞다.
    return ("about" if score >= 3 else "quoted"), score, "; ".join(why)


def broker_news(now, per_peer=2, mirae_n=8, peers=8):
    """증권업종과 미래에셋증권 **자체**의 이슈.

    지금까지 브리핑에는 증권업이 「업종 등락률 한 줄」로만 나왔다. 정작 이
    회사가 속한 업종에 무슨 일이 있었는지, 미래에셋증권 자체에 무슨 일이
    있었는지는 어디에도 없었다.

    **리서치 자료가 아니다.** 미래에셋증권이 낸 종목·시황 리포트는 여기서
    받지 않는다 — 회사 자체의 소식(실적·인수·제재·인사·자사주·신사업)과
    업종 전반의 이슈를 받는다.
    """
    out = {"date": now.strftime("%Y-%m-%d"), "mirae": [], "sector": [],
           "peers_seen": [], "errors": []}
    seen = set()

    def take(url, company, bucket):
        if url in seen:
            return
        seen.add(url)
        try:
            page = _get(url, referer="https://finance.naver.com/")
        except Exception as e:                                     # noqa: BLE001
            out["errors"].append("%s %s" % (company, str(e)[:40]))
            return
        core, how = _news_body(page)
        if len(core) < 120:                       # 껍데기만 온 것은 버린다
            return
        title = _news_title(page)
        kind, score, why = _classify_broker(title, core, company)
        bucket.append({"company": company, "title": title, "url": url,
                       "chars": len(core), "extracted": how,
                       "kind": kind, "score": score, "why": why,
                       "body": core[:5000]})

    # 미래에셋은 제목으로 거르지 않는다 — 이 회사 것은 다 보고 싶다.
    for u, _t in _item_news_links(MIRAE_CODE, pages=2)[:mirae_n]:
        take(u, "미래에셋증권", out["mirae"])

    # 동종은 목록(요청 1번)을 먼저 받아 **제목으로 거른 뒤** 본문을 받는다.
    # 전에는 회사마다 앞의 두 건을 그냥 받아서, 그 회사 연구원을 인용했을
    # 뿐인 시황 기사에 요청을 다 썼다.
    skipped = 0
    for code, name in BROKER_CODES.items():
        if code == MIRAE_CODE:
            continue
        if len(out["peers_seen"]) >= peers:
            break
        try:
            cand = _item_news_links(code)
        except Exception as e:                                     # noqa: BLE001
            out["errors"].append("%s 목록 %s" % (name, str(e)[:40]))
            continue
        picked = [u for u, t in cand if _title_promises_company(t, name)]
        skipped += len(cand) - len(picked)
        got = len(out["sector"])
        for u in picked[:per_peer]:
            take(u, name, out["sector"])
        if len(out["sector"]) > got:
            out["peers_seen"].append(name)
    out["title_skipped"] = skipped

    # 갈래별 개수를 세어 둔다. 「자체 이슈가 몇 건인가」가 곧 이 절을 쓸 수
    # 있는지 여부다 — 인용 기사만 스물이면 쓸 것이 없는 것이다.
    for k in ("mirae", "sector"):
        out[k].sort(key=lambda a: -a["score"])
    out["about_mirae"] = sum(1 for a in out["mirae"] if a["kind"] == "about")
    out["about_sector"] = sum(1 for a in out["sector"] if a["kind"] == "about")
    out["count"] = len(out["mirae"]) + len(out["sector"])
    out["note"] = ("kind=about 이 회사 자체 이슈, kind=quoted 는 그 회사 사람을 "
                   "논평자로 인용한 시황·종목 기사다. 브리핑의 증권업 절에는 "
                   "about 만 쓰십시오.")
    if not out["count"]:
        raise ValueError("증권업종 기사를 하나도 받지 못했다 (네이버 종목뉴스 구조 변경?)")
    return out


# 증권업 **전체**에 걸린 이슈. 개별 종목뉴스로는 안 잡히므로 그날 기사를
# 훑어 따로 건진다.
#
# 「증권가」·「증권사」·「금융투자업계」는 국내 시황 기사에서 **출처를 대는
# 말투**로 쓰인다 — 「증권가에선 …로 본다」, 「금융투자업계에 따르면 …」.
# 이 말만으로 거르면 그날 기사 절반이 「증권업 이슈」로 들어온다. 실제로
# 8/22 자료에서 여덟 건이 걸렸는데 업권 기사는 하나도 없었다.
# 그래서 **업권에서만 쓰는 말**과 **말투로 쓰이는 말**을 갈라 둔다.
_SECTOR_TERM = (         # 업권 기사에만 나오는 말
    "증권업", "증권업계", "위탁매매", "브로커리지", "발행어음",
    "종합금융투자사업자", "초대형 IB", "리테일 수수료", "약정 수수료",
    "증권사 실적", "증권사 영업", "증권업 전망", "자기자본 규제",
    "영업정지", "기관경고", "과징금", "금융위 의결", "금감원 검사",
)
_SECTOR_LOOSE = ("증권사", "증권가", "금융투자업계", "금융투자협회")
# 말투로 쓰인 것 — 이 꼴로 나오면 업권 이슈가 아니다
_ATTRIB = re.compile(r"(?:증권가|증권사|금융투자업계)\s*(?:에|에서|에선|에서는|는|은|의|에 따르면)")


def sector_issues(articles, limit=12):
    """증권업 전반에 걸린 이슈를 그날 기사에서 건진다. 새 호출이 없다.

    제목에 업권 말이 있거나, 업권에서만 쓰는 말이 본문에 있을 때만 잡는다.
    출처를 대는 말투(「증권가에선…」)는 세지 않는다.
    """
    out = []
    for a in articles or []:
        t, b = a.get("title") or "", a.get("body") or ""
        head = b[:2500]
        terms = sorted({w for w in _SECTOR_TERM if w in t or w in head})
        loose_t = sorted({w for w in _SECTOR_LOOSE if w in t})
        if not terms and not loose_t:
            continue
        # 느슨한 말이 제목에 있어도, 본문에서 전부 말투로만 쓰였으면 뺀다
        if not terms and loose_t:
            bare = _ATTRIB.sub("", head)
            if not any(w in bare for w in loose_t):
                continue
        words = terms + loose_t
        strong = [w for w in words if w in t]
        sent = ""
        for w in (terms or strong or words):
            for m in re.finditer(r"[^.。\n]{0,80}" + re.escape(w) + r"[^.。\n]{0,160}", b):
                s = re.sub(r"\s+", " ", m.group(0)).strip()
                if len(s) > 25 and not _ATTRIB.match(s):
                    sent = s
                    break
            if sent:
                break
        out.append({"title": t, "url": a.get("url"), "words": words,
                    "in_title": strong, "sentence": sent[:360],
                    "rank": (3 if terms and strong else 2 if terms else 1)})
    out.sort(key=lambda r: (-r["rank"], -len(r["words"])))
    return {"count": len(out), "issues": out[:limit]}


def ib_mentions(*article_groups):
    """모아 둔 기사 본문에서 **외국계 IB·해외 투자전문가가 말한 문장**을 뽑는다.

    새로 받아 오는 것이 없다 — 이미 받은 본문을 훑을 뿐이라 비용이 0 이다.
    이름별로 묶어 두므로 「골드만삭스가 뭐라 했나」를 바로 찾을 수 있다.
    """
    hits, by_name = [], {}
    for arts in article_groups:
        for a in arts or []:
            body = a.get("body") or ""
            for m in _IB_SENT.finditer(body):
                s = re.sub(r"\s+", " ", m.group(0)).strip()
                if not any(x in s for x in _IB_NAMES):
                    continue
                # 길이로 거를 때 글자 수를 그대로 쓰면 안 된다. 한국어는
                # 스무 글자면 이미 온전한 문장이다 — 「골드만삭스는 목표치를
                # 올렸다」가 열다섯 자라 통째로 버려지고 있었다. 이름 말고
                # **남는 말이 얼마나 되는지**로 본다.
                rest = max(len(s) - len(x) for x in _IB_NAMES if x in s)
                if rest < 8:
                    continue
                # 인용이 되려면 **무슨 말을 했는지**가 있어야 한다. 이름만
                # 들어간 사진 설명(「헤지펀드의 대부 레이 달리오 … 회장」)이
                # 그대로 올라오고 있었다. 서술이 없으면 버린다.
                if not _IB_CLAIM.search(s):
                    continue
                # 한 문장에 이름이 둘 이상 나오면(「브리지워터를 설립한 레이
                # 달리오」) **먼저 나온 쪽**을 대표로 삼는다. _IB_NAMES 의
                # 나열 순서로 고르면 엉뚱한 이름이 붙는다.
                found = sorted(((s.index(x), x) for x in _IB_NAMES if x in s))
                # 표기가 달라도 한 사람이다. 대표 이름으로 모으고, 「스탠리
                # 드러켄밀러」 안의 「드러켄밀러」처럼 겹쳐 잡힌 것은 한 번만 센다.
                names = []
                for _, x in found:
                    x = _IB_ALIAS.get(x, x)
                    if x not in names:
                        names.append(x)
                who = names[0]
                row = {"who": who, "sentence": s[:400],
                       "also": names[1:],
                       "title": a.get("title"), "url": a.get("url")}
                if any(h["sentence"] == row["sentence"] for h in hits):
                    continue
                hits.append(row)
                by_name.setdefault(who, []).append(len(hits) - 1)
    return {"count": len(hits), "names": sorted(by_name),
            "by_name": {k: v for k, v in sorted(by_name.items())},
            "mentions": hits[:40]}


def treasury_yields(now):
    """미 국채 수익률 곡선 — 미 재무부가 직접 내는 CSV. 인증키가 필요 없다.

    야후에는 2년물 지수 심볼이 없다(^IRX 는 3개월물이다). 2년물은 모닝 브리핑에서
    연준 경로를 이야기할 때 반드시 쓰는 값이다. FRED 는 러너에서 계속 끊겨
    재무부 원본을 쓴다. 전 만기가 한 번에 오고 연중 일별 이력까지 들어 있어
    전일 대비와 10년-2년 스프레드를 직접 계산할 수 있다.
    """
    year = now.strftime("%Y")
    csv_text = _get(
        "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/"
        "daily-treasury-rates.csv/%s/all?type=daily_treasury_yield_curve"
        "&field_tdr_date_value=%s&page&_format=csv" % (year, year), timeout=50)
    rows = list(csv.reader(io.StringIO(csv_text)))
    if len(rows) < 2:
        raise ValueError("재무부 CSV 행 없음 (%d bytes)" % len(csv_text))
    head = [h.strip() for h in rows[0]]
    want = {"ust1m": "1 Mo", "ust3m": "3 Mo", "ust6m": "6 Mo", "ust1y": "1 Yr",
            "ust2y": "2 Yr", "ust3y": "3 Yr", "ust5y": "5 Yr", "ust7y": "7 Yr",
            "ust10y": "10 Yr", "ust20y": "20 Yr", "ust30y": "30 Yr"}

    def parse(row):
        d = dict(zip(head, [c.strip() for c in row]))
        out = {}
        for key, col in want.items():
            try:
                out[key] = float(d[col])
            except (KeyError, ValueError):
                pass
        raw = d.get(head[0], "")
        try:                                        # 08/07/2026 -> 2026-08-07
            mm, dd, yy = raw.split("/")
            out["date"] = "%s-%s-%s" % (yy, mm, dd)
        except ValueError:
            out["date"] = raw
        return out

    # 최신 행이 맨 위다. 전일 대비를 내려면 두 줄이 필요하다.
    latest = parse(rows[1])
    prev = parse(rows[2]) if len(rows) > 2 else {}
    if "ust2y" not in latest or "ust10y" not in latest:
        raise ValueError("2년물/10년물 없음: %s" % head[:14])
    res = {"unit": "%", "date": latest["date"], "prev_date": prev.get("date"),
           "curve": {k: v for k, v in latest.items() if k != "date"},
           "prev_curve": {k: v for k, v in prev.items() if k != "date"},
           "source_url": "https://home.treasury.gov (Daily Treasury Yield Curve)"}
    res["change_bp"] = {
        k: round((latest[k] - prev[k]) * 100)
        for k in want if k in latest and k in prev}
    res["spread_10y_2y_bp"] = round((latest["ust10y"] - latest["ust2y"]) * 100)
    res["inverted"] = res["spread_10y_2y_bp"] < 0

    # 기간 변화 — 곡선 전체를 만기별로 되짚는다. 단위는 bp 다.
    # CSV 는 해마다 끊겨 있어 1년·연초대비를 내려면 전년 것도 있어야 한다.
    # 전년 요청이 실패해도 나머지 구간은 그대로 낸다.
    hist = [parse(r) for r in rows[1:] if len(r) > 1]
    hist += _treasury_prev_year(year, "daily_treasury_yield_curve", parse, res)

    perf = {}
    for k in want:
        bars = sorted((_iso(h["date"]), h[k]) for h in hist if k in h and _iso(h["date"]))
        if len(bars) > 2:
            p = _perf(bars, bars[-1][1], as_bp=True)
            if p:
                perf[k] = p
    if perf:
        res["perf"] = perf
    return res


def treasury_real_yields(now):
    """미 국채 실질수익률 곡선(TIPS) — 명목 곡선과 같은 재무부 CSV, type 만 다르다.

    명목금리만 보면 금리가 내린 이유가 성장 전망인지 물가 전망인지 갈리지 않는다.
    명목 − 실질 이 곧 기대인플레이션(브레이크이븐)이라, 이 한 번의 요청으로
    실질금리와 기대인플레이션을 같이 얻는다. FRED 의 T10YIE 를 쓰면 될 일이지만
    FRED 는 러너에서 계속 타임아웃이라 이미 잘 붙는 호스트로 대신한다.

    만기는 5·7·10·20·30년만 있다 — TIPS 가 그 만기로만 발행되기 때문이다.
    """
    year = now.strftime("%Y")
    csv_text = _get(
        "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/"
        "daily-treasury-rates.csv/%s/all?type=daily_treasury_real_yield_curve"
        "&field_tdr_date_value=%s&page&_format=csv" % (year, year), timeout=50)
    rows = list(csv.reader(io.StringIO(csv_text)))
    if len(rows) < 2:
        raise ValueError("재무부 실질금리 CSV 행 없음 (%d bytes)" % len(csv_text))
    head = [h.strip() for h in rows[0]]
    want = {"ust5y": "5 YR", "ust7y": "7 YR", "ust10y": "10 YR",
            "ust20y": "20 YR", "ust30y": "30 YR"}

    def parse(row):
        d = dict(zip(head, [c.strip() for c in row]))
        out = {}
        for key, col in want.items():
            try:
                out[key] = float(d[col])
            except (KeyError, ValueError):
                pass
        raw = d.get(head[0], "")
        try:                                        # 08/07/2026 -> 2026-08-07
            mm, dd, yy = raw.split("/")
            out["date"] = "%s-%s-%s" % (yy, mm, dd)
        except ValueError:
            out["date"] = raw
        return out

    latest = parse(rows[1])
    prev = parse(rows[2]) if len(rows) > 2 else {}
    if "ust10y" not in latest:
        raise ValueError("실질 10년물 없음: %s" % head[:8])
    res = {"unit": "%", "date": latest["date"], "prev_date": prev.get("date"),
           "curve": {k: v for k, v in latest.items() if k != "date"},
           "prev_curve": {k: v for k, v in prev.items() if k != "date"},
           "source_url": "https://home.treasury.gov (Daily Treasury Real Yield Curve)"}
    res["change_bp"] = {k: round((latest[k] - prev[k]) * 100)
                        for k in want if k in latest and k in prev}

    # 기간 변화(bp). 명목 곡선과 똑같이 되짚는다 — 여기 CSV 에도 연중 일별
    # 이력이 통째로 들어 있는데 그동안 최신 두 줄만 쓰고 버렸다. 명목에는
    # 기간 변화가 붙고 실질에는 안 붙어서, 브리핑에서 "명목은 20bp 올랐는데
    # 실질은?" 을 물으면 답할 수 없었다.
    hist = [parse(r) for r in rows[1:] if len(r) > 1]
    hist += _treasury_prev_year(year, "daily_treasury_real_yield_curve", parse, res)
    perf = {}
    for k in want:
        bars = sorted((_iso(h["date"]), h[k]) for h in hist if k in h and _iso(h["date"]))
        if len(bars) > 2:
            p = _perf(bars, bars[-1][1], as_bp=True)
            if p:
                perf[k] = p
    if perf:
        res["perf"] = perf
    return res


def _treasury_prev_year(year, csv_type, parse, res):
    """재무부 CSV 는 해마다 끊겨 있다. 1년·연초 대비를 내려면 전년 것도 있어야
    한다. 전년 요청이 실패해도 나머지 구간은 그대로 낸다 — 되짚기가 짧아질 뿐
    수치가 틀어지지는 않는다."""
    try:
        text = _get(
            "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/"
            "daily-treasury-rates.csv/%d/all?type=%s"
            "&field_tdr_date_value=%d&page&_format=csv"
            % (int(year) - 1, csv_type, int(year) - 1), timeout=50)
        prows = list(csv.reader(io.StringIO(text)))
        return [parse(r) for r in prows[1:] if len(r) > 1]
    except Exception as e:                                       # noqa: BLE001
        res["perf_note"] = "전년 곡선을 못 받아 1년·연초 대비는 빠질 수 있다: %s" % str(e)[:60]
        return []


def breakeven_perf(nominal, real):
    """기대인플레이션의 기간 변화 = 명목 변화 − 실질 변화 (같은 만기, bp).

    브레이크이븐 자체가 두 곡선의 차라서 기간 변화도 차로 낼 수 있다 —
    따로 받을 원천이 없다. 한쪽 만기가 비면 그 만기만 빠진다.
    """
    npf = (nominal or {}).get("perf") or {}
    rpf = (real or {}).get("perf") or {}
    out = {}
    for k in set(npf) & set(rpf):
        row = {}
        for h in ("w1", "m1", "m3", "m6", "y1", "ytd"):
            a, b = npf[k].get(h), rpf[k].get(h)
            if a is not None and b is not None:
                row[h] = round(a - b, 1)
        if row:
            row["unit"] = "bp"
            row["basis"] = "명목 기간변화 − 실질 기간변화"
            out[k] = row
    return out or None


def nyfed_effr():
    """실효 연방기금금리(EFFR) — 뉴욕연은 공개 API. 인증키가 필요 없다.

    지금까지 정책금리 실측치가 없어서 선물 내재금리를 1개월물 국채와 견주는
    우회를 썼는데, 그 비교는 틀린 답을 준다 — 단기 국채는 정책금리 위에서
    거래되는 게 보통이라 "선물이 국채보다 낮다" 를 완화 기대로 읽으면 안 된다.
    EFFR 이 있으면 선물 내재금리와 직접 견줄 수 있다.

    하루 지연 공표라 발표일(effectiveDate)이 시세일보다 하루 이르다.
    """
    # 400 영업일치를 한 번에 받는다. 다섯 줄만 받던 때는 기간 변화를 낼 수가
    # 없었다 — 같은 호출에 숫자만 더 딸려 오므로 값이 공짜다.
    j = json.loads(_get("https://markets.newyorkfed.org/api/rates/unsecured/"
                        "effr/last/400.json", timeout=40))
    rows = [r for r in j.get("refRates", []) if r.get("type") == "EFFR"]
    if not rows:
        raise ValueError("EFFR 행 없음")
    last = rows[0]
    out = {"effr_pct": float(last["percentRate"]),
           "date": last.get("effectiveDate"),
           "percentile_1": last.get("percentPercentile1"),
           "percentile_99": last.get("percentPercentile99"),
           "volume_bn_usd": last.get("volumeInBillions"),
           "note": "실효 연방기금금리. 하루 지연 공표라 시세일보다 하루 이르다",
           "source_url": "https://markets.newyorkfed.org/api/rates/unsecured/effr"}
    bars = []
    for r in rows:
        d = _iso(r.get("effectiveDate"))
        try:
            v = float(r["percentRate"])
        except (KeyError, TypeError, ValueError):
            continue
        if d:
            bars.append((d, v))
    bars.sort()
    if len(bars) > 2:
        p = _perf(bars, bars[-1][1], as_bp=True)
        if p:
            out["perf"] = p
            out["series_days"] = len(bars)
    return out


DAUM_INDEX_DAYS = "https://finance.daum.net/api/market_index/days"
# 다음이 쓰는 시장 이름. 셋 다 **화면이 부르는 것을 보고** 적었다 —
# 코스피200 이 `KOSPI_200` 인 것도 짐작이 아니라 관찰에서 읽었다
# (data/market/raw/turnover_xhr.txt, 2026-09-18).
DAUM_MARKET = {"KOSPI": "KOSPI", "KOSDAQ": "KOSDAQ", "KPI200": "KOSPI_200"}


def index_daily(code, pages=2):
    """지수 일별시세 — 다음 금융을 먼저, 네이버 옛 화면을 뒤로.

    2026-09-18 아침에 네이버 옛 일별시세가 410(Gone)으로 끊겼다. 그러나
    옛 화면을 되살릴 수 없다는 것까지가 관찰의 답이었다.

      · 새 지수 상세 화면에는 **거래대금 표 자체가 없다**(화면 글자로 확인).
      · 값이 남은 두 자리(`integration` 의 「대금」·실시간 폴링)는 **오늘
        한 점**이고 장전에는 비어 있다. 브리핑은 아침 7시 30분에 돈다.
      · 손전화 화면도 마찬가지였다. KRX 통계는 로그인 벽이고, 수집기가
        쓰던 KRX 길 셋도 지금 다 닫혀 있다(403·401·400).

    계열을 주는 곳은 **다음 금융**뿐이었다. 붙이기 전에 저장소에 남은 옛
    값과 맞춰 봤고 세 날이 원 단위까지 같았다 — 2026-09-16 16,685,829 ·
    09-15 17,125,579 · 09-14 21,584,368(백만원). 종가와 거래량(천주)도
    같다. 단위를 짐작하지 않고 대조로 확정한 것이다.

    옛 길을 지우지 않고 뒤에 둔다. 네이버가 되살아나면 그쪽이 다시 받고,
    다음이 끊기면 이쪽이 받는다 — 한 집에 매이지 않으려는 것이다.
    """
    try:
        return daum_index_daily(code, pages)
    except Exception as daum_err:                                 # noqa: BLE001
        try:
            return naver_index_daily(code, pages)
        except Exception:                                         # noqa: BLE001
            raise daum_err


def daum_index_daily(code, pages=2):
    """지수 일별시세 — 다음 금융. 날짜별 종가·거래량·거래대금.

    `accTradePrice` 가 거래대금(백만원), `accTradeVolume` 이 거래량(천주)
    이다. 네이버는 같은 것을 `accumulatedTradingValue` 로 적는데, 이름이
    달라 앞선 관찰 두 번이 이 자리를 지나쳤다.

    등락률은 이 응답에 없다. `changePrice` 가 부호를 달고 오므로 전일
    종가를 되짚어 셈한다 — 2026-09-16 은 90.71/6,627.26 = 1.37% 로 우리가
    옛 원천에서 받아 두었던 값과 같다.
    """
    market = DAUM_MARKET.get(code.upper())
    if not market:
        raise ValueError("다음 금융에서 %s 의 시장 이름을 모른다" % code)
    per = min(60, max(10, pages * 10))
    url = ("%s?page=1&perPage=%d&market=%s&pagination=true"
           % (DAUM_INDEX_DAYS, per, market))
    # 화면 주소에는 밑줄이 없다 — `KOSPI_200` 을 부르는 화면이
    # `/domestic/kospi200` 이다.
    page = market.lower().replace("_", "")
    j = json.loads(_get(url,
                        referer="https://finance.daum.net/domestic/%s" % page,
                        headers={"Accept": "application/json"}))
    series = []
    for r in j.get("data") or []:
        day = str(r.get("date") or "")[:10]
        close, chg = r.get("tradePrice"), r.get("changePrice")
        if not day or close is None:
            continue
        prev = (close - chg) if chg is not None else None
        series.append({
            "date": day,
            "close": close,
            "change_pct": (round(chg / prev * 100, 2) if prev else None),
            "volume_k_shares": r.get("accTradeVolume"),     # 천주
            "value_mn_krw": r.get("accTradePrice"),         # 백만원
        })
    if not series:
        raise ValueError("다음 일별시세 행 없음")
    # **부른 만큼 담는다.** 옛 원천은 쪽을 더 불러도 20행에서 끊었고, 그
    # 탓에 코스피200 의 1개월·3개월 수익률이 통째로 비어 있었다(8/22 에
    # 확인해 적어 둔 그 구멍이다). 다음은 부른 만큼 주므로 20 으로 잘라
    # 버릴 까닭이 없다 — 코스피·코스닥은 예전과 같이 20행이고, 되짚을
    # 기간이 필요한 코스피200 만 길어진다.
    return {"code": code, "unit": {"volume": "천주", "value": "백만원"},
            "series": series[:per], "source_url": url}


def naver_index_daily(code, pages=2):
    """지수 일별시세 — 네이버 옛 화면. **2026-09-18 부터 410(Gone).**

    되살아날 때를 대비해 남겨 둔 뒤받이다. 첫 자리는 `daum_index_daily`.

    야후는 거래대금을 주지 않는다. 주간 기준선을 잡거나 지난 거래일 수치를
    되짚을 때(모닝 브리핑은 전 거래일을 다룬다) 이 이력이 필요하다.
    """
    rows = []
    for page in range(1, pages + 1):
        s = _get("https://finance.naver.com/sise/sise_index_day.naver?code=%s&page=%d"
                 % (code, page), referer="https://finance.naver.com/sise/",
                 encoding="cp949")
        for tr in re.findall(r"(?is)<tr[^>]*>.*?</tr>", s):
            cells = [c for c in (_text(c) for c in
                                 re.findall(r"(?is)<td[^>]*>(.*?)</td>", tr)) if c]
            if len(cells) < 6 or not re.match(r"^\d{4}\.\d{2}\.\d{2}$", cells[0]):
                continue

            def n(x):
                try:
                    return float(x.replace(",", "").replace("%", "").replace("+", ""))
                except ValueError:
                    return None

            rows.append({
                "date": cells[0].replace(".", "-"),
                "close": n(cells[1]),
                "change_pct": n(cells[3]),
                "volume_k_shares": n(cells[4]),      # 천주
                "value_mn_krw": n(cells[5]),         # 백만원
            })
    if not rows:
        raise ValueError("일별시세 행 없음")
    seen, uniq = set(), []
    for r in rows:
        if r["date"] not in seen:
            seen.add(r["date"])
            uniq.append(r)
    return {"code": code, "unit": {"volume": "천주", "value": "백만원"},
            "series": uniq[:20],
            "source_url": "https://finance.naver.com/sise/sise_index_day.naver?code=" + code}


def naver_vkospi():
    """VKOSPI — 코스피200 변동성지수. 야후에 없어 네이버 모바일에서 받는다."""
    errors = []
    for code in ("VKOSPI", "VKOSPI200"):
        try:
            j = json.loads(_get(
                "https://m.stock.naver.com/api/index/%s/integration" % code,
                referer="https://m.stock.naver.com/"))
        except Exception as e:                                     # noqa: BLE001
            errors.append("%s -> %s" % (code, str(e)[:40]))
            continue
        info = {t.get("code"): t.get("value") for t in j.get("totalInfos") or []}
        if not info:
            errors.append("%s -> totalInfos 없음" % code)
            continue

        def n(x):
            try:
                return float(str(x).replace(",", ""))
            except (TypeError, ValueError):
                return None

        return {"code": code, "name": j.get("stockName"),
                "prev_close": n(info.get("lastClosePrice")),
                "open": n(info.get("openPrice")), "high": n(info.get("highPrice")),
                "low": n(info.get("lowPrice")),
                "source_url": "https://m.stock.naver.com/api/index/%s/integration" % code}
    raise ValueError(
        "네이버는 VKOSPI 를 취급하지 않는다(지수 코드가 KOSPI/KOSDAQ/FUT/KPI100/"
        "KPI200/KVALUE 뿐). 야후 미수록, 인베스팅 403, stooq 자바스크립트 차단. "
        "KRX 오픈API 무료 인증키(KRX_AUTH_KEY)를 넣으면 열린다. 시도: "
        + "; ".join(errors))


def naver_futures(dump_dir=None):
    """코스피200 선물 — 시세와 투자자별 순매수.

    데스크톱 네이버에는 선물 투자자별 화면이 없다. 모바일 쪽 JSON 에만 있다.
    단위: `dealTrendInfo` 는 억원이다. 같은 필드를 코스피 현물에서 부르면
    개인 +2,675 / 외국인 -8,651 / 기관 +5,854 가 나오는데, 이는
    investorDealTrendDay.naver 가 "(단위:억원)" 이라고 못박아 둔 값과 같다.
    선물 화면에는 단위 표기가 없어 이 대조로 정한 것이다.
    """
    j = json.loads(_get("https://m.stock.naver.com/api/index/FUT/integration",
                        referer="https://m.stock.naver.com/"))
    d = j.get("dealTrendInfo") or {}
    if not d.get("bizdate"):
        if dump_dir:
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "futures.json"), "w", encoding="utf-8") as f:
                json.dump(j, f, ensure_ascii=False)
        raise ValueError("dealTrendInfo 없음")

    def n(x):
        try:
            return float(str(x).replace(",", "").replace("+", ""))
        except ValueError:
            return None

    info = {t.get("code"): t.get("value") for t in j.get("totalInfos") or []}
    vol = n(info.get("accumulatedTradingVolume"))
    val = n(re.sub(r"[^\d.]", "", info.get("accumulatedTradingValue") or ""))
    prev = n(info.get("lastClosePrice"))
    out = {
        "bizdate": d["bizdate"], "month": j.get("month"),
        "investors": {"retail": n(d.get("personalValue")),
                      "foreign": n(d.get("foreignValue")),
                      "institution": n(d.get("institutionalValue"))},
        "investor_unit": "억원",
        "prev_close": prev, "open": n(info.get("openPrice")),
        "high": n(info.get("highPrice")), "low": n(info.get("lowPrice")),
        "volume_contracts": vol, "value_mn_krw": val,
        "source_url": "https://m.stock.naver.com/api/index/FUT/integration",
    }
    # 종가. 그동안 이 블록에는 시가·고가·저가·전일종가만 있고 **종가가
    # 없어서** 브리핑의 선물 줄이 늘 NOT FOUND 였다. 응답에서 현재가가 어느
    # 이름으로 오는지 확정할 수 없어 널리 쓰이는 이름을 차례로 본다.
    # 하나도 못 찾으면 원문을 남겨 다음번에 이름을 고칠 수 있게 한다.
    # 8/22 응답을 받아 보니 `totalInfos` 에는 시가·고가·저가·전일종가와 52주
    # 고저뿐이고 **현재가가 없었다.** 중첩된 블록(`upDownStockInfo` 등)에
    # 들어 있을 수 있어 한 겹 더 들어가 찾는다.
    CANDS = ("closePrice", "currentPrice", "tradePrice", "nowPrice",
             "lastPrice", "price")

    def dig(d):
        for cand in CANDS:
            if isinstance(d, dict) and d.get(cand) not in (None, ""):
                v = n(d[cand])
                if v:
                    return v, cand
        return None, None

    close, field = dig(info)
    if close is None:
        close, field = dig(j)
    if close is None:
        for k, v in j.items():
            if isinstance(v, dict):
                close, field = dig(v)
                if close is not None:
                    field = "%s.%s" % (k, field)
                    break
    if close is not None:
        out["close"] = close
        out["close_field"] = field
    else:
        out["close_note"] = ("이 응답에는 현재가 필드가 없다. 지수 코스피200"
                             "(indices.kospi200)으로 대신 보십시오")
        if dump_dir:
            # 이름만 남기면 다음번에도 못 고친다. 응답을 통째로 남긴다.
            os.makedirs(dump_dir, exist_ok=True)
            with open(os.path.join(dump_dir, "futures_fields.json"), "w",
                      encoding="utf-8") as f:
                json.dump(j, f, ensure_ascii=False, indent=1)
    if out.get("close") and prev:
        out["change"] = round(out["close"] - prev, 2)
        out["change_pct"] = round((out["close"] / prev - 1) * 100, 2)
    # 기간 수익률은 이 응답에 계열이 없어 낼 수 없다. 지어내지 않고 밝힌다.
    out["perf_note"] = ("이 응답에는 일별 계열이 없어 기간 수익률을 낼 수 없다. "
                        "현물 코스피200 지수(indices.kospi200)로 대신 보십시오")

    # 대금 / 거래량 / 지수 로 승수를 되짚어 자료가 서로 맞는지 확인해 둔다
    if vol and val and prev:
        out["implied_multiplier"] = round(val * 1e6 / vol / prev)
    return out


def krx_openapi(now, key=None):
    """KRX 공식 오픈API. 인증키가 있으면 선물 투자자별을 정식으로 받는다.

    키가 없으면 서버가 무엇을 요구하는지 그대로 기록해 둔다 — 남은 공백이
    '막혀서'가 아니라 '키 한 장이 없어서'임을 눈으로 확인할 수 있게.
    """
    url = ("https://data-dbg.krx.co.kr/svc/apis/drv/fut_bydd_trd?basDd="
           + now.strftime("%Y%m%d"))
    body = _get(url, headers={"AUTH_KEY": key} if key else None, timeout=30)
    j = json.loads(body)
    rows = j.get("OutBlock_1")
    if not rows:
        raise ValueError("응답에 자료 없음: %s" % json.dumps(j, ensure_ascii=False)[:200])
    return {"rows": rows[:40], "basDd": now.strftime("%Y%m%d")}


def krx_json(bld, **params):
    """KRX 정보데이터시스템 JSON 엔드포인트."""
    p = {"bld": bld, "locale": "ko_KR", "csvxls_isNo": "false"}
    p.update(params)
    j = json.loads(_get(
        "https://data.krx.co.kr/comm/bldAttendant/getJsonData.cmd",
        data=p, referer="https://data.krx.co.kr/contents/MDC/MDI/mainChart/index.cmd",
        headers={"X-Requested-With": "XMLHttpRequest",
                 "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                 "Origin": "https://data.krx.co.kr"}))
    rows = j.get("OutBlock_1") or j.get("output") or j.get("block1")
    if not rows:
        raise ValueError("빈 응답: keys=%s" % list(j)[:6])
    return rows


def run(label, fn, *a, **k):
    """원천 하나를 시도하고 (값, 상태) 를 돌려준다. 실패해도 죽지 않는다."""
    try:
        v = fn(*a, **k)
        return v, {"ok": True}
    except urllib.error.HTTPError as e:
        return None, {"ok": False, "error": "HTTP %s" % e.code}
    except Exception as e:                                    # noqa: BLE001
        return None, {"ok": False, "error": "%s: %s" % (type(e).__name__, e)}


def carry_kr_session(out, now, path="data/market/kr_carry.json"):
    """**직전 마감분을 따로 보관했다가, 개장 전 판에 이어 붙인다.**

    2026-09-10 개편 전에는 개장 전에 화면을 긁어도 전날 마감값이 그대로
    적혀 있었다. 지금 `integration`·`industry` API 는 장이 열리기 전이면
    오늘 장을 전부 0 으로 준다. 0 은 싣지 않으므로(윗쪽 가드) 등락 종목
    수·업종·수급·프로그램이 아침 판에서 통째로 빈다 — 어제까지 있던 칸이
    오늘 사라진 이유가 이것이다.

    그래서 **마감 뒤 수집분을 여기 남겨 두고**, 값이 비어 있는 아침 수집
    때 그 묶음을 그대로 쓴다. 어느 장의 값인지 헷갈리지 않도록 `bizdate`
    와 `carried_from` 을 함께 싣는다.

    보관은 **15:35 KST 이후 수집에서만** 한다. 장중 수집분을 남기면 다음
    날 아침 판이 「장중 어느 한때」를 마감값인 양 말하게 된다.
    """
    try:
        carry = json.load(open(path, encoding="utf-8"))
    except (OSError, ValueError):
        carry = {}

    mi = out.get("market_internals") or {}
    live_internals = {c: v for c, v in mi.items() if v.get("breadth")}
    live_sectors = (out.get("sectors") or {}).get("all") or []
    after_close = (now.hour, now.minute) >= (15, 35)

    if after_close and (live_internals or live_sectors):
        if live_internals:
            carry["internals"] = live_internals
            bd = next((v.get("bizdate") for v in live_internals.values() if v.get("bizdate")), None)
            carry["internals_bizdate"] = bd or now.strftime("%Y%m%d")
        if live_sectors:
            carry["sectors"] = live_sectors
            carry["sectors_bizdate"] = now.strftime("%Y%m%d")
        carry["saved_at_kst"] = now.strftime("%Y-%m-%d %H:%M:%S")
        try:
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "w", encoding="utf-8") as f:
                json.dump(carry, f, ensure_ascii=False, indent=1)
        except OSError as e:                                      # noqa: BLE001
            out["sources"]["carry:save"] = {"ok": False, "error": str(e)}

    used = []
    today = now.strftime("%Y%m%d")
    for code, saved in (carry.get("internals") or {}).items():
        cur = mi.get(code) or {}
        if cur.get("breadth"):
            continue                                     # 살아 있는 값이 먼저다
        bd = carry.get("internals_bizdate")
        if bd == today:
            continue                                     # 오늘 값을 되쓰지 않는다
        merged = dict(saved)
        merged.update({k: v for k, v in cur.items() if v})   # 장중 고저 등은 유지
        merged["carried_from"] = bd
        merged["carried_note"] = "개장 전이라 %s 마감분을 이어 붙였다" % bd
        out.setdefault("market_internals", {})[code] = merged
        used.append(code)

    if not live_sectors and carry.get("sectors") and carry.get("sectors_bizdate") != today:
        v = carry["sectors"]
        out["sectors"] = {"all": v, "top5": v[:5], "bottom5": v[-5:],
                          "carried_from": carry.get("sectors_bizdate"),
                          "carried_note": "개장 전이라 %s 마감분을 이어 붙였다"
                                          % carry.get("sectors_bizdate")}
        used.append("sectors")

    if used:
        out["sources"]["carry:used"] = {"ok": True, "note": "직전 마감분 이어 붙임: "
                                        + ", ".join(used)}
    return out


def attach_history_perf(out, path="data/market/history.json"):
    """쌓아 둔 history.json 으로 **네이버 스냅숏 항목들의 기간 변화**를 만든다.

    네이버는 「오늘 값」만 준다. 업종 등락률·예탁금·신용잔고·국내 금리가 다
    그렇고, 그래서 브리핑의 이 표들만 기간 수익률 칸이 늘 비어 있었다.
    그런데 그 값들은 이미 날마다 history.json 에 쌓이고 있다 — 새로 받을
    것 없이 그 파일만 읽으면 된다.

    `update_history` 보다 **먼저** 돌려야 한다. 오늘 값은 아직 파일에 없으므로
    여기서 계열 끝에 붙여 쓴다.

    닿는 구간까지만 낸다. 넉 달치(120행)만 남기므로 1년·연초 대비는 파일이
    그만큼 쌓인 뒤에야 나온다 — 없는 구간은 지어내지 않고 뺀다.
    """
    try:
        with open(path, encoding="utf-8") as f:
            rows = json.load(f).get("rows") or []
    except (OSError, ValueError):
        return
    kd = (out.get("indices", {}).get("kospi") or {}).get("date")
    rows = [r for r in rows if r.get("date") != kd]      # 오늘 행은 아래에서 새로 붙인다
    hits = []

    # ── 업종 등락률 ────────────────────────────────────────────────
    # 업종은 **지수가 아니라 일간 등락률**로만 온다. 그래서 기간 수익률은 두
    # 값의 비가 아니라 **일간 등락률을 이어 곱한 것**이다. 착각하기 쉬운 자리라
    # 단위에 basis 를 붙여 둔다.
    today_sec = {s["name"]: s.get("change_pct")
                 for s in (out.get("sectors") or {}).get("all") or [] if s.get("name")}
    if today_sec and rows:
        hist = [(r["date"], r.get("sectors") or {}) for r in rows if r.get("sectors")]
        spans = {"w1": 5, "m1": 20, "m3": 60}
        for s in (out.get("sectors") or {}).get("all") or []:
            nm = s.get("name")
            if nm is None or s.get("change_pct") is None:
                continue
            p = {}
            for key, ndays in spans.items():
                take = [h[1].get(nm) for h in hist[-(ndays - 1):]] if ndays > 1 else []
                take = [x for x in take if x is not None] + [s["change_pct"]]
                # 쌓인 날이 모자라면 그 구간은 **뺀다**. 10일치를 「3개월」이라
                # 적으면 1개월과 3개월이 같은 숫자로 나와 거짓이 된다.
                if len(take) < ndays * 0.8:
                    continue
                acc = 1.0
                for x in take:
                    acc *= (1 + x / 100.0)
                p[key] = round((acc - 1) * 100, 2)
                p[key + "_days"] = len(take)
            if p:
                p["unit"] = "%"
                p["basis"] = "일간 등락률 누적(지수 계열이 아님). 쌓인 날수만큼만 낸다"
                s["perf"] = p
        hits.append("sectors")

    # ── 예탁금 · 신용잔고 · 펀드 ─────────────────────────────────────
    # 자체 series 가 20영업일이라 3개월은 history 를 함께 봐야 닿는다.
    mf = (out.get("money_flow") or {}).get("latest") or {}
    if mf:
        own = {r.get("date"): r for r in (out.get("money_flow") or {}).get("series") or []}
        for r in rows:
            m = r.get("money_flow") or {}
            if m.get("date") and m["date"] not in own:
                own[m["date"]] = m
        perf = {}
        for field in ("deposit", "credit_balance", "fund_equity"):
            bars = sorted((_iso(d), v[field]) for d, v in own.items()
                          if _iso(d) and v.get(field) is not None)
            if len(bars) < 3 or mf.get(field) is None:
                continue
            p = _perf(bars, mf[field])
            if not p:
                continue
            # 금액이라 증감률보다 **증감액(억원)** 이 먼저 읽힌다. 둘 다 낸다.
            d0 = bars[-1][0]
            for key, back in (("w1", d0 - timedelta(days=7)),
                              ("m1", _months_before(d0, 1)),
                              ("m3", _months_before(d0, 3))):
                ref = None
                for dt, c in bars:
                    if dt <= back:
                        ref = c
                    else:
                        break
                if ref is not None:
                    p[key + "_delta"] = round(mf[field] - ref, 1)
            p["basis"] = "금투협 결제일 기준. 증감액 단위는 억원"
            perf[field] = p
        if perf:
            out["money_flow"]["perf"] = perf
            hits.append("money_flow")

    # ── 국내 금리(네이버 스냅숏) ─────────────────────────────────────
    # ECOS 가 되짚어 주는 것은 국고채·회사채·CD 뿐이다. 콜금리와 코픽스는
    # 어느 원천에도 계열이 없어 여기서만 기간 변화가 나온다.
    rk = out.get("rates_kr") or {}
    if rk and rows:
        perf = {}
        for field in ("ktb1y", "ktb3y", "ktb5y", "ktb10y", "cd91", "call",
                      "corp3y", "cofix_new", "cofix_balance"):
            if rk.get(field) is None:
                continue
            bars = sorted((_iso(r["date"]), (r.get("rates_kr") or {})[field])
                          for r in rows
                          if _iso(r.get("date")) and (r.get("rates_kr") or {}).get(field) is not None)
            bars.append((_iso(kd) or date.today(), rk[field]))
            if len(bars) < 3:
                continue
            p = _perf(bars, rk[field], as_bp=True)
            if p:
                p["basis"] = "네이버 시장지표 누적본(history.json) 대비"
                perf[field] = p
        if perf:
            out["rates_kr"]["perf"] = perf
            hits.append("rates_kr")

    if hits:
        out.setdefault("sources", {})["derived:history_perf"] = {
            "ok": True, "blocks": hits, "history_rows": len(rows)}


def update_history(out, path="data/market/history.json"):
    """날마다 바뀌는 몇 가지를 한 파일에 쌓아 둔다.

    지금까지는 등락 종목 수·업종 등락률·투자자별 수급의 **추이**를 쓰려면
    날짜별 스냅숏(2026-08-13.json 같은 것)을 하나씩 열어 손으로 이어 붙여야
    했다. 그 계열을 여기에 모아 두면 한 파일만 읽으면 된다.

    시세일(코스피 일봉 날짜)을 열쇠로 삼아 덮어쓴다 — 하루에 여러 번 돌아도
    행이 늘지 않는다. 넉 달치(120행)만 남긴다.

    **열쇠 날짜와 네이버 값의 날짜가 다를 수 있다.** 야후 코스피 일봉은 개장
    직후(09시 언저리) 한동안 오늘 봉이 없거나 하루 뒤로 물러난다. 그때 네이버
    등락 종목 수·업종·수급은 이미 오늘 장중값이라, 옛날에는 그 장중값이
    그제·어제 행을 덮어썼다 — 2026-10-21 09:08 수집이 10-19 행을, 9~10월에만
    열네 행을 그렇게 망가뜨렸다. 그래서 세 가지를 지킨다.

    1. 열쇠 날짜보다 새 행이 이미 있으면(일봉이 뒤로 물러남) 아무것도 쓰지 않는다.
    2. 열쇠 날짜 당일 15:35 전 수집은 장중값이므로 쓰지 않는다.
    3. 등락 종목 수·업종·수급은 **제 날짜가 열쇠 날짜와 같을 때만** 싣고,
       빠진 칸은 같은 날 앞서 쌓아 둔 값을 그대로 둔다.
    """
    kd = (out.get("indices", {}).get("kospi") or {}).get("date")
    if not kd:
        return
    now = out["generated_at_kst"]
    if now[:10] == kd and now[11:16] < "15:35":
        print("   history: %s 장중 수집이라 쌓지 않는다" % kd)
        return
    try:
        with open(path, encoding="utf-8") as f:
            hist = json.load(f)
        old = hist.get("rows", [])
    except (OSError, ValueError):
        old = []
    if any(r.get("date", "") > kd for r in old):
        print("   history: 코스피 일봉 날짜 %s 가 이미 쌓인 행보다 이르다 — 쓰지 않는다" % kd)
        return
    prev = next((r for r in old if r.get("date") == kd), {})
    kd8 = kd.replace("-", "")
    today8 = now[:10].replace("-", "")

    mi = out.get("market_internals") or {}
    mf = (out.get("money_flow") or {}).get("latest") or {}
    inv = out.get("investors_kospi") or []          # 최신이 맨 앞인 리스트다
    row = {"date": kd, "collected_kst": now}
    for k in ("kospi", "kosdaq"):
        q = out.get("indices", {}).get(k) or {}
        if q.get("close"):
            row[k] = {"close": q["close"], "change_pct": q.get("change_pct")}
        m = mi.get(k) or {}
        b = m.get("breadth")
        if b and (m.get("carried_from") or m.get("bizdate")) == kd8:
            row.setdefault("breadth", {})[k] = b
    # 업종은 날짜를 따로 달고 오지 않는다 — 같은 때 받은 네이버 영업일을 쓴다.
    sec = out.get("sectors") or {}
    live_bd = (mi.get("kospi") or {}).get("bizdate") or today8
    if sec.get("all") and (sec.get("carried_from") or live_bd) == kd8:
        row["sectors"] = {s["name"]: s.get("change_pct")
                          for s in sec["all"] if s.get("name")}
    if mf:
        row["money_flow"] = {k: mf.get(k) for k in
                             ("date", "deposit", "deposit_delta", "credit_balance",
                              "credit_balance_delta", "margin_due", "margin_due_delta",
                              "fund_equity") if k in mf}
    if inv and "20" + str(inv[0].get("date") or "").replace(".", "") == kd8:
        row["investors_kospi"] = {k: inv[0].get(k)
                                  for k in ("date", "retail", "foreign", "institution",
                                            "pension", "corp")}
    rk = out.get("rates_kr") or {}
    if rk:
        # cofix_balance 도 쌓는다 — 빠져 있어서 잔액 기준 코픽스만 기간 변화를
        # 낼 수 없었다. 주택담보대출 이야기에 늘 같이 나오는 값이다.
        row["rates_kr"] = {k: rk[k] for k in
                           ("ktb1y", "ktb3y", "ktb5y", "ktb10y", "cd91", "call",
                            "corp3y", "cofix_new", "cofix_balance") if k in rk}
    won = (out.get("usdkrw_naver") or {}).get("rate")
    if won:
        row["usdkrw"] = won

    # 날짜가 안 맞아 빠진 칸은 같은 날 앞서 쌓은 값을 남긴다.
    if prev.get("breadth"):
        row["breadth"] = dict(prev["breadth"], **row.get("breadth", {}))
    for k, v in prev.items():
        row.setdefault(k, v)

    rows = [r for r in old if r.get("date") != kd]
    rows.append(row)
    rows.sort(key=lambda r: r["date"])
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"note": "날짜별 시장 내부 지표 누적본. 최신이 맨 아래다.",
                   "unit": "등락 종목 수는 개, 수급·예탁금은 억원",
                   "count": len(rows[-120:]), "rows": rows[-120:]},
                  f, ensure_ascii=False, indent=1)


def _cross_perf(a, b, op):
    """두 통화쌍의 기간 수익률에서 재정환율의 기간 수익률을 만든다.

    크로스 = A ÷ B 이면 크로스의 배수는 A 배수 ÷ B 배수다. 그래서
    (1+ra)/(1+rb) − 1 이 된다. 곱셈 쪽은 (1+ra)(1+rb) − 1.
    **수준값을 나눠 만든 뒤 다시 기간 수익률을 재는 것과 같은 값**이고,
    일봉을 두 벌 더 받지 않아도 된다.

    기준일이 하루쯤 어긋날 수 있다 — 24시간 시장이라 둘 다 같은 봉을 쓰지만
    한쪽만 결측인 날이 있다. 그래서 기간이 양쪽에 다 있을 때만 낸다.
    """
    if not a or not b:
        return None
    out = {}
    for k in ("w1", "m1", "m3", "m6", "y1", "ytd"):
        ra, rb = a.get(k), b.get(k)
        if ra is None or rb is None:
            continue
        f = (1 + ra / 100.0) * (1 + rb / 100.0) if op == "mul" \
            else (1 + ra / 100.0) / (1 + rb / 100.0)
        out[k] = round((f - 1) * 100, 2)
    if not out:
        return None
    out["unit"] = "%"
    froms = [x.get("from") for x in (a, b) if x.get("from")]
    if froms:
        out["from"] = max(froms)
    return out


def build_fx(out):
    """환율 표를 한 덩어리로 만든다 — 수준·전일대비·기간 추이를 한 줄에.

    원화 크로스(원/엔·원/위안·원/유로·원/헤알·원/호주달러)는 받아 오지 않고
    원/달러에서 만든다. 국내 고시 환율이 그렇게 만들어지기 때문이다 — 원화는
    달러 말고는 직접 거래되는 시장이 사실상 없어서, 나머지는 전부 달러를
    거쳐 계산한 **재정환율**이다. 계산해서 쓰는 게 편법이 아니라 정공법이다.
    """
    src = dict(out.get("indices") or {})
    src.update(out.get("fx_pairs") or {})
    base = src.get("usdkrw") or {}
    rows, missing = [], []

    for key, ko, en, how, mul, note in FX_ROWS:
        if isinstance(how, str):
            q = src.get(how)
            if not q or q.get("close") is None:
                missing.append(ko)
                continue
            row = {"key": key, "name_ko": ko, "name_en": en,
                   "symbol": q.get("symbol"), "date": q.get("date"),
                   "close": q.get("close"), "prev_close": q.get("prev_close"),
                   "change": q.get("change"), "change_pct": q.get("change_pct"),
                   "basis": "야후 직접"}
            if q.get("perf"):
                row["perf"] = q["perf"]
        else:
            op, other = how
            leg = src.get(other) or {}
            if not base.get("close") or not leg.get("close"):
                missing.append(ko)
                continue
            def cross(x, y):
                return x * y if op == "mul" else x / y
            close = cross(base["close"], leg["close"])
            prev = None
            if base.get("prev_close") and leg.get("prev_close"):
                prev = cross(base["prev_close"], leg["prev_close"])
            row = {"key": key, "name_ko": ko, "name_en": en,
                   "symbol": "%s %s %s" % (base.get("symbol"),
                                           "×" if op == "mul" else "÷",
                                           leg.get("symbol")),
                   "date": base.get("date"),
                   "close": _num(close), "prev_close": _num(prev),
                   "change": _num(close - prev) if prev else None,
                   "change_pct": _num((close / prev - 1) * 100) if prev else None,
                   "basis": "재정환율(USD 경유 계산)"}
            p = _cross_perf(base.get("perf"), leg.get("perf"), op)
            if p:
                row["perf"] = p
            if leg.get("date") and base.get("date") and leg["date"] != base["date"]:
                row["date_note"] = "두 다리의 기준일이 다르다: %s / %s" % (
                    base["date"], leg["date"])
        if mul != 1:
            for k in ("close", "prev_close", "change"):
                if row.get(k) is not None:
                    row[k] = _num(row[k] * mul)
            row["scale"] = mul
            row["scale_note"] = "국내 고시 관행에 맞춰 %d배로 적는다(등락률은 배수와 무관)" % mul
        row["note_ko"], row["note_en"] = note
        rows.append(row)

    if not rows:
        return None
    res = {"rows": rows,
           "note": "원화 크로스는 원/달러에서 계산한 재정환율입니다. "
                   "국내 고시 환율과 소수점 아래에서 다를 수 있습니다.",
           "source": "Yahoo Finance 일봉 (기간은 달력 기준, 휴장이면 직전 거래일)"}
    if missing:
        res["missing"] = missing
    return res



# ══════════════════════════════════════════════════════════════════
# 매물대 근사 · 실적/컨퍼런스콜 — 브리핑이 계산하지 않고 그대로 쓰게 낸다
# ══════════════════════════════════════════════════════════════════

def supply_bands(series, n=6):
    """거래대금이 **어느 지수대에 쌓여 있는지** 낸다 — 매물대 근사.

    진짜 매물대(가격대별 거래량 분포)는 어느 무료 화면에도 없다. 대신 일별
    시세의 (종가, 거래대금)을 지수대로 묶으면 「최근 어느 구간에서 손이
    바뀌었나」를 낼 수 있다. **근사임을 이름에 박아 둔다** — 브리핑이 이것을
    진짜 매물대라고 쓰면 안 된다.

    되돌아보는 구간은 series 가 담고 있는 날수만큼이고, 지금 20영업일이다.
    """
    pts = [(r["close"], r.get("value_mn_krw") or 0) for r in series
           if r.get("close") and r.get("value_mn_krw")]
    if len(pts) < 5:
        return None
    lo, hi = min(p[0] for p in pts), max(p[0] for p in pts)
    if hi <= lo:
        return None
    w = (hi - lo) / n
    buckets = []
    for i in range(n):
        a, b = lo + w * i, lo + w * (i + 1)
        inside = [v for c, v in pts if (a <= c < b or (i == n - 1 and c == b))]
        buckets.append({"low": round(a, 2), "high": round(b, 2),
                        "value_mn_krw": round(sum(inside)),
                        "days": len(inside)})
    tot = sum(x["value_mn_krw"] for x in buckets) or 1
    for x in buckets:
        x["share_pct"] = round(x["value_mn_krw"] / tot * 100, 1)
    heaviest = max(buckets, key=lambda x: x["value_mn_krw"])
    last = pts[0][0]
    above = sum(x["value_mn_krw"] for x in buckets if x["low"] >= last)
    return {
        "bands": buckets,
        "sessions": len(pts),
        "last_close": last,
        "heaviest": heaviest,
        "overhead_share_pct": round(above / tot * 100, 1),
        "basis": ("일별 종가를 지수대로 묶고 거래대금을 더한 값. **진짜 매물대가 "
                  "아니라 근사**다 — 가격대별 거래량 분포는 무료 원천이 없다"),
        "note_ko": "최근 %d영업일 거래대금이 어느 지수대에 쌓였는지",
    }


_EARN_PAT = re.compile(
    r"(실적|매출|영업이익|어닝|컨퍼런스콜|컨콜|가이던스|잠정실적|분기\s*실적)")
_CALL_PAT = re.compile(r"(컨퍼런스콜|컨콜|실적\s*발표\s*후|콜에서)")
_BEAT_PAT = re.compile(r"(상회|웃돌)")
_MISS_PAT = re.compile(r"(하회|밑돌)")
# 「상회·웃돌」만으로는 판정이 아니다 — 「매출 증가율이 투자 증가율을 웃돌 것」도
# 걸린다. **기준(컨센서스·전망치)과 같은 문장**에 있고 **이미 나온 결과**일 때만 본다.
_BASIS_PAT = re.compile(r"(컨센서스|전망치|예상치|추정치|기대치|시장\s*(?:기대|예상|전망))")
_FUTURE_PAT = re.compile(r"(상회|웃돌|하회|밑돌)[가-힣]{0,3}\s*(것|전망|예정|듯|가능성)")
_BEAT_WORD = re.compile(r"어닝\s*서프라이즈")
_MISS_WORD = re.compile(r"어닝\s*쇼크")


def _earn_verdict(nm, title, sents):
    """회사 이름이 든 문장에서만 판정한다. 상회·하회가 엇갈리거나 없으면 None.

    2026-10-21 판에서 기사 전체를 훑던 옛 규칙이 네 건을 모두 「상회」로 찍었다 —
    현대로템은 인용문이 「전망치를 9.7% 밑돌았다」인데도. 틀린 판정보다 빈칸이 낫다.
    """
    beat = miss = False
    for x in ([title] if nm in title else []) + [x for x in sents if nm in x]:
        if _BEAT_WORD.search(x):
            beat = True
        if _MISS_WORD.search(x):
            miss = True
        if not _BASIS_PAT.search(x) or _FUTURE_PAT.search(x):
            continue
        beat |= bool(_BEAT_PAT.search(x))
        miss |= bool(_MISS_PAT.search(x))
    if beat == miss:
        return None
    return "beat" if beat else "miss"


def earnings_from_news(articles, names):
    """기사 본문에서 **실적·컨퍼런스콜** 대목만 뽑는다.

    브리핑에 「주요 기업 실적발표 및 컨퍼런스콜」 절을 두려면 날마다 손으로
    찾을 수 없다. 수집기가 기사에서 회사 이름과 실적 표현이 같은 문장에 있는
    대목을 골라 두고, 브리핑은 고르기만 한다.

    지어내지 않는다 — **문장을 그대로** 낸다. 판정(상회/하회)은 회사 이름과
    기준(컨센서스·전망치)과 결과가 한 문장에 있을 때만 붙인다.
    """
    out = []
    for a in articles or []:
        body = a.get("body") or ""
        title = a.get("title") or ""
        if not _EARN_PAT.search(title + " " + body[:1500]):
            continue
        # 기사의 **주인공**을 고른다. 이름 길이 순으로 먼저 걸리는 회사를 잡으면
        # 엔비디아 실적 기사가 「마이크로소프트」로 잡힌다 — 본문에 고객사로 한 번
        # 언급됐을 뿐인데. 제목에 있는 회사를 우선하고, 없으면 본문에 가장 많이
        # 나온 회사를 고른다.
        sents = [x.strip() for x in re.split(r"(?<=[다요])\.\s+|\n", body)]
        sents = [x for x in sents if 20 <= len(x) <= 400]
        cands = []
        for nm in names:
            if nm in title:
                score = 1000 + body.count(nm)
            elif nm in body:
                score = body.count(nm)
            else:
                continue
            hits = [x for x in sents if nm in x and _EARN_PAT.search(x)]
            if hits:
                cands.append((score, nm, hits))
        if not cands:
            continue
        _, nm, hits = max(cands, key=lambda c: (c[0], len(c[2])))
        # 컨퍼런스콜 대목은 회사 이름이 안 들어 있을 때가 많다(「CFO 는 콜에서…」).
        # 기사 전체에서 따로 건져 붙인다 — 이 절의 본론이기 때문이다.
        calls = [x for x in sents if _CALL_PAT.search(x)][:2]
        quotes = hits[:3]
        for c in calls:
            if c not in quotes:
                quotes.append(c)
        out.append({
            "company": nm,
            "title": title,
            "url": a.get("url"),
            "quotes": quotes[:4],
            "call_quotes": calls,
            "has_call": bool(calls),
            "verdict": _earn_verdict(nm, title, sents),
        })
    # 같은 회사가 여러 기사에 걸리면 인용이 가장 많은 것 하나만
    best = {}
    for e in out:
        k = e["company"]
        if k not in best or len(e["quotes"]) > len(best[k]["quotes"]):
            best[k] = e
    return sorted(best.values(), key=lambda e: (not e["has_call"], e["company"]))


# ══════════════════════════════════════════════════════════════════
# 원천이 통째로 죽었을 때 — **무엇이 살아 있는지 러너에서 찾아 둔다**
# ══════════════════════════════════════════════════════════════════
# 2026-09-10 09:04 수집분을 마지막으로 네이버 원천이 한꺼번에 실패했다.
# 페이지는 11~12만 바이트로 멀쩡히 받아지는데 항목이 하나도 안 잡힌다.
# 저장된 원본을 열어 보니 `_next/static` 과 `self.__next_f` 만 있는 React
# 셸이었다 — 표 HTML 이 사라지고 값은 클라이언트가 API 로 받아 그린다.
#
# 브리핑 세션은 이그레스 정책 때문에 네이버에 직접 못 붙으므로 **어느 API 가
# 살아 있는지는 러너만 알 수 있다.** 그래서 실패한 날에는 후보를 훑어 응답을
# 그대로 저장소에 남긴다. 다음 세션이 그 응답을 읽고 파서를 고친다.
#
# 이 함수는 **아무것도 채우지 않는다.** 수집 결과를 바꾸지 않고 진단만 남긴다.
_API_CANDIDATES = [
    ("internals", "https://m.stock.naver.com/api/index/KOSPI/basic"),
    ("internals", "https://m.stock.naver.com/api/index/KOSDAQ/basic"),
    ("internals", "https://api.stock.naver.com/index/KOSPI/basic"),
    ("internals", "https://m.stock.naver.com/api/index/KOSPI/integration"),
    ("internals", "https://m.stock.naver.com/api/index/KOSPI/price?pageSize=5&page=1"),
    ("sectors", "https://m.stock.naver.com/api/stocks/industry"),
    ("sectors", "https://api.stock.naver.com/industry"),
    ("sectors", "https://m.stock.naver.com/api/stocks/industry?page=1&pageSize=100"),
    # **묶음 탐색으로 실제 경로를 읽어 냈다**(2026-09-11 08:27).
    #   증시자금 /api/domestic/market/trendDeposit(+/chart)
    #   기사     /api/domestic/news/list
    #   시장지표 /api/securityService/marketindex/{exchange,majors,metals,energy}
    # 상대 경로라 호스트를 붙여 본다 — finance 와 m.stock 둘 다 시도한다.
    # 묶음이 만드는 질의 인자를 **그대로** 붙인다. 인자 없이 부르면 404 다
    #   trendDeposit?startIdx=&pageSize=   (모듈 20412 이 그렇게 만든다)
    # 감싸개(모듈 65164)는 `fetch(상대경로)` 뿐이다 — **페이지와 같은 오리진**으로
    # 간다. 묶음에 나오는 호스트는 m.stock.naver.com 이므로 거기에 붙인다.
    ("money_flow", "https://m.stock.naver.com/api/domestic/market/trendDeposit?startIdx=0&pageSize=20"),
    ("money_flow", "https://m.stock.naver.com/api/domestic/market/trendDeposit/chart?startDate=20260801&endDate=20260911"),
    ("news", "https://m.stock.naver.com/api/domestic/news/list?startIdx=0&pageSize=20"),
    ("news", "https://m.stock.naver.com/api/domestic/news/list?category=mainnews&startIdx=0&pageSize=20"),
    ("marketindex", "https://m.stock.naver.com/api/securityService/marketindex/exchange?startIdx=0&pageSize=20"),
    ("marketindex", "https://m.stock.naver.com/api/securityService/marketindex/majors?startIdx=0&pageSize=20"),
    ("money_flow", "https://finance.naver.com/api/domestic/market/trendDeposit?startIdx=0&pageSize=20"),
    ("news", "https://finance.naver.com/api/domestic/news/list?startIdx=0&pageSize=20"),
    ("marketindex", "https://finance.naver.com/api/securityService/marketindex/exchange"),
    ("marketindex", "https://finance.naver.com/api/securityService/marketindex/majors"),

    ("money_flow", "https://m.stock.naver.com/api/stock/market/deposit"),
    ("money_flow", "https://m.stock.naver.com/api/marketindex/deposit"),
    ("money_flow", "https://m.stock.naver.com/api/index/KOSPI/deposit"),
    ("money_flow", "https://finance.naver.com/sise/sise_deposit.naver"),
    ("news", "https://m.stock.naver.com/api/news/mainNews?page=1&pageSize=20"),
    ("news", "https://m.stock.naver.com/api/news/worldNews?page=1&pageSize=20"),
    ("news", "https://m.stock.naver.com/api/html/news/mainnews"),
    ("news", "https://m.stock.naver.com/api/index/KOSPI/news?pageSize=20&page=1"),
    ("news", "https://m.stock.naver.com/api/stock/005930/news?pageSize=5&page=1"),
    ("marketindex", "https://m.stock.naver.com/api/marketindex/exchangeList?page=1&pageSize=20"),
    ("marketindex", "https://m.stock.naver.com/api/marketindex/interestList?page=1&pageSize=20"),
    ("marketindex", "https://m.stock.naver.com/api/marketindex/exchange/FX_USDKRW"),
    ("marketindex", "https://m.stock.naver.com/api/marketindex/interest/IRR_CD91"),
    ("marketindex", "https://m.stock.naver.com/api/marketindex/home"),
]

# **길이만 보면 속는다** — 셸 HTML 도 12만 바이트다. 낱말이 걸리는지를 본다.
_API_WANT = {
    "internals": ["riseCount", "fallCount", "상승", "highPrice52", "upperLimit"],
    "sectors": ["industryName", "업종", "반도체", "changeRate"],
    "money_flow": ["예탁금", "deposit", "credit"],
    "news": ["articleId", "officeId", "title", "코스피"],
    "marketindex": ["USDKRW", "closePrice", "매매기준율", "국고채"],
}


_CHUNK = re.compile(r'https://ssl\.pstatic\.net/imgstock/fn/real/pc/_next/static/chunks/[^"\']+\.js')
# JS 묶음 안에서 API 경로처럼 보이는 조각. 따옴표 안의 "/api/..." 를 노린다.
_APIPATH = re.compile(r'["\'`](/api/[A-Za-z0-9_\-/{}$.:?=&]{4,120})["\'`]')
_HOSTPATH = re.compile(r'["\'`](https?://[a-z.]*stock\.naver\.com/api/[^"\'`]{4,120})["\'`]')


def probe_next_chunks(pages, dump_dir="data/market/raw"):
    """**셸 페이지의 JS 묶음을 열어 API 주소를 직접 읽는다.**

    네이버 금융이 Next.js 로 바뀐 뒤, 값은 브라우저가 API 로 받아 채운다.
    어느 주소인지는 짐작으로 맞히기 어렵다 — 2026-09-11 탐색에서 증시자금·
    기사·금리/환율 후보 열넷이 전부 404 였다. 그런데 **셸 안에 그 페이지가
    쓰는 JS 묶음 주소가 그대로 적혀 있고**, 묶음 안에는 호출하는 경로가
    문자열로 들어 있다. 그것을 긁어 오면 추측할 필요가 없다.

    묶음은 크므로 페이지마다 `app/...` 경로가 든 것만 골라 몇 개만 연다.
    """
    os.makedirs(dump_dir, exist_ok=True)
    lines = ["Next.js 묶음에서 API 주소 찾기 %s KST"
             % datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"), ""]
    for label, page_url in pages:
        lines.append("### %s\n    %s" % (label, page_url))
        try:
            shell = _get(page_url, referer="https://finance.naver.com/")
        except Exception as e:                                    # noqa: BLE001
            lines.append("    셸 실패: %s: %s\n" % (type(e).__name__, e))
            continue
        allc = list(dict.fromkeys(_CHUNK.findall(shell)))
        # **공용 묶음까지 본다.** 경로를 만드는 곳은 app 묶음이지만, 그 앞에
        # 붙는 기준 주소를 쥔 fetch 감싸개는 공용 묶음에 있다. app 만 뒤져서
        # 호스트가 하나도 안 나왔다(2026-09-11 08:31).
        chunks = [u for u in allc if "/app/" in u] + [u for u in allc if "/app/" not in u]
        chunks = chunks[:26]
        lines.append("    묶음 %d 개 중 %d 개를 연다 (app %d)"
                     % (len(allc), len(chunks), sum(1 for u in chunks if "/app/" in u)))
        found = set()
        for cu in chunks[:8]:
            try:
                js = _get(cu)
            except Exception as e:                                # noqa: BLE001
                lines.append("    묶음 실패 %s — %s" % (cu.rsplit("/", 1)[-1], e))
                continue
            found |= set(_APIPATH.findall(js)) | set(_HOSTPATH.findall(js))
        keep = sorted(x for x in found
                      if not any(b in x for b in ("/api/nlog", "/api/log", "sentry")))
        for x in keep[:60]:
            lines.append("      %s" % x)
        if not keep:
            lines.append("      (경로를 못 찾음)")

        # **경로만으로는 못 부른다** — finance.naver.com 에 붙였더니 네이버
        # 공통 오류 페이지(2,691 bytes)가 왔다. 그래서 ① 묶음에 등장하는
        # 네이버 호스트를 전부 모으고 ② 관심 경로가 나오는 자리의 앞뒤를
        # 그대로 떠서, 기준 주소가 어떻게 조립되는지 눈으로 볼 수 있게 한다.
        hosts, ctx = set(), []
        for cu in chunks:
            try:
                js = _get(cu)
            except Exception:                                     # noqa: BLE001
                continue
            hosts |= set(re.findall(r'https://[a-z0-9.\-]*naver\.com[a-z0-9/_\-]*', js))
            # fetch 감싸개(모듈 65164)가 기준 주소를 쥐고 있다. 그 정의와,
            # baseURL·API_HOST 처럼 기준 주소를 담을 만한 이름의 앞뒤를 뜬다.
            for m in re.finditer(r'65164:\(', js):
                ctx.append("[65164] " + js[m.start():m.start() + 420])
            for m in re.finditer(r'(?:baseURL|baseUrl|API_HOST|apiHost|NEXT_PUBLIC[A-Z_]*)', js):
                ctx.append("[base] " + js[max(0, m.start() - 140):m.start() + 200])
            for kw in ("domestic/market/trendDeposit", "domestic/news/list",
                       "securityService/marketindex", "DMINTE"):
                for m in re.finditer(re.escape(kw), js):
                    ctx.append(js[max(0, m.start() - 900):m.start() + 500])
        lines.append("    -- 묶음에 나오는 네이버 호스트 --")
        for h in sorted(hosts)[:40]:
            lines.append("      %s" % h)
        lines.append("    -- 관심 경로가 조립되는 자리 --")
        for c in ctx[:14]:
            lines.append("      …%s…" % re.sub(r"\s+", " ", c))
        lines.append("")
    with open(os.path.join(dump_dir, "probe_chunks.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print("\n".join(lines[:40]))
    print("... 전체는 %s/probe_chunks.txt" % dump_dir)


def probe_with_session(dump_dir="data/market/raw"):
    """**앱 페이지를 먼저 열어 쿠키를 받은 뒤** API 를 부른다.

    경로는 묶음에서 읽어 확정했고(`/api/domestic/market/trendDeposit` 등),
    감싸개는 `fetch(상대경로)` 뿐이라 요청은 **페이지와 같은 오리진**으로 간다.
    셸이 가리키는 오리진은 finance.naver.com 이다. 그런데 그대로 부르면 네이버
    공통 404 가 온다 — 호스트도 경로도 맞는데 404 라면 남는 설명은 **세션**이다.
    그래서 사람이 하는 순서 그대로 한다: 페이지를 열고, 받은 쿠키를 지닌 채
    같은 오리진의 API 를 부른다. 최종 주소(리다이렉트 후)도 함께 적는다.
    """
    import http.cookiejar
    jar = http.cookiejar.CookieJar()
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
    hdr = [("User-Agent", UA),
           ("Accept-Language", "ko-KR,ko;q=0.9,en;q=0.8")]

    def go(url, accept="*/*", referer=None):
        op.addheaders = hdr + [("Accept", accept)] + ([("Referer", referer)] if referer else [])
        try:
            with op.open(url, timeout=20) as r:
                return r.getcode(), r.geturl(), r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            return e.code, url, (e.read() or b"").decode("utf-8", "replace")[:400]
        except Exception as e:                                    # noqa: BLE001
            return None, url, "%s: %s" % (type(e).__name__, e)

    # **오리진을 리다이렉트가 알려 줬다**(2026-09-11 08:53).
    #   finance.naver.com/news/mainnews.naver → stock.naver.com/news/mainnews
    #   finance.naver.com/marketindex/        → stock.naver.com/market/marketindex
    # 앱은 finance 도 m.stock 도 아닌 **stock.naver.com** 에서 돈다. 감싸개가
    # 상대 경로로 부르므로 API 도 그 오리진이다.
    PAGES = [("증시자금동향", "https://stock.naver.com/market/stock/kr/deposit",
              ["https://stock.naver.com/api/domestic/market/trendDeposit?startIdx=0&pageSize=20",
               "https://stock.naver.com/api/domestic/market/trendDeposit/chart?startDate=20260801&endDate=20260911"]),
             ("증시 기사", "https://stock.naver.com/news/mainnews",
              ["https://stock.naver.com/api/domestic/news/list?startIdx=0&pageSize=20",
               "https://stock.naver.com/api/domestic/news/list?category=mainnews&startIdx=0&pageSize=20"]),
             # metals·energy 는 200 이고 exchange·majors 는 404 였다. 라우터가
             # "Route GET:… not found" 라고 또렷이 답하므로 **이름만 맞히면 된다.**
             ("시장지표", "https://stock.naver.com/market/marketindex",
              ["https://stock.naver.com/api/securityService/marketindex/metals",
               # 묶음을 읽으니 exchange 는 **뒤에 코드가 붙는 경로**이고
               # (모듈 83359: r+"/"+e), majors 는 인자를 받는다(모듈 8929).
               "https://stock.naver.com/api/securityService/marketindex/exchange/FX_USDKRW",
               # **목록은 majors/<분류>** 다 — majors/exchange 가 200 이었다.
               "https://stock.naver.com/api/securityService/marketindex/majors/exchange",
               "https://stock.naver.com/api/securityService/marketindex/majors/bond",
               # nlog 이름표가 COFIX 를 **DMINTE**(국내금리) 아래 둔다 —
               # 분류명이 그 계열일 것이다.
               "https://stock.naver.com/api/securityService/marketindex/majors/dminte",
               "https://stock.naver.com/api/securityService/marketindex/majors/dmInte",
               "https://stock.naver.com/api/securityService/marketindex/majors/domesticInte",
               "https://stock.naver.com/api/securityService/marketindex/majors/domesticInterestRate",
               "https://stock.naver.com/api/securityService/marketindex/majors/krRate",
               "https://stock.naver.com/api/securityService/marketindex/majors/marketRate"])]

    lines = ["세션을 지닌 채 API 부르기 %s KST"
             % datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"), ""]
    for label, page, apis in PAGES:
        code, final, body = go(page, accept="text/html,*/*")
        lines.append("### %s" % label)
        lines.append("    페이지 %s → HTTP %s · 최종주소 %s · %d bytes"
                     % (page, code, final, len(body)))
        lines.append("    받은 쿠키: %s" % ([c.name for c in jar] or "없음"))
        for api in apis:
            c2, f2, b2 = go(api, accept="application/json, text/plain, */*", referer=final)
            looks_json = b2.lstrip()[:1] in ("{", "[")
            lines.append("    API %s" % api)
            lines.append("        HTTP %s · %d bytes · %s"
                         % (c2, len(b2), "JSON!" if looks_json else "JSON 아님"))
            lines.append("        앞머리: %s" % re.sub(r"\s+", " ", b2[:200]))
            if looks_json:
                fn = os.path.join(dump_dir, "session_%s.json"
                                  % api.rstrip("/").rsplit("/", 1)[-1].split("?")[0])
                os.makedirs(dump_dir, exist_ok=True)
                with open(fn, "w", encoding="utf-8") as f:
                    f.write(api + "\n\n" + b2[:200000])
                lines.append("        남김: %s" % fn)
        lines.append("")
    os.makedirs(dump_dir, exist_ok=True)
    with open(os.path.join(dump_dir, "probe_session.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print("\n".join(lines))


def probe_limit_sources(dump_dir="data/market/raw"):
    """**상한가·하한가 종목명을 줄 다른 원천을 찾는다.** 진단 전용.

    옛 화면(`sise_upper.naver`)은 2026-09-10 개편 뒤 React 셸만 준다.
    등락 종목 수는 지수 API 에서 오므로 「상한가 열둘」이라고 말하는데
    명단은 0 건인 상태가 이어졌다. 네 갈래를 한 번에 두드려 본다.

      ① 새 네이버 앱 API   — 업종·수급을 되찾은 것과 같은 계열
      ② 다음 금융 API      — 같은 값을 다른 회사가 준다
      ③ KRX 정보데이터     — 전종목 시세에서 등락률로 추려 낸다
      ④ 앱 페이지의 JS 묶음 — 위가 다 안 되면 주소를 직접 읽는다

    셋 다 값을 주지 않으면 ④ 가 다음 시도의 실마리를 남긴다.
    """
    os.makedirs(dump_dir, exist_ok=True)
    lines = ["상한가 명단 원천 탐색 %s KST"
             % datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"),
             "(수집 결과는 바꾸지 않는다. 무엇이 값을 주는지만 적는다.)", ""]

    # ① 새 네이버 앱 계열 — 되찾은 API 들과 같은 오리진·모양으로 짐작한다.
    naver = [
        "https://m.stock.naver.com/api/stocks/upperLimit?page=1&pageSize=100",
        "https://m.stock.naver.com/api/stocks/lowerLimit?page=1&pageSize=100",
        "https://m.stock.naver.com/api/stocks/upDownLimit/upper?page=1&pageSize=100",
        "https://m.stock.naver.com/api/stocks/ranking/upperLimit?page=1&pageSize=100",
        "https://stock.naver.com/api/domestic/ranking/upperLimit?startIdx=0&pageSize=100",
        "https://stock.naver.com/api/domestic/stock/upperLimit?startIdx=0&pageSize=100",
        "https://stock.naver.com/api/domestic/market/upperLimit?startIdx=0&pageSize=100",
    ]
    # ② 다음 금융 — 오리진이 달라 네이버 개편과 무관하다. 1차 후보 셋이
    #    **404 가 아니라 500** 을 돌려줬다(경로는 있는데 인자가 틀렸다는 뜻).
    #    다음의 실제 모양은 `/api/trend/rises` 에 `change=UPPER_LIMIT` 이다.
    daum = [
        "https://finance.daum.net/api/trend/rises?market=KOSPI&change=UPPER_LIMIT"
        "&perPage=30&page=1&pagination=true",
        "https://finance.daum.net/api/trend/falls?market=KOSPI&change=LOWER_LIMIT"
        "&perPage=30&page=1&pagination=true",
        "https://finance.daum.net/api/trend/rises?market=KOSDAQ&change=UPPER_LIMIT"
        "&perPage=30&page=1&pagination=true",
    ]
    for group, urls in (("네이버 앱", naver), ("다음 금융", daum)):
        for url in urls:
            if "daum" in url:
                # 다음은 Referer 를 보지만 `X-Requested-With` 를 달면 오히려
                # 500 을 준다(2026-09-14 1차 탐색). 떼고 다시 두드린다.
                ref, extra = ("https://finance.daum.net/domestic/rises",
                              {"Accept": "application/json, text/plain, */*"})
            else:
                ref, extra = ("https://m.stock.naver.com/",
                              {"Accept": "application/json, text/plain, */*"})
            try:
                body, ok = _get(url, referer=ref, headers=extra), True
            except Exception as e:                                # noqa: BLE001
                body, ok = "%s: %s" % (type(e).__name__, e), False
            # 종목코드 여섯 자리가 여럿 보이면 명단일 가능성이 크다.
            codes = len(set(re.findall(r'"(\d{6})"', body))) if ok else 0
            verdict = ("쓸모" if codes >= 3 else
                       ("셸" if ok and _is_next_shell(body) else
                        ("빈손" if ok else "실패")))
            lines.append("[%s] %s" % (group, url))
            lines.append("    %s · %d bytes · 종목코드 %d 개"
                         % (verdict, len(body), codes))
            if verdict != "쓸모":
                lines.append("    앞머리: %s" % re.sub(r"\s+", " ", body[:150]))
            else:
                with open(os.path.join(dump_dir, "limitsrc_%d.json" % len(lines)),
                          "w", encoding="utf-8") as f:
                    f.write(body[:300000])
    lines.append("")

    # ③ KRX 전종목 시세 — 상한가 표가 따로 없어도 **등락률로 추려 낼 수 있다.**
    #    수집 서버 IP 가 막혀 상시 실패해 왔지만(krx:allstocks), 이 경로는
    #    따로 확인한 적이 없으므로 한 번 두드려 본다.
    # **날짜를 여러 개 넣어 본다.** 1차 탐색에서 오늘(개장 전)로 물었더니
    # 403 이 아니라 400 이 왔다 — 막힌 것이 아니라 자료가 없는 날이었다.
    lines.append("### KRX 전종목 시세 (등락률로 추려 내기)")
    days = []
    d0 = datetime.now(KST)
    for back in range(0, 6):
        days.append((d0 - timedelta(days=back)).strftime("%Y%m%d"))
    for trd in days:
        try:
            rows = krx_json("dbms/MDC/STAT/standard/MDCSTAT01501",
                            mktId="ALL", trdDd=trd, share="1", money="1")
        except Exception as e:                                    # noqa: BLE001
            lines.append("    %s · 실패 %s: %s" % (trd, type(e).__name__, str(e)[:90]))
            continue
        if not rows:
            lines.append("    %s · 빈 응답" % trd)
            continue
        up = [r for r in rows if (_num(r.get("FLUC_RT")) or 0) >= 29.0]
        dn = [r for r in rows if (_num(r.get("FLUC_RT")) or 0) <= -29.0]
        lines.append("    %s · **%d 종목** · 상한가 후보 %d · 하한가 후보 %d"
                     % (trd, len(rows), len(up), len(dn)))
        lines.append("    들어 있는 칸: %s" % ", ".join(sorted(rows[0].keys())))
        for r in up[:12]:
            lines.append("      %s %s %s %s%%" % (r.get("ISU_SRT_CD"), r.get("ISU_ABBRV"),
                                                  r.get("MKT_NM"), r.get("FLUC_RT")))
        break                                   # 값을 준 첫 날짜에서 멈춘다
    lines.append("")

    # ④ **새 앱의 랭킹 화면을 먼저 찾는다.** 2차까지는 옛 `finance.naver.com`
    #    화면의 묶음을 뒤졌는데, 거기에는 값 경로가 들어 있지 않았다(커뮤니티·
    #    마이자산 경로만 나왔다). 금리·환율을 되찾을 때 통한 방법은 **그 값을
    #    실제로 그리는 앱 페이지**를 열고 그 묶음을 보는 것이었다. 그러니
    #    먼저 어떤 랭킹 주소가 살아 있는지부터 확인한다.
    # **짐작을 그만두고 앱이 들고 있는 경로 목록을 읽는다.** 3차까지 주소를
    # 여섯씩 찍어 보았지만 전부 404 였다. Next.js 앱은 `_buildManifest.js` 에
    # **모든 페이지 경로**를 적어 두고, 사이트맵에도 같은 것이 들어 있다.
    # 거기서 랭킹 화면의 진짜 주소를 읽어 오면 찍을 필요가 없다.
    lines.append("### 앱이 들고 있는 경로 목록 읽기 (짐작하지 않는다)")
    routes = []
    try:
        shell = _get("https://finance.naver.com/sise/sise_upper.naver",
                     referer="https://finance.naver.com/")
        bid = re.search(r'"buildId"\s*:\s*"([^"]+)"', shell)
        if not bid:
            m = re.search(r'_next/static/([^/"]+)/_buildManifest\.js', shell)
            bid = m
        lines.append("    buildId: %s" % (bid.group(1) if bid else "못 찾음"))
        if bid:
            for base in ("https://ssl.pstatic.net/imgstock/fn/real/pc",
                         "https://finance.naver.com"):
                man = "%s/_next/static/%s/_buildManifest.js" % (base, bid.group(1))
                try:
                    js = _get(man, referer="https://finance.naver.com/")
                except Exception as e:                            # noqa: BLE001
                    lines.append("    %s → %s" % (man[-46:], str(e)[:40]))
                    continue
                routes = sorted(set(re.findall(r'"(/[^"]{2,80})"', js)))
                lines.append("    %s → 경로 %d 개" % (man[-46:], len(routes)))
                break
    except Exception as e:                                        # noqa: BLE001
        lines.append("    셸/매니페스트 실패 %s: %s" % (type(e).__name__, str(e)[:90]))
    want = [r for r in routes
            if any(w in r.lower() for w in ("upper", "lower", "rank", "sise", "updown"))]
    lines.append("    그중 눈에 띄는 것 %d 개:" % len(want))
    for r in want[:40]:
        lines.append("      %s" % r)
    if not want and routes:
        lines.append("    (걸린 것이 없어 앞 40 개를 그대로 적는다)")
        for r in routes[:40]:
            lines.append("      %s" % r)
    lines.append("")

    # ⑤ **야후 스크리너.** 여태 네이버·다음·KRX 만 두드렸는데, 이 수집기가
    #    날마다 멀쩡히 붙고 있는 곳이 하나 더 있다 — 야후다. 예약 스크리너
    #    `day_gainers` 를 한국 지역으로 부르면 그날 많이 오른 종목이 등락률
    #    순으로 온다. **가격제한폭이 ±30% 이므로 맨 위가 곧 상한가다.**
    lines.append("### 야후 스크리너 (한 번도 안 해 본 길)")
    for url in (
        "https://query1.finance.yahoo.com/v1/finance/screener/predefined/saved"
        "?scrIds=day_gainers&count=100&region=KR&lang=ko-KR",
        "https://query2.finance.yahoo.com/v1/finance/screener/predefined/saved"
        "?scrIds=day_gainers&count=100&region=KR",
        "https://query1.finance.yahoo.com/v1/finance/trending/KR?count=50",
    ):
        try:
            body = _get(url)
            j = json.loads(body)
            quotes = (((j.get("finance") or {}).get("result") or [{}])[0]
                      .get("quotes") or [])
            lines.append("    200 · %d bytes · 종목 %d 개 · %s"
                         % (len(body), len(quotes), url[-58:]))
            for q in quotes[:12]:
                lines.append("      %s %s %s%%"
                             % (q.get("symbol"), q.get("shortName"),
                                q.get("regularMarketChangePercent")))
            if quotes:
                with open(os.path.join(dump_dir, "yahoo_gainers_kr.json"),
                          "w", encoding="utf-8") as f:
                    json.dump(quotes[:60], f, ensure_ascii=False, indent=1)
        except Exception as e:                                    # noqa: BLE001
            lines.append("    실패 · %s · %s" % (str(e)[:44], url[-58:]))
    lines.append("")

    # 사이트맵도 같은 목록을 준다 — 매니페스트가 막히면 이쪽이 답이 된다.
    lines.append("### 사이트맵")
    for sm in ("https://stock.naver.com/sitemap.xml",
               "https://m.stock.naver.com/sitemap.xml",
               "https://finance.naver.com/sitemap.xml"):
        try:
            body = _get(sm, referer="https://finance.naver.com/")
            locs = re.findall(r"<loc>([^<]+)</loc>", body)[:12]
            lines.append("    %s → %d bytes · %d 주소" % (sm, len(body), len(locs)))
            for u in locs:
                lines.append("      %s" % u)
        except Exception as e:                                    # noqa: BLE001
            lines.append("    %s → %s" % (sm, str(e)[:40]))

    path = os.path.join(dump_dir, "limit_sources.txt")
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    print("\n".join(lines))
    return path


def probe_naver_api(dump_dir="data/market/raw"):
    """네이버 API 후보를 훑어 응답을 그대로 남긴다. 진단 전용."""
    os.makedirs(dump_dir, exist_ok=True)
    lines = ["네이버 API 탐색 %s KST" % datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"),
             "(원천이 실패한 날에만 돈다. 수집 결과는 바꾸지 않는다.)", ""]
    for i, (group, url) in enumerate(_API_CANDIDATES):
        try:
            # **Referer 를 그 API 를 부르는 앱 페이지로 맞춘다.** 네이버는 오리진이
            # 어긋난 요청에 404 를 준다. finance 쪽 경로에 m.stock Referer 를
            # 달아 보내던 것이 계속 404 로 돌아온 까닭일 수 있다.
            if "finance.naver.com/api/domestic/market" in url:
                ref = "https://finance.naver.com/market/stock/kr/deposit"
            elif "finance.naver.com/api/domestic/news" in url:
                ref = "https://finance.naver.com/news/mainnews.naver"
            elif "finance.naver.com/api/securityService" in url:
                ref = "https://finance.naver.com/marketindex/"
            elif "finance.naver.com" in url:
                ref = "https://finance.naver.com/"
            else:
                ref = "https://m.stock.naver.com/"
            body = _get(url, referer=ref,
                        headers={"Accept": "application/json, text/plain, */*"})
            ok = True
        except Exception as e:                                    # noqa: BLE001
            body, ok = "%s: %s" % (type(e).__name__, e), False
        shell = "_next/static" in body or "self.__next_f" in body
        hits = [w for w in _API_WANT.get(group, []) if w in body]
        verdict = "쓸모" if (ok and hits and not shell) else ("셸" if shell else
                                                            ("빈손" if ok else "실패"))
        lines.append("[%s] %s" % (group, url))
        lines.append("    %s · %d bytes · 걸린 낱말 %s" % (verdict, len(body), hits or "없음"))
        if not ok or verdict == "빈손":
            lines.append("    응답 앞머리: %s" % re.sub(r"\s+", " ", body[:160]))
        if ok:
            fn = os.path.join(dump_dir, "probe_%02d_%s.txt" % (i, group))
            with open(fn, "w", encoding="utf-8") as f:
                f.write(url + "\n\n" + body[:200000])
            lines.append("    남김: %s" % fn)
            lines.append("    앞머리: %s" % re.sub(r"\s+", " ", body[:240]))
        lines.append("")
    with open(os.path.join(dump_dir, "probe.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print("\n".join(lines[:6]))
    print("... 전체는 %s/probe.txt" % dump_dir)


def main():
    now = datetime.now(KST)
    out = {
        "generated_at_kst": now.strftime("%Y-%m-%d %H:%M:%S"),
        "generated_at_utc": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S"),
        "sources": {},
        "indices": {},
        "stocks": {},
    }

    for name, sym in YAHOO_INDEX.items():
        v, st = run(name, yahoo_quote, sym)
        if v:
            out["indices"][name] = v
        out["sources"]["yahoo:" + name] = st

    for name, sym in YAHOO_STOCKS.items():
        v, st = run(name, yahoo_quote, sym)
        if v:
            out["stocks"][name] = attach_note(name, v)
        out["sources"]["yahoo:" + sym] = st

    # 증권업 동향의 수치 쪽 — 미래에셋증권과 동종 주가·기간 수익률
    for name, sym in YAHOO_BROKER_STOCKS.items():
        v, st = run(name, yahoo_quote, sym)
        if v:
            out.setdefault("broker_stocks", {})[name] = v
        out["sources"]["yahoo:" + sym] = st

    # 환율 — 원화 크로스를 만들 달러 상대 통화쌍. 나머지 다리는 indices 에 있다.
    for name, sym in YAHOO_FX.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:fx:" + sym] = st
        if v:
            out.setdefault("fx_pairs", {})[name] = v

    # 국내 상장 ETF — 고객이 실제로 사는 물건
    for name, sym in YAHOO_KR_ETF.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:etf:" + sym] = st
        if v:
            out.setdefault("kr_etf", {})[name] = attach_note(name, v)

    # 미국 업종 ETF · 미국 개별 종목 — 모닝 브리핑에서 국내 개장 전 흐름을 본다
    for name, sym in YAHOO_US_SECTORS.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:sector:" + sym] = st
        if v:
            out.setdefault("us_sectors", {})[name] = attach_note(name, v)
    for name, sym in YAHOO_US_STOCKS.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:us:" + sym] = st
        if v:
            out.setdefault("us_stocks", {})[name] = attach_note(name, v)
    for name, sym in YAHOO_EU_STOCKS.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:eu:" + sym] = st
        if v:
            out.setdefault("eu_stocks", {})[name] = attach_note(name, v)
    for name, sym in YAHOO_JP_STOCKS.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:jp:" + sym] = st
        if v:
            out.setdefault("jp_stocks", {})[name] = attach_note(name, v)
    for name, sym in YAHOO_CN_STOCKS.items():
        v, st = run(name, yahoo_quote, sym)
        out["sources"]["yahoo:cn:" + sym] = st
        if v:
            out.setdefault("cn_stocks", {})[name] = attach_note(name, v)

    # 미 국채 — 야후에 2년물 심볼이 없어 재무부 원본 곡선을 받는다
    v, st = run("treasury", treasury_yields, now)
    out["sources"]["treasury:curve"] = st
    if v:
        out["rates_us"] = v

    # 실질금리(TIPS)와 기대인플레이션 — 같은 재무부 CSV, type 만 다르다
    v, st = run("treasury_real", treasury_real_yields, now)
    out["sources"]["treasury:real_curve"] = st
    if v:
        out["rates_us_real"] = v
        # 기대인플레이션 = 명목 − 실질. 두 곡선의 기준일이 같을 때만 낸다.
        nom = out.get("rates_us", {})
        if nom.get("date") == v.get("date"):
            bei = {k: round(nom["curve"][k] - v["curve"][k], 3)
                   for k in v["curve"] if k in nom.get("curve", {})}
            out["breakeven"] = {
                "unit": "%", "date": v["date"], "curve": bei,
                "note": "기대인플레이션(브레이크이븐) = 명목 국채금리 − 물가연동채(TIPS) 실질금리",
                "source_url": "https://home.treasury.gov (명목·실질 곡선 차)",
            }
            bp_ = breakeven_perf(nom, v)
            if bp_:
                out["breakeven"]["perf"] = bp_
            nc, rc = nom.get("prev_curve") or {}, v.get("prev_curve") or {}
            chg = {k: round((bei[k] - (nc[k] - rc[k])) * 100)
                   for k in bei if k in nc and k in rc}
            if chg:
                out["breakeven"]["change_bp"] = chg

    # 실효 연방기금금리 — 선물 내재금리를 견줄 실측 정책금리
    v, st = run("nyfed_effr", nyfed_effr)
    out["sources"]["nyfed:effr"] = st
    if v:
        out["policy_rate_us"] = v

    # 지수 일별시세 — 거래대금은 야후에 없고, 전 거래일을 되짚을 때 필요하다.
    # KPI200 은 쪽을 더 받는다. 야후의 ^KS200 은 일봉 이력이 짧아 기간
    # 수익률이 통째로 비는데(8/22 확인), 선물을 이야기할 때 되짚을 기준이
    # 바로 이 지수라 여기서 계열을 확보해 붙인다.
    # KPI200 은 쪽을 더 불러도 네이버가 20행 남짓에서 끊는다(14쪽 -> 20행,
    # 8/22 확인). 그래서 1주까지만 닿고 1개월부터는 비는데, 그 사유를 자료에
    # 적어 둔다. 지어내지 않고 「왜 없는지」를 남기는 쪽이다.
    #
    # 2026-09-18 부터 첫 자리는 **다음 금융**이다 — 네이버가 지수 거래대금을
    # 걷어냈기 때문이다(`index_daily` 머리말에 내력을 적어 두었다). KPI200 은
    # 다음에서의 시장 이름을 모르므로 옛 길로 떨어지고, 그 길이 410 이라
    # 지금은 빈다. 모르는 이름을 그럴듯하게 적어 넣지 않는다 — 비는 것은
    # 자료에 그대로 남는다.
    for code, pages in (("KOSPI", 2), ("KOSDAQ", 2), ("KPI200", 6)):
        v, st = run("daily", index_daily, code, pages)
        out["sources"]["daily:" + code] = st
        if v:
            out.setdefault("index_daily", {})[code.lower()] = v

    # ^KS200 의 기간 수익률은 **네이버 계열을 먼저 쓴다.**
    #
    # 야후가 값을 내주기는 하는데 믿을 수 없다. 8/22 에 야후는 1주 +1.47% ·
    # 1개월 +1.47% · 1년 +158.3% 를 냈다. 1주와 1개월이 같고 그 값이 곧
    # **당일 등락률**이다 — 일봉이 두어 개뿐이라 두 구간이 같은 봉을 짚은
    # 것이다. 1년 +158.3% 도 코스피(+120.04%)보다 한참 높다. 같은 날 네이버
    # 계열로 되짚으면 1주 &minus;0.18% 로 코스피(&minus;0.93%)와 맞는다.
    #
    # 그래서 「야후가 비었을 때만 채운다」로는 부족하다 — 야후가 **틀린 값을
    # 채워 두면** 그대로 나간다. 계열이 있으면 언제나 네이버가 이긴다.
    ks2, kd2 = out["indices"].get("kospi200"), (out.get("index_daily") or {}).get("kpi200")
    if ks2 and kd2:
        ks2.pop("perf", None)
        bars = sorted((_iso(r["date"]), r["close"]) for r in kd2.get("series") or []
                      if _iso(r.get("date")) and r.get("close"))
        p = _perf(bars, ks2["close"]) if len(bars) > 2 else None
        if p:
            # 출처를 이름으로 적는다 — 2026-09-18 부터 이 계열은 다음
            # 금융에서 온다(네이버가 끊겨 갈아 끼웠다). 자료에 실려 나가는
            # 문구라 바뀐 자리를 그대로 두면 읽는 사람을 속이게 된다.
            p["basis"] = ("%s 일별시세 (야후 ^KS200 은 일봉 이력이 짧다)"
                          % ("다음 금융 KPI200"
                             if "daum.net" in (kd2.get("source_url") or "")
                             else "네이버 KPI200"))
            ks2["perf"] = p
            missing = [h for h in ("m1", "m3", "m6", "y1", "ytd") if h not in p]
            if missing:
                ks2["perf_note"] = (
                    "KPI200 일별시세가 %d행(%s부터)뿐이라 %s 는 되짚지 못했다"
                    % (len(bars), bars[0][0].isoformat(), "·".join(missing)))
        else:
            ks2["perf_note"] = ("야후 ^KS200 일봉이 짧고 일별시세 계열도 %d행뿐이라 "
                                "기간 수익률을 낼 수 없다" % len(bars))

    # VKOSPI — 야후에 없다
    v, st = run("vkospi", naver_vkospi)
    out["sources"]["naver:vkospi"] = st
    if v:
        out["vkospi"] = v

    # 연방기금 금리선물에서 시장이 보는 정책금리를 되짚는다 (내재금리 = 100 - 가격)
    ff = out["indices"].get("fedfunds_fut")
    if ff and ff.get("close"):
        implied = round(100 - ff["close"], 4)
        out["fed_implied"] = {
            "contract_price": ff["close"],
            "implied_rate_pct": implied,
            "quote_date": ff.get("date"),
            "note": "해당 결제월의 평균 연방기금금리 기대치. policy_rate_us.effr 와 견주십시오 "
                    "— 단기 국채와 견주면 안 됩니다(국채는 정책금리 위에서 거래되는 게 보통)",
            "source": "CBOT 30일 연방기금 금리선물 (ZQ=F)",
        }
        # 실측 정책금리 대비 몇 bp 인지까지 내준다. 부호가 곧 인상/인하 기대다.
        eff = out.get("policy_rate_us", {}).get("effr_pct")
        if eff is not None:
            out["fed_implied"]["effr_pct"] = eff
            out["fed_implied"]["vs_effr_bp"] = round((implied - eff) * 100)
        # 기간 변화(bp). ZQ=F 의 perf 는 **가격** 등락률(%)이라 그대로 쓰면 안
        # 된다 — 내재금리는 100 − 가격이므로 가격이 오르면 금리는 내린다.
        # 등락률로 그때의 가격을 되짚어 금리 차이로 바꾼다.
        pp = ff.get("perf") or {}
        rp = {}
        for h in ("w1", "m1", "m3", "m6", "y1", "ytd"):
            v = pp.get(h)
            if v is None or v <= -100:
                continue
            then_price = ff["close"] / (1 + v / 100.0)
            rp[h] = round(((100 - ff["close"]) - (100 - then_price)) * 100, 1)
        if rp:
            rp["unit"] = "bp"
            rp["basis"] = "내재금리(100 − 가격) 기준. 선물 가격 등락률에서 되짚었다"
            out["fed_implied"]["perf"] = rp

    # 네이버 — 야후에 없는 업종별 등락률과 투자자별 수급
    v, st = run("sectors", naver_sectors)
    out["sources"]["naver:sectors"] = st
    if v:
        out["sectors"] = {"all": v, "top5": v[:5], "bottom5": v[-5:]}

    v, st = run("investors", naver_investors, now, "data/market/raw")
    out["sources"]["naver:investors"] = st
    if v:
        out["investors_kospi"] = v
    # 코스닥도 같은 API 로 — 수급 표의 코스닥 칸에 연기금·기타법인을 채운다.
    v, st = run("investors_kosdaq", naver_investors_api, now, "KOSDAQ", 30, "data/market/raw")
    out["sources"]["naver:investors_kosdaq"] = st
    if v:
        out["investors_kosdaq"] = v

    # 지수 한 장에서 등락 종목 수·투자자별·프로그램 매매·장중 고저.
    # **API 를 먼저 부르고, 안 되면 옛 긁기로 물러선다**(2026-09-10 개편).
    for code in ("KOSPI", "KOSDAQ"):
        v, st = run("market_api", naver_market_api, code, "data/market/raw")
        out["sources"]["naver:market_api:" + code] = st
        if not v:
            v, st2 = run("market", naver_market_page, code, "data/market/raw")
            out["sources"]["naver:market:" + code] = st2
        if v:
            out.setdefault("market_internals", {})[code.lower()] = v

    # 개장 전이면 등락 종목 수·업종이 0 으로 오므로 직전 마감분을 이어 붙인다
    carry_kr_session(out, now)

    # 국내 시장금리
    v, st = run("rates", naver_rates, "data/market/raw")
    out["sources"]["naver:rates"] = st
    if v:
        out["rates_kr"] = v

    # 유가·금의 국내 마감(15:30 KST) 시점 값 — 5분봉에서 뽑는다
    kd = (out.get("indices", {}).get("kospi") or {}).get("date")
    if kd:
        for name, sym in (("wti", "CL=F"), ("brent", "BZ=F"), ("gold", "GC=F")):
            v, st = run(name, yahoo_intraday_at, sym, kd, "15:30")
            out["sources"]["yahoo:1530:" + name] = st
            if v:
                out.setdefault("at_kr_close", {})[name] = v

    # 원/달러 두 번째 출처
    v, st = run("usdkrw2", naver_usdkrw)
    out["sources"]["naver:usdkrw"] = st
    if v:
        out["usdkrw_naver"] = v

    # 국고채 만기별 — 한국은행 ECOS
    v, st = run("ecos", ecos_rates, now, "data/market/raw")
    out["sources"]["ecos:rates"] = st
    if v:
        out["rates_ecos"] = v
        for key in ("ktb1y", "ktb5y", "ktb10y"):
            if key in v:
                out.setdefault("rates_kr", {})[key] = v[key]["value"]

    # 선물 투자자별 — KRX OTP 정식 경로
    v, st = run("futures", krx_futures_investors, now, "data/market/raw")
    out["sources"]["krx:futures_investors"] = st
    if v:
        out["futures_investors"] = v

    # 선물 투자자별 — 데스크톱에는 없고 모바일 JSON 에만 있다
    v, st = run("futures_naver", naver_futures, "data/market/raw")
    out["sources"]["naver:futures"] = st
    if v:
        out["futures"] = v

    # 증시자금동향 — 고객예탁금·신용잔고
    v, st = run("moneyflow", naver_money_flow, "data/market/raw")
    out["sources"]["naver:money_flow"] = st
    if v:
        out["money_flow"] = v

    # 그날 증시 기사 본문 — 시세 화면에 없는 수치(선물 수급·반대매매)를 여기서 건진다
    v, st = run("news", naver_news, now)
    out["sources"]["naver:news"] = st
    if v:
        out["news"] = v

    # 증권업종과 미래에셋증권 **자체**의 이슈. 리서치 자료가 아니라 회사 소식이다.
    v, st = run("broker_news", broker_news, now)
    out["sources"]["naver:broker_news"] = st
    if v:
        out["broker_news"] = v
        st["about_mirae"] = v.get("about_mirae")
        st["about_sector"] = v.get("about_sector")

    # 증권업 **전체** 이슈 — 개별 종목뉴스로는 안 잡힌다. 그날 기사에서 건진다.
    try:
        si = sector_issues((out.get("news") or {}).get("articles"))
        if si["count"]:
            out.setdefault("broker_news", {})["sector_issues"] = si["issues"]
        out["sources"]["derived:sector_issues"] = {"ok": bool(si["count"]),
                                                   "count": si["count"]}
        if not si["count"]:
            out["sources"]["derived:sector_issues"]["error"] = \
                "오늘 기사에 증권업 전반 이슈가 없다(말투로만 쓰인 것은 세지 않는다)"
    except Exception as e:                                        # noqa: BLE001
        out["sources"]["derived:sector_issues"] = {
            "ok": False, "error": "%s: %s" % (type(e).__name__, e)}

    # 외국계 IB · 해외 투자전문가가 말한 문장. 받아 둔 본문을 훑을 뿐이라 공짜다.
    try:
        ib = ib_mentions((out.get("news") or {}).get("articles"),
                         (out.get("broker_news") or {}).get("mirae"),
                         (out.get("broker_news") or {}).get("sector"))
        if ib["count"]:
            out["ib_mentions"] = ib
        out["sources"]["derived:ib_mentions"] = {"ok": bool(ib["count"]),
                                                 "count": ib["count"],
                                                 "names": ib["names"][:12]}
        if not ib["count"]:
            out["sources"]["derived:ib_mentions"]["error"] = \
                "오늘 기사 본문에 외국계 IB·전문가 언급이 없다"
    except Exception as e:                                        # noqa: BLE001
        out["sources"]["derived:ib_mentions"] = {
            "ok": False, "error": "%s: %s" % (type(e).__name__, e)}

    # KRX 공식 오픈API — 인증키(KRX_AUTH_KEY)가 있으면 선물 투자자별이 열린다
    v, st = run("krx_openapi", krx_openapi, now, os.environ.get("KRX_AUTH_KEY"))
    out["sources"]["krx:openapi"] = st
    if v:
        out["krx_futures"] = v

    # 상한가·하한가 종목명 (개수는 market_internals.breadth 에 있다)
    # **되찾았다**(2026-09-14). 2026-09-10 개편 뒤 나흘 동안 못 받던 것을
    # 브라우저로 화면을 열어 오가는 요청을 보고 주소를 찾았다 —
    # `stock.naver.com/api/domestic/market/stock/default` (naver_limit_api).
    # 그전 다섯 바퀴는 모두 주소를 찍어서 맞히려던 것이었고 전부 빗나갔다.
    # **짐작이 다섯 번 빗나가면 방법을 바꾸는 것이 여섯 번째 짐작보다 낫다.**
    #
    # KRX 전종목 시세를 1순위로 두었다가 물린 자리이기도 하다. `getJsonData`
    # 의 400 이 날짜 탓인 줄 알고 직전 거래일을 넣어 봤지만 여섯 날짜 모두
    # 400 이었고, 전종목을 상한·하한으로 두 번 받느라 수집 한 판이 9분을
    # 넘겼다. 지금은 탐색(`probe_limit_sources`)에만 남겨 두었다.
    for kind in ("upper", "lower"):
        v, st = run("limit", naver_limit_names, kind, "data/market/raw")
        out["sources"]["naver:limit:" + kind] = st
        if v:
            out.setdefault("limit_names", {})[kind] = v

    # KRX — 러너 IP를 막는 것으로 보인다(400 -> 헤더 보강 후 403).
    # 한 번만 시도해 상태를 기록하고, 실패해도 나머지 원천으로 진행한다.
    v, st = run("allstocks", krx_json, "dbms/MDC/STAT/standard/MDCSTAT01501",
                mktId="ALL", trdDd=now.strftime("%Y%m%d"), share="1", money="1")
    out["sources"]["krx:allstocks"] = st
    if v:
        out.setdefault("krx", {})["allstocks"] = v[:60]

    # 환율 표 — 위에서 받은 통화쌍을 모아 원화 크로스까지 만든다
    try:
        fx = build_fx(out)
        if fx:
            out["fx"] = fx
        out["sources"]["derived:fx"] = {"ok": bool(fx),
                                        "rows": len(fx["rows"]) if fx else 0}
    except Exception as e:                                        # noqa: BLE001
        out["sources"]["derived:fx"] = {"ok": False,
                                        "error": "%s: %s" % (type(e).__name__, e)}

    # 네이버 스냅숏 항목의 기간 변화 — 쌓아 둔 history.json 으로 만든다.
    # 반드시 latest.json 을 쓰기 **전에**, update_history 보다 **먼저** 돈다.
    try:
        attach_history_perf(out)
    except Exception as e:                                        # noqa: BLE001
        out["sources"]["derived:history_perf"] = {
            "ok": False, "error": "%s: %s" % (type(e).__name__, e)}

    # ── 매물대 근사 (요건 8) ──────────────────────────────────────
    for mkt in ("kospi", "kosdaq"):
        try:
            ser = (out.get("index_daily", {}).get(mkt) or {}).get("series") or []
            v = supply_bands(ser)
            if v:
                out.setdefault("supply_bands", {})[mkt] = v
                out["sources"]["derived:supply_bands:" + mkt] = {"ok": True}
        except Exception as e:                                    # noqa: BLE001
            out["sources"]["derived:supply_bands:" + mkt] = {
                "ok": False, "error": "%s: %s" % (type(e).__name__, e)}

    # ── 실적·컨퍼런스콜 (요건 3) ─────────────────────────────────
    try:
        _names = sorted(set(list(YAHOO_STOCKS) + list(YAHOO_US_STOCKS)),
                        key=len, reverse=True)
        _ea = earnings_from_news((out.get("news") or {}).get("articles"), _names)
        out["earnings"] = {
            "items": _ea,
            "count": len(_ea),
            "with_call": sum(1 for x in _ea if x["has_call"]),
            "basis": ("그날 수집한 기사 본문에서 회사 이름과 실적 표현이 같은 "
                      "문장에 있는 대목만 뽑았다. 문장은 원문 그대로다"),
        }
        out["sources"]["derived:earnings"] = {"ok": True, "found": len(_ea)}
    except Exception as e:                                        # noqa: BLE001
        out["sources"]["derived:earnings"] = {
            "ok": False, "error": "%s: %s" % (type(e).__name__, e)}

    ok = sum(1 for s in out["sources"].values() if s["ok"])
    out["summary"] = {"sources_tried": len(out["sources"]), "sources_ok": ok}

    os.makedirs("data/market", exist_ok=True)
    stamp = now.strftime("%Y-%m-%d")
    for path in ("data/market/latest.json", "data/market/%s.json" % stamp):
        with open(path, "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False, indent=2)

    # 시장 내부 지표 추이 — 스냅숏을 손으로 이어 붙이지 않아도 되게 쌓아 둔다
    try:
        update_history(out)
    except Exception as e:                                    # noqa: BLE001
        print("!! history 갱신 실패: %s" % e)

    print("=== 원천별 결과 ===")
    for k, v in sorted(out["sources"].items()):
        # `error` 를 `v["error"]` 로 읽지 않는다. 실패 항목에 그 열쇠가 없으면
        # **요약을 찍다가 수집기 전체가 죽는다.** 8/22 에 그렇게 죽었다 —
        # 원천 188/193 을 다 받아 놓고 마지막 print 에서 KeyError 가 나
        # 커밋 단계까지 못 갔다. 받아 온 자료가 요약문 하나 때문에 버려질
        # 이유가 없다.
        print(("  OK   " if v["ok"] else "  FAIL ") + k
              + ("" if v["ok"] else "  <- " + str(v.get("error", "사유 없음"))))
    print("\n%d/%d 성공" % (ok, len(out["sources"])))
    for k in ("kospi", "kosdaq", "usdkrw"):
        if k in out["indices"]:
            i = out["indices"][k]
            print("  %s %s  close=%s  chg=%s (%s%%)  vol=%s"
                  % (k, i["date"], i["close"], i["change"], i["change_pct"], i["volume"]))

    # 네이버 덩어리가 죽은 날에는 **살아 있는 API 를 찾아 응답을 남긴다.**
    # 수집 결과를 바꾸지 않는 진단이며, 다음 세션이 이것을 읽고 파서를 고친다.
    dead = [k for k, v in out["sources"].items()
            if not v["ok"] and k.startswith("naver:")]
    if dead:
        print("\n=== 네이버 원천 %d 개가 죽었다 — API 후보를 훑는다 ===" % len(dead))
        try:
            probe_naver_api()
        except Exception as e:                                    # noqa: BLE001
            print("!! API 탐색 실패: %s" % e)
        try:
            probe_with_session()
        except Exception as e:                                    # noqa: BLE001
            print("!! 세션 탐색 실패: %s" % e)
        try:
            probe_next_chunks([
                ("증시자금동향", "https://finance.naver.com/sise/sise_deposit.naver"),
                ("증시 기사", "https://finance.naver.com/news/mainnews.naver"),
                ("시장지표(금리·환율)", "https://finance.naver.com/marketindex/"),
            ])
        except Exception as e:                                    # noqa: BLE001
            print("!! 묶음 탐색 실패: %s" % e)

    # **상한가 명단 원천이 실패하면 다른 길을 찾아본다.**
    #
    # 처음에는 「등락 종목 수는 있는데 명단이 0 건일 때만」으로 걸어 두었다가
    # **탐색이 한 번도 돌지 않았다**(2026-09-14 09:02). 개장 직후에는 상한가가
    # 아직 0 개라 그 조건이 성립하지 않는다. 원천을 찾는 일은 그날 상한가가
    # 몇 개였는지와 아무 상관이 없다 — **못 받았으면 찾는다.**
    failed = [k for k, v in out["sources"].items()
              if k.startswith("naver:limit:") and not v["ok"]]
    # **하루에 한 번만 돈다.** 이 탐색은 HTTP 를 스무 번 가까이 두드리고
    # 야후 응답만 260KB 다. 수집은 하루에도 여러 번 도므로 그때마다 돌면
    # 얻는 것 없이 느려진다 — 오늘 이미 적었으면 건너뛴다.
    _probe_log = "data/market/raw/limit_sources.txt"
    _today = datetime.now(KST).strftime("%Y-%m-%d")
    try:
        _done = _today in open(_probe_log, encoding="utf-8").readline()
    except OSError:
        _done = False
    if failed and not _done:
        print("\n=== 상한가 명단 원천이 실패했다(%s) — 다른 길을 찾는다 ==="
              % ", ".join(failed))
        try:
            probe_limit_sources()
        except Exception as e:                                    # noqa: BLE001
            print("!! 상한가 원천 탐색 실패: %s" % e)

    # 아무것도 못 받으면 실패로 끝내 워크플로가 빨갛게 뜨도록 한다
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
