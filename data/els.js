/**
 * ELS 상품 데이터
 *
 * 이 파일은 scripts/collect_els.mjs 가 매주 자동 생성한다.
 * 수집에 실패하면 `source: "sample"` 인 아래 예시 데이터가 그대로 남고,
 * 페이지에는 "예시" 배지가 표시된다.
 *
 * 필드 정의는 README 의 "ELS 데이터 스키마" 절 참고.
 */
window.ELS_DATA = {
  "updatedAt": "2026-12-21T23:41:59.437Z",
  "checkedAt": "2026-12-21T23:41:59.437Z",
  "checkedCount": 38,
  "source": "live",
  "sourceNote": "미래에셋증권 홈페이지 ELS/DLS 캘린더 (청약 진행중)",
  "sourceNoteEn": "Mirae Asset Securities ELS/DLS calendar — currently on offer",
  "products": [
    {
      "code": "KR6MD00098A7",
      "name": "미래에셋증권(ELS)38366e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 28,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009893",
      "name": "미래에셋증권(ELS)38365e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "AMD"
      ],
      "couponRate": 26.5,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 80
        },
        {
          "months": 12,
          "barrier": 80
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009885",
      "name": "미래에셋증권(ELS)38364e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "테슬라"
      ],
      "couponRate": 22,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098B5",
      "name": "미래에셋증권(ELS)38367e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "팔란티어 테크",
        "AMD"
      ],
      "couponRate": 20,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 25,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009877",
      "name": "미래에셋증권(ELS)38363e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "SK하이닉스"
      ],
      "couponRate": 19.3,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009844",
      "name": "미래에셋증권(ELS)38360",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 19,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 30,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009836",
      "name": "미래에셋증권(ELS)38359",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "삼성전자"
      ],
      "couponRate": 15.5,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009828",
      "name": "미래에셋증권(ELS)38358",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 15,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009810",
      "name": "미래에셋증권(ELS)38357",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 13.6,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009802",
      "name": "미래에셋증권(ELS)38356",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 13,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 3,
          "barrier": 90
        },
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 9,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 90
        },
        {
          "months": 15,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 21,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 85
        },
        {
          "months": 27,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 80
        },
        {
          "months": 33,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-90-90-90-85-85-85-85-80-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097Z6",
      "name": "미래에셋증권(ELS)38355",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 12.5,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097Y9",
      "name": "미래에셋증권(ELS)38354",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 12.3,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 65
        }
      ],
      "knockIn": 25,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097X1",
      "name": "미래에셋증권(ELS)38353",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "HSCEI",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 11.5,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097W3",
      "name": "미래에셋증권(ELS)38352",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 11.3,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 85-85-85-80-75-70, KI 35",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009869",
      "name": "미래에셋증권(ELS)38362e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "KOSPI200"
      ],
      "couponRate": 11,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097V5",
      "name": "미래에셋증권(ELS)38351",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 10.6,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009851",
      "name": "미래에셋증권(ELS)38361e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "HSCEI",
        "S&P500"
      ],
      "couponRate": 10,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 80
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 65
        }
      ],
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097T9",
      "name": "미래에셋증권(ELS)38350",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "S&P500"
      ],
      "couponRate": 9,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097R3",
      "name": "미래에셋증권(ELB)4141",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 7.02,
      "rateBasis": "annual",
      "maxLossRate": 0,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 85
        },
        {
          "months": 30,
          "barrier": 85
        },
        {
          "months": 36,
          "barrier": 85
        }
      ],
      "knockIn": null,
      "principalProtection": 100,
      "riskGrade": 5,
      "riskLabel": "낮은위험",
      "riskCode": "15",
      "status": "청약 마지막날",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:70), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009935",
      "name": "미래에셋증권(ELS)38385e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "팔란티어 테크",
        "AMD"
      ],
      "couponRate": 30,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 80
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-80-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009927",
      "name": "미래에셋증권(ELS)38384e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "테슬라"
      ],
      "couponRate": 29.2,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 80
        },
        {
          "months": 12,
          "barrier": 80
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 80-80-75-75-70-70, KI 35",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009919",
      "name": "미래에셋증권(ELS)38383e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "AMD"
      ],
      "couponRate": 23.5,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 30,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009901",
      "name": "미래에셋증권(ELS)38382e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 21,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 25,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098V3",
      "name": "미래에셋증권(ELS)38377",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 20,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098Z4",
      "name": "미래에셋증권(ELS)38381e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "SK하이닉스"
      ],
      "couponRate": 19.3,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098T7",
      "name": "미래에셋증권(ELS)38376",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 19,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 30,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098S9",
      "name": "미래에셋증권(ELS)38375",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 16,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 65
        }
      ],
      "knockIn": 30,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098Y7",
      "name": "미래에셋증권(ELS)38380e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "HSCEI",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 15.3,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098X9",
      "name": "미래에셋증권(ELS)38379e",
      "type": "ELS",
      "shape": "리자드",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 15.2,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 75
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 65
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75(L50)-75-75-70-65, KI 35, 원화, 리자드 조건 충족 시 연 15.2%",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098R1",
      "name": "미래에셋증권(ELS)38374",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 13.6,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098Q3",
      "name": "미래에셋증권(ELS)38373",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "KOSPI200"
      ],
      "couponRate": 12.5,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098P5",
      "name": "미래에셋증권(ELS)38372",
      "type": "ELS",
      "shape": "월지급식",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "KOSPI200"
      ],
      "couponRate": 12.12,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 80
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 65
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65(월지급배리어:60), KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098N0",
      "name": "미래에셋증권(ELS)38371",
      "type": "ELS",
      "shape": "스텝다운 노낙인",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 11.3,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 80
        },
        {
          "months": 12,
          "barrier": 75
        },
        {
          "months": 18,
          "barrier": 75
        },
        {
          "months": 24,
          "barrier": 70
        },
        {
          "months": 30,
          "barrier": 65
        },
        {
          "months": 36,
          "barrier": 60
        }
      ],
      "knockIn": null,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-75-75-70-65-60, KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098M2",
      "name": "미래에셋증권(ELS)38370",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 11,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098W1",
      "name": "미래에셋증권(ELS)38378e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "HSCEI",
        "S&P500"
      ],
      "couponRate": 10.6,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098L4",
      "name": "미래에셋증권(ELS)38369",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "S&P500"
      ],
      "couponRate": 9.6,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 90
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 80
        },
        {
          "months": 24,
          "barrier": 75
        },
        {
          "months": 30,
          "barrier": 70
        },
        {
          "months": 36,
          "barrier": 65
        }
      ],
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098K6",
      "name": "미래에셋증권(ELS)38368",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 8.8,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
        },
        {
          "months": 36,
          "barrier": 70
        }
      ],
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009943",
      "name": "미래에셋증권(ELB)4145",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 7.71,
      "rateBasis": "annual",
      "maxLossRate": 0,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
        },
        {
          "months": 18,
          "barrier": 85
        },
        {
          "months": 24,
          "barrier": 85
        },
        {
          "months": 30,
          "barrier": 85
        },
        {
          "months": 36,
          "barrier": 85
        }
      ],
      "knockIn": null,
      "principalProtection": 100,
      "riskGrade": 5,
      "riskLabel": "낮은위험",
      "riskCode": "15",
      "status": "진행중",
      "offerStart": "2026-12-18",
      "offerEnd": "2026-12-29",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:75), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    }
  ],
  "history": {"updatedAt":"2026-12-21T23:42:00.713Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216,20261217,20261218,20261221],"series":{"AMD":[null,100,99.83,99.83,104.05,99.57,99.91,97.76,97.76,98.53,98.53,96.9,97.59,99.05,98.62,96.55,92.76,91.21,91.21,84.66,85.17,84.22,84.05,85.43,90,89.22,90.69,91.98,91.47,89.4,103.97,105.86,105.52,117.5,114.57,116.9,115.69,117.07,116.29,114.31,114.66,111.81,113.19,113.19,120.69,123.1,123.45,121.72,131.03,124.66,128.97,119.83,112.33,112.41,112.5,113.97,114.91,119.91,123.1,121.55,120.52,117.67,116.29,124.14,119.14,121.55,118.88,118.1,118.1,118.02,118.19,121.12,125.43,126.21,122.07,122.16,114.4,116.55,112.93,112.93,110,106.12,106.12,110.26,111.64,110.69,113.02,112.07,113.19,116.29,115.6,117.41,114.66,117.41,88.97,89.57,87.07,87.84,86.55,87.76,93.02,95.43,97.07,98.45,109.91,96.55,97.24,98.36,95.17,93.88,93.88,94.66,94.83,94.83,95.86,96.47,94.22,93.97,96.9,103.71,106.72,111.21,105.86,104.22,103.1,101.47,99.14,98.62,102.84,108.97,120.52,123.97,122.16,121.38,115.52,114.05,108.62,107.59,104.74,104.74,113.71,112.24,115.17,119.05,119.74,123.19,116.64,120,118.97,116.21,116.81,118.97,119.66,122.07,121.64,127.24,121.72,120.26,117.33,118.19,115.26,114.14,113.1,115.78,113.02,110.6,104.48,105.43,110,112.24,108.88,106.38,106.64,103.88,104.91,107.59,107.76,107.16,105.43,104.74,109.22,112.07,113.71,113.71,111.38,110.86,108.88,105.6,108.19,106.03,105.34,105.69,107.93,112.76,113.1,118.45,115.6,114.66,108.71,107.33,109.83,109.83,109.91,109.57,115.69,114.74,115,114.05,116.12,118.1,119.66,122.41,122.59,122.93,122.07,121.29,120.26,119.05,121.55,122.84,106.29,103.53,102.07,93.88,94.74,93.1,93.53,95.86,102.84,103.88,100.95,95.86,97.07,95.6,95.86,95.43,96.98,98.1,97.76,98.28,98.02,98.02,98.1,99.57,96.29,93.36,93.88,92.5,86.47,85.43,86.21,86.55,85.69,87.59,85.34,87.16,87.33,88.71,94.66,94.4,94.66,93.88,90.86,90.86,90.17,90.78,90.95,88.62,94.66,99.57,104.48,102.41,105.86,101.9,103.1,104.66,103.62,103.62,102.67,105,107.5,108.53,109.05,111.55,109.57,106.98,111.64,114.83,110.95,118.45,114.22,107.33,99.74,100.43,100,96.72,97.5,100.69,101.55,105.17,105.09,101.9,101.9,103.62,101.03,102.07,104.05,107.07,108.02,104.4,102.59,101.81,102.67,101.38,105.52,103.19,100.86,99.31,100.34,97.93,98.79,98.88,98.53,95.78,97.07,94.05,91.64,90,86.21,84.57,86.64,86.64,82.16,82.33,84.22,86.38,82.84,82.16,86.03,84.66,86.9,85.6,86.98,90.69,89.31,87.16,86.12,86.55,86.98,83.71,95.17,95.78,93.79,95.95,94.57,94.22,97.24,99.91,100.09,103.02,104.57,103.02,105.43,107.33,110.52,110.52,112.07,111.98,111.9,112.93,115.6,116.72,116.72,115.17,119.14,118.36,124.14,128.02,128.02,135.09,128.36,131.47,135.6,136.64,140.69,140.09,140.86,147.5,143.88,142.41,134.91,136.21,130.26,133.62,129.05,131.98,129.22,130.69,129.31,129.31,133.62,141.03,143.19,142.67,140.26,142.76,140.26,142.93,145.43,145.26,144.05,142.24,143.62,139.57,138.36,158.19,163.28,167.41,158.02,159.31,161.98,159.4,167.5,168.62,168.79,164.66,164.31,170.09,172.59,169.83,166.64,170.43,172.24,175.86,180.17,192.16,206.72,217.76,215.95,217.24,214.57,216.98,216.98,241.9,245.78,240,236.03,257.67,259.48,277.67,262.76,282.07,279.57,275.26,269.05,268.79,267.41,281.12,280.78,277.5,280.95,266.29,270.86,250.17,245.09,239.48,235.78,228.1,234.83,215.52,218.1,227.07,226.38,242.93,235.34,229.48,203.97,215.78,216.29,196.47,166.12,151.98,145.26,148.28,156.98,174.31,174.4,171.55,178.28,188.28,182.76,181.29,164.05,169.05,179.4,185.26,178.1,164.74,165.6,161.47,161.47,167.07,173.1,181.47,183.97,184.74,183.62,204.4,182.07,182.07,183.62,167.76,172.33,172.24,176.55,171.21,171.55,162.33,168.1,156.55,154.66,145.95,143.53,143.53,154.31,150.78,153.62,159.14,162.33,146.98,163.79,177.33,178.88,174.05,170.17,174.74,174.4,175.69,170.09,174.57,179.05,179.05,170.34,170.69,179.74,189.05,173.97,165.95,199.05,210.43,211.29,208.02,200.95,200.52,195.43,198.71,197.93,196.72,196.98,199.4,204.14,204.14,206.47,206.47,206.21,210,213.02,208.71,202.41,202.84,204.14,201.47,202.59,193.19,190.34,189.74,197.93,202.5,201.55,196.72,200.78,200.43,224.14,221.55,240.43,227.33,223.88,221.47,214.57,216.03,220,227.24,230.6,250.17,250.78,249.83,245.95,234.83,239.91,239.57,240.09,235.6,240.78,236.98,238.62,238.62,242.93,241.12,245.34,238.45,240.34,238.71,238.19,231.12,243.88,243.28,236.38,229.83,233.53,234.57,241.03,226.21,235.52,237.76,241.47,237.07,230,235.78,236.29,227.24,227.93,227.93,250.43,242.16,241.64,236.29,237.76,254.91,254.31,274.31,279.4,286.47,279.4,277.41,270.6,261.72,251.72,262.5,262.93,258.71,250.86,252.24,248.79,257.93,265,261.81,268.97,269.31,268.88,268.88,271.55,276.21,285.78,291.29,285,286.29,296.47,291.81,289.66,284.48,280.26,283.19,288.71,294.05,290.26,293.28,288.62,291.98,262.5,257.41,253.79,241.29,248.79,251.64,292.41,294.74,279.57,276.81,260.69,255.78,268.79,271.38,264.83,273.28,275,254.66,261.03,260.34,265.34,271.12,271.12,271.12,266.38,266.81,271.55,263.45,262.93,260.6,256.55,260.43,264.57,265.78,267.16,262.24,261.12,259.05,264.14,254.48,254.66,254.05,247.59,249.91,247.93,244.05,247.24,250.09,249.4,243.36,245.34,244.66,256.47,263.19,264.83,265.6,268.45,266.98,276.12,271.64,270.34,273.45,281.98,290.43,284.74,285.6,292.5,300.78,312.84,311.64,309.74,312.76,312.84,313.02,316.47,323.45,330.6,332.41,343.79,355.95,353.28,340.69,337.5,343.02,336.12,339.74,339.74,337.5,333.88,335.34,342.16,341.55,341.64,335.6,340,340.26,367.16,354.74,365.09,368.71,364.66,369.22,380.6,391.9,401.21,401.21,401.98,398.1,392.41,395.34,423.28,418.97,417.16,415.95,412.33,422.16,415.26,420.26,415.6,418.53,429.05,439.05,439.05,440.09,443.36,445.78,434.05,424.66,435.6,409.57,420.52,405.17,413.97,426.29,429.66,425.17,428.71,450.52,463.79,464.57,470.09,476.81,476.81,490.43,507.76,493.71,459.31,423.45,410.09,409.4,379.4,392.07,409.14,403.02,431.98,414.74,418.88,373.02,391.21,393.97,336.29,378.45,333.71,361.03,337.24,343.28,341.47,358.97,398.45,384.74,409.48,401.55,412.59,392.07,376.38,383.53,367.16,409.66,410,420.6,417.07,417.07,439.14,473.53,474.05,490.95,487.93,491.12,456.21,482.07,481.9,484.31,486.98,478.53,462.59,451.64,430,453.1,449.91,449.66,447.84,458.53,480.52,463.45,449.83,469.91,467.24,470.6,478.19,486.12,471.12,475.6,475.6,458.53,454.66,446.03,463.79,462.33,461.55,454.57,453.71,457.76,456.64,486.12,495.17,455.43,461.21,471.38,469.48,470.26,465.86,467.5,472.07,465.43,451.64,447.67,431.9,433.45,453.53,453.28,451.21,451.21,460.34,456.29,460.6,493.62,481.72,461.98,471.72,477.07,473.45,474.48,495.34,491.38,532.67,513.53,598.28,594.57,582.84,655.95,674.14,667.5,669.57,733.1,735.43,747.5,731.47,708.97,662.76,712.16,705.52,700.86,710.52,703.97,699.05,713.53,722.5,716.21,744.4,741.55,722.41,737.5,782.93,794.66,777.76,711.55,706.98,706.98,678.36,706.12,680.86,658.1,671.55,680.43,660.86,659.91,645.95,671.9,669.83,644.22,653.62,672.93,685.17,704.91,706.81,731.55,705.17,742.67,728.28,747.33,745.78,716.38,726.64,735.17,725.95,716.64,716.98,706.9,703.1,682.76,684.66,706.55,708.88,680,658.62,672.59,649.05,643.97,660.17,701.29,715.52,740.34,716.55,672.33,700.69,705.52,701.98,721.81,718.62,711.55,737.41,729.66,735.43,733.36,747.5,747.5,751.64,798.79,798.53,808.1,795.78,810.69,810.95,801.03,774.4,790.17,790.09,817.07,837.24,834.91,834.83,826.9,803.71,803.1,789.22,791.47,791.47,789.66,781.21,795.6,790.6,795.69,799.74,778.71,820.34,815.34,838.36,822.07,791.21,782.67,760.43,760.43,771.12,765.09,789.05,799.91,811.47,816.47,765.86,754.48,738.28,755.69,766.03,757.67,757.24,757.76,788.53,783.71,796.12,798.79,808.36,808.36,788.45,775.34,764.14,772.24,735.95,730.52,749.48,710.52,728.53,744.74,725.26,697.07,670.26,676.9,637.59,676.98,668.28,700.26,698.71,711.21,713.36,712.33,673.45,681.55,692.24,675.69,659.31,657.07,667.33,665,655.17,676.72,699.05,699.05,701.98,702.07,708.62,718.53,713.45,677.41,691.29,677.16,715.6,708.19,699.22,683.36,703.53,681.55,713.45,736.29,734.57,724.31,723.36,703.62,677.16,677.67,670.95,671.47,679.4,655.09,662.33,643.45,630.09,643.02,643.53,641.72,657.16,672.93,665.26,667.59,671.21,675.34,676.03,690.34,690.34,696.64,706.64,692.07,703.28,701.29,697.33,689.31,703.1,700.95,703.02,693.71,690.6,728.97,729.74,711.98,720.52,722.59,742.24,738.1,750.69,771.72,809.74,804.4,816.38,816.38,814.4,780.52,773.62,783.62,782.84,778.1,767.67,749.4,740.43,746.38,750.95,770.78,786.29,794.4,791.55,784.74,844.22,887.5,915.43,936.47,970.34,1023.88,968.53,949.22,927.41,917.93,928.28,918.1,953.02,926.55,927.24,891.72,893.97,902.16,937.67,928.02,933.62,924.74,960.34,959.66,954.48,948.19,941.38,947.59,947.59,940.95,915.26,915.09,906.9,903.45,911.47,910.34,915.69,895.52,875.43,886.38,899.83,915.09,912.07,932.41,875.17,865.09,887.07,883.19,865,877.67,893.45,917.67,905.69,902.41,905.52,941.03,965.43,966.55,1003.71,1002.84,1003.36,1028.71,1032.93,1054.83,1059.74,1054.14,1044.48,1036.47,1079.57,1100.26,1125.26,1185.34,1175.34,1294.48,1283.79,1205.78,1258.71,1274.91,1262.84,1314.22,1304.66,1336.38,1339.74,1314.83,1292.41,1360.34,1360.34,1334.57,1395.78,1365.26,1285.43,1298.97,1241.47,1198.79,1248.71,1252.07,1190.52,1194.4,1153.45,1168.97,1262.93,1195.17,1187.5,1170.69,1243.53,1240.34,1259.83,1259.83,1330.69,1320.26,1278.1,1251.29,1240.52,1295.17,1245,1173.71,1174.4,1137.93,1137.93,1183.71,1185.09,1144.31,1180,1180,1137.33,1105.78,1050.78,1024.22,1004.57,958.02,954.4,884.48,907.24,984.91,1006.72,1058.28,1035.17,1065.52,1066.12,1105.43,1145.26,1084.22,975.69,985.09,1047.16,1014.57,968.71,981.29,981.29,996.98,946.21,1005.26,1043.62,1063.28,981.29,1019.66,965.34,934.57,887.5,909.74,957.33,917.76,899.05,881.47,942.5,994.57,962.84,978.1,999.31,989.48,982.07,1039.05,1031.64,1036.55,1062.33,1027.76,942.59,932.67,952.84,920.86,893.71,894.14,870.69,839.4,819.83,842.59,802.24,802.24,809.4,835.6,810.52,774.57,759.83,781.81,734.14,731.98,772.76,737.24,774.48,785.6,857.07,809.22,821.9,744.48,764.91,757.93,750.52,820,812.41,883.36,830,833.36,806.03,819.57,785.86,798.71,851.29,881.55,881.55,878.1,872.59,936.12,916.38,910.78,907.59,878.45,851.72,817.41,749.91,749.91,769.83,707.33,703.19,703.19,722.33,721.98,710.6,750.69,742.76,696.38,672.33,659.22,635.09,635.09,648.28,649.57,683.62,684.05,663.36,658.28,668.28,677.59,699.22,701.98,740.34,770.95,785.26,759.48,754.66,734.91,774.31,790.26,814.4,834.31,855.95,845.6,895.78,881.98,862.67,823.62,853.88,845.86,869.22,870.78,863.79,847.16,865.86,827.16,800.34,797.33,799.4,837.76,786.03,762.84,749.48,731.64,709.74,691.72,691.72,678.62,686.29,713.62,736.64,729.66,664.05,667.67,660.86,659.57,661.81,648.71,642.07,599.14,585.86,571.55,579.05,589.31,552.93,546.21,569.91,585.34,585.69,584.91,503.79,498.36,496.81,498.71,508.1,482.24,499.66,499.31,493.36,498.02,507.07,506.03,529.91,514.91,505.17,534.57,517.76,514.31,505.43,518.19,536.12,543.79,550.43,516.55,590.26,623.88,633.88,658.36,626.72,637.07,634.22,624.66,648.71,658.62,658.62,647.76,630.95,632.67,669.22,667.93,646.38,634.66,605.78,604.66,607.5,591.29,609.22,617.67,594.22,573.53,563.88,556.81,560.78,583.45,550.52,556.21,556.21,545.43,539.4,558.79,558.36,558.36,551.9,557.41,537.33,551.38,579.66,586.64,595.34,610.34,612.07,612.07,617.16,608.02,583.71,604.05,659.74,643.97,645.78,647.93,650,624.57,647.84,729.66,761.29,742.16,721.38,740.6,730.09,717.33,702.41,716.64,740.95,734.31,690.34,676.72,676.72,661.81,660.43,687.5,673.19,679.05,677.41,674.91,693.45,702.76,699.66,707.84,735.95,724.4,712.67,706.98,753.88,773.1,832.76,843.45,834.57,826.98,841.21,864.48,844.4,832.84,815.17,828.36,843.79,844.91,832.41,826.47,797.93,797.16,797.16,823.1,810.6,795.95,793.88,790.95,774.74,773.97,775.34,776.81,762.33,754.91,722.41,740.86,753.79,770.43,773.19,775.09,703.62,746.64,774.48,819.31,819.48,836.38,837.07,821.21,839.66,874.83,894.4,930.43,912.24,931.03,932.07,933.36,1037.5,1095.09,1095.09,1079.91,1019.05,1029.91,1016.03,1016.64,1070.95,1015.78,1043.53,1076.9,1113.71,1073.53,1097.67,1071.03,1035.17,1035.17,1025.26,966.47,954.31,948.36,926.81,951.64,949.74,958.97,981.98,998.45,998.45,982.33,978.28,975.6,979.14,959.66,987.76,999.31,999.48,1020,1016.64,1003.71,950.43,956.47,953.53,974.14,949.05,957.76,973.79,986.21,1013.79,942.67,975.43,998.45,1006.98,976.12,952.33,950.26,927.33,965.34,959.91,924.05,900.34,909.05,932.93,910.86,943.36,877.59,881.47,884.57,913.1,918.88,911.38,943.53,943.53,955,942.07,918.88,914.57,907.93,907.84,928.53,919.22,874.91,882.5,875.95,865,828.53,829.31,839.48,827.24,845.43,885.86,886.38,890.26,862.76,897.16,887.16,924.48,922.16,939.74,933.71,937.84,905.95,917.76,906.38,880.78,882.76,877.67,862.16,876.47,828.1,807.5,831.29,829.14,849.14,931.38,929.57,967.67,963.36,978.02,979.22,978.36,1022.33,1006.81,1033.45,1017.24,1033.02,1039.83,1047.67,1027.24,1056.12,1056.12,1054.4,1057.33,1051.81,1067.67,1044.48,1046.47,1022.16,1020.52,1007.07,1106.64,1111.38,1158.71,1186.29,1191.29,1189.66,1199.57,1197.41,1208.19,1167.84,1206.12,1203.45,1203.45,1236.29,1259.22,1282.41,1270.78,1194.66,1166.55,1172.5,1194.66,1260.17,1286.72,1280.52,1276.03,1263.45,1263.45,1368.45,1380.78,1402.33,1501.98,1449.83,1451.9,1536.98,1554.57,1528.02,1533.02,1483.28,1445.6,1469.66,1531.55,1501.98,1447.24,1473.62,1459.91,1486.9,1481.98,1478.79,1540.52,1523.79,1498.88,1498.88,1428.36,1416.29,1567.76,1521.72,1517.33,1534.48,1521.9,1659.74,1746.9,1770.34,1768.36,1815.78,1822.24,1787.84,1710.26,1747.93,1679.22,1612.59,1647.07,1643.53,1563.97,1549.4,1540.34,1548.71,1539.91,1533.36,1548.19,1555.95,1555.95,1580.52,1540.52,1558.36,1429.57,1469.14,1464.66,1472.24,1440.86,1469.83,1407.59,1382.07,1409.14,1327.76,1336.9,1264.14,1281.38,1312.67,1308.1,1325.52,1356.9,1381.03,1365.34,1243.71,1260,1298.28,1342.93,1331.29,1324.31,1313.71,1309.66,1297.93,1320.34,1376.47,1401.9,1417.84,1433.88,1419.48,1426.9,1383.02,1434.14,1434.14,1479.4,1423.62,1437.5,1438.79,1409.91,1379.22,1432.5,1437.76,1447.16,1382.24,1370.34,1381.38,1378.45,1376.12,1365.52,1333.02,1333.02,1394.66,1389.91,1381.47,1381.47,1358.1,1374.74,1398.36,1359.4,1416.47,1412.93,1412.93,1481.9,1540.43,1526.72,1585.86,1568.45,1565.6,1550.26,1530.6,1374.4,1342.84,1306.72,1343.71,1327.59,1246.81,1192.41,1206.81,1204.74,1193.45,1245.52,1142.59,1142.24,1162.24,1122.24,1109.22,1175.17,1157.5,1179.05,1216.64,1213.36,1270.34,1280.69,1338.62,1348.28,1360.43,1307.76,1336.03,1293.02,1297.41,1261.72,1254.22,1280.69,1280.69,1180.52,1214.4,1202.07,1158.19,1190.95,1231.38,1291.9,1299.74,1313.02,1311.03,1300.17,1278.36,1351.21,1344.4,1351.29,1364.83,1396.72,1443.88,1416.81,1414.48,1377.16,1377.41,1403.88,1473.28,1473.88,1489.66,1474.31,1415.34,1447.33,1424.74,1350.34,1345.95,1346.98,1344.57,1361.21,1328.36,1318.19,1322.76,1346.81,1378.62,1433.19,1281.03,1241.98,1222.93,1213.02,1221.21,1250.86,1291.55,1275.43,1270.26,1238.19,1200.86,1196.9,1162.93,1197.67,1201.64,1186.21,1185.26,1192.67,1216.64,1187.24,1174.48,1174.48,1182.59,1224.66,1223.97,1241.29,1218.62,1194.74,1128.19,1101.21,1121.98,1125.86,1094.05,1092.16,1077.76,1046.64,1024.83,1027.67,1074.14,1088.71,1088.71,1078.1,1079.22,1055.52,1041.29,1039.91,1080.78,1116.81,1097.67,1050.34,1050.34,1000.34,1011.38,1000.78,1034.14,1021.03,1047.07,1047.07,1054.14,1066.81,1060.69,1058.97,991.47,984.22,1011.64,1024.66,999.57,985.09,1030.17,965.6,949.66,927.24,952.41,957.76,963.1,963.88,975,975,985.17,988.71,984.22,955.52,931.98,896.21,902.93,857.84,860.86,846.81,868.53,876.47,852.16,864.74,833.02,834.14,868.88,845.78,870.43,901.64,892.33,915.78,923.62,917.59,981.47,989.74,949.91,919.4,889.83,885.69,886.03,887.59,808.62,739.31,721.03,674.22,834.83,764.66,805.17,814.66,821.47,761.12,754.31,754.31,737.59,743.62,779.22,814.4,833.19,830.95,828.1,839.22,833.19,851.72,867.16,850.17,865.17,876.72,886.55,932.07,969.48,1014.83,991.29,1010.09,989.14,978.53,966.03,954.4,950.95,950.95,987.59,972.93,974.4,954.57,988.19,1011.29,1022.24,997.33,1001.64,1049.4,1062.41,1044.31,1021.55,1001.38,1089.57,1095.69,1093.02,1093.02,1105.52,1117.07,1193.36,1236.21,1238.62,1239.74,1223.28,1173.36,1194.14,1188.88,1188.88,1162.07,1188.1,1193.19,1242.76,1262.24,1260.69,1341.47,1380,1382.84,1353.36,1353.45,1333.79,1367.67,1397.59,1435.09,1497.07,1529.66,1547.5,1519.91,1480.17,1523.97,1502.67,1406.21,1486.21,1489.31,1485.17,1508.19,1589.83,1559.91,1530.26,1518.45,1435.78,1424.14,1411.29,1446.21,1408.28,1436.38,1440.78,1453.28,1401.98,1401.98,1399.31,1397.67,1394.74,1302.93,1305.26,1343.28,1375.34,1341.98,1366.98,1389.31,1383.28,1372.07,1361.38,1356.81,1377.5,1387.07,1386.9,1390.26,1374.66,1391.03,1394.74,1413.88,1463.19,1419.57,1756.12,1823.36,2030.69,2007.67,1852.59,1865.69,1880.09,2056.9,2022.07,2009.31,2073.79,2051.98,1984.74,2025.78,2180.34,2238.53,2224.22,2278.71,2196.9,2207.93,2238.36,2155.6,2209.74,2049.14,2013.28,2103.28,2047.59,2231.81,2137.59,2127.67,2073.45,1985.26,1927.16,1776.03,1756.72,1853.88,1776.98,1846.9,1846.9,1875.26,1894.48,1855.52,1875.86,1861.9,1879.05,1906.12,1910.52,1908.79,1908.88,1817.07,1789.48,1803.19,1707.84,1733.28,1839.91,1853.02,1852.59,1853.79,1853.79,1853.36,1858.71,1856.38,1846.21,1926.47,1905.86,1847.84,1810.52,1764.48,1751.47,1790.43,1904.91,1927.59,1964.83,1998.53,1998.53,1999.31,2153.45,2187.33,2238.62,2166.47,2172.67,2178.79,2173.97,2040.78,2123.02,2087.16,1725.78,1659.48,1796.9,1862.07,1841.12,1841.21,1775.34,1787.24,1787.24,1750.69,1725.17,1753.19,1725.43,1694.83,1843.45,1817.76,1755.86,1725.95,1712.24,1646.12,1741.98,1719.4,1658.88,1747.24,1751.98,1765.78,1704.66,1667.16,1694.66,1692.33,1719.48,1769.57,1735.6,1747.24,1770.43,1898.88,1756.64,1741.29,1690,1753.71,1812.16,1875,1875,1898.1,1909.74,1998.45,2040,2112.41,2127.84,2198.88,2225.17,2398.79,2399.91,2370.26,2452.5,2616.03,2632.15,2998.36,2884.74,2786.29,2906.12,3055.95,3108.1,2944.31,3062.59,3632.67,3521.21,3924.05,3955.09,3864.57,3840.52,3876.72,3656.03,3629.22,3569.4,3858.45,3875.78,4030.26,4030.26,4343.88,4271.9,4466.29,4449.14,4397.67,4496.03,4676.9,4510.34,4020.52,4226.98,4099.22,3900,4210.78,4410.09,4717.76,4373.19,4417.93,4632.5,4632.5,4755.43,4481.47,4480.52,4591.12,4496.38,4650.78,5007.84,4662.76,4463.97,4463.97,4759.05,4449.22,4460.43,4713.1,4809.4,4606.81,4725.26,4561.55,4318.45,4273.79,4341.12,4693.36,4761.47,4652.5,4499.57,4266.81,3919.14,3703.1,4184.4,4104.74,4177.93,4470.52,4155.6,4217.93,4166.9,4047.93,4088.97,4163.19,4163.88,4434.4,4362.07,4175.78,4020.86,4047.07,4079.74,3937.5,4130.86,4145.95,4109.22,4013.62,4057.93,3962.15,3940.17,3932.41,4116.98,4116.98,4359.83,4492.24,4341.38,4449.4,4253.53,4346.55,4418.1,4699.05,4826.03,5306.21,5377.33,5298.36,5424.66,5436.47,5240.26,5237.67,5273.79,5308.02,5464.74,5446.12,5598.45,5567.76,5350.69,5242.24,5122.76,5220.09,4920.86,4846.81,4558.19,4638.36,4609.83,4764.83,4378.71,4455.09,4580,4829.83,4986.55,4882.93,4351.72,4024.48,4171.55,4213.62,3486.21,3871.03,4384.31,4441.47,4766.38,5045.69,4603.97,4347.24,4339.74,4570.17,4217.16,3658.53,3909.14,3562.67,3500.26,3500.26,3659.83,3687.76,3997.41,3946.12,4227.84,3889.14,3695.6,3611.72,3774.57,3512.5,3623.1,3521.55,3584.4,3917.67,4372.24,4421.03,4352.93],"EuroStoxx50":[100,99.96,100.1,100.1,100.24,100.24,100.03,100.6,100.6,101.35,101.43,101.4,101.54,101.17,101.08,101.14,100.49,101.64,100.73,100.44,100.71,100.6,100.88,100.07,100.33,101.69,101.48,101,99.75,98.77,99.64,99.48,100.07,99.01,98.93,99,100.22,100,101.05,101.17,101.62,101.23,101.16,101.27,102.1,102.09,101.93,101.02,101.18,101.49,103.65,103.48,104.06,103.57,103.5,103.63,104.25,104.45,104.43,103.93,104.24,105.17,105.43,105.1,104.86,104.58,105.55,105.3,105.09,105.94,106.25,106.45,107.04,106.18,106.45,106.17,106.69,106.88,106.41,106.09,106.05,105.43,105.43,105.43,104.25,104.59,105.18,105.18,109.37,109.55,109.42,108.94,108.83,108.83,109.4,109.65,110.92,111.86,111.35,111.57,111.46,110.79,111.21,111.35,111.35,109.6,108.91,109.67,109.35,109.91,109.66,109.66,109.43,109.42,108.88,108.68,109.06,109.82,109.82,108.67,108.5,108.96,109.64,108.35,108.78,108.45,107.79,108.35,109.44,108.86,108.67,108.71,108.34,108.9,108.18,108.1,106.13,105.23,106.76,106.38,106.35,105.85,105.9,106.34,105.92,107.47,107.86,107.8,107.51,106.36,107.02,106.99,105.53,105.58,106.2,106.74,106.8,106.02,105.46,105.46,105.77,105.98,107.24,107.19,107.49,106.04,104.98,104.15,105.5,105.84,106.54,105.85,105.36,104.67,105.65,105.13,105.32,105.13,104.59,103.59,104.07,104.61,105.29,104.88,104.59,104.99,105.41,105.41,106.86,107.39,107.72,107.82,107.48,107.83,107.96,107.79,108.22,108.28,108.17,108.12,108.7,108.95,109.91,110.15,110.24,109.91,110.48,110.17,110.39,110.03,110.29,110.24,110.21,110.26,110.3,110.67,110.13,110.22,110.34,110.39,109.81,111.2,111.66,111.97,112.33,113.04,112.78,112.82,112.58,111.86,111.75,110.45,109.88,109.29,108.73,108.41,108.99,108.46,108.89,109.43,108.92,109.21,109.49,108.97,109.56,109.76,109.15,107.85,109.34,109.17,108.89,109.24,109.81,109.52,110.08,109.51,108.73,108.86,110.35,109.52,108.62,109.17,108.64,108.64,108.64,108.54,107.75,107.13,107.13,107.31,109.12,110.3,110.57,110.77,110.37,109.92,110.45,110.43,110.74,110.46,110.71,111.57,112.06,112.28,111.39,110.99,111.52,111.38,110.27,110.35,109.37,107.72,106.36,103.8,105.62,103.26,101.69,102.98,102.15,103.03,103.63,104.77,104.19,105.02,104.87,104.93,105.22,105.88,105.73,105.14,103.93,101.65,102.59,102.66,103.26,104.36,104.58,104.85,103.87,103.68,104.38,105.1,103.79,104.32,103.98,102.37,100.84,100.24,101.41,101.85,102.77,102.77,102.77,102.33,102.13,104.87,104.2,104.41,105.14,104.55,105.3,105.42,105.21,106.33,106.73,106.6,106.83,107.41,107.34,106.58,107.19,107.58,108.13,108.13,108.65,107.9,108.56,108.97,108.78,109.14,109.14,109.01,109.02,108.97,108.93,109.83,109.26,109.26,109.68,108.29,107.67,107.48,106.48,104.81,105.21,104.16,105.59,106.08,105.69,105.81,105.78,105.4,106.4,106.26,106.38,107.84,107.16,105.99,105.03,105.16,104.06,105.22,103.01,103,103.86,102.9,103.82,103.1,104.15,104.32,105.2,105.43,105.8,106.19,104.64,105.34,105.62,105.45,105.71,106.55,106.14,105.79,105.6,106.5,106.04,107.29,107.84,107.39,107.79,107.79,106.07,106.47,106.5,107.14,106.81,106.83,104.76,104.25,104.24,102.7,103.27,103.12,103.76,104.31,104.57,104.54,104.79,105.66,105.41,105.67,104.9,103.73,103.8,102.71,101.37,100.77,100.69,101.18,101.25,101.71,101.92,102.26,102.3,102.68,102.99,104.05,104.89,104.27,104.56,104.97,105.47,103.93,104.38,103.62,104.12,103.19,102.29,101.19,101.56,99.88,98.12,97.67,98.15,99.59,99.15,98.19,98.17,97.53,96.03,95.71,96.75,95.85,96.46,96.22,97.76,97.97,98.28,98.37,98.06,99.25,98.99,98.74,97.66,98.6,98,97.54,97.25,96.62,95.27,96.43,95.59,95.92,97,96.81,96.87,97.05,97.02,98.3,97.51,96.32,93.13,93.51,92.24,93.41,95.02,95.15,94.55,93.67,92.95,93.29,91.72,91.74,91.74,91.74,91.74,89.81,91.31,91.31,91.31,90.34,93,92.75,93.4,93.87,94.04,93.86,93.41,93.8,94.08,93.84,95.85,95.55,95.17,95.15,95.58,96.71,95.92,96.41,96.67,96.6,96.95,96.77,98.3,98.23,96.33,95.87,96.79,97.55,97.91,97.31,99.1,99.21,99.04,99.66,99.78,99.99,100.28,100.57,100.37,100.84,101.26,101.42,101.73,101.65,101.16,100.39,101.03,101.02,101.61,102.18,103.53,103.58,104.23,103.11,102.95,101.07,100.91,101.49,101.57,101.51,102.48,103.5,103.82,105.04,105.23,105.4,105.12,104.48,104.71,105.03,105.41,105.49,105.89,106.33,106.99,106.99,106.99,107.13,107.09,106.76,107.02,107.07,107.46,107.46,106.67,107.08,105.88,103.99,104.48,102.44,102.76,101.53,102.86,103.52,105.13,104.74,103.03,103.54,103.55,101.73,102.44,102.85,102.39,100.83,100.83,100.3,100.9,101.92,102.12,102.07,103.29,103.29,103.99,103.54,103.66,103.32,103.44,105.57,105.62,106.03,106,105.65,105.31,105.26,105.25,106.2,106.94,107.25,108.25,108.36,107.86,107.74,107.31,107.06,106.91,106.94,107.08,107.66,107.06,106.48,106.4,106.7,108.01,108.01,107.32,107.76,107.73,105.87,106,106,103.22,101.23,100.64,101.2,103.2,101.93,101.71,102.64,100.55,100.37,101.78,103.01,102.43,103.8,103.15,101.94,102.39,103.05,102.89,104.3,104.77,104.95,104.59,105.51,106.54,106.86,106.86,106.98,107.52,108.2,108.54,107.57,107.66,107.87,108.62,109.19,108.14,107.99,107.41,107.99,108.41,109.13,107.57,104.36,104.48,105.38,106.13,104.95,105.85,106.82,109.15,108.73,110.03,110.04,109.72,109.44,110.07,110.21,110.28,110.72,110.82,110.85,110.74,110.69,110.2,110.79,112.06,112.41,112.78,113.33,113.11,113.03,113.5,113.11,112.78,113.48,113.27,113.02,112.63,112.5,112.74,113.36,113.29,113.52,113.26,113.23,110.88,110.4,111.9,111.54,112.89,112.27,112.26,112.74,113.32,114.07,115.35,114.51,114.32,114.32,115.46,115.47,115.47,115.47,115.47,115.64,114.61,114.61,114.61,115.37,114.73,114.94,115.34,116.06,115.86,115.56,115.41,115.23,115.39,116.43,116.15,115.85,115.26,114.25,115.54,112.45,113.71,114.24,112.84,111.32,111.94,114.11,115.5,116.35,116.14,115.97,116.97,117.85,117.61,117.43,117.81,117.3,118.17,116.88,116.19,111.53,109.23,109.38,105.66,101.8,102.08,103.09,104.58,102.84,98.82,90.47,88.97,88.83,77.82,79.07,74.92,77.37,72.94,75.03,77.92,75.99,83.01,85.61,87.07,83.43,84.56,85.21,81.95,82.2,81.42,85.48,87.37,87.17,88.44,88.44,88.44,89.21,85.86,85.98,88.31,88.96,85.34,86.67,87.21,85.88,88.12,89.64,91.6,89.52,89.52,86.11,87.93,86.95,88.07,88.91,88.17,88.18,85.93,84.39,84.71,89.03,88.74,89.96,89.96,88.83,90.85,91.7,93.28,94.61,93.26,93.26,96.58,99.96,99.72,103.47,102.92,101.53,100.7,96.14,96.42,95.89,99.14,99.89,99.36,99.95,99.11,100.86,97.72,98.42,97.96,98.82,98.88,98.71,101.51,100.72,102.42,101.55,100.47,99.71,100.78,102.42,101.55,103.29,102.89,102.9,103.6,104.12,103.06,103.09,101.23,100.98,101,100.9,98.09,97.05,99.31,99.5,99.93,99.07,99.45,99.66,101.88,102.83,102.2,101.05,101.07,100.58,101.43,100.1,99.66,101.86,101.8,102.63,101.84,101.37,100.05,100.21,102.05,101.02,99.69,101.32,99.9,101.65,101.28,101.38,101.41,101.88,102.08,101.4,100.4,96.64,96.74,97.23,96.6,95.91,98.55,98.27,97.64,97.66,97.56,98.46,98.86,98.86,99.54,100.07,100.84,100.26,100.08,97.61,99.23,99.14,98.69,97.25,96.96,97.8,94.94,93.88,90.61,90.5,90.44,92.32,94.74,96.65,98.31,97.96,104.19,105.25,106.01,104.81,104.93,105.98,106.05,106.46,105.54,106.02,105.88,107.25,107.37,107.34,107.86,106.78,107.78,107.66,107.53,108.21,107.93,107.8,107.9,107.69,106.58,107.13,107.67,108.32,108.87,108.41,105.44,106.93,108.21,108.21,108.21,109.31,109.5,109.2,109.2,108.98,108.47,110.41,110.75,111.44,110.7,110.44,110.57,111.33,110.05,110.15,109.93,110.8,110.63,110.14,108.63,109.85,108.12,108.75,106.44,107.95,109.77,110.36,111.35,111.77,112.07,111.94,111.55,112.26,112.99,114.17,113.93,113.12,112.54,113.54,113.12,112.79,113.31,112.67,111.18,113.33,113.36,113.51,113.27,112.19,115.06,115.75,116.79,117.58,117.2,117.09,117.74,117.7,118.25,117.31,117.22,117.01,117.18,117.18,118.22,118.71,120.04,119.83,120.64,120.64,120.64,121.39,120.97,121.62,121.65,121.13,121.29,121.57,122.1,123.3,122.9,120.48,121.57,122.75,122.7,122.93,122.66,122.76,122.2,121.52,122.3,120,122.38,122.28,123.34,123.01,120.65,120.69,120.69,122.83,122.51,122.46,120.36,122.29,123.08,123.08,123.4,123.26,123.49,124.45,123.5,124.49,125,124.72,125.03,125.28,125.23,125.26,125.23,126.17,126.35,126.68,126.94,127.13,124.85,125.73,126.06,124.62,126.04,125.99,125.05,125.58,124.26,124.71,124.87,124.97,123.91,124.7,122.04,124.38,125.15,125.19,125.34,124.02,123.39,120.11,120.96,123.11,124.1,125.63,125.43,124.28,125.45,125.87,125.03,125.86,125.9,126.73,127.22,127.63,127.71,128.04,128.6,129.22,129.32,128.49,128.3,128.09,126.11,126.81,127.69,127.74,127.83,127.49,128.14,128.37,128.3,129.24,129.39,128.47,129.82,129.18,127.71,127.71,127.5,128.09,128.16,126.76,127.49,126.3,123.63,125.28,126.89,128.26,127.14,127.36,124.09,124.75,123.77,123.38,122.19,124.3,122.68,125.3,124.54,124.51,123.98,124.84,126.85,127.89,126.93,127.4,127.56,127.06,128.07,128.05,129.14,129.05,129.45,129.96,130.87,131.35,131.76,132.49,133.4,133.07,132.83,132.96,133.24,133.62,134.1,134.57,134.55,134.03,133.19,132.65,130.97,130.74,131.26,125.03,125.64,124.22,127.77,125.6,124.75,126.49,130.74,129.42,128.66,128.39,127.89,126.71,127.18,128.47,127.23,125.57,127.65,128.93,130.42,130.42,131.1,131.83,131,131.65,131.65,132.44,133.54,134.29,132.23,131.65,129.62,130.9,131.97,131.95,130.62,131.53,130.18,130.5,131.46,129.31,123.96,124.69,127.33,127.95,126.48,127.63,129.16,129.09,126.61,124.94,125.98,126.25,128.54,128.32,127.04,124.27,126.69,126.49,125.76,124.57,121.86,121.85,121.48,117.08,121.4,119.98,115.14,116.81,114.4,108.72,107.38,107.17,115.14,111.64,112.72,114.38,114.29,118.92,118.79,119.31,118.68,120.04,118.3,118.12,118.25,118.84,122.36,121.05,119.32,119.81,120.8,119.78,116.94,116.24,117.97,117.39,117.14,117.04,117.67,117.67,117.67,117.12,119.14,120.1,117.4,114.88,113.78,114.18,115.48,116.27,114.12,114.99,113.89,113.02,110.96,107.83,108.68,111.53,110.48,113.23,112.68,114.39,112.84,111.09,111.81,113.38,111.52,112.42,112.42,116.45,117.45,115.85,114.94,116.03,115.68,115.68,116.39,115.84,113.87,110.04,107.09,106.25,108,104.81,105.13,106.09,106.83,105.93,105.06,108.02,108.2,108.52,107.45,105.63,105.43,105.55,102.72,104.62,106.66,107.21,106.14,106.61,105.6,103.85,106.31,107.37,109.68,109.62,109.96,109.96,110.19,109.31,110.3,111.66,113.37,113.37,112.65,114.12,114.79,113.9,114.87,113.59,114.63,114.87,115.47,115.86,116.34,114.84,115.49,114.05,111.85,111.67,112.13,112.35,110.18,109.16,108.9,107.54,105.69,108.37,106.7,107.01,107.07,107.39,109.15,111.49,109.64,109.07,108.29,107.02,106.99,106,106.76,104.78,102.38,102.2,101.77,101.97,100.25,101.45,102.18,106.53,105.41,104.97,103.2,102.63,102.13,101.86,102.8,103.39,105.22,105.9,106.13,106.79,106.29,107.86,109.63,110.23,110.2,110.46,110.6,111.63,110.74,109.86,112.77,113.39,114.32,113.98,117.6,118.28,118.86,119.7,118.71,118.58,120,119.52,120.15,120.66,121.13,121.15,120.32,120.29,121.22,121.82,121.62,120.97,120.44,119.88,119.89,120.54,119.91,121.89,121.54,117.27,116.3,116.52,116.26,118.39,116.89,116.7,116.7,117.19,116.45,117.71,115.99,115.99,118.7,121.5,121.06,122.84,124.39,124.05,125.35,126.17,126.91,127.1,127.63,127.63,125.18,125.96,126.91,126.97,126.82,127.62,127.74,127.15,127.29,127.54,129.67,130.18,128.58,128.7,128.69,129.94,128.35,129.68,129.6,130.86,131.38,130.7,130.59,129.95,129.72,130.19,127.76,129.88,129.58,128.89,129.65,131.31,131.89,130.83,131.12,131.04,129.31,125.25,127.78,123.36,125.87,124.28,125.95,127.85,128.28,128.63,126.29,127.33,127.44,129.37,131.02,131.93,131.81,131.94,131.42,131.76,131.76,131.76,132.49,132.51,133.4,134.24,133.54,134.34,134.33,134.06,134.79,134.58,133.85,132.93,133.24,133.28,133.28,131.31,131.78,131.07,132.7,132.96,132.17,131.67,131.77,132.01,131.97,131.94,132.18,132.18,134.38,134.09,132.76,130.36,130.54,132.61,132.61,131.21,128.96,130.17,132.19,131.26,131.32,131.22,131.4,131.16,131.97,132.92,133.79,133.46,134.37,133.38,132.79,132.16,131.6,130.6,130.87,131.63,132.84,133.14,134.5,134.47,134.25,133.02,129.12,129.53,130.14,131.06,133.32,134.27,134.53,133.2,133.6,133.37,133.72,134.26,134.01,134.26,132.88,135.98,136.56,136.71,136.71,132.58,131.61,132.47,132.61,131.13,132,134.04,132.12,132.39,131.12,130.99,129.26,128.81,129.17,130.26,130.45,129.4,129.52,131.28,132.28,131.94,131.38,130.94,130.85,130.53,129.58,129.05,129.55,130.07,129.7,129.13,130.85,131.32,129.81,129.72,130.73,128.8,128.63,127.41,126.25,126.32,127.24,127.64,126.5,125.22,125.35,125.35,126.71,125.74,128.57,128.44,128.36,126.46,126.88,126.95,125.53,125.06,123.05,123.57,124.29,124.54,123.81,122.74,123.16,124.16,125.1,127.48,127.64,127.15,126.99,127.75,129.3,128.33,129.4,131.22,131.94,131.54,132.71,132.76,132.44,133.06,133.34,133.67,133.13,132.94,133.62,133.99,135.09,134.98,136.14,137.07,136.78,138.3,138.81,138.7,138.51,138.78,139.09,138.23,138.67,138.62,138.34,138.24,138.24,138.24,138.45,138.02,138.25,138.25,136,136.79,136.47,137.14,136.58,136.63,135.82,136.97,136.2,135.95,134.62,136.15,136.02,136.98,136.54,139.54,140.1,141.72,141.84,142.56,142.12,141.82,142.31,142.33,143.42,143.05,144.03,144.18,145.12,143.37,143.98,145.02,145.71,145.63,145.54,146,148.45,148.97,148.72,149.38,149.32,149.13,149.66,150.21,149.6,150.29,152.08,151.68,150.74,152.36,152.89,152.66,152.44,152.34,153.11,152.88,154.47,153.82,154.22,154.83,155.37,155.42,155.42,155.42,154.15,154.99,155.03,153.32,154.28,152.59,152.9,151.85,151.49,152.4,150.33,150.24,150.93,150.37,150.94,153.12,152.56,151.01,153.08,152.29,150.46,150.46,149.53,150.47,151.55,153.36,154.04,154.04,155.47,155.28,155.32,155.96,155.09,154.83,154.83,154.31,153.64,154.02,153.95,154.68,153.8,151.75,152.33,152.37,152.98,151.44,153.96,154.98,154.44,153.37,151.8,153.92,150.9,147.95,149.21,150.29,149.37,151.27,150.04,151.37,150.91,150.3,149.89,149.63,150.73,150.01,151.82,152.49,152.24,151.95,149.92,151.61,152.14,154.19,152.35,151.28,149.55,148.9,147.59,149.73,150.33,148.65,147.1,148.67,147.23,148.01,148.99,148.99,141.82,139.77,139.88,142.72,142.74,142.94,142.84,143.54,144.54,146.99,147.99,148.94,148.52,149.36,149.35,150.09,149.71,149.78,150.21,151.84,151.59,152.05,150.2,148.23,147.22,144.86,146.1,145.14,145.64,147.19,148.1,147.6,148.61,147.83,151.14,148.94,149.37,151.06,150.33,153.87,154.93,152.88,151.47,151.75,150.46,151.49,151.94,151.31,152.34,151.96,152.99,154.12,151.24,150.08,151.26,152.45,151.07,151.01,150.5,150.9,151.13,151.95,151.34,149.38,147.6,149.13,148.35,148.91,146.77,148.34,146.84,148.41,145.06,144.93,147.78,146.6,146.46,145.26,144.61,145.4,146.42,146.75,145.59,144.71,145.49,146.89,148.18,149.16,150.39,151.39,152.19,152.43,151.39,151.63,151.82,151.89,151.25,151.11,151.56,149.17,148.66,148.37,148.37,148.37,148.37,149.78,148.87,148.87,148.87,148.94,152.46,153.23,152.76,153.42,152.17,151.47,152.27,153.86,156.14,157.4,157.9,157.94,159.16,159.52,159.58,158.63,158.85,159.92,161.5,161.64,159.53,160.96,161.16,163.77,162.82,163.82,164.82,165.27,168.17,167.96,168.76,169.19,166.97,166.97,167.39,166.74,166.56,169.01,167.32,167.04,169.4,164.71,167.82,168.78,167.19,164.7,162.35,163.86,162.91,165.23,166.49,167.7,168.38,166.66,165.83,165.58,167.4,165.46,164.52,163,160.46,162.66,162.16,156.33,149.15,142.37,145.95,141.32,147.33,146.36,150.16,151.97,151.85,150.89,150.89,150.89,151.69,155.89,156.39,157.58,158.08,157.82,157.77,157.77,161.59,161.52,160.92,159.91,161.7,162.34,164.87,165.6,165.2,165.47,165.94,165.93,166.77,166.76,165.85,162.85,164.96,165.57,164.44,164.44,164.08,163.74,164.36,165.26,165.42,166.02,166.02,165.57,164.89,163.9,161.75,163.25,161.7,161.03,158.89,160.01,159.65,161.95,160.58,160.33,162.83,162.14,161.51,162.61,163.36,161.7,163.31,164.24,166.5,166.27,164.59,164.21,163.7,161.98,164.4,163.85,163.36,161.75,163.4,163.73,163.64,163.19,164.46,164.89,162.65,162.65,160.28,160.5,160.92,163.02,163.5,163.02,163.14,164.74,166.16,166.59,166.16,167.65,167.31,167,167.8,166.44,164.6,164.89,165,163.62,164.09,161.77,162.81,163.47,162.6,163.96,164.15,163.92,164.7,164.82,166.33,164.25,164.17,166.83,166.89,166.39,167.31,167.07,166.47,168.15,168.37,169.07,170.64,172.62,172.8,172.09,171.63,172.73,172,169.11,170.24,169.75,171.37,172.8,171.44,173.69,173.87,172.41,173.3,173.49,174.61,174.4,174.45,174.25,173.11,173.64,173.06,173.33,171.56,170.19,173.19,175.06,176.94,175.58,174.08,172.47,169.22,169.44,170.29,168.62,169.03,170.42,172.91,172.84,173.3,173.28,173.85,174.11,174.82,175,175.05,174.83,174.52,175.92,174.91,175.88,174.82,173.71,175.55,176.12,175.61,175.78,175.78,175.78,175.78,175.85,177.21,177.21,177.21,181.11,181.36,181.11,180.52,183.37,183.94,184.36,183.6,184.7,184.34,181.18,180.14,179.86,182.1,181.86,182.15,183.28,181.4,180.14,181.85,183.67,183.3,182.54,181.17,183.4,185.25,184.88,184.53,183.79,182.99,182.8,184.11,186.6,185.27,187.46,186.93,187.01,188.74,188.38,187.68,183.04,176.47,179.5,176.81,174.88,173.82,178.47,177.17,175.77,174.78,175.46,176.39,175.4,171.64,168.2,170.43,170.64,172.72,170.17,168.33,169.43,170.29,175.27,174.05,174.05,174.05,172.23,180.8,180.27,181.19,180.54,182.97,181.62,181.4,185.21,182.91,181.31,180.58,180.23,179.88,179.17,178.43,177.83,179.82,179.82,176.22,179.46,184.27,182.61,180.74,180.25,177.59,179.2,179.2,178.18,178.83,178.89,182.71,182.23,184.04,184.04,185.41,185.6,185.13,184.99,184.51,186.74,185.08,186.6,185.34,185.35,184.96,183.75,185.19,189.18,190.46,191.31,192.62,193.33,192.41,192.96,190.49,190.01,191.62,190.22,190.53,193.48,192.08,194.47,196.06,195.61,193.22,189.71,192.14,191.7,191.73,192.01,191.56,192.12,190.5,190.4,192.18,193.14,189.87,192.03,192.07,192.3,191.05,193.97,194.39,196.48,198.32,198.03,198.81,199.46,199.82,200.3,199.77,200.12,199.94,199.66,197.76,197.03,196.35,197.58,197.14,197.37,197.84,196.43,198.29,196.29,194.73,194.52,195.14,195.46,195.8,196.08,192.97,191.67,193.38,191.41,190.67,191.59,193.32,190.67,193.17,193.37,192.61,191.78,192.7,192.66,193.24,191.67,188.81,190.74,190.85,191.77,188.96,187.32,188.74,189.6,188.55,189.26,188.59,189.69,187.87,187.16,189.79,186.1,185.53,187,188.48,188.57,189.78,187.46,188.83,187.86,191.57,190.52,188.66,192.32,193.47,195.47,195.64,195.27,194.09,189.93,188.16,186.93,181.67,185.72,183.56,180.22,183.89,186.17,186.26,187.64,189.88,190.2,189.61,189.2,188.76,189.87,187.14,185.75,185.74,183.7,181.88,185.01,187.13,187.13],"HSCEI":[100,98.59,98.39,98.39,98.39,99.67,99.8,100.68,100.68,101.37,101.17,102.86,102.99,102.9,103.56,104.31,104.19,104.88,103.58,103.97,105.05,104.94,104.12,104.23,104.58,104.4,105.6,105.06,105.06,105.06,104.55,103.91,103.77,105.45,105.51,106.68,107.97,108.5,109.93,109.89,111.84,112.04,111.02,111.94,111.54,112.92,112.75,111.65,110.71,110.36,110.25,109.81,108.71,109,109.62,110.17,108.19,107.9,109.93,110.54,110.09,112.8,112.67,113.42,114.07,112.06,112.39,112.28,111.04,111.73,111.85,110.97,110.1,110.53,110.53,111.08,110.12,110.1,109.88,108.94,109.39,109.35,109.35,109.35,107.63,106.99,107.76,107.7,108.32,110.08,110.57,109.96,109.52,109.52,109.02,109.02,108.11,106.37,106.97,108.54,109.6,109.92,110.19,111.99,111.81,111.27,110.07,110.03,111.17,111.4,111.35,113.29,113.37,113.8,113.8,113.62,113.81,114.3,113.56,113.66,113.71,114.13,113.51,112.37,112.8,112.68,110.87,111.29,112.74,112.18,111.38,111.48,111.77,112.85,112.5,111.54,111.79,111.08,111.58,110.44,111.24,110.87,109.86,109.46,111.62,112.71,114.42,114.96,115.56,115.26,116.38,116.24,115.6,115.96,115.55,116.07,116.36,115.26,116.03,118.14,118.47,117.9,117.91,118.46,118.73,117.48,115.54,113.3,114.74,115.07,115.93,115.75,114.6,115.22,117.4,117.4,118.43,120.97,121.54,121.05,121.89,121.04,120.94,119.84,119.93,119.26,118.94,119.48,120.25,120.47,119.88,118.96,118.6,119.98,119.23,119.74,120,119.05,116.94,117.54,118.26,116.53,116.91,116.91,121.15,122.13,122.13,122.8,122.01,122.37,122.29,123.24,123.45,124.34,123.97,124.54,121.71,123.86,123.14,122.22,123.16,122.66,124.78,123.92,123.32,124.7,124.29,124.33,123.5,124.8,124.05,125.86,125.87,125.21,124.33,122.3,123.6,124.4,123.65,127.25,128.15,125.78,127.61,126.15,125.44,124.82,122.98,122.69,123.43,123.07,119.62,119.49,120.98,122.5,121.23,123.45,123.58,121.8,122.33,123.69,123.3,124.28,124.88,124.88,124.88,124.5,125.21,125.48,129.33,129.55,130.78,130.86,131.12,131.33,131.69,131.76,133.62,133.64,137.03,137.9,140.33,141.23,141.5,144.57,145.97,143.47,147.07,146.38,143.48,145.33,143.96,145.08,144.45,135.95,133.24,132.67,127.54,127.53,128.64,131.39,134.33,134.33,134.33,132.85,135.96,134.26,136.47,137.53,135.52,132.69,133.19,130.78,128.51,131.93,130.53,132.18,133.22,136.07,136.6,135.93,136.31,135.81,135.67,135,134.18,133.18,129.97,130.71,131.83,128.61,128.58,128.58,128.58,130.06,127.07,127.07,128.25,129.38,132.07,132.07,131.69,131.39,128.68,127.53,128.45,131.17,129.18,128.6,131.22,129.61,128.05,129.31,132.15,132.15,130.67,128.8,127.42,128.23,130.15,130.58,131.1,132.3,134.43,133.32,133.31,131.58,132.4,132.34,132.34,129.57,130.23,129.11,129.83,128.16,126.12,128.36,128.81,131.27,131.37,131.63,132.96,130.37,130.44,130.81,128.98,128.07,127.2,127.2,123.16,123.3,121.79,121.52,120.12,119.15,116.58,116.47,118.66,118.66,116.51,114.8,113.68,113.83,115.4,116,114.22,115.23,115.16,114.71,113.5,113.36,112.77,114.48,115,117.6,118.67,118.11,118.39,118.38,118.14,117.59,115.02,114.6,114.68,116.44,116.82,118.09,117.27,115.38,115.14,112.9,112.3,112.67,113.94,115.07,116.27,115.89,115.52,118.41,118.92,118.77,117.53,116.55,115.88,116.71,114.08,113.36,113.16,111.81,110.73,109.72,112.55,113.33,112.11,113.13,115.11,115.66,118.17,116.03,116.03,117.72,117.22,118.07,118.07,115.25,115.59,113.03,112.85,111.38,111.67,111.91,108.15,110.37,108.71,109.29,109.29,108.63,109.54,112.42,109.68,109.59,109.05,107.79,107.3,107.15,108.65,110.16,114.53,113,113.94,114.04,114.7,111.79,111.88,112.29,111.5,113.12,113.42,113.93,112.16,112.37,111.95,111.33,112.75,112.68,113.96,113.43,113.83,116.62,116.89,115.27,112.31,111.12,110.09,109.79,111.63,113.13,111.01,110.93,109.63,109.26,108.13,108.24,107.84,107.84,107.84,107.07,107.08,108.5,105.38,105.4,107.48,108.49,108.6,111,111.39,112.04,110.3,112.55,113.12,112.65,113.99,114.8,113.74,113.92,114.57,116.52,116.62,116.46,116.78,118.26,118.56,118.27,118.27,118.27,118.27,117.41,118.06,118.36,120.01,119.7,117.21,119.48,119.13,120.34,121.16,122.46,124.64,123.71,122.78,121.82,123.31,124.05,124.12,124.22,122.81,119.56,120.85,122.87,122.23,122.67,123.32,125.11,125.24,124.58,123.71,123.42,120.37,120.36,121.15,121.04,121.95,123.85,123.74,125.44,125.3,125.3,126.38,126.61,126.07,124.5,124.95,124.65,126.68,126.98,126.12,126.12,126.12,125.71,124.99,123.26,123.35,124.72,123.69,123.69,123.84,124.04,120.38,120.68,118.92,116.22,117.14,117.14,115.35,115.78,115.86,114.54,113.95,113.96,113.64,111.46,111.94,111.48,111.63,111.35,111.99,111.31,111.78,110.82,110.86,110.75,110.75,112.81,113.81,112.46,112.23,111.66,111.75,112.6,115.36,117.05,117.04,117.37,115.12,115.37,116.78,116.61,116.61,117.68,117.05,116.95,116.75,114.93,114.13,114.68,115.56,115.61,116.15,116.44,116.25,115.57,116.91,115.42,115.84,116.37,117.13,116.31,115.53,115.93,114.4,113.82,110.9,108.04,107.29,107.09,107.61,107.1,107.14,105.52,105.73,106.13,106.78,108.33,108.59,109.06,108.48,109.25,107.31,107.12,106.96,107.08,108.05,108.27,107.55,110.25,111.28,111.78,111.64,111.48,113.22,113.51,114.53,113.89,112.55,112.29,111.29,111.19,110.25,110.07,108.97,109.44,108.76,109.32,109.32,109.12,109.53,108.74,108.74,109.32,108.98,109.5,112.01,112.6,112.52,112.87,113.47,112.95,112.99,112.81,112,112.87,112.16,113.27,113.02,112.3,112.88,113.83,115.88,116.57,116.39,117.19,116.62,113.74,114.57,112.73,111.74,111.71,113.13,114.63,113.8,111.99,112.59,113.9,113.78,113.81,113.18,110.4,111.06,110.98,109.89,110.61,111.53,111.54,111.4,112.55,113.75,116.14,115.51,117.5,118.14,117.73,118.2,118.44,118.26,118.26,118.26,119.96,120.29,119.68,121.31,120.6,119.65,120.01,118.73,120.89,120.75,122.13,121.69,121.04,121.4,122.38,121.43,117.56,119.75,117.37,117.62,117.62,117.62,113.79,110.65,109.74,110.04,111.83,112.45,115.35,114.72,114.18,115.83,116.64,116.11,116.42,117.43,115.79,116.9,116.96,115.64,113.25,113.38,112.54,113.52,110.4,112.36,112.36,112.75,114.96,112.06,107,108.81,107.92,104.22,103.41,98.89,98.76,94.31,91.73,97.72,93.79,98.42,102.12,101.24,101.86,100.76,102.82,100.79,102.09,101.71,103.44,105.52,103.75,105.14,105.14,105.14,105.53,104.21,103.65,105.18,105.28,103.04,103.63,103.99,103.48,105.83,106.99,107.6,107.6,107.6,102.87,103.93,105.1,104.64,105.75,107.06,105.36,105.4,103.81,103.68,104.23,105.91,106.07,105.56,101.02,101.44,102.82,102.53,102.36,102.46,105.38,105.84,106.81,106.82,107.87,107.26,108.46,108.7,106.57,105.37,103.47,105.74,106.19,106.27,106.89,105.87,107.09,106.48,106.48,105.59,104.57,104.58,104.58,107.77,109.77,114.95,113.6,115.18,115.54,112.96,113.33,111.51,111.35,108.6,109.34,110.33,111.94,109.77,110.65,108.03,107.97,108.79,109.14,108.2,107.59,107.52,109.35,109.91,109.33,107.84,107.06,108.81,109.48,109.78,110.02,111.3,111.72,110.52,108.83,109.44,110.77,110.29,110.38,109.33,109.12,107.07,107.31,107.17,106.52,105.92,104.64,105.34,104.25,103.77,104.51,105.09,105.33,105.51,104.29,105.05,103.31,102.63,102.43,100.42,99.69,100.55,99.46,100.7,100.7,100.7,101.25,102.2,103.19,103.14,103.07,105.86,105.86,106.31,104.61,106.25,106.93,107.04,108,108.08,108.51,108.51,107.2,106.77,106.69,104.59,106.48,107.93,108.23,112.29,112.5,113.95,113.45,112.96,113.37,113.01,113.37,113.06,114.02,113.11,113.09,114.31,113.73,113.14,114.68,115.63,113.02,114.23,113.31,113.45,113.86,112.23,111.55,112.4,111.62,112.01,111.91,111.44,112.11,113.01,112.34,111.47,111.28,112.33,111.78,111.78,110.5,111.98,114.27,115.08,114.91,115.46,116.81,115.7,117.4,118.52,120.21,119.86,121.08,121.31,122.84,125.75,128.05,127.41,125.14,128.17,125.33,124.86,121.46,120.12,122.75,124.41,124.86,123.92,123.89,123.88,124.34,126.56,127.31,127.31,127.31,128.98,131.04,129.04,129.74,127.46,127.63,123.34,125.57,120.53,122.74,121.75,125.02,121.37,121.01,118.04,117.59,118.52,121.53,119.73,119.42,121.41,121.72,122.92,120.92,121.17,119.07,116.25,115.14,117.51,117.27,118.1,117.58,120.21,120.21,120.21,120.21,118.64,119.05,117.64,116.54,116.28,117.87,116.87,118.17,118.87,118.8,116.68,117.23,118.61,117.68,117.7,118.04,118.41,116.01,114.8,115.37,114.9,115.27,114.65,114.14,111.79,113.13,110.81,111.5,112.56,114.17,114.17,114.05,114.69,114.04,115.66,116.33,116.25,115.67,116.69,117.78,117.36,116.02,115.8,115.18,114.98,114.71,114.84,115.21,115.21,114.33,113.2,113.48,114.09,113.03,112.2,114.38,114.42,116.58,116.42,115.28,114.27,114.27,111.62,110.1,110.05,108.77,105.26,105.93,106.58,108.38,107.86,109.03,108.8,106.72,105.71,105.35,107.23,105.44,100.25,95.16,97.21,100.9,98.95,100.05,99.88,100.94,99.62,99.38,99.81,101.8,102.32,101.43,100.49,99.29,97.07,98.06,95.55,93.69,94.47,97.5,97.26,95.77,95.99,96.4,98.42,99.35,100.1,99.57,100.42,101.46,101.26,98.41,100.59,99.01,97.32,95.77,94.37,95.81,92.57,92.59,92.59,93.59,92.21,91.99,93.45,93.88,93.51,93.51,91.32,91.25,90.15,93.37,94.04,96.44,94.83,94.83,94.83,96.08,96.14,97.9,99.41,99.38,100.27,99.9,99.23,97.45,97.01,96.04,95.37,94.99,94.91,95.94,94.53,94.24,94.37,95.49,96.96,97.67,97.36,98.87,98.52,96.83,96.13,95.69,94.6,94.25,94.41,91.9,91.07,89.68,90.3,91.16,90.61,88.67,91.38,91.33,92.78,91.93,91.64,90.22,89.4,89.48,88.07,86.19,87.25,87.82,87.92,87.89,87.89,87.81,86.79,86.76,88.26,87.75,87.66,85.9,86.47,88.21,89.65,89.68,92.3,92.19,91.68,90.7,90.54,90.46,93.89,94.17,92.78,91.12,91.22,88.85,87.98,89.48,89.48,89.48,89.48,91.99,92.05,91.23,93.48,94.19,94.14,92.36,91.39,93.01,93.35,91.49,90.62,88.63,89.13,86.06,85.64,85.99,86.3,84.75,84.66,82.37,79.44,77.56,77.05,77.76,75.66,70.25,65.63,73.83,79.38,78.94,77.63,80.78,81.82,80.67,78.06,79.26,80.51,81.54,80.65,80.77,83.28,83.28,81.54,80.32,80.27,77.25,77.85,78.39,79.15,79.15,79.15,76.81,76.07,74.61,74.72,71.64,72.31,72.72,74.14,78.21,78.21,77.88,76.49,76.28,72.97,72.97,71.35,72.55,70.67,72.95,73.15,75.84,75.97,73.93,76.31,75.25,73.76,73.93,73.7,75.9,77.75,79.48,78.72,77.88,77.88,80.37,80.03,82.3,81.51,81.55,78.66,78.59,79.87,77.79,78.95,79.3,80.9,78.6,79.98,81.75,83.77,84.59,82.46,82.16,82.16,81.95,81.9,80.86,80.79,80.93,78.45,77.07,76.58,76.36,74.56,76.82,76.06,76.93,76.08,76.16,75.84,77,75.99,75.9,73.79,73.69,71.82,72.19,73.72,73.97,73.1,72.81,71.2,73.12,73.49,73.03,72.1,72.39,71.8,72.01,71.75,71.25,70.36,73.39,74.17,73.64,73.3,73.57,72.25,71.5,70.49,70.25,69.8,68.98,71.03,71.03,71.08,69.34,69.75,68.81,67.92,68.64,67.16,66.4,65.52,65.77,65.91,63.85,63.36,63.38,62.76,62.76,66.7,66.29,65.1,63.02,61.4,61,59.59,60.32,60.37,61.69,59.99,59.07,59.13,54.81,55.51,55.91,56.18,53.89,52.92,55.83,57.39,55.41,58.75,60.4,60.04,59.31,58.05,62.88,64.08,67.18,66.72,65.8,65.64,64.32,63.24,63.71,64.22,63.99,62.93,66.83,68.31,68.42,68.25,71.87,71.29,68.94,71.44,73.24,71.03,71.31,71.82,70.64,71.1,70.78,69.36,69.66,71.97,71.19,71.19,71.19,72.58,71.75,71.85,71.85,73.23,75.72,76.86,76.55,78.08,77.84,78.35,78.36,79.21,78.77,78.38,78.67,78.37,80.2,80.2,80.2,80.2,82.59,83.3,80.33,79.57,81.02,80.43,79.16,77.04,77.5,77.04,78.38,76.37,76.56,76.2,75.21,75.98,74.92,75.7,74.21,73.22,73.51,71.84,71.48,70.53,74.1,73.48,74.37,74.34,74.07,72.09,71.26,69.08,70.62,69,70.3,69.47,70.9,69.33,70.19,71.16,73.26,72.81,71.25,72.12,73.72,74.18,74.68,74.38,73.68,73.68,73.88,73.88,73.88,74.48,73.58,73.68,74.1,75.62,75.04,73.82,73.89,72.49,72.15,70.74,71.31,71.54,71.82,71.82,71.59,70.61,72,72.85,73.92,72.18,71.62,71.75,71.41,72.66,72.76,71.12,71.97,70.66,71.73,70.77,69.42,67.87,67.87,66.99,67.34,66.05,65.9,68.89,69.27,69.44,70.1,70.08,70.61,70.57,70.92,70.48,72.58,73.22,72.62,71.32,69.72,69.72,68.53,68.29,69.71,69.88,68.87,68.85,70.63,70.87,69.55,67.18,66.43,66.82,67.47,68.35,70.13,70.29,70.29,68.58,68.39,68.2,68.74,67.2,70.77,70.18,71.48,72.96,73.93,73.45,71.47,71.29,72.15,72.17,70.6,70.87,71.03,70.09,68.84,68.22,67.22,67.43,65.87,64.63,65.34,65.55,67.17,66.18,66.94,68.44,68.12,67.86,67.86,70.01,68.55,68.62,67.67,67.67,67.5,67.09,66.82,67.25,67.62,66.54,66.82,66.24,65.36,67.11,65.69,64.63,65.05,64.2,65.89,65.89,63.75,63.04,63.1,64.02,64.28,64.86,65.72,67.16,65.54,64.83,65.29,65.11,63.49,62.92,62.92,62.15,62.73,62.79,64.07,63.87,62.82,62.79,63.34,64.86,66.25,65.23,64.73,64.62,63.23,64.18,63.92,66.49,65.55,64.02,65.4,65.12,65.1,66.13,64.74,64.57,63.84,62.36,62.77,61.74,61.12,60.11,60.7,60.18,59.99,59.29,60.17,59.48,59.73,61.09,60.38,59.93,60.15,60.22,58.82,58.82,58.82,60.05,61.78,61.82,60.79,60.32,60.54,60.09,58.73,58.4,58.1,58.88,58.75,58.37,57.26,55,55.42,54.94,53.6,55.09,57.36,58.6,57.44,57.96,56.53,55.66,55.98,55.93,55.91,58.66,58.1,57.44,56.87,56.87,56.87,57.72,57.98,59.57,58.78,59.15,60.47,61.71,61.78,61.33,62.23,60.96,60.85,61.39,61.22,59.61,60.79,60.16,60.62,61.61,63.76,63.57,63.3,62.37,62.67,61.94,62.2,63.28,61.7,61.67,62.43,61.38,62.27,62.27,62.27,63.88,62.96,62.96,62.84,62.89,63.18,64.48,64.34,63.01,62.76,61.55,61.62,62.2,61.58,62.49,63.81,65.37,65.59,67.19,67.33,67.23,67.23,68.98,70.16,70.43,69.94,69.19,70.31,72,72.46,72.24,72.24,73.64,74.31,74.64,73.1,73.06,71.82,70.78,71.67,71.65,70.27,69.26,68.5,70,70.24,70.11,70.25,69.77,69.77,69.14,68.15,68.82,68.31,68.3,68.24,70.6,70.26,69.01,69.03,69.28,69.41,67.77,67.85,67.85,68.32,69.18,69.34,68.39,67.35,67.25,66.99,68.28,70.01,68.82,67.69,67.49,67.59,66.07,67.02,66.38,65.82,64.47,64.41,65.16,64.15,65.45,65.22,64.03,62.98,62.72,63.58,63.67,64.49,64.62,64.83,64.57,64.68,66.03,66.72,66.39,65.82,66.7,66.65,67.28,67.58,66.72,66.95,67.85,66.57,66.48,65.73,65.43,65.43,64.33,64.58,64.11,64.49,65.06,65.26,66.18,66.18,67.57,68.39,68.47,71.95,72.5,75.94,78.23,80.48,80.48,86.17,84.81,87.41,89.28,80.2,78.93,81.67,81.67,81.23,77.99,77.89,76.94,80.07,78.66,78.9,80.14,78.86,79.14,79.21,79.49,78.08,77.84,78.69,78.95,80.98,78.91,80.87,79.96,78.82,76.38,76.42,74.73,74.8,75.63,75.89,75.99,75.39,73.8,73.54,73.42,75.31,74.2,74.44,75.11,75.79,75.92,75.17,76.48,78.88,78.29,77.69,78.87,77.01,76.44,76.14,76.95,76.64,76.56,77.31,78.27,78.27,78.27,78.29,78.02,78.12,75.98,76.72,76.47,75.55,74.91,74.79,73.92,73.34,74.88,75.14,76.07,76.18,77.54,78.45,76.91,76.77,78.36,79.12,79.11,79.11,79.11,79.11,79.13,81.91,81.08,82.41,83.42,85.16,84.04,86.35,85.76,89.28,89.2,90.82,90.69,89.19,92.87,92.36,91.08,94.23,93.6,90.2,90.23,89.67,92.49,95.78,95.52,93.5,93.82,93.04,92.59,95.14,95.68,98.35,98.2,95.91,93.69,94.85,92.33,92.74,92.99,92.23,91.27,91.49,91.43,90.23,90.23,77.83,79.63,80.75,82.18,83.6,85.36,85.55,83.36,84.63,84.63,84.63,85.2,86.98,86.34,86.59,86.59,86.46,86.55,86.55,88.21,88.21,88.53,88.33,88.95,89.04,91.72,89.87,92.09,91.19,90.75,90.67,92.04,92.81,91.71,91.99,90.42,90.77,90.49,91.73,90.36,89.58,91.3,91.91,93.07,92.48,94.09,93.95,95.01,93.55,92.75,93.55,93.17,92.1,90.13,91.38,92.13,93.88,94.94,94.34,93.9,93,93,93.5,92.68,92.26,92.25,93.32,92.13,92.89,93.1,93.58,95.13,94.96,94.87,96.3,96.88,97.26,99.03,99.21,98.06,98.34,98.01,96.86,95.19,94.35,95.3,95.92,95.72,96.25,95.32,95.25,95.56,98.05,97.83,96.87,96.81,96.51,96.59,96.18,97.3,99.1,98.04,96.66,95.56,95.89,97.75,97.6,96.98,95.77,97.06,97.75,99.04,99.96,99.24,100.36,100.57,100.59,102.84,101.34,101.51,100.42,99.56,101.19,101.21,99.69,101.31,102.4,102.4,104.21,103.5,102.59,102.59,102.06,102.13,100.29,98.83,97.29,99.13,99.23,96.57,98.94,99.69,98.84,99.67,100.35,101.45,100.47,100.47,100.16,98.25,99.22,98.3,98.2,100.26,99.31,101.2,101.39,102.22,102.87,100.71,99.97,98.32,98.06,97.98,95.59,97.3,98.14,98.19,98.21,97.84,98.3,98.4,96.75,97.59,98.57,97.34,95.76,95.96,95.74,97.3,95.56,93.85,94.77,94.75,95.39,95.8,95.52,95.54,95.54,95.54,95.29,96.35,95.52,98.26,98.04,99.06,97.93,96.87,96.97,98.8,99.5,99.83,99.31,98.81,97.89,97.46,97.76,97.67,98.17,98.02,99.07,101.94,102.37,99.84,97.31,97.02,96.96,97.45,96.78,98.25,99.05,99.32,98.32,96.8,97.2,97.2,97.2,97.2,96.01,98.56,96.53,96.82,94.46,94.94,93.25,92.25,90.92,90.57,92.46,91.96,93.34,93.28,93.23,92.93,94.48,94.59,94.68,93.19,91.88,89.03,91.08,91.97,89.91,90.59,90.01,89.74,91.14,90.63,90.63,90.63,90.63,92.99,92.29,92.75,92.18,92.93,93.43,95.43,94.79,95.36,95.84,94.32,93.58,94.04,93.83,92.64,94.36,93.04,93.04,94.03,93.56,94.31,95.58,95.26,95.21,95.19,95.12,94.93,93.14,92.14,92.59,92.21,90.82,91.63,91.63,91.91,90.69,89.64,90.29,91.17,93.91,92.12,91.11,90.41,89.39,89.21,89.15,88.06,89.74,89.76,88.3,87.27,85.47,85.47,84.82,83.15,83.21,81.53,79.95,81.5,81,81,81.58,82.51,83.72,83.27,86.63,85.7,86.15,86.44,86.83,87.71,89.14,87.2,89.82,89.6,88.42,89.51,88.63,89.65,90.4,92.41,92.64,92.29,92.72,91.88,92.2,91.07,91.43,92.39,91.39,90.51,90.3,89.38,90.44,90.59,90.78,91.6,92.53,90.78,90.5,91.45,90.98,90.99,91.23,90.69,90.55,89.86,91.68,90.34,89.99,89.68,88.67,88.37,88.78,87.93,87.94,87.61,88.15,89.37,89.62,88.66,88.58,87.51,88.05,87.65,88.09,88.09,86.06,86.28,87.11,86.61,85.84,87.31,87.54,87.6,87.69,86.84,87.1,87.1,86.05,85.12,82.4,83.12,83.61,83.23,83.5,83.11,84.25,84.72,85.12,86.35,89.69,88.67,88.52,88.58,87.57,86.34,85.06,85.53,84.71,83.98,82.41,80.95,80.67,79.86,79.14,80.3,81.92,82.61,82.26,81.51,80.72,79.93,80.32,80.93,80.57,80.82,80.73,81.31,80.75,80.24,80.08,80.53,80.53],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,99.91,99.91,99.75,99.79,99.78,98.46,98.3,98.3,98.3,100.77,100.39,100.05,100.05,99.26,99.59,98.41,99.19,98.2,96.76,97.17,98.09,98.42,97.15,96.62,98.01,99.78,100.12,99.61,97.93,98.48,97.27,97.29,97.59,97.26,97.75,97.24,99.66,100.08,98.94,99.97,99.5,98.92,99.01,99.68,99.67,99.62,99.17,98.27,98.33,99.74,100.62,100.13,99.66,99.48,99.02,99.35,100.82,100.97,100.85,100.68,100.75,100.4,100.4,100.06,97.93,98.15,99.06,97.64,98.76,98.83,98.04,97.25,97.63,96.74,97,95.64,95.99,96.67,96.42,95.41,94.77,94.3,94.4,94.72,94.79,94.79,95.76,97.08,98.12,99.2,99.01,98.73,99.31,100.01,100.01,100.01,100.01,102.32,102.05,102.34,102.66,102.26,102.19,102.44,101.9,100.56,100.75,101.2,100.87,101.54,101.9,101.25,101.22,101.2,101.06,102.14,103.77,103.74,102.75,102.78,102.39,102.93,102.39,102.34,102.26,101.99,102.57,103.21,104.04,103.57,103.43,103.54,103.65,104.01,103.53,103.99,103.03,103.14,103.02,103.28,102.83,102.49,103.27,103.86,103.36,103.37,103.47,103.47,102.86,102.96,103.6,103.37,102.73,102.63,103.11,103.27,102.65,102.47,102.78,103.27,103.01,102.61,103.14,102.84,101.51,101.47,101.47,100.48,101.59,101.46,101.33,100.13,99.74,99.69,99.95,99.53,100.04,100.03,99.58,100.32,101.04,101.27,100.33,99.7,99.56,99.75,99.13,100.52,101.71,102.17,101.87,102.39,102.39,104.4,104.45,104.64,104.38,104.9,104.56,104.23,104.72,104.69,104.92,106.01,106.08,106.09,106.41,106.41,107.09,107.39,107.77,108.8,109.31,109.73,109.87,110.31,110.35,111.58,112.14,111.64,111.8,113.19,113.2,113.2,115.3,115.92,115.92,115.96,117.96,117.84,117.61,116.65,115.1,115.1,113.29,114.95,115.18,114.49,115.28,115.83,115.83,115.98,115.69,115.64,116.21,116.87,117.35,116.78,116.34,114.05,115.7,117.31,117.97,117.6,117.04,116.71,115.99,117.78,117.61,117.73,117.6,117.79,117.97,117.73,117.83,117.17,117.08,117.08,117.08,120.89,121.96,121.96,122.66,122.34,121.94,121.65,121.96,123.18,122.75,122.21,122.44,122.48,124.07,123.12,121.73,121.54,121.52,119.79,118.79,120.79,119.7,116.65,111.14,111.32,112.58,109.97,109.97,109.26,108.79,110.39,111.7,113.91,112.76,112.99,111.79,112.59,113.93,115.15,113.49,111.73,108.93,108.22,110.15,109.3,109.89,110.41,112.24,112.98,112,112.13,111.48,110.47,109.96,109.96,111.04,106.03,106.8,109.63,108.16,108.82,110.34,110,109.5,109.64,111.32,110.92,111.49,112.08,111.53,111.4,112,112.3,112.36,113.96,114.13,113.98,113.6,114.57,114.25,114.79,115.55,115.55,115.76,115.57,115.57,115.57,115.55,115.76,115.25,115.7,117.04,117.6,117.35,116.83,117.45,117.93,118.3,118.08,116.69,115.39,115.46,115.62,114.99,113.24,114.18,114.02,115.59,115.92,116.36,117.38,116.71,117.28,117.66,118.11,116.94,117.52,116.64,114.57,116,116.71,115.8,114.88,114.9,114.54,114.53,114.71,112.18,112.04,111.69,110.81,112.05,113.41,114.16,112.79,114.11,116.21,116.21,116.73,117.23,117.08,116.73,115.18,115.77,116.3,116.16,116.81,115.94,115.99,116.98,115.78,115.84,115.75,116.55,116.46,116.22,114.68,112.41,114.97,114.19,114.13,114.53,114.17,114.27,115.01,115.26,116.24,117.26,117.33,117.5,117.61,117.59,116.78,116.73,116.13,115.65,114.72,115.06,116.56,116.25,117.37,118.77,118.77,120.45,121.74,121.76,122.76,122.76,123.12,123.6,122.38,124.05,124.69,124.82,124,123.3,122.32,122.32,120.7,120.89,116.18,116.72,114.54,115.97,117.47,116.53,115.88,116.3,113.2,113.61,109.38,108.95,108.77,110.35,112.73,111.54,114.4,112.62,113.9,113.58,115.65,114.43,114.53,112.17,112.35,112.13,111.5,112.22,111,110.61,111.32,111.32,112.18,112.9,114.05,114.49,114.95,116.1,113.33,112.73,110.58,111.49,109.13,108.76,111.1,112.2,109.93,110.61,108.59,107.94,104.88,103.71,103.71,98.52,99.4,103.26,102.93,102.93,102.93,102.93,100.6,103.06,103.91,105.05,103.7,104.71,104.71,105.71,105.13,104.93,106.28,106.56,106.06,105.91,105.81,106.84,106.19,106.28,105.72,106.83,106.91,107.4,107.2,107.35,106.72,104.57,104.57,107.3,108.74,108.72,107.49,109.45,109.56,110.22,110.39,110.19,110.72,110.31,110.86,109.98,111.1,112.23,111.73,111.07,110.34,108.13,108.64,110.59,109.49,109.48,110.32,111.01,110.91,111.13,111.13,111.23,107.88,110.2,109.95,108.17,109.06,110.62,110.6,111.67,111.73,112.15,111.92,112.13,111.54,111.66,112.48,114.01,114.28,114.57,113.61,114.17,114.26,114.48,114.17,114.72,114.47,114.47,114.47,114.47,114.47,114.47,114.47,112.75,111.1,110.07,109.77,108.98,108.35,108.97,108.32,109.29,109.55,109.4,109.46,108.78,108.6,108.94,109.34,108.02,107.7,105.95,104.97,104.96,106.85,106.84,107.41,108.69,109.05,108.67,108.16,108.6,108.64,107.86,109.72,110.38,109.33,109.47,109,108.45,109.74,109.42,111.75,111.88,111.28,111.61,111.84,110.75,110.91,110.74,111.31,111.53,111.53,110.75,110.41,108.24,110.4,110.14,111.19,111.65,111.89,111.38,111.17,111.65,110.68,110.78,108.45,106.56,105.87,105.51,105.91,106.38,106.38,105.2,106.23,104.94,105.01,105.75,106.34,106.04,106.09,106.51,104.2,105.2,105.32,105.23,106.48,106.05,106.07,106.2,108.44,109.03,109.64,110.02,111.07,111.91,113.08,113.08,113.15,112.94,113.37,113.55,113.55,113.65,113.25,113.39,112.52,111.89,112.55,112,109.76,110.11,109.93,111.02,110.35,110.84,112.11,112.11,114.21,115.57,115.47,115.68,115.97,115.97,116.36,117,117.26,117.6,118.15,117.48,117.91,117.52,117.52,119.58,119.85,119.98,120.3,119.99,120.96,119.93,119.01,119.85,120.43,119.79,119.05,118.48,118.87,119.79,120.21,120.54,120.39,119.8,121.01,120.24,118.98,119.83,120.11,120.5,120.39,120.3,120.47,123.55,123.18,123.77,123.09,122.73,122.49,122.51,122.56,122.31,123.04,122.59,121.66,121.66,121.66,121.66,119.34,121.25,119.34,122.09,122.66,122.66,123.56,123,123.08,123.64,123.86,122.73,123.59,122.38,122.54,120.05,119.39,120.24,118.17,119.34,118.14,118.72,119.93,122.78,122.54,121.81,121.81,122.71,122.54,121.82,120.98,119.28,120.35,120.75,120.27,120.27,116.26,115.33,112.88,108.73,109.77,108.43,108.51,109.69,106.71,101.31,102.17,99.85,95.45,89.65,87.44,87.49,86.02,85.13,85.13,86.85,93.05,100.53,95.99,99.72,98.15,97.29,92.91,91.64,91.65,95.54,97.46,99.53,99.49,100.28,97.94,101,100.54,99.21,102.33,101.16,99.16,98.42,99.92,99.06,101.74,101.68,101.68,103.85,100.9,100.9,100.9,100.9,101.18,103.78,104.87,104.74,104.23,102.42,103.05,103.54,105.09,105.92,105.7,104.85,106.67,109.39,110.16,112.71,112.51,113.46,114.82,116.3,116.72,117.58,119.2,118.75,118.93,115.57,114.71,110.73,116.14,115.49,114.97,115.6,115.39,115.97,115.89,114.48,115.78,113.12,114.62,113.77,113.89,114.72,116.82,116.3,115.4,115.86,114.64,117.18,116.16,118.01,117.1,116.72,116.83,117.69,117.01,117.01,117.01,116.82,116.52,115.18,114.89,111.65,114.15,116.09,115.79,115.29,114.84,114.84,117,117.48,119.57,119.77,118.78,118.55,118.85,117.67,117.88,118.21,119.81,119.78,119.36,117.68,119,119,119.56,120.68,119.34,118.75,119.7,118.45,119.5,120.38,121.16,120.62,120.73,119.93,120.14,120.14,120.14,120.07,118.74,119.34,120.92,121.06,119.24,119.24,118.44,119.89,120.52,120.46,121.61,121.47,121.16,121.38,121.51,120.89,120.4,121.74,121.2,121.57,120.72,120.94,120.83,120.78,120.44,119.99,118.17,119.81,119.81,121.86,123.97,125.1,127.75,128.09,130.37,131.25,130.56,133.24,133.79,132.32,131.83,131.28,131.28,134.57,135.24,136.48,137.03,135.94,137.76,137.83,137.88,137.58,136.53,136.12,137.92,137.6,137.07,137.48,137.25,137.61,137.86,137.64,137.39,135.96,136.41,137.15,137.09,138.11,141.78,141.14,141.14,140.19,139.67,139.14,141.38,144.71,144.71,144.84,146.35,147.59,146.67,145.25,147.26,146.69,147.89,147.25,148.23,146.81,147.27,145.01,142.27,144.47,145.86,147.32,145.76,148.01,151.14,151.74,152.04,152.04,151.82,154.72,156.69,155.79,155.5,154.38,155.09,155.09,152.6,155.15,148.97,152.55,151.24,152.02,148.78,148.44,147.82,149.29,149.33,150.23,152.83,153.09,153.88,153.84,155.4,153.22,150.04,149.12,146.09,147.75,150.05,151.12,151.37,150.06,151.14,153.53,154.74,152.73,152.9,152.79,153.09,151.91,153.01,152.34,152.45,152.66,152.67,149.66,146.62,150.11,149.25,149.79,149.1,149.42,149.42,148.18,148.18,148.18,148.18,150.85,150.98,151.81,147.13,144.76,141.16,144.43,143.1,146.09,144.23,144.5,145.63,145.87,146.85,147.3,146.82,149.91,148.42,148.19,148.87,149.44,148.84,149.24,148.96,148.43,148.93,148.88,149.97,151.41,150.64,149.24,148.96,144.06,148.55,148.5,148.5,149.48,149.39,148.18,148.07,147.64,148.03,147.08,147.31,145.89,144.61,143.69,146.93,147.69,147.13,145.43,144.02,142.21,140.85,141.68,141.68,141.68,143.14,143.85,141.85,142.88,140.32,142.87,142.16,141.86,142.6,143.07,143.07,143.42,144.36,144.08,143.88,141.55,141.04,141.87,140.3,138.92,141.4,142.62,142.58,142.67,142.15,142.92,144.46,146.32,146.79,149.8,152.54,153.85,155.22,154.33,156.25,156.59,157.73,156.92,155.95,156.86,156.86,153.46,152.43,152.43,155.56,155.52,155.23,151.94,151.47,147.97,146.29,143.08,141.58,142.34,144.25,146.56,145.19,144.72,146.83,149.5,149.27,150.25,150.46,147.64,148.14,147.09,149.69,149.65,148.22,148.59,152.47,151.82,151.82,153.23,152.29,151.75,150.61,149.69,150.57,152.28,153.14,153.3,152.68,152.22,152.98,153.12,153.12,150.7,151.71,147.87,145.46,143.08,143.67,142.73,144.15,143.63,146.34,148.43,147.73,146.25,147.29,146.22,146.36,149.48,146.81,143.68,146.66,146.89,148.11,148.02,147.48,149.5,148.66,148.07,148.07,148.07,150.69,150.85,146.51,146.46,146.46,145.14,147.94,146.52,144.64,145.71,145.32,141.26,142.83,141.54,141.88,139.53,138.92,134.59,137.4,138.87,139.26,141.6,140.1,141.12,140.14,140.32,141.84,142.44,142.44,139.27,138.16,141.22,140.05,139.48,138.4,136.03,136.03,133.56,136.16,136.42,138.06,135.74,136.68,133.64,129.71,127.5,127.12,132.12,129.41,130.15,130.35,132.49,137.07,137.97,137.97,140.01,144.21,144.57,144.77,143.71,145.3,144.14,143.08,142.28,142.64,142.91,140.66,138.28,138.78,137.94,135.44,138.05,139.74,139.34,137.83,138.78,139.98,141.7,139.4,136.75,137.31,135.7,138.07,138.07,137.92,137.92,137.92,137.92,138.88,135.36,134.57,134.81,132.42,135.91,136.53,137.11,138.4,135.79,137.51,138.86,137.56,137.2,136.82,137.73,140.76,140.3,141.21,140.99,142.77,143.57,143.71,145.2,145.27,143.1,138.79,136.95,135.39,135.93,133.52,132.54,134.98,134.48,134.59,136.24,138.19,139.11,137.85,135.74,133.38,134.5,135.89,134.27,136.24,136.37,137.89,135.45,136.18,137.02,137.77,137.77,138.66,142.36,142.99,143.56,142.45,142.23,142.54,143.05,142.98,143.97,141.92,142.67,143.65,144.9,145.28,144,143.07,143.07,146.81,148.48,148.47,150.29,148.84,148.78,148.09,146.33,145.61,146.46,147.3,143.38,145.01,144.47,142.26,142.2,142.04,142.08,141.07,144.34,145.1,146.79,147.16,143.07,143.36,141.78,141.78,142.4,140.47,139.65,139.65,135.93,136.66,134.61,135.88,133.39,134.82,138.82,139.48,140.46,139.45,139.45,135.78,135.75,134.93,139.32,137.7,139.66,140.18,138.89,138.29,138.73,140.14,141.08,140.63,139.4,141.88,142.35,142.27,142.27,139.88,141.57,143.34,142.54,141.15,145.36,143.81,143.95,144.15,143.64,143.48,143.72,144.59,144.59,145.97,145.46,144.84,144.14,143.84,145.16,142.86,143.08,143.41,142.39,141.81,143.49,143.19,143.77,144.8,144.27,141.57,140.08,136.64,135.71,136.33,134.92,135.8,136.02,135.47,134.2,134.2,134.2,134.2,132.26,132.79,133.58,133.58,134.62,136.01,136.03,134.33,132.8,134.43,137.78,135.8,136.56,138.37,140.4,140.89,140.72,140.82,141.09,140.54,140.64,140.92,141.48,142.42,142.38,141.98,141.86,142.31,141.05,141.96,141.44,142.44,141.5,141.59,141.29,139.39,139.39,141.19,141.04,141.15,141.51,141.42,143.63,145.22,145.59,146.28,147.2,144.74,143.14,140,140.04,138.91,140.57,138.58,138.58,141.26,141.01,140.84,141.31,141.52,143.4,142.88,144.21,144.97,145.48,143.04,141.29,141.52,142.12,143.61,144.42,144.81,146.54,146.65,147.39,147.12,147.38,146.9,147.05,147.19,146.14,146.35,148.4,149.78,149.95,149.95,149.95,149.95,148.88,150.39,149.77,149.79,151.14,152.36,153.48,154.77,157.24,158.44,159.87,159.21,157.8,158.41,159,160.63,161.12,158.85,160.19,162.12,165.69,167.18,164.13,162.73,165.93,166.8,169.81,172.3,172.21,173.35,171.62,171.71,172.67,171.08,168.59,168.16,167.34,170.71,170.92,170.69,173.59,171.89,171.46,168.55,166.57,165.55,165.62,164.28,166.73,166.58,166.58,167.11,169.18,167.09,166.14,168.18,168.08,168.01,169.15,168.48,170.6,172.16,168.21,165.39,165.56,165.88,166.51,165.62,167.01,167.01,164.88,165.8,163.37,162.65,161.75,162.34,163.83,164.62,166.05,162.64,165.45,165.74,166.29,167.76,168.23,169.4,169.9,170.95,169.67,167.69,166.98,168.56,168.2,170.58,172.46,172.46,170.96,169.84,167.51,166.64,168.06,166.19,166.48,163.92,163.84,163.34,160.65,157,159.82,159.4,159.4,163.27,164.24,167.12,166.2,162.82,164.78,164.79,161.64,160.76,159.43,159.75,160.82,157.38,159.39,157.87,158.7,162.52,164.31,164.31,168.21,165.97,165.43,167.9,167.49,167.58,168.15,172.39,171.9,172.72,171.71,171.54,172.04,172.04,172.93,172.02,171.81,171.37,172.22,171.93,170.9,168.56,172.01,168.99,166.15,168.64,168.91,169.34,168.1,169.56,168.47,170.84,173.19,170.44,170.58,171.02,171.29,173.22,172.49,172.1,172.1,172.1,171.2,171.65,171.65,173.64,177.13,180.26,182.97,184.64,183.18,182.46,182.4,184.95,187.96,187.8,186.31,186.36,183.86,185.28,185.48,186.62,185.2,185.96,186.96,185.97,185.76,189.58,189.76,189.76,195.24,193.9,196.24,197.93,197.85,197.3,196.78,201.08,201.08,201.77,201.8,201.64,201.43,205.26,206.28,206.22,206.18,203.65,204.11,199.65,199.53,199.01,199.58,199.07,204.38,205.73,205.73,209.91,210.28,207.84,207.76,209.64,206.58,207.61,204.7,204.89,202.89,204.55,200.53,202.36,204.55,203.56,202.85,203.26,201.77,197.85,195.23,195.84,190.64,192.54,193.12,197.79,193.52,195.09,195.09,197.51,196.84,196.64,196.64,196.64,199.72,196.47,195.81,196.61,196.35,197.26,197.41,200.16,199.48,200.93,200.3,198.6,201.1,198.75,200.06,199.83,198.29,195.71,197.94,200.18,199.74,197.95,199.05,198.95,200.77,201.26,199.94,199.13,199.62,195.95,197.91,198.36,198.68,198.5,199.57,201.46,204,202.33,203.57,203.82,206.1,208.7,210.41,210.41,209.73,213.84,215.14,217.15,211.84,211.84,212.27,211.36,206.36,206.04,203.65,203.63,201.37,194.76,193.72,197.84,198.13,201.09,196.08,184.68,161.79,178.33,180.46,179.13,180.13,180.13,186.34,187.42,188.88,195.75,192.28,195.75,195.18,196.51,197.3,195.99,196.91,197.34,197.29,198.76,199.03,198.96,190.53,188.52,187.16,186.25,185.96,183.19,189.43,188.13,188.13,186.19,187.1,191.08,194.01,194.01,195.12,194.76,200.19,204.84,195.01,198.78,194.44,198.27,198.7,202.28,200.25,202,202.53,203.69,203.69,205.25,201.5,200.11,200.48,200.34,197.55,195.97,196.17,194.99,198.54,200.08,202,200.99,195.7,195.7,197.87,203.04,202.53,203.14,203.31,202.51,199.14,198.18,198.73,196.56,197.56,197.24,195.56,196.89,199.44,197.7,196.12,197.22,196.5,198.07,201.85,201.99,202.61,201.04,201.4,202.46,202.49,204.94,202.99,202.92,202.45,200.99,199.61,199.04,201.4,200.76,201.24,203.49,207.16,205.17,205.17,205.17,205.17,202.15,206.14,205.62,203.68,201.55,201.55,197.87,197.71,198.37,197.75,200.07,200.71,203.89,205.5,205.36,203.48,200.66,202.7,203.21,203.52,198.1,199.53,199.7,200.91,199.48,199.55,199.55,200.38,202.94,201.34,201.47,201.96,201.42,198.92,199.42,199.42,196.65,196.16,196.75,191.08,194.32,191.99,192.44,193.91,189.71,190.43,189.22,189.35,189.21,190.56,192.32,194.63,194.15,194.15,193.77,193.41,194.3,195.57,194.4,190.9,183.18,183.21,183.73,178.64,173.73,160.13,169.78,163.1,177.99,172.73,174.77,176.23,174.45,176.8,178.61,176.3,175.99,179.32,180.2,183.63,184.32,184.32,185.38,187.47,189.41,189.41,189.41,189.15,189.92,192.87,193.6,196.37,196.09,194.17,194.16,192.85,193.01,191.82,190.21,191.11,193.02,194.01,194,197.65,195.25,192.71,192.58,194.13,193.14,194.1,195.88,196.52,197.59,196.32,194.58,197.03,198.19,199.98,197.94,197.5,197.25,199.49,200.27,203.58,206.49,208.22,205.64,204.49,204.61,204.74,203.59,204.11,204.79,203.9,203.5,202.93,204.06,203.98,205.21,204.78,204.78,204.56,211.74,215.11,213.2,210.85,209.18,209.08,211.22,209.83,207.21,208.54,209.8,211.16,215.08,215.08,219.69,222.55,219.34,223.09,224.82,223.95,220.57,219.14,219.26,220.15,218.03,218.68,220.26,219.69,216.97,217.6,215.69,218.98,221.24,224.45,223.5,225.45,228.2,230.24,230.24,230.93,230.35,232.99,231.66,233.97,233.97,234.67,235.31,233.25,231.65,231.08,229.12,231.1,235.39,246.57,246.6,245.49,249.84,247.31,247.31,240.93,245.17,248.28,244.71,252.95,253.62,253.58,250.16,253.54,259.78,258.27,263.87,263.96,269.54,269.54,264.84,258.23,261.69,258.56,261.83,261.48,262.61,263.73,259.08,258.81,250.47,249.62,256.24,250.08,250.08,250.25,254.87,258,258.45,253.56,253.56,256.45,262.43,259.67,260.14,260.51,260.24,257.91,261.44,258.01,253.97,254.63,252.01,254.61,259.21,259.27,258.91,259.24,261,259.85,258.89,258.89,258.89,266.57,270.09,267.23,262.89,267.12,267.12,275.4,279.47,278.28,277.39,275.57,272.53,271.41,276.11,276.93,271.98,274.29,274.42,274.5,274.23,270.8,281.42,279.22,276.78,279.02,289.87,296.49,296.49,296.43,292.84,292.15,290.91,293.88,295.55,292.25,292.25,294.79,301.28,302.16,302.66,298.58,289.43,278.98,284.29,286.05,271.18,278.99,282.99,280.04,276.79,276.43,276.17,284.09,274.49,274.49,264.94,268.73,276.43,275.68,274.49,266.84,262.61,276.37,269.81,273.21,274.7,274.78,289.59,287.46,292.75,290.58,297.65,298.98,306.09,300.73,302.53,305.22,306.44,304.15,307.11,311.33,308.15,308.15,304.89,306.07,306.07,306.07,306.07,323.14,322.53,321.01,322.68,325.4,322.22,315.82,312.77,311.4,307.56,317.23,325.74,335.1,334.26,334.28,332.71,341.12,344.23,343.2,351.78,346.99,342.45,329.27,336.43,330.06,330.26,339.53,356.49,356.94,359.5,365.42,366.43,372.11,358.91,355.76,372.17,356.71,357.26,360.32,362.44,353.48,358.68,358.65,351.03,343.64,348.4,352.58,345.82,348.39,353.58,343.72,329.87,329.87,340.62,340.02,341.6,332.29,333.93,320.73,315.95,318.17,331,327.88,328.92,340.97,337.8,337.41,344.42,344.42,347.27,351.3,353.38,355.99,346.94,335.96,340.54,339.51,337,338.69,340.78,340.11,341.51,341.03,340.54,330.82,330.25,334.39,341.48,335.67,335.02,335.68,329.2,326.53,326.49,328.75,329.84,334.38,334.38,334.38,334.38,336.93,341.3,338.8,336.76,343.3,354.63,351.3,359.73,363.52,360.18,355.07,355.02,355.02,348.57,348.4,331.33,335.95,333.86,329.53,332.34,323.53,322.42,319.83,325.38,328.91,332.53,325.49,324.42,324.42,319.83,314.11,295.38,302.27,310.93,314.99,312.78,314.45,306.83,302.71,303.55,305.71,290.24,290.24,301.6,293.2,295.71,301.94,308.93,310.4,311.82,316.85,308.29,306.63,308.63,305.25,307.61,296.05,301.8,299.3,298.46,307.37,311.05,311.05],"S&P500":[null,100,100.13,100.13,100.35,99.51,99.48,99.02,99.02,99.86,100.43,100.36,100.71,100.35,100.35,100.64,100.42,100.61,100.61,100.31,100.48,100.12,100.46,100.19,100.85,101.65,101.58,101.49,100.88,100.79,100.82,100.88,101.61,101.4,101.42,101.49,102.07,102.44,102.98,103.39,103.9,103.82,103.99,103.99,104.62,104.51,104.55,104.71,104.81,104.54,105.97,105.35,105.4,105.06,104.75,104.51,104.6,104.94,104.98,104.62,105.5,105.33,105.19,104.98,103.67,103.87,103.76,103.67,103.57,104.32,104.43,104.74,104.5,104.33,104.39,104.07,104.27,104.18,104.25,104.11,103.71,103.01,103.01,103.89,103.59,103.41,104.2,103.88,105.01,105.65,105.59,105.65,105.45,105.63,105.76,105.62,105.69,106.12,106.12,106.01,106.13,105.9,105.75,106.25,106.18,104.25,104.63,105.34,105.89,106.08,106.34,106.82,106.85,106.85,106.72,106.67,107.48,107.88,107.75,107.45,107.62,107.64,107.55,107.45,107.93,107.83,107.59,107.62,108.51,107.79,107.72,107.68,107.84,107.88,107.01,107.95,107.02,107.18,107.43,107.43,107.59,106.58,107.26,107.36,107.28,108.06,108.27,108.77,108.77,108.83,109.42,109.4,109.36,109.24,109.56,109.59,109.49,109.34,109.26,109.53,109.58,109.34,109.55,109.73,109.46,109.42,107.84,107.98,109.06,109.01,109.16,107.48,107.28,107.4,108.47,108.1,107.87,108.05,108.11,108.2,108.7,109.32,109.54,109.54,108.71,109.05,109.03,108.87,110.05,110.42,110.5,110.38,110.58,110.74,110.87,110.94,110.6,110.67,110.42,110.43,110.88,111.02,111.43,111.86,112.1,112.24,112.88,112.75,112.55,112.81,113.02,112.83,112.92,113.12,113.2,113.28,113.32,113.9,113.45,113.63,113.1,113.24,114.16,113.79,113.9,114.08,114.1,114.46,114.6,114.58,114.75,114.32,114.21,114.32,114.06,113.43,114.36,114.06,114.21,114.95,114.87,114.87,115.1,115.06,116.19,116.15,117.1,116.86,116.74,116.3,116.29,116.63,117.27,117.65,117.83,117.78,117.3,118.35,118.98,118.6,118.5,118.74,118.68,118.68,118.56,118.65,118.87,118.25,119.23,120,120.48,121.33,121.53,121.69,121.55,122.41,123.23,123.23,122.8,123.95,123.75,124.3,125.3,125.57,125.5,125.58,127.06,126.21,124.83,124.89,124.81,122.17,117.16,119.2,118.61,114.16,115.86,117.47,117.78,119.36,120.8,120.84,120.84,120.14,119.48,119.59,121.51,122.94,121.38,120.03,118.43,119.03,120.34,120.66,120.6,121.14,123.25,123.09,122.31,121.61,121.51,121.72,119.99,120.17,119.95,116.93,114.48,117.59,115.55,115.22,116.8,116.8,114.19,115.63,116.97,117.77,115.19,115.58,117.51,116.86,117.83,117.49,118.44,119.7,119.8,119.11,118.1,118.1,116.52,116.74,117.96,118.09,117.12,117.42,116.57,116.31,117.8,118.21,118.18,119.32,120.44,120.64,120.75,119.92,120.41,120.31,119.99,120.88,120.5,120.89,120.65,120.36,120.36,118.97,120.48,119.65,120.95,121.49,121.58,122.62,122.53,122.91,123.05,123.26,122.76,123.07,122.94,122.68,122.19,122.4,121.62,121.85,120.17,120.44,119.4,120.14,120.23,120.6,120,120,121.04,122.06,123.14,123.57,122.69,123.77,123.9,123.77,124.26,124.53,124.04,123.92,124.15,124.74,125.88,125.5,124.67,123.96,124.56,124.43,125.05,125.63,126.07,126.43,126.39,126.21,125.31,124.81,125.61,124.65,125.64,126.06,126.36,126.63,126.58,126.36,127.14,128.12,128.15,128.89,128.31,128.33,128.33,128.12,127.76,127.29,127.01,127.25,127.73,127.77,128.45,128.48,127.77,128.45,128.62,129.62,129.58,129.12,128.95,128.53,128.88,128.88,129.35,129.3,129.39,128.34,127.63,127.58,127.39,123.21,120.67,122.39,121.66,124.28,124.25,122.46,122.42,121.89,121.22,117.48,119.66,117.59,116.82,118.65,119.94,121.2,120.44,121.11,121.87,124.46,124.14,123,120.58,120.4,119.49,120.75,121.02,119.01,116.85,117.2,117.2,116.44,118.24,118.63,121.36,121.09,122.08,123.42,119.42,119.42,119.24,116.46,116.66,116.62,117.25,117.23,114.99,112.6,112.61,110.88,109.13,106.88,103.99,103.99,109.14,110.08,109.94,110.88,111.02,108.27,111.99,112.77,113.86,114.33,114.85,114.83,114.23,115.45,115.71,116.59,118.12,118.12,116.45,116.71,116.87,117.86,116.93,116.76,118.58,119.6,119.71,120.52,121.09,120.82,119.69,119.77,119.85,121.4,121.76,121.44,122.76,122.76,122.95,123.16,122.73,123.52,123.67,123.57,123.5,123.16,124,123.52,123.38,122.58,121.58,121.32,123.1,123.47,124.32,124.22,124.84,125.3,125.28,124.91,126.27,123.87,123.77,124.66,124.08,124.52,125.36,126.81,126.82,127.09,127.35,127.94,128.08,127.3,127.74,127.75,128.59,128.51,128.58,128.28,128.49,128.49,128.62,129.75,129.47,129.42,130.03,130.17,130.29,129.31,129.04,130.28,129.7,127.56,127.35,126.97,127.44,124.37,125.36,126.1,127.22,126.47,125.62,126.69,126.33,124.82,124.99,124.99,123.95,123.09,123.35,121.72,121.38,123.99,125,125.76,127.08,127.68,127.63,127.37,127.89,127.69,127.81,129.05,129.43,130.66,130.5,130.27,129.03,128.87,129.37,130.11,131.11,131.49,132.5,132.5,132.26,131.62,131.79,132.38,132.68,133.3,133.32,132.87,132,132.47,131.65,132.02,132.93,133.55,132.85,133.83,133.61,133.27,131.82,130.63,129.68,125.82,127.46,127.56,129.95,129.09,127.5,129.43,125.64,125.95,127.76,129.31,128.29,129.34,129.28,125.92,127.31,126.9,127.73,129.35,129.43,129.43,128.54,129.94,131.63,131.75,131.73,131.78,132.73,133.11,133.01,132.6,132.94,132.98,132.99,132.34,132.32,131.21,132.02,131.7,131,131.66,130.04,127.72,128.73,130.56,129.98,127.96,129.12,129.95,131.37,131.19,132.5,132.23,132.6,132.08,132.98,132.51,132.89,133.14,133.68,134.43,134.32,134.76,134.35,135.65,136.15,135.99,136.08,136.45,136.8,136.54,136.75,136.85,136.96,138.01,138.08,138,137.48,137.27,137.57,138.6,138.9,139.48,139.48,138.92,137.72,136.81,137.67,137.88,139.14,138.7,138.55,138.95,140.14,140.15,141.15,141.2,141.14,141.77,142.47,142.59,142.57,142.57,143.3,143.3,142.47,142.89,144.09,143.07,143.58,143.18,143.88,144.84,144.42,145.43,145.21,145.48,146.7,147.27,147.27,146.88,146.92,147.09,145.76,143.46,144.9,144.78,145.23,142.66,143.7,145.85,147.49,147.98,147.18,148.26,148.51,149.47,149.23,149.5,149.5,149.06,149.77,149.19,147.63,142.68,138.36,137.83,131.75,130.66,136.68,132.84,138.44,133.75,131.46,121.48,127.48,121.25,109.72,119.91,105.54,111.86,106.07,106.56,101.94,98.96,108.24,109.49,116.33,112.41,116.17,114.31,109.27,111.76,110.07,117.81,117.62,121.63,123.39,123.39,122.14,125.88,123.11,123.82,127.14,124.87,121.04,123.81,123.74,125.47,127.31,126.64,130.01,128.81,125.2,125.73,126.87,125.98,127.43,129.58,129.6,126.94,124.73,126.16,126.66,130.65,129.28,131.43,130.41,130.72,130.72,132.32,134.28,134,134.65,135.15,136.26,138.12,137.66,141.26,142.97,141.85,141.1,132.78,134.51,135.63,138.2,137.71,137.79,137.01,137.9,138.49,134.91,136.39,133.09,135.04,137.12,137.81,138.44,138.44,140.64,139.11,140.2,139.41,140.87,139.55,141.42,142.71,142.22,142.63,143.83,144.07,144.9,143.11,142.22,143.28,142.35,144.12,143.58,144.68,145.72,146.24,147.18,148.13,148.22,148.63,147.45,149.51,149.2,149.18,149.58,149.93,149.27,149.74,150.25,151.76,152.31,153.86,154.12,155.16,154.82,155.98,158.38,152.81,151.57,151.57,147.36,150.33,147.69,147.77,149.65,150.43,149.74,148.48,146.82,145.12,146.64,143.17,143.59,145.89,148.24,147.52,148.74,149.53,148.1,150.76,148.65,151.24,152.45,153.79,156.32,155.33,154.3,154.06,154.09,151.57,152.29,151.95,152.74,153.27,150.42,149.97,144.67,146.4,144.63,146.41,149.01,152.3,155.26,155.22,157.04,156.82,158.02,156.44,158.57,160.41,159.65,157.8,158.42,157.35,158.23,160.79,160.54,160.54,160.92,160.18,161.99,162.28,162.18,163.61,163.29,163.75,162.45,162.24,162.03,161.32,163.41,163.7,164.64,164.06,163.42,163.08,163.21,163.78,163.78,165.21,164.84,165.06,166.13,163.68,164.84,165.78,168.24,169.16,168.05,168.12,168.51,167.87,166.67,166.67,168.02,170.36,170.42,169.9,170.52,170.26,165.89,167.51,164.28,166.91,169.23,169.4,171.24,171.91,173.18,172.99,172.93,173.22,174.03,174.03,173.93,173.88,173.11,172.79,171.45,171.67,173.62,169.37,168.56,172.57,171.18,168.94,166.68,169.93,169.01,171.41,172.44,174.23,174.41,175.54,175.27,175.77,173.18,173.07,174.29,172.96,172.01,172.91,175.79,175.64,175.08,175.72,177.79,177.79,180.36,180.19,180.45,181.21,182.61,182.58,183.18,182.43,184.45,185.12,184.14,182.88,184.59,182.89,184.88,185.21,185.17,185.02,186.27,184.93,185.44,184.2,184.33,185.83,187.2,185.25,183.64,179.7,181.89,184.61,184.14,182.57,182.03,183.95,183.81,185.63,185.24,185.58,185.8,185.94,185.94,185.85,186.12,185.45,187.08,186.93,186.97,186.63,187.49,187.86,188.2,187.82,186.81,186.73,184.28,186.86,187.82,187.61,188.7,189.33,189.77,189.82,190.07,191.07,192.5,192.5,192.11,192.76,191.11,193.26,193.93,193.25,193.47,192.84,191.39,188.35,191.2,192.78,193.17,195.13,195.59,194.67,194.64,195.45,194.4,194.04,195.63,194.73,195.89,196.22,196.04,196.23,196.48,197.3,197.62,198.13,196.73,194.62,194.86,196.45,198.13,198.42,198.86,197.7,199.44,200.3,200.03,200.1,200.66,200.6,200.6,199.92,199.65,198.73,197.2,197.65,196.51,198.18,197.87,196.07,192.74,192.58,194.41,196.77,197.06,196.51,192.51,192.81,190.52,192.71,190.21,192.21,193,194.6,194.22,192.89,192.42,193.01,196.3,197.76,198.43,199.9,200.63,201.23,201.02,201.97,202.34,201.32,203.3,203.69,204.06,204.81,206.13,206.99,207.77,207.95,207.22,205.52,205.63,207.12,207.12,207.92,207.38,208.08,207.79,207.12,207.46,207.94,207.94,203.22,205.9,201.99,199.61,202.44,200.73,203.08,207.29,207.93,206.44,208.41,206.5,204.96,208.31,206.49,204.37,202.04,205.63,207.72,209.02,209.02,211.91,211.7,211.99,211.36,210.8,212.15,212.01,207.9,207.7,206.86,206.56,208.45,209.04,206.06,206.23,206.23,202.44,200.48,198.27,194.52,195.06,192.68,192.39,191.36,196.02,199.72,201.09,202.98,198.03,199.05,198.32,199.98,202.89,199.21,195.43,194.68,197.75,197.93,193.73,192.35,192.35,190.4,186.89,189.68,193.93,193.45,190.46,194.01,192.99,191.46,185.81,184.47,189.21,188.39,185.95,184.57,188.52,192.74,195.12,197.4,197.31,199.54,197.1,199.92,200.94,202.37,204.85,203.56,200.38,201.06,202.69,200.14,198.2,199.04,198.51,195.16,194.49,196.67,194.28,194.28,194.24,197.36,197.24,194.33,188.94,190.01,184.66,185.05,189.63,182.75,183.79,184.68,190.19,183.41,182.37,176.53,176.96,174.05,173.82,177.97,177.27,180.85,173.54,172.53,172.55,175.75,174.33,175.98,179.47,183.91,183.91,182.76,181.39,184.74,181.72,182.29,184.02,182.04,177.7,172.53,165.84,165.22,167.63,162.18,162.53,162.53,166.51,166.3,167.88,173.01,172.5,169.02,168.9,167.42,169.19,169.19,169.46,170.06,172.61,172.47,170.48,168.9,168.15,167.64,170.86,169.43,174.12,175.14,176.87,175.22,175.45,173.42,177.96,180.12,182.68,182.16,180.95,183.78,183.64,183.34,183.11,182.33,186.21,186.08,189.31,190.06,190.41,189.04,189.47,187.02,183.02,182.61,183.14,185.72,179.47,178.27,176.3,174.93,175.45,173.57,173.57,172.86,176.03,177.19,179.9,181.8,173.94,174.53,172.55,171.31,172.49,170.54,167.62,166.21,163.35,161.66,161.32,164.49,161.01,158.59,162.69,167.67,167.33,165.62,160.98,159.77,158.73,158.21,162.32,158.48,162.67,164.53,163.43,162.13,165.98,167.95,170.68,169.42,168.39,172.54,171.25,170.55,166.29,164.53,166.77,168.37,169.31,165.8,174.99,176.6,175.03,176.55,175.09,174.55,175.38,174.7,177.07,178.12,178.12,178.07,175.32,175.04,180.46,180.3,180.09,176.86,174.32,173.99,175.3,174.01,176.5,177.79,176.71,172.31,170.39,168.85,169.03,171.54,169.06,170.05,170.05,169.36,167.33,170.25,169.82,169.82,169.14,170.41,168.43,172.28,172.14,173.34,175.57,176.17,176.88,176.88,176.52,173.77,172.44,175.7,177.79,177.67,177.63,179.59,180.04,177.7,180.3,182.19,184.87,182.95,181.83,184.17,182.13,180.52,180.92,182.99,182.94,183.44,180.91,180.41,180.41,176.8,176.52,177.46,175.59,176.13,175.6,174.77,176.09,178.93,179.06,176.31,176.56,173.3,170.79,170.54,173.35,172.14,175.16,173.23,174.77,177.04,174.13,174.65,175.63,175.92,175.65,178.15,179.16,181.75,182.42,181.37,180.91,181.56,181.56,181.74,181.73,180.98,183.38,183,183.61,183.77,183.75,182.66,182.82,182.98,180.08,179.39,182.9,184.41,184.34,182.2,180.93,179.62,182.94,183.02,182.19,183,182.69,182.4,182.94,181.78,183.94,185.68,185.41,185.44,183.35,182.01,183.61,186,186,186.01,184.87,186.69,189.4,189.03,189.47,188.75,189.92,190.13,191.91,193.24,193.4,195.75,195.03,195.03,194.11,193.09,193.81,192.32,191.46,193.65,193.58,194.45,196.84,197.07,197.07,196.68,195.12,194.56,195.03,196.34,197.8,199.47,199.27,200.04,201.46,201.94,200.57,200.64,201.45,202.01,201.98,200.69,202.67,202.97,202.42,199.62,199.11,198.06,199.85,199,197.6,197.65,197.44,198.58,196.28,194.8,193.3,193.27,194.6,194.06,196.2,193.56,194.86,196.08,198.93,199.69,199.37,199.73,199.73,198.89,197.5,196.87,197.15,198.48,197.35,197.59,199.26,196.83,196.98,196.55,194.7,191.51,191.07,191.84,189.01,189.06,190.17,189.66,189.67,187.06,188.58,188.34,190.56,191.76,192.76,193.59,192.38,191.41,193.44,193.42,190.83,189.21,186.83,186.52,187.87,185.18,182.99,182.11,184.29,185.49,187.44,190.97,192.77,193.1,193.65,193.85,192.28,195.28,195.12,198.84,199.16,199.39,199.65,201.13,200.72,201.53,201.53,201.66,201.26,201.46,201.27,202.03,203.22,202.12,202,201.21,202.82,203.65,204.45,205.39,208.19,208.74,208.73,209.67,210.9,207.8,209.94,210.29,210.29,211.18,211.48,211.56,210.96,209.77,208.09,207.38,207.75,210.69,210.38,211.57,211.43,211.58,211.58,210.79,209.61,211.46,214.06,214.53,215.16,215.33,216.46,216.32,217.96,217.83,214.32,217,219.31,218.62,219.12,220.93,221.05,222.32,222.11,219.07,221.17,222.46,221.39,221.39,220.06,220.34,224.99,225.07,224.22,224.6,224.23,225.4,227.21,226.94,224.62,225.78,228.1,226.62,226.36,228.9,228.46,227.8,226.32,227.75,229.04,231.08,231.83,231.5,230.8,230.15,232.14,232.39,232.39,231.93,230.25,230.5,227.66,230.18,230.1,230.43,228.25,229.95,226.6,223.88,223.42,222.13,221.64,219.7,221.61,224.27,224.31,223.29,225.57,226.28,222.72,221.96,223.98,226.8,229.14,229.45,229.45,230.61,230.99,230.94,232.06,234.77,234.29,234.56,234.77,235.36,234.72,232.99,234.62,234.62,234.68,232.95,231.56,233.42,233.68,234.03,236.8,236.76,236.49,237.1,237.75,239.77,240.33,240.23,242.08,242.69,242.69,242.07,241.69,240.95,241.9,242.28,242.5,241.51,242.16,243.66,244.9,244.9,246.23,246.48,246.66,249.18,247,248.36,249.06,250.65,247.16,245.23,243.48,246.11,245.72,240.04,238.8,241.45,241.65,240.45,244.25,240.9,236.47,229.39,231.76,229.97,235.27,236.37,236.38,240.36,241.28,245.17,245.66,248.05,247.56,248.6,246.38,249.21,248.43,248.82,247.34,247.33,249.82,249.82,244.54,244.15,243.41,239.21,241.98,243.06,245.65,247.49,248.83,249.15,249.21,248.49,252.71,252.22,252.93,253.56,253.09,254.11,253.79,254.87,252.49,252.53,252.1,254.36,251.93,254.37,256.18,255.65,257.19,259.18,257.2,258.41,258.36,259.39,258.92,258.79,256.41,256.96,256.89,257.57,257.98,257.13,252.35,253.38,252.67,255.77,262.24,264.18,265.18,265.43,264.67,264.73,263.13,259.65,260.67,261.7,261.71,263.11,264.02,264.82,266.33,265.32,265.32,266.81,267.46,267.58,269.2,268.7,269.37,267.71,266.92,269.1,267.64,267.63,268.65,267.61,259.72,259.5,262.32,264.23,267.14,267.14,267.04,264.08,261.26,260.14,259.56,262.83,264.29,261.35,261.76,261.76,257.72,258.13,258.43,263.16,262.6,265.23,265.23,267.55,269.19,270.62,269.85,265.92,268.37,267.11,268.52,267.17,265.13,267.05,268.09,269.07,266.52,268.31,268.4,267.67,270.46,270.44,270.44,271.11,271.75,270.57,265.95,264.63,263.39,263.43,259.25,263.36,258.73,255.56,258.41,253.81,255.21,248.33,246.45,247.65,244.21,249.4,251,248.33,251.01,250.46,250.67,255.09,255.5,252.64,251.81,246.84,248.21,249.15,250.82,238.68,224.42,223.9,220.38,241.35,233,237.22,239.1,238.69,233.34,233.65,233.65,228.14,233.87,237.77,242.59,244.37,244.53,245.95,246.31,247.87,251.52,249.91,247.99,249.07,250.51,250.33,258.48,260.36,260.62,261.7,263.53,263.76,262.74,258.5,258.39,256.65,256.65,261.9,260.44,261.49,261.47,262.54,264.06,264.08,262.69,265.39,265.63,267.09,266.36,267.38,264.36,266.84,264.61,264.53,264.53,263.95,266.49,269.45,269.45,271.61,273.03,274.44,274.13,275.43,277.73,277.73,275.55,275.35,277.02,277.78,276.86,277.25,276.16,277.04,278.53,278.5,278.89,279.07,281.25,281.44,282.56,282.61,281.78,281.42,280.38,275.9,279.97,278.61,280.64,280.41,282.6,281.89,285.09,286.01,286.1,285.27,285.24,283.57,282.88,281.75,286.02,284.8,285.98,286.67,287.57,285.73,285.73,283.75,285.2,287.58,286.67,287.27,288.05,288.91,291.36,291.22,292.59,292.21,291.93,293.32,294.76,296.06,294.43,293.59,292.12,293.84,294.62,295.82,296.83,297.01,297.03,298.12,296.98,298.71,297.89,289.81,294.33,293.87,295.05,293.2,294.74,297.89,297.9,296.31,298.03,300.39,304.08,304.78,304.76,301.75,302.54,303.06,299.5,300.59,297.23,297.61,302.19,302.82,303.01,297.99,297.84,295.11,292.68,293.78,289.2,292.04,296.56,299.25,301.31,301.31,302.93,301.32,302.06,302.96,303.28,303.87,302.81,302.55,304.59,305.22,301.97,301.49,300.77,297.28,299.64,302.28,304.23,305.61,306.6,306.6,306.5,305.43,305.01,302.77,303.34,305.27,307.16,306.11,306.13,308.11,308.6,308,306.36,307.15,306.95,306.95,300.62,304.1,305.77,305.87,307.4,308.66,308.63,308.23,306.91,308.56,305.97,304.42,300.69,306.61,308.05,307.03,307.01,302.21,302.36,302.36,302.67,304.35,303.49,305.6,302.43,304.74,307.22,305.57,304.25,304.37,301.49,303.83,302.12,298.1,300.58,299.94,299.69,295.12,293.34,296.31,297.05,293,292.2,287.78,291.07,289.98,291.55,286.48,281.69,280.58,288.75,290.82,291.15,291.15,292.43,292.66,300,301.85,301.5,304.57,308.16,310.62,311.43,315.18,314.43,312.43,315.7,314.4,316.9,317.29,315.74,315.62,318.85,319.78,318.48,321.07,325.75,324.51,327.25,327.86,327.34,329.25,331.77,327.67,327.43,325.24,328.75,329.32,330.54,330.54,332.56,332.62,334.53,335.26,336.14,336.57,334.09,335.45,326.58,327.55,326.7,321.41,327.04,328.69,334.12,332.22,328.18,331.74,331.74,330.51,325.77,325.45,325.41,325.26,329.08,331.69,330.98,330.98,330.98,333.37,331.89,330.95,333.65,335.05,332.4,333.65,334.92,333.21,329.85,329.21,332.12,331.67,327.66,327.82,327.88,328.57,323.59,328.96,331.26,336.16,342.18,341.6,341,343.11,342.91,341.81,342.71,344.94,344.36,342.56,340.2,340.92,337.96,339.43,338.48,339.56,339.49,341.93,341.08,339.95,337.53,339.09,342.67,341.39,341.39,339.39,337.75,335.77,338.66,337.02,335.51,334.01,337.81,338.37,343.42,343.42,340.83,340.75,342.48,339.84,339.27,338.42,339.08,341.57,343.83,345.82,345.06,343.45,345.5,345.31,345.23,341.4,342.51,338.77,340.15,341.12,343.09,338.95,337.19,339.54,341.56,342.51,341.47,335.26,333.55,334.77,340.06,325.25,326.27,333.93,332.64,337,335.8,334.45,328.03,324.66,323.92,317.38,305.64,320.09,318.5,317.69,317.69,322.76,324.85,327.48,327.35,327.56,322.74,319.45,320.97,321.02,311.66,312.53,308.92,304.89,308.46,318.3,322.93,325.05],"SK하이닉스":[100,101.11,102.89,101.44,101.44,100.78,99.33,99.33,101.78,105,103.33,104.33,106.67,110.11,110.56,114.67,112.44,111.78,109.56,109.56,108.56,110.22,109.22,112.89,114.67,114.89,118.44,118.44,118.44,119.33,120,117.33,119.33,119.33,118.44,121.33,117.11,111.11,112.67,107.67,106.44,110.22,112,110.89,113.11,112.44,111.56,105.56,102.22,103.78,103.78,106,104.67,109.67,108.44,106.67,106.67,109.33,113.33,111.78,108.44,109.22,103.89,105.78,105.67,108.11,107.67,110,112.67,112.89,114,113.11,112.22,115.11,113.33,111.78,109.78,110.67,108.89,108.56,108.89,110.56,110.67,109.33,111.56,110.78,114.22,115.56,116.44,116.44,119.33,119.11,120,120,123.11,123.11,124.22,124.22,126.44,126.44,123.56,125.33,122.89,123.56,122.89,121.56,123.78,120.44,124.44,122.44,124,124,126.89,128.67,127.56,126.67,125.33,126.89,124.67,124.67,125.56,126,129.56,127.78,130.67,131.78,134.67,134.44,139.56,142.22,144,144.44,144.44,150,153.78,149.33,152.22,149.78,147.33,146.22,151.11,151.33,148,149.56,153.33,153.11,156.89,158,158.22,157.33,157.78,158.44,158.22,162.22,156.44,148.44,152,143.56,146.67,145.56,151.11,145.56,142.22,142.44,147.33,142.67,143.11,136.44,144.67,144.67,146.89,147.56,148.89,149.33,151.56,151.11,151.33,152,150.89,150.22,152.22,152.44,152.67,151.33,155.33,159.33,158.67,161.33,164,166,168.22,170.67,171.56,177.11,176,179.33,184.67,184.67,191.78,191.78,183.11,184.89,184.22,184.22,184.22,184.22,184.22,184.22,184.22,197.11,198,196.67,191.33,187.11,185.56,179.78,175.56,180.44,188.22,181.78,181.56,174.89,174.22,177.33,182.67,189.56,185.33,187.56,185.56,183.11,184.89,183.11,182.22,182.89,185.33,182.22,183.33,184.44,182.44,188.89,192.89,188.22,189.11,184.67,183.56,183.11,170.67,172,175.78,173.11,172.22,168.89,174.89,174.89,172.89,170.67,168.89,168.22,171.56,178.22,178.22,171.11,170.44,170.44,164.44,166.89,170,170,170.22,172.67,171.33,176.22,173.78,170.89,162,161.33,165.33,161.56,165.33,164.67,167.11,162.89,158,158.44,160.89,168.44,167.78,167.33,162.44,163.33,165.33,160.44,156,156,158,164.22,163.11,165.56,172.67,172.44,172.44,172.44,170,167.78,170.89,168.67,171.78,172.22,174.89,170.67,170.67,172,174,183.11,183.78,185.56,185.11,188.67,200,201.56,199.11,199.56,199.78,199.11,196.44,196.89,184.67,186.67,180.89,178.44,178.44,180.67,180.67,181.78,178.67,184.22,178.44,179.11,178.67,180.44,186.67,187.11,186.67,184,188,195.33,187.56,187.56,182.44,183.11,192.22,193.56,187.78,187.78,184.67,184.22,184.44,184.44,185.56,185.33,190.67,191.33,189.78,188,193.33,192.67,195.33,198,198,211.78,210.22,211.56,210,210.67,211.11,207.56,203.11,199.56,202.22,202.22,202,196.44,198.22,196.44,196.44,191.78,193.33,186.67,186.89,195.11,196.67,198.89,188.44,187.33,189.33,185.56,190.44,186,191.33,188.89,191.56,189.56,194.67,194,192.89,190.22,197.33,198.44,196.89,198.44,200.67,195.33,181.56,185.78,178.89,184.67,191.33,190.89,191.78,190.22,184.89,185.11,176.44,179.33,177.33,173.33,166.89,167.56,168.67,168.67,166,165.56,166,174.22,177.33,180.22,181.78,185.56,183.11,184,183.78,184.44,179.11,180.44,177.78,175.11,168.67,170,170.22,166.89,165.56,172.67,171.56,173.33,175.11,175.78,170.44,170.44,170.44,170.44,166.67,162.44,163.78,159.33,159.33,155.56,156.22,158.22,158.22,156.22,153.33,160.89,156.22,154.89,156.44,152.67,157.33,155.56,153.56,148.22,143.78,148.89,148.44,151.56,151.56,151.78,161.33,156.67,155.78,157.33,162,162,165.56,159.78,156.44,159.56,155.78,155.11,150,151.33,154,154,157.56,157.33,159.78,158.89,154.67,156.67,153.33,151.56,146.67,148.44,145.56,144.22,147.11,145.56,137.33,138.22,135.78,134,130.22,133.33,134.22,134.22,133.56,136.89,134.44,134.44,134.67,128.22,129.56,130.44,131.56,141.33,145.11,144.67,138,142.22,144,144.22,143.56,148.89,148,148.44,156.67,165.78,159.56,163.11,168.67,164.22,168.67,168.67,168.67,168.67,170.44,163.33,164.67,168.67,169.33,172,164,166,163.78,168.22,170.44,170.44,167.56,167.11,163.78,155.56,155.56,155.78,154.89,151.33,151.33,148.22,148,150.44,148.44,149.56,151.33,150.67,151.11,156.67,168.67,169.11,162,161.56,163.11,160.67,164.89,170.22,169.78,177.56,174.22,175.56,173.11,172.89,174.67,174.22,173.56,177.11,178.67,178.22,176,181.78,178.89,180,174.44,178.22,174.67,177.78,175.56,175.56,179.33,178.67,178.67,177.56,178.44,168.89,165.33,163.33,165.78,165.56,159.78,159.11,157.56,156.22,153.11,151.11,150.22,148.67,146.44,146.89,146.44,145.11,148,144.67,144.67,144.67,145.33,148.44,149.33,146,141.11,140.22,141.56,140.89,149.33,149.56,146.44,148.67,148.22,153.11,156,154.44,155.56,158.67,153.56,156,152,149.78,155.11,162,167.78,166,169.33,169.11,165.78,166,170.67,174.22,175.11,172.44,176,177.33,171.11,175.33,170.89,172.67,169.11,167.56,160,162.89,160.67,162.89,165.56,165.56,170.89,170.89,169.78,166.89,169.78,168.44,164,165.33,159.56,162.22,162.89,162.89,172,172.44,171.11,177.78,184.44,182,187.33,184.67,183.56,183.56,183.56,176.67,176.44,178.22,183.78,182.67,184,185.33,182,185.11,180.89,182.67,182.22,176.67,176.67,178.44,178.44,179.78,179.78,175.56,177.78,178.89,180.44,183.11,180,172,172.22,175.78,172.67,177.78,184.22,184.22,184.44,181.11,182.22,184.67,188.22,189.11,185.56,185.78,182.89,180.67,184.89,185.33,185.33,189.33,190,189.56,183.78,179.78,181.56,181.56,182.89,183.78,184,179.78,178.89,174.89,172.67,175.11,179.11,179.33,179.33,179.11,185.33,195.33,196.89,206.22,206.67,208,211.11,210.22,208.44,208.44,210.67,213.33,209.11,209.11,210.44,210,209.56,208.89,216.44,220,219.78,223.33,223.33,218.22,220.44,220,222,220.67,224.44,219.33,219.33,219.33,214,217.56,208.89,207.78,210.44,215.78,217.11,223.33,220.67,219.56,221.78,222.22,226.67,232.22,233.33,226.67,230,231.11,228.89,221.11,217.78,210.22,206.22,195.33,204.67,206.22,209.56,210.89,205.78,205.78,198,190,184,183.33,179.11,178.67,162.44,153.33,166.22,154.22,174.89,187.78,179.33,185.11,186,185.11,174.22,177.78,176.89,184.67,190.67,187.78,188.89,186.89,180.89,182.89,182.89,180.67,186.89,182.22,180.67,186.44,183.56,180.89,183.56,185.33,186,186,186,180,180,183.11,183.11,188.89,187.78,190.44,185.78,179.11,182,180.22,183.78,186.89,185.33,180.67,180.89,182,180.89,186.44,181.11,185.78,185.11,197.11,194.89,200.89,202.22,199.56,201.78,196.67,189.33,182.22,189.78,192.89,191.56,189.78,188.67,186.89,191.11,187.33,188,185.78,189.11,189.56,187.56,189.78,191.11,188.44,186,184.44,184,184.44,184.22,184.44,183.78,184.22,182.67,186.89,184.89,183.11,186,184,184.67,184.89,189.56,184,181.78,181.33,179.33,180.22,179.11,180.89,180.67,180,179.33,178.22,178.22,173.56,166.67,159.56,165.56,167.78,171.11,175.11,175.78,172.89,166.89,167.11,167.78,174.89,174.89,174.22,176.44,171.78,170.22,174.22,177.78,182,181.11,182.67,186,187.78,180.67,185.78,187.33,184.22,183.33,186.67,186.67,186.67,186.67,184.89,184.44,185.33,184.22,184.22,190,196,192.22,193.56,189.56,192.67,189.33,186.22,185.11,186.44,184.89,183.56,184.22,181.56,177.56,176.89,180.89,184.89,191.33,191.78,191.11,192.22,193.33,195.78,199.33,217.78,218,217.78,218.22,215.11,222.22,219.11,216,220.89,219.56,216.67,223.33,242.22,247.78,255.56,262.22,255.56,267.78,258.89,256.67,260,261.11,261.11,265.56,263.33,257.78,250,257.78,262.22,262.22,256.67,257.78,263.33,263.33,280,290,291.11,298.89,306.67,295.56,286.67,295.56,290,283.33,288.89,290,290,292.22,285.56,300,286.67,285.56,273.33,272.22,277.78,288.89,288.89,277.78,283.33,277.78,278.89,280,280,280,293.33,294.44,288.89,280,295.56,303.33,307.78,302.22,330,314.44,314.44,321.11,326.67,315.56,311.11,301.11,303.33,295.56,304.44,311.11,303.33,312.22,311.11,315.56,306.67,306.67,300,296.67,295.56,300,293.33,298.89,294.44,312.22,313.33,317.78,317.78,318.89,320,311.11,305.56,310,304.44,305.56,305.56,306.67,307.78,294.44,295.56,294.44,292.22,300,288.89,288.89,284.44,292.22,293.33,293.33,286.67,287.78,288.89,273.33,265.56,261.11,263.33,261.11,268.89,268.89,272.22,272.22,265.56,273.33,273.33,278.89,277.78,282.22,285.56,280,286.67,285.56,285.56,283.33,272.22,273.33,284.44,282.22,285.56,287.78,281.11,276.67,271.11,271.11,275.56,280,285.56,280,277.78,283.33,276.67,272.22,273.33,277.78,274.44,270,265.56,266.67,273.33,274.44,274.44,270,264.44,263.33,260,265.56,263.33,260,257.78,253.33,253.33,250,257.78,266.67,268.89,266.67,262.22,257.78,250,234.44,223.33,225.56,225.56,225.56,231.11,227.78,227.78,228.89,233.33,230,231.11,230,230,236.67,240,236.67,237.78,235.56,232.22,235.56,228.89,233.33,236.67,238.89,238.89,231.11,237.78,237.78,237.78,237.78,234.44,231.11,232.22,230,222.22,228.89,222.22,222.22,217.56,214.44,212.67,208.89,208.89,203.33,204.44,208.44,218.67,215.78,217.11,217.56,214,218.89,222.22,226.67,225.56,236.67,228.89,236.67,238.89,234.44,235.56,237.78,238.89,242.22,241.11,238.89,236.67,246.67,248.89,245.56,244.44,247.78,265.56,264.44,265.56,261.11,256.67,257.78,253.33,258.89,266.67,262.22,263.33,270,266.67,274.44,267.78,270,268.89,274.44,275.56,271.11,267.78,276.67,282.22,283.33,284.44,280,283.33,282.22,291.11,291.11,291.11,285.56,278.89,277.78,282.22,276.67,284.44,285.56,287.78,285.56,282.22,281.11,282.22,277.78,264.44,264.44,262.22,262.22,252.22,267.78,267.78,267.78,267.78,275.56,276.67,273.33,273.33,273.33,287.78,293.33,294.44,282.22,290,295.56,292.22,292.22,292.22,292.22,272.22,273.33,273.33,273.33,277.78,286.67,286.67,265.56,262.22,262.22,262.22,262.22,257.78,257.78,257.78,257.78,275.56,275.56,274.44,274.44,267.78,262.22,262.22,266.67,268.89,262.22,257.78,260,258.89,251.11,252.22,248.89,247.78,246.67,251.11,244.44,240,242.22,250,250,251.11,245.56,240,246.67,241.11,243.33,250,245.56,244.44,243.33,243.33,238.89,238.89,244.44,245.56,242.22,250,245.56,250,252.22,246.67,250,251.11,241.11,240,228.89,235.56,237.78,240,240,237.78,237.78,237.78,231.11,235.56,234.44,230,220,220.22,217.56,216.44,214.22,210,211.56,204.89,200.44,203.56,211.11,211.78,208.89,202.22,194.44,198,205.56,204.67,208.67,210.67,208.22,207.33,208.89,208.89,219.33,224.44,222.22,226.67,227.78,222.22,222.22,223.33,222.22,220.89,217.56,215.78,214.44,216.67,216.67,218.89,214,211.33,204,207.33,207.33,207.33,214.89,215.78,212.67,214.22,211.56,208,207.11,209.11,211.33,205.56,207.11,211.56,205.33,203.78,202.44,204,200.89,200.89,200.89,200.89,210.67,206.67,204.44,202.67,200,195.56,195.56,191.11,185.56,183.33,182.22,180.44,179.56,184.67,184.67,191.56,199.56,199.78,202.67,202.67,200.44,208.89,210.89,212.22,211.56,212.89,206.44,200.44,201.11,204,207.78,208.67,200,185.33,183.78,186.44,187.78,183.78,187.78,192.22,194.89,198.22,198,207.78,202,203.56,203.33,194.89,196.44,191.78,189.33,189.33,193.11,189.11,184.67,186,188.89,188.22,182,180,180,175.33,175.11,181.11,180.22,182.89,181.78,178.22,174.22,175.56,174,173.33,176,172.89,171.11,171.11,168.89,166.67,166.67,168.22,168,180,180.89,184.67,191.11,192.22,194,192.89,190.44,190.67,191.11,189.11,190,194.67,194.67,194.67,203.11,203.11,203.33,201.56,196.67,203.11,203.11,204.89,198,201.78,210.89,210.89,207.78,201.33,207.56,203.78,206.44,204.44,205.56,202.67,198,206,202.22,200,198.67,198.67,195.78,194,199.33,197.56,192.89,190.22,185.11,187.33,180.22,175.78,175.56,186.67,186,185.78,193.11,196.67,194,190,196.44,193.11,197.33,196.89,193.78,187.78,188,186.22,198,201.56,204,200.67,197.11,198.44,196.67,194.67,196,194.89,198,193.78,190,194.22,197.33,198.89,198.89,200.44,199.56,197.11,197.11,197.11,194,193.11,191.78,193.78,192,200.89,204.22,208,216.22,218.22,217.56,217.11,230,242.67,242.67,245.11,241.33,245.11,245.11,241.56,241.56,240,243.78,256.44,255.11,265.56,264,264.44,264.22,255.11,258,255.78,253.33,252.44,252.22,251.11,254,258.22,256,261.33,262,259.33,252.89,248.44,245.11,252,256.44,253.56,262.22,260.44,261.78,261.11,259.78,255.78,253.33,252,251.11,275.56,284.44,274.22,278,265.56,266.67,266.89,270.89,263.56,263.33,263.33,256.22,255.33,255.33,257.33,255.11,260.44,258.67,258.89,257.78,268.67,258.89,257.56,263.56,265.33,270.67,266.67,264.89,265.33,262.67,263.33,252.67,257.56,259.33,263.33,271.56,272,264.44,264.89,262.22,258.89,260.67,260,255.56,254.89,254.89,254.89,254.89,254.89,256.44,267.11,267.56,267.56,265.56,264.89,276,277.11,275.78,288.89,288.89,279.33,280.44,275.56,281.78,283.33,266.67,264.67,264.67,258.44,267.33,278.44,279.56,295.56,289.78,283.56,284.44,290,292.89,288.89,298,294,288.67,292,293.33,291.78,289.11,284.44,290.44,292,289.78,297.56,294.67,291.33,279.78,279.11,279.11,283.33,286.44,291.11,291.56,303.78,311.11,311.11,307.11,312.22,312.22,312.44,312.44,313.11,312,314.44,314.44,316.44,304,303.11,305.56,302.22,305.33,296.67,302.22,298,298,293.56,291.11,302.67,314,316.89,312.89,314.44,305.33,302.22,300,304.22,299.33,294.89,299.78,294,306.67,306.67,317.33,317.33,317.33,333.33,330.44,330.89,326.22,336.22,332.44,331.11,347.78,358.67,359.56,341.78,351.11,347.11,347.11,370,368.44,362,366.44,382,370.22,368.22,363.56,359.78,358.22,365.11,356,347.78,377.78,377.33,376.44,392.44,402.67,396,406.67,412.22,414,398.22,417.78,406.22,402.67,406.44,406.44,418.67,416.44,418.22,398,397.11,405.11,385.11,381.33,380,399.56,379.11,395.11,390.89,387.11,387.11,385.78,384.89,384.89,399.11,395.56,389.78,399.78,408.44,411.78,411.78,428.89,422,422.44,426.67,439.33,444.44,441.33,447.78,450,450,434.89,420.44,431.56,429.56,430.44,430.44,461.11,462.22,472.22,477.78,493.33,491.11,495.56,521.11,518.89,527.78,520,495.56,500,526.67,525.56,525.56,523.33,515.56,524.44,511.11,524.44,518.89,530,531.11,535.56,517.78,511.11,517.78,490,472.22,465.56,455.56,455.56,463.33,422.22,426.22,434.67,419.78,432.44,429.56,384.89,346.89,363.78,376.22,363.11,381.11,393.33,404.22,414.89,414.89,443.78,430.89,443.78,428,424.67,412.22,399.11,388.89,398.44,377.11,386,386.67,374,344,354.22,347.56,348.89,345.56,349.33,375.11,361.78,361.78,361.78,361.78,339.56,349.11,360,363.33,367.33,402,408.44,388,388,375.78,375.78,386.89,410.89,395.56,395.56,414.89,413.33,413.33,428.67,419.33,435.56,416.22,424.22,417.33,435.56,440.44,446.67,435.56,422.89,433.33,414,404.89,431.11,429.33,435.11,435.11,445.56,428,412.89,406.44,384.44,396,381.56,379.11,379.11,375.11,392.67,393.33,393.56,374,358,355.33,352.89,366.44,373.33,384.44,371.33,375.33,378.67,381.78,391.33,390,398.44,408.89,407.78,388.89,374.44,376.89,374.44,374.44,378,387.78,386.44,386.44,380.44,404.22,444,433.33,432.67,455.56,452.22,431.78,433.33,440.44,466.67,476.67,471.11,484.44,501.11,487.78,491.11,491.11,491.11,491.11,491.11,442.67,424.22,424.67,441.78,452.22,451.11,440.22,443.78,442,463.33,466.67,471.11,466.67,485.56,471.11,465.56,455.56,445.56,451.11,442.67,422.67,422.67,413.56,429.11,427.56,427.56,417.56,417.33,442,443.78,454.44,457.78,451.11,456.67,466.67,478.89,470,462.22,475.56,460,442.89,423.78,437.78,439.78,432.44,404.89,366.22,376.67,366.67,407.11,401.78,400.44,401.33,386.67,388.89,388.89,392.44,386.22,402.22,396.22,409.78,404.44,401.78,394.44,394.44,413.33,413.33,413.33,424,422.89,422.44,433.33,441.11,457.78,445.56,454.44,443.11,448.89,445.56,437.56,444.44,451.11,450,462.22,471.11,454.44,461.11,461.11,483.33,498.89,498.89,508.89,512.22,533.33,523.33,523.33,551.11,553.33,547.78,546.67,571.11,576.67,618.89,635.56,651.11,631.11,648.89,634.44,620,618.89,601.11,602.22,626.67,624.44,660,654.44,666.67,663.33,657.78,598.89,597.78,605.56,596.67,597.78,598.89,591.11,582.22,583.33,585.56,607.78,573.33,573.33,585.56,574.44,582.22,570,593.33,597.78,617.78,614.44,614.44,594.44,584.44,567.78,544.44,557.78,576.67,581.11,577.78,596.67,597.78,568.89,578.89,583.33,590,607.78,615.56,640,675.56,682.22,730,735.56,773.33,741.11,790,790,780,802.22,794.44,792.22,747.78,775.56,772.22,800,878.89,878.89,878.89,878.89,878.89,878.89,951.11,922.22,914.44,938.89,1005.56,1034.44,1078.89,1064.44,1070,1063.33,1133.33,1188.89,1157.78,1240,1262.22,1242.22,1377.78,1302.22,1286.67,1317.78,1288.89,1346.67,1375.56,1371.11,1360,1244.44,1346.67,1266.67,1248.89,1268.89,1157.78,1155.56,1153.33,1164.44,1208.89,1177.78,1195.56,1240,1226.67,1204.44,1208.89,1282.22,1257.78,1304.44,1255.56,1268.89,1231.11,1177.78,1224.44,1226.67,1215.56,1288.89,1297.78,1306.67,1306.67,1331.11,1422.22,1446.67,1446.67,1504.44,1546.67,1613.33,1648.89,1680,1653.33,1664.44,1640,1648.89,1664.44,1680,1697.78,1651.11,1644.44,1677.78,1704.44,1635.56,1777.78,1868.89,1913.33,2020,1844.44,2015.56,2000,1871.11,1864.44,1971.11,1946.67,1911.11,1973.33,1955.56,1955.56,1955.56,1955.56,1986.67,2108.89,2113.33,2233.33,2262.22,2442.22,2357.78,2357.78,2086.67,1886.67,2091.11,2053.33,1857.78,2084.44,2122.22,2066.67,2022.22,2164.44,2155.56,2346.67,2251.11,2237.78,2073.33,2191.11,2211.11,2073.33,2073.33,1940,1793.33,1993.33,1844.44,1946.67,1968.89,2035.56,2295.56,2217.78,2282.22,2311.11,2451.11,2524.44,2566.67,2506.67,2591.11,2720,2717.78,2722.22,2715.56,2871.11,2888.89,2873.33,2857.78,2857.78,3215.56,3215.56,3557.78,3675.56,3746.67,4177.78,4077.78,4391.11,4377.78,4042.22,4088.89,3877.78,3877.78,4311.11,4313.33,4313.33,4560,4984.44,5086.67,5184.44,5251.11,5244.44,5244.44,5106.67,4600,4246.67,4922.22,4551.11,4668.89,4777.78,5084.44,5293.33,5602.22,5966.67,6142.22,6486.67,5677.78,5824.44,6482.22,5940,5840,5888.89,5688.89,4860,5388.89,5206.67,4891.11,4613.33,4857.78,4844.44,4100,4251.11,4626.67,4093.33,4093.33,3920,4080,4066.67,4264.44,3908.89,4035.56,3444.44,3113.33,2937.78,3817.78,3482.22,3504.44,3706.67,3322.22,3160,3155.56,3166.67,3342.22,3540,3655.56,3655.56,3693.33,3333.33,3757.78,3844.44,3713.33,3728.89,3751.11,3844.44,3673.33,3720,3762.22,3584.44,3546.67,3660,3962.22,3984.44,4124.44,4117.78,4026.67,3771.11,3755.56,3908.89,3877.78,4126.67,4151.11,4088.89,4137.78,4137.78,4137.78,3928.89,3922.22,3946.67,4073.33,4091.11,4091.11,3940,3828.89,3735.56,3735.56,3566.67,3206.67,3153.33,2804.44,2826.67,2837.78,2717.78,2875.56,2717.78,2837.78,2833.33,2980,3304.44,3391.11,3151.11,3271.11,3106.67,3102.22,2808.89,2515.56,2524.44,2693.33,2837.78,2786.67,2702.22,2488.89,2440,2542.22,2628.89,2473.33,2411.11,2573.33,2288.89,2340,2466.67,2748.89,2800,2868.89,2971.11,2784.44,2742.22,2822.22,2731.11,2817.78,2588.89,2646.67,2566.67,2613.33,2720,2722.22,2771.11],"마이크론 테크놀로지":[null,100,100.3,100.3,100.47,98.23,96.03,94.52,94.52,97.24,96.42,95.34,95.04,96.33,96.94,98.28,96.21,95.64,95.64,93.75,96.25,93.62,94.7,94.39,98.53,101.6,101.42,103.36,104.27,103.97,106.73,106.9,106.08,104.96,106.08,104.4,105.43,103.71,103.06,99.7,99.27,99.09,100.69,100.69,102.5,102.41,101.25,100.22,102.46,101.08,105.86,106.51,110.26,110.87,110.56,109.44,108.45,108.58,110.82,110.31,112.63,112.29,111.25,113.02,110.05,112.38,114.14,122.6,124.02,123.72,122.9,124.92,124.62,123.5,123.29,121.86,123.42,122.98,119.19,117.21,115.09,115.31,115.31,116.99,117.03,117.55,120.57,117.81,114.58,116.39,115.52,119.15,119.32,121.99,119.75,120.74,119.84,121.6,121,124.23,126.43,125.18,124.75,124.32,125.14,116.43,118.5,119.97,121,121.99,125.01,126.91,128.33,128.33,132.38,132.69,132.64,134.58,134.58,136.14,140.15,139.93,131.95,134.54,136.01,133.94,131.78,128.76,134.54,132.95,138.03,137.52,136.83,140.15,136.52,139.03,135.71,128.76,125.66,125.66,131.57,129.8,130.23,131.52,135.27,135.62,134.24,137.08,136.78,137.56,137.21,137.99,138.03,136.57,128.93,128.55,130.4,126.26,121.26,122.21,123.46,120.01,120.4,123.29,124.36,123.24,118.54,120.78,126.09,127.99,132.34,127.73,131,127.47,131.31,131.31,130.31,130.62,134.02,135.75,136.31,137.86,140.58,140.58,138.29,139.07,141.4,139.93,144.2,147.87,149.16,149.12,149.42,152.78,155.02,155.11,154.85,155.54,150.37,147.39,159.94,163.69,169.6,172.53,174.08,170.59,169.77,171.07,176.63,181.03,179.43,174.99,174.21,178.91,174.17,179.6,178.14,178.96,179.22,179.39,177.06,175.08,176.15,179.6,191.07,191.38,191.2,188.49,186.5,189.52,190.13,187.58,193.1,196.64,197.5,195.6,199.14,199.05,205.43,213.02,211.9,211.9,214.23,207.2,206.68,188.62,182.79,181.07,172.06,177.71,179.3,186.29,186.33,185.47,180.51,181.33,182.15,182.84,188.49,189.65,197.28,191.55,190.25,190.25,182.19,183.18,180.29,177.32,188.31,193.96,202.16,197.5,196.42,185.3,186.76,184.65,184.61,184.61,185.08,190.86,189.69,184.35,184.91,189.52,185.77,185.47,188.31,186.68,179.69,188.53,183.23,176.02,169.9,189.22,181.16,172.49,174.26,181.93,183.83,187.37,187.58,190.64,190.64,193.62,192.07,190.82,200.65,206.9,209.49,210.48,205.35,211.77,224.36,231.74,232.73,238.12,235.4,256.02,256.27,257.78,253.73,261.23,259.34,263.69,263.35,254.08,233.76,239.59,225.96,222.04,224.84,224.84,215.87,222.29,230.23,214.92,208.97,206.81,217.68,217.68,226.78,225.23,222.73,225.36,232.9,221.73,218.28,211.38,203.15,205.26,216.21,204.92,198.28,201.77,197.89,201.03,205.17,209.06,209.44,219.97,227.08,223.46,228.55,232.9,243.64,235.88,230.23,239.24,254.55,258.6,265.16,264.55,264.55,270.03,269.81,248.34,253.3,254.85,256.19,256.23,257.14,264.73,264.73,261.1,258.95,255.2,251.1,252.05,255.5,254.2,256.32,246.23,229.24,235.4,225.36,229.15,226.13,234.93,221.99,221.99,227.86,229.54,234.2,240.36,233.64,239.11,242.99,242.13,245.62,247.74,242.43,237.26,234.11,229.28,230.23,231.82,232.69,228.59,227.64,225.49,230.27,227.73,227.12,228.72,230.23,225.36,221.52,221.39,218.28,204.79,203.1,203.15,207.29,215.35,216.65,214.32,218.63,224.54,225.7,223.5,227.51,226.48,226.48,223.93,213.63,192.54,193.45,193.62,188.01,179.99,188.1,191.03,187.93,195.47,194.31,198.62,192.93,194.74,192.5,191.25,194.01,195.04,194.7,197.33,194.7,190.43,187.93,185.73,182.28,179.43,180.98,183.14,182.58,186.33,182.62,178.09,174.43,171.45,166.8,152.78,158.6,152.65,149.46,155.28,162.66,173.01,173.87,172.14,171.63,176.5,174.39,168.65,161.45,163.22,163.99,172.1,170.07,158.82,155.76,156.88,156.88,156.96,157.7,159.55,166.93,163.48,166.28,172.62,159.03,159.03,162.44,152.26,150.06,151.83,155.37,151.01,147.48,146.1,147.09,135.45,134.89,130.75,125.14,125.14,133.2,137.69,136.14,136.83,141.22,133.68,141.01,146.61,145.49,152.82,154.85,155.28,149.5,146.57,144.8,146.1,154.2,154.2,146.05,147.65,157.78,168,164.21,161.23,164.9,164.81,170.76,170.2,169.77,179.04,169.81,166.36,166.36,174.21,179.73,182.1,181.07,181.07,180.94,182.02,179.09,183.57,184.35,185.25,178.18,176.28,179.3,177.06,172.45,163.56,163.13,166.67,168.31,169.25,167.44,165.63,170.5,170.81,174.08,173.05,189.69,179.47,174.86,173.87,169.17,169.64,178.22,182.19,183.01,189.31,184.95,186.8,184.99,179.91,181.85,182.32,181.16,180.34,184.39,186.07,187.15,187.15,187.15,184.43,185.55,184.35,181.54,181.59,181.37,180.68,183.53,186.85,181.67,173.61,171.41,169.34,167.92,161.19,166.06,165.63,160.89,155.5,149.29,153.69,149.76,145.84,146.61,146.61,142.04,143.55,143.68,140.62,140.97,148.73,143.77,144.33,146.57,150.67,150.24,142.13,143.94,140.84,139.84,147.87,146.36,147.26,143.38,143.12,140.92,159.72,164.17,166.41,172.96,170.76,170.72,170.72,169.99,174.26,178.31,184.99,187.49,191.94,191.46,185.68,187.02,192.63,196.29,203.49,202.46,206.94,205.99,204.79,201.9,204.66,193.57,188.01,190.08,180.85,183.79,180.03,183.83,179.04,181.67,190.47,181.29,182.15,187.8,194.09,190.73,190.47,193.1,185.25,187.28,183.01,186.07,192.63,195.21,195.21,194.01,201.85,211.43,211.17,211.86,212.98,217.68,217.51,217.77,216.26,219.23,217.68,214.83,211.99,213.89,209.18,213.32,209.57,186.33,184.78,182.41,181.03,187.41,192.11,190.43,183.87,184.91,186.63,194.48,193.45,200.34,194.74,196.21,187.45,195,192.58,192.58,203.1,207.12,209.96,207.46,206.47,205.05,208.62,213.84,209.92,205.61,208.71,203.49,199.48,202.24,199.66,201.81,205.74,206.21,200.86,196.51,196.42,197.8,204.92,201.47,207.68,207.68,204.87,200.04,195.04,199.66,201.03,206.68,200.3,204.66,212.42,219.79,220.78,228.29,228.55,228.72,235.14,237.43,238.9,238.98,238.98,237.65,232.99,229.45,231.91,238.85,235.14,231,251.27,248.04,247.13,244.37,247.74,248.04,242.22,248.73,248.64,248.64,254.29,255.15,255.28,249.07,238.94,243.51,238.46,237.3,228.93,231.91,239.33,244.8,253.04,245.28,247.22,246.87,255.58,255.84,252.26,252.26,249.03,258.69,254.42,245.75,237.21,224.67,225.83,218.11,226.65,235.4,223.37,238.42,231.65,221.95,198.23,206.38,188.53,167.36,185.38,148.64,161.19,149.59,156.49,155.71,164.94,186.59,183.27,193.14,187.49,191.98,181.37,172.01,177.19,177.75,199.96,200.69,208.24,198.92,198.92,199.09,205.35,200.22,196.33,197.07,187.15,178.57,189.35,188.75,190.43,195.26,195.39,214.88,206.51,194.31,191.72,195.82,198.71,200.91,208.06,207.85,197.02,187.71,197.2,191.5,198.02,194.57,201.12,195,193.79,193.79,197.5,213.24,200.39,206.6,199.83,201.9,210.95,220.87,231.65,231.57,229.19,226.26,209.23,209.96,212.33,220.01,219.75,217.68,219.19,220.57,214.92,208.24,212.12,209.1,211.94,222.16,214.32,214.88,214.88,219.58,211.69,214.36,215.52,218.63,213.28,214.36,217.81,216.04,213.32,220.83,222.16,222.73,226.99,215.7,222.47,216,217.29,218.8,215.87,217.29,221.22,220.14,210,210.22,211.94,205.95,209.06,198.97,196.64,195,191.46,189.95,185.38,183.96,188.7,194.48,193.88,192.41,197.02,196.25,197.33,206.25,199.78,200.43,200.43,194.18,194.7,193.49,198.75,211.43,211.51,216.52,219.84,218.8,211.94,214.32,214.96,213.32,211.9,214.4,218.67,202.5,206.64,200.73,205.26,204.05,208.75,215.18,215.14,218.54,223.59,222.64,223.98,222.55,226.95,230.83,229.88,234.5,227.9,224.84,224.06,215.61,217.68,217.08,214.36,220.27,224.06,235.36,237.86,241.31,238.94,243.04,242.56,249.81,266.75,267.31,261.92,266.62,264.77,276.76,275.77,273.52,273.52,276.97,276.37,289.26,298.02,301.42,316.26,313.11,315.61,307.93,307.37,304.14,308.5,315.44,314.75,311.6,308.15,308.19,303.75,301.64,304.36,304.36,304.7,302.76,310.13,324.19,319.32,333.16,332.51,341.14,333.85,339.24,342.65,344.59,350.58,348.08,348.08,368.69,360.07,366.58,354.81,350.5,342.86,323.8,338.03,337.52,346.83,351.96,341.14,350.37,349.72,362.27,359.29,355.11,372.92,379.52,379.52,378.35,371.07,381.8,392.24,372.06,380.47,398.97,379.99,394.7,408.62,392.8,384.26,363.65,383.48,366.75,385.08,368.31,385.12,378.48,383.14,394.26,408.62,387.32,390.3,393.62,368.26,357.91,362.61,379.43,373.39,373.18,380.38,398.49,398.49,404.27,403.15,405.17,410.91,410.95,412.2,397.37,390.99,389.26,390.94,381.24,377.23,385.9,365.29,370.98,378.78,385.77,370.98,379.73,371.15,366.62,363.99,367.18,365.67,370.76,348.64,347.91,331.18,332.86,343.68,346.66,340.15,344.67,349.85,348.08,357.48,350.28,354.64,361.92,362.83,362.83,362.87,363.69,353.73,361.19,362.4,347.26,339.2,341.87,342.13,347.09,354.38,347.09,347.74,331.82,332.34,334.89,340.75,347.48,353.73,359.55,357.61,366.45,345.45,346.4,346.4,349.63,337.3,332.51,339.54,343.08,338.29,338.46,331.69,323.46,321.6,325.1,332.86,325.7,327.47,329.02,320.05,325.79,332.38,334.54,334.8,348.68,353.51,351.4,353.6,345.88,327.34,323.54,302.93,305.82,305.86,305.22,304.53,303.06,302.85,309.36,310.39,319.28,313.8,319.1,315.48,317.81,317.9,319.06,318.28,318.28,317.55,311.64,314.23,316.95,320.61,316.9,318.33,321.82,320.4,312.07,311.08,318.97,319.28,319.32,324.19,315.22,308.93,306.08,306.12,304.53,304.01,301.6,304.18,302.37,298.49,287.71,286.24,292.37,291.85,290.04,291.38,294.39,295.99,291.12,296.51,297.28,294.26,300.04,297.97,304.87,305.13,307.24,311.51,314.45,321.52,325.96,316.56,321.47,333.33,331.09,331.22,325.4,332.13,358.04,361.62,368.31,371.76,371.76,359.72,371.45,362.23,367.18,357.4,351.96,355.54,370.12,370.94,366.24,368.87,363.73,359.16,369.38,356.58,357.91,353.73,391.03,389.56,407.16,407.16,407.2,400.78,414.7,404.87,401.68,412.89,415.44,407.07,412.46,407.29,404.87,406.21,410.13,412.33,419.84,419.84,400.47,388.1,366.84,353.3,357.7,348.08,353.47,339.46,341.83,354.76,351.23,364.42,353.47,350.02,348.73,362.74,379.99,392.5,387.06,387.49,413.97,414.23,404.18,391.55,391.55,390.56,376.5,383.05,388.53,383.18,371.97,402.33,384.56,353.21,326.43,332.73,342.56,326.52,314.01,299.27,315.27,343.55,347.22,342.43,337.86,341.18,326.22,337.26,336.78,344.37,353.82,341.35,335.88,328.5,334.93,321.73,318.15,316,311.08,310.61,310.31,312.12,302.41,302.41,306.81,313.63,315.65,305.82,299.31,302.37,289.26,286.63,302.63,294.05,304.44,307.29,317.46,307.42,303.36,292.93,297.15,288.75,291.98,310.13,303.88,321.17,306.38,299.27,297.11,300.09,287.28,292.67,304.44,316.17,316.17,318.41,317.16,325.01,301.6,303.79,305.13,295.82,284.69,270.03,253.73,253.13,254.94,237.21,240.41,240.41,244.93,242.95,242.43,252.01,253.47,249.5,241.57,238.38,231.35,231.35,244.63,247.39,253.77,255.02,249.29,255.2,253.82,255.93,265.33,260.67,269.08,272.96,274.43,264.29,259.38,257.27,266.88,267.66,266.75,269.69,269.38,277.06,279.65,269.34,264.98,255.07,264.77,268.74,280.47,279,275.38,265.72,271.58,260.93,251.44,249.5,251.44,263.91,248.51,245.84,242.78,243.77,247.13,242.91,242.91,238.16,237.17,238.85,247.69,249.85,231.22,229.02,227.21,227.9,224.67,219.06,216.04,214.14,216.04,210.78,218.11,219.92,215.65,216.04,223.03,232.69,236.01,235.53,228.16,221.56,231.61,227.47,236.57,227.34,230.7,226.61,228.68,231.57,241.7,242.52,240.92,239.11,225.14,233.03,233.29,236.57,230.49,230.62,242.17,243.9,247.91,241.35,259.9,269.6,266.41,272.1,253.86,253.3,252.61,246.49,252.78,254.12,254.12,251.88,240.41,237.69,248.6,239.28,235.79,233.03,231.48,232.08,238.03,236.61,238.68,238.21,235.4,224.41,224.54,223.03,218.54,220.74,213.15,216.47,216.47,215.7,211.82,218.41,215.52,215.52,217.21,233.72,235.92,244.8,243.04,246.7,250.37,246.96,245.49,245.49,245.15,243.68,243.04,252.09,266.58,264.17,265.37,270.81,275.42,266.11,260.03,269.94,272.4,269.12,258.65,267.92,259.81,259.51,257.96,259.25,267.66,266.67,258.95,254.46,254.46,248.38,245.71,253.34,250.88,249.68,249.33,247.26,243.34,244.85,245.06,239.59,245.32,239.76,236.87,232.43,234.02,233.42,243.94,244.33,248.56,252.82,250.84,264.51,263.73,257.83,255.63,274,272.06,260.2,257.05,246.96,245.88,252.52,252.52,272.83,274.13,267.18,271.67,270.07,269.69,267.05,261.54,265.03,263.61,256.62,250.71,263.13,266.93,277.53,268.87,266.93,262.66,260.93,264.04,262.48,262.74,258.69,265.67,262.7,278.74,274.82,279.95,291.38,293.96,285.6,284.65,286.89,300.17,318.8,318.8,309.14,294.09,297.93,298.28,292.24,291.25,289.18,281.67,282.15,290.86,292.67,298.06,296.77,291.76,291.76,288.49,283.74,285.68,281.5,282.23,288.01,289.22,277.4,272.14,275.55,275.55,267.62,264.04,261.54,269.43,274.26,275.08,278.27,276.33,280.98,280.03,280.12,278.96,283.1,282.36,283.23,290.56,306.47,307.03,307.85,305.13,293.96,298.32,301.47,299.18,291.72,287.62,282.19,277.58,294.44,281.72,276.93,274.08,274.21,275.81,273.44,281.11,274.64,274.77,281.63,287.54,293.62,301.6,303.54,303.54,303.1,303.62,301.29,302.63,301.98,303.19,305.52,309.57,301.34,304.01,304.92,300.47,292.8,297.02,295.73,292.97,294.14,281.16,293.36,293.06,292.5,293.7,297.76,301.68,299.61,297.84,302.76,300.78,298.45,297.89,297.54,298.15,291.2,289.87,288.4,293.53,286.76,278.27,283.1,284.91,288.36,299.27,303.75,312.98,314.45,313.93,311.69,317.25,324.97,322.47,332.77,332.64,330.62,334.45,339.03,330.79,332.47,332.47,331.48,334.24,328.24,330.7,328.24,327.43,320.35,317.77,315.35,317.59,323.24,335.45,337.04,344.07,354.42,351.06,351.7,354.33,339.33,368.61,372.96,372.96,375.42,373.7,370.85,368,355.07,354.72,356.66,359.85,366.32,359.34,355.24,359.59,355.28,355.28,364.86,359.12,365.76,377.36,384.82,377.45,379.82,384.65,379.69,384.09,371.54,369.77,369.17,372.92,375.08,364.81,367.27,366.02,368.95,369.56,351.57,352.87,352.01,342.82,342.82,348.04,351.4,370.46,370.85,385.77,396.08,386.85,390.73,410.31,412.98,407.37,412.07,426.82,420.96,407.55,420.09,406.04,394.26,402.11,404.4,405.35,415.05,473.7,475.25,505.09,512.29,514.23,508.37,508.37,536.01,529.32,552.01,535.1,532.9,530.19,528.81,526.95,549.85,528.33,523.37,525.1,501.64,482.66,460.41,470.55,484.95,482.02,481.16,495.21,493.14,487.11,473.05,484.39,494.61,518.02,514.06,514.53,508.02,522.81,530.4,538.21,551.14,551.49,540.28,556.27,549.81,544.55,544.5,558.39,558.39,572.1,567.4,544.59,539.03,552.7,546.1,576.58,560.89,564.64,581.37,582.45,606.94,617.25,609.57,637.47,661.71,661.71,621.78,601.72,599.44,608.54,613.89,570.2,567.18,567.14,571.76,590,590,567.49,563.56,565.5,588.14,561.58,575.89,564.34,549.76,515.31,506.47,492.71,497.11,492.67,475.55,463.35,471.8,465.07,442.26,473.57,437.73,399.74,389.91,383.79,374.3,397.02,401.38,408.11,420.18,432.99,461.19,465.67,468.43,465.67,467.14,449.59,443.51,426.52,421.99,409.06,412.12,415.01,415.01,381.97,385.04,385.47,372.49,372.01,374.51,390.9,376.07,393.36,375.94,382.62,376.67,384.86,391.98,403.49,405.35,412.98,473.82,463.56,447.22,432.56,430.57,439.07,440.92,443.77,442.17,438.55,455.76,461.06,467.18,449.85,471.07,483.18,479.3,470.38,464.94,453,460.76,465.33,458.78,466.49,448.81,429.71,430.06,438.68,454.89,482.23,489.05,482.54,468.52,448.9,430.88,427.68,415.44,420.48,421.43,424.19,443.12,442.6,450.54,438.98,423.46,423.46,422.38,424.97,430.53,445.02,434.97,436.27,443.38,423.03,440.1,423.63,442,466.84,468.31,448.04,375.55,388.62,386.89,384.99,384.99,387.32,382.19,367.87,362.92,376.58,387.54,428.03,439.46,428.68,428.68,428.37,409.92,419.84,444.98,442.43,456.02,456.02,471.67,471.02,452.09,444.98,392.88,380.55,383.83,398.88,393.45,387.75,390.94,403.62,407.68,398.02,413.67,405.69,395.34,412.51,429.15,429.15,460.5,450.02,444.93,426.22,411.43,401.98,421.35,395.95,403.75,390.43,393.27,406.81,384.95,400.86,375.51,384,412.42,409.14,434.63,444.63,438.64,440.1,444.16,408.45,418.03,406.12,397.28,393.1,381.37,374.69,382.54,382.06,320.57,279.09,294.83,282.62,335.79,302.07,299.91,306.25,306.34,298.97,296.68,296.68,287.8,302.76,314.49,333.85,344.03,338.77,331.52,331.82,335.36,348.08,346.79,347.18,356.27,367.18,370.25,397.97,417.98,411.04,411.6,422.6,425.4,423.03,413.28,408.93,402.63,402.63,415.61,414.75,417.42,407.33,423.37,440.92,445.24,458.34,468.13,478.44,492.19,500.34,500.99,498.49,516.77,518.93,525.31,525.31,532.99,526.43,551.57,548.73,543.34,537.99,531.48,521.3,524.97,527.34,527.34,517.12,536.52,527.12,530.88,537,511.47,517.94,502.07,488.4,493.27,488.27,470.98,473.61,481.8,479.78,479.73,482.79,494.78,470.63,452.26,464.73,470.29,469.08,482.41,512.68,533.51,550.88,535.88,540.28,521.22,532.77,526.3,505.43,499.31,507.46,502.03,502.37,507.76,526.09,513.2,513.2,510.91,511.94,535.62,566.49,566.88,583.18,603.71,649.29,678.01,680.34,684.86,689.91,728.29,701.72,709.87,717.59,697.33,676.28,678.18,706.77,721.52,785.47,792.37,809.96,823.46,800.73,847.52,829.37,783.1,831.26,806.64,827.68,873.35,872.7,891.63,872.32,855.84,891.38,944.46,949.12,956.92,977.27,965.98,964.94,1012.07,940.19,1024.15,1027.73,1025.96,1092.28,1039.72,1056.06,1021.78,1064.38,1043.34,985.34,974.21,868.35,894.22,965.63,968.22,992.93,992.93,1019.75,1036.91,1032.73,1009.75,977.36,1022.94,1064.77,1088.49,1137.17,1114.53,1039.84,1024.15,1002.63,972.49,1071.8,1146.7,1192.71,1191.33,1236.22,1236.22,1228.07,1269.38,1261.88,1230.75,1360.16,1346.05,1480.94,1464.21,1410.18,1488.1,1491.46,1458.09,1437.47,1451.62,1564.25,1564.25,1573.95,1677.92,1714.45,1723.37,1677.84,1769.04,1877.02,1879.22,1789.05,1887.88,1808.71,1636.05,1651.1,1701.98,1653.73,1609.53,1769.47,1785.12,1775.16,1775.16,1723.93,1815.22,1799.7,1846.36,1815.31,1802.54,1849.94,1791.98,1778.22,1779.52,1637.26,1728.2,1712.16,1596.81,1678.83,1738.29,1805.48,1747.95,1837.56,1905.13,1990.9,1991.07,1915.78,1823.63,1743.64,1705.61,1647.65,1532.82,1540.41,1387.67,1456.83,1586.24,1579.3,1579.3,1628.98,1628.2,1753.9,1817.64,1813.67,1839.41,2008.02,1967.36,1971.67,1962.35,1933.68,1937.82,2102.11,2077.27,2141.96,2262.01,2174.6,2235.71,2230.1,2338.12,2485.77,2760.67,2874.47,2788.4,3220.4,3429.62,3305.65,3465.42,3346.31,3124.88,2938.94,3013.11,3156.49,3286.33,3238.46,3238.46,3863.22,4003.49,3982.41,4187.15,4465.29,4588.62,4655.33,4294.95,3725.79,4093.49,4035.75,3845.97,4294.39,4232.9,4691.63,4401.72,4498.45,4890,4890,5223.72,4535.45,4521.39,5233.12,4882.84,4938.68,4977.53,4451.4,4206.81,4206.81,4246.44,4046.49,4091.42,4276.15,4222.94,4040.53,4239.41,3899.44,3679.17,3660.85,3732.04,4186.37,4137.47,4269.99,3971.32,3881.85,3538.29,3186.72,3771.71,3549.07,3576.97,3849.37,3851.62,3801.08,3784.26,3712.81,3745.24,3929.67,4095.86,4190,4362.87,4056.75,4041.01,4201.51,4168.95,3925.96,4023.16,4046.57,4033.59,4022.68,4134.24,4025.18,4122.81,4131.78,4383.74,4383.74,4313.32,4431.95,4214.79,4205.52,3984.61,4000,3995.47,4215.18,4380.34,4501.77,4726.87,4622.16,4659.47,4667.01,4544.98,4592.84,4592.97,4732.17,4635.14,4588.01,4508.67,4691.68,4466.75,4437.26,4264.94,4110.35,3941.91,4015.7,3789.74,3902.11,3864.04,3939.93,3693.36,3784.17,3896.94,4005,4239.89,4028.76,3815.18,3594.61,3687.37,3429.19,2830.49,2975.42,3161.49,3126.82,3498.49,3443.04,3356.23,3100.56,3072.1,3041.27,2977.32,2563.65,3051.75,2715.78,2592.71,2592.71,2789.78,2977.4,3154.72,3102.67,3282.02,3135.32,2924.19,2868.26,3187.06,3060.67,3263.26,3189.52,3205.09,3457.48,3707.68,3477.23,3449.76],"삼성전자":[100,100.22,98.73,99.61,99.67,99.06,99.83,99.83,100,101.05,100.17,98.5,100.28,103.1,103.16,106.04,107.48,103.77,101.55,102.38,102.33,103.82,103.05,105.43,105.71,109.14,110.53,110.53,110.53,109.31,108.37,109.03,109.31,109.58,107.53,106.37,106.37,106.26,105.15,104.1,104.49,105.32,104.88,107.09,107.87,108.86,108.53,105.87,105.43,106.48,106.48,110.03,109.75,111.02,111.36,111.36,111.36,111.3,112.47,114.57,114.68,115.9,117.45,116.07,117.89,117.62,115.79,114.96,114.13,114.9,115.73,116.29,114.13,114.79,116.57,116.73,115.9,115.24,116.18,115.24,116.07,117.51,116.4,115.12,114.96,113.3,111.58,112.91,114.24,118.28,118.56,121.44,123.6,123.6,124.38,124.38,126.09,126.09,130.25,130.25,126.32,126.04,126.93,127.7,128.48,128.37,127.26,123.88,124.93,124.43,124.32,126.54,127.65,126.37,123.66,123.82,123.77,127.31,127.26,127.26,125.48,125.1,127.7,125.71,125.76,125.65,126.54,126.26,128.98,133.35,131.52,132.85,131.91,133.74,133.8,132.13,132.8,131.69,130.8,130.19,131.8,133.13,132.58,134.79,135.73,138.17,140.06,139.83,140.28,140.83,140.55,141.83,141.5,140.89,138.5,138.06,137.95,132.3,133.52,134.63,135.73,132.35,132.13,131.8,132.19,128.2,127.15,123.6,124.65,124.65,127.98,130.3,129.92,129.75,130.19,131.52,131.63,130.25,127.7,127.65,127.98,128.31,128.75,127.53,129.53,130.19,133.3,135.96,137.95,137.4,137.45,139.34,139.61,145.37,144.38,144.65,146.26,146.26,148.53,148.53,143.16,141.99,142.05,142.05,142.05,142.05,142.05,142.05,142.05,146.26,151.36,151.8,149.58,149.36,151.8,151.69,146.76,149.14,150.42,149.7,149.31,145.15,147.04,149.7,152.58,158.5,158.06,156.18,156.18,155.4,157.23,156.07,156.23,156.18,154.9,153.3,154.52,154.63,152.91,153.13,155.01,153.19,153.63,145.82,147.59,145.71,140.72,140.83,142.22,141.99,138.56,140.55,144.04,143.43,144.32,142.16,141.44,140.22,141.83,142.83,142.83,136.12,137.67,137.67,133.52,136.73,141.16,141.16,141.33,142.99,141.5,144.38,144.1,139.61,135.29,133.63,133.52,134.46,138.5,137.45,138.23,136.62,133.63,136.18,136.68,139.22,140.66,141.88,137.95,138.23,138.01,132.13,132.74,131.36,126.87,127.42,123.82,126.65,131.69,135.73,135.73,135.73,134.02,131.3,130.97,129.53,130.8,131.25,131.25,130.36,130.36,127.48,125.21,130.25,134.68,136.29,137.78,137.78,143.1,143.38,142.77,141.66,140.55,141.83,141.44,143.43,137.73,139.28,138.45,134.9,135.84,136.34,134.46,133.3,129.97,135.01,134.07,136.29,135.4,135.35,135.73,137.95,139.45,138.45,142.27,146.2,142.99,143.77,139.78,139.61,144.43,146.81,146.81,146.81,146.81,146.81,143.77,143.77,145.71,141,142.94,142.11,138.78,136.29,138.09,136.84,137.12,138.5,138.5,143.49,142.38,145.98,144.88,142.11,137.12,140.44,142.11,141.55,142.11,142.11,140.17,137.53,138.23,136.84,136.84,133.52,131.99,129.09,130.19,130.19,130.33,130.89,129.22,130.19,132.83,129.64,129.22,126.18,127.84,128.12,127.29,124.38,126.32,128.25,127.42,126.04,128.81,127.56,127.01,128.95,129.92,131.44,128.81,127.84,127.84,129.92,129.92,128.81,128.12,128.95,126.18,126.73,126.87,129.36,129.64,129.92,125.76,124.79,125.07,125.07,122.58,122.16,121.47,124.1,127.7,127.98,127.84,128.25,128.95,129.64,131.99,134.21,131.44,131.99,129.09,127.7,124.38,126.04,124.79,123.41,122.02,127.01,125.07,126.04,127.84,130.89,131.3,131.3,131.3,131.3,131.58,128.67,128.39,126.59,126.59,123.82,123.82,124.52,124.52,125.48,119.39,121.88,121.33,120.78,122.3,122.02,121.61,120.64,119.25,117.87,113.57,113.57,114.68,117.31,117.45,116.76,122.3,121.33,121.19,121.88,122.02,122.71,125.21,123.27,122.16,122.58,121.88,120.91,118.56,116.62,117.59,117.45,118.01,119.25,119.53,119.53,115.93,119.81,116.76,114.82,112.19,113.43,111.36,111.5,112.05,110.8,107.89,108.45,107.76,108.31,107.06,107.06,107.48,107.48,106.23,105.96,107.2,107.2,107.34,104.16,103.74,107.34,105.54,109.7,110.25,112.19,110.94,113.85,114.82,116.2,117.17,118.42,116.76,116.34,119.25,123.96,124.79,126.04,128.53,127.84,128.39,128.39,128.39,128.39,127.98,124.1,124.65,127.56,127.98,131.58,127.56,127.98,127.29,129.92,130.06,130.61,131.16,129.5,129.5,124.93,124.93,124.24,122.58,121.88,123.13,121.33,120.91,123.68,121.47,121.47,122.44,121.05,121.61,122.02,127.01,128.95,126.04,125.35,125.62,124.24,123.68,124.79,126.73,129.09,130.06,129.78,129.22,129.22,129.36,128.12,129.78,130.33,130.89,130.33,126.32,125.48,125.62,125.21,123.96,123.68,124.24,127.84,127.01,127.01,127.15,125.48,125.48,124.24,122.58,117.59,118.84,118.14,118.14,117.87,115.1,114.13,116.34,119.53,120.5,121.47,118.28,118.14,117.87,115.79,117.87,117.73,121.33,120.36,121.61,121.61,122.44,124.1,124.24,123.55,121.19,121.88,121.61,122.85,125.62,126.04,126.59,126.04,126.32,126.59,128.81,130.19,129.09,128.12,125.76,127.42,126.45,122.99,124.93,126.18,127.98,128.25,128.67,129.78,127.56,127.7,129.64,130.75,131.02,128.53,130.75,130.61,127.7,128.95,125.62,125.21,124.52,121.75,120.5,119.67,118.14,119.53,121.05,119.11,121.05,121.05,121.61,120.78,123.13,123.27,122.02,121.75,120.78,122.02,122.3,120.22,121.88,121.33,119.81,122.16,126.59,128.25,129.92,130.19,130.61,130.61,130.61,130.47,129.92,132.13,136.15,136.29,136.57,137.12,135.46,136.29,134.07,135.87,135.32,131.86,131.86,132.96,132.27,135.46,135.46,134.49,136.15,138.5,138.78,140.44,139.89,138.23,139.34,141.83,141.83,140.44,141,142.11,141.55,139.61,139.61,141.83,144.88,145.98,147.65,146.54,144.32,142.94,145.71,145.43,146.26,148.75,148.2,148.2,144.04,141.27,142.94,143.49,143.49,144.6,142.11,139.34,139.61,138.23,136.98,137.12,139.61,141.83,142.66,143.77,147.65,151.52,151.52,157.06,155.96,155.12,155.12,153.74,152.35,152.35,153.46,156.51,154.57,154.57,152.91,153.74,153.74,154.57,157.34,162.33,164.82,166.2,166.2,163.43,168.14,169.81,172.85,170.08,172.58,168.42,168.42,168.42,162.88,163.71,158.45,156.23,158.45,163.16,164.82,169.25,167.31,165.37,165.93,167.59,168.14,171.19,170.36,165.65,166.76,166.2,163.99,157.34,160.39,156.51,154.85,150.14,152.35,153.46,159,160.11,156.51,156.51,151.25,144.32,144.32,138.37,135.46,131.02,126.32,118.98,125.76,117.73,130.06,134.76,132.41,133.8,132.55,132.27,126.87,129.64,130.19,134.9,137.4,134.63,136.01,136.43,133.8,135.73,135.73,135.73,142.38,138.78,136.43,138.09,138.09,136.7,138.09,138.78,138.5,138.5,138.5,134.35,134.35,136.29,135.18,135.18,134.07,132.69,134.49,132.96,132.55,135.18,139.34,138.5,138.37,135.04,135.32,136.43,138.23,139.61,140.44,141.83,142.38,150.97,151.25,153.74,152.08,153.74,153.46,150.42,144.88,138.23,144.32,144.6,144.88,146.54,144.04,142.38,146.54,143.77,147.65,145.15,146.26,145.71,146.54,148.48,152.35,147.92,146.81,146.26,145.98,147.92,149.03,151.52,149.03,150.69,150.14,153.19,151.52,149.86,150.14,154.02,162.33,163.43,163.43,160.39,157.34,158.73,157.62,160.66,159.28,160.11,161.22,163.43,162.6,160.66,160.66,161.77,160.11,153.46,154.85,155.4,156.23,156.23,154.02,153.46,149.58,150.14,150.69,156.23,154.02,156.51,162.6,161.77,163.99,163.43,167.31,168.98,168.98,164.82,164.27,163.99,161.22,162.33,160.11,160.39,161.22,161.22,161.22,161.22,161.22,162.6,163.43,165.93,165.37,165.37,167.31,168.7,168.7,166.2,164.82,166.2,168.7,168.7,166.48,166.76,167.31,165.65,163.43,160.94,156.79,159,162.88,162.05,167.04,166.48,166.76,166.76,169.81,168.98,175.07,183.66,181.99,179.5,178.95,179.22,186.98,187.53,184.49,188.37,188.92,184.76,187.81,192.52,193.07,198.06,201.94,198.61,204.71,201.94,203.32,204.43,204.43,204.43,203.05,202.22,202.22,200.28,204.71,215.51,215.51,218.01,216.9,224.38,224.38,229.92,232.41,227.7,229.64,245.98,252.08,250.97,248.48,248.48,243.77,235.46,241,241.55,244.04,240.44,247.65,240.17,237.12,231.86,227.15,229.92,233.8,234.35,228.53,231.3,229.92,229.09,226.04,226.04,226.04,233.24,235.18,230.47,227.42,228.81,227.7,227.15,227.15,236.29,228.53,228.53,231.58,232.69,228.25,227.42,227.15,225.48,224.1,227.15,229.36,226.59,229.36,227.98,229.64,226.87,227.15,226.59,224.38,224.93,225.76,226.04,227.7,225.48,229.64,234.9,236.57,238.23,237.12,234.63,231.58,230.47,232.69,232.69,232.96,232.41,230.75,232.41,228.81,228.25,229.36,231.3,229.64,227.42,226.32,225.76,226.32,228.81,228.81,227.98,226.87,230.47,224.93,221.61,217.45,221.88,220.5,220.5,220.5,220.22,221.88,220.78,221.33,221.05,220.5,221.88,222.99,223.27,223.82,229.36,227.7,226.87,226.87,224.65,224.38,224.38,222.99,224.1,226.59,224.1,222.99,221.33,221.61,221.88,224.93,226.04,226.87,224.38,223.55,221.88,221.61,222.71,224.93,223.82,221.33,219.94,220.78,221.05,220.22,223.27,221.05,218.84,218.84,217.45,220.78,219.67,218.28,217.45,219.39,218.84,217.45,219.67,225.48,229.64,227.42,225.76,225.76,222.16,217.45,213.3,206.09,206.09,205.54,204.71,202.49,201.39,203.05,209.42,209.7,206.65,205.82,206.65,212.47,212.74,210.53,212.19,214.13,210.8,211.36,208.59,208.59,211.36,212.19,213.3,210.8,213.85,213.85,213.85,213.85,214.4,214.13,215.24,211.36,205.26,205.26,202.77,202.77,200,197.51,198.34,198.06,198.06,191.14,190.58,192.24,194.18,194.46,195.57,194.74,194.46,195.01,194.46,196.95,194.18,195.84,193.35,193.63,198.06,195.01,195.57,194.46,195.57,195.29,194.46,193.63,195.57,197.78,197.51,195.84,194.46,197.23,207.48,208.59,207.2,204.16,200.28,200.28,197.51,206.09,209.97,209.42,211.36,214.4,214.4,216.62,213.02,212.74,213.3,214.96,215.51,216.07,213.57,216.34,219.94,221.33,222.99,222.16,222.44,218.28,216.9,216.9,216.9,218.01,214.4,213.02,216.9,216.07,218.56,218.56,215.79,214.13,214.68,213.3,211.36,211.91,209.42,208.03,204.99,204.99,197.51,203.05,203.05,203.05,203.05,203.05,204.99,202.22,202.22,202.22,208.86,207.48,204.16,204.16,207.2,207.76,205.82,205.82,205.82,205.82,198.06,199.17,199.17,199.17,198.61,201.94,201.94,194.18,192.52,192.52,192.52,193.91,194.46,194.46,195.01,195.01,195.84,193.63,194.74,195.29,193.35,193.35,193.07,194.46,193.63,192.8,191.41,191.97,191.69,189.75,188.37,187.81,188.09,185.6,190.3,186.98,184.49,184.76,186.43,186.7,187.53,185.6,183.66,183.1,180.06,179.5,186.7,186.43,186.98,188.09,188.09,184.21,184.21,181.99,181.99,179.78,184.21,183.66,187.26,188.64,186.98,188.37,188.09,184.21,183.93,182.55,184.21,187.53,186.7,186.7,184.76,185.04,185.04,181.44,180.89,180.61,176.73,172.02,171.47,168.14,168.7,165.65,162.6,162.05,159.56,159,161.77,162.88,164.54,160.66,157.89,155.68,158.17,158.45,156.23,161.22,162.6,162.88,160.94,160.66,159.28,166.2,171.47,168.7,167.59,171.19,169.81,169.25,170.91,171.19,171.47,170.08,169.81,170.91,169.81,170.36,170.36,168.42,166.2,163.71,165.93,166.76,166.76,168.98,167.31,170.36,168.7,166.2,163.71,163.43,165.37,166.2,162.33,162.88,165.37,161.77,159.28,158.17,158.17,155.12,154.02,154.02,154.02,160.94,157.34,155.12,155.68,156.23,154.57,153.19,150.69,150.97,149.31,150.14,146.54,145.71,147.09,147.09,152.91,155.12,155.96,155.68,155.68,153.46,154.57,152.91,155.96,156.79,156.51,154.57,153.74,154.85,159.28,159.83,164.54,164.82,158.73,164.54,166.2,165.1,163.99,164.54,166.76,171.19,171.75,167.31,174.24,171.47,172.85,173.68,170.08,171.19,170.08,167.87,168.98,170.08,168.98,166.48,167.87,172.3,173.41,167.31,167.04,163.99,163.16,163.99,167.31,164.82,165.37,167.59,164.27,164.82,164.82,162.33,160.66,163.71,160.94,160.39,160.94,156.79,153.19,153.19,153.74,153.46,160.11,161.22,163.43,168.14,167.31,167.59,167.59,168.42,169.25,168.98,167.31,170.36,171.19,171.19,171.19,175.35,176.73,178.95,175.35,170.08,168.98,175.9,175.9,170.64,171.75,174.79,175.35,174.24,174.24,175.07,172.3,176.45,173.41,173.68,172.02,169.25,171.75,169.81,167.59,167.87,167.87,168.42,167.59,170.36,168.14,167.04,166.48,164.82,166.2,163.43,165.65,165.93,169.81,166.76,167.04,169.25,172.58,174.52,172.02,174.24,173.68,175.07,177.29,174.79,176.18,177.01,172.58,180.06,181.99,182.55,182.83,183.1,180.33,180.89,181.72,181.44,180.89,181.99,180.61,176.18,177.56,178.95,181.44,181.44,181.99,181.16,180.33,180.33,182.55,180.89,178.95,177.84,177.56,178.67,181.16,180.06,183.38,189.47,189.75,189.47,189.75,190.58,194.74,194.74,200.28,197.78,196.4,200,198.61,198.61,196.68,196.4,199.45,196.68,199.45,199.17,198.06,198.89,197.23,197.78,195.29,197.51,198.34,200.55,201.11,201.39,200.55,200,202.22,202.22,199.45,198.34,193.63,192.52,198.06,199.17,199.17,203.32,203.05,199.45,198.61,196.68,194.74,195.01,193.91,193.35,198.61,195.57,193.35,196.95,193.63,190.58,189.2,189.75,187.26,190.86,188.37,186.98,186.43,186.43,185.6,184.76,183.66,184.49,184.49,185.87,188.92,185.87,185.04,185.04,185.87,185.32,196.68,197.23,195.84,193.91,195.01,194.74,196.12,195.29,196.4,198.61,199.45,194.46,193.35,192.8,190.86,190.58,192.24,190.03,189.47,189.47,189.47,189.47,189.47,186.98,184.76,182.83,182.83,183.93,188.92,190.86,188.37,186.43,192.24,195.29,192.52,190.58,189.47,189.75,188.37,184.76,186.43,186.43,185.32,190.03,193.07,192.8,196.4,196.4,193.63,194.74,195.29,195.01,196.12,200,201.66,200.83,201.39,201.66,201.66,200.55,198.61,197.51,201.39,201.39,201.66,199.45,201.11,197.23,198.61,198.06,201.11,202.22,203.6,201.66,202.49,203.05,201.94,203.32,207.2,207.76,210.25,210.25,212.19,216.07,217.45,217.45,220.5,213.3,212.19,212.19,211.91,206.93,203.88,202.77,202.49,204.71,201.11,196.68,198.61,206.93,208.03,208.31,204.99,205.26,203.32,206.09,205.82,201.39,203.88,208.31,205.82,206.09,207.76,205.26,205.26,205.26,208.31,204.99,202.77,201.66,204.43,203.05,202.22,202.49,201.94,201.66,201.94,202.77,203.32,203.32,207.48,204.16,201.94,200,203.05,200.55,203.05,205.26,205.82,200.28,201.66,201.66,213.02,219.67,218.56,216.62,221.33,221.05,223.82,228.25,227.15,235.46,232.96,236.29,234.07,234.07,231.58,231.58,232.96,231.86,227.7,221.61,218.56,220.5,214.96,210.8,209.14,217.73,211.36,212.47,212.47,214.68,214.68,216.07,214.96,214.96,225.21,225.21,220.78,219.39,217.17,216.9,216.9,216.62,214.4,218.56,217.17,215.24,216.9,210.25,213.85,214.96,208.31,203.6,203.6,209.7,208.59,214.4,214.4,214.13,209.7,208.31,211.91,217.73,220.5,216.34,221.05,224.93,226.04,221.61,223.27,223.82,225.21,226.04,225.76,226.59,226.59,226.59,234.35,241.27,242.11,243.21,243.21,242.66,233.8,240.17,242.94,240.17,240.72,233.8,229.92,232.41,227.15,222.71,224.1,224.93,224.38,232.41,230.19,220.5,197.78,200.83,206.93,203.32,206.93,209.14,210.8,213.85,213.85,222.16,216.9,218.56,216.9,216.9,215.24,210.8,209.97,211.63,204.99,205.82,206.09,200.83,193.91,191.14,190.86,186.98,183.38,179.78,183.66,178.39,178.39,178.39,178.39,174.79,174.52,173.41,175.07,172.3,179.22,177.84,170.36,170.36,169.81,169.81,167.87,168.98,167.04,167.04,163.16,164.27,164.27,168.98,164.82,165.37,163.99,163.43,159.83,163.71,156.79,154.85,160.94,165.1,163.71,163.99,161.5,162.6,159.56,158.73,158.73,157.89,152.35,146.81,140.17,138.23,148.2,157.06,155.96,153.19,156.23,155.12,160.39,161.5,155.96,153.74,150.14,148.48,148.48,147.09,148.75,149.86,147.92,149.58,149.58,154.85,155.4,154.02,150.14,152.08,147.09,146.81,148.2,150.69,150.69,148.48,148.75,147.37,147.37,147.92,150.69,154.85,153.46,158.73,155.4,153.19,149.86,149.31,148.75,150.42,148.75,147.92,148.2,150.42,148.75,148.75,148.75,148.75,148.75,148.75,145.15,141.27,145.98,146.54,149.58,148.75,154.02,154.29,154.57,154.57,155.12,155.12,157.62,162.6,161.77,161.22,158.73,158.45,156.79,155.96,150.97,150.97,150.97,149.58,150.42,148.75,148.75,148.48,152.08,151.52,151.52,159.56,159.56,162.05,166.76,170.91,167.59,165.65,170.08,171.19,166.76,160.11,162.88,162.88,159.56,155.4,147.37,148.2,146.81,156.23,152.91,155.68,156.79,151.52,152.63,153.19,153.46,152.35,154.29,154.29,154.29,154.57,154.57,153.74,153.74,150.42,150.42,150.42,151.25,151.25,151.8,159.56,157.62,159,158.73,157.34,154.57,154.85,154.29,151.52,150.14,151.52,149.31,154.85,155.4,155.68,157.34,157.34,160.11,163.71,163.71,165.65,163.99,165.93,164.82,161.5,158.45,160.94,165.65,163.99,164.82,160.66,167.59,169.81,166.76,168.42,165.65,166.76,168.42,176.73,175.35,170.91,170.08,167.31,168.98,173.41,173.13,176.45,179.22,184.76,185.87,187.81,182.83,183.93,182.83,182.55,195.01,195.57,201.11,197.78,190.86,193.07,193.63,190.58,195.29,198.89,196.68,196.95,199.17,198.34,198.34,193.91,193.91,195.29,195.57,197.78,198.06,194.74,195.57,192.8,193.07,187.26,191.41,193.35,194.18,192.52,194.18,198.06,201.11,203.32,208.86,211.91,219.94,216.62,222.44,222.44,231.3,234.63,236.57,238.5,230.75,233.24,232.41,238.23,248.61,248.61,248.61,248.61,248.61,248.61,261.5,258.45,253.74,263.16,270.64,271.19,271.75,270.08,273.13,267.31,273.68,282.55,275.62,278.39,288.37,297.78,307.76,290.58,278.67,274.79,271.19,278.67,286.7,285.6,284.76,269.25,278.67,270.91,267.31,278.67,262.6,267.87,275.07,284.76,286.7,278.39,279.22,286.43,289.47,291.14,300.28,303.32,300.28,299.17,297.23,301.66,290.3,284.76,298.89,298.06,294.46,306.09,308.86,307.76,307.76,324.1,331.02,332.13,332.13,355.96,382.55,384.76,390.58,384.49,385.04,384.49,381.16,388.64,398.61,412.47,413.57,402.22,414.13,421.88,421.33,421.33,441.83,449.86,445.15,444.6,416.62,463.99,468.42,441.27,439.34,460.94,459.28,464.82,494.74,501.94,501.94,501.94,501.94,526.32,526.59,534.63,554.02,563.71,603.88,599.72,599.72,540.44,477.01,530.75,521.33,480.61,520.5,526.32,520.5,508.31,522.71,537.12,577.56,555.4,552.35,516.07,525.48,523.55,498.89,498.89,488.37,463.16,525.35,494.18,515.79,534.9,544.32,583.1,565.1,570.64,556.79,572.02,584.49,602.49,598.34,594.18,606.65,602.49,621.88,608.03,621.88,614.96,626.04,610.8,610.8,644.04,644.04,736.84,752.08,743.77,790.86,772.85,786.7,819.94,749.31,778.39,763.16,764.54,829.64,810.25,810.25,828.25,850.42,829.64,878.12,966.76,998.61,998.61,973.68,911.36,818.56,891.97,837.95,828.25,893.35,933.52,950.14,959.83,1004.16,980.61,979.22,858.73,943.21,993.07,940.44,894.74,925.21,871.19,792.24,857.34,880.89,819.94,768.7,770.08,789.47,704.99,728.53,774.24,706.37,706.37,675.9,717.45,721.61,747.92,691.14,703.6,609.42,577.56,573.41,727.15,663.43,664.82,681.44,638.5,639.89,637.12,663.43,707.76,742.38,760.39,760.39,743.77,685.6,750.69,779.78,711.91,711.91,724.38,736.84,711.91,720.22,722.99,693.91,692.52,707.76,747.92,746.54,746.54,745.15,718.84,689.75,688.37,702.22,699.45,722.99,759,765.93,790.86,790.86,790.86,747.92,754.85,743.77,764.54,764.54,764.54,753.46,743.77,725.76,725.76,693.91,642.66,642.66,581.72,596.95,603.88,585.87,619.11,594.18,596.95,590.03,614.96,670.36,642.66,623.27,634.35,608.03,603.88,558.17,522.71,526.04,550.97,570.64,576.18,570.64,545.15,527.15,539.34,545.43,507.2,491.69,524.65,472.85,474.52,496.12,531.02,535.18,541.55,556.79,522.99,513.85,518.01,505.26,517.73,487.26,486.15,475.62,481.99,495.84,493.35,514.13],"테슬라":[null,100,102.35,102.35,105.32,105.42,102.99,102.51,102.51,104.1,108.89,108.78,109.86,110.95,110.28,110.21,110.14,114.06,114.06,113.02,114.35,116.94,117.4,119.41,122.14,122.08,121.14,121.35,120.24,120.86,119.57,120.68,120.57,123.66,123.52,125.73,129.14,129.16,134.61,134.79,134.21,129.02,130.6,130.6,133.07,131.21,122.81,123.29,118.12,119.93,119.94,120.16,120.69,120.51,119.26,118.43,117.49,116.91,118.1,123.77,122.68,125.71,125.45,125.65,120.26,122.34,122.23,126.25,129.63,133.1,133.07,133.33,133.51,143.21,145.69,141.52,143.3,145.14,149.86,148.1,142.4,145.84,145.84,144.61,144.04,146.57,145.12,146.61,147.77,150.53,148.8,148.06,150.67,154.87,152.98,149.21,141.74,147.93,147.37,154.12,156.02,155,155.82,151.54,152.08,146.85,150.18,149.11,148.88,145.77,148.82,151.99,155.98,155.98,160.76,163.59,163.29,163.04,166.62,169.27,172.54,177.5,171.42,172.23,180.36,182.61,180.06,178.17,177.4,178.58,180.57,183.55,183.95,181.09,173.84,178.1,173.06,173.48,169.16,169.16,156.92,148.16,150.26,151.62,156.98,158.08,155.15,157.25,153.31,157.47,156.04,158.27,157.54,164.32,162.92,164.96,160.45,160.74,155.18,153.31,156.34,166.51,171.22,170.39,175.21,174.4,170.5,171.68,174.53,173.82,174.1,168.83,166.69,162.08,163.76,169.23,169.31,166.97,165.82,166.64,169.43,170.74,170.5,170.5,167.71,165.28,168.2,164.74,174.47,174.02,175.69,181.17,182.21,184.7,179.95,179.38,175.81,168.43,165.5,165.63,163.57,162.92,163.64,163.84,167.01,170.31,170.46,171.21,164.52,170.59,170.11,170.63,170.58,168.19,170.66,172.54,168.77,165.56,161.68,161.83,156.32,156.47,153.93,153.55,159.05,154.03,143.56,146.84,145.25,146.82,146.03,145.35,145.35,151.31,148.09,149.34,149.92,151.14,148.11,152.46,149.96,149.96,151.38,151.98,152.34,147.54,148.17,147.05,146.41,145.69,150.28,149.31,151.18,157.79,163.6,162.64,162.1,164.76,162.57,158.84,157.82,159.11,156.01,156.01,152.21,149.5,151.29,149.36,153.77,152.19,150.93,151.87,161.39,160.08,160.61,162.13,161.3,161.3,163.14,166.54,165.3,167.92,168.65,169.24,165.93,161.98,164.48,167.68,165.9,169.97,167.55,164.91,159.81,160.22,165.51,151.23,148.92,151.47,155.27,154.62,160.26,160.95,160.95,160.6,159.89,166.07,168.89,171.47,168.38,164.58,158.76,160.77,159.92,157.45,159.41,157.88,156.95,165.75,163.99,156.69,156.2,154.16,150.42,148.98,151.85,148.28,144.66,145.92,133.93,123.67,127.67,127.67,121.12,128.34,137.65,146.66,143.58,138.96,146.17,144.37,141.08,144.08,139.7,138.01,140.73,143.96,139.24,135.94,135.98,134.66,136.95,141.08,140.99,143.88,144.47,136.46,141.08,145.25,144.86,147.21,146.33,144.43,140.07,136.33,137.43,136.5,132.8,136.48,131.93,133.88,133.29,133.77,133.77,136.13,139.95,136.59,140,142.36,139.66,153.27,151.64,152.39,159.32,164.44,165.4,171.61,171.83,177.9,169.13,173.77,166.71,160.05,159.76,164.07,165.27,167.87,164.52,160.74,149.13,149.13,148.31,148.19,152.8,154.7,153.02,151.94,152.97,148.76,154.8,155.36,153.62,150.43,145.45,142.69,148.11,147.11,142.57,139.2,143.03,144.32,167.69,167.03,164.06,182.09,177.66,169.08,170.54,170.98,166.77,162.48,160.93,146.56,147.97,154.43,154.3,153.56,154.87,153.16,149.61,146.32,145.43,144.72,144.72,138.62,134.68,134.78,126.28,136.96,134.06,139.38,138.86,141.62,141.44,136.7,143.45,143.12,143.49,143.77,144.39,148.52,147.53,127.02,149.05,144.41,141.42,135.2,125.67,120.2,126.07,123.23,121,124.14,124.53,132.69,130.38,126.61,124.73,125.19,141.11,138.4,151.05,158.74,160.64,158.26,161.82,165.16,166.18,163.78,163.62,167.02,168.58,168.15,158.93,162.5,165.03,167.16,169.97,169.57,166.7,162.24,162.24,156.31,165.99,164.99,166.88,163.67,168.14,171.98,172.56,172.56,174.17,171.73,175.17,175.95,175.87,180.76,175.44,167.15,161.68,159.74,151.3,153.4,141.71,141.71,156.44,151.66,160.17,159.65,148.77,144.09,152.41,160.69,160.88,162.4,165.49,166.59,160.42,165.23,166.01,166.62,145,145,143.4,137.97,139.85,142.5,142.18,142.7,148.13,147.29,149.78,150.1,154.16,152.18,147.52,146.7,150.08,149.59,147.84,145.73,147.7,147.7,146.63,145.15,139.71,141.38,143.33,142.89,150.99,153.46,141.42,136.9,132.66,132.52,132.69,136.31,139.56,135.94,138.62,139.1,132.13,129.28,128.31,131.25,131.46,126.9,124.93,128.46,131.84,133.66,134.26,138.73,137.15,139.99,128.46,131.91,131.06,130.64,132.43,128.77,128.42,127.79,131.14,130.12,131.09,131.09,126.05,126.6,124.09,118.8,112.8,115.84,114.51,112.26,117.1,122.35,122.49,118.52,117.46,116.09,114.91,108.9,111.45,111.27,109.54,101.24,98.52,98.38,92.46,93.78,91.45,91.45,90.53,91.08,90.3,88.83,85.86,92.88,94.31,98.8,98.11,102.13,104.15,100.39,102.62,103.1,107.95,107.81,108.63,105.36,106.43,107.29,105.43,105.19,106.9,107.2,108.98,107.72,112.69,112.69,111.83,110.5,110.37,114.62,114.46,117.57,121.61,121.07,122.26,121.63,123.86,122.66,124.81,127.07,109.77,109.4,113.11,116.22,115.91,112.19,112.42,109.53,110.7,111.98,114.32,112.74,109.86,112.74,105.36,103.45,105.51,108.82,108.35,105.94,106.57,101.42,103.14,102.7,103.43,106.36,108.23,108.23,107.94,105.87,110.14,109.11,111.2,113,118.54,117.95,117.63,116.48,117.43,116.81,118.3,115.43,115.73,107.08,109.71,116.36,116.16,115.55,117.39,116.64,111.79,111.02,114.04,115.16,117.31,117.41,118.92,123.27,123.72,124.61,125.68,123.27,121.61,122.61,122.18,143.77,157.41,157.21,151.7,151.12,151.08,150.3,152.3,152.18,156.67,160.97,161.74,165.55,167.87,166.04,167.59,168.95,167.9,172.47,168.97,170.22,159.77,161.35,157.79,158.93,158.93,158.28,160.65,161.29,159.76,158.49,161.14,162.88,167.35,169.2,172.55,171.93,183.02,181.81,188.61,193.83,194.57,201.11,204.01,204.01,206.74,206.47,198.94,200.69,206.41,212.53,216.62,225.02,236.09,230.91,229.38,251.79,258.06,248.74,246.34,244.9,244.9,262.51,273.24,274.5,270.96,267.7,271.96,278.72,307.42,312.1,374.19,425.55,352.46,359.3,358.87,370.01,371.49,368.09,385.7,383.8,383.8,411.8,440.12,431.48,432.24,400,383.74,373.61,325.74,320.46,356.74,357.64,359.56,347.58,337.48,291.68,309.59,304.26,268.91,262.23,213.51,206.38,173.29,205.15,205.1,208.34,242.26,258.7,253.37,246.75,240.89,251.38,231.02,218.02,230.28,247.66,261.67,263.3,274.89,274.89,312.28,340.56,350.12,357.5,361.66,358.05,329.44,351.22,338.51,347.88,383.19,368.97,384.03,375.09,336.45,365.17,368.53,375.43,374.21,393.1,389.2,388.3,379.45,385.38,383.39,390.32,387.63,391.25,397.03,391.88,391.88,392.84,393.49,386.57,400.58,430.85,422.91,423.58,414.67,424.88,455.71,451.27,491.75,466.7,448.68,475.37,471.16,475.79,481.63,480.16,477.01,480.59,460.95,473.01,460.42,484.22,518.02,537.12,579.83,579.83,657.99,666.76,655.26,668.88,741.02,718.19,727.66,741.67,719.9,720,788.2,752.39,763.89,725.87,679.78,738.59,708.32,719.17,713.6,686.38,712.4,713.36,712.41,714.6,696.91,680.53,659.34,745.87,777.64,791.9,880.61,905.3,901.19,960.34,983.44,966.27,970.66,1032.94,1074,1061.84,1195.3,1139.48,1073.09,976.25,1003.41,1003.41,792.06,878.58,890.72,894.03,1006.52,1078.82,1059.63,1015.66,1060.57,1077.93,1017.58,912.35,930.18,977.07,1010.31,1005.21,1029.05,1074.98,995.66,1021.06,993,1020.15,1021.64,1041.02,1060.93,1071.36,1106.5,1076.71,1054.62,1033.41,1012.09,1013.77,1021.32,1008.95,1008.11,1018.66,973.9,985.44,930.77,960.69,1016.79,1009.79,1050.83,1031.3,1010.46,984.31,1000.55,987.67,979.85,978.87,1059.27,1167.28,1197.58,1174.41,1251.74,1332.17,1376.83,1376.83,1405.04,1361.48,1402.64,1364.4,1423.31,1436.89,1539.36,1558.84,1449.94,1504.13,1463.16,1534.73,1518.95,1493.81,1573.28,1667.07,1558.79,1535.96,1549.48,1587.36,1587.36,1591.96,1597.48,1666.54,1692.66,1750.47,1763.28,1813.34,1957.4,2110.87,1945.77,2037.52,2049.44,2026.86,1981.67,1981.67,2025.79,2039.94,2026.84,2030.8,2112.74,2118.23,2072.82,2003.91,1903.41,2014.42,2093.52,2050.11,2038.83,2044.21,2071.05,2037.56,1930.49,1946.89,1957.59,1957.59,1909.86,1914.49,1888.65,1874.07,1713.84,1676.28,1779.85,1636.41,1620.29,1723.27,1646.53,1566.8,1490.62,1434.28,1350.44,1615.69,1602.45,1678.1,1664.02,1698.11,1623.6,1683.4,1566.71,1570.81,1607.1,1588.29,1511.8,1536.08,1484.07,1466.27,1524.63,1602.13,1587.31,1587.31,1657.59,1658.96,1609.43,1640.2,1623.94,1683.81,1828.54,1756.37,1772.25,1774.48,1714.15,1724.61,1784.89,1726.29,1749.58,1770.69,1690.43,1665.63,1623.89,1701.7,1642.84,1615.74,1609.35,1591.6,1612.78,1508.85,1480.45,1414.94,1371.29,1414.58,1383.62,1386.11,1351.55,1407.48,1393.33,1454.64,1450.44,1485.08,1513.19,1499.69,1499.69,1496.52,1451.48,1374.05,1436.92,1451.5,1447.81,1436.27,1463.47,1462.92,1481.63,1437.66,1450.88,1479.01,1495.11,1489.16,1496.07,1574.89,1630.65,1611.59,1652,1632.91,1630.37,1626.1,1628.45,1628.45,1582.11,1546.29,1565.87,1575.8,1644.76,1603.6,1567.23,1560.57,1545.26,1550.06,1584.31,1571.82,1557.35,1543.25,1577.4,1546.61,1551.88,1624.73,1648.36,1702.25,1702.42,1705.25,1714.15,1676.9,1712.07,1703.02,1697.82,1732.43,1720.24,1645.89,1596.81,1652.65,1615.42,1631.71,1694.17,1699.42,1705.92,1681.84,1707.65,1753.2,1764.74,1760.83,1756.75,1759.58,1759.58,1806,1808.28,1810.65,1766.06,1782.2,1785.78,1812.98,1815.76,1821.76,1751.43,1773.52,1803.65,1807.72,1857.5,1898.2,1865.1,1874.09,1860.11,1859.49,1874.62,1872.37,1877.55,1903.6,1884.12,1899.59,1932.65,1945.5,1962.87,2022.14,2087.1,2073.09,2076.76,2144.4,2182.01,2458.29,2442.86,2489.47,2583.45,2672.1,2898.99,2811.23,2911.63,2950.13,2931.37,2789.49,2455.03,2561.65,2551,2478.82,2430.77,2529.94,2612.16,2629.84,2727.42,2774.93,2660.18,2676.9,2676.9,2595.15,2727.25,2745.89,2626.53,2601.58,2434.56,2420.27,2522.79,2564.07,2407.77,2439.51,2318.09,2299.14,2341.06,2223.36,2236.92,2158.65,2251.21,2419.93,2559.37,2559.37,2623.99,2610.87,2605.4,2567.38,2534.85,2877.86,2757.47,2610.03,2553.85,2463.32,2538.07,2553.13,2653.44,2474.36,2517.65,2517.65,2471.84,2388.22,2389.71,2264.09,2230.75,2202.93,2248.52,1988.73,2030.1,2246.87,2233.75,2172.37,2137.54,2214.73,2176.4,2211.56,2235.55,2169.7,2062.84,2100.65,2212.59,2214.9,2102.06,2055.6,2055.6,1970.57,1832.67,1920.77,1942.6,2087.86,2073.33,2110.55,2013.17,2010.77,1929.91,1977.45,2060.37,2010.79,1907.77,1838.26,1923.46,2015.42,2090.67,2171.72,2209.55,2384.22,2396.52,2432.05,2424.18,2618.95,2637.49,2624.11,2584.79,2601.56,2747.54,2617.56,2508.42,2536,2459.8,2340.92,2367.35,2452.31,2362.68,2362.68,2408.95,2466.18,2343.97,2419.72,2410.77,2393.91,2102.23,2114.44,2104.85,2088.65,2165.84,2180.98,2285.01,2094.7,2076.4,1888.01,1919.02,1760.61,1746.22,1845.98,1737.51,1826.84,1702.59,1701.66,1592.47,1618.85,1506.74,1580.24,1697.6,1822.09,1822.09,1818.81,1775.89,1858.96,1687.57,1714.66,1719.02,1740.47,1724.92,1671.12,1552.43,1589.52,1676.66,1533.46,1559.8,1559.8,1705.71,1698.87,1691.56,1768.1,1762.44,1674.24,1644.21,1615.3,1635.38,1635.38,1677.14,1667.55,1759.73,1804.49,1686.33,1677.16,1705.73,1714.9,1727.51,1730.97,1766.83,1781,1955.19,1959.06,1931.64,1862.75,1977.6,2021.35,2138.28,2139.19,2163.01,2212.02,2220.92,2073.66,2089.88,2038.86,2118.18,2062.58,2159.01,2225.86,2206.02,2187.55,2179.44,2134.8,2086.21,2133.27,2137.9,2130.51,2073.09,2049.56,1998.32,1983.28,1994.44,1944.42,1944.42,1974.72,2041.5,2081.51,2156.49,2190.6,2102.16,2177.57,2185.78,2182.9,2224.06,2221.61,2164.55,2076.69,1981.27,1986.16,2036.03,2071.07,1930.03,1908.73,1744.3,1794.96,1732.86,1713.58,1605.21,1604.41,1557.93,1563.25,1595.49,1475.1,1578.44,1584.48,1597.79,1491.58,1543.1,1520.15,1600.53,1616.5,1619.74,1644.42,1637.37,1639.39,1546.99,1549.36,1492.95,1418.18,1376.59,1277.93,1372.42,1410.19,1374.07,1399.04,1345.07,1318.09,1296.64,1207.99,1222.67,1318.3,1318.3,1315.86,1316.29,1301.25,1401.06,1401.06,1402.21,1312.9,1293.98,1252.39,1248.07,1288.44,1207.63,1158.19,1128.33,1134.59,1081.05,1078.46,991.6,989.95,902.01,886.18,886.18,785.08,811.06,876.61,886.4,886.4,777.88,817.75,794,813.58,861.86,855.24,886.69,889.13,880.79,880.79,946.2,926.7,915.11,960.09,1034.42,1035.43,1039.31,1153.3,1280.16,1199.28,1246.49,1305.42,1354.79,1367.09,1401.49,1416.24,1448.48,1491.87,1416.81,1400.62,1505.76,1541.66,1453.87,1498.99,1498.99,1420.27,1445.38,1454.09,1416.74,1494.1,1480.28,1459.13,1373.71,1423.29,1394.65,1350.76,1309.67,1244.33,1248.07,1255.55,1318.73,1298.51,1324.99,1296.21,1318.66,1421.78,1375.51,1383.21,1370.18,1380.26,1361.41,1395.15,1405.23,1492.88,1401.56,1385.8,1335,1331.69,1331.69,1327.73,1344.14,1299.16,1337.73,1331.25,1345.93,1326.29,1299.52,1172.87,1187.91,1169.7,1156.18,1106.38,1152.72,1182.37,1164.52,1153.59,1155.74,1159.99,1223.75,1236.2,1217.2,1212.81,1238.28,1208.78,1197.05,1198.27,1251.09,1272.9,1296.28,1359.1,1336.8,1316.14,1327.44,1390.05,1390.05,1447.54,1467.47,1493.31,1539.72,1565.92,1592.54,1616,1690.05,1758.7,1797.77,1861.67,1847.85,1841.45,1874.84,1874.84,1974.93,1867.07,1904.13,1846.49,1734.59,1800.5,1843.9,1852.96,1883.69,2013.58,2013.58,2032.72,1989.97,1974.79,1940.11,1941.4,1957.23,1999.76,2024.8,2089.57,2110.87,2095.9,1891.82,1871.1,1936.15,1908.95,1902.25,1840.08,1917.29,1924.42,1878.65,1828.57,1866.06,1826.77,1809.43,1796.83,1742.79,1765.46,1746.1,1725.31,1676.37,1623.41,1577.5,1550.66,1664.28,1678.03,1704.44,1655.36,1716.89,1718.54,1850.66,1848.64,1857.14,1763.08,1763.08,1845.69,1812.81,1809.71,1788.2,1968.67,1924.78,1952.27,1986.38,1974.5,1908.95,1917.73,1889.59,1840.01,1762.15,1777.33,1756.68,1730.63,1772.94,1800.58,1810.51,1774.02,1879.3,1871.31,1874.77,1868.58,1897,1892.47,1862.82,1807.05,1827.2,1833.89,1746.32,1583.91,1525.47,1526.12,1558.07,1528.57,1480.64,1491.72,1420.2,1445.24,1479.92,1572.39,1582.83,1577.86,1598.8,1598.3,1511.01,1544.61,1609.81,1708.4,1747.47,1680.91,1686.02,1695.37,1735.67,1685.37,1685.37,1694.29,1698.82,1775.39,1756.82,1727.61,1718.61,1695.23,1717.82,1722.5,1746.03,1754.67,1725.16,1705.52,1721.92,1806.55,1824.18,1813.96,1850.95,1778.41,1831.37,1817.27,1817.27,1846.56,1881.31,1821.88,1788.05,1787.62,1715.88,1712.14,1708.97,1730.27,1690.77,1683.43,1635.07,1575.13,1575.13,1582.47,1551.09,1524.68,1526.91,1502.52,1504.97,1495.54,1314.2,1318.66,1373.93,1378.68,1347.73,1359.03,1352.19,1302.9,1331.97,1349.82,1364.07,1392.92,1353.78,1324.2,1357.95,1442.43,1438.83,1438.83,1394.29,1401.56,1420.56,1381.41,1434.88,1437.25,1453.87,1452.72,1458.19,1353.85,1300.6,1270.38,1285.56,1261.74,1279.23,1277.57,1219.57,1169.35,1177.04,1250.66,1232.81,1264.04,1243.61,1229.29,1242.24,1278.51,1294.05,1264.98,1264.98,1260.88,1199.06,1211.66,1231.3,1186.62,1244.76,1272.82,1235.98,1256.42,1230.87,1162.01,1130.56,1118.61,1078.89,1058.17,1022.19,1041.11,1166.68,1224.61,1211.01,1396.38,1318.88,1295.2,1295.35,1303.84,1329.53,1279.52,1257.28,1237.49,1212.31,1236.92,1277.64,1252.03,1258.14,1277,1258.93,1342.77,1296.07,1250.23,1289.81,1289.81,1271.89,1267.86,1286.57,1281.46,1268.58,1257.64,1259.29,1280.45,1277.14,1250.59,1228.06,1275.77,1313.05,1280.95,1348.81,1330.25,1330.25,1306.57,1316.93,1313.84,1348.17,1413.07,1420.63,1423.94,1510.15,1664.14,1773.02,1773.02,1809.93,1820.15,1887.72,1894.41,1734.44,1786.26,1817.99,1846.2,1788.2,1793.45,1721.28,1809.86,1772.94,1554.26,1584.91,1581.67,1670.18,1601.97,1669.97,1560.52,1494.39,1431.13,1443.8,1379.9,1430.85,1439.19,1421.13,1495.54,1449.12,1540.95,1555.19,1602.69,1591.03,1606.64,1515.9,1585.42,1534.25,1505.47,1480.57,1484.38,1540.73,1540.73,1515.47,1578.87,1656.3,1516.41,1556.27,1627.51,1641.62,1653.71,1657.16,1631.9,1639.75,1634.92,1755.24,1714.44,1798.99,1829.72,1849.51,1829.36,1874.26,1882.68,1856.7,1791.94,1731.78,1799.57,1733.01,1759.41,1734.59,1718.18,1567.28,1577.07,1580.02,1592.68,1589.52,1588.15,1574.84,1568.51,1537.42,1874.41,1937.08,1889.01,1867.5,1853.32,1797.91,1791.65,1747.47,1809.35,2076.25,2136.56,2311.49,2518.59,2363.8,2376.4,2239.24,2307.89,2437.56,2489.81,2461.24,2444.04,2537.01,2436.48,2433.89,2395.47,2395.47,2483.76,2569.61,2528.81,2575.65,2658.84,2800.82,2804.92,2885.51,3056.63,3008.64,3139.1,3331.88,3453.06,3167.16,3138.67,3029.94,3098.58,3326.55,3326.55,3267.91,3106.21,3003.67,2906.02,2729.29,2953.51,2957.9,2837.8,2841.98,2841.98,2840.54,2902.21,2852.19,3081.46,2977.84,3069.08,3069.08,3051.6,2987.12,2967.47,2925.74,2857.88,2864.64,2799.95,2880.4,2911.49,2760.95,2822.33,2721.3,2693.6,2602.21,2523.84,2363.88,2421.52,2561.33,2560.61,2560.61,2548.16,2594.58,2550.25,2430.8,2378.48,2178.94,2092.59,2028.9,2108.28,2048.33,1957.59,2008.4,1895.78,1890.17,1598.58,1659.25,1785.25,1731.93,1798.85,1712.71,1621.32,1697.24,1700.12,1789.71,2003.29,2073.45,1957.74,1965.44,1896.5,1864.91,1931.83,2034.73,1923.34,1722.93,1678.75,1596.5,1958.74,1816.26,1815.62,1815.9,1828.57,1738.19,1736.89,1736.89,1637.08,1712.43,1804.32,1867.43,2050.49,2057.18,2101.44,2030.42,2018.61,2066.75,2016.74,1981.41,1987.67,2049.56,2146.27,2291.05,2403.96,2501.89,2466.92,2518.45,2461.67,2474.12,2407.92,2454.11,2441.88,2441.88,2611.35,2568.24,2579.25,2493.12,2465.99,2477.36,2389.42,2048.69,2123.82,2220.53,2346.53,2348.98,2296.31,2340.92,2368.41,2276.45,2317.46,2317.46,2318.25,2509.09,2450.01,2357.04,2344.3,2328.83,2285.87,2163.9,2271.41,2269.25,2269.25,2115.18,2143.03,2129.14,2229.82,2256.01,2280.4,2236.36,2314.73,2298.46,2372.15,2363.8,2389.85,2393.09,2196.93,2274.36,2342.94,2311.35,2295.8,2218.3,2177.72,2225.43,2221.54,2302.06,2319.05,2372.15,2439.65,2452.67,2442.17,2414.82,2378.7,2411.8,2369.7,2330.77,2303.5,2446.7,2494.12,2530.61,2515.71,2489.66,2402.52,2402.52,2370.06,2404.1,2436.05,2524.63,2492.68,2496.79,2502.69,2653.95,2849.17,2950.64,3033.96,3064.48,2999.64,3065.99,3124.56,3064.4,3186.3,3046.7,3169.11,3189.33,3200.19,3306.26,3137.44,3093.04,3261.57,3116.5,3156.8,3134.13,2975.46,3136.72,3088.8,3131.33,3085.27,3161.26,3219.69,3184.94,3158.82,3230.85,3121.04,3255.6,3314.1,3321.01,3166.95,3285.39,3370.38,3196.88,3325.04,3208.76,3090.81,3203.86,3163.49,3098.58,2892.71,2909.69,2942.58,2887.38,2907.1,2844.06,2814.27,3006.33,3017.99,3069.66,3069.66,3095.49,3095.27,3088.8,3214.73,3270.78,3274.17,3163.2,3203.43,3248.62,3215.81,3302.66,3420.32,3525.16,3362.39,3478.32,3462.7,3516.89,3494.08,3492.92,3492.92,3419.45,3307.56,3270.06,3236.17,3152.34,3250.2,3115.57,3104.41,3136,3202.28,3230.7,3218.04,3160.47,3155.94,3148.24,3148.24,3016.91,3104.63,3233.58,3231.42,3131.69,3100.74,3104.77,2997.55,3097.22,3035.33,3036.41,2921.64,2858.31,2958.34,3003.02,3059.8,3081.82,3001.22,3003.89,3003.89,2954.88,2959.85,2962.65,2963.44,2877.16,2945.89,3003.6,2940.13,2896.45,2902.28,2823.91,2921.13,2918.33,2854.86,2868.89,2872.92,2934.66,2842.48,2815.06,2846.44,2873.13,2826.43,2736.63,2647.83,2740.59,2756.27,2777.28,2677.69,2603.72,2556.58,2675.1,2743.54,2594.79,2594.79,2538.88,2494.48,2470.02,2487.07,2511.03,2536,2620.77,2820.46,2798.51,2882.85,2824.42,2780.67,2788.51,2689.28,2707.84,2724.9,2705.83,2682.66,2746.2,2812.33,2824.49,2801.89,2869.25,2963.23,3082.39,3202.21,3119.09,3204.15,3189.97,3038.43,2950.28,2907.96,3002.59,3006.84,3065.56,3065.56,3120.1,3168.82,3181.34,3135.93,2992.66,3049.22,3048.93,3011.15,2813.62,2942.79,2854.5,2745.91,2872.27,2924.66,2958.62,2911.92,2852.34,2881.91,2881.91,2914.73,2746.05,2702.3,2699.35,2732.38,2963.59,3026.63,3060.45,2831.25,2831.25,3020.65,2899.26,2835.64,2925.52,2934.23,2840.68,2850.9,2838.52,2814.06,2740.51,2659.41,2726.77,2691.36,2300.48,2252.55,2225.14,2212.33,2146.7,2222.48,2239.46,2317.68,2355.6,2313.86,2299.33,2364.45,2381,2394.89,2356.75,2446.34,2462.96,2441.59,2424.11,2526.65,2483.55,2611.13,2511.03,2520.39,2488.51,2553.2,2509.59,2647.76,2562.41,2569.03,2708.35,2547.95,2547.95,2649.27,2646.75,2616.17,2629.7,2583.14,2565.94,2576.73,2635.16,2621.28,2700.65,2726.55,2735.33,2719.65,2677.69,2572.2,2539.03,2553.2,2548.16,2666.75,2725.33,2739.36,2718.71,2698.49,2753.9,2720.29,2700.14,2642.07,2608.11,2552.55,2648.55,2689.21,2781.03,2695.47,2678.48,2818.09,2932.07,2908.76,2902.13,2877.02,2905.88,2867.59,2771.82,2473.18,2577.74,2720.44,2732.89,2812.47,2860.04,2808.01,2732.6,2735.26,2761.24,2694.24,2488.51,2773.76,2768.15,2735.48,2735.48,2878.39,2977.19,3054.4,3055.34,3056.56,2955.03,2648.98,2624.37,2511.54,2503.26,2512.62,2609.04,2635.02,2616.17,2705.9,2830.39,2817.51],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26,1925.89,2050.53,2150.11,2179.37]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
