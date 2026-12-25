# 재검증 L3 (2차 시도) — 브라우저로 1차 출처를 연다

검증 시각: 2026-12-25T12:38:24.332Z

**1차 출처에서 조회 경로를 찾음 (전자공시 펀드검색(표준코드))**

1차 시도는 주소를 추측해 찔렀고 실패했습니다. 금투협 전자공시는 WebSquare 라 화면
주소만으로는 자료가 안 나오고, 조회는 내부 서비스명을 갖춘 POST 로 이뤄집니다.
추측으로는 못 맞힙니다. 그래서 **브라우저로 열어 무엇을 부르는지** 봤습니다.

## 대조하려던 펀드

| 표준코드 | 펀드 | 유형 | 기준가 | 설정액 | 총보수 |
|---|---|---|---:|---:|---:|
| KR5234472706 | IBK그랑프리국공채MMF법인투자신탁 1[국공채] | MMF | 1028.61 | 116970억 | 0.093~0.168% |
| K55107BJ2329 | 우리큰만족법인MMF 1(국공채) | MMF | 1004.14 | 96829억 | 0.078~0.098% |
| KR5223385430 | KB법인용MMF I-1(운용) | MMF | 1009.49 | 91890억 | 0.06~0.09% |
| K55235B39924 | 피델리티글로벌테크놀로지증권자투자신탁(주식-재간접형) | 해외주식형 | 5526.6 | 9197억 | 0.162~1.362% |
| KR5209676463 | 신영밸류고배당증권자투자신탁(주식)운용 | 국내주식형 | 2321.17 | 8175억 | 0.45~1.35% |

## 접근 결과

| 사이트 | 등급 | 열림 | XHR | 표준코드 보임 | 대조 필드 보임 |
|---|---|:-:|---:|:-:|:-:|
| 전자공시 펀드공시 | 1차 | ✓ | 1 | · | · |
| 전자공시 펀드검색(표준코드) | 1차 | ✓ | 6 | ○ | ○ |
| 펀드다모아 | 1차 | ✓ | 1 | · | · |
| 펀드다모아(www) | 1차 | ✗ | 0 | · | · |
| 펀드닥터 (에프앤가이드) | 2차 | ✓ | 0 | · | · |
| 펀드닥터 펀드검색 | 2차 | ✓ | 0 | · | · |

## 잡힌 XHR (다음 시도의 출발점)

### 전자공시 펀드공시

- `GET https://dis.kofia.or.kr/websquare/bm-collect/screen-urls?tenantId=onprem&domainName=dis.kofia.or.kr` → 200

### 전자공시 펀드검색(표준코드)

- `GET https://dis.kofia.or.kr/websquare/config.xml?postfix=17982023344777884.788010858763` → 200
- `GET https://dis.kofia.or.kr/wq/com/popup/DISComFundSmryInfo.xml?postfix=17982023356436746.099548396278` → 200
- `GET https://dis.kofia.or.kr/websquare/skin/stylesheet.css?postfix=17982023363702035.5135716399432` → 200
- `GET https://dis.kofia.or.kr/css/pop.css?postfix=17982023365623225.9628653476257` → 200
- `GET https://dis.kofia.or.kr/css/common.css?postfix=17982023367494915.266164368425` → 200
- `GET https://dis.kofia.or.kr/wq/com/popup/loading.xml?postfix=17982023369504290.532183793132` → 200

### 펀드다모아

- `GET https://dis.kofia.or.kr/websquare/bm-collect/screen-urls?tenantId=onprem&domainName=dis.kofia.or.kr` → 200
