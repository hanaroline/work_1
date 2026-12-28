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
  "updatedAt": "2026-12-28T07:58:59.749Z",
  "checkedAt": "2026-12-28T07:58:59.749Z",
  "checkedCount": 39,
  "source": "live",
  "sourceNote": "미래에셋증권 홈페이지 ELS/DLS 캘린더 (청약 진행중)",
  "sourceNoteEn": "Mirae Asset Securities ELS/DLS calendar — currently on offer",
  "products": [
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
    },
    {
      "code": "KR6MD0009A45",
      "name": "미래에셋증권(ELS)38404e",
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-80-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009A11",
      "name": "미래에셋증권(ELS)38401e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 24.6,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099X7",
      "name": "미래에셋증권(ELS)38397",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 23,
      "rateBasis": "annual",
      "maxLossRate": -100,
      "maturityMonths": 36,
      "schedule": [
        {
          "months": 3,
          "barrier": 85
        },
        {
          "months": 6,
          "barrier": 85
        },
        {
          "months": 9,
          "barrier": 85
        },
        {
          "months": 12,
          "barrier": 85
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
          "barrier": 80
        },
        {
          "months": 24,
          "barrier": 80
        },
        {
          "months": 27,
          "barrier": 80
        },
        {
          "months": 30,
          "barrier": 75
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
      "knockIn": 35,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85-80-80-80-75-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009A37",
      "name": "미래에셋증권(ELS)38403e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "어플라이드 머티어리얼즈",
        "AMD"
      ],
      "couponRate": 23,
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
      "status": "진행중",
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009A29",
      "name": "미래에셋증권(ELS)38402e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "팔란티어 테크",
        "AMD"
      ],
      "couponRate": 22.5,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 75-75-75-75-70-70, KI 25",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099W9",
      "name": "미래에셋증권(ELS)38396",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 20.8,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009A03",
      "name": "미래에셋증권(ELS)38400e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "SK하이닉스"
      ],
      "couponRate": 20.2,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099V1",
      "name": "미래에셋증권(ELS)38395",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "삼성전자"
      ],
      "couponRate": 17.4,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099T5",
      "name": "미래에셋증권(ELS)38394",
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099Q1",
      "name": "미래에셋증권(ELS)38393",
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
      "status": "진행중",
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099P3",
      "name": "미래에셋증권(ELS)38392",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 12,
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
      "status": "진행중",
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099N8",
      "name": "미래에셋증권(ELS)38391",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 11.9,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 85-85-85-80-75-70, KI 40",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099Z2",
      "name": "미래에셋증권(ELS)38399e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 11.7,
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
      "status": "진행중",
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-90-90-90-85-85-85-85-80-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099Y5",
      "name": "미래에셋증권(ELS)38398e",
      "type": "ELS",
      "shape": "스텝다운 노낙인",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "KOSPI200"
      ],
      "couponRate": 11.6,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-75-75-70-65-60, KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099M0",
      "name": "미래에셋증권(ELS)38390",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 11.4,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099L2",
      "name": "미래에셋증권(ELS)38389",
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099K4",
      "name": "미래에셋증권(ELS)38388",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 9,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00099J6",
      "name": "미래에셋증권(ELS)38387",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "S&P500"
      ],
      "couponRate": 8.9,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009A60",
      "name": "미래에셋증권(ELB)4157",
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
          "barrier": 80
        },
        {
          "months": 12,
          "barrier": 80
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
          "barrier": 80
        },
        {
          "months": 36,
          "barrier": 80
        }
      ],
      "knockIn": null,
      "principalProtection": 100,
      "riskGrade": 5,
      "riskLabel": "낮은위험",
      "riskCode": "15",
      "status": "진행중",
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-80-80-80-80(월지급배리어:75), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009A52",
      "name": "미래에셋증권(ELB)4156",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 6.3,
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
      "offerStart": "2026-12-28",
      "offerEnd": "2027-01-06",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    }
  ],
  "history": {"updatedAt":"2026-12-28T07:59:01.798Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216,20261217,20261218,20261221,20261222,20261223,20261224,20261225,20261228],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,95.69,96.02,93.95,93.95,94.7,94.7,93.12,93.79,95.19,94.78,92.79,89.15,87.66,87.66,81.36,81.86,80.94,80.78,82.1,86.5,85.75,87.16,88.4,87.9,85.92,99.92,101.74,101.41,112.92,110.11,112.34,111.18,112.51,111.76,109.86,110.19,107.46,108.78,108.78,115.99,118.31,118.64,116.98,125.93,119.8,123.94,115.16,107.95,108.04,108.12,109.53,110.44,115.24,118.31,116.82,115.82,113.09,111.76,119.3,114.5,116.82,114.25,113.5,113.5,113.42,113.59,116.4,120.55,121.29,117.32,117.4,109.94,112.01,108.53,108.53,105.72,101.99,101.99,105.97,107.29,106.38,108.62,107.71,108.78,111.76,111.1,112.84,110.19,112.84,85.5,86.08,83.68,84.42,83.18,84.34,89.4,91.71,93.29,94.61,105.63,92.79,93.45,94.53,91.47,90.22,90.22,90.97,91.14,91.14,92.13,92.71,90.56,90.31,93.12,99.67,102.57,106.88,101.74,100.17,99.09,97.51,95.28,94.78,98.84,104.72,115.82,119.14,117.4,116.65,111.02,109.61,104.39,103.4,100.66,100.66,109.28,107.87,110.69,114.42,115.08,118.39,112.1,115.33,114.33,111.68,112.26,114.33,115,117.32,116.9,122.29,116.98,115.58,112.76,113.59,110.77,109.69,108.7,111.27,108.62,106.3,100.41,101.33,105.72,107.87,104.64,102.24,102.49,99.83,100.83,103.4,103.56,102.98,101.33,100.66,104.97,107.71,109.28,109.28,107.04,106.55,104.64,101.49,103.98,101.91,101.24,101.57,103.73,108.37,108.7,113.84,111.1,110.19,104.47,103.15,105.55,105.55,105.63,105.3,111.18,110.27,110.52,109.61,111.6,113.5,115,117.65,117.81,118.14,117.32,116.57,115.58,114.42,116.82,118.06,102.15,99.5,98.09,90.22,91.05,89.48,89.89,92.13,98.84,99.83,97.02,92.13,93.29,91.88,92.13,91.71,93.21,94.28,93.95,94.45,94.2,94.2,94.28,95.69,92.54,89.73,90.22,88.9,83.1,82.1,82.85,83.18,82.35,84.18,82.02,83.76,83.93,85.25,90.97,90.72,90.97,90.22,87.32,87.32,86.66,87.24,87.41,85.17,90.97,95.69,100.41,98.43,101.74,97.93,99.09,100.58,99.59,99.59,98.67,100.91,103.31,104.31,104.81,107.21,105.3,102.82,107.29,110.36,106.63,113.84,109.78,103.15,95.86,96.52,96.11,92.96,93.7,96.77,97.6,101.08,100.99,97.93,97.93,99.59,97.1,98.09,100,102.9,103.81,100.33,98.59,97.85,98.67,97.43,101.41,99.17,96.93,95.44,96.44,94.12,94.95,95.03,94.7,92.05,93.29,90.39,88.07,86.5,82.85,81.28,83.26,83.26,78.96,79.12,80.94,83.02,79.62,78.96,82.68,81.36,83.51,82.27,83.6,87.16,85.83,83.76,82.77,83.18,83.6,80.45,91.47,92.05,90.14,92.21,90.89,90.56,93.45,96.02,96.19,99.01,100.5,99.01,101.33,103.15,106.21,106.21,107.71,107.62,107.54,108.53,111.1,112.18,112.18,110.69,114.5,113.75,119.3,123.03,123.03,129.83,123.36,126.35,130.32,131.32,135.21,134.63,135.38,141.76,138.28,136.87,129.66,130.9,125.19,128.42,124.03,126.84,124.19,125.6,124.28,124.28,128.42,135.54,137.61,137.12,134.8,137.2,134.8,137.37,139.77,139.6,138.44,136.7,138.03,134.13,132.97,152.03,156.92,160.89,151.86,153.11,155.68,153.19,160.98,162.05,162.22,158.24,157.91,163.46,165.87,163.21,160.15,163.79,165.53,169.01,173.16,184.67,198.67,209.28,207.54,208.78,206.21,208.53,208.53,232.48,236.21,230.65,226.84,247.64,249.38,266.86,252.53,271.09,268.68,264.54,258.57,258.33,257,270.17,269.84,266.69,270.01,255.92,260.31,240.43,235.54,230.16,226.59,219.22,225.68,207.13,209.61,218.23,217.56,233.47,226.18,220.55,196.02,207.37,207.87,188.82,159.65,146.06,139.6,142.5,150.87,167.52,167.61,164.87,171.33,180.94,175.64,174.23,157.66,162.47,172.41,178.04,171.17,158.33,159.15,155.18,155.18,160.56,166.36,174.4,176.8,177.55,176.47,196.44,174.98,174.98,176.47,161.23,165.62,165.53,169.68,164.54,164.87,156.01,161.56,150.46,148.63,140.27,137.95,137.95,148.3,144.9,147.64,152.94,156.01,141.26,157.42,170.42,171.91,167.27,163.55,167.94,167.61,168.85,163.46,167.77,172.08,172.08,163.71,164.04,172.74,181.69,167.19,159.49,191.3,202.24,203.07,199.92,193.12,192.71,187.82,190.97,190.22,189.06,189.31,191.63,196.19,196.19,198.43,198.43,198.18,201.82,204.72,200.58,194.53,194.95,196.19,193.62,194.7,185.67,182.93,182.35,190.22,194.61,193.7,189.06,192.96,192.63,215.41,212.92,231.07,218.48,215.16,212.84,206.21,207.62,211.43,218.39,221.62,240.43,241.01,240.1,236.37,225.68,230.57,230.24,230.74,226.43,231.4,227.75,229.33,229.33,233.47,231.73,235.79,229.16,230.99,229.41,228.91,222.12,234.38,233.8,227.17,220.88,224.44,225.43,231.65,217.4,226.35,228.5,232.06,227.84,221.04,226.59,227.09,218.39,219.06,219.06,240.68,232.73,232.23,227.09,228.5,244.99,244.41,263.63,268.52,275.31,268.52,266.61,260.07,251.53,241.92,252.28,252.69,248.63,241.09,242.42,239.11,247.89,254.68,251.62,258.49,258.82,258.41,258.41,260.98,265.45,274.65,279.95,273.9,275.14,284.92,280.45,278.38,273.41,269.35,272.16,277.46,282.6,278.96,281.86,277.38,280.61,252.28,247.39,243.91,231.9,239.11,241.84,281.03,283.26,268.68,266.03,250.54,245.82,258.33,260.81,254.52,262.63,264.29,244.74,250.87,250.21,255.01,260.56,260.56,260.56,256.01,256.42,260.98,253.19,252.69,250.46,246.56,250.29,254.27,255.43,256.75,252.03,250.95,248.96,253.85,244.57,244.74,244.16,237.95,240.18,238.28,234.55,237.61,240.35,239.69,233.89,235.79,235.13,246.48,252.94,254.52,255.26,258,256.59,265.37,261.06,259.82,262.8,271,279.12,273.65,274.48,281.11,289.06,300.66,299.5,297.68,300.58,300.66,300.83,304.14,310.85,317.73,319.47,330.41,342.09,339.52,327.42,324.36,329.66,323.03,326.51,326.51,324.36,320.88,322.29,328.83,328.25,328.33,322.54,326.76,327.01,352.86,340.93,350.87,354.35,350.46,354.85,365.78,376.64,385.58,385.58,386.33,382.6,377.13,379.95,406.79,402.65,400.91,399.75,396.27,405.72,399.09,403.89,399.42,402.24,412.34,421.96,421.96,422.95,426.1,428.42,417.15,408.12,418.64,393.62,404.14,389.4,397.85,409.69,412.92,408.62,412.01,432.97,445.73,446.48,451.78,458.24,458.24,471.33,487.99,474.48,441.43,406.96,394.12,393.45,364.62,376.8,393.21,387.32,415.16,398.59,402.57,358.49,375.97,378.62,323.2,363.71,320.71,346.98,324.11,329.91,328.17,344.99,382.93,369.76,393.54,385.92,396.52,376.8,361.72,368.6,352.86,393.7,394.03,404.23,400.83,400.83,422.04,455.1,455.59,471.83,468.93,472,438.44,463.3,463.13,465.45,468.02,459.9,444.57,434.05,413.26,435.46,432.39,432.15,430.41,440.68,461.81,445.4,432.31,451.62,449.05,452.28,459.57,467.19,452.78,457.08,457.08,440.68,436.95,428.67,445.73,444.32,443.58,436.87,436.04,439.93,438.86,467.19,475.89,437.7,443.25,453.02,451.2,451.95,447.72,449.3,453.69,447.31,434.05,430.24,415.08,416.57,435.87,435.63,433.64,433.64,442.42,438.53,442.67,474.4,462.97,443.99,453.36,458.49,455.01,456.01,476.06,472.25,511.93,493.54,574.98,571.42,560.15,630.41,647.89,641.51,643.5,704.56,706.79,718.39,702.98,681.36,636.95,684.42,678.04,673.57,682.85,676.55,671.83,685.75,694.37,688.32,715.41,712.68,694.28,708.78,752.44,763.71,747.47,683.84,679.45,679.45,651.95,678.62,654.35,632.48,645.4,653.94,635.13,634.22,620.8,645.73,643.74,619.14,628.17,646.73,658.49,677.46,679.29,703.07,677.71,713.75,699.92,718.23,716.74,688.48,698.34,706.55,697.68,688.73,689.06,679.37,675.72,656.17,658,679.04,681.28,653.52,632.97,646.4,623.78,618.89,634.47,673.99,687.66,711.52,688.65,646.15,673.41,678.04,674.65,693.7,690.64,683.84,708.7,701.24,706.79,704.81,718.39,718.39,722.37,767.69,767.44,776.64,764.79,779.12,779.37,769.84,744.24,759.4,759.32,785.25,804.64,802.4,802.32,794.7,772.41,771.83,758.49,760.65,760.65,758.91,750.79,764.62,759.82,764.71,768.6,748.38,788.4,783.6,805.72,790.06,760.4,752.2,730.82,730.82,741.09,735.29,758.33,768.77,779.87,784.67,736.04,725.1,709.53,726.26,736.21,728.17,727.75,728.25,757.83,753.19,765.12,767.69,776.88,776.88,757.75,745.15,734.38,742.17,707.29,702.07,720.3,682.85,700.17,715.74,697.02,669.93,644.16,650.54,612.76,650.62,642.25,672.99,671.5,683.51,685.58,684.59,647.22,655.01,665.29,649.38,633.64,631.48,641.34,639.11,629.66,650.37,671.83,671.83,674.65,674.73,681.03,690.56,685.67,651.04,664.37,650.79,687.74,680.61,672,656.75,676.14,655.01,685.67,707.62,705.97,696.11,695.19,676.22,650.79,651.28,644.82,645.32,652.94,629.58,636.54,618.39,605.55,617.98,618.48,616.74,631.57,646.73,639.35,641.59,645.07,649.05,649.71,663.46,663.46,669.51,679.12,665.12,675.89,673.99,670.17,662.47,675.72,673.65,675.64,666.69,663.71,700.58,701.33,684.26,692.46,694.45,713.34,709.36,721.46,741.67,778.21,773.07,784.59,784.59,782.68,750.12,743.5,753.11,752.36,747.8,737.78,720.22,711.6,717.32,721.71,740.76,755.68,763.46,760.73,754.18,811.35,852.94,879.78,900,932.56,984.01,930.82,912.26,891.3,882.19,892.13,882.35,915.91,890.47,891.14,857,859.15,867.03,901.16,891.88,897.27,888.73,922.95,922.29,917.32,911.27,904.72,910.69,910.69,904.31,879.62,879.45,871.58,868.27,875.97,874.9,880.03,860.65,841.34,851.86,864.79,879.45,876.55,896.11,841.09,831.4,852.53,848.8,831.32,843.5,858.66,881.94,870.42,867.27,870.26,904.39,927.84,928.91,964.62,963.79,964.29,988.65,992.71,1013.75,1018.48,1013.09,1003.81,996.11,1037.53,1057.42,1081.44,1139.19,1129.58,1244.08,1233.8,1158.82,1209.69,1225.27,1213.67,1263.05,1253.85,1284.34,1287.57,1263.63,1242.09,1307.37,1307.37,1282.6,1341.43,1312.1,1235.38,1248.38,1193.12,1152.11,1200.08,1203.31,1144.16,1147.89,1108.53,1123.45,1213.75,1148.63,1141.26,1125.1,1195.11,1192.05,1210.77,1210.77,1278.87,1268.85,1228.33,1202.57,1192.21,1244.74,1196.52,1128,1128.67,1093.62,1093.62,1137.61,1138.94,1099.75,1134.05,1134.05,1093.04,1062.72,1009.86,984.34,965.45,920.71,917.23,850.04,871.91,946.56,967.52,1017.07,994.86,1024.03,1024.61,1062.39,1100.66,1042,937.7,946.73,1006.38,975.06,930.99,943.08,943.08,958.16,909.36,966.11,1002.98,1021.87,943.08,979.95,927.75,898.18,852.94,874.32,920.05,882.02,864.04,847.14,905.8,955.84,925.35,940.02,960.4,950.95,943.83,998.59,991.47,996.19,1020.96,987.74,905.88,896.35,915.74,885,858.91,859.32,836.79,806.71,787.9,809.78,771,771,777.88,803.07,778.96,744.41,730.24,751.37,705.55,703.48,742.67,708.53,744.32,755.01,823.7,777.71,789.89,715.49,735.13,728.42,721.29,788.07,780.78,848.96,797.68,800.91,774.65,787.66,755.26,767.61,818.14,847.22,847.22,843.91,838.61,899.67,880.7,875.31,872.25,844.24,818.56,785.58,720.71,720.71,739.85,679.78,675.81,675.81,694.2,693.87,682.93,721.46,713.84,669.26,646.15,633.55,610.36,610.36,623.03,624.28,657,657.42,637.53,632.64,642.25,651.2,672,674.65,711.52,740.93,754.68,729.91,725.27,706.3,744.16,759.49,782.68,801.82,822.62,812.68,860.89,847.64,829.08,791.55,820.63,812.92,835.38,836.87,830.16,814.17,832.15,794.95,769.18,766.28,768.27,805.14,755.43,733.14,720.3,703.15,682.1,664.79,664.79,652.2,659.57,685.83,707.95,701.24,638.19,641.67,635.13,633.89,636.04,623.45,617.07,575.81,563.05,549.3,556.5,566.36,531.4,524.94,547.72,562.55,562.88,562.14,484.18,478.96,477.46,479.29,488.32,463.46,480.2,479.87,474.15,478.62,487.32,486.33,509.28,494.86,485.5,513.75,497.6,494.28,485.75,498.01,515.24,522.62,529,496.44,567.27,599.59,609.2,632.73,602.32,612.26,609.53,600.33,623.45,632.97,632.97,622.54,606.38,608.04,643.16,641.92,621.21,609.94,582.19,581.11,583.84,568.27,585.5,593.62,571.09,551.2,541.92,535.13,538.94,560.73,529.08,534.55,534.55,524.19,518.39,537.03,536.62,536.62,530.41,535.71,516.4,529.91,557.08,563.79,572.16,586.58,588.24,588.24,593.12,584.34,560.98,580.53,634.05,618.89,620.63,622.7,624.69,600.25,622.62,701.24,731.65,713.26,693.29,711.76,701.66,689.4,675.06,688.73,712.1,705.72,663.46,650.37,650.37,636.04,634.71,660.73,646.98,652.61,651.04,648.63,666.45,675.39,672.41,680.28,707.29,696.19,684.92,679.45,724.52,743,800.33,810.6,802.07,794.78,808.45,830.82,811.52,800.41,783.43,796.11,810.94,812.01,800,794.28,766.86,766.11,766.11,791.05,779.04,764.95,762.97,760.15,744.57,743.83,745.15,746.56,732.64,725.52,694.28,712.01,724.44,740.43,743.08,744.9,676.22,717.56,744.32,787.41,787.57,803.81,804.47,789.23,806.96,840.76,859.57,894.2,876.72,894.78,895.77,897.02,997.1,1052.44,1052.44,1037.86,979.37,989.81,976.47,977.05,1029.25,976.22,1002.9,1034.96,1070.34,1031.73,1054.93,1029.33,994.86,994.86,985.34,928.83,917.15,911.43,890.72,914.58,912.76,921.62,943.74,959.57,959.57,944.08,940.18,937.61,941.01,922.29,949.3,960.4,960.56,980.28,977.05,964.62,913.42,919.22,916.4,936.21,912.1,920.46,935.87,947.8,974.32,905.97,937.45,959.57,967.77,938.11,915.24,913.26,891.22,927.75,922.54,888.07,865.29,873.65,896.6,875.39,906.63,843.41,847.14,850.12,877.55,883.1,875.89,906.79,906.79,917.81,905.39,883.1,878.96,872.58,872.49,892.38,883.43,840.85,848.14,841.84,831.32,796.27,797.02,806.79,795.03,812.51,851.37,851.86,855.59,829.16,862.22,852.61,888.48,886.25,903.15,897.35,901.33,870.67,882.02,871.09,846.48,848.38,843.5,828.58,842.34,795.86,776.06,798.92,796.85,816.07,895.11,893.37,929.99,925.85,939.93,941.09,940.27,982.52,967.61,993.21,977.63,992.79,999.34,1006.88,987.24,1015,1015,1013.34,1016.16,1010.85,1026.1,1003.81,1005.72,982.35,980.78,967.85,1063.55,1068.1,1113.59,1140.1,1144.9,1143.33,1152.86,1150.79,1161.14,1122.37,1159.15,1156.59,1156.59,1188.15,1210.19,1232.48,1221.29,1148.14,1121.13,1126.84,1148.14,1211.1,1236.62,1230.65,1226.35,1214.25,1214.25,1315.16,1327.01,1347.72,1443.5,1393.37,1395.36,1477.13,1494.03,1468.52,1473.32,1425.52,1389.31,1412.43,1471.91,1443.5,1390.89,1416.24,1403.07,1429,1424.28,1421.21,1480.53,1464.46,1440.51,1440.51,1372.74,1361.14,1506.71,1462.47,1458.24,1474.73,1462.63,1595.11,1678.87,1701.41,1699.5,1745.07,1751.28,1718.23,1643.66,1679.87,1613.84,1549.79,1582.93,1579.54,1503.07,1489.06,1480.36,1488.4,1479.95,1473.65,1487.9,1495.36,1495.36,1518.97,1480.53,1497.68,1373.9,1411.93,1407.62,1414.91,1384.76,1412.59,1352.78,1328.25,1354.27,1276.06,1284.84,1214.91,1231.48,1261.56,1257.17,1273.9,1304.06,1327.26,1312.18,1195.28,1210.94,1247.72,1290.64,1279.45,1272.74,1262.55,1258.66,1247.39,1268.93,1322.87,1347.31,1362.63,1378.04,1364.21,1371.33,1329.16,1378.29,1378.29,1421.79,1368.19,1381.52,1382.77,1355.01,1325.52,1376.72,1381.77,1390.8,1328.42,1316.98,1327.59,1324.77,1322.54,1312.34,1281.11,1281.11,1340.35,1335.79,1327.67,1327.67,1305.22,1321.21,1343.91,1306.46,1361.31,1357.91,1357.91,1424.19,1480.45,1467.27,1524.11,1507.37,1504.64,1489.89,1471,1320.88,1290.56,1255.84,1291.38,1275.89,1198.26,1145.98,1159.82,1157.83,1146.98,1197.02,1098.09,1097.76,1116.98,1078.54,1066.03,1129.41,1112.43,1133.14,1169.26,1166.11,1220.88,1230.82,1286.5,1295.77,1307.46,1256.84,1284.01,1242.67,1246.89,1212.59,1205.39,1230.82,1230.82,1134.55,1167.11,1155.26,1113.09,1144.57,1183.43,1241.59,1249.13,1261.89,1259.98,1249.54,1228.58,1298.59,1292.05,1298.67,1311.68,1342.34,1387.66,1361.64,1359.4,1323.53,1323.78,1349.21,1415.91,1416.49,1431.65,1416.9,1360.23,1390.97,1369.26,1297.76,1293.54,1294.53,1292.21,1308.2,1276.64,1266.86,1271.25,1294.37,1324.94,1377.38,1231.15,1193.62,1175.31,1165.78,1173.65,1202.15,1241.26,1225.77,1220.8,1189.98,1154.1,1150.29,1117.65,1151.04,1154.85,1140.02,1139.11,1146.23,1169.26,1141.01,1128.75,1128.75,1136.54,1176.97,1176.3,1192.96,1171.17,1148.22,1084.26,1058.33,1078.29,1082.02,1051.45,1049.63,1035.79,1005.88,984.92,987.66,1032.31,1046.31,1046.31,1036.12,1037.2,1014.42,1000.75,999.42,1038.69,1073.32,1054.93,1009.44,1009.44,961.39,972,961.81,993.87,981.28,1006.3,1006.3,1013.09,1025.27,1019.39,1017.73,952.86,945.9,972.25,984.76,960.65,946.73,990.06,928,912.68,891.14,915.33,920.46,925.6,926.35,937.03,937.03,946.81,950.21,945.9,918.31,895.69,861.31,867.77,824.44,827.34,813.84,834.71,842.34,818.97,831.07,800.58,801.66,835.05,812.84,836.54,866.53,857.58,880.12,887.66,881.86,943.25,951.2,912.92,883.6,855.18,851.2,851.53,853.02,777.13,710.52,692.96,647.97,802.32,734.88,773.82,782.93,789.48,731.48,724.94,724.94,708.86,714.66,748.88,782.68,800.75,798.59,795.86,806.55,800.75,818.56,833.39,817.07,831.48,842.58,852.03,895.77,931.73,975.31,952.69,970.75,950.62,940.43,928.42,917.23,913.92,913.92,949.13,935.05,936.45,917.4,949.71,971.91,982.44,958.49,962.63,1008.53,1021.04,1003.65,981.77,962.39,1047.14,1053.02,1050.46,1050.46,1062.47,1073.57,1146.89,1188.07,1190.39,1191.47,1175.64,1127.67,1147.64,1142.58,1142.58,1116.82,1141.84,1146.73,1194.37,1213.09,1211.6,1289.23,1326.26,1329,1300.66,1300.75,1281.86,1314.42,1343.16,1379.2,1438.77,1470.09,1487.24,1460.73,1422.54,1464.62,1444.16,1351.45,1428.33,1431.32,1427.34,1449.46,1527.92,1499.17,1470.67,1459.32,1379.87,1368.68,1356.34,1389.89,1353.44,1380.45,1384.67,1396.69,1347.39,1347.39,1344.82,1343.25,1340.43,1252.2,1254.43,1290.97,1321.79,1289.73,1313.75,1335.21,1329.41,1318.64,1308.37,1303.98,1323.86,1333.06,1332.89,1336.12,1321.13,1336.87,1340.43,1358.82,1406.21,1364.29,1687.74,1752.36,1951.62,1929.49,1780.45,1793.04,1806.88,1976.8,1943.33,1931.07,1993.04,1972.08,1907.46,1946.89,2095.44,2151.37,2137.61,2189.98,2111.35,2121.96,2151.2,2071.67,2123.7,1969.35,1934.88,2021.38,1967.85,2144.9,2054.35,2044.82,1992.71,1907.95,1852.11,1706.88,1688.32,1781.69,1707.79,1774.98,1774.98,1802.24,1820.71,1783.26,1802.82,1789.4,1805.88,1831.9,1836.12,1834.47,1834.55,1746.31,1719.8,1732.97,1641.34,1665.78,1768.27,1780.86,1780.45,1781.61,1781.61,1781.19,1786.33,1784.09,1774.32,1851.45,1831.65,1775.89,1740.02,1695.77,1683.26,1720.71,1830.74,1852.53,1888.32,1920.71,1920.71,1921.46,2069.59,2102.15,2151.45,2082.1,2088.07,2093.95,2089.31,1961.31,2040.35,2005.88,1658.58,1594.86,1726.93,1789.56,1769.43,1769.51,1706.21,1717.65,1717.65,1682.52,1658,1684.92,1658.24,1628.83,1771.67,1746.98,1687.49,1658.74,1645.57,1582.02,1674.15,1652.44,1594.28,1679.2,1683.76,1697.02,1638.28,1602.24,1628.67,1626.43,1652.53,1700.66,1668.02,1679.2,1701.49,1824.94,1688.24,1673.49,1624.19,1685.42,1741.59,1801.99,1801.99,1824.19,1835.38,1920.63,1960.56,2030.16,2044.99,2113.26,2138.53,2305.39,2306.46,2277.96,2357,2514.17,2529.66,2881.61,2772.41,2677.8,2792.96,2936.95,2987.08,2829.66,2943.33,3491.22,3384.09,3771.25,3801.08,3714.08,3690.97,3725.77,3513.67,3487.9,3430.41,3708.2,3724.86,3873.32,3873.32,4174.73,4105.55,4292.38,4275.89,4226.43,4320.96,4494.78,4334.71,3863.96,4062.39,3939.6,3748.14,4046.81,4238.36,4534.05,4202.9,4245.9,4452.11,4452.11,4570.26,4306.96,4306.05,4412.34,4321.29,4469.68,4812.84,4481.19,4290.14,4290.14,4573.74,4275.97,4286.74,4529.58,4622.12,4427.42,4541.26,4383.93,4150.29,4107.37,4172.08,4510.6,4576.06,4471.33,4324.36,4100.66,3766.53,3558.91,4021.46,3944.9,4015.24,4296.44,3993.79,4053.69,4004.64,3890.31,3929.74,4001.08,4001.74,4261.72,4192.21,4013.17,3864.29,3889.48,3920.88,3784.18,3970.01,3984.51,3949.21,3857.33,3899.92,3807.87,3786.74,3779.29,3956.67,3956.67,4190.06,4317.32,4172.33,4276.14,4087.9,4177.3,4246.06,4516.07,4638.11,5099.59,5167.94,5092.05,5213.42,5224.77,5036.21,5033.72,5068.43,5101.33,5251.95,5234.05,5380.45,5350.95,5142.34,5038.11,4923.28,5016.82,4729.25,4658.08,4380.7,4457.75,4430.32,4579.29,4208.2,4281.61,4401.66,4641.76,4792.38,4692.79,4182.27,3867.77,4009.11,4049.54,3350.46,3720.3,4213.59,4268.52,4580.78,4849.21,4424.69,4177.96,4170.75,4392.21,4052.94,3516.07,3756.92,3423.94,3363.96,3363.96,3517.32,3544.16,3841.76,3792.46,4063.21,3737.7,3551.7,3471.09,3627.59,3375.73,3482.02,3384.42,3444.82,3765.12,4201.99,4248.88,4183.43,3940.68,4039.93,3985.92,3985.92,3985.92],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100,100.14,100.15,99.93,100.51,100.51,101.25,101.33,101.3,101.44,101.07,100.98,101.04,100.39,101.54,100.63,100.34,100.61,100.5,100.78,99.97,100.23,101.59,101.38,100.9,99.66,98.68,99.54,99.38,99.97,98.91,98.83,98.9,100.12,99.9,100.95,101.07,101.52,101.13,101.06,101.17,102,101.99,101.83,100.92,101.08,101.39,103.55,103.38,103.95,103.47,103.39,103.53,104.15,104.35,104.32,103.83,104.13,105.07,105.33,104.99,104.75,104.48,105.44,105.2,104.98,105.84,106.15,106.34,106.93,106.08,106.34,106.07,106.59,106.78,106.31,105.99,105.94,105.32,105.32,105.32,104.15,104.49,105.07,105.08,109.27,109.44,109.31,108.84,108.72,108.72,109.29,109.54,110.81,111.75,111.24,111.46,111.36,110.68,111.1,111.24,111.24,109.49,108.8,109.56,109.24,109.81,109.55,109.55,109.32,109.32,108.77,108.57,108.95,109.71,109.71,108.56,108.4,108.85,109.53,108.25,108.67,108.34,107.68,108.24,109.33,108.76,108.56,108.61,108.24,108.79,108.07,107.99,106.03,105.13,106.65,106.28,106.24,105.75,105.8,106.23,105.82,107.37,107.75,107.7,107.4,106.25,106.91,106.89,105.43,105.47,106.1,106.63,106.69,105.92,105.36,105.36,105.66,105.88,107.13,107.08,107.38,105.94,104.87,104.04,105.4,105.74,106.43,105.74,105.26,104.57,105.55,105.03,105.22,105.03,104.49,103.49,103.96,104.51,105.19,104.78,104.49,104.88,105.31,105.31,106.76,107.29,107.61,107.71,107.38,107.72,107.86,107.68,108.11,108.17,108.06,108.02,108.59,108.85,109.8,110.04,110.13,109.8,110.37,110.06,110.28,109.92,110.18,110.13,110.1,110.15,110.2,110.56,110.02,110.11,110.23,110.28,109.7,111.09,111.55,111.86,112.22,112.93,112.67,112.71,112.47,111.75,111.64,110.34,109.77,109.18,108.63,108.3,108.88,108.35,108.78,109.33,108.82,109.11,109.38,108.86,109.45,109.65,109.04,107.75,109.23,109.06,108.78,109.14,109.7,109.41,109.97,109.4,108.62,108.75,110.25,109.42,108.51,109.07,108.53,108.53,108.53,108.44,107.65,107.02,107.02,107.21,109.01,110.19,110.46,110.66,110.26,109.81,110.34,110.32,110.63,110.35,110.6,111.46,111.95,112.17,111.28,110.88,111.41,111.27,110.16,110.24,109.27,107.61,106.26,103.69,105.51,103.16,101.59,102.88,102.05,102.93,103.53,104.67,104.09,104.92,104.77,104.83,105.12,105.78,105.62,105.04,103.82,101.55,102.48,102.56,103.16,104.26,104.48,104.75,103.77,103.57,104.28,104.99,103.69,104.22,103.88,102.27,100.74,100.15,101.31,101.75,102.67,102.67,102.67,102.23,102.03,104.76,104.1,104.3,105.03,104.45,105.19,105.32,105.1,106.23,106.63,106.49,106.73,107.3,107.24,106.47,107.09,107.48,108.02,108.02,108.55,107.79,108.45,108.86,108.67,109.03,109.03,108.91,108.91,108.87,108.82,109.72,109.16,109.16,109.57,108.18,107.57,107.37,106.37,104.71,105.11,104.05,105.48,105.97,105.58,105.71,105.68,105.29,106.3,106.16,106.28,107.73,107.06,105.89,104.93,105.06,103.96,105.12,102.91,102.89,103.76,102.8,103.72,103,104.04,104.22,105.1,105.33,105.7,106.09,104.53,105.24,105.52,105.35,105.61,106.45,106.04,105.68,105.5,106.39,105.94,107.19,107.73,107.28,107.68,107.68,105.96,106.37,106.39,107.04,106.71,106.72,104.65,104.15,104.14,102.6,103.16,103.02,103.66,104.21,104.47,104.44,104.69,105.56,105.3,105.56,104.8,103.63,103.7,102.61,101.27,100.67,100.59,101.08,101.15,101.61,101.82,102.16,102.2,102.58,102.89,103.94,104.79,104.17,104.45,104.86,105.37,103.83,104.28,103.51,104.02,103.09,102.19,101.09,101.46,99.78,98.02,97.57,98.06,99.49,99.06,98.09,98.07,97.44,95.94,95.61,96.65,95.75,96.36,96.13,97.66,97.87,98.18,98.27,97.97,99.15,98.89,98.64,97.56,98.5,97.9,97.44,97.15,96.53,95.18,96.33,95.5,95.82,96.91,96.71,96.77,96.95,96.92,98.2,97.41,96.22,93.04,93.42,92.15,93.32,94.93,95.06,94.46,93.58,92.86,93.2,91.63,91.65,91.65,91.65,91.65,89.72,91.22,91.22,91.22,90.25,92.91,92.66,93.31,93.78,93.94,93.77,93.32,93.71,93.99,93.75,95.75,95.45,95.08,95.06,95.49,96.62,95.82,96.32,96.57,96.5,96.86,96.68,98.2,98.13,96.24,95.77,96.69,97.46,97.81,97.21,99,99.11,98.94,99.56,99.69,99.9,100.18,100.47,100.27,100.74,101.16,101.32,101.63,101.55,101.07,100.29,100.93,100.92,101.51,102.08,103.42,103.48,104.12,103.01,102.85,100.97,100.81,101.39,101.47,101.41,102.37,103.4,103.72,104.94,105.13,105.3,105.01,104.38,104.6,104.93,105.31,105.39,105.78,106.22,106.88,106.88,106.88,107.02,106.98,106.66,106.92,106.96,107.35,107.35,106.57,106.98,105.77,103.88,104.38,102.34,102.66,101.43,102.76,103.42,105.03,104.63,102.93,103.44,103.44,101.63,102.34,102.75,102.29,100.73,100.73,100.2,100.8,101.82,102.02,101.97,103.19,103.19,103.88,103.44,103.56,103.21,103.34,105.46,105.52,105.93,105.89,105.55,105.2,105.16,105.14,106.1,106.83,107.15,108.14,108.25,107.76,107.63,107.2,106.95,106.8,106.83,106.97,107.56,106.95,106.38,106.3,106.6,107.91,107.91,107.21,107.65,107.62,105.77,105.89,105.89,103.12,101.13,100.54,101.1,103.1,101.83,101.61,102.54,100.45,100.27,101.68,102.91,102.33,103.69,103.05,101.84,102.29,102.95,102.79,104.2,104.67,104.84,104.48,105.4,106.44,106.76,106.75,106.87,107.42,108.09,108.43,107.47,107.55,107.76,108.51,109.08,108.03,107.88,107.3,107.89,108.31,109.03,107.46,104.26,104.38,105.28,106.03,104.85,105.75,106.72,109.04,108.62,109.92,109.94,109.61,109.33,109.96,110.11,110.17,110.61,110.71,110.74,110.63,110.58,110.09,110.68,111.95,112.3,112.67,113.22,113,112.92,113.39,113,112.67,113.37,113.16,112.91,112.52,112.39,112.63,113.25,113.18,113.41,113.15,113.12,110.77,110.29,111.79,111.43,112.78,112.16,112.15,112.63,113.21,113.96,115.23,114.4,114.2,114.21,115.35,115.35,115.35,115.35,115.35,115.53,114.49,114.49,114.49,115.25,114.62,114.82,115.23,115.94,115.75,115.45,115.3,115.12,115.28,116.32,116.04,115.73,115.14,114.14,115.43,112.34,113.6,114.12,112.73,111.21,111.83,114,115.39,116.24,116.02,115.86,116.86,117.73,117.49,117.32,117.69,117.18,118.06,116.77,116.08,111.42,109.12,109.28,105.56,101.7,101.98,102.99,104.48,102.74,98.72,90.38,88.88,88.75,77.74,78.99,74.84,77.29,72.87,74.96,77.84,75.92,82.93,85.53,86.98,83.34,84.47,85.12,81.87,82.12,81.34,85.4,87.28,87.09,88.36,88.36,88.36,89.12,85.77,85.9,88.22,88.87,85.26,86.59,87.13,85.8,88.03,89.56,91.51,89.43,89.43,86.03,87.84,86.86,87.98,88.83,88.08,88.09,85.85,84.31,84.63,88.94,88.66,89.87,89.87,88.74,90.76,91.61,93.19,94.52,93.17,93.17,96.49,99.87,99.62,103.37,102.82,101.43,100.6,96.05,96.33,95.8,99.04,99.8,99.26,99.85,99.01,100.76,97.62,98.32,97.87,98.72,98.78,98.61,101.41,100.62,102.32,101.45,100.37,99.61,100.68,102.32,101.45,103.18,102.79,102.8,103.49,104.01,102.96,102.99,101.13,100.88,100.9,100.8,97.99,96.96,99.22,99.4,99.83,98.97,99.35,99.56,101.78,102.72,102.1,100.95,100.97,100.48,101.33,100,99.57,101.76,101.7,102.53,101.74,101.27,99.96,100.11,101.95,100.92,99.59,101.22,99.8,101.55,101.19,101.28,101.31,101.78,101.98,101.3,100.3,96.55,96.65,97.13,96.51,95.82,98.45,98.18,97.55,97.56,97.46,98.36,98.76,98.76,99.44,99.97,100.74,100.16,99.98,97.52,99.13,99.04,98.59,97.15,96.87,97.71,94.85,93.79,90.52,90.41,90.36,92.23,94.65,96.55,98.22,97.86,104.09,105.15,105.91,104.71,104.83,105.87,105.94,106.36,105.44,105.91,105.77,107.15,107.27,107.24,107.75,106.68,107.67,107.56,107.43,108.1,107.82,107.69,107.79,107.59,106.47,107.02,107.56,108.22,108.76,108.3,105.34,106.83,108.1,108.1,108.1,109.21,109.39,109.09,109.09,108.87,108.37,110.3,110.64,111.33,110.59,110.33,110.46,111.22,109.94,110.04,109.82,110.69,110.52,110.03,108.53,109.74,108.02,108.65,106.34,107.85,109.67,110.26,111.24,111.66,111.96,111.83,111.44,112.15,112.88,114.06,113.82,113.01,112.43,113.42,113.01,112.68,113.2,112.56,111.07,113.21,113.25,113.4,113.16,112.08,114.94,115.64,116.68,117.46,117.09,116.98,117.62,117.59,118.13,117.2,117.1,116.89,117.06,117.06,118.1,118.6,119.92,119.71,120.53,120.53,120.53,121.27,120.86,121.5,121.53,121.01,121.17,121.45,121.98,123.18,122.78,120.36,121.46,122.63,122.58,122.81,122.54,122.63,122.08,121.4,122.18,119.88,122.26,122.16,123.22,122.89,120.53,120.57,120.57,122.71,122.38,122.34,120.24,122.17,122.96,122.96,123.28,123.14,123.37,124.33,123.38,124.37,124.88,124.6,124.91,125.16,125.11,125.13,125.11,126.05,126.23,126.56,126.81,127.01,124.72,125.61,125.94,124.5,125.92,125.86,124.92,125.46,124.14,124.59,124.75,124.84,123.78,124.57,121.92,124.26,125.03,125.06,125.21,123.9,123.27,119.99,120.84,122.99,123.98,125.51,125.31,124.16,125.32,125.74,124.9,125.74,125.78,126.6,127.1,127.51,127.59,127.91,128.48,129.09,129.19,128.36,128.17,127.96,125.98,126.68,127.56,127.62,127.71,127.36,128.01,128.25,128.17,129.12,129.27,128.35,129.69,129.05,127.59,127.59,127.38,127.96,128.03,126.63,127.36,126.17,123.51,125.15,126.76,128.13,127.02,127.23,123.97,124.63,123.64,123.25,122.07,124.17,122.56,125.18,124.41,124.39,123.86,124.72,126.73,127.76,126.8,127.27,127.43,126.93,127.94,127.93,129.02,128.92,129.32,129.83,130.74,131.22,131.63,132.36,133.26,132.94,132.7,132.83,133.11,133.49,133.97,134.44,134.42,133.9,133.06,132.52,130.84,130.61,131.13,124.91,125.52,124.1,127.65,125.48,124.62,126.36,130.61,129.3,128.54,128.26,127.77,126.59,127.05,128.34,127.1,125.45,127.52,128.81,130.3,130.3,130.97,131.7,130.88,131.52,131.52,132.31,133.4,134.15,132.1,131.52,129.49,130.78,131.84,131.82,130.49,131.4,130.05,130.37,131.33,129.19,123.84,124.57,127.2,127.83,126.36,127.51,129.03,128.96,126.48,124.82,125.86,126.12,128.41,128.2,126.92,124.14,126.57,126.37,125.63,124.44,121.74,121.73,121.36,116.96,121.28,119.86,115.02,116.7,114.29,108.61,107.28,107.07,115.03,111.53,112.61,114.27,114.18,118.81,118.67,119.2,118.57,119.92,118.18,118,118.14,118.73,122.24,120.93,119.2,119.69,120.68,119.67,116.82,116.13,117.85,117.28,117.03,116.92,117.55,117.55,117.55,117.01,119.02,119.98,117.29,114.77,113.67,114.07,115.37,116.15,114,114.88,113.78,112.91,110.85,107.72,108.58,111.42,110.37,113.12,112.56,114.28,112.73,110.98,111.7,113.27,111.41,112.31,112.31,116.34,117.34,115.74,114.83,115.92,115.57,115.57,116.27,115.73,113.76,109.93,106.98,106.15,107.89,104.7,105.02,105.98,106.72,105.82,104.96,107.92,108.09,108.41,107.34,105.53,105.33,105.45,102.62,104.52,106.55,107.1,106.04,106.51,105.5,103.75,106.21,107.27,109.57,109.51,109.85,109.85,110.09,109.21,110.2,111.55,113.26,113.26,112.54,114.01,114.68,113.79,114.76,113.48,114.52,114.76,115.36,115.75,116.23,114.72,115.38,113.94,111.74,111.56,112.02,112.23,110.07,109.06,108.8,107.43,105.58,108.26,106.6,106.91,106.97,107.28,109.04,111.38,109.54,108.97,108.18,106.92,106.89,105.9,106.66,104.68,102.28,102.1,101.67,101.87,100.15,101.35,102.08,106.43,105.31,104.87,103.1,102.53,102.03,101.76,102.7,103.29,105.12,105.8,106.03,106.69,106.19,107.75,109.52,110.12,110.1,110.36,110.49,111.52,110.63,109.75,112.66,113.28,114.21,113.87,117.49,118.16,118.74,119.58,118.6,118.46,119.88,119.4,120.03,120.54,121.01,121.03,120.21,120.17,121.1,121.7,121.5,120.85,120.32,119.76,119.77,120.42,119.79,121.77,121.42,117.16,116.19,116.41,116.14,118.27,116.78,116.59,116.59,117.07,116.34,117.6,115.87,115.87,118.58,121.38,120.94,122.72,124.27,123.93,125.22,126.05,126.78,126.97,127.5,127.5,125.06,125.84,126.78,126.85,126.7,127.49,127.61,127.02,127.17,127.41,129.54,130.06,128.45,128.57,128.56,129.82,128.22,129.55,129.47,130.73,131.25,130.57,130.46,129.82,129.59,130.06,127.64,129.75,129.46,128.77,129.52,131.18,131.76,130.7,130.99,130.92,129.19,125.12,127.66,123.24,125.75,124.16,125.82,127.72,128.15,128.5,126.17,127.2,127.31,129.24,130.89,131.8,131.68,131.81,131.29,131.63,131.63,131.63,132.36,132.38,133.27,134.11,133.4,134.21,134.2,133.93,134.66,134.45,133.72,132.8,133.11,133.15,133.15,131.18,131.65,130.94,132.57,132.82,132.04,131.55,131.64,131.89,131.84,131.81,132.05,132.05,134.25,133.95,132.63,130.23,130.41,132.48,132.48,131.08,128.84,130.04,132.06,131.13,131.19,131.09,131.27,131.03,131.84,132.79,133.66,133.33,134.24,133.24,132.66,132.03,131.48,130.47,130.75,131.5,132.71,133.01,134.37,134.34,134.12,132.89,128.99,129.4,130.01,130.93,133.19,134.14,134.4,133.07,133.47,133.24,133.59,134.13,133.88,134.13,132.75,135.84,136.42,136.57,136.57,132.45,131.48,132.34,132.48,131,131.87,133.91,131.99,132.26,130.99,130.86,129.13,128.68,129.04,130.13,130.32,129.27,129.39,131.15,132.15,131.81,131.25,130.81,130.72,130.4,129.45,128.93,129.42,129.94,129.58,129,130.72,131.19,129.69,129.59,130.61,128.67,128.5,127.29,126.12,126.2,127.11,127.51,126.38,125.1,125.23,125.22,126.59,125.61,128.44,128.31,128.23,126.33,126.75,126.83,125.41,124.93,122.93,123.45,124.17,124.42,123.68,122.61,123.04,124.04,124.98,127.36,127.51,127.02,126.86,127.63,129.18,128.2,129.27,131.09,131.81,131.41,132.58,132.63,132.31,132.93,133.21,133.54,133,132.81,133.49,133.86,134.96,134.85,136.01,136.94,136.65,138.16,138.68,138.57,138.37,138.64,138.96,138.09,138.53,138.48,138.21,138.1,138.1,138.1,138.31,137.89,138.11,138.11,135.86,136.65,136.33,137,136.45,136.5,135.68,136.84,136.06,135.81,134.49,136.01,135.88,136.85,136.41,139.41,139.96,141.59,141.7,142.42,141.98,141.68,142.17,142.19,143.28,142.91,143.89,144.04,144.97,143.23,143.84,144.88,145.56,145.48,145.4,145.86,148.3,148.83,148.57,149.23,149.17,148.99,149.51,150.06,149.45,150.14,151.93,151.53,150.59,152.21,152.74,152.51,152.29,152.19,152.96,152.73,154.32,153.67,154.07,154.68,155.22,155.27,155.27,155.27,154,154.83,154.88,153.17,154.13,152.44,152.75,151.7,151.35,152.25,150.18,150.1,150.78,150.22,150.79,152.97,152.41,150.86,152.93,152.14,150.31,150.31,149.38,150.32,151.41,153.21,153.89,153.89,155.32,155.13,155.17,155.8,154.93,154.68,154.68,154.16,153.49,153.87,153.8,154.53,153.65,151.6,152.18,152.22,152.83,151.3,153.81,154.83,154.29,153.22,151.65,153.77,150.75,147.81,149.07,150.14,149.22,151.12,149.89,151.22,150.76,150.15,149.74,149.48,150.58,149.86,151.68,152.34,152.09,151.8,149.78,151.46,151.99,154.03,152.2,151.13,149.4,148.75,147.44,149.59,150.18,148.5,146.96,148.52,147.08,147.86,148.84,148.84,141.68,139.63,139.75,142.58,142.6,142.8,142.7,143.4,144.4,146.85,147.85,148.79,148.37,149.22,149.21,149.95,149.56,149.63,150.06,151.69,151.44,151.9,150.05,148.08,147.07,144.72,145.96,145,145.5,147.04,147.95,147.45,148.47,147.69,150.99,148.8,149.22,150.91,150.18,153.72,154.78,152.73,151.32,151.6,150.32,151.34,151.79,151.16,152.19,151.81,152.84,153.97,151.09,149.93,151.11,152.3,150.92,150.87,150.35,150.75,150.98,151.8,151.19,149.23,147.45,148.99,148.2,148.76,146.63,148.2,146.7,148.26,144.92,144.79,147.64,146.45,146.32,145.12,144.46,145.26,146.28,146.61,145.45,144.57,145.35,146.75,148.04,149.01,150.25,151.24,152.04,152.28,151.25,151.48,151.67,151.74,151.1,150.97,151.41,149.02,148.51,148.23,148.23,148.23,148.23,149.63,148.73,148.73,148.73,148.79,152.31,153.08,152.61,153.27,152.03,151.32,152.12,153.71,155.99,157.25,157.74,157.79,159.01,159.36,159.42,158.48,158.7,159.77,161.34,161.48,159.38,160.8,161,163.61,162.66,163.66,164.66,165.11,168.01,167.79,168.6,169.03,166.81,166.8,167.22,166.58,166.4,168.85,167.15,166.88,169.23,164.55,167.66,168.62,167.03,164.54,162.19,163.7,162.75,165.07,166.33,167.53,168.22,166.49,165.67,165.42,167.23,165.29,164.36,162.84,160.31,162.5,162,156.18,149,142.23,145.81,141.18,147.19,146.22,150.01,151.82,151.7,150.74,150.74,150.74,151.54,155.74,156.23,157.43,157.93,157.66,157.61,157.61,161.43,161.37,160.76,159.75,161.55,162.18,164.7,165.43,165.04,165.31,165.78,165.77,166.61,166.6,165.69,162.69,164.79,165.41,164.28,164.28,163.92,163.58,164.2,165.09,165.26,165.86,165.86,165.41,164.73,163.74,161.59,163.09,161.54,160.87,158.74,159.85,159.5,161.79,160.42,160.17,162.67,161.98,161.35,162.45,163.2,161.54,163.15,164.08,166.33,166.11,164.43,164.05,163.54,161.82,164.24,163.69,163.2,161.59,163.23,163.57,163.48,163.03,164.3,164.73,162.49,162.49,160.12,160.34,160.76,162.86,163.34,162.86,162.98,164.58,166,166.42,166,167.48,167.15,166.84,167.63,166.28,164.44,164.73,164.84,163.46,163.93,161.61,162.65,163.31,162.44,163.8,163.99,163.76,164.53,164.65,166.17,164.09,164.01,166.67,166.72,166.22,167.15,166.91,166.31,167.98,168.2,168.91,170.47,172.45,172.63,171.92,171.46,172.57,171.83,168.95,170.07,169.58,171.2,172.63,171.27,173.52,173.7,172.24,173.13,173.32,174.44,174.23,174.28,174.08,172.94,173.47,172.88,173.16,171.39,170.02,173.02,174.89,176.77,175.41,173.91,172.3,169.05,169.28,170.13,168.45,168.87,170.25,172.74,172.67,173.13,173.11,173.68,173.93,174.65,174.83,174.88,174.66,174.35,175.75,174.73,175.7,174.65,173.54,175.37,175.94,175.44,175.61,175.61,175.61,175.61,175.68,177.04,177.04,177.04,180.93,181.18,180.93,180.34,183.19,183.76,184.17,183.42,184.52,184.16,181,179.97,179.69,181.93,181.68,181.97,183.1,181.22,179.96,181.67,183.49,183.12,182.36,180.99,183.21,185.07,184.7,184.35,183.61,182.81,182.62,183.93,186.42,185.08,187.27,186.74,186.83,188.56,188.2,187.49,182.86,176.29,179.32,176.63,174.71,173.65,178.29,176.99,175.59,174.61,175.29,176.22,175.23,171.47,168.03,170.26,170.47,172.55,170.01,168.17,169.27,170.12,175.1,173.88,173.88,173.88,172.06,180.62,180.1,181.01,180.36,182.79,181.44,181.23,185.03,182.73,181.13,180.4,180.05,179.7,179,178.26,177.66,179.64,179.64,176.04,179.28,184.09,182.43,180.56,180.07,177.41,179.02,179.02,178,178.65,178.72,182.53,182.05,183.86,183.86,185.22,185.42,184.95,184.81,184.33,186.56,184.9,186.42,185.16,185.17,184.78,183.57,185,188.99,190.27,191.13,192.43,193.14,192.22,192.77,190.31,189.82,191.44,190.03,190.34,193.28,191.89,194.27,195.87,195.42,193.03,189.52,191.95,191.51,191.54,191.82,191.38,191.93,190.32,190.21,191.99,192.95,189.68,191.84,191.88,192.11,190.86,193.78,194.2,196.29,198.13,197.83,198.61,199.26,199.62,200.1,199.57,199.92,199.74,199.47,197.56,196.84,196.16,197.38,196.95,197.18,197.64,196.24,198.1,196.1,194.53,194.33,194.95,195.27,195.6,195.88,192.78,191.48,193.19,191.22,190.49,191.4,193.13,190.48,192.98,193.18,192.42,191.59,192.51,192.47,193.05,191.48,188.62,190.55,190.66,191.58,188.77,187.13,188.56,189.41,188.36,189.08,188.4,189.5,187.69,186.98,189.6,185.92,185.35,186.81,188.29,188.39,189.59,187.27,188.64,187.68,191.38,190.34,188.47,192.14,193.28,195.28,195.45,195.08,193.9,189.74,187.98,186.74,181.49,185.54,183.38,180.04,183.71,185.99,186.08,187.46,189.7,190.01,189.42,189.02,188.57,189.69,186.96,185.57,185.56,183.52,181.7,184.83,186.95,188.16,188.55,190.64,191.12,191.12,191.12],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.13,101.01,101.01,101.71,101.51,103.2,103.34,103.24,103.91,104.66,104.54,105.23,103.93,104.32,105.4,105.29,104.46,104.58,104.93,104.75,105.95,105.41,105.41,105.41,104.9,104.25,104.11,105.8,105.86,107.04,108.33,108.87,110.29,110.26,112.21,112.41,111.39,112.31,111.91,113.3,113.13,112.02,111.08,110.72,110.62,110.17,109.07,109.36,109.99,110.53,108.55,108.26,110.3,110.91,110.45,113.18,113.04,113.8,114.45,112.43,112.76,112.66,111.41,112.1,112.22,111.34,110.46,110.9,110.9,111.45,110.49,110.46,110.25,109.3,109.76,109.72,109.72,109.72,107.99,107.34,108.12,108.06,108.68,110.44,110.93,110.33,109.88,109.88,109.39,109.39,108.47,106.73,107.33,108.91,109.96,110.29,110.56,112.36,112.18,111.64,110.44,110.39,111.54,111.77,111.72,113.67,113.75,114.18,114.18,114,114.18,114.69,113.94,114.04,114.09,114.51,113.89,112.74,113.17,113.06,111.24,111.66,113.12,112.56,111.75,111.85,112.14,113.23,112.87,111.91,112.16,111.45,111.95,110.81,111.61,111.24,110.23,109.83,111.99,113.08,114.8,115.35,115.94,115.64,116.77,116.62,115.98,116.35,115.94,116.46,116.75,115.65,116.42,118.53,118.87,118.3,118.3,118.86,119.13,117.87,115.93,113.68,115.12,115.45,116.31,116.14,114.98,115.6,117.79,117.79,118.82,121.37,121.95,121.46,122.3,121.45,121.34,120.24,120.33,119.66,119.33,119.88,120.65,120.87,120.28,119.36,119,120.38,119.62,120.14,120.4,119.44,117.33,117.93,118.66,116.92,117.3,117.3,121.55,122.54,122.54,123.21,122.42,122.77,122.7,123.65,123.86,124.75,124.38,124.96,122.11,124.27,123.55,122.63,123.58,123.07,125.19,124.33,123.73,125.12,124.71,124.75,123.91,125.21,124.47,126.28,126.29,125.63,124.74,122.71,124.01,124.82,124.06,127.67,128.58,126.2,128.04,126.57,125.86,125.24,123.39,123.1,123.84,123.48,120.02,119.89,121.39,122.91,121.63,123.86,123.99,122.21,122.74,124.1,123.71,124.69,125.29,125.29,125.29,124.91,125.63,125.9,129.77,129.98,131.21,131.3,131.55,131.77,132.13,132.2,134.07,134.08,137.49,138.36,140.8,141.71,141.98,145.05,146.45,143.95,147.56,146.87,143.96,145.81,144.44,145.57,144.93,136.41,133.68,133.11,127.97,127.95,129.07,131.83,134.78,134.78,134.78,133.29,136.41,134.71,136.93,137.99,135.98,133.13,133.63,131.22,128.94,132.37,130.96,132.62,133.66,136.52,137.05,136.38,136.76,136.26,136.12,135.45,134.63,133.62,130.4,131.15,132.27,129.04,129.01,129.01,129.01,130.49,127.49,127.49,128.68,129.81,132.51,132.51,132.13,131.83,129.11,127.95,128.87,131.6,129.61,129.03,131.66,130.04,128.48,129.74,132.59,132.59,131.1,129.23,127.85,128.66,130.58,131.02,131.54,132.74,134.88,133.76,133.76,132.02,132.84,132.78,132.78,130,130.66,129.54,130.26,128.58,126.54,128.79,129.24,131.71,131.81,132.07,133.41,130.81,130.87,131.24,129.41,128.49,127.63,127.63,123.57,123.71,122.19,121.93,120.52,119.55,116.97,116.86,119.06,119.06,116.9,115.18,114.06,114.21,115.78,116.39,114.6,115.61,115.55,115.09,113.88,113.74,113.15,114.86,115.38,117.99,119.07,118.5,118.78,118.77,118.54,117.98,115.4,114.98,115.07,116.83,117.21,118.49,117.66,115.76,115.52,113.27,112.68,113.04,114.32,115.45,116.66,116.28,115.9,118.8,119.32,119.16,117.92,116.93,116.27,117.1,114.46,113.74,113.54,112.18,111.1,110.09,112.93,113.7,112.49,113.51,115.49,116.04,118.56,116.42,116.42,118.12,117.62,118.46,118.46,115.63,115.97,113.41,113.22,111.75,112.04,112.28,108.51,110.74,109.07,109.65,109.65,108.99,109.91,112.8,110.05,109.95,109.42,108.15,107.66,107.51,109.01,110.52,114.91,113.38,114.32,114.42,115.08,112.16,112.25,112.67,111.88,113.49,113.8,114.31,112.53,112.75,112.32,111.7,113.13,113.06,114.34,113.81,114.2,117,117.28,115.66,112.69,111.49,110.46,110.15,112,113.51,111.38,111.3,110,109.62,108.5,108.61,108.2,108.2,108.2,107.42,107.44,108.86,105.73,105.75,107.84,108.85,108.96,111.37,111.76,112.41,110.66,112.92,113.49,113.03,114.37,115.19,114.12,114.3,114.95,116.91,117.01,116.85,117.17,118.66,118.96,118.66,118.66,118.66,118.66,117.8,118.45,118.75,120.41,120.1,117.6,119.87,119.53,120.74,121.56,122.87,125.06,124.12,123.19,122.22,123.72,124.46,124.54,124.64,123.22,119.96,121.25,123.28,122.63,123.08,123.74,125.53,125.65,124.99,124.12,123.84,120.77,120.76,121.55,121.44,122.35,124.27,124.15,125.85,125.72,125.72,126.8,127.03,126.49,124.92,125.37,125.07,127.1,127.4,126.54,126.54,126.54,126.13,125.41,123.67,123.76,125.13,124.1,124.1,124.26,124.45,120.78,121.08,119.32,116.61,117.53,117.53,115.73,116.17,116.25,114.93,114.33,114.34,114.02,111.83,112.31,111.85,112,111.72,112.36,111.68,112.15,111.19,111.23,111.11,111.11,113.19,114.19,112.84,112.6,112.03,112.13,112.98,115.74,117.44,117.43,117.77,115.5,115.76,117.17,117,117,118.07,117.44,117.34,117.14,115.32,114.52,115.07,115.95,116,116.54,116.83,116.64,115.96,117.3,115.8,116.23,116.75,117.52,116.69,115.91,116.32,114.78,114.2,111.27,108.4,107.65,107.45,107.97,107.45,107.5,105.87,106.08,106.48,107.14,108.69,108.95,109.43,108.84,109.61,107.66,107.48,107.31,107.44,108.41,108.63,107.9,110.62,111.65,112.15,112.01,111.86,113.59,113.89,114.91,114.27,112.92,112.66,111.66,111.56,110.62,110.43,109.33,109.8,109.12,109.68,109.68,109.49,109.9,109.1,109.1,109.68,109.34,109.87,112.39,112.98,112.9,113.24,113.84,113.33,113.36,113.18,112.38,113.25,112.53,113.65,113.4,112.67,113.25,114.21,116.27,116.96,116.78,117.58,117.01,114.12,114.95,113.1,112.11,112.09,113.5,115.01,114.18,112.36,112.96,114.28,114.16,114.19,113.56,110.76,111.43,111.35,110.25,110.98,111.9,111.91,111.77,112.92,114.13,116.53,115.89,117.9,118.54,118.12,118.6,118.84,118.66,118.66,118.66,120.36,120.69,120.08,121.72,121,120.05,120.41,119.13,121.3,121.15,122.54,122.09,121.45,121.8,122.79,121.84,117.95,120.15,117.76,118.02,118.02,118.02,114.17,111.01,110.11,110.4,112.2,112.83,115.74,115.1,114.56,116.21,117.03,116.5,116.8,117.82,116.18,117.29,117.35,116.02,113.63,113.75,112.91,113.9,110.77,112.74,112.74,113.13,115.35,112.43,107.35,109.17,108.28,104.57,103.76,99.21,99.09,94.62,92.03,98.04,94.1,98.75,102.46,101.58,102.2,101.09,103.16,101.12,102.43,102.05,103.78,105.87,104.1,105.49,105.49,105.49,105.88,104.56,104,105.53,105.63,103.38,103.97,104.34,103.82,106.18,107.34,107.96,107.96,107.96,103.21,104.27,105.45,104.98,106.1,107.42,105.71,105.75,104.16,104.02,104.58,106.27,106.42,105.91,101.36,101.78,103.17,102.87,102.7,102.8,105.73,106.19,107.17,107.17,108.23,107.62,108.82,109.06,106.92,105.72,103.82,106.1,106.55,106.62,107.25,106.22,107.45,106.84,106.84,105.94,104.91,104.92,104.92,108.13,110.14,115.33,113.98,115.56,115.93,113.34,113.71,111.88,111.72,108.96,109.71,110.69,112.31,110.14,111.02,108.39,108.33,109.15,109.5,108.56,107.95,107.88,109.71,110.28,109.7,108.2,107.42,109.17,109.84,110.15,110.38,111.67,112.09,110.89,109.19,109.8,111.14,110.66,110.75,109.69,109.49,107.43,107.66,107.53,106.88,106.27,104.99,105.7,104.6,104.12,104.86,105.44,105.68,105.86,104.64,105.4,103.65,102.97,102.78,100.76,100.02,100.89,99.79,101.04,101.04,101.04,101.58,102.54,103.53,103.48,103.41,106.22,106.22,106.67,104.96,106.6,107.28,107.39,108.36,108.44,108.87,108.87,107.55,107.13,107.04,104.94,106.84,108.29,108.59,112.67,112.87,114.33,113.83,113.34,113.75,113.38,113.74,113.44,114.4,113.49,113.47,114.69,114.11,113.52,115.06,116.02,113.4,114.61,113.69,113.82,114.24,112.61,111.92,112.77,111.99,112.38,112.28,111.82,112.49,113.39,112.72,111.84,111.65,112.71,112.15,112.15,110.87,112.35,114.65,115.46,115.29,115.84,117.19,116.09,117.79,118.91,120.61,120.26,121.49,121.72,123.24,126.17,128.48,127.83,125.56,128.6,125.75,125.27,121.86,120.52,123.15,124.82,125.28,124.33,124.31,124.29,124.75,126.98,127.74,127.74,127.74,129.41,131.48,129.47,130.17,127.88,128.05,123.75,125.99,120.93,123.15,122.16,125.43,121.77,121.41,118.43,117.98,118.91,121.93,120.13,119.82,121.81,122.13,123.33,121.32,121.57,119.47,116.64,115.52,117.91,117.66,118.5,117.97,120.61,120.61,120.61,120.61,119.03,119.45,118.03,116.93,116.66,118.26,117.26,118.57,119.27,119.19,117.07,117.62,119,118.07,118.09,118.43,118.81,116.39,115.19,115.75,115.28,115.65,115.04,114.52,112.16,113.5,111.18,111.87,112.94,114.55,114.55,114.43,115.07,114.42,116.04,116.72,116.64,116.05,117.08,118.17,117.75,116.41,116.18,115.56,115.36,115.1,115.22,115.59,115.59,114.71,113.57,113.86,114.47,113.41,112.57,114.77,114.8,116.96,116.8,115.66,114.65,114.65,111.99,110.47,110.42,109.13,105.61,106.29,106.94,108.74,108.22,109.39,109.16,107.07,106.06,105.7,107.59,105.79,100.59,95.47,97.53,101.24,99.28,100.39,100.21,101.28,99.95,99.71,100.14,102.13,102.66,101.77,100.83,99.62,97.39,98.38,95.86,94,94.78,97.83,97.59,96.09,96.31,96.72,98.74,99.68,100.44,99.9,100.76,101.8,101.6,98.74,100.93,99.34,97.65,96.09,94.68,96.13,92.88,92.9,92.9,93.9,92.52,92.29,93.76,94.19,93.83,93.83,91.62,91.56,90.45,93.68,94.36,96.76,95.15,95.15,95.15,96.4,96.46,98.23,99.74,99.71,100.6,100.23,99.56,97.78,97.33,96.36,95.69,95.3,95.23,96.26,94.84,94.55,94.68,95.81,97.29,98,97.69,99.2,98.85,97.16,96.45,96.01,94.91,94.56,94.72,92.21,91.37,89.98,90.6,91.46,90.91,88.97,91.68,91.64,93.09,92.23,91.94,90.52,89.7,89.78,88.36,86.48,87.54,88.11,88.21,88.19,88.19,88.11,87.08,87.05,88.56,88.05,87.95,86.18,86.76,88.5,89.94,89.98,92.61,92.49,91.98,91,90.84,90.76,94.2,94.48,93.09,91.43,91.52,89.15,88.28,89.78,89.78,89.78,89.78,92.3,92.35,91.53,93.79,94.51,94.45,92.67,91.7,93.32,93.66,91.8,90.92,88.93,89.43,86.35,85.93,86.27,86.59,85.03,84.94,82.65,79.7,77.82,77.3,78.01,75.92,70.49,65.84,74.08,79.65,79.2,77.89,81.05,82.09,80.94,78.32,79.52,80.78,81.82,80.92,81.04,83.55,83.55,81.81,80.59,80.54,77.51,78.11,78.65,79.41,79.41,79.41,77.07,76.32,74.86,74.97,71.87,72.55,72.96,74.39,78.48,78.48,78.14,76.74,76.53,73.22,73.22,71.59,72.79,70.91,73.19,73.4,76.09,76.22,74.18,76.57,75.51,74.01,74.17,73.94,76.15,78.01,79.74,78.98,78.14,78.14,80.64,80.29,82.57,81.78,81.82,78.92,78.85,80.13,78.05,79.22,79.56,81.17,78.87,80.24,82.03,84.05,84.87,82.73,82.43,82.43,82.23,82.17,81.13,81.06,81.2,78.71,77.32,76.83,76.62,74.81,77.08,76.31,77.19,76.33,76.41,76.09,77.25,76.25,76.15,74.03,73.94,72.06,72.44,73.97,74.21,73.34,73.06,71.44,73.36,73.73,73.27,72.34,72.63,72.04,72.25,71.99,71.49,70.59,73.64,74.41,73.89,73.55,73.81,72.49,71.74,70.72,70.49,70.03,69.21,71.27,71.27,71.32,69.57,69.98,69.03,68.15,68.87,67.38,66.62,65.74,65.99,66.13,64.07,63.57,63.59,62.97,62.97,66.93,66.51,65.31,63.23,61.6,61.2,59.79,60.53,60.57,61.89,60.19,59.27,59.32,54.99,55.7,56.1,56.37,54.07,53.1,56.01,57.58,55.59,58.95,60.6,60.24,59.51,58.24,63.09,64.29,67.41,66.94,66.02,65.86,64.53,63.45,63.92,64.43,64.2,63.14,67.06,68.54,68.65,68.48,72.11,71.53,69.17,71.68,73.48,71.27,71.55,72.06,70.87,71.34,71.01,69.59,69.89,72.21,71.42,71.42,71.42,72.82,71.99,72.09,72.09,73.48,75.97,77.12,76.81,78.34,78.1,78.61,78.62,79.47,79.03,78.64,78.93,78.63,80.46,80.46,80.46,80.46,82.86,83.58,80.6,79.83,81.29,80.7,79.42,77.3,77.76,77.3,78.64,76.62,76.82,76.45,75.46,76.23,75.17,75.95,74.46,73.47,73.76,72.08,71.72,70.76,74.34,73.73,74.61,74.59,74.32,72.33,71.5,69.31,70.86,69.23,70.53,69.7,71.13,69.56,70.42,71.39,73.51,73.06,71.49,72.36,73.96,74.43,74.93,74.62,73.92,73.92,74.12,74.12,74.12,74.73,73.83,73.92,74.34,75.87,75.3,74.07,74.14,72.73,72.39,70.98,71.55,71.77,72.06,72.06,71.83,70.85,72.24,73.09,74.16,72.42,71.86,71.99,71.65,72.9,73,71.36,72.21,70.9,71.97,71,69.65,68.1,68.1,67.21,67.56,66.27,66.12,69.12,69.5,69.67,70.33,70.32,70.85,70.81,71.16,70.71,72.82,73.47,72.86,71.55,69.95,69.95,68.75,68.51,69.94,70.12,69.1,69.08,70.86,71.11,69.78,67.4,66.65,67.04,67.69,68.58,70.36,70.52,70.52,68.81,68.62,68.43,68.97,67.43,71.01,70.42,71.72,73.2,74.18,73.7,71.71,71.52,72.39,72.41,70.83,71.11,71.27,70.32,69.07,68.45,67.45,67.65,66.09,64.84,65.56,65.77,67.39,66.4,67.16,68.67,68.34,68.09,68.09,70.25,68.78,68.85,67.9,67.9,67.72,67.31,67.05,67.47,67.84,66.76,67.05,66.47,65.58,67.34,65.91,64.84,65.26,64.41,66.11,66.11,63.97,63.25,63.31,64.24,64.49,65.08,65.94,67.39,65.76,65.05,65.51,65.33,63.7,63.13,63.13,62.35,62.94,63,64.29,64.09,63.03,63,63.56,65.07,66.47,65.45,64.94,64.84,63.45,64.39,64.13,66.71,65.77,64.24,65.62,65.34,65.32,66.35,64.95,64.78,64.05,62.56,62.98,61.95,61.32,60.31,60.9,60.38,60.19,59.49,60.37,59.68,59.93,61.29,60.58,60.13,60.35,60.43,59.02,59.02,59.02,60.25,61.98,62.02,60.99,60.52,60.74,60.29,58.93,58.6,58.29,59.08,58.94,58.56,57.45,55.19,55.61,55.13,53.78,55.28,57.56,58.8,57.63,58.16,56.72,55.85,56.16,56.11,56.1,58.85,58.29,57.63,57.06,57.06,57.06,57.91,58.18,59.77,58.97,59.34,60.67,61.91,61.99,61.54,62.44,61.16,61.05,61.6,61.42,59.81,61,60.36,60.82,61.81,63.97,63.79,63.51,62.58,62.88,62.15,62.4,63.49,61.91,61.87,62.63,61.59,62.48,62.48,62.48,64.09,63.17,63.17,63.04,63.1,63.39,64.69,64.55,63.22,62.97,61.76,61.82,62.4,61.79,62.7,64.02,65.59,65.81,67.41,67.55,67.46,67.46,69.21,70.4,70.67,70.17,69.42,70.54,72.24,72.7,72.48,72.48,73.88,74.56,74.89,73.34,73.3,72.06,71.02,71.91,71.89,70.51,69.49,68.73,70.23,70.47,70.34,70.48,70,70,69.37,68.38,69.05,68.54,68.53,68.47,70.83,70.49,69.24,69.26,69.51,69.64,68,68.08,68.08,68.54,69.41,69.57,68.62,67.57,67.48,67.21,68.51,70.24,69.05,67.92,67.71,67.81,66.29,67.24,66.61,66.04,64.69,64.63,65.38,64.37,65.66,65.44,64.24,63.19,62.93,63.79,63.88,64.7,64.83,65.04,64.78,64.89,66.25,66.94,66.61,66.04,66.92,66.87,67.51,67.81,66.94,67.17,68.07,66.79,66.7,65.95,65.65,65.65,64.54,64.79,64.32,64.7,65.28,65.48,66.4,66.4,67.8,68.61,68.7,72.19,72.74,76.2,78.49,80.74,80.74,86.46,85.09,87.7,89.57,80.46,79.19,81.94,81.94,81.5,78.25,78.15,77.19,80.34,78.93,79.17,80.41,79.13,79.41,79.47,79.75,78.34,78.1,78.95,79.22,81.25,79.17,81.14,80.23,79.09,76.63,76.67,74.97,75.05,75.88,76.15,76.24,75.64,74.05,73.78,73.67,75.56,74.45,74.69,75.36,76.04,76.18,75.42,76.73,79.14,78.56,77.95,79.14,77.27,76.69,76.4,77.21,76.9,76.81,77.56,78.53,78.53,78.53,78.55,78.28,78.38,76.24,76.98,76.72,75.8,75.16,75.04,74.17,73.58,75.13,75.39,76.33,76.43,77.8,78.71,77.17,77.03,78.62,79.38,79.37,79.37,79.37,79.37,79.39,82.18,81.35,82.69,83.69,85.44,84.32,86.64,86.04,89.58,89.5,91.13,90.99,89.48,93.18,92.67,91.38,94.54,93.91,90.5,90.53,89.97,92.79,96.1,95.84,93.81,94.14,93.35,92.9,95.46,96,98.68,98.53,96.23,94,95.16,92.64,93.05,93.3,92.54,91.57,91.79,91.73,90.53,90.53,78.09,79.89,81.02,82.45,83.88,85.65,85.83,83.64,84.91,84.91,84.91,85.49,87.27,86.63,86.88,86.88,86.75,86.84,86.84,88.5,88.5,88.83,88.62,89.24,89.34,92.03,90.17,92.39,91.5,91.05,90.97,92.35,93.12,92.01,92.29,90.72,91.07,90.79,92.03,90.66,89.88,91.61,92.22,93.38,92.79,94.4,94.27,95.32,93.86,93.06,93.86,93.48,92.4,90.43,91.68,92.44,94.19,95.25,94.66,94.21,93.31,93.31,93.81,92.99,92.57,92.56,93.64,92.44,93.2,93.41,93.89,95.45,95.28,95.19,96.62,97.2,97.58,99.36,99.54,98.39,98.67,98.34,97.18,95.51,94.66,95.62,96.24,96.04,96.57,95.64,95.56,95.87,98.38,98.15,97.19,97.13,96.83,96.91,96.5,97.63,99.43,98.37,96.99,95.87,96.21,98.08,97.93,97.31,96.09,97.38,98.08,99.37,100.3,99.57,100.69,100.9,100.92,103.18,101.68,101.85,100.75,99.89,101.53,101.54,100.03,101.65,102.74,102.74,104.56,103.85,102.93,102.93,102.4,102.47,100.62,99.16,97.62,99.47,99.56,96.9,99.27,100.02,99.17,100,100.68,101.79,100.81,100.81,100.5,98.58,99.55,98.63,98.52,100.6,99.64,101.53,101.73,102.56,103.21,101.05,100.3,98.65,98.39,98.31,95.91,97.62,98.47,98.51,98.54,98.17,98.63,98.73,97.07,97.91,98.9,97.67,96.08,96.28,96.06,97.62,95.88,94.16,95.09,95.06,95.71,96.12,95.84,95.86,95.86,95.86,95.6,96.67,95.84,98.58,98.36,99.39,98.26,97.19,97.29,99.13,99.84,100.16,99.64,99.14,98.21,97.79,98.09,98,98.5,98.35,99.4,102.28,102.71,100.18,97.63,97.34,97.29,97.77,97.11,98.58,99.38,99.65,98.65,97.12,97.52,97.52,97.52,97.52,96.33,98.89,96.85,97.14,94.77,95.26,93.56,92.56,91.22,90.87,92.77,92.27,93.65,93.59,93.54,93.24,94.79,94.9,95,93.5,92.19,89.33,91.39,92.28,90.21,90.89,90.31,90.04,91.44,90.93,90.93,90.93,90.93,93.3,92.59,93.06,92.49,93.24,93.74,95.75,95.1,95.68,96.16,94.64,93.89,94.36,94.15,92.95,94.68,93.35,93.35,94.34,93.87,94.63,95.9,95.57,95.52,95.5,95.44,95.25,93.45,92.45,92.9,92.52,91.13,91.94,91.94,92.22,90.99,89.93,90.59,91.48,94.22,92.43,91.41,90.71,89.69,89.51,89.44,88.35,90.04,90.06,88.6,87.56,85.76,85.76,85.1,83.43,83.49,81.8,80.22,81.77,81.27,81.27,81.85,82.79,84,83.55,86.92,85.99,86.44,86.72,87.12,88,89.44,87.49,90.12,89.89,88.72,89.81,88.93,89.94,90.71,92.72,92.95,92.6,93.03,92.19,92.51,91.38,91.73,92.7,91.69,90.81,90.6,89.68,90.75,90.89,91.08,91.91,92.84,91.08,90.8,91.76,91.29,91.29,91.53,90.99,90.86,90.16,91.98,90.64,90.29,89.98,88.97,88.66,89.08,88.22,88.23,87.9,88.44,89.67,89.91,88.96,88.88,87.8,88.35,87.94,88.38,88.38,86.34,86.57,87.4,86.9,86.13,87.61,87.83,87.89,87.99,87.13,87.39,87.39,86.34,85.41,82.67,83.39,83.89,83.51,83.78,83.39,84.53,85.01,85.4,86.63,89.98,88.96,88.81,88.87,87.86,86.63,85.34,85.82,84.99,84.26,82.69,81.22,80.94,80.13,79.4,80.57,82.19,82.88,82.54,81.78,80.99,80.2,80.59,81.2,80.84,81.08,81,81.58,81.02,80.51,80.35,80.8,81.75,81.51,82.86,83.32,83.32,81.64],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.68,98.52,98.52,98.52,100.99,100.61,100.27,100.27,99.48,99.81,98.62,99.41,98.42,96.97,97.39,98.3,98.64,97.37,96.84,98.23,100,100.34,99.83,98.14,98.69,97.49,97.51,97.81,97.47,97.97,97.45,99.88,100.3,99.16,100.19,99.72,99.14,99.22,99.9,99.89,99.84,99.39,98.48,98.54,99.96,100.84,100.35,99.88,99.7,99.24,99.57,101.05,101.2,101.07,100.91,100.97,100.62,100.62,100.28,98.14,98.37,99.28,97.86,98.98,99.05,98.26,97.46,97.84,96.95,97.21,95.85,96.2,96.89,96.63,95.62,94.98,94.51,94.61,94.93,95,94.99,95.97,97.29,98.34,99.42,99.23,98.94,99.53,100.23,100.23,100.23,100.23,102.55,102.27,102.57,102.89,102.49,102.41,102.67,102.13,100.78,100.97,101.43,101.09,101.76,102.12,101.47,101.45,101.42,101.28,102.36,104,103.96,102.98,103,102.62,103.15,102.61,102.56,102.48,102.22,102.79,103.43,104.27,103.8,103.65,103.77,103.87,104.24,103.76,104.22,103.26,103.37,103.25,103.5,103.05,102.72,103.5,104.09,103.59,103.6,103.7,103.7,103.08,103.19,103.83,103.6,102.96,102.85,103.34,103.49,102.88,102.7,103.01,103.5,103.23,102.84,103.37,103.06,101.74,101.69,101.69,100.7,101.81,101.69,101.55,100.35,99.96,99.91,100.17,99.75,100.26,100.25,99.8,100.54,101.26,101.49,100.55,99.92,99.77,99.97,99.35,100.74,101.93,102.39,102.09,102.62,102.62,104.63,104.68,104.87,104.61,105.13,104.79,104.46,104.96,104.92,105.15,106.25,106.31,106.32,106.64,106.64,107.33,107.63,108,109.04,109.56,109.97,110.11,110.55,110.6,111.83,112.39,111.89,112.05,113.44,113.45,113.45,115.56,116.17,116.17,116.22,118.22,118.1,117.87,116.9,115.36,115.35,113.54,115.2,115.44,114.74,115.54,116.09,116.09,116.23,115.95,115.9,116.47,117.13,117.61,117.04,116.6,114.3,115.96,117.57,118.23,117.86,117.3,116.97,116.24,118.04,117.87,117.99,117.86,118.04,118.23,117.99,118.09,117.43,117.33,117.33,117.33,121.16,122.23,122.23,122.93,122.61,122.21,121.92,122.23,123.45,123.02,122.48,122.71,122.75,124.34,123.4,122,121.8,121.79,120.05,119.05,121.05,119.96,116.91,111.38,111.56,112.83,110.21,110.21,109.5,109.03,110.63,111.95,114.16,113.01,113.24,112.03,112.84,114.18,115.4,113.74,111.97,109.17,108.45,110.39,109.54,110.13,110.66,112.49,113.23,112.24,112.38,111.72,110.72,110.2,110.2,111.29,106.27,107.03,109.87,108.4,109.06,110.58,110.24,109.74,109.88,111.56,111.16,111.73,112.33,111.78,111.64,112.25,112.54,112.61,114.21,114.38,114.23,113.85,114.83,114.5,115.04,115.8,115.8,116.01,115.83,115.83,115.83,115.8,116.01,115.5,115.95,117.3,117.85,117.61,117.09,117.71,118.19,118.56,118.34,116.95,115.64,115.72,115.87,115.24,113.49,114.43,114.28,115.85,116.17,116.62,117.64,116.97,117.54,117.92,118.37,117.2,117.78,116.9,114.83,116.25,116.96,116.06,115.13,115.15,114.79,114.79,114.96,112.42,112.29,111.93,111.06,112.3,113.66,114.41,113.04,114.36,116.47,116.47,116.99,117.49,117.33,116.99,115.44,116.02,116.56,116.42,117.07,116.2,116.25,117.24,116.03,116.1,116.01,116.81,116.71,116.48,114.93,112.66,115.23,114.44,114.38,114.79,114.42,114.52,115.26,115.51,116.49,117.51,117.58,117.76,117.87,117.85,117.04,116.98,116.39,115.91,114.97,115.31,116.82,116.51,117.63,119.03,119.03,120.71,122.01,122.02,123.03,123.03,123.39,123.87,122.65,124.32,124.97,125.1,124.27,123.57,122.59,122.59,120.97,121.15,116.44,116.97,114.79,116.22,117.73,116.78,116.13,116.56,113.45,113.86,109.62,109.19,109.01,110.59,112.98,111.78,114.65,112.87,114.15,113.83,115.9,114.68,114.78,112.42,112.6,112.38,111.74,112.47,111.24,110.85,111.57,111.57,112.42,113.15,114.3,114.75,115.2,116.35,113.58,112.98,110.82,111.74,109.37,109,111.34,112.44,110.17,110.85,108.83,108.18,105.11,103.94,103.94,98.73,99.62,103.48,103.16,103.16,103.16,103.16,100.83,103.28,104.14,105.28,103.93,104.94,104.94,105.95,105.37,105.16,106.52,106.79,106.29,106.14,106.05,107.07,106.43,106.51,105.95,107.07,107.15,107.64,107.44,107.59,106.96,104.8,104.8,107.54,108.98,108.96,107.73,109.69,109.8,110.46,110.63,110.43,110.96,110.55,111.11,110.22,111.34,112.47,111.98,111.31,110.59,108.37,108.88,110.83,109.73,109.72,110.56,111.25,111.16,111.38,111.38,111.47,108.12,110.45,110.19,108.41,109.3,110.86,110.84,111.91,111.97,112.4,112.16,112.37,111.78,111.9,112.72,114.26,114.53,114.82,113.86,114.43,114.52,114.73,114.42,114.98,114.73,114.73,114.73,114.73,114.73,114.73,114.73,113,111.34,110.31,110.02,109.22,108.58,109.21,108.56,109.53,109.79,109.64,109.7,109.02,108.84,109.18,109.58,108.26,107.94,106.18,105.2,105.19,107.08,107.07,107.64,108.93,109.29,108.91,108.4,108.84,108.88,108.1,109.96,110.62,109.57,109.71,109.24,108.68,109.98,109.66,112,112.13,111.53,111.86,112.08,110.99,111.15,110.99,111.55,111.77,111.77,111,110.66,108.48,110.64,110.39,111.44,111.9,112.14,111.63,111.42,111.89,110.93,111.03,108.69,106.8,106.1,105.75,106.14,106.61,106.61,105.43,106.46,105.17,105.24,105.99,106.57,106.27,106.32,106.75,104.43,105.43,105.55,105.46,106.71,106.28,106.31,106.43,108.68,109.27,109.88,110.26,111.32,112.15,113.33,113.33,113.4,113.19,113.62,113.8,113.8,113.9,113.5,113.64,112.77,112.13,112.8,112.25,110,110.35,110.17,111.27,110.59,111.08,112.36,112.36,114.46,115.83,115.72,115.93,116.22,116.22,116.62,117.26,117.51,117.86,118.41,117.74,118.17,117.78,117.78,119.84,120.11,120.25,120.57,120.26,121.23,120.19,119.28,120.11,120.69,120.05,119.31,118.75,119.13,120.06,120.47,120.8,120.65,120.06,121.28,120.5,119.24,120.09,120.37,120.77,120.66,120.57,120.74,123.82,123.45,124.04,123.36,123,122.76,122.78,122.83,122.58,123.31,122.86,121.93,121.93,121.93,121.93,119.6,121.51,119.6,122.36,122.93,122.93,123.83,123.27,123.36,123.91,124.13,123,123.86,122.65,122.81,120.32,119.66,120.5,118.43,119.6,118.4,118.98,120.19,123.05,122.81,122.08,122.08,122.99,122.81,122.09,121.24,119.55,120.61,121.02,120.54,120.54,116.51,115.59,113.13,108.97,110.01,108.66,108.75,109.93,106.95,101.53,102.4,100.07,95.66,89.84,87.63,87.68,86.21,85.32,85.32,87.04,93.25,100.75,96.2,99.94,98.37,97.5,93.11,91.84,91.85,95.75,97.67,99.75,99.71,100.5,98.15,101.22,100.76,99.43,102.55,101.38,99.38,98.64,100.14,99.28,101.97,101.9,101.9,104.08,101.12,101.12,101.12,101.12,101.41,104.01,105.1,104.97,104.46,102.64,103.28,103.77,105.32,106.15,105.93,105.08,106.91,109.64,110.4,112.96,112.76,113.71,115.07,116.56,116.98,117.84,119.46,119.02,119.19,115.83,114.97,110.97,116.39,115.74,115.22,115.86,115.65,116.22,116.15,114.73,116.03,113.37,114.88,114.02,114.14,114.97,117.07,116.56,115.65,116.12,114.89,117.44,116.42,118.27,117.36,116.98,117.09,117.95,117.27,117.27,117.27,117.08,116.78,115.44,115.14,111.9,114.4,116.35,116.05,115.55,115.09,115.09,117.26,117.74,119.83,120.04,119.04,118.81,119.12,117.93,118.14,118.47,120.08,120.05,119.62,117.94,119.27,119.26,119.82,120.95,119.61,119.01,119.96,118.71,119.76,120.64,121.43,120.89,121,120.19,120.4,120.4,120.4,120.33,119,119.6,121.18,121.32,119.5,119.5,118.7,120.16,120.78,120.73,121.88,121.74,121.43,121.65,121.78,121.16,120.66,122.01,121.47,121.84,120.99,121.21,121.09,121.05,120.7,120.26,118.43,120.07,120.07,122.13,124.24,125.38,128.03,128.37,130.66,131.54,130.84,133.53,134.08,132.61,132.12,131.57,131.57,134.86,135.54,136.78,137.33,136.24,138.07,138.14,138.18,137.88,136.83,136.42,138.22,137.91,137.37,137.78,137.55,137.91,138.17,137.94,137.69,136.26,136.71,137.45,137.39,138.41,142.09,141.45,141.45,140.49,139.98,139.45,141.69,145.03,145.03,145.16,146.67,147.92,146.99,145.57,147.58,147.01,148.22,147.57,148.56,147.13,147.59,145.33,142.58,144.79,146.18,147.65,146.08,148.33,151.47,152.08,152.37,152.37,152.15,155.06,157.04,156.13,155.84,154.72,155.43,155.43,152.93,155.49,149.3,152.89,151.58,152.35,149.11,148.77,148.15,149.62,149.66,150.56,153.17,153.42,154.22,154.18,155.74,153.55,150.37,149.45,146.41,148.08,150.38,151.45,151.7,150.39,151.48,153.87,155.09,153.06,153.24,153.13,153.43,152.25,153.35,152.67,152.78,152.99,153,149.99,146.94,150.44,149.58,150.12,149.43,149.75,149.75,148.51,148.51,148.51,148.51,151.18,151.32,152.14,147.45,145.08,141.47,144.75,143.41,146.41,144.55,144.82,145.96,146.2,147.17,147.63,147.15,150.24,148.75,148.51,149.19,149.77,149.17,149.57,149.28,148.75,149.26,149.21,150.31,151.75,150.97,149.57,149.29,144.37,148.87,148.83,148.83,149.81,149.72,148.51,148.4,147.96,148.35,147.4,147.63,146.21,144.93,144.01,147.25,148.02,147.45,145.76,144.33,142.53,141.16,141.99,141.99,141.99,143.46,144.16,142.16,143.2,140.62,143.19,142.47,142.17,142.92,143.39,143.39,143.74,144.68,144.39,144.2,141.86,141.35,142.18,140.61,139.23,141.71,142.94,142.9,142.99,142.47,143.23,144.78,146.64,147.12,150.13,152.87,154.19,155.56,154.67,156.59,156.93,158.08,157.26,156.29,157.2,157.2,153.8,152.77,152.77,155.91,155.86,155.57,152.28,151.8,148.29,146.61,143.4,141.89,142.66,144.57,146.88,145.51,145.04,147.16,149.83,149.6,150.58,150.79,147.97,148.47,147.41,150.02,149.98,148.54,148.92,152.81,152.16,152.16,153.57,152.62,152.08,150.94,150.02,150.9,152.62,153.48,153.64,153.02,152.56,153.32,153.46,153.46,151.03,152.04,148.19,145.78,143.4,143.99,143.05,144.47,143.94,146.67,148.75,148.06,146.57,147.62,146.55,146.69,149.81,147.13,144,146.98,147.21,148.43,148.35,147.8,149.83,148.99,148.4,148.4,148.4,151.03,151.18,146.83,146.78,146.78,145.46,148.26,146.84,144.96,146.04,145.64,141.57,143.15,141.85,142.2,139.84,139.22,134.89,137.71,139.17,139.57,141.91,140.41,141.43,140.45,140.63,142.15,142.75,142.75,139.57,138.47,141.54,140.36,139.79,138.7,136.33,136.33,133.86,136.46,136.72,138.36,136.03,136.98,133.93,130,127.78,127.4,132.41,129.69,130.44,130.64,132.78,137.37,138.27,138.27,140.32,144.52,144.89,145.09,144.03,145.62,144.46,143.4,142.6,142.96,143.22,140.97,138.59,139.09,138.24,135.74,138.36,140.05,139.64,138.13,139.09,140.29,142.01,139.71,137.05,137.62,136,138.38,138.38,138.23,138.23,138.23,138.23,139.18,135.65,134.87,135.11,132.71,136.21,136.83,137.41,138.71,136.09,137.82,139.17,137.86,137.5,137.13,138.04,141.07,140.61,141.52,141.3,143.09,143.88,144.03,145.52,145.59,143.41,139.1,137.26,135.69,136.23,133.82,132.83,135.28,134.78,134.89,136.54,138.5,139.42,138.16,136.03,133.68,134.8,136.19,134.56,136.54,136.67,138.2,135.74,136.48,137.32,138.07,138.07,138.97,142.67,143.3,143.88,142.77,142.54,142.85,143.37,143.29,144.28,142.23,142.99,143.97,145.22,145.6,144.32,143.39,143.39,147.14,148.81,148.8,150.62,149.17,149.11,148.41,146.65,145.93,146.79,147.62,143.69,145.33,144.79,142.57,142.52,142.36,142.39,141.38,144.65,145.42,147.11,147.49,143.38,143.68,142.09,142.09,142.71,140.78,139.96,139.96,136.23,136.96,134.91,136.18,133.69,135.12,139.12,139.78,140.77,139.76,139.76,136.08,136.05,135.23,139.63,138.01,139.97,140.49,139.2,138.6,139.03,140.45,141.39,140.94,139.71,142.19,142.66,142.58,142.58,140.19,141.88,143.66,142.86,141.46,145.68,144.13,144.27,144.46,143.96,143.8,144.03,144.91,144.91,146.29,145.78,145.16,144.46,144.16,145.48,143.17,143.39,143.73,142.7,142.12,143.81,143.5,144.08,145.12,144.58,141.88,140.39,136.94,136.01,136.63,135.22,136.1,136.32,135.76,134.49,134.5,134.5,134.5,132.55,133.09,133.87,133.87,134.91,136.31,136.33,134.62,133.09,134.72,138.09,136.1,136.86,138.68,140.7,141.2,141.03,141.13,141.4,140.85,140.95,141.24,141.79,142.74,142.7,142.29,142.17,142.62,141.37,142.27,141.75,142.75,141.81,141.9,141.6,139.7,139.7,141.5,141.35,141.46,141.83,141.73,143.94,145.54,145.91,146.61,147.53,145.06,143.46,140.31,140.35,139.22,140.88,138.88,138.88,141.57,141.33,141.15,141.62,141.83,143.72,143.2,144.53,145.29,145.8,143.35,141.6,141.83,142.43,143.92,144.74,145.13,146.86,146.97,147.71,147.44,147.71,147.23,147.38,147.51,146.46,146.68,148.73,150.11,150.29,150.29,150.29,150.29,149.21,150.72,150.1,150.12,151.47,152.7,153.82,155.11,157.58,158.79,160.23,159.56,158.14,158.75,159.35,160.98,161.47,159.2,160.54,162.48,166.05,167.55,164.49,163.08,166.3,167.17,170.18,172.68,172.59,173.73,172,172.09,173.05,171.45,168.96,168.54,167.71,171.09,171.29,171.06,173.97,172.27,171.83,168.92,166.94,165.91,165.98,164.64,167.1,166.95,166.95,167.48,169.55,167.46,166.5,168.55,168.45,168.38,169.53,168.85,170.98,172.54,168.58,165.75,165.93,166.25,166.88,165.99,167.38,167.38,165.24,166.17,163.73,163.01,162.1,162.7,164.2,164.99,166.41,163,165.81,166.1,166.65,168.13,168.6,169.77,170.28,171.33,170.04,168.06,167.34,168.94,168.58,170.95,172.84,172.84,171.34,170.21,167.88,167.01,168.43,166.56,166.85,164.28,164.2,163.7,161.01,157.34,160.17,159.75,159.75,163.63,164.61,167.48,166.56,163.18,165.14,165.15,162,161.12,159.78,160.1,161.17,157.73,159.74,158.22,159.05,162.88,164.68,164.68,168.59,166.33,165.79,168.27,167.86,167.95,168.52,172.77,172.28,173.1,172.09,171.91,172.42,172.42,173.31,172.4,172.19,171.74,172.6,172.31,171.28,168.93,172.39,169.36,166.52,169.01,169.28,169.71,168.47,169.94,168.85,171.22,173.57,170.81,170.96,171.4,171.66,173.6,172.87,172.48,172.48,172.48,171.57,172.03,172.03,174.02,177.52,180.65,183.37,185.04,183.59,182.86,182.8,185.36,188.37,188.22,186.72,186.77,184.27,185.69,185.89,187.03,185.61,186.37,187.38,186.38,186.17,190,190.18,190.18,195.67,194.33,196.67,198.37,198.28,197.73,197.21,201.52,201.52,202.22,202.25,202.09,201.87,205.71,206.73,206.67,206.64,204.1,204.56,200.09,199.97,199.45,200.02,199.51,204.83,206.19,206.19,210.37,210.75,208.3,208.22,210.1,207.03,208.07,205.15,205.34,203.34,205,200.97,202.8,205,204.01,203.29,203.71,202.21,198.29,195.66,196.27,191.06,192.97,193.55,198.23,193.94,195.52,195.52,197.95,197.27,197.08,197.08,197.08,200.16,196.9,196.24,197.04,196.78,197.69,197.85,200.6,199.92,201.37,200.74,199.04,201.55,199.19,200.5,200.27,198.73,196.14,198.37,200.62,200.18,198.39,199.48,199.38,201.21,201.71,200.38,199.57,200.06,196.39,198.34,198.8,199.12,198.93,200.01,201.91,204.45,202.77,204.02,204.27,206.55,209.16,210.88,210.87,210.19,214.31,215.61,217.63,212.3,212.3,212.74,211.82,206.82,206.5,204.1,204.08,201.81,195.19,194.14,198.27,198.57,201.54,196.51,185.09,162.14,178.72,180.86,179.53,180.53,180.53,186.75,187.83,189.3,196.18,192.71,196.18,195.61,196.95,197.74,196.43,197.35,197.78,197.73,199.2,199.47,199.4,190.95,188.94,187.57,186.66,186.37,183.59,189.85,188.55,188.55,186.6,187.51,191.51,194.44,194.44,195.55,195.19,200.63,205.29,195.44,199.22,194.87,198.7,199.14,202.73,200.69,202.45,202.98,204.14,204.14,205.71,201.94,200.56,200.92,200.78,197.98,196.4,196.6,195.42,198.98,200.52,202.44,201.43,196.14,196.14,198.31,203.49,202.98,203.59,203.76,202.95,199.58,198.62,199.17,197,197.99,197.67,195.99,197.32,199.88,198.14,196.55,197.66,196.93,198.5,202.3,202.44,203.05,201.48,201.84,202.91,202.93,205.39,203.44,203.37,202.89,201.43,200.05,199.48,201.84,201.2,201.69,203.94,207.62,205.62,205.62,205.62,205.62,202.6,206.6,206.07,204.13,201.99,201.99,198.3,198.15,198.81,198.19,200.51,201.16,204.34,205.96,205.82,203.93,201.1,203.15,203.66,203.96,198.54,199.97,200.14,201.36,199.92,199.99,199.99,200.83,203.39,201.78,201.91,202.41,201.86,199.35,199.86,199.86,197.08,196.59,197.18,191.51,194.75,192.41,192.86,194.34,190.12,190.85,189.64,189.77,189.62,190.98,192.75,195.06,194.58,194.58,194.19,193.84,194.73,196,194.83,191.32,183.58,183.62,184.14,179.04,174.11,160.48,170.15,163.46,178.38,173.11,175.15,176.62,174.83,177.19,179.01,176.68,176.38,179.72,180.6,184.03,184.73,184.73,185.78,187.88,189.83,189.83,189.83,189.57,190.34,193.3,194.03,196.8,196.52,194.6,194.59,193.27,193.43,192.25,190.63,191.53,193.44,194.44,194.43,198.09,195.68,193.13,193.01,194.56,193.56,194.53,196.32,196.95,198.03,196.75,195,197.46,198.63,200.42,198.38,197.94,197.68,199.93,200.71,204.03,206.94,208.68,206.1,204.94,205.06,205.19,204.04,204.56,205.25,204.34,203.95,203.38,204.51,204.43,205.66,205.23,205.23,205.01,212.2,215.58,213.67,211.31,209.64,209.54,211.68,210.29,207.67,209,210.26,211.63,215.55,215.55,220.18,223.05,219.82,223.58,225.31,224.45,221.06,219.62,219.74,220.64,218.51,219.16,220.75,220.18,217.45,218.08,216.16,219.47,221.73,224.95,224,225.95,228.7,230.74,230.74,231.43,230.86,233.5,232.17,234.48,234.48,235.19,235.83,233.77,232.16,231.59,229.62,231.61,235.9,247.12,247.15,246.03,250.39,247.86,247.86,241.46,245.71,248.83,245.25,253.51,254.18,254.14,250.71,254.1,260.35,258.84,264.45,264.54,270.14,270.14,265.43,258.8,262.26,259.13,262.41,262.05,263.19,264.32,259.65,259.38,251.02,250.17,256.8,250.63,250.63,250.8,255.44,258.57,259.02,254.12,254.12,257.01,263.01,260.24,260.71,261.09,260.82,258.48,262.02,258.58,254.53,255.2,252.56,255.17,259.78,259.84,259.48,259.81,261.58,260.42,259.46,259.46,259.46,267.16,270.69,267.82,263.47,267.71,267.71,276,280.08,278.9,278,276.18,273.13,272.01,276.72,277.54,272.58,274.89,275.02,275.11,274.84,271.39,282.04,279.84,277.39,279.63,290.51,297.14,297.14,297.09,293.49,292.79,291.55,294.53,296.2,292.89,292.89,295.44,301.95,302.83,303.33,299.24,290.07,279.59,284.91,286.68,271.77,279.61,283.61,280.66,277.4,277.04,276.78,284.71,275.09,275.09,265.52,269.32,277.04,276.28,275.09,267.43,263.19,276.98,270.41,273.81,275.3,275.39,290.22,288.09,293.4,291.23,298.31,299.63,306.77,301.4,303.19,305.9,307.12,304.82,307.79,312.02,308.83,308.83,305.57,306.74,306.74,306.74,306.74,323.86,323.24,321.71,323.39,326.12,322.93,316.51,313.46,312.09,308.24,317.93,326.46,335.84,335,335.02,333.44,341.87,344.99,343.96,352.56,347.76,343.21,329.99,337.17,330.79,330.99,340.28,357.28,357.72,360.29,366.22,367.24,372.93,359.7,356.54,372.99,357.5,358.05,361.11,363.24,354.26,359.47,359.44,351.81,344.4,349.16,353.36,346.58,349.16,354.36,344.48,330.6,330.6,341.37,340.77,342.35,333.02,334.67,321.44,316.64,318.88,331.73,328.6,329.65,341.72,338.54,338.15,345.18,345.18,348.03,352.07,354.16,356.77,347.7,336.7,341.29,340.26,337.74,339.44,341.53,340.86,342.27,341.78,341.29,331.55,330.97,335.13,342.24,336.41,335.76,336.42,329.93,327.25,327.21,329.47,330.57,335.12,335.12,335.12,335.12,337.67,342.05,339.55,337.5,344.06,355.42,352.08,360.52,364.32,360.98,355.86,355.8,355.8,349.34,349.17,332.06,336.69,334.59,330.26,333.07,324.24,323.13,320.54,326.1,329.63,333.27,326.21,325.14,325.14,320.53,314.81,296.03,302.94,311.62,315.69,313.47,315.14,307.51,303.38,304.22,306.39,290.88,290.88,302.27,293.85,296.36,302.61,309.62,311.09,312.51,317.55,308.97,307.31,309.31,305.93,308.29,296.7,302.47,299.96,299.11,308.04,311.74,316.67,314.48,310.26,312.42,310.51,308.98],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.16,99.14,98.68,98.68,99.51,100.08,100.01,100.36,100,100,100.28,100.07,100.25,100.25,99.96,100.13,99.77,100.11,99.84,100.49,101.3,101.23,101.14,100.53,100.44,100.47,100.53,101.26,101.04,101.07,101.14,101.72,102.08,102.62,103.03,103.54,103.45,103.63,103.63,104.25,104.14,104.18,104.34,104.45,104.18,105.6,104.98,105.04,104.69,104.39,104.15,104.23,104.57,104.61,104.26,105.13,104.96,104.82,104.61,103.31,103.51,103.4,103.31,103.2,103.95,104.07,104.37,104.14,103.96,104.02,103.71,103.91,103.82,103.89,103.74,103.35,102.65,102.65,103.53,103.23,103.05,103.83,103.52,104.64,105.28,105.23,105.28,105.08,105.26,105.39,105.26,105.32,105.75,105.75,105.64,105.76,105.53,105.38,105.88,105.81,103.89,104.27,104.97,105.52,105.71,105.97,106.44,106.48,106.48,106.35,106.3,107.1,107.5,107.37,107.07,107.24,107.27,107.18,107.07,107.56,107.45,107.21,107.24,108.14,107.41,107.35,107.3,107.47,107.5,106.63,107.57,106.65,106.81,107.06,107.06,107.21,106.21,106.89,106.99,106.9,107.69,107.89,108.39,108.39,108.45,109.03,109.02,108.98,108.86,109.18,109.21,109.1,108.96,108.88,109.14,109.2,108.96,109.17,109.35,109.08,109.04,107.46,107.6,108.68,108.63,108.78,107.1,106.91,107.03,108.09,107.72,107.5,107.68,107.73,107.82,108.32,108.94,109.15,109.15,108.33,108.67,108.65,108.49,109.66,110.03,110.11,109.99,110.2,110.36,110.48,110.55,110.21,110.28,110.04,110.05,110.5,110.63,111.04,111.47,111.71,111.85,112.48,112.36,112.16,112.42,112.62,112.43,112.53,112.73,112.8,112.89,112.92,113.5,113.05,113.23,112.71,112.85,113.76,113.4,113.5,113.68,113.71,114.06,114.2,114.18,114.35,113.92,113.81,113.93,113.66,113.03,113.96,113.66,113.81,114.55,114.47,114.47,114.7,114.66,115.79,115.74,116.69,116.45,116.33,115.9,115.88,116.22,116.86,117.24,117.42,117.36,116.89,117.94,118.57,118.18,118.09,118.32,118.27,118.27,118.14,118.24,118.45,117.84,118.82,119.58,120.06,120.9,121.1,121.26,121.13,121.98,122.8,122.8,122.37,123.52,123.32,123.86,124.86,125.13,125.06,125.14,126.62,125.77,124.4,124.46,124.38,121.74,116.75,118.79,118.19,113.76,115.46,117.06,117.37,118.94,120.38,120.42,120.42,119.72,119.06,119.18,121.09,122.51,120.95,119.61,118.02,118.62,119.92,120.24,120.18,120.72,122.82,122.66,121.88,121.18,121.09,121.29,119.57,119.75,119.53,116.52,114.08,117.17,115.15,114.81,116.4,116.4,113.8,115.23,116.56,117.36,114.79,115.17,117.1,116.45,117.41,117.08,118.02,119.28,119.38,118.7,117.69,117.69,116.12,116.33,117.54,117.68,116.71,117.01,116.17,115.9,117.39,117.8,117.76,118.9,120.02,120.22,120.33,119.51,119.99,119.89,119.57,120.46,120.08,120.47,120.22,119.94,119.94,118.55,120.06,119.23,120.53,121.07,121.15,122.19,122.1,122.48,122.62,122.83,122.33,122.64,122.51,122.25,121.76,121.97,121.19,121.42,119.75,120.02,118.99,119.72,119.81,120.18,119.58,119.58,120.62,121.64,122.71,123.14,122.26,123.33,123.47,123.34,123.83,124.1,123.61,123.49,123.72,124.31,125.44,125.06,124.24,123.52,124.13,124,124.61,125.19,125.63,125.99,125.95,125.77,124.88,124.38,125.17,124.22,125.2,125.62,125.92,126.18,126.13,125.92,126.7,127.67,127.71,128.44,127.87,127.88,127.88,127.67,127.31,126.85,126.57,126.81,127.28,127.33,128,128.04,127.32,128.01,128.17,129.17,129.12,128.67,128.5,128.08,128.43,128.43,128.9,128.85,128.94,127.89,127.18,127.13,126.95,122.78,120.25,121.96,121.24,123.85,123.81,122.03,121.99,121.46,120.79,117.07,119.25,117.18,116.41,118.24,119.52,120.78,120.02,120.69,121.45,124.02,123.71,122.57,120.16,119.98,119.07,120.33,120.6,118.59,116.44,116.79,116.79,116.03,117.83,118.22,120.93,120.67,121.65,122.98,119,119,118.82,116.05,116.26,116.22,116.84,116.82,114.59,112.21,112.22,110.49,108.75,106.51,103.62,103.62,108.76,109.69,109.56,110.49,110.63,107.89,111.59,112.38,113.47,113.93,114.45,114.43,113.83,115.05,115.3,116.18,117.71,117.71,116.04,116.3,116.46,117.45,116.53,116.36,118.17,119.18,119.29,120.1,120.66,120.39,119.27,119.35,119.43,120.97,121.34,121.02,122.33,122.33,122.52,122.73,122.3,123.09,123.24,123.14,123.07,122.73,123.57,123.09,122.95,122.15,121.16,120.9,122.67,123.04,123.89,123.78,124.4,124.86,124.84,124.48,125.83,123.44,123.34,124.22,123.65,124.09,124.93,126.37,126.37,126.64,126.91,127.5,127.63,126.86,127.3,127.3,128.14,128.06,128.13,127.84,128.04,128.04,128.17,129.3,129.02,128.97,129.57,129.71,129.84,128.86,128.59,129.83,129.25,127.11,126.91,126.53,127,123.93,124.93,125.65,126.77,126.03,125.18,126.25,125.89,124.39,124.56,124.56,123.51,122.66,122.92,121.3,120.96,123.55,124.56,125.33,126.64,127.23,127.19,126.93,127.45,127.24,127.36,128.6,128.98,130.2,130.04,129.82,128.58,128.42,128.91,129.66,130.65,131.03,132.04,132.04,131.8,131.16,131.33,131.92,132.22,132.83,132.85,132.4,131.54,132.01,131.19,131.56,132.46,133.09,132.39,133.36,133.15,132.8,131.36,130.18,129.23,125.38,127.01,127.11,129.5,128.64,127.05,128.98,125.2,125.51,127.32,128.86,127.84,128.89,128.83,125.49,126.86,126.46,127.28,128.9,128.98,128.98,128.09,129.48,131.17,131.29,131.27,131.32,132.26,132.65,132.55,132.13,132.48,132.52,132.52,131.87,131.86,130.75,131.56,131.24,130.54,131.2,129.59,127.27,128.28,130.11,129.53,127.51,128.67,129.5,130.91,130.73,132.03,131.77,132.13,131.62,132.52,132.05,132.42,132.68,133.22,133.96,133.85,134.29,133.88,135.17,135.67,135.51,135.61,135.98,136.33,136.06,136.27,136.37,136.48,137.53,137.6,137.52,137,136.79,137.08,138.11,138.42,139,139,138.44,137.24,136.33,137.19,137.4,138.65,138.22,138.06,138.47,139.65,139.66,140.66,140.71,140.65,141.28,141.97,142.1,142.07,142.07,142.8,142.8,141.98,142.4,143.59,142.57,143.08,142.68,143.38,144.33,143.92,144.92,144.7,144.97,146.19,146.75,146.75,146.36,146.4,146.57,145.25,142.96,144.4,144.27,144.73,142.16,143.19,145.34,146.98,147.46,146.67,147.74,147.99,148.95,148.71,148.98,148.98,148.54,149.24,148.67,147.11,142.18,137.87,137.35,131.29,130.21,136.2,132.37,137.96,133.28,131.01,121.05,127.03,120.83,109.33,119.49,105.17,111.47,105.7,106.19,101.59,98.61,107.87,109.11,115.92,112.01,115.77,113.91,108.89,111.37,109.69,117.4,117.21,121.2,122.96,122.96,121.72,125.44,122.68,123.39,126.7,124.43,120.61,123.38,123.31,125.03,126.87,126.2,129.56,128.36,124.76,125.29,126.43,125.54,126.99,129.13,129.15,126.5,124.29,125.72,126.22,130.19,128.83,130.97,129.95,130.26,130.26,131.86,133.82,133.53,134.18,134.68,135.79,137.64,137.18,140.77,142.47,141.36,140.6,132.32,134.04,135.16,137.72,137.23,137.31,136.53,137.42,138.01,134.44,135.92,132.62,134.57,136.64,137.33,137.95,137.95,140.14,138.63,139.71,138.93,140.38,139.07,140.93,142.21,141.73,142.13,143.32,143.56,144.39,142.61,141.73,142.78,141.85,143.61,143.08,144.17,145.21,145.73,146.67,147.61,147.71,148.11,146.93,148.99,148.68,148.66,149.06,149.4,148.75,149.22,149.73,151.23,151.78,153.32,153.58,154.61,154.27,155.44,157.82,152.28,151.04,151.04,146.85,149.81,147.17,147.25,149.13,149.91,149.21,147.96,146.3,144.61,146.13,142.67,143.09,145.38,147.72,147.01,148.22,149.01,147.58,150.23,148.13,150.71,151.92,153.25,155.77,154.79,153.76,153.53,153.55,151.04,151.75,151.42,152.21,152.74,149.9,149.44,144.17,145.89,144.12,145.9,148.49,151.77,154.72,154.68,156.49,156.27,157.46,155.89,158.01,159.85,159.09,157.25,157.87,156.8,157.68,160.23,159.98,159.98,160.36,159.62,161.42,161.71,161.61,163.04,162.72,163.18,161.88,161.67,161.47,160.76,162.84,163.13,164.07,163.49,162.85,162.51,162.64,163.21,163.21,164.63,164.27,164.49,165.55,163.1,164.26,165.2,167.65,168.57,167.47,167.54,167.92,167.29,166.08,166.08,167.44,169.77,169.82,169.31,169.92,169.67,165.31,166.93,163.7,166.33,168.64,168.81,170.65,171.31,172.58,172.39,172.33,172.61,173.43,173.43,173.33,173.27,172.51,172.19,170.86,171.07,173.01,168.78,167.97,171.97,170.58,168.35,166.09,169.33,168.42,170.81,171.84,173.62,173.8,174.93,174.65,175.16,172.57,172.47,173.68,172.35,171.41,172.31,175.18,175.02,174.47,175.1,177.17,177.17,179.73,179.56,179.82,180.58,181.98,181.94,182.54,181.79,183.81,184.47,183.49,182.25,183.94,182.25,184.24,184.57,184.53,184.37,185.62,184.28,184.79,183.56,183.68,185.18,186.55,184.6,183,179.08,181.26,183.96,183.5,181.93,181.4,183.31,183.17,184.98,184.59,184.94,185.15,185.29,185.29,185.2,185.47,184.8,186.43,186.28,186.31,185.98,186.84,187.2,187.54,187.17,186.16,186.08,183.63,186.21,187.16,186.96,188.04,188.67,189.11,189.16,189.41,190.4,191.83,191.83,191.44,192.08,190.44,192.59,193.25,192.57,192.8,192.17,190.72,187.69,190.54,192.11,192.49,194.45,194.91,193.99,193.96,194.77,193.72,193.36,194.95,194.05,195.21,195.54,195.35,195.55,195.8,196.61,196.93,197.44,196.05,193.94,194.18,195.76,197.43,197.73,198.17,197.01,198.75,199.6,199.34,199.4,199.96,199.9,199.9,199.22,198.96,198.04,196.51,196.96,195.83,197.49,197.18,195.38,192.07,191.91,193.74,196.09,196.37,195.83,191.84,192.14,189.85,192.03,189.54,191.54,192.32,193.92,193.55,192.22,191.75,192.33,195.61,197.07,197.74,199.2,199.93,200.53,200.31,201.27,201.63,200.61,202.59,202.98,203.35,204.09,205.41,206.27,207.04,207.23,206.5,204.8,204.91,206.39,206.39,207.19,206.65,207.35,207.06,206.4,206.74,207.22,207.22,202.51,205.18,201.29,198.91,201.73,200.03,202.38,206.57,207.2,205.72,207.68,205.78,204.25,207.58,205.77,203.65,201.33,204.91,207,208.29,208.29,211.17,210.96,211.25,210.62,210.07,211.41,211.27,207.18,206.98,206.14,205.84,207.73,208.31,205.34,205.51,205.51,201.73,199.78,197.57,193.84,194.37,192.01,191.72,190.69,195.33,199.02,200.39,202.28,197.34,198.36,197.62,199.29,202.18,198.52,194.75,194,197.06,197.23,193.06,191.67,191.67,189.73,186.24,189.02,193.25,192.78,189.8,193.34,192.32,190.79,185.16,183.82,188.55,187.74,185.3,183.93,187.87,192.07,194.44,196.71,196.62,198.85,196.41,199.22,200.23,201.66,204.14,202.85,199.68,200.36,201.98,199.44,197.5,198.35,197.82,194.48,193.82,195.98,193.6,193.6,193.56,196.67,196.55,193.65,188.28,189.35,184.02,184.41,188.97,182.11,183.15,184.03,189.53,182.77,181.73,175.91,176.34,173.44,173.22,177.35,176.65,180.21,172.93,171.93,171.95,175.14,173.72,175.36,178.85,183.27,183.27,182.12,180.76,184.09,181.08,181.65,183.38,181.4,177.08,171.93,165.26,164.64,167.04,161.61,161.97,161.97,165.93,165.72,167.3,172.41,171.9,168.43,168.31,166.84,168.6,168.6,168.87,169.47,172.01,171.86,169.88,168.31,167.56,167.06,170.27,168.84,173.51,174.53,176.25,174.61,174.84,172.82,177.34,179.49,182.04,181.53,180.32,183.14,183,182.7,182.47,181.7,185.56,185.43,188.65,189.39,189.75,188.38,188.8,186.37,182.38,181.97,182.5,185.07,178.84,177.65,175.69,174.32,174.84,172.96,172.96,172.25,175.41,176.57,179.27,181.16,173.33,173.92,171.95,170.72,171.89,169.95,167.04,165.63,162.78,161.09,160.75,163.92,160.45,158.03,162.13,167.08,166.75,165.04,160.42,159.21,158.18,157.66,161.75,157.92,162.1,163.96,162.86,161.57,165.4,167.37,170.09,168.83,167.81,171.94,170.66,169.96,165.71,163.95,166.19,167.78,168.72,165.22,174.38,175.99,174.41,175.93,174.48,173.94,174.77,174.09,176.46,177.5,177.5,177.45,174.71,174.43,179.83,179.67,179.46,176.25,173.71,173.39,174.69,173.41,175.88,177.16,176.09,171.7,169.79,168.26,168.44,170.94,168.47,169.46,169.46,168.77,166.74,169.66,169.22,169.22,168.55,169.82,167.84,171.67,171.54,172.74,174.96,175.56,176.26,176.26,175.9,173.16,171.84,175.09,177.17,177.05,177.01,178.96,179.41,177.08,179.67,181.55,184.22,182.31,181.19,183.53,181.49,179.89,180.29,182.35,182.3,182.8,180.28,179.78,179.78,176.18,175.9,176.84,174.98,175.52,174.98,174.16,175.48,178.31,178.43,175.7,175.95,172.7,170.2,169.94,172.74,171.54,174.55,172.62,174.16,176.42,173.52,174.04,175.02,175.31,175.03,177.52,178.54,181.12,181.79,180.73,180.28,180.93,180.93,181.11,181.1,180.35,182.74,182.36,182.97,183.12,183.11,182.02,182.18,182.34,179.46,178.77,182.26,183.77,183.7,181.57,180.3,179,182.3,182.39,181.55,182.36,182.06,181.77,182.3,181.14,183.3,185.03,184.76,184.79,182.71,181.38,182.97,185.35,185.35,185.36,184.22,186.04,188.74,188.37,188.81,188.09,189.25,189.47,191.24,192.56,192.72,195.07,194.35,194.35,193.43,192.42,193.13,191.65,190.79,192.98,192.91,193.77,196.15,196.38,196.38,195.99,194.44,193.88,194.35,195.66,197.11,198.78,198.57,199.34,200.76,201.23,199.87,199.94,200.74,201.31,201.28,199.98,201.96,202.26,201.72,198.93,198.42,197.37,199.15,198.31,196.91,196.96,196.75,197.88,195.6,194.12,192.62,192.59,193.92,193.38,195.52,192.88,194.18,195.4,198.23,198.99,198.67,199.03,199.03,198.2,196.81,196.18,196.46,197.78,196.66,196.9,198.56,196.15,196.29,195.87,194.03,190.84,190.4,191.17,188.35,188.4,189.51,188.99,189.01,186.41,187.92,187.68,189.9,191.09,192.09,192.91,191.71,190.75,192.77,192.75,190.16,188.55,186.18,185.86,187.21,184.53,182.35,181.47,183.65,184.84,186.78,190.3,192.09,192.43,192.98,193.17,191.61,194.6,194.44,198.15,198.46,198.7,198.95,200.42,200.02,200.83,200.83,200.95,200.56,200.76,200.57,201.32,202.51,201.41,201.3,200.51,202.11,202.94,203.73,204.67,207.46,208.01,208,208.94,210.16,207.08,209.21,209.56,209.56,210.45,210.75,210.82,210.23,209.04,207.36,206.65,207.03,209.95,209.64,210.83,210.69,210.85,210.85,210.06,208.88,210.72,213.31,213.78,214.41,214.58,215.71,215.57,217.2,217.07,213.57,216.24,218.55,217.85,218.36,220.16,220.28,221.55,221.34,218.31,220.4,221.68,220.62,220.62,219.29,219.57,224.21,224.29,223.44,223.82,223.45,224.62,226.41,226.14,223.84,224.99,227.31,225.82,225.57,228.1,227.66,227.01,225.53,226.96,228.24,230.27,231.02,230.69,229.99,229.35,231.33,231.58,231.58,231.12,229.44,229.69,226.86,229.38,229.29,229.62,227.45,229.15,225.81,223.1,222.64,221.35,220.86,218.93,220.84,223.48,223.53,222.51,224.78,225.49,221.95,221.18,223.2,226.01,228.34,228.65,228.64,229.81,230.19,230.13,231.25,233.95,233.47,233.74,233.95,234.54,233.9,232.18,233.8,233.8,233.86,232.14,230.75,232.6,232.86,233.21,235.98,235.93,235.67,236.27,236.92,238.93,239.49,239.4,241.23,241.84,241.84,241.23,240.85,240.11,241.06,241.44,241.66,240.67,241.31,242.81,244.04,244.04,245.37,245.62,245.8,248.31,246.14,247.49,248.19,249.78,246.3,244.38,242.63,245.25,244.87,239.2,237.97,240.61,240.8,239.61,243.39,240.06,235.65,228.59,230.95,229.17,234.45,235.54,235.55,239.52,240.44,244.32,244.8,247.18,246.69,247.74,245.52,248.34,247.56,247.95,246.47,246.46,248.95,248.95,243.69,243.29,242.56,238.37,241.13,242.21,244.8,246.63,247.96,248.28,248.34,247.62,251.83,251.34,252.04,252.68,252.21,253.22,252.91,253.98,251.61,251.65,251.22,253.48,251.05,253.48,255.28,254.75,256.3,258.27,256.31,257.5,257.46,258.48,258.01,257.89,255.52,256.07,255.99,256.67,257.08,256.24,251.47,252.49,251.78,254.87,261.32,263.26,264.25,264.51,263.74,263.8,262.21,258.75,259.76,260.79,260.79,262.19,263.1,263.89,265.4,264.39,264.39,265.87,266.53,266.65,268.26,267.76,268.43,266.78,265.99,268.16,266.71,266.7,267.71,266.68,258.81,258.59,261.4,263.3,266.21,266.21,266.1,263.16,260.35,259.23,258.65,261.91,263.36,260.44,260.84,260.84,256.82,257.23,257.52,262.24,261.69,264.3,264.3,266.62,268.25,269.68,268.91,264.99,267.43,266.18,267.58,266.23,264.21,266.12,267.16,268.13,265.59,267.38,267.47,266.74,269.52,269.5,269.5,270.16,270.8,269.63,265.03,263.71,262.48,262.51,258.35,262.44,257.82,254.67,257.51,252.92,254.32,247.46,245.59,246.79,243.36,248.53,250.13,247.46,250.14,249.59,249.8,254.2,254.6,251.76,250.93,245.98,247.34,248.28,249.95,237.85,223.64,223.12,219.61,240.51,232.19,236.39,238.27,237.85,232.52,232.83,232.83,227.35,233.06,236.94,241.74,243.52,243.68,245.09,245.45,247,250.64,249.04,247.12,248.2,249.64,249.46,257.58,259.45,259.71,260.79,262.61,262.84,261.82,257.6,257.48,255.76,255.76,260.99,259.54,260.58,260.56,261.62,263.14,263.16,261.77,264.46,264.71,266.16,265.43,266.44,263.43,265.91,263.69,263.6,263.6,263.03,265.56,268.51,268.51,270.66,272.08,273.48,273.17,274.47,276.76,276.76,274.58,274.39,276.05,276.81,275.9,276.28,275.19,276.07,277.55,277.53,277.92,278.09,280.27,280.46,281.58,281.63,280.79,280.44,279.41,274.94,278.99,277.63,279.66,279.43,281.61,280.91,284.09,285.01,285.1,284.27,284.24,282.58,281.89,280.76,285.03,283.81,284.98,285.67,286.57,284.73,284.73,282.76,284.2,286.58,285.67,286.27,287.04,287.9,290.34,290.2,291.57,291.19,290.91,292.3,293.73,295.02,293.4,292.57,291.1,292.82,293.59,294.79,295.79,295.98,296,297.08,295.94,297.67,296.85,288.8,293.3,292.85,294.02,292.17,293.71,296.85,296.86,295.27,296.99,299.34,303.02,303.71,303.7,300.69,301.48,302,298.45,299.54,296.2,296.57,301.14,301.76,301.95,296.95,296.8,294.08,291.66,292.75,288.19,291.02,295.53,298.2,300.26,300.26,301.87,300.26,301,301.9,302.22,302.81,301.76,301.49,303.53,304.16,300.92,300.44,299.72,296.24,298.59,301.23,303.17,304.55,305.53,305.53,305.43,304.37,303.95,301.71,302.28,304.21,306.09,305.04,305.06,307.04,307.52,306.92,305.29,306.07,305.88,305.88,299.57,303.04,304.7,304.8,306.33,307.58,307.55,307.16,305.84,307.48,304.9,303.35,299.64,305.54,306.97,305.96,305.94,301.15,301.3,301.3,301.61,303.29,302.44,304.53,301.37,303.68,306.15,304.51,303.18,303.3,300.44,302.77,301.06,297.06,299.53,298.89,298.64,294.09,292.31,295.27,296.01,291.98,291.18,286.77,290.06,288.97,290.54,285.48,280.7,279.6,287.74,289.8,290.13,290.13,291.41,291.64,298.95,300.79,300.45,303.51,307.08,309.53,310.34,314.08,313.33,311.34,314.6,313.3,315.8,316.19,314.64,314.51,317.73,318.66,317.37,319.95,324.61,323.38,326.1,326.72,326.19,328.1,330.61,326.53,326.29,324.11,327.61,328.17,329.39,329.39,331.4,331.46,333.36,334.09,334.97,335.4,332.93,334.28,325.44,326.4,325.56,320.29,325.9,327.54,332.95,331.06,327.04,330.59,330.59,329.36,324.63,324.31,324.28,324.13,327.93,330.53,329.82,329.82,329.82,332.21,330.73,329.8,332.48,333.88,331.24,332.48,333.75,332.05,328.69,328.06,330.97,330.51,326.52,326.68,326.73,327.42,322.46,327.81,330.11,334.99,340.98,340.41,339.81,341.91,341.72,340.62,341.51,343.74,343.15,341.36,339.01,339.73,336.78,338.24,337.3,338.37,338.3,340.74,339.89,338.76,336.35,337.9,341.48,340.19,340.19,338.21,336.57,334.6,337.48,335.85,334.34,332.84,336.63,337.19,342.23,342.22,339.64,339.56,341.29,338.66,338.09,337.24,337.9,340.38,342.63,344.62,343.86,342.26,344.29,344.1,344.02,340.21,341.32,337.59,338.97,339.93,341.89,337.76,336.01,338.35,340.37,341.31,340.27,334.09,332.38,333.6,338.87,324.11,325.13,332.76,331.48,335.82,334.63,333.28,326.88,323.53,322.79,316.27,304.57,318.98,317.39,316.58,316.58,321.63,323.72,326.34,326.21,326.42,321.62,318.33,319.85,319.9,310.57,311.44,307.84,303.83,307.38,317.19,321.8,323.91,322.54,325.2,327.52,327.52,327.52],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.57,98.57,100.99,104.19,102.54,103.53,105.84,109.26,109.7,113.78,111.58,110.92,108.71,108.71,107.72,109.37,108.38,112.02,113.78,114,117.53,117.53,117.53,118.41,119.07,116.43,118.41,118.41,117.53,120.4,116.21,110.25,111.8,106.84,105.62,109.37,111.14,110.03,112.24,111.58,110.69,104.74,101.43,102.98,102.98,105.18,103.86,108.82,107.61,105.84,105.84,108.49,112.46,110.92,107.61,108.38,103.09,104.96,104.85,107.28,106.84,109.15,111.8,112.02,113.12,112.24,111.36,114.22,112.46,110.92,108.93,109.81,108.05,107.72,108.05,109.7,109.81,108.49,110.69,109.92,113.34,114.66,115.55,115.55,118.41,118.19,119.07,119.07,122.16,122.16,123.26,123.26,125.47,125.47,122.6,124.37,121.94,122.6,121.94,120.62,122.82,119.51,123.48,121.5,123.04,123.04,125.91,127.67,126.57,125.69,124.37,125.91,123.7,123.7,124.59,125.03,128.56,126.79,129.66,130.76,133.63,133.41,138.48,141.12,142.89,143.33,143.33,148.84,152.59,148.18,151.05,148.62,146.2,145.09,149.94,150.17,146.86,148.4,152.15,151.93,155.68,156.78,157,156.12,156.56,157.22,157,160.97,155.24,147.3,150.83,142.45,145.53,144.43,149.94,144.43,141.12,141.35,146.2,141.57,142.01,135.39,143.55,143.55,145.76,146.42,147.74,148.18,150.39,149.94,150.17,150.83,149.72,149.06,151.05,151.27,151.49,150.17,154.13,158.1,157.44,160.09,162.73,164.72,166.92,169.35,170.23,175.74,174.64,177.95,183.24,183.24,190.3,190.3,181.7,183.46,182.8,182.8,182.8,182.8,182.8,182.8,182.8,195.59,196.47,195.15,189.86,185.67,184.12,178.39,174.2,179.05,186.77,180.37,180.15,173.54,172.88,175.96,181.26,188.09,183.9,186.11,184.12,181.7,183.46,181.7,180.82,181.48,183.9,180.82,181.92,183.02,181.04,187.43,191.4,186.77,187.65,183.24,182.14,181.7,169.35,170.67,174.42,171.78,170.89,167.59,173.54,173.54,171.55,169.35,167.59,166.92,170.23,176.85,176.85,169.79,169.13,169.13,163.18,165.6,168.69,168.69,168.91,171.33,170.01,174.86,172.44,169.57,160.75,160.09,164.06,160.31,164.06,163.4,165.82,161.63,156.78,157.22,159.65,167.14,166.48,166.04,161.19,162.07,164.06,159.21,154.8,154.8,156.78,162.95,161.85,164.28,171.33,171.11,171.11,171.11,168.69,166.48,169.57,167.36,170.45,170.89,173.54,169.35,169.35,170.67,172.66,181.7,182.36,184.12,183.68,187.21,198.46,200,197.57,198.02,198.24,197.57,194.93,195.37,183.24,185.23,179.49,177.07,177.07,179.27,179.27,180.37,177.29,182.8,177.07,177.73,177.29,179.05,185.23,185.67,185.23,182.58,186.55,193.83,186.11,186.11,181.04,181.7,190.74,192.06,186.33,186.33,183.24,182.8,183.02,183.02,184.12,183.9,189.2,189.86,188.31,186.55,191.84,191.18,193.83,196.47,196.47,210.14,208.6,209.92,208.38,209.04,209.48,205.95,201.54,198.02,200.66,200.66,200.44,194.93,196.69,194.93,194.93,190.3,191.84,185.23,185.45,193.61,195.15,197.35,186.99,185.89,187.87,184.12,188.97,184.56,189.86,187.43,190.08,188.09,193.16,192.5,191.4,188.75,195.81,196.91,195.37,196.91,199.12,193.83,180.15,184.34,177.51,183.24,189.86,189.42,190.3,188.75,183.46,183.68,175.08,177.95,175.96,172,165.6,166.26,167.36,167.36,164.72,164.28,164.72,172.88,175.96,178.83,180.37,184.12,181.7,182.58,182.36,183.02,177.73,179.05,176.41,173.76,167.36,168.69,168.91,165.6,164.28,171.33,170.23,172,173.76,174.42,169.13,169.13,169.13,169.13,165.38,161.19,162.51,158.1,158.1,154.36,155.02,157,157,155.02,152.15,159.65,155.02,153.69,155.24,151.49,156.12,154.36,152.37,147.08,142.67,147.74,147.3,150.39,150.39,150.61,160.09,155.46,154.58,156.12,160.75,160.75,164.28,158.54,155.24,158.32,154.58,153.91,148.84,150.17,152.81,152.81,156.34,156.12,158.54,157.66,153.47,155.46,152.15,150.39,145.53,147.3,144.43,143.11,145.98,144.43,136.27,137.16,134.73,132.97,129.22,132.3,133.19,133.19,132.52,135.83,133.41,133.41,133.63,127.23,128.56,129.44,130.54,140.24,143.99,143.55,136.93,141.12,142.89,143.11,142.45,147.74,146.86,147.3,155.46,164.5,158.32,161.85,167.36,162.95,167.36,167.36,167.36,167.36,169.13,162.07,163.4,167.36,168.03,170.67,162.73,164.72,162.51,166.92,169.13,169.13,166.26,165.82,162.51,154.36,154.36,154.58,153.69,150.17,150.17,147.08,146.86,149.28,147.3,148.4,150.17,149.5,149.94,155.46,167.36,167.81,160.75,160.31,161.85,159.43,163.62,168.91,168.47,176.19,172.88,174.2,171.78,171.55,173.32,172.88,172.22,175.74,177.29,176.85,174.64,180.37,177.51,178.61,173.1,176.85,173.32,176.41,174.2,174.2,177.95,177.29,177.29,176.19,177.07,167.59,164.06,162.07,164.5,164.28,158.54,157.88,156.34,155.02,151.93,149.94,149.06,147.52,145.31,145.76,145.31,143.99,146.86,143.55,143.55,143.55,144.21,147.3,148.18,144.87,140.02,139.14,140.46,139.8,148.18,148.4,145.31,147.52,147.08,151.93,154.8,153.25,154.36,157.44,152.37,154.8,150.83,148.62,153.91,160.75,166.48,164.72,168.03,167.81,164.5,164.72,169.35,172.88,173.76,171.11,174.64,175.96,169.79,173.98,169.57,171.33,167.81,166.26,158.77,161.63,159.43,161.63,164.28,164.28,169.57,169.57,168.47,165.6,168.47,167.14,162.73,164.06,158.32,160.97,161.63,161.63,170.67,171.11,169.79,176.41,183.02,180.6,185.89,183.24,182.14,182.14,182.14,175.3,175.08,176.85,182.36,181.26,182.58,183.9,180.6,183.68,179.49,181.26,180.82,175.3,175.3,177.07,177.07,178.39,178.39,174.2,176.41,177.51,179.05,181.7,178.61,170.67,170.89,174.42,171.33,176.41,182.8,182.8,183.02,179.71,180.82,183.24,186.77,187.65,184.12,184.34,181.48,179.27,183.46,183.9,183.9,187.87,188.53,188.09,182.36,178.39,180.15,180.15,181.48,182.36,182.58,178.39,177.51,173.54,171.33,173.76,177.73,177.95,177.95,177.73,183.9,193.83,195.37,204.63,205.07,206.39,209.48,208.6,206.84,206.84,209.04,211.69,207.5,207.5,208.82,208.38,207.94,207.28,214.77,218.3,218.08,221.61,221.61,216.54,218.74,218.3,220.29,218.96,222.71,217.64,217.64,217.64,212.35,215.88,207.28,206.17,208.82,214.11,215.44,221.61,218.96,217.86,220.07,220.51,224.92,230.43,231.53,224.92,228.22,229.33,227.12,219.4,216.1,208.6,204.63,193.83,203.09,204.63,207.94,209.26,204.19,204.19,196.47,188.53,182.58,181.92,177.73,177.29,161.19,152.15,164.94,153.03,173.54,186.33,177.95,183.68,184.56,183.68,172.88,176.41,175.52,183.24,189.2,186.33,187.43,185.45,179.49,181.48,181.48,179.27,185.45,180.82,179.27,185.01,182.14,179.49,182.14,183.9,184.56,184.56,184.56,178.61,178.61,181.7,181.7,187.43,186.33,188.97,184.34,177.73,180.6,178.83,182.36,185.45,183.9,179.27,179.49,180.6,179.49,185.01,179.71,184.34,183.68,195.59,193.38,199.34,200.66,198.02,200.22,195.15,187.87,180.82,188.31,191.4,190.08,188.31,187.21,185.45,189.64,185.89,186.55,184.34,187.65,188.09,186.11,188.31,189.64,186.99,184.56,183.02,182.58,183.02,182.8,183.02,182.36,182.8,181.26,185.45,183.46,181.7,184.56,182.58,183.24,183.46,188.09,182.58,180.37,179.93,177.95,178.83,177.73,179.49,179.27,178.61,177.95,176.85,176.85,172.22,165.38,158.32,164.28,166.48,169.79,173.76,174.42,171.55,165.6,165.82,166.48,173.54,173.54,172.88,175.08,170.45,168.91,172.88,176.41,180.6,179.71,181.26,184.56,186.33,179.27,184.34,185.89,182.8,181.92,185.23,185.23,185.23,185.23,183.46,183.02,183.9,182.8,182.8,188.53,194.49,190.74,192.06,188.09,191.18,187.87,184.79,183.68,185.01,183.46,182.14,182.8,180.15,176.19,175.52,179.49,183.46,189.86,190.3,189.64,190.74,191.84,194.27,197.79,216.1,216.32,216.1,216.54,213.45,220.51,217.42,214.33,219.18,217.86,214.99,221.61,240.35,245.87,253.58,260.2,253.58,265.71,256.89,254.69,257.99,259.1,259.1,263.51,261.3,255.79,248.07,255.79,260.2,260.2,254.69,255.79,261.3,261.3,277.84,287.76,288.86,296.58,304.3,293.27,284.45,293.27,287.76,281.15,286.66,287.76,287.76,289.97,283.35,297.68,284.45,283.35,271.22,270.12,275.63,286.66,286.66,275.63,281.15,275.63,276.74,277.84,277.84,277.84,291.07,292.17,286.66,277.84,293.27,300.99,305.4,299.89,327.45,312.02,312.02,318.63,324.15,313.12,308.71,298.79,300.99,293.27,302.09,308.71,300.99,309.81,308.71,313.12,304.3,304.3,297.68,294.38,293.27,297.68,291.07,296.58,292.17,309.81,310.92,315.33,315.33,316.43,317.53,308.71,303.2,307.61,302.09,303.2,303.2,304.3,305.4,292.17,293.27,292.17,289.97,297.68,286.66,286.66,282.25,289.97,291.07,291.07,284.45,285.56,286.66,271.22,263.51,259.1,261.3,259.1,266.81,266.81,270.12,270.12,263.51,271.22,271.22,276.74,275.63,280.04,283.35,277.84,284.45,283.35,283.35,281.15,270.12,271.22,282.25,280.04,283.35,285.56,278.94,274.53,269.02,269.02,273.43,277.84,283.35,277.84,275.63,281.15,274.53,270.12,271.22,275.63,272.33,267.92,263.51,264.61,271.22,272.33,272.33,267.92,262.4,261.3,257.99,263.51,261.3,257.99,255.79,251.38,251.38,248.07,255.79,264.61,266.81,264.61,260.2,255.79,248.07,232.64,221.61,223.81,223.81,223.81,229.33,226.02,226.02,227.12,231.53,228.22,229.33,228.22,228.22,234.84,238.15,234.84,235.94,233.74,230.43,233.74,227.12,231.53,234.84,237.05,237.05,229.33,235.94,235.94,235.94,235.94,232.64,229.33,230.43,228.22,220.51,227.12,220.51,220.51,215.88,212.79,211.03,207.28,207.28,201.76,202.87,206.84,216.98,214.11,215.44,215.88,212.35,217.2,220.51,224.92,223.81,234.84,227.12,234.84,237.05,232.64,233.74,235.94,237.05,240.35,239.25,237.05,234.84,244.76,246.97,243.66,242.56,245.87,263.51,262.4,263.51,259.1,254.69,255.79,251.38,256.89,264.61,260.2,261.3,267.92,264.61,272.33,265.71,267.92,266.81,272.33,273.43,269.02,265.71,274.53,280.04,281.15,282.25,277.84,281.15,280.04,288.86,288.86,288.86,283.35,276.74,275.63,280.04,274.53,282.25,283.35,285.56,283.35,280.04,278.94,280.04,275.63,262.4,262.4,260.2,260.2,250.28,265.71,265.71,265.71,265.71,273.43,274.53,271.22,271.22,271.22,285.56,291.07,292.17,280.04,287.76,293.27,289.97,289.97,289.97,289.97,270.12,271.22,271.22,271.22,275.63,284.45,284.45,263.51,260.2,260.2,260.2,260.2,255.79,255.79,255.79,255.79,273.43,273.43,272.33,272.33,265.71,260.2,260.2,264.61,266.81,260.2,255.79,257.99,256.89,249.17,250.28,246.97,245.87,244.76,249.17,242.56,238.15,240.35,248.07,248.07,249.17,243.66,238.15,244.76,239.25,241.46,248.07,243.66,242.56,241.46,241.46,237.05,237.05,242.56,243.66,240.35,248.07,243.66,248.07,250.28,244.76,248.07,249.17,239.25,238.15,227.12,233.74,235.94,238.15,238.15,235.94,235.94,235.94,229.33,233.74,232.64,228.22,218.3,218.52,215.88,214.77,212.57,208.38,209.92,203.31,198.9,201.98,209.48,210.14,207.28,200.66,192.94,196.47,203.97,203.09,207.06,209.04,206.62,205.73,207.28,207.28,217.64,222.71,220.51,224.92,226.02,220.51,220.51,221.61,220.51,219.18,215.88,214.11,212.79,214.99,214.99,217.2,212.35,209.7,202.43,205.73,205.73,205.73,213.23,214.11,211.03,212.57,209.92,206.39,205.51,207.5,209.7,203.97,205.51,209.92,203.75,202.21,200.88,202.43,199.34,199.34,199.34,199.34,209.04,205.07,202.87,201.1,198.46,194.05,194.05,189.64,184.12,181.92,180.82,179.05,178.17,183.24,183.24,190.08,198.02,198.24,201.1,201.1,198.9,207.28,209.26,210.58,209.92,211.25,204.85,198.9,199.56,202.43,206.17,207.06,198.46,183.9,182.36,185.01,186.33,182.36,186.33,190.74,193.38,196.69,196.47,206.17,200.44,201.98,201.76,193.38,194.93,190.3,187.87,187.87,191.62,187.65,183.24,184.56,187.43,186.77,180.6,178.61,178.61,173.98,173.76,179.71,178.83,181.48,180.37,176.85,172.88,174.2,172.66,172,174.64,171.55,169.79,169.79,167.59,165.38,165.38,166.92,166.7,178.61,179.49,183.24,189.64,190.74,192.5,191.4,188.97,189.2,189.64,187.65,188.53,193.16,193.16,193.16,201.54,201.54,201.76,200,195.15,201.54,201.54,203.31,196.47,200.22,209.26,209.26,206.17,199.78,205.95,202.21,204.85,202.87,203.97,201.1,196.47,204.41,200.66,198.46,197.13,197.13,194.27,192.5,197.79,196.03,191.4,188.75,183.68,185.89,178.83,174.42,174.2,185.23,184.56,184.34,191.62,195.15,192.5,188.53,194.93,191.62,195.81,195.37,192.28,186.33,186.55,184.79,196.47,200,202.43,199.12,195.59,196.91,195.15,193.16,194.49,193.38,196.47,192.28,188.53,192.72,195.81,197.35,197.35,198.9,198.02,195.59,195.59,195.59,192.5,191.62,190.3,192.28,190.52,199.34,202.65,206.39,214.55,216.54,215.88,215.44,228.22,240.79,240.79,243.22,239.47,243.22,243.22,239.69,239.69,238.15,241.9,254.47,253.14,263.51,261.96,262.4,262.18,253.14,256.01,253.8,251.38,250.5,250.28,249.17,252.04,256.23,254.02,259.32,259.98,257.33,250.94,246.53,243.22,250.06,254.47,251.6,260.2,258.43,259.76,259.1,257.77,253.8,251.38,250.06,249.17,273.43,282.25,272.11,275.85,263.51,264.61,264.83,268.8,261.52,261.3,261.3,254.24,253.36,253.36,255.35,253.14,258.43,256.67,256.89,255.79,266.59,256.89,255.57,261.52,263.29,268.58,264.61,262.84,263.29,260.64,261.3,250.72,255.57,257.33,261.3,269.46,269.9,262.4,262.84,260.2,256.89,258.65,257.99,253.58,252.92,252.92,252.92,252.92,252.92,254.47,265.05,265.49,265.49,263.51,262.84,273.87,274.97,273.65,286.66,286.66,277.18,278.28,273.43,279.6,281.15,264.61,262.62,262.62,256.45,265.27,276.3,277.4,293.27,287.54,281.37,282.25,287.76,290.63,286.66,295.7,291.73,286.44,289.75,291.07,289.53,286.88,282.25,288.2,289.75,287.54,295.26,292.39,289.08,277.62,276.96,276.96,281.15,284.23,288.86,289.31,301.43,308.71,308.71,304.74,309.81,309.81,310.03,310.03,310.69,309.59,312.02,312.02,314,301.65,300.77,303.2,299.89,302.98,294.38,299.89,295.7,295.7,291.29,288.86,300.33,311.58,314.44,310.47,312.02,302.98,299.89,297.68,301.87,297.02,292.61,297.46,291.73,304.3,304.3,314.88,314.88,314.88,330.76,327.89,328.34,323.7,333.63,329.88,328.56,345.09,355.9,356.78,339.14,348.4,344.43,344.43,367.14,365.6,359.21,363.62,379.05,367.36,365.38,360.75,357,355.46,362.29,353.25,345.09,374.86,374.42,373.54,389.42,399.56,392.94,403.53,409.04,410.8,395.15,414.55,403.09,399.56,403.31,403.31,415.44,413.23,414.99,394.93,394.05,401.98,382.14,378.39,377.07,396.47,376.19,392.06,387.87,384.12,384.12,382.8,381.92,381.92,396.03,392.5,386.77,396.69,405.29,408.6,408.6,425.58,418.74,419.18,423.37,435.94,441.01,437.93,444.32,446.53,446.53,431.53,417.2,428.22,426.24,427.12,427.12,457.55,458.65,468.58,474.09,489.53,487.32,491.73,517.09,514.88,523.7,515.99,491.73,496.14,522.6,521.5,521.5,519.29,511.58,520.4,507.17,520.4,514.88,525.91,527.01,531.42,513.78,507.17,513.78,486.22,468.58,461.96,452.04,452.04,459.76,418.96,422.93,431.31,416.54,429.11,426.24,381.92,344.21,360.97,373.32,360.31,378.17,390.3,401.1,411.69,411.69,440.35,427.56,440.35,424.7,421.39,409.04,396.03,385.89,395.37,374.2,383.02,383.68,371.11,341.35,351.49,344.87,346.2,342.89,346.64,372.22,358.99,358.99,358.99,358.99,336.93,346.42,357.22,360.53,364.5,398.9,405.29,385.01,385.01,372.88,372.88,383.9,407.72,392.5,392.5,411.69,410.14,410.14,425.36,416.1,432.19,413.01,420.95,414.11,432.19,437.05,443.22,432.19,419.63,429.99,410.8,401.76,427.78,426.02,431.75,431.75,442.12,424.7,409.7,403.31,381.48,392.94,378.61,376.19,376.19,372.22,389.64,390.3,390.52,371.11,355.24,352.59,350.17,363.62,370.45,381.48,368.47,372.44,375.74,378.83,388.31,386.99,395.37,405.73,404.63,385.89,371.55,373.98,371.55,371.55,375.08,384.79,383.46,383.46,377.51,401.1,440.57,429.99,429.33,452.04,448.73,428.45,429.99,437.05,463.07,472.99,467.48,480.71,497.24,484.01,487.32,487.32,487.32,487.32,487.32,439.25,420.95,421.39,438.37,448.73,447.63,436.82,440.35,438.59,459.76,463.07,467.48,463.07,481.81,467.48,461.96,452.04,442.12,447.63,439.25,419.4,419.4,410.36,425.8,424.26,424.26,414.33,414.11,438.59,440.35,450.94,454.24,447.63,453.14,463.07,475.19,466.37,458.65,471.89,456.45,439.47,420.51,434.4,436.38,429.11,401.76,363.4,373.76,363.84,403.97,398.68,397.35,398.24,383.68,385.89,385.89,389.42,383.24,399.12,393.16,406.62,401.32,398.68,391.4,391.4,410.14,410.14,410.14,420.73,419.63,419.18,429.99,437.71,454.24,442.12,450.94,439.69,445.42,442.12,434.18,441.01,447.63,446.53,458.65,467.48,450.94,457.55,457.55,479.6,495.04,495.04,504.96,508.27,529.22,519.29,519.29,546.86,549.06,543.55,542.45,566.7,572.22,614.11,630.65,646.09,626.24,643.88,629.55,615.21,614.11,596.47,597.57,621.83,619.63,654.91,649.39,661.52,658.21,652.7,594.27,593.16,600.88,592.06,593.16,594.27,586.55,577.73,578.83,581.04,603.09,568.91,568.91,581.04,570.01,577.73,565.6,588.75,593.16,613.01,609.7,609.7,589.86,579.93,563.4,540.24,553.47,572.22,576.63,573.32,592.06,593.16,564.5,574.42,578.83,585.45,603.09,610.8,635.06,670.34,676.96,724.37,729.88,767.36,735.39,783.9,783.9,773.98,796.03,788.31,786.11,742.01,769.57,766.26,793.83,872.11,872.11,872.11,872.11,872.11,872.11,943.77,915.1,907.39,931.64,997.79,1026.46,1070.56,1056.23,1061.74,1055.13,1124.59,1179.71,1148.84,1230.43,1252.48,1232.64,1367.14,1292.17,1276.74,1307.61,1278.94,1336.27,1364.94,1360.53,1349.5,1234.84,1336.27,1256.89,1239.25,1259.1,1148.84,1146.64,1144.43,1155.46,1199.56,1168.69,1186.33,1230.43,1217.2,1195.15,1199.56,1272.33,1248.07,1294.38,1245.87,1259.1,1221.61,1168.69,1214.99,1217.2,1206.17,1278.94,1287.76,1296.58,1296.58,1320.84,1411.25,1435.5,1435.5,1492.83,1534.73,1600.88,1636.16,1667.03,1640.57,1651.6,1627.34,1636.16,1651.6,1667.03,1684.67,1638.37,1631.75,1664.83,1691.29,1622.93,1764.06,1854.47,1898.57,2004.41,1830.21,2000,1984.56,1856.67,1850.06,1955.9,1931.64,1896.36,1958.1,1940.46,1940.46,1940.46,1940.46,1971.33,2092.61,2097.02,2216.1,2244.76,2423.37,2339.58,2339.58,2070.56,1872.11,2074.97,2037.49,1843.44,2068.36,2105.84,2050.72,2006.62,2147.74,2138.92,2328.56,2233.74,2220.51,2057.33,2174.2,2194.05,2057.33,2057.33,1925.03,1779.49,1977.95,1830.21,1931.64,1953.69,2019.85,2277.84,2200.66,2264.61,2293.27,2432.19,2504.96,2546.86,2487.32,2571.11,2699.01,2696.8,2701.21,2694.6,2848.95,2866.59,2851.16,2835.72,2835.72,3190.74,3190.74,3530.32,3647.19,3717.75,4145.53,4046.31,4357.22,4343.99,4011.03,4057.33,3847.85,3847.85,4277.84,4280.04,4280.04,4524.81,4945.98,5047.41,5144.43,5210.58,5203.97,5203.97,5067.25,4564.5,4213.89,4884.23,4515.99,4632.86,4740.9,5045.2,5252.48,5558.99,5920.62,6094.82,6436.6,5633.96,5779.49,6432.19,5894.16,5794.93,5843.44,5644.98,4822.49,5347.3,5166.48,4853.36,4577.73,4820.29,4807.06,4068.36,4218.3,4590.96,4061.74,4061.74,3889.75,4048.51,4035.28,4231.53,3878.72,4004.41,3417.86,3089.31,2915.1,3788.31,3455.35,3477.4,3678.06,3296.58,3135.61,3131.2,3142.23,3316.43,3512.68,3627.34,3627.34,3664.83,3307.61,3728.78,3814.77,3684.67,3700.11,3722.16,3814.77,3644.98,3691.29,3733.19,3556.78,3519.29,3631.75,3931.64,3953.69,4092.61,4086,3995.59,3742.01,3726.57,3878.72,3847.85,4094.82,4119.07,4057.33,4105.84,4105.84,4105.84,3898.57,3891.95,3916.21,4041.9,4059.54,4059.54,3909.59,3799.34,3706.73,3706.73,3539.14,3181.92,3129,2782.8,2804.85,2815.88,2696.8,2853.36,2696.8,2815.88,2811.47,2957,3278.94,3364.94,3126.79,3245.87,3082.69,3078.28,2787.21,2496.14,2504.96,2672.55,2815.88,2765.16,2681.37,2469.68,2421.17,2522.6,2608.6,2454.24,2392.5,2553.47,2271.22,2321.94,2447.63,2727.67,2778.39,2846.75,2948.18,2762.95,2721.06,2800.44,2710.03,2796.03,2568.91,2626.24,2546.86,2593.16,2699.01,2701.21,2749.72,2606.39,2595.37,2597.57,2597.57,2500.55],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,97.77,95.58,94.08,94.08,96.78,95.97,94.89,94.59,95.88,96.48,97.81,95.75,95.19,95.19,93.3,95.79,93.18,94.25,93.95,98.07,101.12,100.94,102.88,103.78,103.48,106.22,106.39,105.58,104.46,105.58,103.91,104.94,103.22,102.58,99.23,98.8,98.63,100.21,100.21,102.02,101.93,100.77,99.74,101.97,100.6,105.36,106.01,109.74,110.34,110.04,108.93,107.94,108.07,110.3,109.79,112.1,111.76,110.73,112.49,109.53,111.85,113.61,122.02,123.43,123.13,122.32,124.33,124.03,122.92,122.7,121.29,122.83,122.4,118.63,116.65,114.55,114.76,114.76,116.44,116.48,117,120,117.25,114.03,115.84,114.98,118.58,118.76,121.42,119.18,120.17,119.27,121.03,120.43,123.65,125.84,124.59,124.16,123.73,124.55,115.88,117.94,119.4,120.43,121.42,124.42,126.31,127.73,127.73,131.76,132.06,132.02,133.95,133.95,135.49,139.48,139.27,131.33,133.91,135.36,133.3,131.16,128.15,133.91,132.32,137.38,136.87,136.18,139.48,135.88,138.37,135.06,128.15,125.06,125.06,130.94,129.18,129.61,130.9,134.64,134.98,133.61,136.44,136.14,136.91,136.57,137.34,137.38,135.92,128.33,127.94,129.79,125.67,120.69,121.63,122.88,119.44,119.83,122.7,123.78,122.66,117.98,120.21,125.49,127.38,131.72,127.12,130.39,126.87,130.69,130.69,129.7,130,133.39,135.11,135.67,137.21,139.91,139.91,137.64,138.41,140.73,139.27,143.52,147.17,148.45,148.41,148.71,152.06,154.29,154.38,154.12,154.81,149.66,146.7,159.18,162.92,168.8,171.72,173.26,169.79,168.97,170.26,175.79,180.17,178.58,174.16,173.39,178.07,173.35,178.76,177.3,178.11,178.37,178.54,176.22,174.25,175.32,178.76,190.17,190.47,190.3,187.6,185.62,188.63,189.23,186.7,192.19,195.71,196.57,194.68,198.2,198.11,204.46,212.02,210.9,210.9,213.22,206.22,205.71,187.73,181.93,180.21,171.24,176.87,178.45,185.41,185.45,184.59,179.66,180.47,181.29,181.97,187.6,188.76,196.35,190.64,189.36,189.36,181.33,182.32,179.44,176.48,187.42,193.05,201.2,196.57,195.49,184.42,185.88,183.78,183.73,183.73,184.21,189.96,188.8,183.48,184.03,188.63,184.89,184.59,187.42,185.79,178.84,187.64,182.36,175.19,169.1,188.33,180.3,171.67,173.43,181.07,182.96,186.48,186.7,189.74,189.74,192.7,191.16,189.91,199.7,205.92,208.5,209.48,204.38,210.77,223.3,230.64,231.63,237,234.29,254.81,255.06,256.57,252.53,260,258.11,262.45,262.1,252.88,232.66,238.45,224.89,220.99,223.78,223.78,214.85,221.24,229.14,213.91,207.98,205.84,216.65,216.65,225.71,224.16,221.67,224.29,231.8,220.69,217.25,210.39,202.19,204.29,215.19,203.95,197.34,200.82,196.95,200.09,204.21,208.07,208.45,218.93,226.01,222.4,227.47,231.8,242.49,234.76,229.14,238.11,253.35,257.38,263.91,263.3,263.3,268.76,268.54,247.17,252.1,253.65,254.98,255.02,255.92,263.48,263.48,259.87,257.73,253.99,249.91,250.86,254.29,253,255.11,245.06,228.15,234.29,224.29,228.07,225.06,233.82,220.94,220.94,226.78,228.45,233.09,239.23,232.53,237.98,241.85,240.99,244.46,246.57,241.29,236.14,233,228.2,229.14,230.73,231.59,227.51,226.57,224.42,229.18,226.65,226.05,227.64,229.14,224.29,220.47,220.34,217.25,203.82,202.15,202.19,206.31,214.33,215.62,213.3,217.6,223.48,224.64,222.45,226.44,225.41,225.41,222.88,212.62,191.63,192.53,192.7,187.12,179.14,187.21,190.13,187.04,194.55,193.39,197.68,192.02,193.82,191.59,190.34,193.09,194.12,193.78,196.39,193.78,189.53,187.04,184.85,181.42,178.58,180.13,182.27,181.72,185.45,181.76,177.25,173.61,170.64,166.01,152.06,157.85,151.93,148.76,154.55,161.89,172.19,173.05,171.33,170.82,175.67,173.56,167.85,160.69,162.45,163.22,171.29,169.27,158.07,155.02,156.14,156.14,156.22,156.95,158.8,166.14,162.7,165.49,171.8,158.28,158.28,161.67,151.55,149.36,151.12,154.64,150.3,146.78,145.41,146.39,134.81,134.25,130.13,124.55,124.55,132.58,137.04,135.49,136.18,140.56,133.05,140.34,145.92,144.81,152.1,154.12,154.55,148.8,145.88,144.12,145.41,153.48,153.48,145.36,146.95,157.04,167.21,163.43,160.47,164.12,164.03,169.96,169.4,168.97,178.2,169.01,165.58,165.58,173.39,178.88,181.24,180.21,180.21,180.09,181.16,178.24,182.7,183.48,184.38,177.34,175.45,178.45,176.22,171.63,162.79,162.36,165.88,167.51,168.45,166.65,164.85,169.7,170,173.26,172.23,188.8,178.63,174.03,173.05,168.37,168.84,177.38,181.33,182.15,188.41,184.08,185.92,184.12,179.06,180.99,181.46,180.3,179.48,183.52,185.19,186.27,186.27,186.27,183.56,184.68,183.48,180.69,180.73,180.52,179.83,182.66,185.97,180.82,172.79,170.6,168.54,167.12,160.43,165.28,164.85,160.13,154.76,148.58,152.96,149.06,145.15,145.92,145.92,141.37,142.88,143,139.96,140.3,148.03,143.09,143.65,145.88,149.96,149.53,141.46,143.26,140.17,139.18,147.17,145.67,146.57,142.7,142.45,140.26,158.97,163.39,165.62,172.15,169.96,169.91,169.91,169.18,173.43,177.47,184.12,186.61,191.03,190.56,184.81,186.14,191.72,195.36,202.53,201.5,205.97,205.02,203.82,200.94,203.69,192.66,187.12,189.18,180,182.92,179.18,182.96,178.2,180.82,189.57,180.43,181.29,186.91,193.18,189.83,189.57,192.19,184.38,186.39,182.15,185.19,191.72,194.29,194.29,193.09,200.9,210.43,210.17,210.86,211.97,216.65,216.48,216.74,215.24,218.2,216.65,213.82,210.99,212.88,208.2,212.32,208.58,185.45,183.91,181.55,180.17,186.52,191.2,189.53,183,184.03,185.75,193.56,192.53,199.4,193.82,195.28,186.57,194.08,191.67,191.67,202.15,206.14,208.97,206.48,205.49,204.08,207.64,212.83,208.93,204.64,207.73,202.53,198.54,201.29,198.71,200.86,204.76,205.24,199.91,195.58,195.49,196.87,203.95,200.52,206.7,206.7,203.91,199.1,194.12,198.71,200.09,205.71,199.36,203.69,211.42,218.76,219.74,227.21,227.47,227.64,234.03,236.31,237.77,237.85,237.85,236.52,231.89,228.37,230.82,237.73,234.03,229.91,250.09,246.87,245.97,243.22,246.57,246.87,241.07,247.55,247.47,247.47,253.09,253.95,254.08,247.9,237.81,242.36,237.34,236.18,227.85,230.82,238.2,243.65,251.85,244.12,246.05,245.71,254.38,254.64,251.07,251.07,247.85,257.47,253.22,244.59,236.09,223.61,224.76,217.08,225.58,234.29,222.32,237.3,230.56,220.9,197.3,205.41,187.64,166.57,184.51,147.94,160.43,148.88,155.75,154.98,164.16,185.71,182.4,192.23,186.61,191.07,180.52,171.2,176.35,176.91,199.01,199.74,207.25,197.98,197.98,198.15,204.38,199.27,195.41,196.14,186.27,177.73,188.45,187.85,189.53,194.33,194.46,213.86,205.54,193.39,190.82,194.89,197.77,199.96,207.08,206.87,196.09,186.82,196.27,190.6,197.08,193.65,200.17,194.08,192.88,192.88,196.57,212.23,199.44,205.62,198.88,200.94,209.96,219.83,230.56,230.47,228.11,225.19,208.24,208.97,211.33,218.97,218.71,216.65,218.15,219.53,213.91,207.25,211.12,208.11,210.94,221.12,213.3,213.86,213.86,218.54,210.69,213.35,214.51,217.6,212.27,213.35,216.78,215.02,212.32,219.79,221.12,221.67,225.92,214.68,221.42,214.98,216.27,217.77,214.85,216.27,220.17,219.1,209.01,209.23,210.94,204.98,208.07,198.03,195.71,194.08,190.56,189.06,184.51,183.09,187.81,193.56,192.96,191.5,196.09,195.32,196.39,205.28,198.84,199.48,199.48,193.26,193.78,192.58,197.81,210.43,210.52,215.49,218.8,217.77,210.94,213.3,213.95,212.32,210.9,213.39,217.64,201.55,205.67,199.79,204.29,203.09,207.77,214.16,214.12,217.51,222.53,221.59,222.92,221.5,225.88,229.74,228.8,233.39,226.82,223.78,223,214.59,216.65,216.05,213.35,219.23,223,234.25,236.74,240.17,237.81,241.89,241.42,248.63,265.49,266.05,260.69,265.36,263.52,275.45,274.46,272.23,272.23,275.67,275.06,287.9,296.61,300,314.76,311.63,314.12,306.48,305.92,302.7,307.04,313.95,313.26,310.13,306.7,306.74,302.32,300.21,302.92,302.92,303.26,301.33,308.67,322.66,317.81,331.59,330.94,339.53,332.27,337.64,341.03,342.96,348.93,346.44,346.44,366.95,358.37,364.85,353.13,348.84,341.24,322.27,336.44,335.92,345.19,350.3,339.53,348.71,348.07,360.56,357.6,353.43,371.16,377.73,377.73,376.57,369.31,380,390.39,370.3,378.67,397.08,378.2,392.83,406.7,390.94,382.45,361.93,381.67,365.02,383.26,366.57,383.3,376.7,381.33,392.4,406.7,385.49,388.45,391.76,366.52,356.22,360.9,377.64,371.63,371.42,378.58,396.61,396.61,402.36,401.24,403.26,408.97,409.01,410.26,395.49,389.14,387.42,389.1,379.44,375.45,384.08,363.56,369.23,377,383.95,369.23,377.94,369.4,364.89,362.27,365.45,363.95,369.01,347,346.27,329.61,331.29,342.06,345.02,338.54,343.05,348.2,346.44,355.79,348.63,352.96,360.21,361.12,361.12,361.16,361.97,352.06,359.48,360.69,345.62,337.6,340.26,340.52,345.45,352.7,345.45,346.09,330.26,330.77,333.3,339.14,345.84,352.06,357.85,355.92,364.72,343.82,344.76,344.76,347.98,335.71,330.94,337.94,341.46,336.7,336.87,330.13,321.93,320.09,323.56,331.29,324.16,325.92,327.47,318.54,324.25,330.82,332.96,333.22,347.04,351.85,349.74,351.93,344.25,325.79,322.02,301.5,304.38,304.42,303.78,303.09,301.63,301.42,307.9,308.93,317.77,312.32,317.6,313.99,316.31,316.39,317.55,316.78,316.78,316.05,310.17,312.75,315.45,319.1,315.41,316.82,320.3,318.88,310.6,309.61,317.47,317.77,317.81,322.66,313.73,307.47,304.64,304.68,303.09,302.58,300.17,302.75,300.94,297.08,286.35,284.89,290.99,290.47,288.67,290,293,294.59,289.74,295.11,295.88,292.88,298.63,296.57,303.43,303.69,305.79,310.04,312.96,320,324.42,315.06,319.96,331.76,329.53,329.66,323.86,330.56,356.35,359.91,366.57,370,370,358.03,369.7,360.52,365.45,355.71,350.3,353.86,368.37,369.18,364.51,367.12,362.02,357.47,367.64,354.89,356.22,352.06,389.18,387.73,405.24,405.24,405.28,398.88,412.75,402.96,399.79,410.94,413.48,405.15,410.52,405.36,402.96,404.29,408.2,410.39,417.85,417.85,398.58,386.27,365.11,351.63,356.01,346.44,351.8,337.85,340.21,353.09,349.57,362.7,351.8,348.37,347.08,361.03,378.2,390.64,385.24,385.67,412.02,412.27,402.27,389.7,389.7,388.71,374.72,381.24,386.7,381.37,370.21,400.43,382.75,351.55,324.89,331.16,340.94,324.98,312.53,297.85,313.78,341.93,345.58,340.82,336.27,339.57,324.68,335.67,335.19,342.75,352.15,339.74,334.29,326.95,333.35,320.21,316.65,314.51,309.61,309.14,308.84,310.64,300.99,300.99,305.36,312.15,314.16,304.38,297.9,300.94,287.9,285.28,301.2,292.66,303,305.84,315.97,305.97,301.93,291.55,295.75,287.38,290.6,308.67,302.45,319.66,304.94,297.85,295.71,298.67,285.92,291.29,303,314.68,314.68,316.91,315.67,323.48,300.17,302.36,303.69,294.42,283.35,268.76,252.53,251.93,253.73,236.09,239.27,239.27,243.78,241.8,241.29,250.82,252.27,248.33,240.43,237.25,230.26,230.26,243.48,246.22,252.58,253.82,248.11,253.99,252.62,254.72,264.08,259.44,267.81,271.67,273.13,263.05,258.15,256.05,265.62,266.39,265.49,268.41,268.11,275.75,278.33,268.07,263.73,253.86,263.52,267.47,279.14,277.68,274.08,264.46,270.3,259.7,250.26,248.33,250.26,262.66,247.34,244.68,241.63,242.62,245.97,241.76,241.76,237.04,236.05,237.73,246.52,248.67,230.13,227.94,226.14,226.82,223.61,218.03,215.02,213.13,215.02,209.79,217.08,218.88,214.64,215.02,221.97,231.59,234.89,234.42,227.08,220.52,230.52,226.39,235.45,226.27,229.61,225.54,227.6,230.47,240.56,241.37,239.79,237.98,224.08,231.93,232.19,235.45,229.4,229.53,241.03,242.75,246.74,240.21,258.67,268.33,265.15,270.82,252.66,252.1,251.42,245.32,251.59,252.92,252.92,250.69,239.27,236.57,247.42,238.15,234.68,231.93,230.39,230.99,236.91,235.49,237.55,237.08,234.29,223.35,223.48,221.97,217.51,219.7,212.15,215.45,215.45,214.68,210.82,217.38,214.51,214.51,216.18,232.62,234.81,243.65,241.89,245.54,249.18,245.79,244.33,244.33,243.99,242.53,241.89,250.9,265.32,262.92,264.12,269.53,274.12,264.85,258.8,268.67,271.12,267.85,257.42,266.65,258.58,258.28,256.74,258.03,266.39,265.41,257.73,253.26,253.26,247.21,244.55,252.15,249.7,248.5,248.15,246.09,242.19,243.69,243.91,238.45,244.16,238.63,235.75,231.33,232.92,232.32,242.79,243.18,247.38,251.63,249.66,263.26,262.49,256.61,254.42,272.7,270.77,258.97,255.84,245.79,244.72,251.33,251.33,271.55,272.83,265.92,270.39,268.8,268.41,265.79,260.3,263.78,262.36,255.41,249.53,261.89,265.67,276.22,267.6,265.67,261.42,259.7,262.79,261.24,261.5,257.47,264.42,261.46,277.42,273.52,278.63,290,292.58,284.25,283.3,285.54,298.76,317.3,317.3,307.68,292.7,296.52,296.87,290.86,289.87,287.81,280.34,280.82,289.48,291.29,296.65,295.36,290.39,290.39,287.12,282.4,284.33,280.17,280.9,286.65,287.85,276.09,270.86,274.25,274.25,266.35,262.79,260.3,268.15,272.96,273.78,276.95,275.02,279.66,278.71,278.8,277.64,281.76,281.03,281.89,289.18,305.02,305.58,306.39,303.69,292.58,296.91,300.04,297.77,290.34,286.27,280.86,276.27,293.05,280.39,275.62,272.79,272.92,274.51,272.15,279.79,273.35,273.48,280.3,286.18,292.23,300.17,302.1,302.1,301.67,302.19,299.87,301.2,300.56,301.76,304.08,308.11,299.91,302.58,303.48,299.06,291.42,295.62,294.33,291.59,292.75,279.83,291.97,291.67,291.12,292.32,296.35,300.26,298.2,296.44,301.33,299.36,297.04,296.48,296.14,296.74,289.83,288.5,287.04,292.15,285.41,276.95,281.76,283.56,287,297.85,302.32,311.5,312.96,312.45,310.21,315.75,323.43,320.94,331.2,331.07,329.06,332.88,337.42,329.23,330.9,330.9,329.91,332.66,326.7,329.14,326.7,325.88,318.84,316.27,313.86,316.09,321.72,333.86,335.45,342.45,352.75,349.4,350.04,352.66,337.73,366.87,371.2,371.2,373.65,371.93,369.1,366.27,353.39,353.05,354.98,358.15,364.59,357.64,353.56,357.9,353.61,353.61,363.13,357.42,364.03,375.58,383,375.67,378.03,382.83,377.9,382.27,369.79,368.03,367.42,371.16,373.3,363.09,365.54,364.29,367.21,367.81,349.91,351.2,350.34,341.2,341.2,346.39,349.74,368.71,369.1,383.95,394.21,385.02,388.88,408.37,411.03,405.45,410.13,424.81,418.97,405.62,418.11,404.12,392.4,400.21,402.49,403.43,413.09,471.46,473,502.7,509.87,511.8,505.97,505.97,533.48,526.82,549.4,532.58,530.39,527.68,526.31,524.46,547.25,525.84,520.9,522.62,499.27,480.39,458.24,468.33,482.66,479.74,478.88,492.88,490.82,484.81,470.82,482.1,492.27,515.58,511.63,512.1,505.62,520.34,527.9,535.67,548.54,548.88,537.73,553.65,547.21,541.97,541.93,555.75,555.75,569.4,564.72,542.02,536.48,550.09,543.52,573.86,558.24,561.97,578.63,579.7,604.08,614.33,606.7,634.46,658.58,658.58,618.84,598.88,596.61,605.67,610.99,567.51,564.51,564.46,569.06,587.21,587.21,564.81,560.9,562.83,585.36,558.93,573.18,561.67,547.17,512.88,504.08,490.39,494.76,490.34,473.3,461.16,469.57,462.88,440.17,471.33,435.67,397.85,388.07,381.97,372.53,395.15,399.48,406.18,418.2,430.94,459.01,463.48,466.22,463.48,464.94,447.47,441.42,424.51,420,407.12,410.17,413.05,413.05,380.17,383.22,383.65,370.73,370.26,372.75,389.06,374.29,391.5,374.16,380.82,374.89,383.05,390.13,401.59,403.43,411.03,471.59,461.37,445.11,430.52,428.54,437,438.84,441.67,440.09,436.48,453.61,458.88,464.98,447.73,468.84,480.9,477.04,468.15,462.75,450.86,458.58,463.13,456.61,464.29,446.7,427.68,428.03,436.61,452.75,479.96,486.74,480.26,466.31,446.78,428.84,425.67,413.48,418.5,419.44,422.19,441.03,440.52,448.41,436.91,421.46,421.46,420.39,422.96,428.5,442.92,432.92,434.21,441.29,421.03,438.03,421.63,439.91,464.64,466.09,445.92,373.78,386.78,385.06,383.18,383.18,385.49,380.39,366.14,361.2,374.81,385.71,426.01,437.38,426.65,426.65,426.35,407.98,417.85,442.88,440.34,453.86,453.86,469.44,468.8,449.96,442.88,391.03,378.76,382.02,397,391.59,385.92,389.1,401.72,405.75,396.14,411.72,403.78,393.48,410.56,427.12,427.12,458.33,447.9,442.83,424.21,409.49,400.09,419.36,394.08,401.85,388.58,391.42,404.89,383.13,398.97,373.73,382.19,410.47,407.21,432.58,442.53,436.57,438.03,442.06,406.52,416.05,404.21,395.41,391.24,379.57,372.92,380.73,380.26,319.06,277.77,293.43,281.29,334.21,300.64,298.5,304.81,304.89,297.55,295.28,295.28,286.44,301.33,313,332.27,342.4,337.17,329.96,330.26,333.78,346.44,345.15,345.54,354.59,365.45,368.5,396.09,416.01,409.1,409.66,420.6,423.39,421.03,411.33,407,400.73,400.73,413.65,412.79,415.45,405.41,421.37,438.84,443.13,456.18,465.92,476.18,489.87,497.98,498.63,496.14,514.33,516.48,522.83,522.83,530.47,523.95,548.97,546.14,540.77,535.45,528.97,518.84,522.49,524.85,524.85,514.68,533.99,524.64,528.37,534.46,509.06,515.49,499.7,486.09,490.94,485.97,468.76,471.37,479.53,477.51,477.47,480.52,492.45,468.41,450.13,462.53,468.07,466.87,480.13,510.26,530.99,548.28,533.35,537.73,518.76,530.26,523.82,503.05,496.95,505.06,499.66,500,505.36,523.61,510.77,510.77,508.5,509.53,533.09,563.82,564.21,580.43,600.86,646.22,674.81,677.12,681.63,686.65,724.85,698.41,706.52,714.21,694.03,673.09,674.98,703.43,718.11,781.76,788.63,806.14,819.57,796.95,843.52,825.45,779.4,827.34,802.83,823.78,869.23,868.58,887.42,868.2,851.8,887.17,940,944.64,952.4,972.66,961.42,960.39,1007.3,935.75,1019.31,1022.88,1021.12,1087.12,1034.81,1051.07,1016.95,1059.36,1038.41,980.69,969.61,864.25,890,961.07,963.65,988.24,988.24,1014.94,1032.02,1027.85,1004.98,972.75,1018.11,1059.74,1083.35,1131.8,1109.27,1034.94,1019.31,997.9,967.9,1066.74,1141.29,1187.08,1185.71,1230.39,1230.39,1222.27,1263.39,1255.92,1224.94,1353.73,1339.7,1473.95,1457.3,1403.52,1481.07,1484.42,1451.2,1430.69,1444.76,1556.87,1556.87,1566.52,1670,1706.35,1715.24,1669.91,1760.69,1868.15,1870.34,1780.6,1878.97,1800.17,1628.33,1643.3,1693.95,1645.92,1601.93,1761.12,1776.7,1766.78,1766.78,1715.79,1806.65,1791.2,1837.64,1806.74,1794.03,1841.2,1783.52,1769.83,1771.12,1629.53,1720.04,1704.08,1589.27,1670.9,1730.09,1796.95,1739.7,1828.88,1896.14,1981.5,1981.67,1906.74,1815.02,1735.41,1697.55,1639.87,1525.58,1533.13,1381.12,1449.96,1578.76,1571.85,1571.85,1621.29,1620.52,1745.62,1809.06,1805.11,1830.73,1998.54,1958.07,1962.36,1953.09,1924.55,1928.67,2092.19,2067.47,2131.85,2251.33,2164.33,2225.15,2219.57,2327.08,2474.03,2747.64,2860.9,2775.24,3205.19,3413.43,3290.04,3449.06,3330.52,3110.13,2925.06,2998.88,3141.59,3270.82,3223.18,3223.18,3844.98,3984.59,3963.61,4167.38,4444.21,4566.95,4633.35,4274.68,3708.2,4074.16,4016.7,3827.81,4274.12,4212.92,4669.49,4380.94,4477.21,4866.91,4866.91,5199.06,4514.03,4500.04,5208.41,4859.79,4915.37,4954.03,4430.39,4186.95,4186.95,4226.39,4027.38,4072.1,4255.97,4203,4021.46,4219.4,3881.03,3661.8,3643.56,3714.42,4166.61,4117.94,4249.83,3952.58,3863.52,3521.59,3171.67,3753.91,3532.32,3560.09,3831.2,3833.43,3783.13,3766.4,3695.28,3727.55,3911.12,4076.52,4170.21,4342.27,4037.6,4021.93,4181.67,4149.27,3907.42,4004.16,4027.47,4014.55,4003.69,4114.72,4006.18,4103.35,4112.27,4363.05,4363.05,4292.96,4411.03,4194.89,4185.67,3965.79,3981.12,3976.61,4195.28,4359.66,4480.52,4704.55,4600.34,4637.47,4644.98,4523.52,4571.16,4571.29,4709.83,4613.26,4566.35,4487.38,4669.53,4445.67,4416.31,4244.81,4090.94,3923.3,3996.74,3771.85,3883.69,3845.79,3921.33,3675.92,3766.31,3878.54,3986.09,4219.87,4009.74,3797.17,3577.64,3669.96,3413,2817.12,2961.37,3146.57,3112.06,3481.97,3426.78,3340.39,3085.92,3057.6,3026.91,2963.26,2551.55,3037.34,2702.96,2580.47,2580.47,2776.61,2963.35,3139.83,3088.03,3266.52,3120.52,2910.39,2854.72,3172.02,3046.22,3247.85,3174.46,3189.96,3441.16,3690.17,3460.82,3433.48,3321.55,3309.14,3262.62,3262.62,3262.62],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.78,100.78,100.95,102.01,101.12,99.44,101.23,104.08,104.14,107.05,108.5,104.75,102.52,103.36,103.3,104.81,104.03,106.43,106.71,110.18,111.58,111.58,111.58,110.35,109.4,110.07,110.35,110.63,108.56,107.38,107.38,107.27,106.15,105.09,105.48,106.32,105.87,108.11,108.89,109.9,109.56,106.88,106.43,107.49,107.49,111.07,110.79,112.08,112.42,112.42,112.42,112.36,113.53,115.66,115.77,117,118.57,117.17,119.02,118.74,116.89,116.05,115.21,116,116.83,117.39,115.21,115.88,117.67,117.84,117,116.33,117.28,116.33,117.17,118.62,117.51,116.22,116.05,114.37,112.64,113.98,115.32,119.41,119.69,122.6,124.78,124.78,125.56,125.56,127.29,127.29,131.49,131.49,127.52,127.24,128.13,128.91,129.7,129.59,128.47,125.06,126.12,125.62,125.5,127.74,128.86,127.57,124.83,125,124.94,128.52,128.47,128.47,126.68,126.29,128.91,126.9,126.96,126.85,127.74,127.46,130.2,134.62,132.77,134.12,133.17,135.01,135.07,133.39,134.06,132.94,132.05,131.43,133.05,134.4,133.84,136.07,137.02,139.49,141.39,141.16,141.61,142.17,141.89,143.18,142.84,142.23,139.82,139.37,139.26,133.56,134.79,135.91,137.02,133.61,133.39,133.05,133.45,129.42,128.36,124.78,125.84,125.84,129.19,131.54,131.15,130.98,131.43,132.77,132.89,131.49,128.91,128.86,129.19,129.53,129.98,128.75,130.76,131.43,134.56,137.25,139.26,138.7,138.76,140.66,140.94,146.76,145.75,146.03,147.65,147.65,149.94,149.94,144.52,143.34,143.4,143.4,143.4,143.4,143.4,143.4,143.4,147.65,152.8,153.24,151.01,150.78,153.24,153.13,148.15,150.56,151.85,151.12,150.73,146.53,148.43,151.12,154.03,160.01,159.56,157.66,157.66,156.88,158.72,157.55,157.72,157.66,156.38,154.75,155.98,156.1,154.36,154.59,156.49,154.64,155.09,147.2,148.99,147.09,142.06,142.17,143.57,143.34,139.88,141.89,145.41,144.8,145.69,143.51,142.79,141.55,143.18,144.18,144.18,137.42,138.98,138.98,134.79,138.03,142.51,142.51,142.67,144.35,142.84,145.75,145.47,140.94,136.58,134.9,134.79,135.74,139.82,138.76,139.54,137.92,134.9,137.47,137.98,140.55,142,143.23,139.26,139.54,139.32,133.39,134,132.61,128.08,128.64,125,127.85,132.94,137.02,137.02,137.02,135.29,132.55,132.21,130.76,132.05,132.49,132.49,131.6,131.6,128.69,126.4,131.49,135.96,137.58,139.09,139.09,144.46,144.74,144.13,143.01,141.89,143.18,142.79,144.8,139.04,140.6,139.77,136.19,137.14,137.64,135.74,134.56,131.21,136.3,135.35,137.58,136.69,136.63,137.02,139.26,140.77,139.77,143.62,147.6,144.35,145.13,141.11,140.94,145.81,148.21,148.21,148.21,148.21,148.21,145.13,145.13,147.09,142.34,144.3,143.46,140.1,137.58,139.4,138.14,138.42,139.82,139.82,144.85,143.74,147.37,146.25,143.46,138.42,141.78,143.46,142.9,143.46,143.46,141.5,138.84,139.54,138.14,138.14,134.79,133.25,130.31,131.43,131.43,131.57,132.13,130.45,131.43,134.09,130.87,130.45,127.38,129.05,129.33,128.5,125.56,127.52,129.47,128.64,127.24,130.03,128.78,128.22,130.17,131.15,132.69,130.03,129.05,129.05,131.15,131.15,130.03,129.33,130.17,127.38,127.94,128.08,130.59,130.87,131.15,126.96,125.98,126.26,126.26,123.74,123.32,122.62,125.28,128.91,129.19,129.05,129.47,130.17,130.87,133.25,135.49,132.69,133.25,130.31,128.91,125.56,127.24,125.98,124.58,123.18,128.22,126.26,127.24,129.05,132.13,132.55,132.55,132.55,132.55,132.83,129.89,129.61,127.8,127.8,125,125,125.7,125.7,126.68,120.53,123.04,122.48,121.92,123.46,123.18,122.76,121.78,120.39,118.99,114.65,114.65,115.77,118.43,118.57,117.87,123.46,122.48,122.34,123.04,123.18,123.88,126.4,124.44,123.32,123.74,123.04,122.06,119.69,117.73,118.71,118.57,119.13,120.39,120.67,120.67,117.03,120.95,117.87,115.91,113.26,114.51,112.42,112.56,113.12,111.86,108.92,109.48,108.78,109.34,108.08,108.08,108.5,108.5,107.24,106.96,108.22,108.22,108.36,105.15,104.73,108.36,106.54,110.74,111.3,113.26,112,114.93,115.91,117.31,118.29,119.55,117.87,117.45,120.39,125.14,125.98,127.24,129.75,129.05,129.61,129.61,129.61,129.61,129.19,125.28,125.84,128.78,129.19,132.83,128.78,129.19,128.5,131.15,131.29,131.85,132.41,130.73,130.73,126.12,126.12,125.42,123.74,123.04,124.3,122.48,122.06,124.86,122.62,122.62,123.6,122.2,122.76,123.18,128.22,130.17,127.24,126.54,126.82,125.42,124.86,125.98,127.94,130.31,131.29,131.01,130.45,130.45,130.59,129.33,131.01,131.57,132.13,131.57,127.52,126.68,126.82,126.4,125.14,124.86,125.42,129.05,128.22,128.22,128.36,126.68,126.68,125.42,123.74,118.71,119.97,119.27,119.27,118.99,116.19,115.21,117.45,120.67,121.64,122.62,119.41,119.27,118.99,116.89,118.99,118.85,122.48,121.5,122.76,122.76,123.6,125.28,125.42,124.72,122.34,123.04,122.76,124.02,126.82,127.24,127.8,127.24,127.52,127.8,130.03,131.43,130.31,129.33,126.96,128.64,127.66,124.16,126.12,127.38,129.19,129.47,129.89,131.01,128.78,128.91,130.87,131.99,132.27,129.75,131.99,131.85,128.91,130.17,126.82,126.4,125.7,122.9,121.64,120.81,119.27,120.67,122.2,120.25,122.2,122.2,122.76,121.92,124.3,124.44,123.18,122.9,121.92,123.18,123.46,121.36,123.04,122.48,120.95,123.32,127.8,129.47,131.15,131.43,131.85,131.85,131.85,131.71,131.15,133.39,137.44,137.58,137.86,138.42,136.74,137.58,135.35,137.16,136.61,133.11,133.11,134.23,133.53,136.74,136.74,135.77,137.44,139.82,140.1,141.78,141.22,139.54,140.66,143.18,143.18,141.78,142.34,143.46,142.9,140.94,140.94,143.18,146.25,147.37,149.05,147.93,145.69,144.3,147.09,146.81,147.65,150.17,149.61,149.61,145.41,142.62,144.3,144.85,144.85,145.97,143.46,140.66,140.94,139.54,138.28,138.42,140.94,143.18,144.02,145.13,149.05,152.96,152.96,158.56,157.44,156.6,156.6,155.2,153.8,153.8,154.92,158,156.04,156.04,154.36,155.2,155.2,156.04,158.84,163.87,166.39,167.79,167.79,164.99,169.74,171.42,174.5,171.7,174.22,170.02,170.02,170.02,164.43,165.27,159.96,157.72,159.96,164.71,166.39,170.86,168.9,166.95,167.51,169.18,169.74,172.82,171.98,167.23,168.34,167.79,165.55,158.84,161.91,158,156.32,151.57,153.8,154.92,160.51,161.63,158,158,152.68,145.69,145.69,139.68,136.74,132.27,127.52,120.11,126.96,118.85,131.29,136.05,133.67,135.07,133.81,133.53,128.08,130.87,131.43,136.19,138.7,135.91,137.3,137.72,135.07,137.02,137.02,137.02,143.74,140.1,137.72,139.4,139.4,138,139.4,140.1,139.82,139.82,139.82,135.63,135.63,137.58,136.47,136.47,135.35,133.95,135.77,134.23,133.81,136.47,140.66,139.82,139.68,136.33,136.61,137.72,139.54,140.94,141.78,143.18,143.74,152.4,152.68,155.2,153.52,155.2,154.92,151.85,146.25,139.54,145.69,145.97,146.25,147.93,145.41,143.74,147.93,145.13,149.05,146.53,147.65,147.09,147.93,149.89,153.8,149.33,148.21,147.65,147.37,149.33,150.45,152.96,150.45,152.13,151.57,154.64,152.96,151.29,151.57,155.48,163.87,164.99,164.99,161.91,158.84,160.23,159.12,162.19,160.79,161.63,162.75,164.99,164.15,162.19,162.19,163.31,161.63,154.92,156.32,156.88,157.72,157.72,155.48,154.92,151.01,151.57,152.13,157.72,155.48,158,164.15,163.31,165.55,164.99,168.9,170.58,170.58,166.39,165.83,165.55,162.75,163.87,161.63,161.91,162.75,162.75,162.75,162.75,162.75,164.15,164.99,167.51,166.95,166.95,168.9,170.3,170.3,167.79,166.39,167.79,170.3,170.3,168.06,168.34,168.9,167.23,164.99,162.47,158.28,160.51,164.43,163.59,168.62,168.06,168.34,168.34,171.42,170.58,176.73,185.4,183.72,181.21,180.65,180.93,188.76,189.32,186.24,190.16,190.72,186.52,189.6,194.35,194.91,199.94,203.86,200.5,206.66,203.86,205.26,206.38,206.38,206.38,204.98,204.14,204.14,202.18,206.66,217.56,217.56,220.08,218.96,226.51,226.51,232.1,234.62,229.87,231.82,248.32,254.47,253.36,250.84,250.84,246.09,237.7,243.29,243.85,246.36,242.73,250,242.45,239.37,234.06,229.31,232.1,236.02,236.58,230.7,233.5,232.1,231.26,228.19,228.19,228.19,235.46,237.42,232.66,229.59,230.98,229.87,229.31,229.31,238.53,230.7,230.7,233.78,234.9,230.43,229.59,229.31,227.63,226.23,229.31,231.54,228.75,231.54,230.15,231.82,229.03,229.31,228.75,226.51,227.07,227.91,228.19,229.87,227.63,231.82,237.14,238.81,240.49,239.37,236.86,233.78,232.66,234.9,234.9,235.18,234.62,232.94,234.62,230.98,230.43,231.54,233.5,231.82,229.59,228.47,227.91,228.47,230.98,230.98,230.15,229.03,232.66,227.07,223.71,219.52,223.99,222.6,222.6,222.6,222.32,223.99,222.87,223.43,223.15,222.6,223.99,225.11,225.39,225.95,231.54,229.87,229.03,229.03,226.79,226.51,226.51,225.11,226.23,228.75,226.23,225.11,223.43,223.71,223.99,227.07,228.19,229.03,226.51,225.67,223.99,223.71,224.83,227.07,225.95,223.43,222.04,222.87,223.15,222.32,225.39,223.15,220.92,220.92,219.52,222.87,221.76,220.36,219.52,221.48,220.92,219.52,221.76,227.63,231.82,229.59,227.91,227.91,224.27,219.52,215.32,208.05,208.05,207.49,206.66,204.42,203.3,204.98,211.41,211.69,208.61,207.77,208.61,214.49,214.77,212.53,214.21,216.16,212.81,213.37,210.57,210.57,213.37,214.21,215.32,212.81,215.88,215.88,215.88,215.88,216.44,216.16,217.28,213.37,207.21,207.21,204.7,204.7,201.9,199.38,200.22,199.94,199.94,192.95,192.39,194.07,196.03,196.31,197.43,196.59,196.31,196.87,196.31,198.83,196.03,197.71,195.19,195.47,199.94,196.87,197.43,196.31,197.43,197.15,196.31,195.47,197.43,199.66,199.38,197.71,196.31,199.11,209.45,210.57,209.17,206.1,202.18,202.18,199.38,208.05,211.97,211.41,213.37,216.44,216.44,218.68,215.04,214.77,215.32,217,217.56,218.12,215.6,218.4,222.04,223.43,225.11,224.27,224.55,220.36,218.96,218.96,218.96,220.08,216.44,215.04,218.96,218.12,220.64,220.64,217.84,216.16,216.72,215.32,213.37,213.93,211.41,210.01,206.94,206.94,199.38,204.98,204.98,204.98,204.98,204.98,206.94,204.14,204.14,204.14,210.85,209.45,206.1,206.1,209.17,209.73,207.77,207.77,207.77,207.77,199.94,201.06,201.06,201.06,200.5,203.86,203.86,196.03,194.35,194.35,194.35,195.75,196.31,196.31,196.87,196.87,197.71,195.47,196.59,197.15,195.19,195.19,194.91,196.31,195.47,194.63,193.23,193.79,193.51,191.55,190.16,189.6,189.88,187.36,192.11,188.76,186.24,186.52,188.2,188.48,189.32,187.36,185.4,184.84,181.77,181.21,188.48,188.2,188.76,189.88,189.88,185.96,185.96,183.72,183.72,181.49,185.96,185.4,189.04,190.44,188.76,190.16,189.88,185.96,185.68,184.28,185.96,189.32,188.48,188.48,186.52,186.8,186.8,183.17,182.61,182.33,178.41,173.66,173.1,169.74,170.3,167.23,164.15,163.59,161.07,160.51,163.31,164.43,166.11,162.19,159.4,157.16,159.68,159.96,157.72,162.75,164.15,164.43,162.47,162.19,160.79,167.79,173.1,170.3,169.18,172.82,171.42,170.86,172.54,172.82,173.1,171.7,171.42,172.54,171.42,171.98,171.98,170.02,167.79,165.27,167.51,168.34,168.34,170.58,168.9,171.98,170.3,167.79,165.27,164.99,166.95,167.79,163.87,164.43,166.95,163.31,160.79,159.68,159.68,156.6,155.48,155.48,155.48,162.47,158.84,156.6,157.16,157.72,156.04,154.64,152.13,152.4,150.73,151.57,147.93,147.09,148.49,148.49,154.36,156.6,157.44,157.16,157.16,154.92,156.04,154.36,157.44,158.28,158,156.04,155.2,156.32,160.79,161.35,166.11,166.39,160.23,166.11,167.79,166.67,165.55,166.11,168.34,172.82,173.38,168.9,175.89,173.1,174.5,175.34,171.7,172.82,171.7,169.46,170.58,171.7,170.58,168.06,169.46,173.94,175.06,168.9,168.62,165.55,164.71,165.55,168.9,166.39,166.95,169.18,165.83,166.39,166.39,163.87,162.19,165.27,162.47,161.91,162.47,158.28,154.64,154.64,155.2,154.92,161.63,162.75,164.99,169.74,168.9,169.18,169.18,170.02,170.86,170.58,168.9,171.98,172.82,172.82,172.82,177.01,178.41,180.65,177.01,171.7,170.58,177.57,177.57,172.26,173.38,176.45,177.01,175.89,175.89,176.73,173.94,178.13,175.06,175.34,173.66,170.86,173.38,171.42,169.18,169.46,169.46,170.02,169.18,171.98,169.74,168.62,168.06,166.39,167.79,164.99,167.23,167.51,171.42,168.34,168.62,170.86,174.22,176.17,173.66,175.89,175.34,176.73,178.97,176.45,177.85,178.69,174.22,181.77,183.72,184.28,184.56,184.84,182.05,182.61,183.45,183.17,182.61,183.72,182.33,177.85,179.25,180.65,183.17,183.17,183.72,182.89,182.05,182.05,184.28,182.61,180.65,179.53,179.25,180.37,182.89,181.77,185.12,191.28,191.55,191.28,191.55,192.39,196.59,196.59,202.18,199.66,198.27,201.9,200.5,200.5,198.55,198.27,201.34,198.55,201.34,201.06,199.94,200.78,199.11,199.66,197.15,199.38,200.22,202.46,203.02,203.3,202.46,201.9,204.14,204.14,201.34,200.22,195.47,194.35,199.94,201.06,201.06,205.26,204.98,201.34,200.5,198.55,196.59,196.87,195.75,195.19,200.5,197.43,195.19,198.83,195.47,192.39,191,191.55,189.04,192.67,190.16,188.76,188.2,188.2,187.36,186.52,185.4,186.24,186.24,187.64,190.72,187.64,186.8,186.8,187.64,187.08,198.55,199.11,197.71,195.75,196.87,196.59,197.99,197.15,198.27,200.5,201.34,196.31,195.19,194.63,192.67,192.39,194.07,191.83,191.28,191.28,191.28,191.28,191.28,188.76,186.52,184.56,184.56,185.68,190.72,192.67,190.16,188.2,194.07,197.15,194.35,192.39,191.28,191.55,190.16,186.52,188.2,188.2,187.08,191.83,194.91,194.63,198.27,198.27,195.47,196.59,197.15,196.87,197.99,201.9,203.58,202.74,203.3,203.58,203.58,202.46,200.5,199.38,203.3,203.3,203.58,201.34,203.02,199.11,200.5,199.94,203.02,204.14,205.54,203.58,204.42,204.98,203.86,205.26,209.17,209.73,212.25,212.25,214.21,218.12,219.52,219.52,222.6,215.32,214.21,214.21,213.93,208.89,205.82,204.7,204.42,206.66,203.02,198.55,200.5,208.89,210.01,210.29,206.94,207.21,205.26,208.05,207.77,203.3,205.82,210.29,207.77,208.05,209.73,207.21,207.21,207.21,210.29,206.94,204.7,203.58,206.38,204.98,204.14,204.42,203.86,203.58,203.86,204.7,205.26,205.26,209.45,206.1,203.86,201.9,204.98,202.46,204.98,207.21,207.77,202.18,203.58,203.58,215.04,221.76,220.64,218.68,223.43,223.15,225.95,230.43,229.31,237.7,235.18,238.53,236.3,236.3,233.78,233.78,235.18,234.06,229.87,223.71,220.64,222.6,217,212.81,211.13,219.8,213.37,214.49,214.49,216.72,216.72,218.12,217,217,227.35,227.35,222.87,221.48,219.24,218.96,218.96,218.68,216.44,220.64,219.24,217.28,218.96,212.25,215.88,217,210.29,205.54,205.54,211.69,210.57,216.44,216.44,216.16,211.69,210.29,213.93,219.8,222.6,218.4,223.15,227.07,228.19,223.71,225.39,225.95,227.35,228.19,227.91,228.75,228.75,228.75,236.58,243.57,244.41,245.53,245.53,244.97,236.02,242.45,245.25,242.45,243.01,236.02,232.1,234.62,229.31,224.83,226.23,227.07,226.51,234.62,232.38,222.6,199.66,202.74,208.89,205.26,208.89,211.13,212.81,215.88,215.88,224.27,218.96,220.64,218.96,218.96,217.28,212.81,211.97,213.65,206.94,207.77,208.05,202.74,195.75,192.95,192.67,188.76,185.12,181.49,185.4,180.09,180.09,180.09,180.09,176.45,176.17,175.06,176.73,173.94,180.93,179.53,171.98,171.98,171.42,171.42,169.46,170.58,168.62,168.62,164.71,165.83,165.83,170.58,166.39,166.95,165.55,164.99,161.35,165.27,158.28,156.32,162.47,166.67,165.27,165.55,163.03,164.15,161.07,160.23,160.23,159.4,153.8,148.21,141.5,139.54,149.61,158.56,157.44,154.64,157.72,156.6,161.91,163.03,157.44,155.2,151.57,149.89,149.89,148.49,150.17,151.29,149.33,151.01,151.01,156.32,156.88,155.48,151.57,153.52,148.49,148.21,149.61,152.13,152.13,149.89,150.17,148.77,148.77,149.33,152.13,156.32,154.92,160.23,156.88,154.64,151.29,150.73,150.17,151.85,150.17,149.33,149.61,151.85,150.17,150.17,150.17,150.17,150.17,150.17,146.53,142.62,147.37,147.93,151.01,150.17,155.48,155.76,156.04,156.04,156.6,156.6,159.12,164.15,163.31,162.75,160.23,159.96,158.28,157.44,152.4,152.4,152.4,151.01,151.85,150.17,150.17,149.89,153.52,152.96,152.96,161.07,161.07,163.59,168.34,172.54,169.18,167.23,171.7,172.82,168.34,161.63,164.43,164.43,161.07,156.88,148.77,149.61,148.21,157.72,154.36,157.16,158.28,152.96,154.08,154.64,154.92,153.8,155.76,155.76,155.76,156.04,156.04,155.2,155.2,151.85,151.85,151.85,152.68,152.68,153.24,161.07,159.12,160.51,160.23,158.84,156.04,156.32,155.76,152.96,151.57,152.96,150.73,156.32,156.88,157.16,158.84,158.84,161.63,165.27,165.27,167.23,165.55,167.51,166.39,163.03,159.96,162.47,167.23,165.55,166.39,162.19,169.18,171.42,168.34,170.02,167.23,168.34,170.02,178.41,177.01,172.54,171.7,168.9,170.58,175.06,174.78,178.13,180.93,186.52,187.64,189.6,184.56,185.68,184.56,184.28,196.87,197.43,203.02,199.66,192.67,194.91,195.47,192.39,197.15,200.78,198.55,198.83,201.06,200.22,200.22,195.75,195.75,197.15,197.43,199.66,199.94,196.59,197.43,194.63,194.91,189.04,193.23,195.19,196.03,194.35,196.03,199.94,203.02,205.26,210.85,213.93,222.04,218.68,224.55,224.55,233.5,236.86,238.81,240.77,232.94,235.46,234.62,240.49,250.98,250.98,250.98,250.98,250.98,250.98,263.98,260.91,256.15,265.66,273.21,273.77,274.33,272.65,275.73,269.85,276.29,285.23,278.24,281.04,291.11,300.62,310.68,293.34,281.32,277.4,273.77,281.32,289.43,288.31,287.47,271.81,281.32,273.49,269.85,281.32,265.1,270.41,277.68,287.47,289.43,281.04,281.88,289.15,292.23,293.9,303.13,306.21,303.13,302.01,300.06,304.53,293.06,287.47,301.73,300.89,297.26,309,311.8,310.68,310.68,327.18,334.17,335.29,335.29,359.34,386.19,388.42,394.3,388.14,388.7,388.14,384.79,392.34,402.4,416.39,417.51,406.04,418.06,425.89,425.34,425.34,446.03,454.14,449.38,448.83,420.58,468.4,472.87,445.47,443.51,465.32,463.65,469.24,499.44,506.71,506.71,506.71,506.71,531.32,531.6,539.71,559.28,569.07,609.62,605.43,605.43,545.58,481.54,535.79,526.29,485.18,525.45,531.32,525.45,513.14,527.68,542.23,583.05,560.68,557.61,520.97,530.48,528.52,503.64,503.64,493.01,467.56,530.34,498.88,520.69,539.99,549.5,588.65,570.47,576.06,562.08,577.46,590.04,608.22,604.03,599.83,612.42,608.22,627.8,613.81,627.8,620.81,631.99,616.61,616.61,650.17,650.17,743.85,759.23,750.84,798.38,780.2,794.18,827.74,756.43,785.79,770.41,771.81,837.53,817.95,817.95,836.13,858.5,837.53,886.47,975.95,1008.11,1008.11,982.94,920.02,826.34,900.45,845.92,836.13,901.85,942.39,959.17,968.96,1013.7,989.93,988.53,866.89,952.18,1002.52,949.38,903.24,934,879.47,799.78,865.49,889.26,827.74,776.01,777.4,796.98,711.69,735.46,781.6,713.09,713.09,682.33,724.27,728.47,755.03,697.71,710.29,615.21,583.05,578.86,734.06,669.74,671.14,687.92,644.57,645.97,643.18,669.74,714.49,749.44,767.62,767.62,750.84,692.11,757.83,787.19,718.68,718.68,731.26,743.85,718.68,727.07,729.87,700.5,699.11,714.49,755.03,753.64,753.64,752.24,725.67,696.31,694.91,708.89,706.1,729.87,766.22,773.21,798.38,798.38,798.38,755.03,762.02,750.84,771.81,771.81,771.81,760.63,750.84,732.66,732.66,700.5,648.77,648.77,587.25,602.63,609.62,591.44,625,599.83,602.63,595.64,620.81,676.73,648.77,629.19,640.38,613.81,609.62,563.48,527.68,531.04,556.21,576.06,581.66,576.06,550.34,532.16,544.46,550.62,512.02,496.36,529.64,477.35,479.03,500.84,536.07,540.27,546.7,562.08,527.96,518.74,522.93,510.07,522.65,491.89,490.77,480.15,486.58,500.56,498.04,519.02,500.28,505.59,513.7,513.7,499.72],"어플라이드 머티어리얼즈":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.71,97.99,96.82,96.82,95.83,96.73,96.31,96.13,98.35,99.4,100.42,99.94,101.38,101.38,99.91,101.08,101.26,101.53,101.26,102.1,103.27,101.95,105.13,103.03,102.76,105.1,104.83,105.94,105.55,106.63,106.81,106.24,105.97,106.39,105.7,106.48,105.55,107.02,107.02,109.75,109.54,108.49,108.91,109.3,108.67,110.56,109.48,110.62,110.59,110.92,111.58,112.15,114.37,115.33,114.82,116.77,117.16,117.85,118.72,115.75,116.47,116.56,116.92,116.59,116.47,116.62,116.68,116.71,116.68,117.01,115.15,115.75,116.8,116.59,114.61,113.32,112.57,112.57,114.07,114.16,117.76,119.68,119.38,121.33,122.38,122.14,124,121.84,125.11,125.14,124.66,124.87,125.5,124.63,126.13,128.62,130.45,130.33,132.97,135.22,128.29,131.74,132.25,134.2,134.74,133.9,135.07,136.51,136.51,136.69,137.65,138.01,140.41,140.17,139.72,141.79,142.3,134.23,133.03,134.56,131.95,129.49,129.34,132.88,130.09,130.87,130.03,132.28,129.76,125.68,128.08,124.33,123.94,123.04,123.04,126.37,126.34,130.63,132.64,136.21,135.85,135.91,138.37,138.46,139.87,141.55,141.76,140.44,140.35,139.21,142.36,138.13,135.76,132.94,132.31,128.2,128.11,128.47,131.89,131.71,131.44,126.1,129.25,131.35,131.65,133.39,129.37,132.91,129.94,133.36,132.07,131.17,129.94,130.9,132.07,136.42,135.37,135.31,135.31,133.45,134.2,135.67,133.06,136.75,136.96,138.37,141.16,141.43,144.16,144.79,141.85,141.46,143.32,139,137.77,146.53,151.88,156.29,156.26,155.54,154.82,154.31,157.22,158.09,157.79,159.71,159.95,161.84,165.14,165.41,166.04,166.01,168.29,169.13,169.16,165.92,167.81,170.09,167.72,169.31,167.15,168.8,169.67,169.01,169.43,170.78,166.46,169.1,171.11,169.28,167.33,173.54,169.49,172.88,176.42,173.06,173.06,173.75,170.84,172.01,158.75,158.33,155.75,149.32,150.26,153.05,156.92,154.31,154.88,151.43,152.3,153.95,157.64,160.22,158.9,159.89,155.69,156.2,156.2,153.17,155.06,155.18,153.38,159.14,161.96,162.89,163.82,167.78,164.6,159.92,159.62,160.37,160.37,163.52,172.04,172.22,172.22,172.4,173.39,170.66,167.3,171.38,166.01,160.16,160.91,159.86,152.06,144.94,150.77,146.08,137.26,144.25,148.51,148.66,155.9,161.99,165.11,165.11,170,168.41,168.23,171.05,176.45,172.94,172.79,171.23,174.11,172.91,179.99,178.28,178.13,184.85,182.93,179.09,180.71,180.86,178.34,175.52,177.71,182.36,176.9,166.16,175.43,166.34,162.2,166.85,166.85,158.69,161.96,166.7,162.89,157.04,159.08,164.42,164.87,169.31,168.23,170.63,173.6,164.21,153.59,153.29,150.56,146.17,147.43,151.49,148.21,149.02,152.75,151.61,152.15,157.7,157.79,160.37,162.41,166.61,164.54,165.8,162.29,165.53,161.9,148.54,150.01,150.77,151.04,152.33,152.57,152.57,156.08,154.79,152.36,156.74,156.89,158.75,157.61,153.77,153.47,149.68,152.6,152.96,149.08,147.94,144.97,145.66,145.75,146.98,143.89,140.14,140.02,135.76,135.88,138.58,137.05,134.41,134.41,136.33,138.4,139.57,140.23,135.61,137.05,138.4,138.94,141.91,144.85,140.02,140.29,139.3,137.74,137.89,141.52,144.91,143.74,145.9,143.92,144.34,146.53,148.45,148.9,150.56,147.49,144.4,144.76,145.15,142.54,142.3,131.32,130.6,131.29,128.98,128.38,128.2,131.26,130.21,129.31,129.43,129.07,129.07,127.87,127.51,120.82,119.56,118.81,117.55,115.18,116.68,117.31,116.11,117.58,117.13,118.18,118.9,117.31,115.75,114.79,115.06,115.96,115.03,116.71,116.77,113.68,111.73,109.78,107.17,103.3,98.38,101.08,100.3,104.29,104.89,101.77,102.88,100.6,100.57,95.44,97.93,97.09,93.37,97.27,98.65,106.06,105.82,102.97,104.62,105.76,104.83,102.85,97.87,100.48,100.75,105.07,106.21,103.27,107.32,105.58,105.58,105.16,108.04,108.01,111.34,109.63,111.85,115.03,106.3,106.3,104.08,100.93,102.52,102.07,102.61,101.14,97.96,98.02,99.85,94.6,92.71,90.94,86.98,86.98,91.93,94.66,97.15,98.23,100.45,94.63,101.11,102.91,98.74,102.91,104.29,104.35,101.59,101.26,100.93,103.63,107.14,107.14,103.33,102.94,113.47,117.58,116.11,114.61,118.81,117.25,117.94,116.71,117.37,120.85,119.77,119.35,119.71,122.08,122.56,122.14,117.31,117.31,117.91,117.01,116.5,118.3,118.99,118.75,116.35,115.03,115.69,117.25,116.8,114.22,112.72,113.23,115.54,116.14,115.81,116.8,121.18,120.01,121.12,118.72,124,119.59,118.21,118.9,116.8,115.54,118.99,123.4,122.98,127.3,127.87,129.13,128.77,126.04,126.52,127.42,128.98,128.14,131.17,131.68,131.86,131.86,131.38,131.5,133.39,133.36,133.99,132.73,132.22,130.15,131.11,131.89,129.34,126.16,124.75,122.83,122.41,117.28,120.04,124.51,124.99,128.11,121.06,123.82,121.48,119.83,118.51,118.51,117.04,118.12,119.26,116.08,116.35,121.27,121.78,124.15,124.54,129.43,131.26,124.51,124.96,123.7,121.51,126.94,127.6,129.64,128.89,127,125.95,130.75,134.08,134.74,137.05,133.99,134.02,134.02,131.95,130.36,131.92,134.17,135.85,139.54,138.85,138.04,138.67,144.52,143.44,152.21,153.11,156.44,152.48,152.24,152.03,152.21,148.12,145.42,142.66,136.39,139,140.05,143.59,141.46,139.39,144.19,140.14,141.49,139.9,141.31,140.2,140.5,141.1,135.37,136.84,136.54,137.71,141.94,144.07,144.07,142.84,148.54,151.07,150.32,152,150.59,154.7,153.77,154.07,152.78,153.62,156.29,155.06,152.9,155.3,153.5,155.81,156.47,148.3,149.71,150.08,148.39,148.93,152.66,151.97,147.94,152.54,153.05,155.27,155.84,158.75,154.7,156.44,155.06,157.94,155.96,151.61,165.23,167.18,170.87,166.58,165.65,162.8,166.4,167.24,167.66,167.48,167.84,168.11,169.79,169.28,171.38,170.9,186.2,187.07,182.84,178.97,169.34,167.84,174.86,172.73,174.89,174.89,173.72,170.12,166.04,168.29,167.54,169.82,169.82,169.88,177.14,181.1,179.63,179.9,182.39,181.16,182.03,185.45,183.26,184.52,184.52,183.95,183.53,182.81,183.14,186.62,183.65,179.69,184.88,184.76,185.93,184.43,185.45,187.07,185.81,189.65,188.57,188.57,189.62,191.69,191.69,186.02,177.17,180.59,179.48,180.77,173.99,179.18,189.05,191.42,189.59,185.15,188.78,193.37,196.13,202.13,200.57,200.57,195.5,202.25,199.22,192.83,183.26,176.6,179.45,171.02,174.38,180.5,174.14,181.58,177.41,173.39,156.23,168.53,157.49,135.34,152.69,121.6,134.59,117.55,120.58,113.98,120.52,135.43,134.2,147.61,135.16,141.91,137.47,129.91,129.73,126.85,138.46,142.69,154.4,148.78,148.78,149.65,157.43,151.13,156.71,159.62,151.91,145,156.35,152.72,155.24,153.11,151.28,163.04,149.05,140.68,142.75,146.56,151.52,153.77,161.45,162.05,157.01,154.49,163.31,156.14,163.1,166.43,170.66,165.08,163.19,163.19,165.44,169.22,164.03,168.56,167.09,167.39,173.45,174.41,180.59,179.72,179.39,179.6,166.25,169.67,171.17,175.64,180.02,181.16,182.87,183.83,182.54,179.93,179.96,175.16,177.2,181.37,179.06,183.02,183.02,190.4,186.56,188.33,190.49,187.79,184.55,187.64,186.32,187.04,186.92,191.21,191.45,192.68,190.91,181.88,189.05,186.92,189.77,193.28,193.01,195.05,194.57,194.63,190.85,190.73,195.74,193.4,199.52,195.23,202.88,200.84,199.31,197.63,191.39,186.83,191.24,192.17,191.3,186.11,189.23,184.82,185.69,195.26,184.4,182.9,182.9,166.91,165.62,165.38,165.02,169.4,171.62,169.43,169.04,168.47,171.98,173.69,171.77,173.39,174.71,178.1,178.97,178.37,181.97,174.65,181.82,181.22,183.38,187.82,189.89,194.06,194.09,191.96,190.55,189.02,186.17,186.8,186.35,185.12,182.87,178.55,176.51,171.98,178.52,177.71,181.01,185.51,194.6,209.87,211.61,213.92,208.19,213.5,209.42,218.45,223.46,223.13,227.15,231.77,230.18,241.52,248.87,243.44,243.44,248,247.46,252.84,255.9,258.33,266.55,267.45,269.28,263.49,263.7,264.93,265.53,265.44,265.68,262.53,258.3,259.26,256.95,252.12,256.02,256.02,254.64,252.84,260.97,258.93,260.64,268.83,272.52,283.71,286.71,293.91,300.06,294.18,317.43,309.45,309.45,327.69,323.55,323.94,319.02,324.39,316.62,295.77,303.48,290.07,303.66,310.8,299.64,309.75,302.16,318.6,316.17,317.67,339.03,350.13,350.13,355.09,347.16,340.32,358.42,345.72,348.45,368.47,341.82,354.61,366.79,352.54,346.35,324.75,340.38,317.07,342.69,338.07,351.61,342.9,344.67,355.54,359.74,342.87,344.61,358.03,349.17,363.34,359.2,385.96,377.17,380.32,400.84,424.6,424.6,429.19,418.66,417.46,418.09,416.77,405.04,405.34,402.46,403.27,401.23,392.71,385.81,405.19,395.29,404.62,411.94,410.38,407.11,406.21,398.17,398.59,386.2,390.91,395.23,398.89,374.11,370.69,344.67,359.8,374.53,370.75,365.47,374.44,390.97,386.02,403.78,412.54,410.74,413.5,414.43,414.43,414.67,417.07,409.18,419.59,416.95,407.62,403.99,411.52,410.5,417.13,415.96,410.98,412,393.73,399.19,400.36,406.54,414.82,408.61,423.01,425.8,427.24,413.89,414.52,414.52,410.38,404.65,397.63,404.74,410.44,408.91,406.99,399.64,384.58,385.9,395.95,414.04,411.58,415.33,415.48,404.74,411.67,412.54,419.83,426.07,426.52,428.32,426.85,427.99,426.04,414.22,404.5,387.7,389.74,395.11,386.44,382.15,387.64,381.64,394.51,394.36,398.5,397.51,409.69,408.19,405.43,400.42,403.39,407.53,407.53,409.51,400.72,405.04,410.56,418.36,420.46,423.73,432.31,422.44,406.63,405.58,414.34,423.37,425.8,428.26,398.71,384.85,386.23,387.43,375.64,384.25,379.6,383.68,378.7,382.54,380.32,384.67,396.25,394.81,399.88,403.84,401.98,400.06,407.83,407.32,396.04,396.52,408.1,409.99,418.57,423.67,428.29,450.44,459.92,458.93,468.92,451.25,461.75,470.51,468.86,473.63,467.99,476.27,450.13,442.69,446.8,447.07,447.07,429.91,453.71,441.61,455.06,439.51,437.53,442.18,470.72,471.92,458,458.24,441.34,443.23,461.03,440.14,438.49,435.07,454.31,457.01,466.52,466.52,488.21,478.97,482.99,473.99,472.13,479.84,475.13,461.27,469.07,452.48,448.81,457.4,478.7,471.59,501.05,501.05,457.13,429.25,417.49,405.22,417.91,399.01,406.78,390.49,397.39,414.58,415.87,422.32,409.57,406.75,408.43,416.29,432.64,419.35,397.51,395.62,419.56,422.92,409.45,400.09,400.09,390.82,383.62,400.3,407.2,402.64,388.87,399.58,391.96,377.26,357.7,372.49,385.9,374.95,370.96,360.43,373.27,391.48,396.01,405.46,402.64,406.48,394.3,415.81,411.22,413.02,424.36,407.44,395.44,382.27,388.36,365.17,358.03,367.24,359.92,348.75,343.71,350.62,340.11,340.11,344.64,351.22,353.71,347.1,338.43,343.44,326.79,326.46,343.92,331.08,338.94,341.43,356.47,340.44,337.53,317.28,321.57,311.79,320.31,335.61,331.47,350.56,334.05,332.25,319.41,329.82,319.8,325.62,345.24,358.48,358.48,351.91,343.41,352.03,344.91,345.03,347.04,337.41,321.75,305.67,288.99,289.89,292.29,268.8,269.52,269.52,285.54,281.85,279.87,292.11,292.86,285.09,275.85,272.97,258.84,258.84,258.03,259.71,272.28,273.6,265.89,266.22,267.27,275.04,283.44,279.45,294.72,306.72,311.55,305.04,303.03,296.76,310.41,315.51,317.97,319.23,315,327.06,333.21,328.89,323.52,299.01,315.18,316.62,331.17,329.37,325.5,318.03,324.84,313.92,302.46,305.82,304.47,315.03,296.43,289.65,283.59,282.24,275.46,273.75,273.75,270.9,275.85,281.4,289.56,288.93,271.2,271.95,266.79,266.64,269.19,264.39,261.3,255.15,252.9,248.84,252.48,258.03,253.29,245.81,258.78,268.26,267.69,264.39,247.82,237.59,228.92,228.05,238.28,224.48,223.25,225.71,231.8,236,247.28,254.85,262.62,264.45,259.65,269.19,264.9,269.4,263.31,258.93,275.13,285.15,292.41,283.17,314.4,331.62,322.86,331.41,312.69,313.38,314.13,315.45,321.15,323.04,323.04,317.49,310.44,309.78,328.83,321.06,320.16,319.32,314.16,318.36,325.86,322.05,328.14,335.64,328.95,313.71,314.22,312,310.53,317.73,292.83,291.69,291.69,286.05,282.72,291.45,292.17,292.17,290.22,297.96,293.79,312.84,319.5,324.15,330.21,330.63,329.94,329.94,328.26,329.13,318.51,328.98,342.51,339,341.88,346.77,337.53,324.63,334.5,357.07,372.82,359.98,353.11,361.6,347.88,348.27,344.34,349.62,355.36,358.42,346.2,346.35,346.35,333.87,331.26,338.76,333.96,336.24,348.48,351.82,355.39,356.92,355.66,349.14,355.99,351.16,343.2,347.55,361.06,355.48,368.53,367.84,372.16,361.24,356.62,368.38,358.63,356.65,349.23,359.59,366.37,368.53,367,360.4,352,343.38,343.38,349.53,349.17,339.51,340.44,338.73,335.4,333.84,331.05,343.2,340.41,340.86,331.86,330.96,335.07,339.12,338.88,336.51,339.9,337.38,348.21,347.28,341.55,346.26,346.41,348.3,363.37,362.8,377.14,389.8,380.89,379.69,373.51,365.23,391.45,408.22,408.22,409.75,399.94,404.53,403.93,401.23,401.86,405.07,408.64,408.4,420.07,425.41,423.55,420.37,416.83,416.83,415.6,410.05,416.8,408.25,419.44,439.69,432.13,432.73,433.66,436.45,436.45,426.82,421.18,418.75,421.72,412.72,416.71,427.99,428.26,436.54,433.57,425.38,402.16,409.24,415.09,420.22,417.1,438.46,455.84,454.82,457.94,442.03,443.47,437.02,451.19,444.07,435.52,433.87,416.53,425.71,420.28,414.79,412.81,428.02,446.35,443.59,444.04,427.6,433.12,436.3,449.98,452.9,458.33,462.02,462.02,460.88,459.59,444.73,442.63,440.17,431.95,433.78,433.75,414.79,420.85,413.17,410.95,405.61,408.55,409.81,402.28,405.22,414.7,415.39,418.57,410.2,417.94,417.88,420.91,420.49,424.24,426.58,435.04,423.46,423.04,428.2,424.39,403.33,402.4,402.73,404.74,390.37,392.56,393.94,393.13,397.09,405.91,415.57,419.29,421.12,425.26,432.73,429.55,452.09,449.26,462.29,466.16,464.48,445.81,457.76,447.79,448.48,448.48,451.07,452.48,444.22,448.12,449.38,454.82,444.85,438.49,434.14,445.21,443.2,465.47,471.71,471.02,485.27,485.9,481.13,487.04,470.81,484.22,486.2,486.2,492.89,492.68,489.41,486.26,463.16,454.4,447.97,447.04,454.73,453.14,449.47,455.9,453.8,453.8,461.33,460.16,481.07,503.87,504.95,501.2,522.47,517.94,500.75,505.49,498.77,492.95,500.96,504.59,513.32,506.15,512.75,521.72,557.58,556.68,540.98,558.63,563.04,598.77,598.77,567.48,571.05,599.25,591.54,610.71,608.64,592.68,604.92,630.81,628.53,622.23,636.57,637.89,616.74,604.17,614.88,601.74,602.31,596.01,602.25,604.08,615.24,632.46,630.81,625.44,620.07,624.06,618.75,618.75,626.13,618.39,622.2,610.23,623.61,627.18,631.29,627.81,639,623.64,617.1,628.5,599.73,583.02,569.37,568.44,579.78,588.24,592.56,610.2,615.84,596.01,582.03,593.79,612.33,626.64,622.02,622.14,619.05,629.25,619.95,629.52,652.54,642.15,636.3,659.92,659.47,654.52,653.92,662.74,662.74,664.03,657.22,649.68,645.3,642.69,636.72,670.18,665.32,665.26,684.55,689.98,713.02,712.72,711.16,728.65,743.56,743.56,720.04,706.3,689.59,702.88,696.58,697.66,708.04,712.3,722.65,730,730,727.84,738.94,754.49,764.99,723.85,730.27,736.72,737.59,660.28,653.02,630.84,670.48,659.02,619.65,607.02,619.47,616.77,590.28,636.66,588.96,545.48,545.72,549.98,535.58,571.71,573.6,579.33,602.46,604.95,635.55,623.76,632.88,618.54,627.42,600.66,608.07,588.75,587.37,578.73,579,591.84,591.84,550.16,547.19,540.77,524.3,532.7,534.2,557.88,549.68,565.47,562.8,565.83,558.48,590.19,576.54,582.18,590.4,591.99,628.89,614.82,606.21,591.66,603.51,598.83,605.97,600.45,602.7,615.24,611.94,615.24,641.73,573.12,553.83,549.77,559.14,553.44,549.05,548.15,551.31,559.62,556.08,570.42,555.96,544.79,550.2,545.51,559.5,562.62,582.33,576.15,565.74,559.89,548.42,558.06,506.69,512.24,507.98,511.52,527.3,524.69,523.7,519.65,514.01,514.01,524.18,549.86,549.53,543.53,516.14,519.11,515.63,504.56,513.44,507.29,508.1,508.28,511.07,496.4,484.37,490.82,502.43,505.16,505.16,502.7,500.54,490.97,487.94,491.66,510.23,532.49,533.51,531.02,531.02,515,512.63,521,535.19,559.5,576.21,576.21,578.67,586.59,572.16,560.31,523.76,518.6,525.89,545.21,541.1,536.45,535.73,542.06,548.45,540.05,551.04,549.65,542.72,552.87,507.65,507.65,516.05,522.23,528.08,515.99,505.76,496.67,505.58,469.97,474.26,456.44,458.66,466.01,454.67,467.09,450.01,441.01,447.22,449.89,467.03,466.43,460.58,463.43,463.19,456.41,464.9,460.97,452.09,443.08,435.22,435.4,437.02,443.29,406.57,380.89,398.59,386.92,449.23,414.76,434.86,433.63,436.39,414.61,412.42,412.42,406.72,414.94,430.78,450.56,454.7,452.42,448.69,452.18,446.92,465.35,463.88,459.14,467.48,468.05,466.88,504.02,519.14,522.47,524.3,496.76,497.87,497.24,486.74,481.61,472.58,472.58,485.54,484.82,478.49,470.3,471.86,485.27,485.84,492.62,500.27,509.42,521.36,518.42,525.05,511.82,529.7,522.32,518.57,518.57,508.43,515.93,540.59,549.26,550.62,549.68,549.26,551.34,570.09,573.21,573.21,572.4,585.03,586.23,594.15,593.85,591.36,597.93,584.49,577.62,571.38,577.89,561.48,561.09,564.42,557.13,570.87,565.29,568.23,540.23,540.02,548.51,537.5,534.47,549.5,554.67,553.2,565.41,570.15,564.78,485.33,490.64,486.71,482.93,479.57,487.52,486.02,493.58,493.22,495.86,482.33,482.33,472.76,468.8,474.77,488.3,486.2,490.55,490.31,510.5,503.45,512.84,520.67,534.44,569.34,570.36,601.62,602.67,604.38,598.86,611.82,614.91,614.28,653.29,670.84,652.66,671.8,634.74,652.6,660.97,629.91,658.51,654.64,682.81,683.23,675.04,684.46,678.07,661.75,685.48,686.32,694.06,682.99,707.32,697.72,699.37,713.2,690.64,722.74,700.66,690.28,705.31,686.08,692.26,669.76,678.1,686.2,675.43,705.46,660.76,672.1,692.8,727.45,749.98,749.98,756.83,764.33,796.07,805.97,808.4,804.08,804.56,801.5,825.53,810.41,777.71,783.89,776.6,744.88,760.58,769.31,777.11,780.77,782.42,782.42,785.78,789.23,779.99,771.05,806.69,853.05,888.12,876.69,845,903.63,921.81,914.7,905.76,957.34,981.13,981.13,954.79,975.82,956.47,967.24,958.48,998.23,1010.35,1024.12,967.06,985.3,956.11,892.89,912.06,967.63,991.81,987.31,1019.74,985.27,1064.84,1064.84,1077.5,1108.01,1109.6,1126.25,1120.76,1133.9,1184.97,1127.27,1117.01,1116.65,1054.07,1073.39,1039.69,974.32,1016.92,1037.74,1053.32,1011.91,1024.69,1038.64,1057.49,1048.51,1071.74,1071.29,1085.48,1122.08,1108.13,1015.75,1011.61,969.46,1025.47,1061.51,1045.51,1045.51,1057.97,1063.04,1157.28,1193.55,1198.59,1187.31,1187.04,1182.9,1169.82,1190.94,1174.98,1183.11,1210.56,1211.85,1251.25,1214.7,1143.44,1147.88,1183.59,1167.36,1174.26,1232.58,1285.99,1232.04,1306.45,1330.99,1293.73,1309.96,1321.81,1309.99,1240.83,1220.85,1280.68,1282.21,1296.61,1296.61,1364.81,1344.88,1349.17,1350.31,1374.65,1470.3,1502.46,1505.25,1359.17,1476.66,1497.78,1491.18,1658.09,1701.92,1757.52,1704.86,1778.94,1851.52,1851.52,1920.73,1757.82,1767.09,2004.2,1880.71,2084.13,2169.22,1952.93,1809.3,1809.3,1778.55,1663.67,1711.67,1766.16,1807.68,1726.34,1787.28,1738.46,1682.96,1589.14,1577.26,1693.82,1661.93,1688.57,1608.91,1550.83,1429.52,1309.48,1505.46,1523.16,1554.79,1640.02,1602.88,1582.6,1617.58,1566.52,1576.99,1644.61,1603.78,1521.69,1606.09,1543.14,1488.66,1488.78,1477.11,1452.72,1440.26,1439.42,1447.22,1385.15,1375.31,1325.68,1315.51,1307.86,1364.27,1364.27,1418.51,1406.69,1362.17,1369.61,1272.76,1263.64,1246.26,1252.33,1333.84,1392.86,1417.52,1423.28,1422.89,1455.15,1460.43,1536.18,1534.29,1588.06,1620.28,1627,1590.97,1562.11,1528.86,1521.24,1492.74,1392.86,1340.02,1290.16,1227.99,1239.45,1215.06,1226.94,1126.85,1131.83,1162.89,1187.91,1248.12,1265.11,1170.39,1123.7,1145.87,1108.31,957.85,998.26,1111.76,1117.7,1185.36,1142.96,1111.61,1050.86,1047.79,1057.01,1016.89,907.98,1040.71,971.38,933.63,933.63,966.22,994.99,1036.78,993.79,1032.34,964.9,936.27,949.23,978.04,890.79,929.7,891.9,870.48,914.79,979.81,984.88,953.35,899.94,906.45,892.65,892.65,892.65],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.1,97.79,97.34,97.34,98.84,103.4,103.29,104.32,105.35,104.71,104.65,104.58,108.3,108.3,107.31,108.58,111.04,111.48,113.39,115.98,115.92,115.02,115.22,114.17,114.76,113.53,114.59,114.49,117.42,117.29,119.38,122.63,122.64,127.82,127.99,127.44,122.51,124.01,124.01,126.36,124.59,116.61,117.07,112.16,113.88,113.89,114.1,114.59,114.43,113.24,112.45,111.56,111.01,112.14,117.52,116.49,119.37,119.12,119.31,114.19,116.16,116.06,119.87,123.09,126.38,126.35,126.6,126.77,135.98,138.34,134.38,136.06,137.81,142.3,140.62,135.22,138.48,138.48,137.31,136.77,139.17,137.8,139.21,140.31,142.94,141.29,140.59,143.06,147.06,145.26,141.68,134.59,140.46,139.93,146.34,148.14,147.18,147.96,143.89,144.4,139.44,142.6,141.59,141.37,138.41,141.31,144.32,148.11,148.11,152.64,155.34,155.04,154.81,158.21,160.73,163.83,168.54,162.77,163.54,171.25,173.4,170.97,169.18,168.45,169.56,171.46,174.29,174.67,171.95,165.07,169.11,164.33,164.72,160.62,160.62,149,140.68,142.68,143.97,149.05,150.1,147.32,149.31,145.57,149.52,148.16,150.28,149.59,156.02,154.69,156.63,152.35,152.63,147.35,145.57,148.45,158.11,162.58,161.79,166.36,165.59,161.89,163.02,165.72,165.05,165.31,160.31,158.27,153.9,155.49,160.69,160.77,158.54,157.45,158.23,160.88,162.12,161.89,161.89,159.24,156.94,159.71,156.43,165.67,165.24,166.82,172.02,173.01,175.37,170.87,170.32,166.94,159.93,157.15,157.27,155.32,154.69,155.38,155.57,158.58,161.71,161.86,162.57,156.22,161.98,161.53,162.02,161.97,159.7,162.05,163.83,160.26,157.2,153.52,153.66,148.43,148.58,146.16,145.8,151.02,146.26,136.32,139.43,137.92,139.41,138.66,138.02,138.02,143.67,140.62,141.8,142.35,143.51,140.64,144.77,142.4,142.4,143.74,144.31,144.65,140.09,140.69,139.63,139.02,138.34,142.7,141.78,143.55,149.82,155.35,154.43,153.92,156.45,154.36,150.82,149.86,151.08,148.13,148.13,144.53,141.96,143.65,141.83,146.01,144.51,143.32,144.21,153.24,152,152.51,153.94,153.15,153.15,154.9,158.14,156.96,159.44,160.14,160.7,157.56,153.8,156.17,159.22,157.53,161.39,159.09,156.58,151.75,152.13,157.15,143.59,141.4,143.82,147.43,146.82,152.18,152.82,152.82,152.49,151.82,157.69,160.37,162.81,159.88,156.27,150.74,152.65,151.85,149.5,151.37,149.91,149.03,157.39,155.71,148.79,148.32,146.38,142.83,141.46,144.19,140.8,137.36,138.56,127.17,117.42,121.23,121.23,115.01,121.86,130.71,139.26,136.34,131.95,138.8,137.08,133.96,136.81,132.65,131.05,133.63,136.69,132.21,129.08,129.12,127.86,130.04,133.96,133.88,136.62,137.18,129.57,133.96,137.92,137.55,139.78,138.94,137.14,133,129.45,130.5,129.61,126.1,129.59,125.27,127.12,126.57,127.02,127.02,129.26,132.88,129.7,132.93,135.17,132.62,145.54,143.98,144.7,151.28,156.14,157.05,162.95,163.15,168.92,160.59,165,158.3,151.97,151.69,155.79,156.93,159.4,156.22,152.63,141.6,141.6,140.83,140.71,145.09,146.89,145.29,144.27,145.25,141.26,146.99,147.52,145.87,142.84,138.11,135.48,140.64,139.68,135.37,132.18,135.81,137.04,159.22,158.6,155.78,172.9,168.7,160.55,161.93,162.35,158.36,154.28,152.8,139.16,140.5,146.63,146.51,145.81,147.05,145.43,142.06,138.94,138.09,137.41,137.41,131.62,127.88,127.98,119.91,130.05,127.29,132.35,131.85,134.47,134.31,129.8,136.21,135.89,136.25,136.51,137.11,141.02,140.08,120.61,141.53,137.12,134.29,128.38,119.32,114.13,119.71,117.01,114.9,117.88,118.25,125.99,123.8,120.22,118.43,118.87,133.99,131.42,143.42,150.73,152.53,150.28,153.66,156.83,157.8,155.51,155.36,158.59,160.07,159.66,150.9,154.3,156.7,158.72,161.39,161.01,158.29,154.05,154.05,148.42,157.61,156.66,158.46,155.41,159.65,163.3,163.85,163.85,165.38,163.06,166.33,167.07,166.99,171.63,166.59,158.71,153.52,151.67,143.66,145.66,134.56,134.56,148.54,144,152.08,151.6,141.27,136.82,144.71,152.58,152.76,154.21,157.14,158.18,152.33,156.89,157.63,158.21,137.69,137.69,136.16,131,132.79,135.31,135.01,135.5,140.65,139.85,142.22,142.53,146.38,144.5,140.08,139.3,142.5,142.04,140.38,138.37,140.25,140.25,139.22,137.82,132.66,134.25,136.1,135.68,143.37,145.71,134.28,129.99,125.97,125.83,125.99,129.43,132.52,129.08,131.63,132.08,125.46,122.76,121.84,124.63,124.82,120.5,118.63,121.97,125.19,126.92,127.48,131.73,130.22,132.92,121.98,125.25,124.45,124.04,125.75,122.27,121.94,121.34,124.52,123.55,124.48,124.48,119.69,120.21,117.82,112.8,107.11,109.99,108.73,106.6,111.19,116.17,116.31,112.54,111.53,110.23,109.11,103.41,105.82,105.66,104.01,96.13,93.55,93.42,87.79,89.05,86.84,86.84,85.96,86.48,85.74,84.34,81.52,88.19,89.55,93.81,93.15,96.97,98.89,95.32,97.44,97.9,102.51,102.37,103.14,100.04,101.06,101.87,100.1,99.88,101.51,101.79,103.48,102.29,107,107,106.18,104.92,104.8,108.83,108.69,111.64,115.47,114.96,116.09,115.49,117.61,116.47,118.51,120.66,104.23,103.88,107.4,110.35,110.06,106.52,106.75,104,105.11,106.33,108.55,107.05,104.32,107.05,100.04,98.23,100.19,103.33,102.88,100.59,101.19,96.3,97.94,97.52,98.21,100.99,102.77,102.77,102.5,100.52,104.58,103.61,105.58,107.29,112.56,112,111.69,110.6,111.51,110.91,112.33,109.61,109.88,101.68,104.18,110.49,110.29,109.72,111.46,110.75,106.15,105.42,108.29,109.35,111.39,111.48,112.92,117.05,117.47,118.32,119.33,117.05,115.47,116.42,116.01,136.51,149.47,149.28,144.04,143.49,143.45,142.72,144.61,144.5,148.76,152.84,153.57,157.19,159.4,157.66,159.14,160.42,159.43,163.77,160.44,161.63,151.71,153.21,149.83,150.91,150.91,150.29,152.54,153.15,151.7,150.49,153,154.66,158.9,160.66,163.84,163.25,173.78,172.64,179.09,184.05,184.75,190.96,193.71,193.71,196.3,196.05,188.9,190.56,195.99,201.8,205.68,213.67,224.18,219.26,217.81,239.08,245.03,236.19,233.9,232.54,232.54,249.26,259.45,260.65,257.29,254.19,258.23,264.65,291.9,296.35,355.3,404.07,334.67,341.17,340.76,351.33,352.74,349.51,366.24,364.43,364.43,391.02,417.9,409.7,410.42,379.81,364.37,354.76,309.3,304.28,338.73,339.59,341.41,330.04,320.45,276.96,293.96,288.9,255.34,249,202.74,195.96,164.54,194.8,194.75,197.83,230.04,245.64,240.59,234.3,228.73,238.69,219.36,207.02,218.65,235.16,248.46,250.01,261.01,261.01,296.52,323.37,332.45,339.46,343.41,339.98,312.81,333.49,321.43,330.32,363.85,350.35,364.65,356.16,319.46,346.74,349.93,356.48,355.32,373.26,369.56,368.7,360.3,365.93,364.04,370.62,368.06,371.5,376.99,372.1,372.1,373.01,373.63,367.06,380.36,409.1,401.57,402.2,393.74,403.43,432.71,428.49,466.93,443.15,426.04,451.37,447.38,451.78,457.32,455.93,452.93,456.33,437.69,449.13,437.18,459.78,491.87,510.01,550.57,550.57,624.78,633.11,622.18,635.12,703.62,681.94,690.93,704.24,683.57,683.66,748.42,714.42,725.34,689.23,645.47,701.32,672.57,682.87,677.58,651.74,676.45,677.36,676.45,678.53,661.74,646.19,626.06,708.22,738.4,751.93,836.17,859.6,855.71,911.87,933.8,917.51,921.67,980.81,1019.79,1008.24,1134.97,1081.97,1018.93,926.98,952.76,952.76,752.08,834.24,845.76,848.9,955.72,1024.37,1006.15,964.4,1007.04,1023.53,966.22,866.31,883.23,927.75,959.32,954.47,977.11,1020.73,945.41,969.53,942.88,968.66,970.07,988.48,1007.38,1017.29,1050.65,1022.37,1001.39,981.26,961.01,962.6,969.78,958.02,957.23,967.25,924.75,935.7,883.8,912.2,965.47,958.82,997.79,979.25,959.46,934.63,950.05,937.82,930.4,929.46,1005.81,1108.37,1137.13,1115.13,1188.56,1264.93,1307.34,1307.34,1334.12,1292.76,1331.85,1295.54,1351.48,1364.37,1461.67,1480.16,1376.76,1428.21,1389.31,1457.27,1442.29,1418.42,1493.87,1582.93,1480.12,1458.43,1471.28,1507.24,1507.24,1511.62,1516.85,1582.43,1607.23,1662.12,1674.28,1721.81,1858.61,2004.33,1847.56,1934.68,1946,1924.57,1881.66,1881.66,1923.54,1936.98,1924.54,1928.3,2006.1,2011.32,1968.2,1902.77,1807.34,1912.75,1987.86,1946.64,1935.93,1941.03,1966.52,1934.72,1833.05,1848.63,1858.79,1858.79,1813.47,1817.86,1793.33,1779.48,1627.34,1591.67,1690.02,1553.82,1538.51,1636.29,1563.43,1487.72,1415.39,1361.89,1282.28,1534.14,1521.57,1593.4,1580.03,1612.4,1541.66,1598.44,1487.63,1491.53,1525.99,1508.13,1435.5,1458.55,1409.17,1392.27,1447.68,1521.27,1507.2,1507.2,1573.93,1575.23,1528.2,1557.42,1541.98,1598.82,1736.25,1667.72,1682.8,1684.92,1627.64,1637.57,1694.8,1639.16,1661.28,1681.32,1605.11,1581.56,1541.93,1615.82,1559.92,1534.19,1528.13,1511.27,1531.39,1432.7,1405.73,1343.53,1302.08,1343.19,1313.78,1316.15,1283.33,1336.45,1323.01,1381.22,1377.24,1410.13,1436.82,1424,1424,1420.99,1378.22,1304.7,1364.39,1378.24,1374.73,1363.78,1389.61,1389.08,1406.85,1365.1,1377.65,1404.36,1419.65,1414,1420.56,1495.4,1548.35,1530.25,1568.62,1550.49,1548.08,1544.03,1546.26,1546.26,1502.25,1468.25,1486.84,1496.26,1561.75,1522.66,1488.13,1481.8,1467.27,1471.83,1504.35,1492.48,1478.75,1465.36,1497.79,1468.55,1473.56,1542.73,1565.16,1616.34,1616.5,1619.19,1627.64,1592.27,1625.65,1617.07,1612.13,1644.99,1633.42,1562.82,1516.22,1569.24,1533.89,1549.36,1608.66,1613.65,1619.82,1596.96,1621.46,1664.72,1675.67,1671.96,1668.09,1670.77,1670.77,1714.85,1717.01,1719.26,1676.92,1692.25,1695.65,1721.47,1724.12,1729.81,1663.03,1684.01,1712.61,1716.49,1763.75,1802.4,1770.97,1779.51,1766.23,1765.64,1780.01,1777.87,1782.79,1807.52,1789.03,1803.72,1835.1,1847.31,1863.8,1920.08,1981.76,1968.46,1971.94,2036.17,2071.88,2334.21,2319.57,2363.82,2453.06,2537.24,2752.68,2669.34,2764.68,2801.23,2783.42,2648.7,2331.12,2432.36,2422.24,2353.71,2308.09,2402.25,2480.32,2497.11,2589.76,2634.88,2525.92,2541.79,2541.79,2464.17,2589.6,2607.3,2493.96,2470.28,2311.69,2298.11,2395.46,2434.66,2286.25,2316.38,2201.09,2183.1,2222.91,2111.15,2124.01,2049.7,2137.59,2297.8,2430.19,2430.19,2491.55,2479.09,2473.9,2437.8,2406.91,2732.61,2618.3,2478.29,2424.95,2339,2409.97,2424.27,2519.52,2349.47,2390.58,2390.58,2347.08,2267.69,2269.1,2149.82,2118.16,2091.74,2135.04,1888.35,1927.64,2133.47,2121.01,2062.72,2029.65,2102.95,2066.55,2099.94,2122.72,2060.2,1958.73,1994.63,2100.92,2103.11,1995.97,1951.85,1951.85,1871.11,1740.17,1823.83,1844.55,1982.49,1968.68,2004.03,1911.56,1909.28,1832.51,1877.65,1956.38,1909.31,1811.48,1745.48,1826.38,1913.7,1985.15,2062.11,2098.03,2263.88,2275.57,2309.3,2301.83,2486.77,2504.37,2491.66,2454.33,2470.25,2608.87,2485.45,2381.82,2408.01,2335.65,2222.77,2247.87,2328.54,2243.43,2243.43,2287.36,2341.71,2225.66,2297.59,2289.09,2273.08,1996.13,2007.72,1998.61,1983.24,2056.53,2070.9,2169.68,1988.98,1971.6,1792.72,1822.17,1671.75,1658.09,1752.81,1649.82,1734.64,1616.66,1615.77,1512.09,1537.15,1430.69,1500.48,1611.92,1730.13,1730.13,1727.01,1686.26,1765.13,1602.4,1628.11,1632.26,1652.62,1637.86,1586.78,1474.08,1509.29,1592.04,1456.07,1481.07,1481.07,1619.62,1613.13,1606.18,1678.86,1673.48,1589.74,1561.22,1533.78,1552.84,1552.84,1592.49,1583.38,1670.91,1713.41,1601.22,1592.52,1619.64,1628.34,1640.32,1643.6,1677.65,1691.11,1856.51,1860.18,1834.15,1768.73,1877.78,1919.33,2030.36,2031.23,2053.84,2100.37,2108.82,1969,1984.4,1935.95,2011.27,1958.48,2050.04,2113.52,2094.68,2077.14,2069.44,2027.06,1980.91,2025.6,2030,2022.98,1968.46,1946.11,1897.46,1883.18,1893.77,1846.29,1846.29,1875.05,1938.46,1976.45,2047.65,2080.03,1996.06,2067.67,2075.46,2072.72,2111.81,2109.48,2055.3,1971.87,1881.27,1885.92,1933.27,1966.54,1832.62,1812.39,1656.27,1704.37,1645.4,1627.09,1524.19,1523.44,1479.3,1484.35,1514.96,1400.65,1498.77,1504.51,1517.15,1416.3,1465.22,1443.42,1519.75,1534.92,1537.99,1561.43,1554.73,1556.64,1468.91,1471.17,1417.6,1346.6,1307.11,1213.43,1303.15,1339.02,1304.72,1328.43,1277.18,1251.56,1231.2,1147.02,1160.96,1251.77,1251.77,1249.44,1249.85,1235.57,1330.34,1330.34,1331.44,1246.64,1228.67,1189.18,1185.08,1223.41,1146.68,1099.74,1071.38,1077.32,1026.49,1024.03,941.56,939.99,856.49,841.46,841.46,745.46,770.12,832.37,841.66,841.66,738.62,776.48,753.93,772.51,818.36,812.08,841.94,844.26,836.33,836.33,898.44,879.93,868.92,911.63,982.21,983.17,986.86,1095.09,1215.55,1138.75,1183.57,1239.53,1286.41,1298.09,1330.75,1344.76,1375.37,1416.57,1345.31,1329.93,1429.76,1463.85,1380.49,1423.34,1423.34,1348.59,1372.43,1380.7,1345.24,1418.69,1405.57,1385.48,1304.38,1351.46,1324.26,1282.58,1243.57,1181.52,1185.08,1192.18,1252.18,1232.97,1258.12,1230.79,1252.11,1350.02,1306.09,1313.4,1301.03,1310.6,1292.69,1324.74,1334.31,1417.53,1330.82,1315.86,1267.62,1264.47,1264.47,1260.72,1276.29,1233.59,1270.21,1264.06,1278,1259.35,1233.93,1113.67,1127.96,1110.67,1097.82,1050.54,1094.54,1122.69,1105.75,1095.36,1097.41,1101.44,1161.98,1173.8,1155.76,1151.6,1175.78,1147.77,1136.63,1137.79,1187.95,1208.65,1230.86,1290.51,1269.33,1249.72,1260.44,1319.89,1319.89,1374.48,1393.41,1417.94,1462.01,1486.88,1512.16,1534.44,1604.75,1669.93,1707.03,1767.71,1754.59,1748.51,1780.21,1780.21,1875.26,1772.83,1808.02,1753.29,1647.04,1709.63,1750.83,1759.44,1788.62,1911.95,1911.95,1930.12,1889.54,1875.12,1842.19,1843.42,1858.45,1898.83,1922.61,1984.1,2004.33,1990.12,1796.34,1776.66,1838.43,1812.6,1806.25,1747.21,1820.53,1827.29,1783.83,1736.28,1771.88,1734.57,1718.1,1706.14,1654.83,1676.35,1657.97,1638.23,1591.76,1541.48,1497.88,1472.4,1580.29,1593.34,1618.41,1571.81,1630.23,1631.8,1757.25,1755.34,1763.4,1674.1,1674.1,1752.54,1721.31,1718.38,1697.95,1869.31,1827.63,1853.73,1886.12,1874.85,1812.6,1820.94,1794.22,1747.14,1673.21,1687.63,1668.02,1643.28,1683.46,1709.7,1719.13,1684.49,1784.45,1776.86,1780.14,1774.27,1801.26,1796.95,1768.8,1715.85,1734.98,1741.33,1658.18,1503.96,1448.48,1449.1,1479.43,1451.42,1405.91,1416.44,1348.52,1372.3,1405.23,1493.03,1502.94,1498.22,1518.11,1517.63,1434.75,1466.66,1528.56,1622.17,1659.27,1596.07,1600.92,1609.8,1648.07,1600.31,1600.31,1608.78,1613.08,1685.78,1668.15,1640.41,1631.87,1609.67,1631.12,1635.56,1657.91,1666.1,1638.09,1619.44,1635.02,1715.37,1732.11,1722.41,1757.53,1688.65,1738.94,1725.55,1725.55,1753.36,1786.36,1729.92,1697.81,1697.4,1629.28,1625.72,1622.72,1642.94,1605.43,1598.46,1552.54,1495.63,1495.63,1502.6,1472.81,1447.73,1449.85,1426.68,1429.01,1420.06,1247.87,1252.11,1304.58,1309.09,1279.71,1290.44,1283.95,1237.14,1264.75,1281.69,1295.22,1322.62,1285.45,1257.37,1289.41,1369.63,1366.21,1366.21,1323.92,1330.82,1348.86,1311.69,1362.46,1364.71,1380.49,1379.4,1384.59,1285.52,1234.96,1206.26,1220.68,1198.06,1214.66,1213.09,1158.02,1110.33,1117.64,1187.54,1170.59,1200.25,1180.84,1167.24,1179.54,1213.98,1228.74,1201.13,1201.13,1197.24,1138.55,1150.5,1169.16,1126.73,1181.93,1208.58,1173.6,1193,1168.75,1103.36,1073.5,1062.16,1024.44,1004.76,970.6,988.57,1107.8,1162.8,1149.89,1325.9,1252.31,1229.83,1229.97,1238.03,1262.42,1214.94,1193.82,1175.03,1151.12,1174.49,1213.16,1188.84,1194.64,1212.55,1195.39,1275,1230.65,1187.13,1224.71,1224.71,1207.69,1203.87,1221.63,1216.78,1204.55,1194.16,1195.74,1215.82,1212.68,1187.47,1166.08,1211.38,1246.78,1216.3,1280.74,1263.11,1263.11,1240.63,1250.47,1247.53,1280.12,1341.75,1348.93,1352.07,1433.93,1580.15,1683.53,1683.53,1718.58,1728.28,1792.44,1798.8,1646.9,1696.1,1726.23,1753.02,1697.95,1702.93,1634.4,1718.51,1683.46,1475.81,1504.92,1501.84,1585.89,1521.11,1585.68,1481.76,1418.96,1358.9,1370.93,1310.25,1358.63,1366.56,1349.41,1420.06,1375.99,1463.17,1476.7,1521.8,1510.73,1525.55,1439.39,1505.4,1456.82,1429.49,1405.84,1409.47,1462.97,1462.97,1438.98,1499.18,1572.7,1439.87,1477.73,1545.37,1558.76,1570.24,1573.52,1549.54,1556.99,1552.41,1666.65,1627.91,1708.19,1737.37,1756.16,1737.03,1779.67,1787.66,1762.99,1701.5,1644.38,1708.74,1645.54,1670.61,1647.04,1631.46,1488.18,1497.47,1500.27,1512.3,1509.29,1507.99,1495.35,1489.34,1459.82,1779.8,1839.32,1793.67,1773.24,1759.78,1707.17,1701.23,1659.27,1718.03,1971.46,2028.72,2194.83,2391.47,2244.5,2256.46,2126.22,2191.41,2314.54,2364.14,2337.02,2320.69,2408.96,2313.51,2311.05,2274.56,2274.56,2358.4,2439.92,2401.18,2445.66,2524.64,2659.45,2663.35,2739.88,2902.36,2856.79,2980.66,3163.71,3278.78,3007.31,2980.25,2877.01,2942.19,3158.66,3158.66,3102.97,2949.44,2852.07,2759.35,2591.54,2804.45,2808.61,2694.57,2698.54,2698.54,2697.17,2755.73,2708.24,2925.93,2827.54,2914.18,2914.18,2897.58,2836.35,2817.7,2778.07,2713.64,2720.06,2658.63,2735.02,2764.54,2621.6,2679.88,2583.95,2557.65,2470.87,2396.46,2244.57,2299.3,2432.06,2431.38,2431.38,2419.56,2463.63,2421.54,2308.11,2258.44,2068.97,1986.97,1926.5,2001.87,1944.95,1858.79,1907.03,1800.1,1794.77,1517.9,1575.5,1695.14,1644.51,1708.06,1626.27,1539.49,1611.58,1614.31,1699.38,1902.18,1968.8,1858.93,1866.24,1800.78,1770.78,1834.33,1932.04,1826.27,1635.97,1594.02,1515.92,1859.88,1724.59,1723.98,1724.25,1736.28,1650.46,1649.23,1649.23,1554.46,1626,1713.25,1773.17,1947,1953.35,1995.38,1927.94,1916.73,1962.44,1914.95,1881.41,1887.35,1946.11,2037.94,2175.42,2282.63,2375.62,2342.41,2391.34,2337.43,2349.25,2286.38,2330.25,2318.64,2318.64,2479.55,2438.62,2449.07,2367.28,2341.53,2352.32,2268.82,1945.29,2016.63,2108.46,2228.1,2230.42,2180.41,2222.77,2248.87,2161.55,2200.5,2200.5,2201.25,2382.45,2326.36,2238.08,2225.98,2211.29,2170.5,2054.68,2156.77,2154.72,2154.72,2008.43,2034.87,2021.68,2117.27,2142.14,2165.31,2123.49,2197.9,2182.46,2252.43,2244.5,2269.23,2272.31,2086.05,2159.57,2224.68,2194.69,2179.93,2106.34,2067.8,2113.11,2109.42,2185.87,2202,2252.43,2316.52,2328.88,2318.91,2292.94,2258.64,2290.07,2250.1,2213.14,2187.24,2323.21,2368.24,2402.88,2388.74,2364.01,2281.26,2281.26,2250.44,2282.76,2313.1,2397.21,2366.87,2370.77,2376.37,2520,2705.37,2801.71,2880.84,2909.81,2848.24,2911.24,2966.86,2909.74,3025.49,2892.93,3009.16,3028.36,3038.67,3139.39,2979.09,2936.93,3096.96,2959.21,2997.47,2975.95,2825.29,2978.41,2932.9,2973.28,2929.55,3001.71,3057.19,3024.19,2999.39,3067.78,2963.51,3091.29,3146.84,3153.4,3007.11,3119.57,3200.27,3035.53,3157.22,3046.8,2934.82,3042.16,3003.83,2942.19,2746.71,2762.83,2794.06,2741.65,2760.37,2700.52,2672.23,2854.6,2865.67,2914.73,2914.73,2939.26,2939.05,2932.9,3052.48,3105.7,3108.91,3003.55,3041.75,3084.66,3053.5,3135.97,3247.69,3347.24,3192.68,3302.76,3287.93,3339.38,3317.72,3316.63,3316.63,3246.87,3140.62,3105.02,3072.84,2993.24,3086.16,2958.32,2947.73,2977.73,3040.66,3067.64,3055.62,3000.96,2996.65,2989.34,2989.34,2864.64,2947.93,3070.38,3068.33,2973.63,2944.24,2948.07,2846.26,2940.9,2882.13,2883.16,2774.18,2714.05,2809.02,2851.46,2905.37,2926.27,2849.75,2852.28,2852.28,2805.74,2810.46,2813.12,2813.88,2731.95,2797.2,2852,2791.74,2750.26,2755.8,2681.39,2773.7,2771.03,2710.77,2724.09,2727.92,2786.54,2699.02,2672.98,2702.77,2728.12,2683.78,2598.51,2514.19,2602.26,2617.16,2637.11,2542.55,2472.3,2427.55,2540.09,2605.07,2463.83,2463.83,2410.74,2368.58,2345.35,2361.55,2384.3,2408.01,2488.5,2678.11,2657.27,2737.35,2681.87,2640.32,2647.77,2553.55,2571.17,2587.37,2569.26,2547.26,2607.59,2670.39,2681.93,2660.48,2724.43,2813.67,2926.82,3040.59,2961.67,3042.43,3028.97,2885.07,2801.37,2761.19,2851.05,2855.08,2910.83,2910.83,2962.62,3008.88,3020.77,2977.66,2841.62,2895.32,2895.05,2859.18,2671.62,2794.27,2710.43,2607.32,2727.3,2777.05,2809.3,2764.95,2708.38,2736.46,2736.46,2767.62,2607.46,2565.91,2563.11,2594.47,2814.01,2873.87,2905.98,2688.36,2688.36,2868.2,2752.93,2692.52,2777.87,2786.13,2697.31,2707.01,2695.26,2672.03,2602.2,2525.19,2589.14,2555.53,2184.37,2138.86,2112.83,2100.67,2038.35,2110.3,2126.43,2200.7,2236.71,2197.08,2183.28,2245.11,2260.83,2274.02,2237.8,2322.87,2338.66,2318.36,2301.76,2399.13,2358.2,2479.34,2384.3,2393.18,2362.91,2424.34,2382.93,2514.12,2433.08,2439.37,2571.65,2419.35,2419.35,2515.56,2513.16,2484.13,2496.97,2452.76,2436.43,2446.68,2502.16,2488.98,2564.34,2588.94,2597.28,2582.38,2542.55,2442.38,2410.88,2424.34,2419.56,2532.16,2587.78,2601.1,2581.49,2562.29,2614.9,2583,2563.86,2508.72,2476.47,2423.72,2514.87,2553.48,2640.66,2559.42,2543.3,2675.85,2784.08,2761.95,2755.66,2731.81,2759.21,2722.86,2631.92,2348.36,2447.64,2583.13,2594.95,2670.52,2715.69,2666.29,2594.68,2597.21,2621.87,2558.26,2362.91,2633.76,2628.43,2597.41,2597.41,2733.11,2826.93,2900.24,2901.13,2902.29,2805.88,2515.28,2491.91,2384.78,2376.92,2385.8,2477.36,2502.03,2484.13,2569.33,2687.54,2675.31,2679.54,2692.25,2688.84,2688.84,2688.84],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26,1925.89,2050.53,2150.11,2179.37,2165.79,2187.68,2191.16,2191.16,2191.16]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
