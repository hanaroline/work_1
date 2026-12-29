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
  "updatedAt": "2026-12-28T23:41:43.336Z",
  "checkedAt": "2026-12-29T23:41:38.334Z",
  "checkedCount": 0,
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
  "history": {"updatedAt":"2026-12-29T23:41:39.852Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216,20261217,20261218,20261221,20261222,20261223,20261224,20261225,20261228,20261229],"series":{"AMD":[null,100,100,100.79,100.79,99.12,99.82,101.32,100.88,98.77,94.89,93.3,93.3,86.6,87.13,86.16,85.98,87.39,92.06,91.27,92.77,94.09,93.56,91.45,106.35,108.29,107.94,120.19,117.2,119.58,118.34,119.75,118.96,116.93,117.28,114.37,115.78,115.78,123.46,125.93,126.28,124.51,134.04,127.51,131.92,122.57,114.9,114.99,115.08,116.58,117.55,122.66,125.93,124.34,123.28,120.37,118.96,126.98,121.87,124.34,121.6,120.81,120.81,120.72,120.9,123.9,128.31,129.1,124.87,124.96,117.02,119.22,115.52,115.52,112.52,108.55,108.55,112.79,114.2,113.23,115.61,114.64,115.78,118.96,118.25,120.11,117.28,120.11,91.01,91.62,89.07,89.86,88.54,89.77,95.15,97.62,99.29,100.71,112.43,98.77,99.47,100.62,97.35,96.03,96.03,96.83,97,97,98.06,98.68,96.38,96.12,99.12,106.08,109.17,113.76,108.29,106.61,105.47,103.79,101.41,100.88,105.2,111.46,123.28,126.81,124.96,124.16,118.17,116.67,111.11,110.05,107.14,107.14,116.31,114.81,117.81,121.78,122.49,126.01,119.31,122.75,121.69,118.87,119.49,121.69,122.4,124.87,124.43,130.16,124.51,123.02,120.02,120.9,117.9,116.75,115.7,118.43,115.61,113.14,106.88,107.85,112.52,114.81,111.38,108.82,109.08,106.26,107.32,110.05,110.23,109.61,107.85,107.14,111.73,114.64,116.31,116.31,113.93,113.4,111.38,108.02,110.67,108.47,107.76,108.11,110.41,115.34,115.7,121.16,118.25,117.28,111.2,109.79,112.35,112.35,112.43,112.08,118.34,117.37,117.64,116.67,118.78,120.81,122.4,125.22,125.4,125.75,124.87,124.07,123.02,121.78,124.34,125.66,108.73,105.91,104.41,96.03,96.91,95.24,95.68,98.06,105.2,106.26,103.26,98.06,99.29,97.8,98.06,97.62,99.21,100.35,100,100.53,100.26,100.26,100.35,101.85,98.5,95.5,96.03,94.62,88.45,87.39,88.18,88.54,87.65,89.59,87.3,89.15,89.33,90.74,96.83,96.56,96.83,96.03,92.95,92.95,92.24,92.86,93.03,90.65,96.83,101.85,106.88,104.76,108.29,104.23,105.47,107.05,106,106,105.03,107.41,109.96,111.02,111.55,114.11,112.08,109.44,114.2,117.46,113.49,121.16,116.84,109.79,102.03,102.73,102.29,98.94,99.74,103,103.88,107.58,107.5,104.23,104.23,106,103.35,104.41,106.44,109.52,110.49,106.79,104.94,104.14,105.03,103.7,107.94,105.56,103.17,101.59,102.65,100.18,101.06,101.15,100.79,97.97,99.29,96.21,93.74,92.06,88.18,86.51,88.62,88.62,84.04,84.22,86.16,88.36,84.74,84.04,88.01,86.6,88.89,87.57,88.98,92.77,91.36,89.15,88.1,88.54,88.98,85.63,97.35,97.97,95.94,98.15,96.74,96.38,99.47,102.2,102.38,105.38,106.97,105.38,107.85,109.79,113.05,113.05,114.64,114.55,114.46,115.52,118.25,119.4,119.4,117.81,121.87,121.08,126.98,130.95,130.95,138.18,131.31,134.48,138.71,139.77,143.92,143.3,144.09,150.88,147.18,145.68,138.01,139.33,133.25,136.68,132.01,135.01,132.19,133.69,132.28,132.28,136.68,144.27,146.47,145.94,143.47,146.03,143.47,146.21,148.77,148.59,147.35,145.5,146.91,142.77,141.53,161.82,167.02,171.25,161.64,162.96,165.7,163.05,171.34,172.49,172.66,168.43,168.08,173.99,176.54,173.72,170.46,174.34,176.19,179.89,184.3,196.56,211.46,222.75,220.9,222.22,219.49,221.96,221.96,247.44,251.41,245.5,241.45,263.58,265.43,284.04,268.78,288.54,285.98,281.57,275.22,274.96,273.54,287.57,287.21,283.86,287.39,272.4,277.07,255.91,250.71,244.97,241.18,233.33,240.21,220.46,223.1,232.28,231.57,248.5,240.74,234.74,208.64,220.72,221.25,200.97,169.93,155.47,148.59,151.68,160.58,178.31,178.4,175.49,182.36,192.59,186.95,185.45,167.81,172.93,183.51,189.51,182.19,168.52,169.4,165.17,165.17,170.9,177.07,185.63,188.18,188.98,187.83,209.08,186.24,186.24,187.83,171.6,176.28,176.19,180.6,175.13,175.49,166.05,171.96,160.14,158.2,149.29,146.83,146.83,157.85,154.23,157.14,162.79,166.05,150.35,167.55,181.39,182.98,178.04,174.07,178.75,178.4,179.72,173.99,178.57,183.16,183.16,174.25,174.6,183.86,193.39,177.95,169.75,203.62,215.26,216.14,212.79,205.56,205.11,199.91,203.26,202.47,201.23,201.5,203.97,208.82,208.82,211.2,211.2,210.93,214.81,217.9,213.49,207.05,207.5,208.82,206.08,207.23,197.62,194.71,194.09,202.47,207.14,206.17,201.23,205.38,205.03,229.28,226.63,245.94,232.54,229.01,226.54,219.49,220.99,225.04,232.45,235.89,255.91,256.53,255.56,251.59,240.21,245.41,245.06,245.59,241.01,246.3,242.42,244.09,244.09,248.5,246.65,250.97,243.92,245.86,244.18,243.65,236.42,249.47,248.85,241.8,235.1,238.89,239.95,246.56,231.39,240.92,243.21,247,242.5,235.27,241.18,241.71,232.45,233.16,233.16,256.17,247.71,247.18,241.71,243.21,260.76,260.14,280.6,285.8,293.03,285.8,283.77,276.81,267.72,257.5,268.52,268.96,264.64,256.61,258.02,254.5,263.84,271.08,267.81,275.13,275.49,275.04,275.04,277.78,282.54,292.33,297.97,291.53,292.86,303.26,298.5,296.3,291.01,286.68,289.68,295.33,300.79,296.91,300,295.24,298.68,268.52,263.32,259.61,246.83,254.5,257.41,299.12,301.5,285.98,283.16,266.67,261.64,274.96,277.6,270.9,279.54,281.31,260.49,267.02,266.31,271.43,277.34,277.34,277.34,272.49,272.93,277.78,269.49,268.96,266.58,262.43,266.4,270.63,271.87,273.28,268.25,267.11,264.99,270.19,260.32,260.49,259.88,253.26,255.64,253.62,249.65,252.91,255.82,255.11,248.94,250.97,250.26,262.35,269.22,270.9,271.69,274.6,273.1,282.45,277.87,276.54,279.72,288.45,297.09,291.27,292.15,299.21,307.67,320.02,318.78,316.84,319.93,320.02,320.19,323.72,330.86,338.18,340.04,351.68,364.11,361.38,348.5,345.24,350.88,343.83,347.53,347.53,345.24,341.53,343.03,350,349.38,349.47,343.3,347.8,348.06,375.57,362.87,373.46,377.16,373.02,377.69,389.33,400.88,410.41,410.41,411.2,407.23,401.41,404.41,432.98,428.57,426.72,425.49,421.78,431.83,424.78,429.89,425.13,428.13,438.89,449.12,449.12,450.18,453.53,456,444,434.39,445.59,418.96,430.16,414.46,423.46,436.07,439.51,434.92,438.54,460.85,474.43,475.22,480.86,487.74,487.74,501.68,519.4,505.03,469.84,433.16,419.49,418.78,388.1,401.06,418.52,412.26,441.89,424.25,428.48,381.57,400.18,403,344,387.13,341.36,369.31,344.97,351.15,349.29,367.2,407.58,393.56,418.87,410.76,422.05,401.06,385.01,392.33,375.57,419.05,419.4,430.25,426.63,426.63,449.21,484.39,484.92,502.2,499.12,502.38,466.67,493.12,492.95,495.41,498.15,489.51,473.19,461.99,439.86,463.49,460.23,459.96,458.11,469.05,491.53,474.07,460.14,480.69,477.95,481.39,489.15,497.27,481.92,486.51,486.51,469.05,465.08,456.26,474.43,472.93,472.13,464.99,464.11,468.25,467.11,497.27,506.53,465.87,471.78,482.19,480.25,481.04,476.54,478.22,482.89,476.1,461.99,457.94,441.8,443.39,463.93,463.67,461.55,461.55,470.9,466.75,471.16,504.94,492.77,472.57,482.54,488.01,484.3,485.36,506.7,502.65,544.89,525.31,611.99,608.2,596.21,670.99,689.59,682.8,684.92,749.91,752.29,764.64,748.24,725.22,677.95,728.48,721.69,716.93,726.81,720.11,715.08,729.89,739.07,732.63,761.46,758.55,738.98,754.41,800.88,812.87,795.59,727.87,723.19,723.19,693.92,722.31,696.47,673.19,686.95,696.03,676.01,675.04,660.76,687.3,685.19,658.99,668.61,688.36,700.88,721.08,723.02,748.32,721.34,759.7,744.97,764.46,762.87,732.8,743.3,752.03,742.59,733.07,733.42,723.1,719.22,698.41,700.35,722.75,725.13,695.59,673.72,688.01,663.93,658.73,675.31,717.37,731.92,757.32,732.98,687.74,716.75,721.69,718.08,738.36,735.1,727.87,754.32,746.38,752.29,750.18,764.64,764.64,768.87,817.11,816.84,826.63,814.02,829.28,829.54,819.4,792.15,808.29,808.2,835.8,856.44,854.06,853.97,845.86,822.13,821.52,807.32,809.61,809.61,807.76,799.12,813.84,808.73,813.93,818.08,796.56,839.15,834.04,857.58,840.92,809.35,800.62,777.87,777.87,788.8,782.63,807.14,818.25,830.07,835.19,783.42,771.78,755.2,773.02,783.6,775.04,774.6,775.13,806.61,801.68,814.37,817.11,826.9,826.9,806.53,793.12,781.66,789.95,752.82,747.27,766.67,726.81,745.24,761.82,741.89,713.05,685.63,692.42,652.2,692.5,683.6,716.31,714.73,727.51,729.72,728.66,688.89,697.18,708.11,691.18,674.43,672.13,682.63,680.25,670.19,692.24,715.08,715.08,718.08,718.17,724.87,735.01,729.81,692.95,707.14,692.68,732.01,724.43,715.26,699.03,719.66,697.18,729.81,753.17,751.41,740.92,739.95,719.75,692.68,693.21,686.33,686.86,694.97,670.11,677.51,658.2,644.53,657.76,658.29,656.44,672.22,688.36,680.51,682.89,686.6,690.83,691.53,706.17,706.17,712.61,722.84,707.94,719.4,717.37,713.32,705.11,719.22,717.02,719.14,709.61,706.44,745.68,746.47,728.31,737.04,739.15,759.26,755.03,767.9,789.42,828.31,822.84,835.1,835.1,833.07,798.41,791.36,801.59,800.79,795.94,785.27,766.58,757.41,763.49,768.17,788.45,804.32,812.61,809.7,802.73,863.58,907.85,936.42,957.94,992.59,1047.35,990.74,970.99,948.68,938.98,949.56,939.15,974.87,947.8,948.5,912.17,914.46,922.84,959.17,949.29,955.03,945.94,982.36,981.66,976.37,969.93,962.96,969.31,969.31,962.52,936.24,936.07,927.69,924.16,932.36,931.22,936.68,916.05,895.5,906.7,920.46,936.07,932.98,953.79,895.24,884.92,907.41,903.44,884.83,897.8,913.93,938.71,926.45,923.1,926.28,962.61,987.57,988.71,1026.72,1025.84,1026.37,1052.29,1056.61,1079.01,1084.04,1078.31,1068.43,1060.23,1104.32,1125.48,1151.06,1212.52,1202.29,1324.16,1313.23,1233.42,1287.57,1304.14,1291.8,1344.36,1334.57,1367.02,1370.46,1344.97,1322.05,1391.53,1391.53,1365.17,1427.78,1396.56,1314.9,1328.75,1269.93,1226.28,1277.34,1280.78,1217.81,1221.78,1179.89,1195.77,1291.89,1222.57,1214.73,1197.53,1272.05,1268.78,1288.71,1288.71,1361.2,1350.53,1307.41,1279.98,1268.96,1324.87,1273.54,1200.62,1201.32,1164.02,1164.02,1210.85,1212.26,1170.55,1207.05,1207.05,1163.4,1131.13,1074.87,1047.71,1027.6,979.98,976.28,904.76,928.04,1007.5,1029.81,1082.54,1058.91,1089.95,1090.56,1130.78,1171.52,1109.08,998.06,1007.67,1071.16,1037.83,990.92,1003.79,1003.79,1019.84,967.9,1028.31,1067.55,1087.65,1003.79,1043.03,987.48,956,907.85,930.6,979.28,938.8,919.66,901.68,964.11,1017.37,984.92,1000.53,1022.22,1012.17,1004.59,1062.87,1055.29,1060.32,1086.68,1051.32,964.2,954.06,974.69,941.98,914.2,914.64,890.65,858.64,838.62,861.9,820.63,820.63,827.95,854.76,829.1,792.33,777.25,799.74,750.97,748.77,790.48,754.14,792.24,803.62,876.72,827.78,840.74,761.55,782.45,775.31,767.72,838.8,831.04,903.62,849.03,852.47,824.51,838.36,803.88,817.02,870.81,901.76,901.76,898.24,892.59,957.58,937.39,931.66,928.4,898.59,871.25,836.16,767.11,767.11,787.48,723.54,719.31,719.31,738.89,738.54,726.9,767.9,759.79,712.35,687.74,674.34,649.65,649.65,663.14,664.46,699.29,699.74,678.57,673.37,683.6,693.12,715.26,718.08,757.32,788.62,803.26,776.9,771.96,751.76,792.06,808.38,833.07,853.44,875.57,864.99,916.31,902.2,882.45,842.5,873.46,865.26,889.15,890.74,883.6,866.58,885.71,846.12,818.69,815.61,817.72,856.97,804.06,780.34,766.67,748.41,726.01,707.58,707.58,694.18,702.03,729.98,753.53,746.38,679.28,682.98,676.01,674.69,676.98,663.58,656.79,612.87,599.29,584.66,592.33,602.82,565.61,558.73,582.98,598.77,599.12,598.32,515.34,509.79,508.2,510.14,519.75,493.3,511.11,510.76,504.67,509.44,518.69,517.64,542.06,526.72,516.75,546.83,529.63,526.1,517.02,530.07,548.41,556.26,563.05,528.4,603.79,638.18,648.41,673.46,641.09,651.68,648.77,638.98,663.58,673.72,673.72,662.61,645.41,647.18,684.57,683.25,661.2,649.21,619.66,618.52,621.43,604.85,623.19,631.83,607.85,586.68,576.81,569.58,573.63,596.83,563.14,568.96,568.96,557.94,551.76,571.6,571.16,571.16,564.55,570.19,549.65,564.02,592.95,600.09,608.99,624.34,626.1,626.1,631.31,621.96,597.09,617.9,674.87,658.73,660.58,662.79,664.9,638.89,662.7,746.38,778.75,759.17,737.92,757.58,746.83,733.77,718.52,733.07,757.94,751.15,706.17,692.24,692.24,676.98,675.57,703.26,688.62,694.62,692.95,690.39,709.35,718.87,715.7,724.07,752.82,741.01,729.01,723.19,771.16,790.83,851.85,862.79,853.7,845.94,860.49,884.3,863.76,851.94,833.86,847.35,863.14,864.29,851.5,845.41,816.23,815.43,815.43,841.98,829.19,814.2,812.08,809.08,792.5,791.71,793.12,794.62,779.81,772.22,738.98,757.85,771.08,788.1,790.92,792.86,719.75,763.76,792.24,838.1,838.27,855.56,856.26,840.04,858.91,894.89,914.9,951.76,933.16,952.38,953.44,954.76,1061.29,1120.19,1120.19,1104.67,1042.42,1053.53,1039.33,1039.95,1095.5,1039.07,1067.46,1101.59,1139.24,1098.15,1122.84,1095.59,1058.91,1058.91,1048.77,988.62,976.19,970.11,948.06,973.46,971.52,980.95,1004.5,1021.34,1021.34,1004.85,1000.71,997.97,1001.59,981.66,1010.41,1022.22,1022.4,1043.39,1039.95,1026.72,972.22,978.4,975.4,996.47,970.81,979.72,996.12,1008.82,1037.04,964.29,997.8,1021.34,1030.07,998.5,974.16,972.05,948.59,987.48,981.92,945.24,920.99,929.89,954.32,931.75,964.99,897.71,901.68,904.85,934.04,939.95,932.28,965.17,965.17,976.9,963.67,939.95,935.54,928.75,928.66,949.82,940.3,894.97,902.73,896.03,884.83,847.53,848.32,858.73,846.21,864.81,906.17,906.7,910.67,882.54,917.72,907.5,945.68,943.3,961.29,955.11,959.35,926.72,938.8,927.16,900.97,903,897.8,881.92,896.56,847.09,826.01,850.35,848.15,868.61,952.73,950.88,989.86,985.45,1000.44,1001.68,1000.79,1045.77,1029.89,1057.14,1040.56,1056.7,1063.67,1071.69,1050.79,1080.34,1080.34,1078.57,1081.57,1075.93,1092.15,1068.43,1070.46,1045.59,1043.92,1030.16,1132.01,1136.86,1185.27,1213.49,1218.61,1216.93,1227.07,1224.87,1235.89,1194.62,1233.77,1231.04,1231.04,1264.64,1288.1,1311.82,1299.91,1222.05,1193.3,1199.38,1222.05,1289.07,1316.23,1309.88,1305.29,1292.42,1292.42,1399.82,1412.43,1434.48,1536.42,1483.07,1485.19,1572.22,1590.21,1563.05,1568.17,1517.28,1478.75,1503.35,1566.67,1536.42,1480.42,1507.41,1493.39,1520.99,1515.96,1512.7,1575.84,1558.73,1533.25,1533.25,1461.11,1448.77,1603.7,1556.61,1552.12,1569.66,1556.79,1697.8,1786.95,1810.93,1808.91,1857.41,1864.02,1828.84,1749.47,1788.01,1717.72,1649.56,1684.83,1681.22,1599.82,1584.92,1575.66,1584.22,1575.22,1568.52,1583.69,1591.62,1591.62,1616.75,1575.84,1594.09,1462.35,1502.82,1498.24,1506,1473.9,1503.53,1439.86,1413.76,1441.45,1358.2,1367.55,1293.12,1310.76,1342.77,1338.1,1355.91,1388.01,1412.7,1396.65,1272.22,1288.89,1328.04,1373.72,1361.82,1354.67,1343.83,1339.68,1327.69,1350.62,1408.02,1434.04,1450.35,1466.75,1452.03,1459.61,1414.73,1467.02,1467.02,1513.32,1456.26,1470.46,1471.78,1442.24,1410.85,1465.34,1470.72,1480.34,1413.93,1401.76,1413.05,1410.05,1407.67,1396.83,1363.58,1363.58,1426.63,1421.78,1413.14,1413.14,1389.24,1406.26,1430.42,1390.56,1448.94,1445.33,1445.33,1515.87,1575.75,1561.73,1622.22,1604.41,1601.5,1585.8,1565.7,1405.91,1373.63,1336.68,1374.51,1358.02,1275.4,1219.75,1234.48,1232.36,1220.81,1274.07,1168.78,1168.43,1188.89,1147.97,1134.66,1202.12,1184.04,1206.08,1244.53,1241.18,1299.47,1310.05,1369.31,1379.19,1391.62,1337.74,1366.67,1322.66,1327.16,1290.65,1282.98,1310.05,1310.05,1207.58,1242.24,1229.63,1184.74,1218.25,1259.61,1321.52,1329.54,1343.12,1341.09,1329.98,1307.67,1382.19,1375.22,1382.28,1396.12,1428.75,1476.98,1449.29,1446.91,1408.73,1408.99,1436.07,1507.05,1507.67,1523.81,1508.11,1447.8,1480.51,1457.41,1381.31,1376.81,1377.87,1375.4,1392.42,1358.82,1348.41,1353.09,1377.69,1410.23,1466.05,1310.41,1270.46,1250.97,1240.83,1249.21,1279.54,1321.16,1304.67,1299.38,1266.58,1228.4,1224.34,1189.59,1225.13,1229.19,1213.4,1212.43,1220.02,1244.53,1214.46,1201.41,1201.41,1209.7,1252.73,1252.03,1269.75,1246.56,1222.13,1154.06,1126.45,1147.71,1151.68,1119.14,1117.2,1102.47,1070.63,1048.32,1051.23,1098.77,1113.67,1113.67,1102.82,1103.97,1079.72,1065.17,1063.76,1105.56,1142.42,1122.84,1074.43,1074.43,1023.28,1034.57,1023.72,1057.85,1044.44,1071.08,1071.08,1078.31,1091.27,1085.01,1083.25,1014.2,1006.79,1034.83,1048.15,1022.49,1007.67,1053.79,987.74,971.43,948.5,974.25,979.72,985.19,985.98,997.35,997.35,1007.76,1011.38,1006.79,977.42,953.35,916.75,923.63,877.51,880.6,866.23,888.45,896.56,871.69,884.57,852.12,853.26,888.8,865.17,890.39,922.31,912.79,936.77,944.8,938.62,1003.97,1012.43,971.69,940.48,910.23,906,906.35,907.94,827.16,756.26,737.57,689.68,853.97,782.19,823.63,833.33,840.3,778.57,771.6,771.6,754.5,760.67,797.09,833.07,852.29,850,847.09,858.47,852.29,871.25,887.04,869.66,885.01,896.83,906.88,953.44,991.71,1038.1,1014.02,1033.25,1011.82,1000.97,988.18,976.28,972.75,972.75,1010.23,995.24,996.74,976.46,1010.85,1034.48,1045.68,1020.19,1024.6,1073.46,1086.77,1068.25,1044.97,1024.34,1114.55,1120.81,1118.08,1118.08,1130.86,1142.68,1220.72,1264.55,1267.02,1268.17,1251.32,1200.26,1221.52,1216.14,1216.14,1188.71,1215.34,1220.55,1271.25,1291.18,1289.59,1372.22,1411.64,1414.55,1384.39,1384.48,1364.37,1399.03,1429.63,1467.99,1531.39,1564.73,1582.98,1554.76,1514.11,1558.91,1537.13,1438.45,1520.28,1523.46,1519.22,1542.77,1626.28,1595.68,1565.34,1553.26,1468.69,1456.79,1443.65,1479.37,1440.56,1469.31,1473.81,1486.6,1434.13,1434.13,1431.39,1429.72,1426.72,1332.8,1335.19,1374.07,1406.88,1372.75,1398.32,1421.16,1414.99,1403.53,1392.59,1387.92,1409.08,1418.87,1418.69,1422.13,1406.17,1422.93,1426.72,1446.3,1496.74,1452.12,1796.38,1865.17,2077.25,2053.7,1895.06,1908.47,1923.19,2104.06,2068.43,2055.38,2121.34,2099.03,2030.25,2072.22,2230.34,2289.86,2275.22,2330.95,2247.27,2258.55,2289.68,2205.03,2260.41,2096.12,2059.44,2151.5,2094.53,2282.98,2186.6,2176.45,2120.99,2030.78,1971.34,1816.75,1797,1896.38,1817.72,1889.24,1889.24,1918.25,1937.92,1898.06,1918.87,1904.59,1922.13,1949.82,1954.32,1952.56,1952.65,1858.73,1830.51,1844.53,1747,1773.02,1882.1,1895.5,1895.06,1896.3,1896.3,1895.86,1901.32,1898.94,1888.54,1970.63,1949.56,1890.21,1852.03,1804.94,1791.62,1831.48,1948.59,1971.78,2009.88,2044.36,2044.36,2045.15,2202.82,2237.48,2289.95,2216.14,2222.49,2228.75,2223.81,2087.57,2171.69,2135.01,1765.34,1697.53,1838.1,1904.76,1883.33,1883.42,1816.05,1828.22,1828.22,1790.83,1764.73,1793.39,1764.99,1733.69,1885.71,1859.44,1796.12,1765.52,1751.5,1683.86,1781.92,1758.82,1696.91,1787.3,1792.15,1806.26,1743.74,1705.38,1733.51,1731.13,1758.91,1810.14,1775.4,1787.3,1811.02,1942.42,1796.91,1781.22,1728.75,1793.92,1853.7,1917.99,1917.99,1941.62,1953.53,2044.27,2086.77,2160.85,2176.63,2249.29,2276.19,2453.79,2454.94,2424.6,2508.73,2676.01,2692.5,3067.11,2950.88,2850.18,2972.75,3126.01,3179.37,3011.82,3132.8,3715.96,3601.94,4014.02,4045.77,3953.17,3928.57,3965.61,3739.86,3712.43,3651.23,3946.91,3964.64,4122.66,4122.66,4443.47,4369.84,4568.7,4551.15,4498.5,4599.12,4784.13,4613.76,4112.7,4323.9,4193.21,3989.42,4307.32,4511.2,4825.93,4473.46,4519.22,4738.71,4738.71,4864.46,4584.21,4583.25,4696.38,4599.47,4757.41,5122.66,4769.66,4566.31,4566.31,4868.17,4551.23,4562.7,4821.16,4919.66,4712.43,4833.6,4666.14,4417.46,4371.78,4440.65,4800.97,4870.64,4759.17,4602.73,4364.64,4008.99,3788.01,4280.34,4198.85,4273.72,4573.02,4250.88,4314.64,4262.43,4140.74,4182.72,4258.64,4259.35,4536.07,4462.08,4271.52,4113.05,4139.86,4173.28,4027.78,4225.57,4241.01,4203.44,4105.64,4150.97,4053,4030.51,4022.57,4211.38,4211.38,4459.79,4595.24,4440.92,4551.41,4351.06,4446.21,4519.4,4806.79,4936.68,5427.87,5500.62,5419.84,5549.03,5561.11,5360.41,5357.76,5394.71,5429.72,5590.03,5570.99,5726.81,5695.41,5473.37,5362.43,5240.21,5339.77,5033.69,4957.94,4662.7,4744.71,4715.52,4874.07,4479.1,4557.23,4685.01,4940.56,5100.88,4994.89,4451.5,4116.75,4267.2,4310.23,3566.14,3959.79,4484.83,4543.3,4875.66,5161.38,4709.52,4446.91,4439.24,4674.96,4313.84,3742.42,3998.77,3644.36,3580.51,3580.51,3743.74,3772.31,4089.07,4036.6,4324.78,3978.31,3780.34,3694.53,3861.11,3593.03,3706.17,3602.29,3666.58,4007.5,4472.49,4522.4,4452.73,4194.36,4300,4242.5,4242.5,4269.22,4205.91],"EuroStoxx50":[100,100.57,100.57,101.32,101.4,101.37,101.51,101.14,101.05,101.11,100.46,101.61,100.7,100.41,100.68,100.57,100.85,100.04,100.3,101.66,101.45,100.96,99.72,98.74,99.61,99.45,100.04,98.98,98.9,98.97,100.18,99.97,101.02,101.13,101.59,101.2,101.13,101.24,102.07,102.06,101.9,100.99,101.15,101.46,103.62,103.45,104.02,103.54,103.46,103.6,104.22,104.42,104.39,103.9,104.2,105.14,105.4,105.07,104.82,104.55,105.51,105.27,105.05,105.91,106.22,106.41,107,106.15,106.42,106.14,106.66,106.85,106.38,106.06,106.01,105.39,105.39,105.39,104.22,104.56,105.14,105.15,109.34,109.52,109.38,108.91,108.8,108.8,109.37,109.61,110.88,111.83,111.32,111.53,111.43,110.75,111.18,111.31,111.31,109.57,108.88,109.64,109.32,109.88,109.62,109.62,109.39,109.39,108.85,108.64,109.02,109.78,109.78,108.63,108.47,108.93,109.61,108.32,108.74,108.42,107.75,108.32,109.41,108.83,108.64,108.68,108.31,108.86,108.15,108.07,106.1,105.2,106.73,106.35,106.32,105.82,105.87,106.31,105.89,107.44,107.83,107.77,107.48,106.32,106.98,106.96,105.5,105.54,106.17,106.71,106.77,105.99,105.43,105.43,105.73,105.95,107.2,107.15,107.45,106.01,104.94,104.11,105.47,105.81,106.5,105.81,105.33,104.64,105.62,105.1,105.29,105.1,104.56,103.56,104.03,104.58,105.26,104.85,104.56,104.95,105.38,105.38,106.83,107.36,107.68,107.79,107.45,107.79,107.93,107.76,108.19,108.24,108.13,108.09,108.66,108.92,109.88,110.11,110.21,109.88,110.45,110.13,110.35,110,110.26,110.2,110.17,110.22,110.27,110.63,110.1,110.19,110.3,110.36,109.77,111.17,111.63,111.93,112.29,113.01,112.75,112.78,112.55,111.83,111.71,110.41,109.84,109.25,108.7,108.37,108.96,108.43,108.85,109.4,108.89,109.18,109.46,108.93,109.53,109.72,109.11,107.82,109.31,109.13,108.86,109.21,109.77,109.49,110.04,109.47,108.69,108.83,110.32,109.49,108.59,109.14,108.61,108.61,108.61,108.51,107.72,107.1,107.1,107.28,109.08,110.27,110.54,110.73,110.33,109.89,110.42,110.39,110.71,110.42,110.67,111.53,112.03,112.24,111.35,110.95,111.48,111.35,110.24,110.32,109.34,107.69,106.33,103.76,105.59,103.23,101.66,102.95,102.11,103,103.6,104.74,104.16,104.99,104.84,104.9,105.19,105.85,105.69,105.11,103.89,101.62,102.55,102.63,103.23,104.33,104.55,104.82,103.84,103.64,104.35,105.06,103.76,104.29,103.95,102.34,100.8,100.21,101.38,101.82,102.74,102.74,102.74,102.3,102.1,104.84,104.17,104.37,105.1,104.52,105.26,105.39,105.17,106.3,106.7,106.57,106.8,107.38,107.31,106.54,107.16,107.55,108.09,108.09,108.62,107.87,108.52,108.94,108.75,109.11,109.11,108.98,108.99,108.94,108.9,109.79,109.23,109.23,109.64,108.25,107.64,107.45,106.45,104.78,105.18,104.12,105.56,106.05,105.66,105.78,105.75,105.37,106.37,106.23,106.35,107.8,107.13,105.96,105,105.13,104.03,105.19,102.98,102.96,103.83,102.87,103.79,103.07,104.11,104.29,105.17,105.4,105.77,106.16,104.6,105.31,105.59,105.42,105.68,106.52,106.11,105.75,105.57,106.47,106.01,107.26,107.81,107.35,107.76,107.76,106.03,106.44,106.47,107.11,106.78,106.8,104.72,104.22,104.21,102.67,103.23,103.09,103.73,104.28,104.54,104.51,104.76,105.63,105.37,105.64,104.87,103.7,103.77,102.68,101.34,100.74,100.66,101.15,101.22,101.68,101.89,102.23,102.27,102.65,102.96,104.01,104.86,104.24,104.52,104.93,105.44,103.9,104.35,103.58,104.09,103.16,102.25,101.16,101.53,99.85,98.09,97.64,98.12,99.56,99.12,98.16,98.14,97.5,96,95.68,96.72,95.82,96.43,96.19,97.73,97.94,98.25,98.34,98.03,99.22,98.96,98.71,97.63,98.57,97.97,97.51,97.22,96.59,95.24,96.4,95.57,95.89,96.97,96.78,96.84,97.02,96.99,98.26,97.48,96.29,93.1,93.48,92.21,93.38,94.99,95.12,94.52,93.64,92.92,93.26,91.7,91.71,91.71,91.71,91.71,89.78,91.28,91.28,91.28,90.31,92.97,92.72,93.37,93.84,94.01,93.83,93.38,93.77,94.05,93.81,95.82,95.52,95.14,95.12,95.55,96.68,95.89,96.38,96.64,96.57,96.92,96.74,98.27,98.2,96.3,95.84,96.76,97.52,97.88,97.28,99.07,99.18,99.01,99.62,99.75,99.96,100.25,100.54,100.34,100.81,101.23,101.39,101.69,101.62,101.13,100.36,101,100.98,101.58,102.15,103.49,103.55,104.19,103.08,102.92,101.04,100.88,101.46,101.54,101.48,102.44,103.47,103.79,105.01,105.2,105.37,105.08,104.45,104.67,105,105.38,105.46,105.86,106.3,106.95,106.95,106.95,107.09,107.06,106.73,106.99,107.04,107.42,107.42,106.64,107.05,105.84,103.96,104.45,102.41,102.73,101.5,102.83,103.48,105.1,104.7,103,103.51,103.51,101.69,102.41,102.82,102.36,100.8,100.8,100.26,100.87,101.89,102.08,102.04,103.26,103.26,103.95,103.51,103.63,103.28,103.41,105.54,105.59,106,105.96,105.62,105.28,105.23,105.21,106.17,106.9,107.22,108.22,108.33,107.83,107.7,107.27,107.02,106.88,106.9,107.04,107.63,107.02,106.45,106.37,106.67,107.98,107.98,107.29,107.72,107.7,105.84,105.96,105.96,103.19,101.2,100.61,101.17,103.17,101.89,101.67,102.61,100.52,100.34,101.75,102.98,102.4,103.76,103.11,101.91,102.36,103.02,102.86,104.27,104.74,104.91,104.55,105.47,106.51,106.83,106.82,106.95,107.49,108.16,108.51,107.54,107.63,107.83,108.59,109.16,108.11,107.96,107.37,107.96,108.38,109.1,107.53,104.33,104.45,105.35,106.1,104.92,105.82,106.79,109.11,108.7,109.99,110.01,109.68,109.4,110.03,110.18,110.24,110.69,110.79,110.82,110.71,110.65,110.17,110.76,112.03,112.37,112.74,113.29,113.08,112.99,113.46,113.07,112.75,113.44,113.24,112.98,112.6,112.47,112.7,113.32,113.26,113.48,113.23,113.2,110.85,110.37,111.87,111.5,112.85,112.24,112.23,112.71,113.28,114.04,115.31,114.47,114.28,114.29,115.43,115.43,115.43,115.43,115.43,115.6,114.57,114.57,114.57,115.33,114.69,114.9,115.31,116.02,115.83,115.52,115.38,115.2,115.36,116.4,116.12,115.81,115.22,114.22,115.51,112.41,113.68,114.2,112.81,111.28,111.91,114.08,115.47,116.31,116.1,115.94,116.94,117.81,117.57,117.4,117.77,117.26,118.14,116.85,116.16,111.5,109.19,109.35,105.63,101.76,102.05,103.06,104.55,102.81,98.79,90.44,88.94,88.81,77.79,79.04,74.89,77.34,72.92,75.01,77.89,75.97,82.99,85.59,87.04,83.4,84.53,85.18,81.92,82.17,81.39,85.46,87.34,87.15,88.42,88.42,88.42,89.18,85.83,85.96,88.28,88.93,85.32,86.65,87.18,85.86,88.09,89.62,91.57,89.49,89.49,86.08,87.9,86.92,88.04,88.89,88.14,88.15,85.9,84.37,84.69,89,88.72,89.93,89.93,88.8,90.82,91.67,93.26,94.58,93.23,93.23,96.55,99.93,99.69,103.44,102.89,101.5,100.67,96.11,96.39,95.86,99.11,99.86,99.33,99.92,99.08,100.83,97.69,98.38,97.93,98.79,98.85,98.68,101.48,100.69,102.39,101.52,100.44,99.68,100.75,102.39,101.52,103.25,102.86,102.87,103.56,104.08,103.03,103.06,101.2,100.95,100.97,100.87,98.06,97.02,99.28,99.47,99.9,99.04,99.42,99.63,101.84,102.79,102.17,101.02,101.04,100.55,101.4,100.07,99.63,101.83,101.77,102.6,101.81,101.34,100.02,100.18,102.02,100.99,99.66,101.29,99.87,101.62,101.25,101.35,101.38,101.85,102.05,101.37,100.36,96.61,96.71,97.2,96.57,95.88,98.52,98.24,97.61,97.63,97.53,98.42,98.82,98.83,99.51,100.04,100.81,100.23,100.05,97.58,99.2,99.11,98.66,97.22,96.93,97.77,94.91,93.85,90.58,90.47,90.42,92.29,94.71,96.62,98.28,97.93,104.16,105.22,105.98,104.78,104.9,105.94,106.01,106.43,105.51,105.99,105.85,107.22,107.34,107.31,107.83,106.75,107.75,107.63,107.5,108.18,107.9,107.77,107.86,107.66,106.54,107.1,107.63,108.29,108.84,108.37,105.41,106.9,108.18,108.18,108.18,109.28,109.46,109.16,109.16,108.94,108.44,110.37,110.72,111.41,110.66,110.4,110.54,111.3,110.02,110.11,109.89,110.77,110.59,110.11,108.6,109.81,108.09,108.72,106.41,107.92,109.74,110.33,111.32,111.74,112.03,111.9,111.51,112.22,112.95,114.13,113.9,113.08,112.51,113.5,113.08,112.76,113.27,112.64,111.15,113.29,113.32,113.48,113.24,112.16,115.02,115.72,116.75,117.54,117.17,117.06,117.7,117.67,118.21,117.28,117.18,116.97,117.14,117.14,118.18,118.68,120,119.79,120.61,120.61,120.61,121.35,120.94,121.58,121.61,121.09,121.25,121.53,122.06,123.27,122.87,120.44,121.54,122.71,122.67,122.9,122.62,122.72,122.16,121.49,122.27,119.96,122.34,122.24,123.31,122.97,120.61,120.65,120.65,122.79,122.47,122.42,120.32,122.26,123.05,123.05,123.36,123.23,123.46,124.41,123.46,124.45,124.96,124.68,124.99,125.24,125.19,125.22,125.19,126.13,126.31,126.64,126.9,127.09,124.81,125.69,126.02,124.58,126,125.95,125.01,125.54,124.22,124.67,124.84,124.93,123.87,124.66,122,124.34,125.11,125.15,125.3,123.98,123.35,120.07,120.92,123.07,124.06,125.59,125.39,124.24,125.41,125.83,124.99,125.82,125.86,126.69,127.18,127.59,127.67,128,128.56,129.18,129.28,128.45,128.26,128.05,126.07,126.77,127.65,127.7,127.79,127.45,128.1,128.33,128.26,129.2,129.35,128.43,129.78,129.14,127.67,127.67,127.47,128.05,128.12,126.72,127.45,126.26,123.59,125.24,126.85,128.22,127.1,127.32,124.06,124.71,123.73,123.34,122.15,124.26,122.64,125.26,124.5,124.47,123.94,124.8,126.81,127.85,126.89,127.36,127.52,127.02,128.03,128.01,129.1,129.01,129.41,129.92,130.83,131.31,131.72,132.45,133.35,133.03,132.79,132.92,133.2,133.58,134.06,134.53,134.51,133.99,133.15,132.61,130.93,130.7,131.22,125,125.61,124.19,127.73,125.56,124.71,126.45,130.7,129.38,128.62,128.35,127.85,126.68,127.14,128.43,127.19,125.53,127.61,128.89,130.38,130.38,131.06,131.79,130.96,131.61,131.61,132.4,133.49,134.24,132.19,131.61,129.58,130.86,131.93,131.91,130.58,131.49,130.14,130.46,131.42,129.27,123.92,124.65,127.29,127.91,126.44,127.59,129.12,129.05,126.57,124.9,125.94,126.21,128.5,128.28,127,124.23,126.65,126.45,125.72,124.53,121.82,121.81,121.45,117.04,121.36,119.94,115.1,116.77,114.37,108.69,107.35,107.14,115.11,111.6,112.68,114.35,114.25,118.89,118.75,119.28,118.65,120,118.26,118.08,118.22,118.81,122.32,121.01,119.28,119.77,120.76,119.75,116.9,116.21,117.93,117.36,117.11,117,117.63,117.63,117.63,117.09,119.1,120.06,117.37,114.85,113.74,114.15,115.44,116.23,114.08,114.96,113.85,112.99,110.92,107.8,108.65,111.5,110.44,113.19,112.64,114.36,112.81,111.05,111.78,113.35,111.49,112.39,112.39,116.42,117.42,115.82,114.91,116,115.65,115.65,116.35,115.81,113.84,110.01,107.05,106.22,107.96,104.77,105.1,106.05,106.79,105.9,105.03,107.99,108.16,108.48,107.41,105.6,105.4,105.52,102.69,104.59,106.62,107.18,106.11,106.58,105.57,103.82,106.28,107.34,109.65,109.58,109.93,109.93,110.16,109.28,110.27,111.63,113.34,113.34,112.62,114.08,114.76,113.87,114.84,113.56,114.6,114.83,115.44,115.83,116.3,114.8,115.45,114.02,111.81,111.64,112.09,112.31,110.14,109.13,108.87,107.5,105.65,108.33,106.67,106.98,107.04,107.35,109.12,111.45,109.61,109.04,108.25,106.99,106.96,105.97,106.73,104.75,102.35,102.16,101.74,101.94,100.22,101.42,102.15,106.5,105.38,104.94,103.17,102.6,102.1,101.83,102.77,103.36,105.19,105.87,106.1,106.76,106.26,107.83,109.59,110.19,110.17,110.43,110.57,111.59,110.71,109.82,112.73,113.36,114.29,113.95,117.57,118.24,118.82,119.66,118.68,118.54,119.96,119.49,120.12,120.62,121.1,121.11,120.29,120.25,121.18,121.78,121.58,120.93,120.4,119.84,119.85,120.5,119.87,121.86,121.5,117.24,116.27,116.49,116.22,118.35,116.86,116.67,116.67,117.15,116.42,117.68,115.95,115.95,118.66,121.46,121.02,122.8,124.36,124.01,125.31,126.13,126.87,127.06,127.59,127.59,125.14,125.92,126.87,126.94,126.79,127.58,127.7,127.11,127.25,127.5,129.63,130.14,128.54,128.66,128.65,129.9,128.31,129.64,129.56,130.82,131.34,130.66,130.55,129.91,129.68,130.15,127.72,129.84,129.54,128.85,129.61,131.27,131.85,130.78,131.07,131,129.27,125.21,127.74,123.33,125.83,124.24,125.91,127.81,128.24,128.59,126.25,127.29,127.4,129.33,130.98,131.89,131.77,131.9,131.38,131.72,131.72,131.72,132.45,132.47,133.36,134.2,133.49,134.3,134.29,134.02,134.75,134.54,133.81,132.89,133.2,133.24,133.24,131.27,131.74,131.03,132.66,132.91,132.13,131.63,131.73,131.97,131.93,131.9,132.14,132.14,134.34,134.04,132.72,130.32,130.5,132.57,132.57,131.17,128.92,130.13,132.15,131.22,131.28,131.18,131.36,131.12,131.93,132.88,133.75,133.42,134.33,133.33,132.75,132.12,131.56,130.56,130.83,131.59,132.8,133.1,134.46,134.43,134.21,132.98,129.08,129.49,130.1,131.02,133.28,134.23,134.49,133.16,133.56,133.33,133.68,134.22,133.97,134.22,132.84,135.93,136.52,136.66,136.66,132.54,131.57,132.43,132.57,131.09,131.96,134,132.08,132.35,131.08,130.95,129.22,128.77,129.13,130.22,130.41,129.36,129.48,131.23,132.24,131.9,131.34,130.9,130.81,130.49,129.54,129.01,129.51,130.03,129.66,129.09,130.81,131.28,129.77,129.68,130.69,128.76,128.59,127.37,126.21,126.28,127.2,127.6,126.46,125.18,125.31,125.31,126.67,125.7,128.53,128.4,128.32,126.42,126.84,126.91,125.49,125.02,123.01,123.53,124.26,124.5,123.77,122.7,123.12,124.13,125.06,127.44,127.6,127.11,126.95,127.71,129.26,128.29,129.36,131.17,131.9,131.5,132.67,132.72,132.4,133.02,133.3,133.63,133.09,132.9,133.58,133.95,135.05,134.94,136.1,137.03,136.74,138.25,138.77,138.66,138.46,138.74,139.05,138.19,138.62,138.57,138.3,138.2,138.2,138.2,138.41,137.98,138.2,138.2,135.96,136.75,136.43,137.1,136.54,136.59,135.78,136.93,136.16,135.91,134.58,136.11,135.98,136.94,136.5,139.5,140.05,141.68,141.8,142.51,142.08,141.78,142.26,142.29,143.37,143.01,143.98,144.14,145.07,143.33,143.94,144.97,145.66,145.58,145.5,145.96,148.4,148.93,148.68,149.33,149.27,149.09,149.61,150.16,149.55,150.24,152.03,151.63,150.7,152.31,152.84,152.61,152.4,152.3,153.07,152.83,154.42,153.78,154.17,154.78,155.32,155.37,155.37,155.37,154.11,154.94,154.99,153.27,154.23,152.54,152.85,151.8,151.45,152.35,150.29,150.2,150.88,150.32,150.89,153.07,152.51,150.96,153.03,152.24,150.42,150.42,149.48,150.42,151.51,153.32,153.99,153.99,155.42,155.24,155.28,155.91,155.04,154.78,154.78,154.26,153.59,153.97,153.91,154.63,153.75,151.7,152.28,152.32,152.93,151.4,153.91,154.93,154.39,153.33,151.76,153.88,150.85,147.91,149.17,150.24,149.32,151.23,149.99,151.32,150.87,150.25,149.85,149.58,150.68,149.96,151.78,152.44,152.19,151.9,149.88,151.57,152.09,154.14,152.31,151.23,149.51,148.85,147.54,149.69,150.28,148.6,147.05,148.62,147.18,147.96,148.94,148.94,141.78,139.73,139.84,142.68,142.7,142.9,142.79,143.5,144.5,146.95,147.95,148.89,148.47,149.32,149.31,150.05,149.67,149.73,150.16,151.79,151.54,152,150.15,148.18,147.17,144.82,146.06,145.1,145.6,147.14,148.05,147.55,148.57,147.79,151.09,148.9,149.33,151.01,150.28,153.82,154.88,152.84,151.42,151.7,150.42,151.45,151.9,151.26,152.29,151.92,152.94,154.08,151.19,150.03,151.21,152.4,151.03,150.97,150.46,150.85,151.08,151.9,151.3,149.33,147.55,149.09,148.3,148.86,146.73,148.3,146.79,148.36,145.02,144.89,147.73,146.55,146.41,145.22,144.56,145.36,146.38,146.71,145.55,144.67,145.45,146.84,148.14,149.11,150.35,151.34,152.14,152.38,151.35,151.58,151.77,151.84,151.2,151.07,151.52,149.12,148.61,148.33,148.33,148.33,148.33,149.73,148.83,148.83,148.83,148.89,152.41,153.18,152.71,153.37,152.13,151.42,152.23,153.81,156.09,157.36,157.85,157.9,159.11,159.47,159.53,158.58,158.8,159.87,161.45,161.59,159.48,160.91,161.11,163.72,162.77,163.77,164.77,165.22,168.12,167.9,168.71,169.14,166.92,166.91,167.34,166.69,166.51,168.96,167.27,166.99,169.35,164.66,167.77,168.73,167.14,164.65,162.29,163.81,162.86,165.18,166.44,167.65,168.33,166.61,165.78,165.53,167.34,165.41,164.47,162.95,160.41,162.61,162.11,156.29,149.1,142.32,145.9,141.27,147.29,146.32,150.11,151.92,151.8,150.85,150.85,150.85,151.64,155.84,156.34,157.53,158.03,157.77,157.72,157.72,161.54,161.47,160.87,159.86,161.65,162.29,164.82,165.54,165.15,165.42,165.89,165.88,166.72,166.71,165.8,162.8,164.91,165.52,164.39,164.39,164.03,163.69,164.31,165.21,165.37,165.97,165.97,165.52,164.84,163.85,161.7,163.2,161.65,160.98,158.85,159.96,159.61,161.9,160.53,160.28,162.78,162.09,161.46,162.56,163.31,161.65,163.26,164.19,166.44,166.22,164.54,164.16,163.65,161.93,164.35,163.8,163.31,161.7,163.34,163.68,163.59,163.14,164.41,164.84,162.6,162.6,160.23,160.45,160.87,162.97,163.45,162.97,163.09,164.69,166.11,166.53,166.11,167.59,167.26,166.95,167.75,166.39,164.55,164.84,164.95,163.57,164.04,161.72,162.76,163.42,162.55,163.91,164.1,163.87,164.64,164.76,166.28,164.2,164.12,166.78,166.83,166.33,167.26,167.02,166.42,168.1,168.31,169.02,170.59,172.56,172.74,172.04,171.58,172.68,171.94,169.06,170.19,169.7,171.32,172.75,171.39,173.64,173.82,172.36,173.25,173.44,174.56,174.35,174.4,174.19,173.06,173.58,173,173.27,171.5,170.14,173.13,175,176.89,175.53,174.03,172.41,169.17,169.39,170.24,168.57,168.98,170.36,172.86,172.79,173.25,173.22,173.8,174.05,174.77,174.95,175,174.78,174.47,175.87,174.85,175.82,174.76,173.66,175.49,176.06,175.55,175.72,175.72,175.72,175.72,175.8,177.16,177.16,177.16,181.06,181.3,181.05,180.46,183.31,183.89,184.3,183.54,184.64,184.29,181.12,180.09,179.81,182.05,181.8,182.1,183.22,181.35,180.09,181.79,183.62,183.25,182.48,181.12,183.34,185.19,184.83,184.48,183.73,182.94,182.74,184.06,186.55,185.21,187.4,186.87,186.95,188.68,188.33,187.62,182.99,176.41,179.44,176.75,174.83,173.77,178.41,177.11,175.71,174.73,175.41,176.33,175.34,171.58,168.14,170.38,170.59,172.67,170.12,168.28,169.38,170.24,175.22,174,174,174,172.18,180.74,180.22,181.13,180.48,182.91,181.56,181.35,185.15,182.86,181.26,180.52,180.17,179.83,179.12,178.38,177.78,179.77,179.77,176.16,179.4,184.22,182.55,180.68,180.19,177.53,179.14,179.14,178.12,178.77,178.84,182.66,182.17,183.98,183.98,185.35,185.54,185.07,184.93,184.46,186.68,185.02,186.55,185.28,185.29,184.91,183.69,185.13,189.12,190.4,191.26,192.56,193.27,192.35,192.9,190.43,189.95,191.56,190.16,190.47,193.42,192.02,194.41,196,195.55,193.16,189.65,192.08,191.64,191.67,191.95,191.5,192.06,190.44,190.34,192.12,193.08,189.81,191.97,192.01,192.24,190.99,193.91,194.33,196.42,198.26,197.97,198.75,199.4,199.76,200.24,199.71,200.06,199.88,199.6,197.7,196.97,196.29,197.52,197.08,197.31,197.78,196.37,198.23,196.23,194.67,194.46,195.08,195.4,195.74,196.02,192.91,191.61,193.32,191.35,190.62,191.53,193.26,190.61,193.11,193.31,192.55,191.72,192.64,192.6,193.18,191.61,188.75,190.68,190.79,191.71,188.9,187.26,188.69,189.54,188.49,189.21,188.53,189.63,187.81,187.11,189.73,186.05,185.47,186.94,188.42,188.52,189.72,187.4,188.77,187.81,191.51,190.46,188.6,192.27,193.41,195.41,195.58,195.21,194.03,189.87,188.11,186.87,181.61,185.66,183.5,180.16,183.84,186.11,186.2,187.59,189.82,190.14,189.55,189.15,188.7,189.82,187.08,185.69,185.68,183.64,181.82,184.95,187.07,188.29,188.68,190.77,190.77,190.77,192.27,192.27],"HSCEI":[100,100.88,100.88,101.58,101.38,103.07,103.2,103.11,103.77,104.52,104.41,105.1,103.79,104.18,105.26,105.15,104.33,104.45,104.79,104.61,105.82,105.28,105.28,105.28,104.77,104.12,103.98,105.66,105.73,106.9,108.19,108.72,110.15,110.11,112.06,112.27,111.25,112.16,111.77,113.15,112.98,111.88,110.93,110.58,110.47,110.03,108.93,109.22,109.85,110.39,108.41,108.12,110.16,110.76,110.31,113.03,112.89,113.65,114.3,112.29,112.61,112.51,111.27,111.95,112.08,111.2,110.32,110.76,110.76,111.3,110.35,110.32,110.1,109.16,109.62,109.57,109.57,109.57,107.85,107.2,107.98,107.92,108.54,110.3,110.79,110.18,109.74,109.74,109.24,109.24,108.32,106.59,107.19,108.76,109.82,110.15,110.41,112.22,112.04,111.49,110.29,110.25,111.4,111.62,111.58,113.52,113.6,114.03,114.03,113.85,114.04,114.54,113.79,113.89,113.95,114.36,113.74,112.6,113.02,112.91,111.1,111.51,112.97,112.41,111.61,111.7,112,113.08,112.73,111.76,112.02,111.3,111.81,110.67,111.47,111.1,110.08,109.68,111.85,112.94,114.65,115.2,115.79,115.49,116.62,116.47,115.83,116.19,115.78,116.31,116.59,115.5,116.27,118.38,118.71,118.14,118.15,118.7,118.97,117.72,115.78,113.53,114.97,115.3,116.16,115.99,114.83,115.45,117.63,117.63,118.67,121.21,121.79,121.3,122.14,121.29,121.18,120.08,120.17,119.5,119.18,119.72,120.49,120.72,120.13,119.2,118.84,120.22,119.47,119.98,120.25,119.29,117.18,117.78,118.5,116.77,117.15,117.15,121.4,122.38,122.38,123.05,122.26,122.61,122.54,123.49,123.7,124.59,124.22,124.8,121.96,124.11,123.39,122.47,123.41,122.91,125.03,124.17,123.57,124.95,124.54,124.59,123.75,125.05,124.3,126.11,126.13,125.47,124.58,122.55,123.85,124.65,123.9,127.51,128.41,126.03,127.87,126.41,125.69,125.08,123.23,122.94,123.68,123.32,119.86,119.74,121.23,122.75,121.47,123.7,123.83,122.05,122.58,123.94,123.55,124.53,125.13,125.13,125.13,124.75,125.46,125.73,129.6,129.81,131.04,131.13,131.38,131.6,131.96,132.03,133.89,133.91,137.31,138.18,140.61,141.52,141.79,144.86,146.26,143.76,147.37,146.68,143.77,145.62,144.26,145.38,144.75,136.23,133.51,132.94,127.8,127.78,128.9,131.66,134.61,134.61,134.61,133.12,136.23,134.53,136.75,137.81,135.8,132.96,133.46,131.05,128.77,132.2,130.79,132.45,133.49,136.34,136.87,136.21,136.59,136.08,135.95,135.27,134.46,133.45,130.23,130.98,132.09,128.87,128.84,128.84,128.84,130.32,127.32,127.32,128.51,129.64,132.33,132.34,131.96,131.66,128.94,127.79,128.71,131.43,129.44,128.86,131.48,129.87,128.31,129.57,132.41,132.41,130.93,129.06,127.68,128.49,130.41,130.85,131.37,132.56,134.7,133.59,133.58,131.85,132.67,132.61,132.61,129.83,130.49,129.37,130.09,128.42,126.38,128.62,129.07,131.54,131.64,131.9,133.23,130.64,130.7,131.07,129.24,128.33,127.46,127.46,123.41,123.55,122.03,121.77,120.36,119.39,116.82,116.7,118.9,118.9,116.75,115.03,113.91,114.07,115.63,116.24,114.45,115.46,115.39,114.94,113.73,113.59,113,114.71,115.23,117.84,118.91,118.35,118.63,118.61,118.38,117.83,115.25,114.83,114.92,116.68,117.06,118.33,117.51,115.61,115.37,113.13,112.53,112.9,114.17,115.3,116.51,116.13,115.75,118.65,119.17,119.01,117.77,116.78,116.12,116.94,114.31,113.59,113.39,112.04,110.96,109.94,112.78,113.56,112.34,113.36,115.34,115.89,118.41,116.27,116.27,117.96,117.46,118.31,118.31,115.48,115.82,113.26,113.07,111.6,111.9,112.13,108.37,110.59,108.93,109.51,109.51,108.85,109.77,112.65,109.9,109.81,109.28,108.01,107.52,107.37,108.87,110.38,114.76,113.23,114.17,114.27,114.93,112.01,112.11,112.52,111.73,113.34,113.65,114.16,112.38,112.6,112.17,111.55,112.98,112.91,114.2,113.66,114.06,116.85,117.12,115.51,112.54,111.35,110.31,110.01,111.86,113.36,111.24,111.16,109.85,109.48,108.35,108.46,108.06,108.06,108.06,107.28,107.3,108.72,105.59,105.61,107.7,108.71,108.82,111.23,111.62,112.26,110.52,112.78,113.34,112.88,114.22,115.04,113.97,114.16,114.8,116.76,116.86,116.69,117.01,118.5,118.8,118.51,118.51,118.51,118.51,117.65,118.3,118.6,120.26,119.95,117.44,119.72,119.37,120.58,121.4,122.71,124.89,123.96,123.03,122.06,123.56,124.3,124.37,124.47,123.06,119.8,121.09,123.12,122.48,122.92,123.57,125.36,125.49,124.83,123.96,123.67,120.61,120.61,121.4,121.28,122.19,124.11,123.99,125.69,125.55,125.55,126.64,126.87,126.32,124.75,125.2,124.9,126.94,127.23,126.37,126.37,126.37,125.97,125.25,123.51,123.6,124.97,123.94,123.94,124.1,124.29,120.63,120.92,119.16,116.45,117.38,117.38,115.58,116.01,116.09,114.78,114.18,114.19,113.87,111.69,112.16,111.7,111.85,111.57,112.21,111.54,112,111.04,111.08,110.97,110.97,113.04,114.04,112.69,112.45,111.89,111.98,112.83,115.59,117.28,117.27,117.61,115.35,115.61,117.01,116.85,116.85,117.92,117.28,117.19,116.99,115.17,114.37,114.92,115.8,115.84,116.39,116.67,116.48,115.8,117.14,115.65,116.08,116.6,117.37,116.54,115.76,116.17,114.63,114.05,111.12,108.26,107.51,107.31,107.83,107.31,107.36,105.73,105.94,106.34,107,108.55,108.81,109.28,108.7,109.47,107.52,107.34,107.17,107.3,108.27,108.49,107.76,110.47,111.5,112,111.86,111.71,113.45,113.74,114.76,114.13,112.77,112.52,111.52,111.41,110.47,110.29,109.19,109.66,108.98,109.54,109.54,109.34,109.75,108.96,108.96,109.54,109.2,109.73,112.24,112.83,112.75,113.09,113.7,113.18,113.21,113.04,112.23,113.1,112.39,113.5,113.25,112.52,113.11,114.06,116.11,116.8,116.62,117.43,116.85,113.97,114.8,112.95,111.97,111.94,113.36,114.86,114.03,112.21,112.81,114.13,114.01,114.04,113.41,110.62,111.29,111.2,110.11,110.84,111.75,111.76,111.62,112.78,113.98,116.38,115.74,117.74,118.38,117.97,118.44,118.68,118.5,118.5,118.5,120.21,120.54,119.92,121.56,120.84,119.89,120.25,118.97,121.14,120.99,122.38,121.93,121.29,121.64,122.63,121.68,117.8,119.99,117.6,117.86,117.86,117.86,114.02,110.87,109.96,110.26,112.05,112.68,115.59,114.95,114.41,116.06,116.88,116.35,116.65,117.66,116.03,117.14,117.19,115.87,113.48,113.61,112.77,113.75,110.63,112.59,112.59,112.98,115.2,112.29,107.21,109.03,108.14,104.43,103.62,99.09,98.96,94.5,91.91,97.92,93.98,98.62,102.33,101.45,102.06,100.96,103.03,100.99,102.3,101.92,103.65,105.74,103.96,105.35,105.35,105.35,105.74,104.42,103.86,105.4,105.49,103.24,103.84,104.2,103.69,106.04,107.2,107.82,107.82,107.82,103.07,104.14,105.32,104.85,105.97,107.28,105.58,105.62,104.02,103.89,104.44,106.13,106.28,105.77,101.22,101.64,103.03,102.73,102.56,102.67,105.6,106.05,107.03,107.04,108.09,107.47,108.68,108.92,106.78,105.58,103.68,105.96,106.41,106.48,107.11,106.08,107.31,106.7,106.7,105.8,104.78,104.79,104.79,107.99,109.99,115.18,113.83,115.41,115.78,113.19,113.56,111.73,111.57,108.82,109.57,110.55,112.16,109.99,110.87,108.25,108.19,109.01,109.36,108.42,107.81,107.74,109.57,110.14,109.55,108.06,107.28,109.03,109.7,110.01,110.24,111.52,111.95,110.74,109.05,109.66,111,110.51,110.6,109.55,109.34,107.29,107.52,107.39,106.74,106.13,104.85,105.56,104.46,103.98,104.72,105.3,105.54,105.72,104.5,105.27,103.52,102.84,102.64,100.63,99.89,100.76,99.66,100.91,100.91,100.91,101.45,102.4,103.4,103.35,103.28,106.08,106.08,106.53,104.83,106.47,107.15,107.25,108.21,108.29,108.73,108.73,107.41,106.99,106.9,104.81,106.7,108.15,108.44,112.52,112.72,114.18,113.68,113.19,113.6,113.23,113.6,113.29,114.25,113.34,113.32,114.54,113.96,113.37,114.91,115.87,113.25,114.46,113.54,113.68,114.09,112.46,111.78,112.62,111.84,112.24,112.14,111.67,112.34,113.24,112.57,111.69,111.5,112.56,112,112,110.72,112.2,114.5,115.31,115.14,115.69,117.04,115.93,117.64,118.76,120.46,120.1,121.33,121.56,123.08,126,128.31,127.67,125.39,128.43,125.59,125.11,121.7,120.36,122.99,124.66,125.12,124.17,124.14,124.13,124.59,126.82,127.57,127.57,127.57,129.24,131.31,129.3,130,127.71,127.89,123.59,125.82,120.77,122.99,122,125.27,121.61,121.26,118.28,117.83,118.76,121.77,119.97,119.66,121.65,121.97,123.17,121.17,121.41,119.31,116.49,115.37,117.75,117.5,118.34,117.82,120.45,120.45,120.45,120.45,118.88,119.29,117.87,116.77,116.51,118.11,117.11,118.41,119.12,119.04,116.92,117.46,118.85,117.92,117.94,118.28,118.65,116.24,115.04,115.6,115.13,115.5,114.89,114.37,112.01,113.36,111.03,111.73,112.79,114.41,114.41,114.28,114.92,114.27,115.89,116.57,116.49,115.9,116.93,118.02,117.6,116.26,116.03,115.41,115.21,114.95,115.07,115.44,115.44,114.56,113.42,113.71,114.32,113.26,112.42,114.62,114.65,116.81,116.65,115.51,114.5,114.5,111.84,110.32,110.27,108.99,105.47,106.15,106.8,108.6,108.08,109.25,109.02,106.93,105.93,105.57,107.45,105.65,100.46,95.35,97.41,101.11,99.15,100.26,100.08,101.14,99.82,99.58,100.01,102,102.53,101.64,100.7,99.49,97.26,98.26,95.74,93.88,94.66,97.7,97.46,95.97,96.19,96.6,98.61,99.56,100.31,99.77,100.63,101.67,101.47,98.61,100.8,99.21,97.52,95.96,94.56,96,92.76,92.78,92.78,93.78,92.4,92.17,93.64,94.07,93.7,93.7,91.5,91.44,90.34,93.56,94.23,96.63,95.02,95.02,95.02,96.28,96.33,98.1,99.61,99.58,100.47,100.1,99.43,97.65,97.21,96.23,95.56,95.18,95.11,96.14,94.72,94.43,94.56,95.69,97.16,97.87,97.56,99.07,98.72,97.03,96.33,95.89,94.79,94.44,94.6,92.09,91.25,89.86,90.48,91.34,90.79,88.85,91.56,91.52,92.97,92.11,91.82,90.4,89.59,89.66,88.24,86.36,87.42,88,88.1,88.07,88.07,87.99,86.96,86.94,88.44,87.93,87.84,86.07,86.64,88.39,89.83,89.87,92.48,92.37,91.86,90.88,90.72,90.65,94.08,94.36,92.97,91.31,91.4,89.03,88.16,89.66,89.66,89.66,89.66,92.18,92.23,91.42,93.67,94.39,94.33,92.54,91.58,93.19,93.54,91.68,90.8,88.81,89.31,86.24,85.81,86.16,86.47,84.92,84.83,82.54,79.6,77.72,77.2,77.91,75.82,70.39,65.76,73.98,79.54,79.1,77.79,80.95,81.99,80.84,78.21,79.42,80.67,81.71,80.81,80.93,83.44,83.44,81.7,80.49,80.43,77.4,78.01,78.55,79.31,79.31,79.31,76.97,76.22,74.76,74.87,71.78,72.45,72.87,74.29,78.37,78.37,78.04,76.64,76.43,73.12,73.12,71.5,72.69,70.81,73.09,73.3,75.99,76.12,74.08,76.47,75.41,73.91,74.08,73.85,76.05,77.91,79.64,78.88,78.04,78.04,80.53,80.19,82.46,81.68,81.71,78.82,78.75,80.03,77.95,79.11,79.46,81.07,78.76,80.14,81.92,83.94,84.76,82.62,82.33,82.33,82.12,82.06,81.03,80.95,81.09,78.61,77.22,76.73,76.52,74.71,76.98,76.21,77.09,76.23,76.31,75.99,77.15,76.15,76.05,73.94,73.84,71.97,72.34,73.87,74.12,73.25,72.96,71.34,73.27,73.64,73.17,72.24,72.54,71.95,72.16,71.89,71.4,70.5,73.54,74.32,73.79,73.45,73.72,72.4,71.65,70.63,70.4,69.94,69.12,71.17,71.17,71.23,69.48,69.89,68.94,68.06,68.78,67.3,66.53,65.66,65.91,66.04,63.98,63.49,63.51,62.89,62.89,66.84,66.42,65.23,63.15,61.52,61.12,59.71,60.45,60.49,61.81,60.11,59.19,59.25,54.92,55.63,56.03,56.3,54,53.03,55.94,57.5,55.52,58.87,60.52,60.16,59.43,58.17,63,64.21,67.32,66.85,65.94,65.77,64.45,63.37,63.84,64.35,64.12,63.06,66.97,68.45,68.56,68.39,72.01,71.44,69.08,71.59,73.39,71.17,71.46,71.97,70.78,71.24,70.92,69.5,69.8,72.12,71.33,71.33,71.33,72.73,71.9,72,72,73.38,75.87,77.02,76.71,78.24,78,78.5,78.51,79.37,78.93,78.54,78.82,78.52,80.36,80.36,80.36,80.36,82.75,83.47,80.49,79.73,81.18,80.6,79.32,77.2,77.66,77.2,78.53,76.52,76.72,76.35,75.36,76.13,75.07,75.85,74.36,73.37,73.66,71.98,71.62,70.67,74.25,73.63,74.52,74.49,74.22,72.24,71.4,69.22,70.77,69.14,70.44,69.61,71.04,69.47,70.33,71.3,73.41,72.96,71.39,72.26,73.87,74.34,74.83,74.53,73.83,73.83,74.03,74.03,74.03,74.63,73.73,73.83,74.25,75.77,75.2,73.97,74.04,72.63,72.3,70.89,71.45,71.68,71.97,71.97,71.73,70.76,72.15,72.99,74.07,72.32,71.76,71.89,71.55,72.8,72.9,71.26,72.11,70.81,71.88,70.91,69.56,68.01,68.01,67.12,67.47,66.18,66.03,69.03,69.41,69.58,70.24,70.23,70.76,70.72,71.07,70.62,72.72,73.37,72.77,71.46,69.86,69.86,68.66,68.42,69.85,70.02,69.01,68.99,70.77,71.01,69.69,67.31,66.56,66.95,67.6,68.49,70.27,70.43,70.43,68.72,68.53,68.34,68.88,67.34,70.92,70.32,71.63,73.11,74.08,73.6,71.62,71.43,72.29,72.31,70.74,71.01,71.18,70.23,68.98,68.36,67.36,67.57,66.01,64.76,65.48,65.69,67.3,66.31,67.07,68.58,68.26,68,68,70.16,68.69,68.76,67.81,67.81,67.64,67.22,66.96,67.38,67.75,66.68,66.96,66.38,65.49,67.25,65.83,64.76,65.18,64.33,66.02,66.02,63.88,63.17,63.22,64.15,64.41,64.99,65.85,67.3,65.67,64.96,65.42,65.24,63.61,63.05,63.05,62.27,62.86,62.92,64.2,64,62.94,62.92,63.47,64.99,66.38,65.36,64.86,64.75,63.36,64.31,64.05,66.62,65.68,64.15,65.54,65.25,65.23,66.26,64.87,64.7,63.97,62.48,62.9,61.87,61.24,60.24,60.82,60.3,60.11,59.41,60.29,59.61,59.85,61.21,60.5,60.05,60.27,60.35,58.94,58.94,58.94,60.17,61.9,61.94,60.91,60.44,60.66,60.21,58.85,58.52,58.21,59,58.86,58.48,57.38,55.12,55.54,55.06,53.71,55.2,57.48,58.72,57.56,58.08,56.65,55.77,56.09,56.04,56.02,58.78,58.22,57.56,56.98,56.98,56.98,57.84,58.1,59.69,58.9,59.27,60.59,61.83,61.91,61.46,62.35,61.08,60.97,61.52,61.34,59.73,60.92,60.28,60.74,61.73,63.89,63.7,63.43,62.5,62.8,62.07,62.32,63.41,61.83,61.79,62.55,61.51,62.4,62.4,62.4,64.01,63.09,63.09,62.96,63.02,63.3,64.61,64.47,63.13,62.89,61.68,61.74,62.32,61.71,62.62,63.94,65.5,65.72,67.32,67.47,67.37,67.37,69.12,70.3,70.57,70.08,69.33,70.45,72.15,72.61,72.39,72.39,73.78,74.46,74.79,73.24,73.21,71.96,70.93,71.82,71.8,70.41,69.4,68.64,70.14,70.38,70.25,70.39,69.91,69.91,69.28,68.29,68.96,68.45,68.44,68.38,70.74,70.4,69.15,69.16,69.42,69.55,67.91,67.99,67.99,68.45,69.32,69.48,68.53,67.49,67.39,67.12,68.42,70.15,68.96,67.83,67.62,67.72,66.2,67.15,66.52,65.96,64.61,64.54,65.29,64.28,65.58,65.36,64.16,63.1,62.85,63.71,63.8,64.62,64.75,64.96,64.7,64.81,66.17,66.85,66.53,65.95,66.84,66.78,67.42,67.72,66.85,67.08,67.98,66.7,66.61,65.87,65.56,65.56,64.46,64.71,64.24,64.62,65.2,65.4,66.32,66.32,67.71,68.52,68.61,72.1,72.65,76.1,78.39,80.64,80.64,86.35,84.98,87.58,89.46,80.36,79.09,81.83,81.83,81.39,78.15,78.04,77.09,80.23,78.82,79.06,80.3,79.02,79.3,79.37,79.65,78.24,78,78.85,79.11,81.14,79.07,81.04,80.12,78.98,76.53,76.57,74.88,74.95,75.78,76.05,76.14,75.54,73.95,73.69,73.57,75.46,74.36,74.59,75.26,75.94,76.08,75.32,76.63,79.04,78.45,77.84,79.03,77.17,76.59,76.3,77.11,76.8,76.71,77.46,78.43,78.43,78.43,78.44,78.18,78.28,76.14,76.88,76.62,75.7,75.07,74.94,74.07,73.49,75.03,75.29,76.23,76.33,77.7,78.61,77.07,76.93,78.52,79.28,79.27,79.27,79.27,79.27,79.29,82.08,81.25,82.58,83.58,85.33,84.21,86.53,85.93,89.46,89.38,91.01,90.88,89.37,93.06,92.55,91.26,94.42,93.79,90.39,90.41,89.85,92.67,95.98,95.72,93.69,94.01,93.23,92.78,95.33,95.87,98.55,98.4,96.11,93.88,95.04,92.52,92.93,93.18,92.42,91.45,91.67,91.61,90.42,90.42,77.99,79.79,80.92,82.34,83.77,85.54,85.72,83.53,84.8,84.8,84.8,85.38,87.15,86.51,86.77,86.76,86.63,86.72,86.72,88.38,88.38,88.71,88.5,89.13,89.22,91.91,90.05,92.27,91.38,90.93,90.85,92.23,93,91.89,92.17,90.6,90.95,90.67,91.91,90.54,89.76,91.49,92.1,93.26,92.67,94.28,94.14,95.2,93.74,92.94,93.74,93.36,92.28,90.32,91.56,92.32,94.07,95.13,94.54,94.09,93.19,93.19,93.69,92.87,92.45,92.44,93.51,92.32,93.08,93.29,93.77,95.32,95.15,95.06,96.5,97.07,97.45,99.23,99.41,98.26,98.54,98.21,97.05,95.38,94.54,95.5,96.12,95.92,96.45,95.52,95.44,95.75,98.25,98.03,97.06,97,96.71,96.78,96.37,97.5,99.3,98.24,96.86,95.75,96.08,97.95,97.8,97.18,95.97,97.26,97.95,99.24,100.17,99.44,100.56,100.77,100.79,103.05,101.54,101.71,100.62,99.76,101.4,101.41,99.9,101.52,102.6,102.6,104.42,103.71,102.8,102.8,102.27,102.33,100.49,99.03,97.49,99.34,99.43,96.77,99.14,99.89,99.04,99.87,100.55,101.66,100.68,100.68,100.37,98.45,99.42,98.5,98.39,100.46,99.51,101.4,101.6,102.43,103.07,100.91,100.17,98.52,98.26,98.18,95.78,97.49,98.34,98.39,98.41,98.04,98.5,98.6,96.95,97.78,98.77,97.54,95.96,96.16,95.94,97.49,95.76,94.04,94.96,94.94,95.58,95.99,95.72,95.73,95.73,95.73,95.48,96.55,95.71,98.46,98.24,99.26,98.13,97.06,97.16,99,99.71,100.03,99.51,99.01,98.09,97.66,97.96,97.87,98.37,98.22,99.27,102.14,102.58,100.05,97.5,97.21,97.16,97.64,96.98,98.45,99.25,99.52,98.52,96.99,97.4,97.4,97.4,97.4,96.21,98.76,96.73,97.01,94.65,95.13,93.44,92.44,91.1,90.75,92.65,92.15,93.53,93.47,93.42,93.11,94.67,94.78,94.88,93.38,92.07,89.21,91.27,92.16,90.09,90.78,90.19,89.92,91.32,90.81,90.81,90.81,90.81,93.18,92.47,92.94,92.37,93.12,93.62,95.62,94.98,95.56,96.04,94.51,93.77,94.23,94.02,92.83,94.55,93.23,93.23,94.22,93.75,94.5,95.78,95.45,95.4,95.38,95.31,95.12,93.32,92.32,92.78,92.4,91.01,91.82,91.82,92.1,90.88,89.82,90.48,91.36,94.1,92.31,91.29,90.59,89.57,89.39,89.33,88.23,89.92,89.94,88.48,87.45,85.65,85.65,84.99,83.32,83.38,81.7,80.11,81.67,81.16,81.16,81.74,82.68,83.89,83.44,86.81,85.87,86.32,86.61,87.01,87.88,89.32,87.37,90,89.78,88.6,89.69,88.81,89.83,90.59,92.6,92.83,92.48,92.91,92.07,92.39,91.26,91.61,92.58,91.57,90.7,90.48,89.56,90.63,90.77,90.96,91.79,92.72,90.97,90.69,91.64,91.17,91.17,91.41,90.87,90.74,90.04,91.86,90.52,90.17,89.87,88.85,88.55,88.96,88.1,88.12,87.79,88.32,89.55,89.8,88.84,88.76,87.68,88.23,87.82,88.27,88.27,86.23,86.46,87.29,86.79,86.02,87.49,87.71,87.78,87.87,87.01,87.28,87.28,86.23,85.3,82.57,83.29,83.78,83.4,83.67,83.28,84.42,84.9,85.29,86.52,89.87,88.85,88.7,88.76,87.74,86.51,85.23,85.71,84.88,84.15,82.58,81.12,80.84,80.03,79.3,80.46,82.08,82.78,82.43,81.67,80.88,80.1,80.48,81.1,80.74,80.98,80.89,81.48,80.92,80.4,80.24,80.7,81.65,81.4,82.75,83.21,83.21,81.71,81.71],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,99.84,99.84,99.84,102.35,101.96,101.61,101.61,100.82,101.15,99.95,100.74,99.74,98.27,98.69,99.62,99.96,98.67,98.13,99.54,101.34,101.68,101.17,99.46,100.02,98.8,98.81,99.12,98.78,99.28,98.76,101.22,101.64,100.49,101.53,101.06,100.47,100.55,101.23,101.23,101.18,100.72,99.8,99.86,101.3,102.19,101.69,101.22,101.04,100.57,100.91,102.4,102.55,102.43,102.26,102.32,101.97,101.97,101.62,99.46,99.69,100.61,99.17,100.3,100.38,99.57,98.77,99.15,98.25,98.52,97.14,97.49,98.19,97.92,96.91,96.25,95.77,95.87,96.21,96.28,96.27,97.26,98.59,99.66,100.75,100.56,100.27,100.86,101.57,101.57,101.57,101.57,103.92,103.65,103.94,104.26,103.86,103.79,104.05,103.5,102.13,102.33,102.78,102.45,103.12,103.49,102.83,102.81,102.78,102.64,103.73,105.39,105.36,104.36,104.38,103.99,104.53,103.99,103.94,103.86,103.59,104.17,104.82,105.67,105.19,105.04,105.16,105.27,105.64,105.15,105.62,104.64,104.76,104.63,104.89,104.43,104.09,104.89,105.49,104.98,104.99,105.09,105.09,104.46,104.57,105.22,104.99,104.34,104.23,104.73,104.88,104.26,104.07,104.39,104.88,104.62,104.22,104.76,104.44,103.1,103.05,103.05,102.05,103.18,103.05,102.91,101.7,101.3,101.25,101.51,101.09,101.61,101.59,101.14,101.89,102.62,102.85,101.9,101.26,101.11,101.31,100.68,102.09,103.3,103.76,103.46,103.99,103.99,106.03,106.09,106.28,106.01,106.54,106.19,105.86,106.36,106.33,106.56,107.67,107.74,107.75,108.07,108.07,108.77,109.07,109.45,110.5,111.02,111.44,111.58,112.03,112.08,113.33,113.89,113.38,113.55,114.96,114.97,114.97,117.11,117.73,117.73,117.78,119.81,119.68,119.45,118.47,116.9,116.9,115.06,116.75,116.98,116.28,117.09,117.64,117.64,117.79,117.5,117.45,118.03,118.7,119.19,118.61,118.16,115.84,117.51,119.15,119.81,119.44,118.87,118.54,117.8,119.62,119.45,119.57,119.44,119.63,119.82,119.57,119.67,119.01,118.91,118.91,118.91,122.78,123.87,123.87,124.57,124.25,123.85,123.55,123.87,125.11,124.67,124.12,124.36,124.4,126.01,125.05,123.63,123.44,123.42,121.66,120.65,122.67,121.57,118.47,112.88,113.06,114.34,111.69,111.69,110.97,110.49,112.12,113.45,115.69,114.52,114.76,113.54,114.35,115.71,116.95,115.27,113.47,110.64,109.91,111.87,111.01,111.61,112.14,113.99,114.75,113.75,113.89,113.22,112.2,111.68,111.68,112.78,107.69,108.47,111.35,109.85,110.52,112.06,111.72,111.22,111.36,113.06,112.65,113.23,113.84,113.28,113.14,113.76,114.05,114.12,115.74,115.91,115.76,115.37,116.36,116.04,116.58,117.36,117.36,117.57,117.38,117.38,117.38,117.35,117.57,117.05,117.51,118.87,119.43,119.18,118.66,119.29,119.77,120.15,119.93,118.51,117.19,117.27,117.42,116.78,115.01,115.97,115.81,117.4,117.73,118.18,119.21,118.54,119.11,119.5,119.96,118.77,119.36,118.47,116.37,117.81,118.53,117.61,116.68,116.7,116.33,116.32,116.5,113.93,113.79,113.43,112.55,113.81,115.18,115.94,114.56,115.89,118.03,118.03,118.55,119.06,118.91,118.56,116.99,117.58,118.12,117.98,118.63,117.76,117.8,118.81,117.59,117.65,117.56,118.37,118.28,118.04,116.47,114.17,116.77,115.98,115.91,116.32,115.95,116.06,116.81,117.06,118.05,119.09,119.16,119.34,119.45,119.43,118.61,118.55,117.95,117.46,116.52,116.86,118.38,118.07,119.2,120.63,120.63,122.33,123.65,123.66,124.68,124.68,125.05,125.53,124.3,125.99,126.64,126.77,125.94,125.23,124.23,124.23,122.59,122.78,118,118.54,116.33,117.78,119.31,118.35,117.69,118.12,114.97,115.39,111.09,110.65,110.47,112.08,114.5,113.28,116.18,114.38,115.68,115.36,117.45,116.22,116.32,113.92,114.11,113.89,113.24,113.98,112.73,112.34,113.07,113.07,113.93,114.66,115.84,116.28,116.75,117.91,115.1,114.49,112.31,113.23,110.83,110.46,112.84,113.95,111.65,112.34,110.29,109.63,106.52,105.33,105.33,100.06,100.95,104.87,104.54,104.54,104.54,104.54,102.18,104.67,105.53,106.7,105.32,106.34,106.34,107.37,106.78,106.57,107.94,108.22,107.72,107.57,107.47,108.51,107.86,107.94,107.37,108.51,108.58,109.08,108.88,109.03,108.39,106.21,106.21,108.98,110.44,110.42,109.17,111.16,111.27,111.94,112.11,111.91,112.45,112.04,112.6,111.7,112.84,113.98,113.48,112.81,112.07,109.82,110.34,112.32,111.2,111.19,112.04,112.74,112.65,112.87,112.87,112.97,109.57,111.93,111.67,109.86,110.76,112.35,112.33,113.41,113.48,113.91,113.67,113.88,113.28,113.4,114.24,115.79,116.07,116.36,115.38,115.96,116.05,116.27,115.96,116.52,116.26,116.26,116.26,116.26,116.26,116.26,116.26,114.51,112.84,111.79,111.49,110.69,110.04,110.67,110.02,110.99,111.26,111.11,111.17,110.48,110.3,110.64,111.05,109.71,109.39,107.61,106.61,106.6,108.52,108.51,109.09,110.39,110.76,110.37,109.86,110.3,110.34,109.55,111.43,112.11,111.04,111.18,110.7,110.14,111.45,111.13,113.5,113.63,113.02,113.36,113.59,112.48,112.64,112.47,113.05,113.27,113.27,112.48,112.14,109.93,112.13,111.87,112.93,113.39,113.64,113.13,112.91,113.39,112.41,112.51,110.14,108.23,107.52,107.16,107.56,108.04,108.04,106.84,107.89,106.58,106.65,107.41,108,107.7,107.75,108.18,105.83,106.85,106.97,106.87,108.14,107.7,107.73,107.86,110.14,110.73,111.35,111.74,112.81,113.66,114.85,114.85,114.92,114.71,115.14,115.32,115.32,115.43,115.02,115.16,114.28,113.64,114.31,113.76,111.47,111.83,111.65,112.76,112.07,112.57,113.86,113.86,115.99,117.38,117.27,117.49,117.78,117.78,118.18,118.83,119.09,119.44,120,119.32,119.75,119.36,119.36,121.45,121.72,121.86,122.18,121.87,122.85,121.81,120.87,121.72,122.31,121.66,120.91,120.34,120.72,121.66,122.08,122.42,122.27,121.67,122.9,122.12,120.84,121.7,121.99,122.38,122.28,122.18,122.35,125.48,125.11,125.7,125.02,124.65,124.4,124.42,124.47,124.22,124.97,124.51,123.56,123.56,123.56,123.56,121.2,123.14,121.2,124,124.58,124.58,125.49,124.92,125.01,125.57,125.79,124.65,125.52,124.29,124.46,121.93,121.26,122.12,120.02,121.21,119.99,120.58,121.8,124.7,124.46,123.72,123.72,124.63,124.46,123.73,122.87,121.15,122.23,122.64,122.15,122.15,118.07,117.14,114.64,110.44,111.49,110.12,110.21,111.41,108.38,102.89,103.77,101.42,96.94,91.05,88.81,88.86,87.37,86.46,86.46,88.21,94.5,102.1,97.49,101.28,99.69,98.81,94.36,93.07,93.08,97.03,98.98,101.09,101.05,101.85,99.47,102.58,102.12,100.76,103.93,102.74,100.71,99.96,101.48,100.61,103.33,103.27,103.27,105.48,102.48,102.48,102.48,102.48,102.77,105.4,106.51,106.38,105.86,104.02,104.66,105.16,106.73,107.57,107.35,106.49,108.34,111.1,111.88,114.47,114.27,115.24,116.61,118.12,118.55,119.42,121.07,120.61,120.79,117.38,116.51,112.46,117.95,117.29,116.77,117.41,117.2,117.78,117.7,116.27,117.59,114.89,116.42,115.55,115.67,116.51,118.64,118.12,117.2,117.68,116.43,119.01,117.98,119.85,118.94,118.55,118.66,119.53,118.84,118.84,118.84,118.65,118.35,116.99,116.68,113.4,115.93,117.91,117.6,117.1,116.64,116.64,118.83,119.32,121.44,121.65,120.64,120.4,120.71,119.51,119.72,120.06,121.69,121.65,121.23,119.52,120.86,120.86,121.43,122.57,121.21,120.6,121.57,120.3,121.36,122.26,123.06,122.51,122.62,121.8,122.02,122.02,122.02,121.94,120.59,121.2,122.81,122.95,121.1,121.1,120.29,121.77,122.4,122.34,123.51,123.37,123.05,123.28,123.41,122.78,122.28,123.64,123.1,123.47,122.61,122.83,122.72,122.67,122.32,121.87,120.02,121.68,121.68,123.77,125.91,127.06,129.74,130.09,132.41,133.3,132.6,135.32,135.88,134.38,133.89,133.34,133.34,136.67,137.36,138.61,139.17,138.07,139.92,139.99,140.03,139.73,138.66,138.24,140.08,139.75,139.21,139.63,139.4,139.76,140.02,139.79,139.54,138.08,138.55,139.3,139.23,140.27,144,143.35,143.35,142.38,141.86,141.32,143.59,146.98,146.98,147.11,148.64,149.9,148.96,147.52,149.56,148.98,150.2,149.55,150.55,149.1,149.57,147.28,144.49,146.73,148.14,149.63,148.04,150.32,153.5,154.12,154.41,154.41,154.19,157.14,159.14,158.22,157.93,156.79,157.51,157.51,154.98,157.58,151.3,154.94,153.61,154.39,151.11,150.77,150.13,151.62,151.67,152.58,155.22,155.48,156.29,156.25,157.83,155.61,152.38,151.45,148.37,150.06,152.4,153.48,153.73,152.41,153.51,155.94,157.16,155.11,155.29,155.18,155.49,154.29,155.4,154.72,154.83,155.04,155.05,152,148.91,152.46,151.58,152.13,151.43,151.76,151.76,150.5,150.5,150.5,150.5,153.21,153.34,154.18,149.43,147.02,143.37,146.69,145.34,148.38,146.48,146.76,147.91,148.16,149.14,149.61,149.12,152.25,150.74,150.5,151.19,151.78,151.17,151.57,151.28,150.75,151.26,151.21,152.32,153.78,152.99,151.57,151.29,146.31,150.87,150.82,150.82,151.82,151.73,150.5,150.39,149.94,150.34,149.38,149.61,148.17,146.87,145.94,149.22,150,149.43,147.71,146.27,144.44,143.06,143.89,143.89,143.89,145.38,146.1,144.07,145.11,142.51,145.11,144.38,144.08,144.83,145.31,145.31,145.67,146.62,146.33,146.13,143.76,143.25,144.09,142.5,141.1,143.61,144.85,144.81,144.91,144.38,145.15,146.72,148.61,149.09,152.14,154.92,156.26,157.64,156.74,158.69,159.03,160.2,159.37,158.39,159.31,159.31,155.86,154.81,154.81,158,157.95,157.66,154.32,153.84,150.28,148.57,145.32,143.79,144.57,146.51,148.85,147.46,146.98,149.13,151.83,151.61,152.6,152.81,149.95,150.46,149.39,152.03,151.99,150.53,150.91,154.85,154.2,154.2,155.62,154.67,154.12,152.97,152.03,152.93,154.66,155.53,155.7,155.07,154.6,155.37,155.52,155.52,153.06,154.08,150.18,147.73,145.32,145.91,144.96,146.41,145.87,148.63,150.75,150.04,148.54,149.6,148.51,148.65,151.82,149.1,145.93,148.95,149.19,150.42,150.34,149.78,151.84,150.99,150.39,150.39,150.39,153.05,153.21,148.8,148.75,148.75,147.41,150.25,148.81,146.9,147.99,147.59,143.47,145.07,143.76,144.1,141.71,141.09,136.69,139.55,141.04,141.44,143.82,142.29,143.33,142.33,142.51,144.06,144.66,144.66,141.44,140.32,143.43,142.24,141.67,140.56,138.15,138.15,135.65,138.29,138.56,140.22,137.86,138.82,135.73,131.74,129.49,129.11,134.19,131.43,132.19,132.39,134.56,139.21,140.13,140.13,142.2,146.46,146.83,147.03,145.96,147.57,146.39,145.32,144.51,144.87,145.14,142.86,140.45,140.95,140.1,137.55,140.21,141.93,141.51,139.98,140.95,142.17,143.92,141.58,138.89,139.46,137.82,140.23,140.23,140.08,140.08,140.08,140.08,141.05,137.47,136.68,136.92,134.49,138.04,138.66,139.25,140.56,137.91,139.66,141.04,139.71,139.35,138.96,139.89,142.96,142.49,143.42,143.19,145.01,145.81,145.96,147.47,147.54,145.33,140.96,139.09,137.51,138.06,135.61,134.61,137.09,136.59,136.7,138.37,140.36,141.29,140.01,137.86,135.47,136.61,138.02,136.37,138.37,138.51,140.05,137.56,138.31,139.17,139.92,139.92,140.83,144.58,145.22,145.81,144.68,144.45,144.77,145.29,145.22,146.22,144.13,144.9,145.9,147.17,147.55,146.25,145.31,145.31,149.11,150.8,150.79,152.64,151.17,151.11,150.4,148.62,147.89,148.75,149.6,145.62,147.27,146.73,144.48,144.43,144.26,144.3,143.28,146.59,147.37,149.08,149.46,145.3,145.6,143.99,143.99,144.62,142.66,141.83,141.83,138.06,138.79,136.71,138.01,135.48,136.93,140.99,141.66,142.65,141.63,141.63,137.9,137.88,137.04,141.5,139.86,141.84,142.37,141.06,140.46,140.9,142.34,143.28,142.83,141.58,144.1,144.57,144.49,144.49,142.07,143.78,145.58,144.77,143.36,147.63,146.06,146.2,146.4,145.89,145.73,145.96,146.86,146.86,148.25,147.73,147.1,146.4,146.09,147.43,145.09,145.31,145.66,144.61,144.03,145.73,145.43,146.02,147.07,146.52,143.78,142.27,138.77,137.83,138.46,137.03,137.92,138.14,137.58,136.29,136.3,136.3,136.3,134.33,134.87,135.67,135.67,136.72,138.13,138.15,136.43,134.88,136.53,139.94,137.92,138.7,140.54,142.59,143.09,142.92,143.03,143.29,142.74,142.84,143.13,143.69,144.65,144.61,144.2,144.08,144.53,143.26,144.18,143.65,144.67,143.71,143.81,143.5,141.57,141.57,143.4,143.24,143.36,143.73,143.63,145.87,147.49,147.87,148.57,149.51,147,145.38,142.19,142.23,141.08,142.77,140.74,140.74,143.47,143.22,143.04,143.52,143.73,145.64,145.12,146.47,147.23,147.75,145.28,143.5,143.74,144.34,145.85,146.68,147.07,148.83,148.94,149.69,149.42,149.69,149.2,149.35,149.49,148.43,148.64,150.72,152.12,152.3,152.3,152.3,152.3,151.21,152.74,152.11,152.14,153.5,154.75,155.88,157.19,159.7,160.92,162.37,161.7,160.26,160.88,161.48,163.14,163.64,161.34,162.69,164.66,168.28,169.79,166.69,165.27,168.53,169.41,172.46,174.99,174.9,176.06,174.3,174.4,175.37,173.75,171.23,170.79,169.96,173.38,173.59,173.35,176.3,174.57,174.14,171.18,169.17,168.14,168.21,166.85,169.33,169.19,169.19,169.72,171.82,169.71,168.73,170.81,170.71,170.64,171.8,171.11,173.27,174.86,170.84,167.98,168.15,168.47,169.11,168.21,169.62,169.62,167.46,168.39,165.93,165.19,164.28,164.88,166.4,167.2,168.64,165.18,168.03,168.33,168.89,170.38,170.86,172.05,172.56,173.63,172.32,170.31,169.59,171.2,170.83,173.25,175.15,175.15,173.63,172.49,170.13,169.25,170.69,168.79,169.09,166.48,166.4,165.89,163.16,159.45,162.31,161.89,161.89,165.82,166.81,169.73,168.79,165.36,167.35,167.36,164.17,163.28,161.92,162.25,163.33,159.84,161.88,160.34,161.18,165.06,166.88,166.88,170.84,168.56,168.01,170.52,170.11,170.2,170.78,175.08,174.58,175.42,174.39,174.22,174.73,174.73,175.63,174.71,174.5,174.05,174.91,174.62,173.58,171.2,174.7,171.63,168.75,171.28,171.55,171.98,170.73,172.21,171.11,173.51,175.9,173.1,173.25,173.69,173.97,175.93,175.19,174.79,174.79,174.79,173.87,174.34,174.34,176.35,179.9,183.07,185.83,187.52,186.05,185.31,185.25,187.85,190.89,190.74,189.22,189.27,186.74,188.18,188.38,189.53,188.1,188.86,189.89,188.88,188.66,192.55,192.72,192.72,198.3,196.93,199.31,201.03,200.94,200.38,199.85,204.22,204.22,204.93,204.96,204.79,204.58,208.46,209.5,209.44,209.4,206.83,207.31,202.77,202.65,202.12,202.7,202.18,207.57,208.95,208.95,213.19,213.57,211.09,211.01,212.91,209.81,210.86,207.9,208.09,206.07,207.75,203.67,205.52,207.75,206.75,206.02,206.44,204.92,200.94,198.28,198.9,193.62,195.55,196.14,200.89,196.54,198.14,198.14,200.6,199.92,199.72,199.72,199.72,202.85,199.54,198.87,199.68,199.42,200.34,200.5,203.29,202.6,204.07,203.43,201.71,204.25,201.86,203.18,202.95,201.39,198.77,201.03,203.31,202.86,201.04,202.16,202.06,203.91,204.41,203.06,202.25,202.74,199.02,201,201.47,201.79,201.6,202.69,204.61,207.19,205.49,206.75,207,209.32,211.96,213.7,213.7,213.01,217.18,218.5,220.55,215.15,215.15,215.59,214.66,209.59,209.26,206.84,206.81,204.52,197.8,196.75,200.93,201.23,204.24,199.14,187.57,164.32,181.12,183.28,181.93,182.94,182.94,189.25,190.35,191.83,198.81,195.29,198.81,198.23,199.59,200.39,199.06,199.99,200.43,200.38,201.87,202.14,202.07,193.51,191.47,190.08,189.16,188.87,186.05,192.39,191.08,191.08,189.1,190.02,194.07,197.04,197.04,198.17,197.81,203.32,208.04,198.06,201.89,197.48,201.37,201.8,205.45,203.38,205.16,205.7,206.87,206.87,208.46,204.65,203.24,203.61,203.47,200.64,199.03,199.23,198.03,201.65,203.2,205.16,204.13,198.76,198.76,200.96,206.22,205.7,206.32,206.49,205.67,202.25,201.28,201.84,199.64,200.65,200.32,198.62,199.97,202.56,200.79,199.19,200.31,199.57,201.16,205.01,205.15,205.77,204.18,204.55,205.63,205.65,208.14,206.16,206.1,205.61,204.13,202.73,202.15,204.55,203.9,204.39,206.67,210.4,208.38,208.38,208.38,208.38,205.31,209.37,208.83,206.87,204.7,204.7,200.96,200.81,201.47,200.84,203.2,203.85,207.08,208.72,208.58,206.66,203.8,205.87,206.39,206.7,201.2,202.65,202.83,204.05,202.59,202.67,202.67,203.52,206.12,204.49,204.62,205.12,204.57,202.03,202.54,202.54,199.73,199.23,199.82,194.07,197.36,194.99,195.45,196.94,192.67,193.41,192.18,192.32,192.16,193.54,195.33,197.68,197.19,197.19,196.8,196.44,197.34,198.63,197.44,193.89,186.04,186.08,186.61,181.43,176.44,162.63,172.43,165.65,180.77,175.43,177.5,178.99,177.17,179.56,181.41,179.05,178.74,182.13,183.02,186.5,187.2,187.2,188.27,190.4,192.38,192.38,192.38,192.11,192.89,195.89,196.63,199.44,199.15,197.21,197.2,195.86,196.03,194.82,193.19,194.1,196.04,197.04,197.03,200.75,198.3,195.72,195.59,197.16,196.16,197.13,198.95,199.59,200.68,199.39,197.62,200.11,201.29,203.11,201.03,200.59,200.33,202.61,203.4,206.76,209.72,211.48,208.86,207.69,207.81,207.94,206.78,207.3,208,207.08,206.68,206.11,207.25,207.17,208.41,207.99,207.99,207.75,215.05,218.47,216.54,214.14,212.45,212.35,214.52,213.11,210.45,211.8,213.08,214.46,218.44,218.44,223.13,226.03,222.77,226.58,228.33,227.45,224.02,222.56,222.68,223.6,221.44,222.09,223.71,223.13,220.36,221,219.06,222.41,224.7,227.96,227,228.98,231.77,233.84,233.84,234.54,233.95,236.63,235.29,237.63,237.63,238.34,238.99,236.9,235.28,234.69,232.7,234.72,239.07,250.43,250.46,249.33,253.75,251.18,251.18,244.7,249.01,252.17,248.53,256.91,257.59,257.55,254.07,257.5,263.84,262.31,267.99,268.09,273.76,273.76,268.98,262.27,265.78,262.61,265.93,265.57,266.72,267.86,263.13,262.85,254.39,253.52,260.24,253.99,253.99,254.16,258.86,262.04,262.49,257.52,257.52,260.46,266.53,263.73,264.2,264.58,264.31,261.94,265.53,262.04,257.94,258.62,255.95,258.59,263.26,263.32,262.96,263.29,265.08,263.92,262.94,262.94,262.94,270.74,274.32,271.41,267,271.3,271.3,279.7,283.84,282.63,281.72,279.88,276.79,275.66,280.43,281.26,276.23,278.57,278.71,278.79,278.52,275.03,285.82,283.59,281.11,283.38,294.4,301.12,301.12,301.07,297.42,296.71,295.46,298.48,300.17,296.82,296.82,299.4,305.99,306.88,307.39,303.25,293.96,283.34,288.73,290.52,275.42,283.35,287.41,284.42,281.11,280.76,280.49,288.53,278.78,278.78,269.08,272.93,280.75,279.99,278.78,271.01,266.72,280.7,274.03,277.48,278.99,279.08,294.11,291.96,297.33,295.13,302.31,303.65,310.88,305.43,307.26,310,311.23,308.9,311.91,316.2,312.96,312.96,309.66,310.85,310.85,310.85,310.85,328.2,327.57,326.02,327.72,330.49,327.26,320.76,317.66,316.27,312.37,322.19,330.84,340.34,339.49,339.51,337.91,346.46,349.62,348.57,357.28,352.42,347.81,334.42,341.69,335.22,335.42,344.84,362.06,362.52,365.12,371.13,372.16,377.92,364.52,361.32,377.99,362.29,362.85,365.95,368.11,359.01,364.29,364.26,356.52,349.01,353.84,358.09,351.23,353.84,359.11,349.1,335.03,335.03,345.95,345.34,346.94,337.48,339.15,325.75,320.89,323.15,336.18,333.01,334.07,346.3,343.08,342.68,349.8,349.8,352.7,356.79,358.91,361.56,352.36,341.22,345.87,344.82,342.27,343.99,346.1,345.42,346.85,346.36,345.86,335.99,335.41,339.62,346.82,340.92,340.26,340.93,334.35,331.64,331.59,333.89,335,339.61,339.61,339.61,339.61,342.2,346.64,344.1,342.03,348.67,360.18,356.8,365.35,369.2,365.81,360.62,360.57,360.57,354.02,353.85,336.51,341.21,339.08,334.68,337.53,328.58,327.46,324.83,330.47,334.05,337.73,330.58,329.49,329.49,324.83,319.03,300,307,315.8,319.92,317.68,319.36,311.63,307.44,308.3,310.49,294.78,294.78,306.32,297.79,300.33,306.66,313.76,315.25,316.7,321.8,313.11,311.43,313.46,310.03,312.42,300.67,306.52,303.98,303.12,312.17,315.91,320.91,318.69,314.42,316.61,314.68,313.12,313.12],"S&P500":[null,100,100,100.85,101.43,101.35,101.7,101.34,101.34,101.63,101.41,101.6,101.6,101.3,101.48,101.11,101.45,101.18,101.84,102.66,102.58,102.5,101.88,101.79,101.82,101.88,102.62,102.4,102.42,102.49,103.08,103.45,103.99,104.41,104.93,104.84,105.02,105.02,105.65,105.54,105.58,105.74,105.85,105.57,107.02,106.39,106.44,106.1,105.79,105.55,105.63,105.97,106.01,105.66,106.54,106.37,106.23,106.01,104.7,104.9,104.79,104.7,104.59,105.35,105.46,105.77,105.53,105.36,105.42,105.1,105.3,105.21,105.29,105.13,104.74,104.03,104.03,104.92,104.62,104.44,105.23,104.91,106.04,106.69,106.64,106.7,106.49,106.68,106.8,106.67,106.73,107.17,107.17,107.06,107.18,106.95,106.79,107.3,107.23,105.28,105.67,106.38,106.93,107.13,107.39,107.87,107.91,107.91,107.78,107.73,108.54,108.94,108.81,108.51,108.68,108.71,108.62,108.51,109,108.89,108.65,108.68,109.59,108.85,108.79,108.74,108.91,108.94,108.06,109.02,108.08,108.24,108.49,108.49,108.65,107.63,108.32,108.42,108.34,109.13,109.34,109.85,109.84,109.91,110.5,110.48,110.44,110.32,110.64,110.68,110.57,110.42,110.34,110.61,110.66,110.42,110.63,110.81,110.55,110.51,108.91,109.04,110.14,110.08,110.24,108.54,108.34,108.47,109.54,109.17,108.94,109.12,109.17,109.27,109.77,110.4,110.62,110.62,109.78,110.13,110.11,109.94,111.13,111.51,111.59,111.47,111.68,111.84,111.96,112.03,111.69,111.76,111.52,111.52,111.98,112.11,112.53,112.97,113.21,113.35,113.99,113.87,113.66,113.93,114.13,113.94,114.04,114.24,114.32,114.4,114.44,115.02,114.57,114.75,114.22,114.36,115.29,114.92,115.03,115.21,115.23,115.59,115.74,115.71,115.88,115.45,115.34,115.45,115.19,114.55,115.49,115.19,115.33,116.09,116,116,116.24,116.2,117.34,117.3,118.26,118.02,117.89,117.45,117.44,117.78,118.43,118.81,119,118.94,118.46,119.52,120.16,119.77,119.67,119.91,119.85,119.85,119.73,119.82,120.04,119.42,120.41,121.18,121.67,122.53,122.73,122.89,122.75,123.62,124.45,124.45,124.01,125.18,124.98,125.53,126.54,126.81,126.74,126.82,128.32,127.46,126.07,126.13,126.05,123.37,118.32,120.38,119.78,115.28,117.01,118.63,118.94,120.54,121.99,122.04,122.04,121.32,120.66,120.78,122.71,124.15,122.58,121.22,119.6,120.21,121.53,121.85,121.8,122.34,124.47,124.31,123.52,122.81,122.71,122.92,121.18,121.36,121.13,118.08,115.61,118.75,116.7,116.36,117.96,117.96,115.32,116.78,118.13,118.94,116.33,116.72,118.67,118.02,118.99,118.65,119.61,120.88,120.98,120.29,119.26,119.27,117.68,117.89,119.12,119.25,118.28,118.58,117.73,117.46,118.96,119.38,119.34,120.5,121.63,121.84,121.94,121.11,121.6,121.5,121.18,122.07,121.69,122.09,121.84,121.55,121.55,120.15,121.67,120.83,122.15,122.69,122.78,123.83,123.74,124.13,124.26,124.48,123.98,124.28,124.16,123.89,123.39,123.61,122.82,123.05,121.36,121.63,120.58,121.33,121.42,121.79,121.19,121.19,122.23,123.27,124.36,124.79,123.9,124.99,125.12,125,125.49,125.76,125.27,125.15,125.38,125.98,127.12,126.74,125.91,125.18,125.79,125.66,126.28,126.87,127.32,127.68,127.64,127.46,126.55,126.04,126.85,125.89,126.88,127.3,127.61,127.88,127.83,127.61,128.4,129.39,129.42,130.16,129.58,129.6,129.6,129.39,129.02,128.55,128.27,128.51,128.99,129.04,129.72,129.75,129.03,129.72,129.89,130.91,130.86,130.4,130.23,129.8,130.16,130.16,130.63,130.58,130.67,129.6,128.89,128.84,128.65,124.43,121.87,123.6,122.87,125.51,125.48,123.67,123.63,123.09,122.42,118.64,120.85,118.75,117.97,119.82,121.12,122.4,121.63,122.31,123.08,125.69,125.37,124.22,121.77,121.59,120.67,121.95,122.22,120.18,118,118.36,118.36,117.59,119.41,119.8,122.55,122.29,123.29,124.64,120.6,120.6,120.42,117.61,117.82,117.77,118.41,118.39,116.13,113.72,113.73,111.98,110.21,107.94,105.01,105.01,110.22,111.17,111.03,111.97,112.11,109.34,113.09,113.88,114.99,115.46,115.98,115.97,115.36,116.59,116.85,117.74,119.29,119.29,117.6,117.86,118.02,119.02,118.09,117.92,119.75,120.78,120.89,121.71,122.28,122.01,120.87,120.95,121.04,122.6,122.97,122.64,123.98,123.98,124.16,124.38,123.94,124.74,124.89,124.79,124.72,124.37,125.23,124.74,124.6,123.79,122.78,122.52,124.32,124.69,125.55,125.44,126.07,126.54,126.52,126.15,127.52,125.1,124.99,125.89,125.31,125.75,126.6,128.07,128.07,128.34,128.61,129.21,129.34,128.56,129.01,129.01,129.86,129.78,129.85,129.55,129.76,129.76,129.89,131.04,130.75,130.7,131.31,131.45,131.58,130.59,130.31,131.57,130.98,128.82,128.61,128.22,128.7,125.6,126.6,127.34,128.47,127.72,126.86,127.94,127.58,126.06,126.23,126.23,125.17,124.31,124.57,122.92,122.58,125.21,126.23,127.01,128.34,128.94,128.89,128.63,129.16,128.95,129.07,130.32,130.71,131.95,131.79,131.56,130.31,130.15,130.65,131.4,132.41,132.79,133.81,133.81,133.57,132.92,133.09,133.69,133.99,134.61,134.64,134.18,133.3,133.78,132.95,133.33,134.24,134.87,134.16,135.15,134.94,134.59,133.12,131.92,130.96,127.06,128.72,128.82,131.23,130.36,128.76,130.71,126.88,127.19,129.03,130.59,129.55,130.62,130.56,127.17,128.57,128.15,128.99,130.63,130.71,130.71,129.81,131.22,132.93,133.05,133.04,133.08,134.04,134.43,134.33,133.91,134.25,134.3,134.3,133.64,133.63,132.51,133.32,133,132.29,132.96,131.33,128.98,130.01,131.86,131.26,129.22,130.4,131.24,132.67,132.49,133.81,133.54,133.91,133.38,134.3,133.82,134.2,134.46,135.01,135.76,135.65,136.09,135.68,136.99,137.49,137.33,137.43,137.8,138.16,137.88,138.1,138.2,138.31,139.38,139.45,139.37,138.84,138.62,138.92,139.97,140.28,140.86,140.86,140.3,139.08,138.16,139.04,139.24,140.52,140.07,139.92,140.32,141.53,141.54,142.55,142.6,142.54,143.17,143.88,144,143.98,143.98,144.71,144.72,143.88,144.31,145.52,144.49,145,144.59,145.3,146.27,145.85,146.87,146.65,146.92,148.15,148.72,148.72,148.33,148.37,148.54,147.2,144.88,146.34,146.21,146.67,144.07,145.12,147.29,148.95,149.44,148.64,149.73,149.98,150.95,150.7,150.98,150.98,150.54,151.25,150.67,149.08,144.09,139.73,139.2,133.05,131.95,138.03,134.15,139.81,135.07,132.76,122.68,128.74,122.45,110.8,121.09,106.58,112.97,107.11,107.62,102.95,99.94,109.31,110.57,117.48,113.52,117.32,115.44,110.35,112.87,111.16,118.98,118.79,122.83,124.61,124.61,123.35,127.12,124.32,125.05,128.4,126.1,122.23,125.03,124.97,126.71,128.57,127.9,131.3,130.09,126.44,126.97,128.12,127.23,128.69,130.86,130.88,128.2,125.96,127.41,127.91,131.94,130.56,132.73,131.7,132.01,132.01,133.63,135.61,135.33,135.98,136.49,137.61,139.49,139.02,142.66,144.38,143.25,142.49,134.09,135.84,136.97,139.57,139.07,139.15,138.36,139.26,139.86,136.25,137.74,134.4,136.38,138.48,139.17,139.81,139.81,142.03,140.49,141.59,140.79,142.26,140.93,142.82,144.12,143.63,144.04,145.25,145.49,146.33,144.52,143.63,144.69,143.76,145.54,145,146.11,147.16,147.69,148.64,149.59,149.69,150.1,148.9,150.99,150.68,150.65,151.06,151.41,150.74,151.22,151.74,153.26,153.81,155.38,155.64,156.69,156.35,157.52,159.94,154.32,153.07,153.07,148.82,151.82,149.15,149.23,151.13,151.92,151.22,149.94,148.27,146.55,148.09,144.58,145.01,147.33,149.7,148.98,150.21,151.01,149.56,152.25,150.12,152.73,153.96,155.31,157.86,156.86,155.83,155.59,155.61,153.07,153.79,153.45,154.25,154.79,151.91,151.45,146.1,147.85,146.06,147.86,150.49,153.81,156.8,156.75,158.59,158.37,159.58,157.98,160.13,162,161.22,159.36,159.99,158.9,159.8,162.38,162.12,162.12,162.51,161.76,163.59,163.88,163.78,165.23,164.91,165.37,164.05,163.84,163.63,162.92,165.02,165.32,166.27,165.69,165.04,164.7,164.82,165.4,165.4,166.84,166.47,166.7,167.77,165.29,166.46,167.42,169.9,170.83,169.71,169.78,170.17,169.53,168.31,168.31,169.68,172.05,172.1,171.58,172.2,171.95,167.53,169.17,165.9,168.56,170.91,171.08,172.94,173.61,174.89,174.7,174.64,174.93,175.75,175.75,175.65,175.6,174.82,174.5,173.15,173.37,175.33,171.04,170.23,174.28,172.87,170.61,168.32,171.6,170.69,173.1,174.14,175.96,176.13,177.28,177,177.51,174.89,174.78,176.01,174.67,173.71,174.62,177.53,177.37,176.81,177.45,179.55,179.55,182.14,181.97,182.24,183,184.42,184.38,184.99,184.23,186.28,186.95,185.96,184.69,186.41,184.69,186.71,187.05,187,186.85,188.11,186.76,187.27,186.02,186.15,187.67,189.05,187.08,185.46,181.48,183.69,186.43,185.96,184.37,183.83,185.77,185.63,187.47,187.07,187.42,187.64,187.78,187.78,187.69,187.96,187.28,188.93,188.78,188.82,188.47,189.35,189.72,190.06,189.68,188.66,188.57,186.1,188.71,189.67,189.47,190.57,191.2,191.65,191.7,191.95,192.96,194.4,194.4,194.01,194.66,192.99,195.17,195.84,195.16,195.38,194.75,193.28,190.21,193.09,194.69,195.08,197.06,197.53,196.6,196.56,197.39,196.32,195.96,197.57,196.65,197.83,198.16,197.98,198.17,198.43,199.25,199.57,200.09,198.68,196.54,196.79,198.39,200.08,200.38,200.83,199.66,201.42,202.28,202.01,202.07,202.65,202.58,202.58,201.89,201.63,200.7,199.15,199.6,198.45,200.14,199.83,198,194.64,194.49,196.34,198.72,199.01,198.46,194.42,194.72,192.4,194.61,192.09,194.11,194.9,196.52,196.14,194.8,194.33,194.91,198.24,199.72,200.39,201.87,202.61,203.22,203,203.97,204.34,203.31,205.3,205.7,206.08,206.83,208.17,209.04,209.82,210.01,209.27,207.55,207.67,209.17,209.16,209.97,209.43,210.13,209.84,209.17,209.52,210,210,205.22,207.93,203.99,201.58,204.44,202.71,205.09,209.34,209.99,208.48,210.47,208.55,206.99,210.37,208.53,206.39,204.04,207.66,209.78,211.08,211.08,214,213.79,214.09,213.45,212.89,214.24,214.11,209.96,209.75,208.91,208.6,210.51,211.11,208.1,208.27,208.27,204.44,202.46,200.23,196.44,196.98,194.59,194.29,193.25,197.95,201.69,203.08,204.99,199.99,201.02,200.28,201.96,204.89,201.18,197.36,196.61,199.71,199.88,195.65,194.25,194.25,192.28,188.74,191.56,195.85,195.37,192.34,195.93,194.9,193.35,187.65,186.29,191.08,190.26,187.79,186.4,190.39,194.65,197.05,199.35,199.26,201.52,199.04,201.9,202.92,204.37,206.88,205.57,202.36,203.05,204.69,202.12,200.16,201.01,200.47,197.09,196.42,198.61,196.2,196.2,196.16,199.31,199.19,196.25,190.8,191.89,186.49,186.88,191.51,184.56,185.6,186.5,192.07,185.22,184.17,178.27,178.71,175.77,175.54,179.73,179.02,182.63,175.26,174.23,174.26,177.49,176.05,177.71,181.25,185.73,185.73,184.57,183.19,186.56,183.51,184.09,185.84,183.84,179.46,174.24,167.48,166.85,169.28,163.78,164.14,164.14,168.16,167.94,169.54,174.72,174.2,170.69,170.57,169.08,170.86,170.86,171.13,171.75,174.32,174.17,172.16,170.57,169.81,169.3,172.55,171.11,175.84,176.87,178.62,176.95,177.18,175.14,179.72,181.9,184.48,183.96,182.74,185.6,185.45,185.15,184.92,184.14,188.06,187.92,191.18,191.94,192.3,190.91,191.34,188.87,184.83,184.41,184.95,187.56,181.24,180.03,178.05,176.65,177.18,175.28,175.28,174.56,177.77,178.94,181.67,183.6,175.66,176.25,174.26,173.01,174.19,172.23,169.28,167.86,164.96,163.26,162.91,166.12,162.61,160.16,164.3,169.33,168.98,167.25,162.57,161.35,160.3,159.77,163.92,160.04,164.28,166.16,165.05,163.74,167.62,169.61,172.37,171.1,170.06,174.25,172.95,172.24,167.93,166.15,168.42,170.04,170.99,167.43,176.72,178.35,176.76,178.3,176.82,176.28,177.12,176.43,178.82,179.88,179.88,179.83,177.05,176.77,182.24,182.08,181.87,178.61,176.04,175.71,177.03,175.73,178.24,179.54,178.46,174.01,172.07,170.52,170.7,173.24,170.73,171.73,171.73,171.04,168.98,171.93,171.5,171.5,170.81,172.1,170.09,173.98,173.84,175.06,177.31,177.91,178.62,178.62,178.26,175.49,174.15,177.44,179.55,179.42,179.39,181.36,181.82,179.46,182.09,183.99,186.69,184.76,183.63,185.99,183.93,182.31,182.71,184.8,184.75,185.26,182.7,182.2,182.2,178.55,178.26,179.22,177.33,177.87,177.33,176.49,177.83,180.7,180.83,178.06,178.31,175.02,172.48,172.22,175.06,173.84,176.89,174.94,176.5,178.79,175.85,176.37,177.37,177.66,177.38,179.91,180.94,183.55,184.23,183.16,182.7,183.36,183.36,183.54,183.53,182.77,185.2,184.81,185.42,185.58,185.57,184.46,184.63,184.79,181.86,181.17,184.71,186.23,186.16,184.01,182.72,181.4,184.75,184.83,183.99,184.81,184.5,184.21,184.75,183.57,185.76,187.51,187.24,187.27,185.17,183.81,185.42,187.84,187.84,187.84,186.7,188.54,191.28,190.89,191.34,190.61,191.79,192.01,193.8,195.15,195.31,197.69,196.96,196.96,196.03,195,195.72,194.22,193.35,195.57,195.5,196.37,198.78,199.01,199.01,198.62,197.05,196.48,196.96,198.28,199.75,201.45,201.24,202.02,203.45,203.93,202.56,202.62,203.44,204.01,203.98,202.67,204.67,204.97,204.43,201.6,201.08,200.02,201.82,200.97,199.56,199.61,199.39,200.54,198.22,196.72,195.21,195.18,196.52,195.98,198.14,195.47,196.79,198.02,200.89,201.66,201.34,201.7,201.7,200.86,199.46,198.82,199.1,200.44,199.3,199.54,201.23,198.78,198.92,198.49,196.63,193.4,192.96,193.74,190.88,190.93,192.05,191.53,191.55,188.91,190.45,190.2,192.44,193.66,194.67,195.5,194.28,193.31,195.35,195.33,192.72,191.08,188.68,188.36,189.73,187.01,184.79,183.91,186.12,187.32,189.29,192.86,194.67,195.01,195.57,195.76,194.18,197.21,197.05,200.81,201.13,201.37,201.62,203.11,202.7,203.53,203.53,203.65,203.25,203.45,203.26,204.03,205.22,204.11,204,203.2,204.82,205.66,206.47,207.42,210.25,210.8,210.79,211.74,212.98,209.86,212.02,212.37,212.37,213.27,213.57,213.65,213.05,211.84,210.15,209.43,209.81,212.77,212.45,213.66,213.52,213.68,213.68,212.88,211.68,213.55,216.18,216.65,217.28,217.46,218.6,218.46,220.11,219.98,216.44,219.14,221.48,220.78,221.29,223.11,223.24,224.52,224.31,221.24,223.36,224.66,223.58,223.58,222.24,222.52,227.22,227.3,226.44,226.82,226.45,227.63,229.45,229.18,226.84,228.01,230.36,228.86,228.6,231.16,230.71,230.05,228.56,230,231.3,233.36,234.12,233.79,233.08,232.42,234.43,234.69,234.69,234.22,232.52,232.78,229.91,232.46,232.37,232.71,230.51,232.22,228.84,226.09,225.63,224.32,223.83,221.87,223.8,226.48,226.53,225.49,227.8,228.52,224.93,224.15,226.2,229.04,231.4,231.71,231.71,232.89,233.28,233.22,234.35,237.09,236.6,236.88,237.09,237.69,237.04,235.29,236.94,236.94,237,235.25,233.85,235.73,235.99,236.34,239.14,239.1,238.83,239.45,240.1,242.14,242.7,242.61,244.47,245.08,245.08,244.47,244.08,243.34,244.29,244.68,244.9,243.9,244.55,246.07,247.32,247.32,248.67,248.92,249.1,251.65,249.44,250.82,251.53,253.13,249.61,247.66,245.89,248.54,248.15,242.41,241.16,243.84,244.04,242.83,246.66,243.28,238.81,231.65,234.05,232.24,237.59,238.7,238.71,242.74,243.66,247.59,248.09,250.5,250,251.06,248.82,251.68,250.88,251.28,249.78,249.77,252.29,252.29,246.96,246.56,245.82,241.57,244.37,245.46,248.08,249.94,251.29,251.61,251.68,250.95,255.21,254.71,255.43,256.07,255.59,256.62,256.3,257.39,254.99,255.02,254.59,256.88,254.42,256.88,258.71,258.17,259.74,261.74,259.75,260.96,260.92,261.95,261.47,261.35,258.95,259.5,259.43,260.11,260.53,259.67,254.84,255.88,255.16,258.29,264.83,266.8,267.8,268.06,267.28,267.34,265.73,262.22,263.25,264.29,264.29,265.71,266.63,267.43,268.96,267.94,267.94,269.44,270.1,270.23,271.86,271.35,272.03,270.36,269.56,271.76,270.29,270.28,271.31,270.26,262.29,262.06,264.91,266.84,269.79,269.79,269.68,266.69,263.84,262.71,262.13,265.43,266.9,263.93,264.35,264.35,260.27,260.68,260.98,265.76,265.2,267.85,267.85,270.2,271.85,273.3,272.52,268.55,271.02,269.75,271.18,269.81,267.75,269.69,270.74,271.73,269.16,270.96,271.06,270.32,273.14,273.12,273.12,273.78,274.44,273.25,268.58,267.25,266,266.03,261.81,265.96,261.28,258.09,260.97,256.32,257.73,250.78,248.88,250.1,246.63,251.87,253.49,250.79,253.49,252.94,253.15,257.62,258.02,255.14,254.3,249.28,250.66,251.61,253.3,241.04,226.64,226.11,222.56,243.74,235.3,239.56,241.46,241.05,235.65,235.96,235.96,230.4,236.18,240.12,244.98,246.79,246.95,248.38,248.75,250.32,254,252.38,250.44,251.53,252.99,252.81,261.04,262.93,263.2,264.29,266.14,266.37,265.34,261.06,260.94,259.19,259.19,264.49,263.02,264.07,264.05,265.14,266.67,266.69,265.29,268.01,268.26,269.73,268.99,270.02,266.97,269.48,267.23,267.14,267.14,266.56,269.12,272.11,272.11,274.3,275.73,277.15,276.84,278.16,280.47,280.47,278.27,278.07,279.76,280.52,279.6,279.99,278.88,279.78,281.28,281.25,281.65,281.83,284.03,284.23,285.36,285.41,284.56,284.21,283.16,278.63,282.73,281.36,283.41,283.18,285.39,284.68,287.91,288.84,288.93,288.09,288.06,286.37,285.68,284.53,288.85,287.62,288.81,289.5,290.41,288.56,288.56,286.56,288.02,290.42,289.5,290.11,290.89,291.76,294.24,294.1,295.48,295.1,294.81,296.22,297.67,298.98,297.34,296.49,295.01,296.75,297.53,298.75,299.76,299.95,299.97,301.06,299.92,301.66,300.83,292.68,297.24,296.78,297.97,296.1,297.66,300.83,300.84,299.24,300.98,303.36,307.09,307.79,307.78,304.73,305.53,306.05,302.46,303.56,300.17,300.55,305.18,305.81,306,300.94,300.79,298.03,295.57,296.68,292.06,294.93,299.49,302.21,304.29,304.29,305.92,304.29,305.04,305.95,306.28,306.87,305.81,305.54,307.6,308.24,304.95,304.47,303.74,300.22,302.6,305.27,307.24,308.63,309.63,309.63,309.53,308.45,308.03,305.76,306.34,308.29,310.2,309.13,309.16,311.16,311.65,311.04,309.38,310.18,309.98,309.98,303.59,307.11,308.79,308.89,310.44,311.71,311.68,311.28,309.94,311.61,308.99,307.42,303.66,309.64,311.09,310.06,310.05,305.19,305.35,305.35,305.66,307.36,306.49,308.62,305.42,307.75,310.26,308.59,307.25,307.38,304.47,306.83,305.1,301.05,303.55,302.9,302.65,298.04,296.23,299.24,299.98,295.9,295.09,290.62,293.95,292.85,294.44,289.31,284.47,283.35,291.6,293.69,294.02,294.02,295.33,295.55,302.96,304.83,304.48,307.58,311.21,313.69,314.51,318.29,317.54,315.52,318.82,317.51,320.04,320.43,318.86,318.74,322,322.94,321.63,324.24,328.97,327.72,330.48,331.1,330.57,332.51,335.05,330.91,330.67,328.46,332,332.57,333.81,333.81,335.85,335.91,337.84,338.57,339.46,339.9,337.39,338.76,329.8,330.79,329.93,324.59,330.28,331.93,337.42,335.5,331.43,335.02,335.02,333.78,328.99,328.66,328.63,328.48,332.34,334.97,334.25,334.25,334.25,336.67,335.17,334.22,336.95,338.36,335.68,336.94,338.23,336.5,333.11,332.46,335.41,334.95,330.9,331.06,331.12,331.82,326.78,332.21,334.54,339.49,345.56,344.98,344.37,346.5,346.3,345.19,346.1,348.35,347.76,345.94,343.56,344.29,341.3,342.78,341.82,342.91,342.84,345.31,344.45,343.31,340.87,342.44,346.06,344.76,344.76,342.75,341.09,339.09,342.01,340.36,338.83,337.31,341.15,341.72,346.82,346.82,344.2,344.11,345.87,343.2,342.63,341.77,342.43,344.94,347.23,349.24,348.48,346.85,348.91,348.72,348.64,344.78,345.9,342.12,343.52,344.49,346.48,342.3,340.52,342.89,344.94,345.89,344.84,338.57,336.85,338.07,343.42,328.46,329.5,337.23,335.93,340.33,339.12,337.75,331.27,327.87,327.12,320.52,308.66,323.26,321.65,320.83,320.83,325.95,328.06,330.72,330.59,330.8,325.93,322.6,324.15,324.19,314.74,315.62,311.97,307.9,311.51,321.44,326.12,328.26,326.87,329.57,331.91,331.91,331.38,330.23],"SK하이닉스":[100,100,102.46,105.7,104.03,105.03,107.38,110.85,111.3,115.44,113.2,112.53,110.29,110.29,109.28,110.96,109.96,113.65,115.44,115.66,119.24,119.24,119.24,120.13,120.81,118.12,120.13,120.13,119.24,122.15,117.9,111.86,113.42,108.39,107.16,110.96,112.75,111.63,113.87,113.2,112.3,106.26,102.91,104.47,104.47,106.71,105.37,110.4,109.17,107.38,107.38,110.07,114.09,112.53,109.17,109.96,104.59,106.49,106.38,108.84,108.39,110.74,113.42,113.65,114.77,113.87,112.98,115.88,114.09,112.53,110.51,111.41,109.62,109.28,109.62,111.3,111.41,110.07,112.3,111.52,114.99,116.33,117.23,117.23,120.13,119.91,120.81,120.81,123.94,123.94,125.06,125.06,127.29,127.29,124.38,126.17,123.71,124.38,123.71,122.37,124.61,121.25,125.28,123.27,124.83,124.83,127.74,129.53,128.41,127.52,126.17,127.74,125.5,125.5,126.4,126.85,130.43,128.64,131.54,132.66,135.57,135.35,140.49,143.18,144.97,145.41,145.41,151.01,154.81,150.34,153.24,150.78,148.32,147.2,152.13,152.35,148.99,150.56,154.36,154.14,157.94,159.06,159.28,158.39,158.84,159.51,159.28,163.31,157.49,149.44,153.02,144.52,147.65,146.53,152.13,146.53,143.18,143.4,148.32,143.62,144.07,137.36,145.64,145.64,147.87,148.55,149.89,150.34,152.57,152.13,152.35,153.02,151.9,151.23,153.24,153.47,153.69,152.35,156.38,160.4,159.73,162.42,165.1,167.11,169.35,171.81,172.71,178.3,177.18,180.54,185.91,185.91,193.06,193.06,184.34,186.13,185.46,185.46,185.46,185.46,185.46,185.46,185.46,198.43,199.33,197.99,192.62,188.37,186.8,180.98,176.73,181.66,189.49,183,182.77,176.06,175.39,178.52,183.89,190.83,186.58,188.81,186.8,184.34,186.13,184.34,183.45,184.12,186.58,183.45,184.56,185.68,183.67,190.16,194.18,189.49,190.38,185.91,184.79,184.34,171.81,173.15,176.96,174.27,173.38,170.02,176.06,176.06,174.05,171.81,170.02,169.35,172.71,179.42,179.42,172.26,171.59,171.59,165.55,168.01,171.14,171.14,171.36,173.83,172.48,177.4,174.94,172.04,163.09,162.42,166.44,162.64,166.44,165.77,168.23,163.98,159.06,159.51,161.97,169.57,168.9,168.46,163.53,164.43,166.44,161.52,157.05,157.05,159.06,165.32,164.21,166.67,173.83,173.6,173.6,173.6,171.14,168.9,172.04,169.8,172.93,173.38,176.06,171.81,171.81,173.15,175.17,184.34,185.01,186.8,186.35,189.93,201.34,202.91,200.45,200.89,201.12,200.45,197.76,198.21,185.91,187.92,182.1,179.64,179.64,181.88,181.88,183,179.87,185.46,179.64,180.31,179.87,181.66,187.92,188.37,187.92,185.23,189.26,196.64,188.81,188.81,183.67,184.34,193.51,194.85,189.04,189.04,185.91,185.46,185.68,185.68,186.8,186.58,191.95,192.62,191.05,189.26,194.63,193.96,196.64,199.33,199.33,213.2,211.63,212.98,211.41,212.08,212.53,208.95,204.47,200.89,203.58,203.58,203.36,197.76,199.55,197.76,197.76,193.06,194.63,187.92,188.14,196.42,197.99,200.22,189.71,188.59,190.6,186.8,191.72,187.25,192.62,190.16,192.84,190.83,195.97,195.3,194.18,191.5,198.66,199.78,198.21,199.78,202.01,196.64,182.77,187.02,180.09,185.91,192.62,192.17,193.06,191.5,186.13,186.35,177.63,180.54,178.52,174.5,168.01,168.68,169.8,169.8,167.11,166.67,167.11,175.39,178.52,181.43,183,186.8,184.34,185.23,185.01,185.68,180.31,181.66,178.97,176.29,169.8,171.14,171.36,168.01,166.67,173.83,172.71,174.5,176.29,176.96,171.59,171.59,171.59,171.59,167.79,163.53,164.88,160.4,160.4,156.6,157.27,159.28,159.28,157.27,154.36,161.97,157.27,155.93,157.49,153.69,158.39,156.6,154.59,149.22,144.74,149.89,149.44,152.57,152.57,152.8,162.42,157.72,156.82,158.39,163.09,163.09,166.67,160.85,157.49,160.63,156.82,156.15,151.01,152.35,155.03,155.03,158.61,158.39,160.85,159.96,155.7,157.72,154.36,152.57,147.65,149.44,146.53,145.19,148.1,146.53,138.26,139.15,136.69,134.9,131.1,134.23,135.12,135.12,134.45,137.81,135.35,135.35,135.57,129.08,130.43,131.32,132.44,142.28,146.09,145.64,138.93,143.18,144.97,145.19,144.52,149.89,148.99,149.44,157.72,166.89,160.63,164.21,169.8,165.32,169.8,169.8,169.8,169.8,171.59,164.43,165.77,169.8,170.47,173.15,165.1,167.11,164.88,169.35,171.59,171.59,168.68,168.23,164.88,156.6,156.6,156.82,155.93,152.35,152.35,149.22,148.99,151.45,149.44,150.56,152.35,151.68,152.13,157.72,169.8,170.25,163.09,162.64,164.21,161.74,166,171.36,170.92,178.75,175.39,176.73,174.27,174.05,175.84,175.39,174.72,178.3,179.87,179.42,177.18,183,180.09,181.21,175.62,179.42,175.84,178.97,176.73,176.73,180.54,179.87,179.87,178.75,179.64,170.02,166.44,164.43,166.89,166.67,160.85,160.18,158.61,157.27,154.14,152.13,151.23,149.66,147.43,147.87,147.43,146.09,148.99,145.64,145.64,145.64,146.31,149.44,150.34,146.98,142.06,141.16,142.51,141.83,150.34,150.56,147.43,149.66,149.22,154.14,157.05,155.48,156.6,159.73,154.59,157.05,153.02,150.78,156.15,163.09,168.9,167.11,170.47,170.25,166.89,167.11,171.81,175.39,176.29,173.6,177.18,178.52,172.26,176.51,172.04,173.83,170.25,168.68,161.07,163.98,161.74,163.98,166.67,166.67,172.04,172.04,170.92,168.01,170.92,169.57,165.1,166.44,160.63,163.31,163.98,163.98,173.15,173.6,172.26,178.97,185.68,183.22,188.59,185.91,184.79,184.79,184.79,177.85,177.63,179.42,185.01,183.89,185.23,186.58,183.22,186.35,182.1,183.89,183.45,177.85,177.85,179.64,179.64,180.98,180.98,176.73,178.97,180.09,181.66,184.34,181.21,173.15,173.38,176.96,173.83,178.97,185.46,185.46,185.68,182.33,183.45,185.91,189.49,190.38,186.8,187.02,184.12,181.88,186.13,186.58,186.58,190.6,191.28,190.83,185.01,180.98,182.77,182.77,184.12,185.01,185.23,180.98,180.09,176.06,173.83,176.29,180.31,180.54,180.54,180.31,186.58,196.64,198.21,207.61,208.05,209.4,212.53,211.63,209.84,209.84,212.08,214.77,210.51,210.51,211.86,211.41,210.96,210.29,217.9,221.48,221.25,224.83,224.83,219.69,221.92,221.48,223.49,222.15,225.95,220.81,220.81,220.81,215.44,219.02,210.29,209.17,211.86,217.23,218.57,224.83,222.15,221.03,223.27,223.71,228.19,233.78,234.9,228.19,231.54,232.66,230.43,222.6,219.24,211.63,207.61,196.64,206.04,207.61,210.96,212.3,207.16,207.16,199.33,191.28,185.23,184.56,180.31,179.87,163.53,154.36,167.34,155.26,176.06,189.04,180.54,186.35,187.25,186.35,175.39,178.97,178.08,185.91,191.95,189.04,190.16,188.14,182.1,184.12,184.12,181.88,188.14,183.45,181.88,187.7,184.79,182.1,184.79,186.58,187.25,187.25,187.25,181.21,181.21,184.34,184.34,190.16,189.04,191.72,187.02,180.31,183.22,181.43,185.01,188.14,186.58,181.88,182.1,183.22,182.1,187.7,182.33,187.02,186.35,198.43,196.2,202.24,203.58,200.89,203.13,197.99,190.6,183.45,191.05,194.18,192.84,191.05,189.93,188.14,192.39,188.59,189.26,187.02,190.38,190.83,188.81,191.05,192.39,189.71,187.25,185.68,185.23,185.68,185.46,185.68,185.01,185.46,183.89,188.14,186.13,184.34,187.25,185.23,185.91,186.13,190.83,185.23,183,182.55,180.54,181.43,180.31,182.1,181.88,181.21,180.54,179.42,179.42,174.72,167.79,160.63,166.67,168.9,172.26,176.29,176.96,174.05,168.01,168.23,168.9,176.06,176.06,175.39,177.63,172.93,171.36,175.39,178.97,183.22,182.33,183.89,187.25,189.04,181.88,187.02,188.59,185.46,184.56,187.92,187.92,187.92,187.92,186.13,185.68,186.58,185.46,185.46,191.28,197.32,193.51,194.85,190.83,193.96,190.6,187.47,186.35,187.7,186.13,184.79,185.46,182.77,178.75,178.08,182.1,186.13,192.62,193.06,192.39,193.51,194.63,197.09,200.67,219.24,219.46,219.24,219.69,216.55,223.71,220.58,217.45,222.37,221.03,218.12,224.83,243.85,249.44,257.27,263.98,257.27,269.57,260.63,258.39,261.74,262.86,262.86,267.34,265.1,259.51,251.68,259.51,263.98,263.98,258.39,259.51,265.1,265.1,281.88,291.95,293.06,300.89,308.72,297.54,288.59,297.54,291.95,285.23,290.83,291.95,291.95,294.18,287.47,302.01,288.59,287.47,275.17,274.05,279.64,290.83,290.83,279.64,285.23,279.64,280.76,281.88,281.88,281.88,295.3,296.42,290.83,281.88,297.54,305.37,309.84,304.25,332.21,316.55,316.55,323.27,328.86,317.67,313.2,303.13,305.37,297.54,306.49,313.2,305.37,314.32,313.2,317.67,308.72,308.72,302.01,298.66,297.54,302.01,295.3,300.89,296.42,314.32,315.44,319.91,319.91,321.03,322.15,313.2,307.61,312.08,306.49,307.61,307.61,308.72,309.84,296.42,297.54,296.42,294.18,302.01,290.83,290.83,286.35,294.18,295.3,295.3,288.59,289.71,290.83,275.17,267.34,262.86,265.1,262.86,270.69,270.69,274.05,274.05,267.34,275.17,275.17,280.76,279.64,284.12,287.47,281.88,288.59,287.47,287.47,285.23,274.05,275.17,286.35,284.12,287.47,289.71,283,278.52,272.93,272.93,277.4,281.88,287.47,281.88,279.64,285.23,278.52,274.05,275.17,279.64,276.29,271.81,267.34,268.46,275.17,276.29,276.29,271.81,266.22,265.1,261.74,267.34,265.1,261.74,259.51,255.03,255.03,251.68,259.51,268.46,270.69,268.46,263.98,259.51,251.68,236.02,224.83,227.07,227.07,227.07,232.66,229.31,229.31,230.43,234.9,231.54,232.66,231.54,231.54,238.26,241.61,238.26,239.37,237.14,233.78,237.14,230.43,234.9,238.26,240.49,240.49,232.66,239.37,239.37,239.37,239.37,236.02,232.66,233.78,231.54,223.71,230.43,223.71,223.71,219.02,215.88,214.09,210.29,210.29,204.7,205.82,209.84,220.13,217.23,218.57,219.02,215.44,220.36,223.71,228.19,227.07,238.26,230.43,238.26,240.49,236.02,237.14,239.37,240.49,243.85,242.73,240.49,238.26,248.32,250.56,247.2,246.09,249.44,267.34,266.22,267.34,262.86,258.39,259.51,255.03,260.63,268.46,263.98,265.1,271.81,268.46,276.29,269.57,271.81,270.69,276.29,277.4,272.93,269.57,278.52,284.12,285.23,286.35,281.88,285.23,284.12,293.06,293.06,293.06,287.47,280.76,279.64,284.12,278.52,286.35,287.47,289.71,287.47,284.12,283,284.12,279.64,266.22,266.22,263.98,263.98,253.91,269.57,269.57,269.57,269.57,277.4,278.52,275.17,275.17,275.17,289.71,295.3,296.42,284.12,291.95,297.54,294.18,294.18,294.18,294.18,274.05,275.17,275.17,275.17,279.64,288.59,288.59,267.34,263.98,263.98,263.98,263.98,259.51,259.51,259.51,259.51,277.4,277.4,276.29,276.29,269.57,263.98,263.98,268.46,270.69,263.98,259.51,261.74,260.63,252.8,253.91,250.56,249.44,248.32,252.8,246.09,241.61,243.85,251.68,251.68,252.8,247.2,241.61,248.32,242.73,244.97,251.68,247.2,246.09,244.97,244.97,240.49,240.49,246.09,247.2,243.85,251.68,247.2,251.68,253.91,248.32,251.68,252.8,242.73,241.61,230.43,237.14,239.37,241.61,241.61,239.37,239.37,239.37,232.66,237.14,236.02,231.54,221.48,221.7,219.02,217.9,215.66,211.41,212.98,206.26,201.79,204.92,212.53,213.2,210.29,203.58,195.75,199.33,206.94,206.04,210.07,212.08,209.62,208.72,210.29,210.29,220.81,225.95,223.71,228.19,229.31,223.71,223.71,224.83,223.71,222.37,219.02,217.23,215.88,218.12,218.12,220.36,215.44,212.75,205.37,208.72,208.72,208.72,216.33,217.23,214.09,215.66,212.98,209.4,208.5,210.51,212.75,206.94,208.5,212.98,206.71,205.15,203.8,205.37,202.24,202.24,202.24,202.24,212.08,208.05,205.82,204.03,201.34,196.87,196.87,192.39,186.8,184.56,183.45,181.66,180.76,185.91,185.91,192.84,200.89,201.12,204.03,204.03,201.79,210.29,212.3,213.65,212.98,214.32,207.83,201.79,202.46,205.37,209.17,210.07,201.34,186.58,185.01,187.7,189.04,185.01,189.04,193.51,196.2,199.55,199.33,209.17,203.36,204.92,204.7,196.2,197.76,193.06,190.6,190.6,194.41,190.38,185.91,187.25,190.16,189.49,183.22,181.21,181.21,176.51,176.29,182.33,181.43,184.12,183,179.42,175.39,176.73,175.17,174.5,177.18,174.05,172.26,172.26,170.02,167.79,167.79,169.35,169.13,181.21,182.1,185.91,192.39,193.51,195.3,194.18,191.72,191.95,192.39,190.38,191.28,195.97,195.97,195.97,204.47,204.47,204.7,202.91,197.99,204.47,204.47,206.26,199.33,203.13,212.3,212.3,209.17,202.68,208.95,205.15,207.83,205.82,206.94,204.03,199.33,207.38,203.58,201.34,200,200,197.09,195.3,200.67,198.88,194.18,191.5,186.35,188.59,181.43,176.96,176.73,187.92,187.25,187.02,194.41,197.99,195.3,191.28,197.76,194.41,198.66,198.21,195.08,189.04,189.26,187.47,199.33,202.91,205.37,202.01,198.43,199.78,197.99,195.97,197.32,196.2,199.33,195.08,191.28,195.53,198.66,200.22,200.22,201.79,200.89,198.43,198.43,198.43,195.3,194.41,193.06,195.08,193.29,202.24,205.59,209.4,217.67,219.69,219.02,218.57,231.54,244.3,244.3,246.76,242.95,246.76,246.76,243.18,243.18,241.61,245.41,258.17,256.82,267.34,265.77,266.22,266,256.82,259.73,257.49,255.03,254.14,253.91,252.8,255.7,259.96,257.72,263.09,263.76,261.07,254.59,250.11,246.76,253.69,258.17,255.26,263.98,262.19,263.53,262.86,261.52,257.49,255.03,253.69,252.8,277.4,286.35,276.06,279.87,267.34,268.46,268.68,272.71,265.32,265.1,265.1,257.94,257.05,257.05,259.06,256.82,262.19,260.4,260.63,259.51,270.47,260.63,259.28,265.32,267.11,272.48,268.46,266.67,267.11,264.43,265.1,254.36,259.28,261.07,265.1,273.38,273.83,266.22,266.67,263.98,260.63,262.42,261.74,257.27,256.6,256.6,256.6,256.6,256.6,258.17,268.9,269.35,269.35,267.34,266.67,277.85,278.97,277.63,290.83,290.83,281.21,282.33,277.4,283.67,285.23,268.46,266.44,266.44,260.18,269.13,280.31,281.43,297.54,291.72,285.46,286.35,291.95,294.85,290.83,300,295.97,290.6,293.96,295.3,293.74,291.05,286.35,292.39,293.96,291.72,299.55,296.64,293.29,281.66,280.98,280.98,285.23,288.37,293.06,293.51,305.82,313.2,313.2,309.17,314.32,314.32,314.54,314.54,315.21,314.09,316.55,316.55,318.57,306.04,305.15,307.61,304.25,307.38,298.66,304.25,300,300,295.53,293.06,304.7,316.11,319.02,314.99,316.55,307.38,304.25,302.01,306.26,301.34,296.87,301.79,295.97,308.72,308.72,319.46,319.46,319.46,335.57,332.66,333.11,328.41,338.48,334.68,333.33,350.11,361.07,361.97,344.07,353.47,349.44,349.44,372.48,370.92,364.43,368.9,384.56,372.71,370.69,366,362.19,360.63,367.56,358.39,350.11,380.31,379.87,378.97,395.08,405.37,398.66,409.4,414.99,416.78,400.89,420.58,408.95,405.37,409.17,409.17,421.48,419.24,421.03,400.67,399.78,407.83,387.7,383.89,382.55,402.24,381.66,397.76,393.51,389.71,389.71,388.37,387.47,387.47,401.79,398.21,392.39,402.46,411.19,414.54,414.54,431.77,424.83,425.28,429.53,442.28,447.43,444.3,450.78,453.02,453.02,437.81,423.27,434.45,432.44,433.33,433.33,464.21,465.32,475.39,480.98,496.64,494.41,498.88,524.61,522.37,531.32,523.49,498.88,503.36,530.2,529.08,529.08,526.85,519.02,527.96,514.54,527.96,522.37,533.56,534.68,539.15,521.25,514.54,521.25,493.29,475.39,468.68,458.61,458.61,466.44,425.06,429.08,437.58,422.6,435.35,432.44,387.47,349.22,366.22,378.75,365.55,383.67,395.97,406.94,417.67,417.67,446.76,433.78,446.76,430.87,427.52,414.99,401.79,391.5,401.12,379.64,388.59,389.26,376.51,346.31,356.6,349.89,351.23,347.87,351.68,377.63,364.21,364.21,364.21,364.21,341.83,351.45,362.42,365.77,369.8,404.7,411.19,390.6,390.6,378.3,378.3,389.49,413.65,398.21,398.21,417.67,416.11,416.11,431.54,422.15,438.48,419.02,427.07,420.13,438.48,443.4,449.66,438.48,425.73,436.24,416.78,407.61,434,432.21,438.03,438.03,448.55,430.87,415.66,409.17,387.02,398.66,384.12,381.66,381.66,377.63,395.3,395.97,396.2,376.51,360.4,357.72,355.26,368.9,375.84,387.02,373.83,377.85,381.21,384.34,393.96,392.62,401.12,411.63,410.51,391.5,376.96,379.42,376.96,376.96,380.54,390.38,389.04,389.04,383,406.94,446.98,436.24,435.57,458.61,455.26,434.68,436.24,443.4,469.8,479.87,474.27,487.7,504.47,491.05,494.41,494.41,494.41,494.41,494.41,445.64,427.07,427.52,444.74,455.26,454.14,443.18,446.76,444.97,466.44,469.8,474.27,469.8,488.81,474.27,468.68,458.61,448.55,454.14,445.64,425.5,425.5,416.33,431.99,430.43,430.43,420.36,420.13,444.97,446.76,457.49,460.85,454.14,459.73,469.8,482.1,473.15,465.32,478.75,463.09,445.86,426.62,440.72,442.73,435.35,407.61,368.68,379.19,369.13,409.84,404.47,403.13,404.03,389.26,391.5,391.5,395.08,388.81,404.92,398.88,412.53,407.16,404.47,397.09,397.09,416.11,416.11,416.11,426.85,425.73,425.28,436.24,444.07,460.85,448.55,457.49,446.09,451.9,448.55,440.49,447.43,454.14,453.02,465.32,474.27,457.49,464.21,464.21,486.58,502.24,502.24,512.3,515.66,536.91,526.85,526.85,554.81,557.05,551.45,550.34,574.94,580.54,623.04,639.82,655.48,635.35,653.24,638.7,624.16,623.04,605.15,606.26,630.87,628.64,664.43,658.84,671.14,667.79,662.19,602.91,601.79,609.62,600.67,601.79,602.91,595.08,586.13,587.25,589.49,611.86,577.18,577.18,589.49,578.3,586.13,573.83,597.32,601.79,621.92,618.57,618.57,598.43,588.37,571.59,548.1,561.52,580.54,585.01,581.66,600.67,601.79,572.71,582.77,587.25,593.96,611.86,619.69,644.3,680.09,686.8,734.9,740.49,778.52,746.09,795.3,795.3,785.23,807.61,799.78,797.54,752.8,780.76,777.4,805.37,884.79,884.79,884.79,884.79,884.79,884.79,957.49,928.41,920.58,945.19,1012.3,1041.39,1086.13,1071.59,1077.18,1070.47,1140.94,1196.87,1165.55,1248.32,1270.69,1250.56,1387.02,1310.96,1295.3,1326.62,1297.54,1355.7,1384.79,1380.31,1369.13,1252.8,1355.7,1275.17,1257.27,1277.4,1165.55,1163.31,1161.07,1172.26,1217,1185.68,1203.58,1248.32,1234.9,1212.53,1217,1290.83,1266.22,1313.2,1263.98,1277.4,1239.37,1185.68,1232.66,1234.9,1223.71,1297.54,1306.49,1315.44,1315.44,1340.04,1431.77,1456.38,1456.38,1514.54,1557.05,1624.16,1659.96,1691.28,1664.43,1675.62,1651.01,1659.96,1675.62,1691.28,1709.17,1662.19,1655.48,1689.04,1715.88,1646.53,1789.71,1881.43,1926.17,2033.56,1856.82,2029.08,2013.42,1883.67,1876.96,1984.34,1959.73,1923.94,1986.58,1968.68,1968.68,1968.68,1968.68,2000,2123.04,2127.52,2248.32,2277.4,2458.61,2373.6,2373.6,2100.67,1899.33,2105.15,2067.11,1870.25,2098.43,2136.47,2080.54,2035.79,2178.97,2170.02,2362.42,2266.22,2252.8,2087.25,2205.82,2225.95,2087.25,2087.25,1953.02,1805.37,2006.71,1856.82,1959.73,1982.1,2049.22,2310.96,2232.66,2297.54,2326.62,2467.56,2541.39,2583.89,2523.49,2608.5,2738.26,2736.02,2740.49,2733.78,2890.38,2908.28,2892.62,2876.96,2876.96,3237.14,3237.14,3581.66,3700.22,3771.81,4205.82,4105.15,4420.58,4407.16,4069.35,4116.33,3903.8,3903.8,4340.04,4342.28,4342.28,4590.6,5017.9,5120.81,5219.24,5286.35,5279.64,5279.64,5140.94,4630.87,4275.17,4955.26,4581.66,4700.22,4809.84,5118.57,5328.86,5639.82,6006.71,6183.45,6530.2,5715.88,5863.53,6525.73,5979.87,5879.19,5928.41,5727.07,4892.62,5425.06,5241.61,4923.94,4644.3,4890.38,4876.96,4127.52,4279.64,4657.72,4120.81,4120.81,3946.31,4107.38,4093.96,4293.06,3935.12,4062.64,3467.56,3134.23,2957.49,3843.4,3505.59,3527.96,3731.54,3344.52,3181.21,3176.73,3187.92,3364.65,3563.76,3680.09,3680.09,3718.12,3355.7,3783,3870.25,3738.26,3753.91,3776.29,3870.25,3697.99,3744.97,3787.47,3608.5,3570.47,3684.56,3988.81,4011.19,4152.13,4145.41,4053.69,3796.42,3780.76,3935.12,3903.8,4154.36,4178.97,4116.33,4165.55,4165.55,4165.55,3955.26,3948.55,3973.15,4100.67,4118.57,4118.57,3966.44,3854.59,3760.63,3760.63,3590.6,3228.19,3174.5,2823.27,2845.64,2856.82,2736.02,2894.85,2736.02,2856.82,2852.35,3000,3326.62,3413.87,3172.26,3293.06,3127.52,3123.04,2827.74,2532.44,2541.39,2711.41,2856.82,2805.37,2720.36,2505.59,2456.38,2559.28,2646.53,2489.93,2427.29,2590.6,2304.25,2355.7,2483.22,2767.34,2818.79,2888.14,2991.05,2803.13,2760.63,2841.16,2749.44,2836.69,2606.26,2664.43,2583.89,2630.87,2738.26,2740.49,2789.71,2644.3,2633.11,2635.35,2635.35,2536.91,2588.37],"마이크론 테크놀로지":[null,100,100,102.87,102.01,100.87,100.55,101.92,102.55,103.97,101.78,101.19,101.19,99.18,101.82,99.04,100.18,99.86,104.24,107.48,107.3,109.35,110.31,109.99,112.91,113.09,112.23,111.04,112.23,110.45,111.54,109.72,109.03,105.47,105.02,104.84,106.52,106.52,108.44,108.35,107.12,106.02,108.39,106.93,112,112.68,116.65,117.29,116.97,115.78,114.74,114.87,117.24,116.7,119.16,118.8,117.7,119.57,116.42,118.89,120.76,129.7,131.2,130.89,130.02,132.16,131.84,130.66,130.43,128.92,130.57,130.11,126.09,124,121.76,121.99,121.99,123.77,123.81,124.36,127.55,124.64,121.21,123.13,122.22,126.05,126.23,129.06,126.69,127.74,126.78,128.65,128.01,131.43,133.76,132.44,131.98,131.52,132.39,123.18,125.36,126.92,128.01,129.06,132.25,134.26,135.77,135.77,140.05,140.37,140.33,142.38,142.38,144.02,148.27,148.04,139.6,142.34,143.89,141.7,139.42,136.22,142.34,140.65,146.03,145.48,144.75,148.27,144.43,147.08,143.57,136.22,132.94,132.94,139.19,137.32,137.77,139.14,143.11,143.48,142.02,145.03,144.71,145.53,145.16,145.99,146.03,144.48,136.41,135.99,137.96,133.58,128.28,129.29,130.61,126.96,127.37,130.43,131.57,130.38,125.41,127.78,133.39,135.4,140.01,135.13,138.59,134.85,138.91,138.91,137.86,138.18,141.79,143.61,144.21,145.85,148.72,148.72,146.3,147.13,149.59,148.04,152.55,156.43,157.8,157.76,158.07,161.63,164.01,164.1,163.82,164.55,159.08,155.93,169.21,173.18,179.43,182.53,184.17,180.47,179.61,180.98,186.86,191.51,189.83,185.13,184.31,189.28,184.26,190.01,188.46,189.32,189.6,189.78,187.32,185.22,186.36,190.01,202.14,202.46,202.28,199.41,197.31,200.5,201.14,198.45,204.29,208.03,208.94,206.93,210.68,210.58,217.34,225.36,224.18,224.18,226.64,219.21,218.66,199.54,193.39,191.56,182.03,188,189.69,197.08,197.13,196.21,190.97,191.83,192.7,193.43,199.41,200.64,208.71,202.65,201.28,201.28,192.75,193.8,190.74,187.59,199.22,205.2,213.87,208.94,207.8,196.03,197.58,195.35,195.3,195.3,195.8,201.92,200.68,195.03,195.62,200.5,196.53,196.21,199.22,197.49,190.1,199.45,193.84,186.22,179.74,200.18,191.65,182.48,184.35,192.47,194.48,198.22,198.45,201.69,201.69,204.84,203.19,201.87,212.27,218.89,221.62,222.67,217.24,224.04,237.36,245.16,246.21,251.92,249.04,270.85,271.12,272.72,268.43,276.37,274.36,278.97,278.6,268.8,247.31,253.47,239.05,234.9,237.86,237.86,228.38,235.17,243.57,227.37,221.08,218.8,230.29,230.29,239.92,238.28,235.63,238.41,246.4,234.58,230.93,223.63,214.92,217.15,228.74,216.79,209.76,213.46,209.35,212.68,217.06,221.17,221.58,232.71,240.24,236.41,241.79,246.4,257.76,249.54,243.57,253.1,269.3,273.59,280.52,279.88,279.88,285.68,285.45,262.73,267.97,269.62,271.03,271.08,272.03,280.06,280.06,276.23,273.95,269.98,265.65,266.65,270.3,268.93,271.17,260.49,242.52,249.04,238.41,242.43,239.23,248.54,234.85,234.85,241.06,242.84,247.76,254.29,247.17,252.97,257.07,256.16,259.85,262.09,256.48,251,247.67,242.56,243.57,245.26,246.17,241.83,240.83,238.55,243.61,240.92,240.28,241.97,243.57,238.41,234.35,234.22,230.93,216.65,214.87,214.92,219.3,227.83,229.2,226.73,231.3,237.55,238.78,236.45,240.69,239.6,239.6,236.91,226,203.7,204.65,204.84,198.91,190.42,199,202.1,198.81,206.8,205.57,210.13,204.11,206.02,203.65,202.33,205.25,206.34,205.98,208.76,205.98,201.46,198.81,196.49,192.84,189.83,191.47,193.75,193.16,197.13,193.2,188.41,184.53,181.39,176.46,161.63,167.79,161.5,158.12,164.28,172.08,183.03,183.94,182.12,181.57,186.72,184.49,178.42,170.8,172.67,173.49,182.07,179.93,168.02,164.78,165.97,165.97,166.06,166.83,168.8,176.6,172.95,175.91,182.62,168.25,168.25,171.85,161.09,158.76,160.63,164.37,159.76,156.02,154.56,155.61,143.29,142.7,138.32,132.39,132.39,140.92,145.67,144.02,144.75,149.41,141.42,149.18,155.11,153.92,161.68,163.82,164.28,158.17,155.06,153.19,154.56,163.14,163.14,154.52,156.2,166.93,177.74,173.72,170.57,174.45,174.36,180.66,180.06,179.61,189.42,179.65,176,176,184.31,190.15,192.66,191.56,191.56,191.42,192.56,189.46,194.21,195.03,195.99,188.5,186.5,189.69,187.32,182.44,173.04,172.58,176.32,178.06,179.06,177.14,175.23,180.38,180.7,184.17,183.07,200.68,189.87,184.99,183.94,178.97,179.47,188.55,192.75,193.61,200.27,195.67,197.63,195.71,190.33,192.38,192.88,191.65,190.78,195.07,196.85,197.99,197.99,197.99,195.12,196.3,195.03,192.06,192.11,191.88,191.15,194.16,197.67,192.2,183.67,181.34,179.15,177.65,170.53,175.68,175.23,170.21,164.51,157.94,162.59,158.44,154.29,155.11,155.11,150.27,151.87,152.01,148.77,149.13,157.34,152.1,152.69,155.06,159.4,158.94,150.36,152.28,149,147.95,156.43,154.84,155.79,151.69,151.41,149.09,168.98,173.68,176.05,182.98,180.66,180.61,180.61,179.84,184.35,188.64,195.71,198.36,203.06,202.55,196.44,197.86,203.79,207.66,215.28,214.19,218.93,217.93,216.65,213.59,216.51,204.79,198.91,201.09,191.33,194.43,190.47,194.48,189.42,192.2,201.51,191.79,192.7,198.68,205.34,201.78,201.51,204.29,195.99,198.13,193.61,196.85,203.79,206.52,206.52,205.25,213.55,223.68,223.4,224.13,225.32,230.29,230.11,230.38,228.79,231.93,230.29,227.28,224.27,226.28,221.3,225.68,221.72,197.13,195.48,192.97,191.51,198.27,203.24,201.46,194.53,195.62,197.45,205.75,204.65,211.95,206.02,207.57,198.31,206.3,203.74,203.74,214.87,219.11,222.13,219.48,218.43,216.93,220.71,226.23,222.08,217.52,220.8,215.28,211.04,213.96,211.22,213.5,217.66,218.16,212.5,207.89,207.8,209.26,216.79,213.14,219.71,219.71,216.74,211.63,206.34,211.22,212.68,218.66,211.91,216.51,224.73,232.53,233.58,241.51,241.79,241.97,248.77,251.19,252.74,252.83,252.83,251.41,246.49,242.75,245.35,252.69,248.77,244.39,265.83,262.41,261.45,258.53,262.09,262.41,256.25,263.14,263.05,263.05,269.02,269.94,270.07,263.5,252.78,257.62,252.28,251.05,242.2,245.35,253.19,258.99,267.7,259.49,261.54,261.18,270.39,270.67,266.88,266.88,263.46,273.68,269.16,259.99,250.96,237.68,238.91,230.75,239.78,249.04,236.31,252.24,245.07,234.81,209.72,218.34,199.45,177.05,196.12,157.25,170.53,158.26,165.56,164.74,174.5,197.4,193.89,204.33,198.36,203.1,191.88,181.98,187.45,188.05,211.54,212.32,220.3,210.45,210.45,210.63,217.24,211.82,207.71,208.49,197.99,188.91,200.32,199.68,201.46,206.57,206.71,227.33,218.48,205.57,202.83,207.16,210.22,212.55,220.12,219.89,208.44,198.59,208.62,202.6,209.49,205.84,212.77,206.3,205.02,205.02,208.94,225.59,212,218.57,211.41,213.59,223.18,233.67,245.07,244.98,242.47,239.37,221.35,222.13,224.64,232.76,232.48,230.29,231.89,233.35,227.37,220.3,224.41,221.21,224.22,235.04,226.73,227.33,227.33,232.3,223.95,226.78,228.01,231.3,225.64,226.78,230.43,228.56,225.68,233.62,235.04,235.63,240.15,228.19,235.36,228.51,229.88,231.48,228.38,229.88,234.03,232.89,222.17,222.4,224.22,217.88,221.17,210.49,208.03,206.3,202.55,200.96,196.12,194.62,199.64,205.75,205.11,203.56,208.44,207.62,208.76,218.2,211.36,212.04,212.04,205.43,205.98,204.7,210.26,223.68,223.77,229.06,232.57,231.48,224.22,226.73,227.42,225.68,224.18,226.82,231.34,214.23,218.61,212.36,217.15,215.88,220.85,227.65,227.6,231.2,236.54,235.54,236.95,235.45,240.1,244.21,243.2,248.08,241.1,237.86,237.04,228.1,230.29,229.65,226.78,233.03,237.04,249,251.64,255.29,252.78,257.12,256.61,264.28,282.21,282.8,277.1,282.07,280.11,292.79,291.74,289.37,289.37,293.02,292.38,306.02,315.28,318.89,334.58,331.25,333.9,325.78,325.18,321.76,326.37,333.71,332.98,329.65,326,326.05,321.35,319.11,321.99,321.99,322.35,320.3,328.1,342.97,337.82,352.46,351.78,360.9,353.19,358.9,362.5,364.55,370.89,368.25,368.25,390.05,380.93,387.82,375.36,370.8,362.73,342.56,357.62,357.07,366.93,372.35,360.9,370.67,369.98,383.26,380.11,375.68,394.53,401.51,401.51,400.27,392.56,403.92,414.96,393.61,402.51,422.08,402.01,417.56,432.3,415.56,406.52,384.72,405.7,388,407.39,389.64,407.44,400.41,405.34,417.11,432.3,409.76,412.91,416.42,389.6,378.65,383.62,401.41,395.03,394.8,402.42,421.58,421.58,427.69,426.51,428.65,434.72,434.76,436.09,420.39,413.64,411.82,413.59,403.33,399.09,408.26,386.45,392.47,400.73,408.12,392.47,401.73,392.66,387.86,385.08,388.46,386.86,392.24,368.84,368.07,350.36,352.14,363.59,366.74,359.85,364.64,370.12,368.25,378.19,370.57,375.18,382.89,383.85,383.85,383.9,384.76,374.22,382.12,383.39,367.38,358.85,361.68,361.95,367.2,374.91,367.2,367.88,351.05,351.6,354.29,360.49,367.61,374.22,380.38,378.33,387.68,365.47,366.47,366.47,369.89,356.84,351.78,359.22,362.96,357.89,358.07,350.91,342.2,340.24,343.93,352.14,344.57,346.44,348.08,338.59,344.66,351.64,353.92,354.2,368.89,374,371.76,374.09,365.92,346.3,342.29,320.48,323.54,323.59,322.9,322.17,320.62,320.39,327.28,328.38,337.77,331.98,337.59,333.76,336.22,336.31,337.55,336.72,336.72,335.95,329.7,332.44,335.31,339.19,335.26,336.77,340.47,338.96,330.16,329.11,337.45,337.77,337.82,342.97,333.49,326.82,323.81,323.86,322.17,321.62,319.07,321.81,319.89,315.78,304.38,302.83,309.31,308.76,306.84,308.26,311.45,313.14,307.98,313.69,314.51,311.31,317.43,315.24,322.54,322.81,325.05,329.56,332.66,340.15,344.84,334.9,340.1,352.65,350.27,350.41,344.25,351.37,378.79,382.57,389.64,393.29,393.29,380.57,392.97,383.21,388.46,378.1,372.35,376.14,391.56,392.43,387.45,390.24,384.81,379.97,390.78,377.24,378.65,374.22,413.69,412.14,430.75,430.75,430.79,424,438.73,428.33,424.95,436.82,439.51,430.66,436.36,430.89,428.33,429.74,433.9,436.22,444.16,444.16,423.68,410.58,388.09,373.77,378.42,368.25,373.95,359.12,361.63,375.32,371.58,385.54,373.95,370.3,368.93,383.76,402.01,415.24,409.49,409.95,437.96,438.23,427.6,414.23,414.23,413.18,398.31,405.25,411.04,405.38,393.52,425.64,406.84,373.68,345.35,352.01,362.41,345.44,332.21,316.61,333.53,363.46,367.34,362.27,357.44,360.95,345.12,356.8,356.3,364.32,374.32,361.13,355.34,347.54,354.33,340.37,336.59,334.31,329.11,328.6,328.28,330.2,319.94,319.94,324.59,331.8,333.94,323.54,316.65,319.89,306.02,303.24,320.16,311.09,322.08,325.09,335.86,325.23,320.94,309.9,314.37,305.47,308.9,328.1,321.49,339.78,324.13,316.61,314.32,317.47,303.92,309.63,322.08,334.49,334.49,336.86,335.54,343.84,319.07,321.4,322.81,312.96,301.19,285.68,268.43,267.79,269.71,250.96,254.33,254.33,259.12,257.03,256.48,266.61,268.16,263.96,255.57,252.19,244.75,244.75,258.8,261.72,268.48,269.8,263.73,269.98,268.52,270.76,280.7,275.78,284.67,288.78,290.33,279.61,274.41,272.17,282.34,283.17,282.21,285.31,284.99,293.11,295.85,284.95,280.34,269.84,280.11,284.31,296.72,295.16,291.33,281.11,287.32,276.05,266.01,263.96,266.01,279.2,262.91,260.08,256.84,257.89,261.45,256.98,256.98,251.96,250.91,252.69,262.04,264.32,244.62,242.29,240.37,241.1,237.68,231.75,228.56,226.55,228.56,222.99,230.75,232.66,228.15,228.56,235.95,246.17,249.68,249.18,241.38,234.4,245.03,240.65,250.27,240.51,244.07,239.74,241.93,244.98,255.7,256.57,254.88,252.97,238.18,246.53,246.81,250.27,243.84,243.98,256.2,258.03,262.27,255.34,274.95,285.22,281.84,287.86,268.57,267.97,267.24,260.77,267.43,268.84,268.84,266.47,254.33,251.46,263,253.15,249.45,246.53,244.89,245.53,251.82,250.32,252.51,252.01,249.04,237.41,237.55,235.95,231.2,233.53,225.5,229.01,229.01,228.19,224.09,231.07,228.01,228.01,229.79,247.26,249.59,258.99,257.12,260.99,264.87,261.27,259.72,259.72,259.35,257.8,257.12,266.7,282.03,279.47,280.75,286.5,291.38,281.52,275.09,285.58,288.18,284.72,273.63,283.44,274.86,274.54,272.9,274.27,283.17,282.12,273.95,269.21,269.21,262.77,259.95,268.02,265.42,264.14,263.78,261.59,257.44,259.03,259.26,253.47,259.53,253.65,250.59,245.89,247.58,246.94,258.07,258.49,262.96,267.47,265.37,279.84,279.01,272.76,270.44,289.87,287.82,275.27,271.94,261.27,260.13,267.15,267.15,288.64,290.01,282.66,287.41,285.72,285.31,282.53,276.69,280.38,278.88,271.49,265.24,278.38,282.39,293.61,284.44,282.39,277.87,276.05,279.33,277.69,277.97,273.68,281.07,277.92,294.89,290.74,296.17,308.26,310.99,302.14,301.14,303.51,317.56,337.27,337.27,327.05,311.13,315.19,315.56,309.17,308.12,305.93,297.99,298.49,307.71,309.63,315.33,313.96,308.67,308.67,305.2,300.18,302.24,297.81,298.59,304.7,305.98,293.48,287.91,291.51,291.51,283.12,279.33,276.69,285.04,290.15,291.01,294.39,292.34,297.26,296.26,296.35,295.12,299.5,298.72,299.64,307.39,324.22,324.82,325.68,322.81,310.99,315.6,318.93,316.51,308.62,304.29,298.54,293.66,311.5,298.04,292.97,289.96,290.1,291.79,289.28,297.4,290.56,290.69,297.95,304.2,310.63,319.07,321.12,321.12,320.67,321.21,318.75,320.16,319.48,320.76,323.22,327.51,318.8,321.62,322.58,317.88,309.76,314.23,312.86,309.95,311.18,297.45,310.36,310.04,309.44,310.72,315.01,319.16,316.97,315.1,320.3,318.2,315.74,315.15,314.78,315.42,308.07,306.66,305.11,310.54,303.38,294.39,299.5,301.41,305.06,316.61,321.35,331.11,332.66,332.12,329.74,335.63,343.8,341.15,352.05,351.92,349.77,353.83,358.67,349.95,351.73,351.73,350.68,353.6,347.26,349.86,347.26,346.4,338.91,336.18,333.62,335.99,341.97,354.88,356.57,364.01,374.95,371.4,372.08,374.86,358.99,389.96,394.57,394.57,397.17,395.35,392.34,389.32,375.64,375.27,377.33,380.7,387.55,380.16,375.82,380.43,375.87,375.87,385.99,379.93,386.95,399.22,407.12,399.32,401.82,406.93,401.69,406.34,393.07,391.2,390.56,394.53,396.81,385.95,388.55,387.23,390.33,390.97,371.94,373.31,372.4,362.68,362.68,368.2,371.76,391.93,392.34,408.12,419.02,409.26,413.37,434.08,436.91,430.98,435.95,451.55,445.35,431.16,444.43,429.56,417.11,425.41,427.83,428.83,439.1,501.14,502.78,534.35,541.97,544.02,537.82,537.82,567.06,559.99,583.99,566.1,563.78,560.9,559.44,557.48,581.71,558.94,553.7,555.52,530.7,510.63,487.09,497.81,513.05,509.95,509.03,523.91,521.72,515.33,500.46,512.45,523.27,548.04,543.84,544.34,537.45,553.1,561.13,569.39,583.07,583.44,571.58,588.5,581.66,576.09,576.05,590.74,590.74,605.25,600.27,576.14,570.26,584.72,577.74,609.99,593.39,597.35,615.05,616.2,642.11,653.01,644.89,674.41,700.05,700.05,657.8,636.59,634.17,643.8,649.45,603.24,600.05,600,604.88,624.18,624.18,600.36,596.21,598.27,622.22,594.11,609.26,597.03,581.61,545.16,535.81,521.26,525.91,521.21,503.1,490.19,499.13,492.02,467.88,501,463.09,422.9,412.5,406.02,395.99,420.03,424.64,431.75,444.53,458.07,487.91,492.66,495.57,492.66,494.21,475.64,469.21,451.23,446.44,432.76,435.99,439.05,439.05,404.11,407.34,407.8,394.07,393.57,396.21,413.55,397.86,416.15,397.72,404.79,398.49,407.16,414.69,426.87,428.83,436.91,501.28,490.42,473.13,457.62,455.52,464.51,466.47,469.48,467.79,463.96,482.16,487.77,494.25,475.91,498.36,511.18,507.07,497.63,491.88,479.24,487.45,492.29,485.36,493.52,474.82,454.61,454.97,464.1,481.25,510.17,517.38,510.49,495.67,474.91,455.84,452.46,439.51,444.84,445.85,448.77,468.8,468.25,476.64,464.42,447.99,447.99,446.85,449.59,455.47,470.8,460.17,461.54,469.07,447.54,465.6,448.18,467.61,493.89,495.44,474,397.31,411.13,409.31,407.3,407.3,409.76,404.33,389.19,383.94,398.4,409.99,452.83,464.92,453.51,453.51,453.19,433.67,444.16,470.76,468.07,482.44,482.44,499,498.31,478.28,470.76,415.65,402.6,406.07,421.99,416.24,410.22,413.59,427.01,431.3,421.08,437.64,429.2,418.25,436.41,454.01,454.01,487.18,476.09,470.71,450.91,435.26,425.27,445.76,418.89,427.14,413.05,416.06,430.38,407.25,424.09,397.26,406.25,436.31,432.85,459.81,470.39,464.05,465.6,469.89,432.12,442.24,429.65,420.3,415.88,403.47,396.4,404.7,404.2,339.14,295.26,311.91,299,355.25,319.57,317.29,324,324.09,316.29,313.87,313.87,304.47,320.3,332.71,353.19,363.96,358.39,350.73,351.05,354.79,368.25,366.88,367.29,376.92,388.46,391.7,421.03,442.2,434.85,435.45,447.08,450.05,447.54,437.23,432.62,425.96,425.96,439.69,438.78,441.61,430.93,447.9,466.47,471.03,484.9,495.26,506.16,520.71,529.33,530.02,527.37,546.72,549,555.75,555.75,563.87,556.93,583.53,580.52,574.82,569.16,562.27,551.51,555.38,557.89,557.89,547.08,567.61,557.66,561.63,568.11,541.1,547.95,531.16,516.7,521.85,516.56,498.27,501.05,509.72,507.57,507.53,510.77,523.45,497.9,478.47,491.65,497.54,496.26,510.36,542.38,564.42,582.8,566.93,571.58,551.41,563.64,556.8,534.72,528.24,536.86,531.11,531.48,537.18,556.57,542.93,542.93,540.51,541.61,566.65,599.32,599.73,616.97,638.69,686.91,717.29,719.75,724.54,729.88,770.48,742.38,751,759.17,737.73,715.47,717.47,747.72,763.32,830.98,838.28,856.89,871.17,847.13,896.62,877.42,828.47,879.43,853.38,875.64,923.95,923.27,943.29,922.86,905.43,943.02,999.18,1004.11,1012.36,1033.9,1021.94,1020.85,1070.71,994.66,1083.49,1087.27,1085.4,1155.57,1099.95,1117.24,1080.98,1126.05,1103.79,1042.43,1030.66,918.66,946.03,1021.58,1024.32,1050.46,1050.46,1078.83,1096.99,1092.56,1068.25,1033.99,1082.21,1126.46,1151.55,1203.06,1179.11,1100.09,1083.49,1060.72,1028.83,1133.9,1213.14,1261.82,1260.36,1307.85,1307.85,1299.22,1342.93,1334.99,1302.05,1438.96,1424.04,1566.74,1549.04,1491.88,1574.32,1577.87,1542.56,1520.76,1535.72,1654.88,1654.88,1665.15,1775.14,1813.78,1823.22,1775.05,1871.53,1985.77,1988.09,1892.7,1997.26,1913.5,1730.84,1746.76,1800.59,1749.54,1702.78,1871.99,1888.55,1878.01,1878.01,1823.81,1920.39,1903.97,1953.33,1920.48,1906.98,1957.12,1895.8,1881.25,1882.62,1732.12,1828.33,1811.36,1689.32,1776.09,1839.01,1910.08,1849.22,1944.02,2015.51,2106.25,2106.43,2026.78,1929.29,1844.66,1804.43,1743.11,1621.62,1629.65,1468.07,1541.24,1678.15,1670.8,1670.8,1723.36,1722.54,1855.52,1922.95,1918.75,1945.99,2124.36,2081.34,2085.9,2076.05,2045.71,2050.09,2223.91,2197.63,2266.06,2393.07,2300.59,2365.24,2359.31,2473.59,2629.79,2920.62,3041.01,2949.95,3406.98,3628.33,3497.17,3666.2,3540.19,3305.93,3109.22,3187.68,3339.37,3476.73,3426.09,3426.09,4087.04,4235.45,4213.14,4429.74,4724,4854.47,4925.05,4543.8,3941.65,4330.66,4269.57,4068.8,4543.2,4478.15,4963.46,4656.75,4759.08,5173.31,5173.31,5526.37,4798.22,4783.35,5536.31,5165.74,5224.82,5265.92,4709.31,4450.55,4450.55,4492.47,4280.93,4328.47,4523.91,4467.61,4274.64,4485.04,4125.37,3892.34,3872.95,3948.27,4428.92,4377.19,4517.38,4201.41,4106.75,3743.29,3371.35,3990.24,3754.7,3784.22,4072.4,4074.77,4021.3,4003.51,3927.92,3962.23,4157.34,4333.17,4432.76,4615.65,4291.79,4275.14,4444.94,4410.49,4153.42,4256.25,4281.02,4267.29,4255.75,4373.77,4258.39,4361.68,4371.17,4637.73,4637.73,4563.23,4688.73,4458.99,4449.18,4215.47,4231.75,4226.96,4459.4,4634.12,4762.59,5000.73,4889.96,4929.43,4937.41,4808.3,4858.94,4859.08,5006.34,4903.7,4853.83,4769.89,4963.5,4725.55,4694.34,4512.04,4348.49,4170.3,4248.36,4009.31,4128.19,4087.91,4168.2,3907.34,4003.42,4122.72,4237.04,4485.54,4262.18,4036.22,3802.87,3901,3627.87,2994.48,3147.81,3344.66,3307.98,3701.19,3642.52,3550.68,3280.2,3250.09,3217.47,3149.82,2712.18,3228.56,2873.13,2742.93,2742.93,2951.41,3149.91,3337.5,3282.44,3472.17,3316.97,3093.61,3034.44,3371.72,3238,3452.33,3374.32,3390.78,3657.8,3922.49,3678.7,3649.64,3530.66,3517.47,3468.02,3468.02,3404.47,3249.77],"삼성전자":[100,100,100.17,101.22,100.33,98.67,100.44,103.27,103.33,106.22,107.66,103.94,101.72,102.55,102.5,104,103.22,105.6,105.88,109.32,110.71,110.71,110.71,109.49,108.55,109.21,109.49,109.77,107.71,106.55,106.55,106.44,105.33,104.27,104.66,105.49,105.05,107.27,108.05,109.05,108.71,106.05,105.6,106.66,106.66,110.21,109.93,111.21,111.54,111.54,111.54,111.49,112.65,114.76,114.87,116.09,117.65,116.26,118.09,117.81,115.98,115.15,114.32,115.09,115.93,116.48,114.32,114.98,116.76,116.93,116.09,115.43,116.37,115.43,116.26,117.7,116.59,115.32,115.15,113.49,111.76,113.1,114.43,118.48,118.76,121.64,123.81,123.81,124.58,124.58,126.3,126.3,130.47,130.47,126.53,126.25,127.14,127.91,128.69,128.58,127.47,124.08,125.14,124.64,124.53,126.75,127.86,126.58,123.86,124.03,123.97,127.52,127.47,127.47,125.69,125.31,127.91,125.92,125.97,125.86,126.75,126.47,129.19,133.57,131.74,133.07,132.13,133.96,134.02,132.35,133.02,131.91,131.02,130.41,132.02,133.35,132.8,135.02,135.96,138.4,140.29,140.07,140.51,141.07,140.79,142.06,141.73,141.12,138.73,138.29,138.18,132.52,133.74,134.85,135.96,132.57,132.35,132.02,132.41,128.41,127.36,123.81,124.86,124.86,128.19,130.52,130.13,129.97,130.41,131.74,131.85,130.47,127.91,127.86,128.19,128.52,128.97,127.75,129.74,130.41,133.52,136.18,138.18,137.62,137.68,139.57,139.84,145.62,144.62,144.89,146.5,146.5,148.78,148.78,143.4,142.23,142.29,142.29,142.29,142.29,142.29,142.29,142.29,146.5,151.61,152.05,149.83,149.61,152.05,151.94,147,149.39,150.67,149.94,149.56,145.39,147.28,149.94,152.83,158.77,158.32,156.44,156.44,155.66,157.49,156.33,156.49,156.44,155.16,153.55,154.77,154.88,153.16,153.39,155.27,153.44,153.88,146.06,147.84,145.95,140.95,141.07,142.45,142.23,138.79,140.79,144.28,143.67,144.56,142.4,141.68,140.46,142.06,143.06,143.06,136.35,137.9,137.9,133.74,136.96,141.4,141.4,141.56,143.23,141.73,144.62,144.34,139.84,135.52,133.85,133.74,134.68,138.73,137.68,138.46,136.85,133.85,136.4,136.9,139.46,140.9,142.12,138.18,138.46,138.24,132.35,132.96,131.58,127.08,127.64,124.03,126.86,131.91,135.96,135.96,135.96,134.24,131.52,131.19,129.74,131.02,131.47,131.47,130.58,130.58,127.69,125.42,130.47,134.91,136.51,138.01,138.01,143.34,143.62,143.01,141.9,140.79,142.06,141.68,143.67,137.96,139.51,138.68,135.13,136.07,136.57,134.68,133.52,130.19,135.24,134.3,136.51,135.63,135.57,135.96,138.18,139.68,138.68,142.51,146.45,143.23,144.01,140.01,139.84,144.67,147.06,147.06,147.06,147.06,147.06,144.01,144.01,145.95,141.23,143.17,142.34,139.01,136.51,138.32,137.07,137.35,138.73,138.73,143.73,142.62,146.23,145.12,142.34,137.35,140.68,142.34,141.79,142.34,142.34,140.4,137.76,138.46,137.07,137.07,133.74,132.21,129.3,130.41,130.41,130.55,131.1,129.44,130.41,133.05,129.86,129.44,126.39,128.05,128.33,127.5,124.58,126.53,128.47,127.64,126.25,129.02,127.77,127.22,129.16,130.13,131.66,129.02,128.05,128.05,130.13,130.13,129.02,128.33,129.16,126.39,126.94,127.08,129.58,129.86,130.13,125.97,125,125.28,125.28,122.78,122.36,121.67,124.31,127.91,128.19,128.05,128.47,129.16,129.86,132.21,134.43,131.66,132.21,129.3,127.91,124.58,126.25,125,123.61,122.23,127.22,125.28,126.25,128.05,131.1,131.52,131.52,131.52,131.52,131.8,128.88,128.61,126.8,126.8,124.03,124.03,124.72,124.72,125.69,119.59,122.09,121.53,120.98,122.5,122.23,121.81,120.84,119.45,118.06,113.76,113.76,114.87,117.51,117.65,116.95,122.5,121.53,121.39,122.09,122.23,122.92,125.42,123.47,122.36,122.78,122.09,121.12,118.76,116.81,117.79,117.65,118.2,119.45,119.73,119.73,116.12,120.01,116.95,115.01,112.38,113.62,111.54,111.68,112.24,110.99,108.07,108.63,107.94,108.49,107.24,107.24,107.66,107.66,106.41,106.13,107.38,107.38,107.52,104.33,103.91,107.52,105.72,109.88,110.43,112.38,111.13,114.04,115.01,116.4,117.37,118.62,116.95,116.54,119.45,124.17,125,126.25,128.75,128.05,128.61,128.61,128.61,128.61,128.19,124.31,124.86,127.77,128.19,131.8,127.77,128.19,127.5,130.13,130.27,130.83,131.38,129.72,129.72,125.14,125.14,124.45,122.78,122.09,123.34,121.53,121.12,123.89,121.67,121.67,122.64,121.25,121.81,122.23,127.22,129.16,126.25,125.55,125.83,124.45,123.89,125,126.94,129.3,130.27,129.99,129.44,129.44,129.58,128.33,129.99,130.55,131.1,130.55,126.53,125.69,125.83,125.42,124.17,123.89,124.45,128.05,127.22,127.22,127.36,125.69,125.69,124.45,122.78,117.79,119.03,118.34,118.34,118.06,115.29,114.32,116.54,119.73,120.7,121.67,118.48,118.34,118.06,115.98,118.06,117.92,121.53,120.56,121.81,121.81,122.64,124.31,124.45,123.75,121.39,122.09,121.81,123.06,125.83,126.25,126.8,126.25,126.53,126.8,129.02,130.41,129.3,128.33,125.97,127.64,126.66,123.2,125.14,126.39,128.19,128.47,128.88,129.99,127.77,127.91,129.86,130.97,131.24,128.75,130.97,130.83,127.91,129.16,125.83,125.42,124.72,121.95,120.7,119.87,118.34,119.73,121.25,119.31,121.25,121.25,121.81,120.98,123.34,123.47,122.23,121.95,120.98,122.23,122.5,120.42,122.09,121.53,120.01,122.36,126.8,128.47,130.13,130.41,130.83,130.83,130.83,130.69,130.13,132.35,136.38,136.51,136.79,137.35,135.68,136.51,134.3,136.1,135.54,132.08,132.08,133.19,132.49,135.68,135.68,134.71,136.38,138.73,139.01,140.68,140.12,138.46,139.57,142.06,142.06,140.68,141.23,142.34,141.79,139.84,139.84,142.06,145.12,146.23,147.89,146.78,144.56,143.17,145.95,145.67,146.5,149,148.45,148.45,144.28,141.51,143.17,143.73,143.73,144.84,142.34,139.57,139.84,138.46,137.21,137.35,139.84,142.06,142.9,144.01,147.89,151.78,151.78,157.33,156.22,155.38,155.38,154,152.61,152.61,153.72,156.77,154.83,154.83,153.16,154,154,154.83,157.6,162.6,165.09,166.48,166.48,163.71,168.42,170.09,173.14,170.37,172.86,168.7,168.7,168.7,163.15,163.98,158.71,156.49,158.71,163.43,165.09,169.53,167.59,165.65,166.2,167.87,168.42,171.48,170.64,165.93,167.04,166.48,164.26,157.6,160.65,156.77,155.11,150.39,152.61,153.72,159.27,160.38,156.77,156.77,151.5,144.56,144.56,138.6,135.68,131.24,126.53,119.17,125.97,117.92,130.27,134.99,132.63,134.02,132.77,132.49,127.08,129.86,130.41,135.13,137.62,134.85,136.24,136.65,134.02,135.96,135.96,135.96,142.62,139.01,136.65,138.32,138.32,136.93,138.32,139.01,138.73,138.73,138.73,134.57,134.57,136.51,135.41,135.41,134.3,132.91,134.71,133.19,132.77,135.41,139.57,138.73,138.6,135.27,135.54,136.65,138.46,139.84,140.68,142.06,142.62,151.22,151.5,154,152.33,154,153.72,150.67,145.12,138.46,144.56,144.84,145.12,146.78,144.28,142.62,146.78,144.01,147.89,145.39,146.5,145.95,146.78,148.72,152.61,148.17,147.06,146.5,146.23,148.17,149.28,151.78,149.28,150.94,150.39,153.44,151.78,150.11,150.39,154.27,162.6,163.71,163.71,160.65,157.6,158.99,157.88,160.93,159.54,160.38,161.49,163.71,162.87,160.93,160.93,162.04,160.38,153.72,155.11,155.66,156.49,156.49,154.27,153.72,149.83,150.39,150.94,156.49,154.27,156.77,162.87,162.04,164.26,163.71,167.59,169.26,169.26,165.09,164.54,164.26,161.49,162.6,160.38,160.65,161.49,161.49,161.49,161.49,161.49,162.87,163.71,166.2,165.65,165.65,167.59,168.98,168.98,166.48,165.09,166.48,168.98,168.98,166.76,167.04,167.59,165.93,163.71,161.21,157.05,159.27,163.15,162.32,167.31,166.76,167.04,167.04,170.09,169.26,175.36,183.96,182.3,179.8,179.25,179.52,187.29,187.85,184.79,188.68,189.23,185.07,188.12,192.84,193.4,198.39,202.28,198.95,205.05,202.28,203.66,204.77,204.77,204.77,203.39,202.55,202.55,200.61,205.05,215.87,215.87,218.37,217.26,224.75,224.75,230.3,232.8,228.08,230.02,246.39,252.5,251.39,248.89,248.89,244.17,235.85,241.4,241.95,244.45,240.84,248.06,240.57,237.51,232.24,227.52,230.3,234.18,234.74,228.91,231.69,230.3,229.47,226.42,226.42,226.42,233.63,235.57,230.85,227.8,229.19,228.08,227.52,227.52,236.68,228.91,228.91,231.96,233.07,228.63,227.8,227.52,225.86,224.47,227.52,229.74,226.97,229.74,228.36,230.02,227.25,227.52,226.97,224.75,225.31,226.14,226.42,228.08,225.86,230.02,235.29,236.96,238.62,237.51,235.02,231.96,230.85,233.07,233.07,233.35,232.8,231.13,232.8,229.19,228.63,229.74,231.69,230.02,227.8,226.69,226.14,226.69,229.19,229.19,228.36,227.25,230.85,225.31,221.98,217.81,222.25,220.87,220.87,220.87,220.59,222.25,221.14,221.7,221.42,220.87,222.25,223.36,223.64,224.2,229.74,228.08,227.25,227.25,225.03,224.75,224.75,223.36,224.47,226.97,224.47,223.36,221.7,221.98,222.25,225.31,226.42,227.25,224.75,223.92,222.25,221.98,223.09,225.31,224.2,221.7,220.31,221.14,221.42,220.59,223.64,221.42,219.2,219.2,217.81,221.14,220.03,218.65,217.81,219.76,219.2,217.81,220.03,225.86,230.02,227.8,226.14,226.14,222.53,217.81,213.65,206.44,206.44,205.88,205.05,202.83,201.72,203.39,209.77,210.04,206.99,206.16,206.99,212.82,213.1,210.88,212.54,214.48,211.15,211.71,208.93,208.93,211.71,212.54,213.65,211.15,214.21,214.21,214.21,214.21,214.76,214.48,215.59,211.71,205.6,205.6,203.11,203.11,200.33,197.84,198.67,198.39,198.39,191.45,190.9,192.56,194.51,194.78,195.89,195.06,194.78,195.34,194.78,197.28,194.51,196.17,193.67,193.95,198.39,195.34,195.89,194.78,195.89,195.62,194.78,193.95,195.89,198.11,197.84,196.17,194.78,197.56,207.82,208.93,207.55,204.5,200.61,200.61,197.84,206.44,210.32,209.77,211.71,214.76,214.76,216.98,213.37,213.1,213.65,215.32,215.87,216.43,213.93,216.7,220.31,221.7,223.36,222.53,222.81,218.65,217.26,217.26,217.26,218.37,214.76,213.37,217.26,216.43,218.92,218.92,216.15,214.48,215.04,213.65,211.71,212.26,209.77,208.38,205.33,205.33,197.84,203.39,203.39,203.39,203.39,203.39,205.33,202.55,202.55,202.55,209.21,207.82,204.5,204.5,207.55,208.1,206.16,206.16,206.16,206.16,198.39,199.5,199.5,199.5,198.95,202.28,202.28,194.51,192.84,192.84,192.84,194.23,194.78,194.78,195.34,195.34,196.17,193.95,195.06,195.62,193.67,193.67,193.4,194.78,193.95,193.12,191.73,192.29,192.01,190.07,188.68,188.12,188.4,185.9,190.62,187.29,184.79,185.07,186.74,187.01,187.85,185.9,183.96,183.41,180.36,179.8,187.01,186.74,187.29,188.4,188.4,184.52,184.52,182.3,182.3,180.08,184.52,183.96,187.57,188.96,187.29,188.68,188.4,184.52,184.24,182.85,184.52,187.85,187.01,187.01,185.07,185.35,185.35,181.74,181.19,180.91,177.03,172.31,171.75,168.42,168.98,165.93,162.87,162.32,159.82,159.27,162.04,163.15,164.82,160.93,158.16,155.94,158.44,158.71,156.49,161.49,162.87,163.15,161.21,160.93,159.54,166.48,171.75,168.98,167.87,171.48,170.09,169.53,171.2,171.48,171.75,170.37,170.09,171.2,170.09,170.64,170.64,168.7,166.48,163.98,166.2,167.04,167.04,169.26,167.59,170.64,168.98,166.48,163.98,163.71,165.65,166.48,162.6,163.15,165.65,162.04,159.54,158.44,158.44,155.38,154.27,154.27,154.27,161.21,157.6,155.38,155.94,156.49,154.83,153.44,150.94,151.22,149.56,150.39,146.78,145.95,147.34,147.34,153.16,155.38,156.22,155.94,155.94,153.72,154.83,153.16,156.22,157.05,156.77,154.83,154,155.11,159.54,160.1,164.82,165.09,158.99,164.82,166.48,165.37,164.26,164.82,167.04,171.48,172.03,167.59,174.53,171.75,173.14,173.97,170.37,171.48,170.37,168.15,169.26,170.37,169.26,166.76,168.15,172.59,173.7,167.59,167.31,164.26,163.43,164.26,167.59,165.09,165.65,167.87,164.54,165.09,165.09,162.6,160.93,163.98,161.21,160.65,161.21,157.05,153.44,153.44,154,153.72,160.38,161.49,163.71,168.42,167.59,167.87,167.87,168.7,169.53,169.26,167.59,170.64,171.48,171.48,171.48,175.64,177.03,179.25,175.64,170.37,169.26,176.19,176.19,170.92,172.03,175.08,175.64,174.53,174.53,175.36,172.59,176.75,173.7,173.97,172.31,169.53,172.03,170.09,167.87,168.15,168.15,168.7,167.87,170.64,168.42,167.31,166.76,165.09,166.48,163.71,165.93,166.2,170.09,167.04,167.31,169.53,172.86,174.81,172.31,174.53,173.97,175.36,177.58,175.08,176.47,177.3,172.86,180.36,182.3,182.85,183.13,183.41,180.63,181.19,182.02,181.74,181.19,182.3,180.91,176.47,177.86,179.25,181.74,181.74,182.3,181.47,180.63,180.63,182.85,181.19,179.25,178.14,177.86,178.97,181.47,180.36,183.68,189.79,190.07,189.79,190.07,190.9,195.06,195.06,200.61,198.11,196.73,200.33,198.95,198.95,197,196.73,199.78,197,199.78,199.5,198.39,199.22,197.56,198.11,195.62,197.84,198.67,200.89,201.44,201.72,200.89,200.33,202.55,202.55,199.78,198.67,193.95,192.84,198.39,199.5,199.5,203.66,203.39,199.78,198.95,197,195.06,195.34,194.23,193.67,198.95,195.89,193.67,197.28,193.95,190.9,189.51,190.07,187.57,191.18,188.68,187.29,186.74,186.74,185.9,185.07,183.96,184.79,184.79,186.18,189.23,186.18,185.35,185.35,186.18,185.63,197,197.56,196.17,194.23,195.34,195.06,196.45,195.62,196.73,198.95,199.78,194.78,193.67,193.12,191.18,190.9,192.56,190.34,189.79,189.79,189.79,189.79,189.79,187.29,185.07,183.13,183.13,184.24,189.23,191.18,188.68,186.74,192.56,195.62,192.84,190.9,189.79,190.07,188.68,185.07,186.74,186.74,185.63,190.34,193.4,193.12,196.73,196.73,193.95,195.06,195.62,195.34,196.45,200.33,202,201.17,201.72,202,202,200.89,198.95,197.84,201.72,201.72,202,199.78,201.44,197.56,198.95,198.39,201.44,202.55,203.94,202,202.83,203.39,202.28,203.66,207.55,208.1,210.6,210.6,212.54,216.43,217.81,217.81,220.87,213.65,212.54,212.54,212.26,207.27,204.22,203.11,202.83,205.05,201.44,197,198.95,207.27,208.38,208.66,205.33,205.6,203.66,206.44,206.16,201.72,204.22,208.66,206.16,206.44,208.1,205.6,205.6,205.6,208.66,205.33,203.11,202,204.77,203.39,202.55,202.83,202.28,202,202.28,203.11,203.66,203.66,207.82,204.5,202.28,200.33,203.39,200.89,203.39,205.6,206.16,200.61,202,202,213.37,220.03,218.92,216.98,221.7,221.42,224.2,228.63,227.52,235.85,233.35,236.68,234.46,234.46,231.96,231.96,233.35,232.24,228.08,221.98,218.92,220.87,215.32,211.15,209.49,218.09,211.71,212.82,212.82,215.04,215.04,216.43,215.32,215.32,225.58,225.58,221.14,219.76,217.54,217.26,217.26,216.98,214.76,218.92,217.54,215.59,217.26,210.6,214.21,215.32,208.66,203.94,203.94,210.04,208.93,214.76,214.76,214.48,210.04,208.66,212.26,218.09,220.87,216.7,221.42,225.31,226.42,221.98,223.64,224.2,225.58,226.42,226.14,226.97,226.97,226.97,234.74,241.68,242.51,243.62,243.62,243.06,234.18,240.57,243.34,240.57,241.12,234.18,230.3,232.8,227.52,223.09,224.47,225.31,224.75,232.8,230.58,220.87,198.11,201.17,207.27,203.66,207.27,209.49,211.15,214.21,214.21,222.53,217.26,218.92,217.26,217.26,215.59,211.15,210.32,211.99,205.33,206.16,206.44,201.17,194.23,191.45,191.18,187.29,183.68,180.08,183.96,178.69,178.69,178.69,178.69,175.08,174.81,173.7,175.36,172.59,179.52,178.14,170.64,170.64,170.09,170.09,168.15,169.26,167.31,167.31,163.43,164.54,164.54,169.26,165.09,165.65,164.26,163.71,160.1,163.98,157.05,155.11,161.21,165.37,163.98,164.26,161.76,162.87,159.82,158.99,158.99,158.16,152.61,147.06,140.4,138.46,148.45,157.33,156.22,153.44,156.49,155.38,160.65,161.76,156.22,154,150.39,148.72,148.72,147.34,149,150.11,148.17,149.83,149.83,155.11,155.66,154.27,150.39,152.33,147.34,147.06,148.45,150.94,150.94,148.72,149,147.61,147.61,148.17,150.94,155.11,153.72,158.99,155.66,153.44,150.11,149.56,149,150.67,149,148.17,148.45,150.67,149,149,149,149,149,149,145.39,141.51,146.23,146.78,149.83,149,154.27,154.55,154.83,154.83,155.38,155.38,157.88,162.87,162.04,161.49,158.99,158.71,157.05,156.22,151.22,151.22,151.22,149.83,150.67,149,149,148.72,152.33,151.78,151.78,159.82,159.82,162.32,167.04,171.2,167.87,165.93,170.37,171.48,167.04,160.38,163.15,163.15,159.82,155.66,147.61,148.45,147.06,156.49,153.16,155.94,157.05,151.78,152.89,153.44,153.72,152.61,154.55,154.55,154.55,154.83,154.83,154,154,150.67,150.67,150.67,151.5,151.5,152.05,159.82,157.88,159.27,158.99,157.6,154.83,155.11,154.55,151.78,150.39,151.78,149.56,155.11,155.66,155.94,157.6,157.6,160.38,163.98,163.98,165.93,164.26,166.2,165.09,161.76,158.71,161.21,165.93,164.26,165.09,160.93,167.87,170.09,167.04,168.7,165.93,167.04,168.7,177.03,175.64,171.2,170.37,167.59,169.26,173.7,173.42,176.75,179.52,185.07,186.18,188.12,183.13,184.24,183.13,182.85,195.34,195.89,201.44,198.11,191.18,193.4,193.95,190.9,195.62,199.22,197,197.28,199.5,198.67,198.67,194.23,194.23,195.62,195.89,198.11,198.39,195.06,195.89,193.12,193.4,187.57,191.73,193.67,194.51,192.84,194.51,198.39,201.44,203.66,209.21,212.26,220.31,216.98,222.81,222.81,231.69,235.02,236.96,238.9,231.13,233.63,232.8,238.62,249.03,249.03,249.03,249.03,249.03,249.03,261.93,258.88,254.16,263.6,271.09,271.64,272.2,270.53,273.58,267.76,274.14,283.02,276.08,278.86,288.85,298.28,308.27,291.07,279.13,275.25,271.64,279.13,287.18,286.07,285.24,269.7,279.13,271.37,267.76,279.13,263.04,268.31,275.53,285.24,287.18,278.86,279.69,286.9,289.96,291.62,300.78,303.83,300.78,299.67,297.72,302.16,290.79,285.24,299.39,298.56,294.95,306.6,309.38,308.27,308.27,324.64,331.58,332.69,332.69,356.55,383.19,385.41,391.23,385.13,385.68,385.13,381.8,389.29,399.28,413.15,414.26,402.89,414.82,422.59,422.03,422.03,442.56,450.61,445.89,445.34,417.31,464.76,469.2,442.01,440.07,461.71,460.04,465.59,495.56,502.77,502.77,502.77,502.77,527.19,527.47,535.52,554.94,564.65,604.88,600.72,600.72,541.34,477.8,531.63,522.2,481.41,521.37,527.19,521.37,509.16,523.58,538.01,578.52,556.33,553.27,516.93,526.36,524.42,499.72,499.72,489.18,463.93,526.22,495.01,516.65,535.79,545.23,584.07,566.04,571.59,557.71,572.97,585.46,603.5,599.33,595.17,607.66,603.5,622.92,609.05,622.92,615.98,627.08,611.82,611.82,645.12,645.12,738.07,753.33,745.01,792.18,774.14,788.01,821.31,750.55,779.69,764.43,765.82,831.02,811.6,811.6,829.63,851.83,831.02,879.58,968.37,1000.28,1000.28,975.31,912.87,819.92,893.45,839.35,829.63,894.84,935.07,951.72,961.43,1005.83,982.24,980.85,860.16,944.78,994.73,942.01,896.23,926.75,872.64,793.56,858.77,882.35,821.31,769.98,771.37,790.79,706.16,729.74,775.53,707.55,707.55,677.03,718.65,722.81,749.17,692.29,704.77,610.43,578.52,574.36,728.36,664.54,665.93,682.57,639.57,640.95,638.18,664.54,708.93,743.62,761.65,761.65,745.01,686.74,751.94,781.08,713.1,713.1,725.58,738.07,713.1,721.42,724.2,695.06,693.67,708.93,749.17,747.78,747.78,746.39,720.03,690.9,689.51,703.39,700.61,724.2,760.27,767.2,792.18,792.18,792.18,749.17,756.1,745.01,765.82,765.82,765.82,754.72,745.01,726.97,726.97,695.06,643.73,643.73,582.69,597.95,604.88,586.85,620.14,595.17,597.95,591.01,615.98,671.48,643.73,624.31,635.41,609.05,604.88,559.1,523.58,526.91,551.89,571.59,577.14,571.59,546.06,528.02,540.23,546.34,508.05,492.51,525.53,473.64,475.31,496.95,531.91,536.07,542.45,557.71,523.86,514.71,518.87,506.1,518.59,488.07,486.96,476.42,482.8,496.67,494.17,514.98,496.39,501.66,509.71,509.71,495.84,502.5],"어플라이드 머티어리얼즈":[null,100,100,98.98,99.91,99.47,99.29,101.58,102.67,103.72,103.22,104.71,104.71,103.19,104.4,104.59,104.87,104.59,105.45,106.66,105.3,108.58,106.41,106.14,108.55,108.27,109.42,109.02,110.13,110.32,109.73,109.45,109.89,109.17,109.98,109.02,110.54,110.54,113.36,113.14,112.05,112.49,112.89,112.24,114.19,113.08,114.25,114.22,114.56,115.25,115.84,118.13,119.12,118.59,120.61,121.01,121.72,122.62,119.55,120.3,120.39,120.76,120.42,120.3,120.45,120.51,120.55,120.51,120.86,118.93,119.55,120.64,120.42,118.38,117.04,116.27,116.27,117.82,117.91,121.63,123.61,123.3,125.32,126.4,126.15,128.08,125.84,129.22,129.25,128.76,128.97,129.63,128.73,130.28,132.85,134.74,134.61,137.34,139.67,132.51,136.07,136.6,138.61,139.17,138.3,139.51,141,141,141.18,142.18,142.55,145.03,144.78,144.31,146.45,146.98,138.64,137.4,138.98,136.29,133.75,133.59,137.25,134.37,135.17,134.3,136.63,134.03,129.81,132.29,128.42,128.01,127.08,127.08,130.52,130.49,134.92,137,140.69,140.32,140.38,142.92,143.01,144.47,146.2,146.42,145.06,144.96,143.79,147.04,142.67,140.22,137.31,136.66,132.41,132.32,132.69,136.23,136.04,135.76,130.24,133.5,135.67,135.98,137.78,133.62,137.28,134.21,137.74,136.41,135.48,134.21,135.2,136.41,140.9,139.82,139.76,139.76,137.84,138.61,140.13,137.43,141.25,141.46,142.92,145.8,146.08,148.9,149.55,146.51,146.11,148.03,143.57,142.3,151.35,156.86,161.42,161.39,160.64,159.9,159.37,162.38,163.28,162.97,164.95,165.2,167.15,170.56,170.84,171.49,171.46,173.81,174.68,174.71,171.37,173.32,175.67,173.23,174.87,172.64,174.34,175.24,174.56,174.99,176.39,171.92,174.65,176.73,174.84,172.82,179.24,175.05,178.56,182.21,178.74,178.74,179.45,176.45,177.66,163.96,163.53,160.86,154.23,155.19,158.07,162.07,159.37,159.96,156.4,157.3,159,162.81,165.48,164.12,165.14,160.8,161.33,161.33,158.2,160.15,160.27,158.41,164.36,167.28,168.24,169.2,173.29,170,165.17,164.86,165.63,165.63,168.89,177.69,177.87,177.87,178.06,179.08,176.26,172.79,177.01,171.46,165.42,166.19,165.11,157.05,149.71,155.72,150.88,141.77,148.99,153.39,153.55,161.02,167.31,170.53,170.53,175.58,173.94,173.75,176.67,182.24,178.62,178.46,176.85,179.83,178.59,185.9,184.13,183.98,190.92,188.94,184.97,186.64,186.8,184.2,181.28,183.55,188.35,182.71,171.61,181.19,171.8,167.52,172.33,172.33,163.9,167.28,172.17,168.24,162.19,164.3,169.82,170.28,174.87,173.75,176.23,179.3,169.6,158.63,158.32,155.5,150.98,152.28,156.46,153.08,153.92,157.76,156.59,157.14,162.88,162.97,165.63,167.74,172.08,169.94,171.24,167.62,170.96,167.21,153.42,154.94,155.72,156,157.33,157.58,157.58,161.2,159.87,157.36,161.88,162.04,163.96,162.78,158.82,158.51,154.6,157.61,157.98,153.98,152.8,149.74,150.45,150.54,151.81,148.62,144.75,144.62,140.22,140.35,143.14,141.56,138.83,138.83,140.81,142.95,144.16,144.84,140.07,141.56,142.95,143.51,146.58,149.61,144.62,144.9,143.88,142.27,142.42,146.17,149.67,148.47,150.7,148.65,149.09,151.35,153.33,153.8,155.5,152.34,149.15,149.52,149.92,147.23,146.98,135.64,134.89,135.61,133.22,132.6,132.41,135.57,134.49,133.56,133.68,133.31,133.31,132.07,131.7,124.79,123.49,122.71,121.41,118.96,120.51,121.17,119.93,121.44,120.98,122.06,122.81,121.17,119.55,118.56,118.84,119.77,118.81,120.55,120.61,117.42,115.4,113.39,110.69,106.69,101.61,104.4,103.59,107.72,108.34,105.11,106.26,103.9,103.87,98.57,101.15,100.28,96.44,100.46,101.89,109.54,109.3,106.35,108.06,109.23,108.27,106.23,101.08,103.78,104.06,108.52,109.7,106.66,110.85,109.05,109.05,108.61,111.59,111.56,115,113.23,115.53,118.81,109.79,109.79,107.5,104.25,105.89,105.42,105.98,104.46,101.18,101.24,103.13,97.71,95.75,93.93,89.84,89.84,94.95,97.77,100.34,101.46,103.75,97.74,104.43,106.29,101.98,106.29,107.72,107.78,104.93,104.59,104.25,107.03,110.66,110.66,106.72,106.32,117.2,121.44,119.93,118.38,122.71,121.1,121.82,120.55,121.23,124.82,123.71,123.27,123.64,126.09,126.59,126.15,121.17,121.17,121.78,120.86,120.33,122.19,122.9,122.65,120.17,118.81,119.49,121.1,120.64,117.97,116.42,116.95,119.34,119.96,119.62,120.64,125.16,123.95,125.1,122.62,128.08,123.52,122.09,122.81,120.64,119.34,122.9,127.46,127.02,131.48,132.07,133.37,133,130.18,130.68,131.61,133.22,132.35,135.48,136.01,136.19,136.19,135.7,135.82,137.78,137.74,138.39,137.09,136.57,134.43,135.42,136.23,133.59,130.31,128.85,126.87,126.43,121.13,123.99,128.6,129.1,132.32,125.04,127.89,125.47,123.77,122.4,122.4,120.89,122,123.18,119.89,120.17,125.26,125.78,128.23,128.63,133.68,135.57,128.6,129.07,127.77,125.5,131.11,131.79,133.9,133.13,131.17,130.09,135.05,138.49,139.17,141.56,138.39,138.43,138.43,136.29,134.65,136.26,138.58,140.32,144.13,143.41,142.58,143.23,149.27,148.16,157.2,158.13,161.57,157.48,157.24,157.02,157.2,152.99,150.2,147.35,140.87,143.57,144.65,148.31,146.11,143.97,148.93,144.75,146.14,144.5,145.96,144.81,145.12,145.74,139.82,141.34,141.03,142.24,146.61,148.81,148.81,147.54,153.42,156.03,155.25,156.99,155.53,159.78,158.82,159.13,157.79,158.66,161.42,160.15,157.92,160.4,158.54,160.92,161.61,153.18,154.63,155,153.27,153.83,157.67,156.96,152.8,157.55,158.07,160.37,160.95,163.96,159.78,161.57,160.15,163.12,161.08,156.59,170.65,172.67,176.48,172.05,171.09,168.14,171.86,172.73,173.16,172.98,173.35,173.63,175.36,174.84,177.01,176.51,192.31,193.21,188.84,184.85,174.9,173.35,180.6,178.4,180.63,180.63,179.42,175.7,171.49,173.81,173.04,175.4,175.4,175.46,182.96,187.05,185.53,185.81,188.38,187.11,188.01,191.54,189.28,190.58,190.58,189.99,189.56,188.81,189.15,192.75,189.68,185.59,190.95,190.83,192.04,190.49,191.54,193.21,191.91,195.88,194.76,194.76,195.85,197.99,197.99,192.13,182.99,186.52,185.37,186.71,179.7,185.06,195.26,197.71,195.82,191.23,194.98,199.72,202.57,208.77,207.16,207.16,201.92,208.89,205.76,199.16,189.28,182.4,185.34,176.63,180.11,186.43,179.86,187.54,183.24,179.08,161.36,174.06,162.66,139.79,157.7,125.6,139.01,121.41,124.54,117.73,124.48,139.88,138.61,152.46,139.6,146.58,141.99,134.18,133.99,131.02,143.01,147.38,159.47,153.67,153.67,154.57,162.6,156.09,161.85,164.86,156.89,149.77,161.48,157.73,160.33,158.13,156.24,168.39,153.95,145.31,147.44,151.38,156.49,158.82,166.75,167.37,162.16,159.56,168.67,161.26,168.45,171.89,176.26,170.5,168.55,168.55,170.87,174.78,169.41,174.09,172.58,172.89,179.14,180.14,186.52,185.62,185.28,185.5,171.71,175.24,176.79,181.41,185.93,187.11,188.88,189.87,188.53,185.84,185.87,180.91,183.02,187.33,184.94,189.03,189.03,196.65,192.69,194.52,196.75,193.96,190.61,193.8,192.44,193.18,193.06,197.49,197.74,199.01,197.18,187.85,195.26,193.06,196,199.63,199.35,201.46,200.96,201.02,197.12,196.99,202.17,199.75,206.07,201.64,209.54,207.44,205.86,204.12,197.68,192.97,197.52,198.48,197.58,192.22,195.44,190.89,191.79,201.67,190.46,188.91,188.91,172.39,171.06,170.81,170.44,174.96,177.25,174.99,174.59,174,177.63,179.39,177.41,179.08,180.45,183.95,184.85,184.23,187.95,180.38,187.79,187.17,189.4,193.99,196.13,200.43,200.46,198.26,196.81,195.23,192.28,192.93,192.47,191.2,188.88,184.41,182.31,177.63,184.38,183.55,186.95,191.6,200.99,216.76,218.56,220.95,215.03,220.51,216.3,225.63,230.8,230.46,234.61,239.39,237.74,249.46,257.05,251.44,251.44,256.15,255.59,261.14,264.3,266.81,275.3,276.23,278.12,272.14,272.36,273.63,274.25,274.16,274.4,271.15,266.78,267.77,265.39,260.4,264.43,264.43,263,261.14,269.54,267.43,269.2,277.66,281.47,293.03,296.13,303.56,309.92,303.84,327.86,319.62,319.62,338.46,334.18,334.58,329.5,335.05,327.02,305.48,313.45,299.6,313.63,321.01,309.48,319.93,312.09,329.07,326.56,328.11,350.17,361.64,361.64,366.75,358.57,351.5,370.19,357.08,359.9,380.57,353.05,366.25,378.83,364.12,357.73,335.42,351.56,327.49,353.95,349.18,363.15,354.17,356,367.21,371.55,354.14,355.93,369.79,360.64,375.27,370.99,398.64,389.56,392.81,414.01,438.55,438.55,443.29,432.41,431.17,431.83,430.46,418.35,418.66,415.68,416.52,414.41,405.61,398.48,418.5,408.27,417.91,425.47,423.86,420.48,419.55,411.25,411.68,398.88,403.75,408.21,411.99,386.4,382.86,356,371.61,386.83,382.93,377.47,386.74,403.81,398.7,417.04,426.09,424.23,427.08,428.04,428.04,428.29,430.77,422.62,433.37,430.65,421.01,417.26,425.04,423.99,430.83,429.63,424.48,425.53,406.66,412.3,413.51,419.89,428.45,422.03,436.91,439.79,441.28,427.49,428.14,428.14,423.86,417.94,410.69,418.04,423.92,422.34,420.36,412.77,397.21,398.57,408.96,427.64,425.1,428.97,429.13,418.04,425.19,426.09,433.62,440.07,440.53,442.39,440.87,442.05,440.04,427.83,417.79,400.43,402.54,408.09,399.13,394.7,400.37,394.17,407.47,407.31,411.59,410.57,423.15,421.6,418.75,413.57,416.64,420.92,420.92,422.96,413.88,418.35,424.05,432.1,434.27,437.65,446.51,436.32,419.99,418.9,427.95,437.28,439.79,442.33,411.81,397.49,398.92,400.15,387.98,396.87,392.07,396.28,391.14,395.1,392.81,397.3,409.27,407.78,413.02,417.11,415.18,413.2,421.23,420.7,409.05,409.54,421.51,423.46,432.32,437.59,442.36,465.23,475.02,474,484.32,466.07,476.91,485.96,484.26,489.18,483.36,491.91,464.92,457.24,461.48,461.76,461.76,444.03,468.61,456.12,470,453.95,451.91,456.71,486.18,487.42,473.04,473.29,455.84,457.79,476.17,454.6,452.9,449.36,469.23,472.02,481.84,481.84,504.25,494.7,498.85,489.56,487.64,495.6,490.73,476.42,484.47,467.34,463.56,472.42,494.42,487.08,517.51,517.51,472.14,443.35,431.21,418.53,431.64,412.12,420.14,403.32,410.44,428.2,429.53,436.19,423.02,420.11,421.85,429.97,446.85,433.13,410.57,408.61,433.34,436.81,422.9,413.23,413.23,403.66,396.22,413.45,420.58,415.87,401.64,412.71,404.83,389.65,369.45,384.72,398.57,387.26,383.14,372.27,385.53,404.34,409.02,418.78,415.87,419.83,407.25,429.47,424.73,426.59,438.3,420.82,408.43,394.82,401.12,377.16,369.79,379.3,371.74,360.21,355,362.13,351.29,351.29,355.97,362.75,365.32,358.51,349.55,354.73,337.53,337.19,355.22,341.96,350.08,352.65,368.17,351.63,348.62,327.7,332.14,322.03,330.83,346.64,342.36,362.07,345.03,343.17,329.9,340.66,330.31,336.32,356.59,370.25,370.25,363.46,354.69,363.59,356.24,356.37,358.44,348.5,332.32,315.71,298.48,299.41,301.89,277.63,278.37,278.37,294.92,291.11,289.06,301.7,302.48,294.45,284.91,281.93,267.34,267.34,266.5,268.24,281.22,282.58,274.62,274.96,276.05,284.07,292.75,288.63,304.4,316.8,321.78,315.06,312.98,306.51,320.61,325.88,328.42,329.72,325.35,337.81,344.16,339.7,334.15,308.83,325.53,327.02,342.05,340.19,336.19,328.48,335.51,324.23,312.4,315.87,314.47,325.38,306.17,299.16,292.9,291.51,284.51,282.74,282.74,279.8,284.91,290.64,299.07,298.42,280.11,280.88,275.55,275.4,278.03,273.07,269.88,263.53,261.2,257.02,260.77,266.5,261.61,253.89,267.28,277.07,276.48,273.07,255.97,245.4,236.44,235.54,246.11,231.86,230.59,233.13,239.42,243.76,255.41,263.22,271.24,273.13,268.17,278.03,273.6,278.25,271.96,267.43,284.16,294.52,302.01,292.47,324.73,342.52,333.47,342.3,322.96,323.68,324.45,325.81,331.7,333.65,333.65,327.92,320.64,319.96,339.63,331.61,330.68,329.81,324.48,328.82,336.57,332.63,338.92,346.67,339.76,324.02,324.54,322.25,320.73,328.17,302.45,301.27,301.27,295.44,292,301.02,301.77,301.77,299.75,307.75,303.44,323.12,330,334.8,341.06,341.49,340.78,340.78,339.05,339.94,328.97,339.79,353.77,350.14,353.11,358.17,348.62,335.3,345.49,368.79,385.06,371.8,364.7,373.47,359.31,359.71,355.66,361.11,367.03,370.19,357.58,357.73,357.73,344.84,342.14,349.89,344.93,347.29,359.93,363.37,367.06,368.64,367.34,360.61,367.68,362.69,354.48,358.97,372.92,367.15,380.63,379.92,384.38,373.1,368.33,380.48,370.41,368.36,360.71,371.4,378.4,380.63,379.05,372.23,363.56,354.66,354.66,361.02,360.64,350.67,351.63,349.86,346.42,344.81,341.93,354.48,351.6,352.06,342.76,341.83,346.08,350.26,350.02,347.57,351.07,348.47,359.65,358.69,352.77,357.64,357.79,359.75,375.3,374.71,389.53,402.6,393.4,392.16,385.78,377.22,404.31,421.63,421.63,423.21,413.08,417.82,417.2,414.41,415.06,418.38,422.06,421.82,433.87,439.39,437.47,434.18,430.52,430.52,429.25,423.52,430.49,421.66,433.22,454.14,446.33,446.95,447.91,450.79,450.79,440.84,435.02,432.51,435.57,426.28,430.4,442.05,442.33,450.88,447.82,439.36,415.37,422.68,428.73,434.03,430.8,452.87,470.81,469.76,472.98,456.55,458.04,451.38,466.01,458.66,449.83,448.13,430.21,439.7,434.09,428.42,426.37,442.08,461.02,458.17,458.63,441.65,447.35,450.64,464.77,467.77,473.38,477.19,477.19,476.01,474.68,459.34,457.17,454.63,446.14,448.03,448,428.42,434.68,426.74,424.45,418.93,421.97,423.27,415.49,418.53,428.32,429.04,432.32,423.68,431.67,431.61,434.74,434.3,438.18,440.59,449.33,437.37,436.94,442.27,438.33,416.58,415.62,415.96,418.04,403.19,405.45,406.88,406.04,410.13,419.24,429.22,433.06,434.96,439.23,446.95,443.66,466.94,464.02,477.47,481.47,479.73,460.46,472.79,462.5,463.22,463.22,465.88,467.34,458.82,462.84,464.15,469.76,459.47,452.9,448.4,459.84,457.76,480.76,487.2,486.49,501.21,501.86,496.93,503.04,486.27,500.12,502.17,502.17,509.08,508.86,505.48,502.23,478.37,469.32,462.69,461.73,469.66,468.02,464.24,470.87,468.7,468.7,476.48,475.27,496.87,520.42,521.54,517.66,539.63,534.96,517.2,522.09,515.15,509.14,517.42,521.17,530.18,522.78,529.59,538.86,575.89,574.96,558.75,576.98,581.53,618.44,618.44,586.12,589.8,618.93,610.97,630.77,628.63,612.15,624.79,651.53,649.18,642.67,657.48,658.85,637,624.02,635.08,621.51,622.09,615.59,622.03,623.92,635.45,653.24,651.53,645.99,640.44,644.56,639.08,639.08,646.7,638.7,642.64,630.28,644.1,647.78,652.03,648.44,659.99,644.13,637.37,649.15,619.43,602.17,588.07,587.11,598.82,607.56,612.02,630.24,636.07,615.59,601.15,613.29,632.44,647.23,642.45,642.58,639.39,649.92,640.32,650.2,673.97,663.25,657.2,681.59,681.13,676.01,675.4,684.51,684.51,685.84,678.8,671.03,666.5,663.81,657.64,692.19,687.17,687.11,707.03,712.64,736.44,736.13,734.52,752.59,767.99,767.99,743.69,729.5,712.24,725.97,719.46,720.58,731.3,735.7,746.39,753.98,753.98,751.75,763.22,779.27,790.11,747.63,754.26,760.92,761.82,681.96,674.47,651.56,692.5,680.66,640.01,626.96,639.82,637.03,609.67,657.58,608.3,563.4,563.65,568.05,553.18,590.49,592.44,598.36,622.25,624.82,656.43,644.25,653.67,638.86,648.03,620.39,628.04,608.09,606.66,597.74,598.02,611.28,611.28,568.24,565.17,558.54,541.52,550.2,551.75,576.2,567.74,584.04,581.28,584.41,576.82,609.58,595.48,601.3,609.79,611.43,649.55,635.02,626.12,611.09,623.33,618.5,625.88,620.17,622.5,635.45,632.04,635.45,662.81,591.94,572.02,567.83,577.5,571.61,567.09,566.16,569.41,578,574.34,589.15,574.22,562.69,568.27,563.43,577.87,581.1,601.46,595.07,584.32,578.28,566.44,576.39,523.33,529.07,524.67,528.32,544.62,541.93,540.9,536.72,530.9,530.9,541.4,567.93,567.59,561.39,533.1,536.16,532.57,521.13,530.31,523.95,524.79,524.98,527.86,512.71,500.28,506.94,518.93,521.75,521.75,519.21,516.98,507.1,503.97,507.81,526.99,549.98,551.04,548.47,548.47,531.92,529.47,538.12,552.77,577.87,595.13,595.13,597.68,605.86,590.95,578.71,540.97,535.64,543.17,563.12,558.88,554.07,553.33,559.87,566.47,557.79,569.14,567.71,560.55,571.03,524.33,524.33,533,539.39,545.43,532.94,522.37,512.98,522.19,485.4,489.84,471.43,473.72,481.31,469.6,482.43,464.8,455.5,461.92,464.67,482.37,481.75,475.7,478.65,478.4,471.4,480.17,476.11,466.94,457.64,449.52,449.71,451.38,457.86,419.93,393.4,411.68,399.63,463.99,428.39,449.15,447.88,450.73,428.23,425.97,425.97,420.08,428.57,444.93,465.35,469.63,467.28,463.43,467.03,461.61,480.63,479.11,474.22,482.83,483.42,482.21,520.58,536.19,539.63,541.52,513.08,514.22,513.57,502.73,497.43,488.1,488.1,501.49,500.74,494.21,485.75,487.36,501.21,501.8,508.8,516.7,526.15,538.49,535.45,542.3,528.63,547.1,539.48,535.61,535.61,525.13,532.88,558.35,567.31,568.7,567.74,567.31,569.45,588.81,592.04,592.04,591.2,604.25,605.48,613.67,613.36,610.78,617.57,603.69,596.59,590.15,596.87,579.92,579.52,582.96,575.43,589.62,583.85,586.89,557.98,557.76,566.53,555.16,552.03,567.55,572.89,571.37,583.98,588.88,583.33,501.27,506.76,502.7,498.79,495.32,503.53,501.98,509.79,509.42,512.15,498.17,498.17,488.29,484.2,490.36,504.34,502.17,506.66,506.41,527.27,519.99,529.69,537.77,552,588.04,589.09,621.38,622.47,624.23,618.53,631.92,635.11,634.46,674.74,692.87,674.09,693.86,655.59,674.03,682.68,650.6,680.14,676.14,705.24,705.67,697.21,706.94,700.34,683.48,708,708.86,716.86,705.42,730.55,720.64,722.34,736.63,713.33,746.48,723.68,712.95,728.48,708.61,715,691.76,700.37,708.74,697.61,728.63,682.46,694.17,715.56,751.35,774.62,774.62,781.69,789.43,822.22,832.44,834.96,830.49,830.99,827.83,852.65,837.03,803.25,809.64,802.11,769.35,785.56,794.58,802.63,806.41,808.12,808.12,811.59,815.15,805.61,796.37,833.19,881.07,917.29,905.48,872.76,933.31,952.09,944.75,935.51,988.78,1013.36,1013.36,986.15,1007.87,987.88,999.01,989.96,1031.02,1043.54,1057.76,998.82,1017.66,987.51,922.22,942.02,999.41,1024.39,1019.74,1053.24,1017.63,1099.81,1099.81,1112.89,1144.41,1146.05,1163.25,1157.58,1171.15,1223.89,1164.3,1153.7,1153.33,1088.69,1108.65,1073.85,1006.32,1050.33,1071.83,1087.91,1045.15,1058.35,1072.76,1092.22,1082.96,1106.94,1106.48,1121.13,1158.94,1144.53,1049.12,1044.84,1001.3,1059.16,1096.37,1079.86,1079.86,1092.72,1097.95,1195.29,1232.75,1237.96,1226.31,1226.03,1221.75,1208.24,1230.06,1213.57,1221.97,1250.33,1251.66,1292.35,1254.6,1181,1185.59,1222.47,1205.7,1212.83,1273.07,1328.23,1272.51,1349.36,1374.71,1336.23,1352.99,1365.23,1353.02,1281.59,1260.95,1322.75,1324.33,1339.2,1339.2,1409.64,1389.06,1393.49,1394.67,1419.8,1518.59,1551.81,1554.69,1403.81,1525.16,1546.98,1540.16,1712.55,1757.82,1815.25,1760.86,1837.37,1912.33,1912.33,1983.82,1815.56,1825.13,2070.03,1942.49,2152.59,2240.47,2017.07,1868.73,1868.73,1836.97,1718.31,1767.9,1824.17,1867.06,1783.05,1845.99,1795.57,1738.24,1641.34,1629.07,1749.46,1716.52,1744.03,1661.76,1601.77,1476.48,1352.49,1554.91,1573.19,1605.86,1693.9,1655.53,1634.58,1670.72,1617.97,1628.79,1698.64,1656.46,1571.68,1658.85,1593.83,1537.56,1537.68,1525.63,1500.43,1487.57,1486.71,1494.76,1430.65,1420.48,1369.23,1358.72,1350.82,1409.08,1409.08,1465.11,1452.9,1406.91,1414.6,1314.56,1305.14,1287.2,1293.46,1377.66,1438.61,1464.08,1470.03,1469.63,1502.94,1508.4,1586.64,1584.69,1640.22,1673.5,1680.45,1643.23,1613.42,1579.08,1571.21,1541.77,1438.61,1384.04,1332.54,1268.33,1280.17,1254.97,1267.25,1163.87,1169.01,1201.08,1226.93,1289.12,1306.66,1208.83,1160.61,1183.51,1144.72,989.31,1031.05,1148.28,1154.42,1224.29,1180.51,1148.13,1085.37,1082.21,1091.73,1050.29,937.81,1074.9,1003.28,964.3,964.3,997.95,1027.67,1070.84,1026.43,1066.25,996.59,967.03,980.42,1010.16,920.05,960.24,921.2,899.07,944.84,1011.99,1017.23,984.66,929.5,936.23,921.97,921.97,942.02,923.58],"테슬라":[null,100,100,101.54,106.22,106.11,107.17,108.23,107.57,107.51,107.44,111.26,111.26,110.24,111.54,114.07,114.53,116.49,119.15,119.08,118.17,118.37,117.29,117.9,116.64,117.72,117.61,120.63,120.49,122.64,125.98,125.99,131.31,131.49,130.92,125.86,127.39,127.39,129.81,127.99,119.8,120.27,115.23,116.99,117,117.22,117.73,117.56,116.33,115.53,114.61,114.04,115.2,120.74,119.67,122.63,122.37,122.57,117.31,119.34,119.23,123.15,126.45,129.84,129.8,130.06,130.24,139.7,142.12,138.05,139.78,141.58,146.19,144.47,138.91,142.26,142.26,141.06,140.51,142.97,141.56,143.01,144.15,146.84,145.15,144.43,146.97,151.07,149.23,145.55,138.27,144.3,143.75,150.34,152.19,151.2,152,147.82,148.35,143.25,146.5,145.46,145.23,142.2,145.17,148.27,152.15,152.15,156.82,159.58,159.28,159.04,162.53,165.12,168.3,173.15,167.21,168.01,175.93,178.14,175.65,173.8,173.05,174.2,176.14,179.05,179.44,176.65,169.58,173.73,168.82,169.22,165.01,165.01,153.07,144.52,146.58,147.9,153.13,154.2,151.35,153.39,149.55,153.61,152.21,154.39,153.68,160.29,158.92,160.91,156.52,156.8,151.37,149.55,152.51,162.43,167.02,166.21,170.91,170.12,166.32,167.47,170.25,169.56,169.83,164.69,162.6,158.11,159.74,165.08,165.16,162.88,161.76,162.55,165.28,166.55,166.32,166.32,163.6,161.23,164.07,160.7,170.2,169.76,171.38,176.72,177.74,180.17,175.53,174.98,171.5,164.3,161.44,161.57,159.56,158.92,159.62,159.82,162.92,166.13,166.28,167.01,160.48,166.4,165.94,166.45,166.4,164.07,166.48,168.3,164.64,161.5,157.71,157.86,152.48,152.64,150.16,149.79,155.15,150.26,140.04,143.24,141.69,143.22,142.44,141.79,141.79,147.6,144.46,145.68,146.24,147.43,144.48,148.72,146.29,146.29,147.67,148.26,148.6,143.92,144.53,143.45,142.82,142.12,146.6,145.65,147.47,153.92,159.59,158.66,158.12,160.72,158.58,154.94,153.95,155.21,152.18,152.18,148.48,145.84,147.58,145.7,150,148.46,147.23,148.15,157.43,156.16,156.68,158.15,157.34,157.34,159.14,162.46,161.25,163.8,164.52,165.09,161.87,158,160.44,163.57,161.83,165.81,163.44,160.86,155.89,156.29,161.45,147.52,145.27,147.75,151.46,150.83,156.33,157,157,156.66,155.97,162,164.75,167.26,164.25,160.54,154.86,156.83,156,153.59,155.51,154.01,153.1,161.69,159.97,152.85,152.37,150.38,146.74,145.33,148.13,144.65,141.11,142.35,130.65,120.63,124.54,124.54,118.15,125.2,134.28,143.07,140.06,135.55,142.59,140.83,137.62,140.55,136.28,134.63,137.28,140.43,135.82,132.61,132.65,131.35,133.6,137.62,137.54,140.35,140.93,133.11,137.62,141.69,141.31,143.6,142.74,140.89,136.63,132.99,134.06,133.16,129.54,133.13,128.7,130.6,130.02,130.49,130.49,132.79,136.52,133.24,136.56,138.86,136.24,149.52,147.92,148.65,155.41,160.41,161.35,167.4,167.61,173.54,164.98,169.51,162.62,156.13,155.84,160.04,161.21,163.76,160.49,156.8,145.47,145.47,144.68,144.56,149.05,150.91,149.26,148.21,149.22,145.12,151.01,151.55,149.86,146.75,141.89,139.19,144.48,143.5,139.07,135.79,139.52,140.78,163.57,162.93,160.04,177.63,173.31,164.94,166.36,166.79,162.68,158.5,156.98,142.96,144.34,150.64,150.52,149.8,151.07,149.41,145.94,142.73,141.86,141.17,141.17,135.22,131.38,131.48,123.19,133.6,130.77,135.96,135.46,138.14,137.98,133.35,139.93,139.61,139.97,140.24,140.85,144.87,143.91,123.9,145.4,140.87,137.96,131.89,122.58,117.25,122.98,120.21,118.04,121.1,121.48,129.44,127.18,123.5,121.67,122.12,137.65,135.01,147.34,154.85,156.7,154.38,157.85,161.11,162.11,159.76,159.61,162.93,164.44,164.03,155.03,158.51,160.98,163.06,165.81,165.41,162.61,158.26,158.26,152.48,161.92,160.94,162.79,159.66,164.01,167.76,168.33,168.33,169.9,167.52,170.88,171.63,171.56,176.33,171.14,163.05,157.72,155.82,147.59,149.64,138.23,138.23,152.6,147.94,156.24,155.74,145.13,140.56,148.67,156.75,156.93,158.42,161.43,162.51,156.49,161.18,161.94,162.53,141.45,141.45,139.88,134.58,136.42,139.01,138.7,139.2,144.49,143.68,146.1,146.42,150.38,148.45,143.9,143.1,146.4,145.92,144.21,142.15,144.08,144.08,143.03,141.59,136.29,137.91,139.81,139.39,147.29,149.69,137.95,133.54,129.41,129.27,129.44,132.97,136.14,132.6,135.22,135.69,128.89,126.11,125.17,128.04,128.23,123.79,121.87,125.31,128.61,130.39,130.97,135.33,133.78,136.56,125.31,128.67,127.85,127.43,129.19,125.61,125.27,124.66,127.92,126.93,127.88,127.88,122.96,123.5,121.04,115.88,110.04,113,111.7,109.51,114.23,119.35,119.49,115.62,114.58,113.24,112.09,106.23,108.71,108.55,106.85,98.76,96.1,95.97,90.19,91.48,89.21,89.21,88.31,88.85,88.08,86.65,83.75,90.6,92,96.38,95.7,99.62,101.6,97.93,100.1,100.58,105.31,105.17,105.96,102.78,103.82,104.66,102.84,102.61,104.28,104.57,106.31,105.08,109.93,109.93,109.08,107.79,107.66,111.81,111.66,114.69,118.63,118.11,119.27,118.65,120.82,119.65,121.75,123.96,107.08,106.72,110.33,113.37,113.07,109.43,109.66,106.85,107.98,109.23,111.52,109.98,107.17,109.97,102.78,100.91,102.92,106.15,105.7,103.34,103.96,98.93,100.61,100.18,100.89,103.75,105.58,105.58,105.3,103.27,107.44,106.44,108.47,110.23,115.63,115.06,114.75,113.63,114.55,113.95,115.4,112.6,112.89,104.46,107.02,113.51,113.31,112.72,114.51,113.78,109.05,108.3,111.25,112.34,114.43,114.53,116,120.25,120.68,121.55,122.59,120.24,118.63,119.6,119.18,140.24,153.55,153.36,147.98,147.41,147.37,146.62,148.57,148.45,152.83,157.02,157.77,161.49,163.76,161.97,163.48,164.8,163.78,168.24,164.83,166.05,155.85,157.4,153.92,155.03,155.03,154.4,156.71,157.33,155.85,154.6,157.19,158.89,163.25,165.05,168.32,167.71,178.53,177.36,183.98,189.08,189.8,196.18,199,199,201.67,201.4,194.07,195.76,201.35,207.31,211.31,219.5,230.31,225.25,223.76,245.62,251.73,242.64,240.3,238.9,238.9,256.07,266.54,267.77,264.32,261.14,265.29,271.88,299.88,304.45,365.01,415.12,343.82,350.49,350.07,360.93,362.38,359.07,376.25,374.39,374.39,401.7,429.32,420.89,421.64,390.19,374.33,364.45,317.75,312.6,347.99,348.87,350.74,339.06,329.21,284.52,301.99,296.8,262.32,255.8,208.28,201.32,169.04,200.12,200.07,203.23,236.32,252.35,247.16,240.7,234.98,245.22,225.35,212.68,224.63,241.58,255.25,256.84,268.15,268.15,304.62,332.21,341.54,348.73,352.8,349.27,321.36,342.6,330.21,339.35,373.79,359.92,374.61,365.89,328.2,356.21,359.5,366.22,365.03,383.46,379.66,378.78,370.14,375.93,373.99,380.75,378.12,381.66,387.29,382.27,382.27,383.2,383.84,377.09,390.75,420.28,412.54,413.2,404.5,414.46,444.53,440.2,479.69,455.26,437.68,463.71,459.61,464.13,469.82,468.39,465.31,468.8,449.65,461.41,449.13,472.34,505.32,523.95,565.61,565.61,641.86,650.41,639.19,652.48,722.85,700.58,709.81,723.48,702.25,702.34,768.87,733.94,745.16,708.07,663.11,720.48,690.95,701.53,696.1,669.55,694.93,695.87,694.94,697.08,679.82,663.84,643.17,727.58,758.58,772.48,859.02,883.1,879.09,936.79,959.32,942.58,946.86,1007.61,1047.66,1035.8,1165.99,1111.54,1046.77,952.31,978.8,978.8,772.64,857.04,868.88,872.1,981.84,1052.37,1033.65,990.76,1034.56,1051.5,992.63,889.98,907.37,953.11,985.54,980.56,1003.81,1048.62,971.24,996.02,968.65,995.13,996.58,1015.49,1034.91,1045.09,1079.37,1050.31,1028.76,1008.07,987.27,988.91,996.28,984.21,983.39,993.68,950.02,961.28,907.95,937.13,991.86,985.02,1025.06,1006.01,985.68,960.18,976.02,963.45,955.82,954.86,1033.3,1138.66,1168.21,1145.61,1221.04,1299.5,1343.07,1343.07,1370.58,1328.09,1368.24,1330.95,1388.41,1401.66,1501.61,1520.61,1414.39,1467.24,1427.28,1497.1,1481.7,1457.18,1534.7,1626.19,1520.57,1498.29,1511.49,1548.43,1548.43,1552.93,1558.31,1625.67,1651.15,1707.54,1720.04,1768.87,1909.4,2059.1,1898.05,1987.55,1999.18,1977.16,1933.08,1933.08,1976.11,1989.92,1977.14,1981,2060.93,2066.29,2021.99,1954.77,1856.73,1965.02,2042.19,1999.84,1988.84,1994.08,2020.26,1987.6,1883.15,1899.15,1909.59,1909.59,1863.03,1867.54,1842.34,1828.12,1671.81,1635.17,1736.21,1596.28,1580.56,1681.01,1606.16,1528.38,1454.07,1399.11,1317.33,1576.07,1563.15,1636.95,1623.22,1656.46,1583.79,1642.12,1528.29,1532.29,1567.69,1549.35,1474.73,1498.41,1447.68,1430.32,1487.25,1562.85,1548.39,1548.39,1616.95,1618.28,1569.96,1599.98,1584.12,1642.52,1783.71,1713.3,1728.79,1730.97,1672.12,1682.32,1741.12,1683.96,1706.68,1727.27,1648.98,1624.78,1584.07,1659.97,1602.56,1576.11,1569.89,1552.58,1573.24,1471.85,1444.15,1380.25,1337.66,1379.9,1349.69,1352.12,1318.41,1372.97,1359.17,1418.97,1414.88,1448.66,1476.09,1462.91,1462.91,1459.82,1415.88,1340.35,1401.68,1415.91,1412.3,1401.05,1427.58,1427.04,1445.29,1402.41,1415.3,1442.74,1458.44,1452.64,1459.38,1536.27,1590.67,1572.07,1611.49,1592.87,1590.39,1586.22,1588.52,1588.52,1543.31,1508.38,1527.47,1537.16,1604.43,1564.28,1528.8,1522.3,1507.37,1512.05,1545.46,1533.27,1519.16,1505.41,1538.72,1508.68,1513.83,1584.89,1607.94,1660.51,1660.68,1663.44,1672.12,1635.78,1670.08,1661.26,1656.18,1689.95,1678.06,1605.53,1557.65,1612.12,1575.81,1591.7,1652.63,1657.75,1664.09,1640.6,1665.78,1710.21,1721.47,1717.65,1713.67,1716.43,1716.43,1761.71,1763.93,1766.25,1722.75,1738.5,1741.99,1768.52,1771.23,1777.08,1708.48,1730.03,1759.42,1763.4,1811.95,1851.65,1819.36,1828.14,1814.5,1813.89,1828.65,1826.45,1831.51,1856.92,1837.92,1853.01,1885.25,1897.8,1914.74,1972.55,2035.92,2022.25,2025.83,2091.82,2128.5,2398.01,2382.96,2428.42,2520.1,2606.58,2827.9,2742.29,2840.24,2877.79,2859.49,2721.09,2394.82,2498.83,2488.44,2418.04,2371.17,2467.9,2548.11,2565.35,2660.54,2706.89,2594.95,2611.26,2611.26,2531.52,2660.37,2678.55,2562.12,2537.79,2374.87,2360.92,2460.92,2501.19,2348.73,2379.69,2261.24,2242.76,2283.66,2168.84,2182.06,2105.71,2196.01,2360.59,2496.61,2496.61,2559.64,2546.84,2541.51,2504.42,2472.69,2807.29,2689.85,2546.02,2491.23,2402.92,2475.83,2490.52,2588.38,2413.68,2455.92,2455.92,2411.23,2329.66,2331.11,2208.57,2176.05,2148.91,2193.39,1939.96,1980.32,2191.77,2178.97,2119.1,2085.12,2160.42,2123.03,2157.33,2180.73,2116.5,2012.26,2049.14,2158.34,2160.58,2050.52,2005.19,2005.19,1922.25,1787.73,1873.67,1894.96,2036.67,2022.49,2058.8,1963.8,1961.46,1882.59,1928.96,2009.85,1961.49,1860.99,1793.18,1876.29,1966,2039.4,2118.47,2155.37,2325.75,2337.76,2372.41,2364.73,2554.73,2572.82,2559.76,2521.41,2537.76,2680.17,2553.37,2446.91,2473.82,2399.48,2283.52,2309.3,2392.18,2304.74,2304.74,2349.88,2405.7,2286.49,2360.38,2351.65,2335.21,2050.68,2062.59,2053.23,2037.44,2112.73,2127.5,2228.98,2043.33,2025.48,1841.71,1871.96,1717.44,1703.4,1800.72,1694.91,1782.04,1660.84,1659.93,1553.42,1579.16,1469.79,1541.49,1655.97,1777.41,1777.41,1774.21,1732.35,1813.37,1646.19,1672.61,1676.87,1697.79,1682.62,1630.14,1514.37,1550.54,1635.55,1495.86,1521.55,1521.55,1663.88,1657.21,1650.08,1724.74,1719.22,1633.18,1603.89,1575.69,1595.28,1595.28,1636.01,1626.66,1716.58,1760.24,1644.98,1636.04,1663.91,1672.84,1685.15,1688.52,1723.5,1737.33,1907.25,1911.02,1884.27,1817.07,1929.1,1971.78,2085.85,2086.74,2109.97,2157.78,2166.46,2022.81,2038.63,1988.86,2066.24,2012,2106.06,2171.28,2151.93,2133.91,2126,2082.46,2035.05,2080.96,2085.47,2078.27,2022.25,1999.3,1949.32,1934.65,1945.53,1896.74,1896.74,1926.3,1991.44,2030.46,2103.61,2136.88,2050.61,2124.18,2132.18,2129.37,2169.52,2167.13,2111.47,2025.76,1932.68,1937.46,1986.1,2020.29,1882.7,1861.93,1701.53,1750.95,1690.37,1671.56,1565.84,1565.07,1519.72,1524.92,1556.37,1438.93,1539.73,1545.63,1558.61,1455,1505.26,1482.87,1561.28,1576.86,1580.02,1604.1,1597.22,1599.19,1509.06,1511.37,1456.34,1383.41,1342.83,1246.6,1338.76,1375.61,1340.38,1364.73,1312.09,1285.76,1264.85,1178.37,1192.69,1285.97,1285.97,1283.59,1284.01,1269.34,1366.7,1366.7,1367.82,1280.71,1262.25,1221.68,1217.46,1256.84,1178.01,1129.79,1100.66,1106.77,1054.54,1052.01,967.29,965.67,879.9,864.45,864.45,765.83,791.17,855.12,864.66,864.66,758.81,797.7,774.53,793.63,840.73,834.27,864.94,867.33,859.19,859.19,923,903.97,892.67,936.54,1009.06,1010.04,1013.83,1125.02,1248.77,1169.87,1215.92,1273.41,1321.56,1333.57,1367.12,1381.51,1412.96,1455.29,1382.07,1366.28,1468.83,1503.86,1418.22,1462.23,1462.23,1385.44,1409.94,1418.43,1382,1457.46,1443.98,1423.35,1340.03,1388.39,1360.45,1317.63,1277.55,1213.81,1217.46,1224.76,1286.4,1266.67,1292.5,1264.43,1286.33,1386.92,1341.78,1349.29,1336.59,1346.41,1328.02,1360.94,1370.77,1456.27,1367.19,1351.82,1302.26,1299.03,1299.03,1295.17,1311.17,1267.3,1304.93,1298.61,1312.93,1293.77,1267.65,1144.11,1158.78,1141.02,1127.83,1079.25,1124.46,1153.38,1135.97,1125.3,1127.4,1131.55,1193.74,1205.88,1187.35,1183.07,1207.92,1179.14,1167.7,1168.89,1220.41,1241.68,1264.5,1325.78,1304.02,1283.87,1294.89,1355.96,1355.96,1412.05,1431.49,1456.69,1501.97,1527.52,1553.49,1576.37,1648.6,1715.57,1753.69,1816.02,1802.54,1796.29,1828.86,1828.86,1926.51,1821.28,1857.43,1801.21,1692.05,1756.35,1798.68,1807.52,1837.5,1964.2,1964.2,1982.87,1941.18,1926.37,1892.53,1893.79,1909.24,1950.72,1975.15,2038.33,2059.1,2044.5,1845.43,1825.21,1888.67,1862.14,1855.61,1794.96,1870.28,1877.23,1832.58,1783.73,1820.3,1781.97,1765.06,1752.77,1700.06,1722.17,1703.29,1683,1635.27,1583.6,1538.82,1512.64,1623.47,1636.88,1662.64,1614.77,1674.79,1676.4,1805.28,1803.31,1811.6,1719.85,1719.85,1800.44,1768.36,1765.34,1744.35,1920.4,1877.58,1904.39,1937.67,1926.08,1862.14,1870.7,1843.25,1794.89,1718.94,1733.75,1713.6,1688.19,1729.47,1756.42,1766.11,1730.52,1833.22,1825.42,1828.79,1822.76,1850.48,1846.06,1817.14,1762.74,1782.4,1788.92,1703.5,1545.07,1488.07,1488.7,1519.87,1491.09,1444.34,1455.15,1385.37,1409.8,1443.63,1533.83,1544.01,1539.17,1559.6,1559.1,1473.96,1506.74,1570.34,1666.5,1704.62,1639.69,1644.67,1653.8,1693.11,1644.04,1644.04,1652.74,1657.17,1731.85,1713.74,1685.24,1676.47,1653.66,1675.7,1680.26,1703.21,1711.64,1682.86,1663.69,1679.7,1762.25,1779.45,1769.48,1805.56,1734.8,1786.47,1772.71,1772.71,1801.28,1835.18,1777.2,1744.21,1743.79,1673.8,1670.15,1667.06,1687.84,1649.31,1642.15,1594.97,1536.5,1536.5,1543.66,1513.06,1487.29,1489.47,1465.67,1468.06,1458.87,1281.97,1286.33,1340.24,1344.87,1314.68,1325.71,1319.04,1270.95,1299.31,1316.72,1330.62,1358.77,1320.58,1291.73,1324.65,1407.06,1403.55,1403.55,1360.1,1367.19,1385.72,1347.54,1399.69,1402.01,1418.22,1417.1,1422.43,1320.65,1268.71,1239.22,1254.04,1230.8,1247.86,1246.24,1189.67,1140.67,1148.18,1219.99,1202.58,1233.05,1213.11,1199.14,1211.78,1247.16,1262.32,1233.96,1233.96,1229.96,1169.66,1181.95,1201.11,1157.52,1214.24,1241.61,1205.67,1225.61,1200.69,1133.51,1102.84,1091.18,1052.44,1032.22,997.12,1015.58,1138.07,1194.58,1181.31,1362.14,1286.54,1263.44,1263.58,1271.87,1296.93,1248.14,1226.45,1207.15,1182.58,1206.58,1246.31,1221.33,1227.29,1245.68,1228.06,1309.84,1264.28,1219.57,1258.18,1258.18,1240.7,1236.77,1255.02,1250.04,1237.47,1226.8,1228.41,1249.05,1245.82,1219.92,1197.95,1244.49,1280.85,1249.54,1315.74,1297.63,1297.63,1274.53,1284.64,1281.62,1315.11,1378.42,1385.79,1389.02,1473.12,1623.33,1729.54,1729.54,1765.55,1775.52,1841.43,1847.96,1691.91,1742.45,1773.41,1800.93,1744.35,1749.47,1679.07,1765.48,1729.47,1516.14,1546.05,1542.89,1629.23,1562.68,1629.02,1522.25,1457.74,1396.04,1408.4,1346.06,1395.76,1403.9,1386.28,1458.87,1413.59,1503.16,1517.06,1563.39,1552.01,1567.25,1478.73,1546.54,1496.63,1468.55,1444.27,1447.99,1502.95,1502.95,1478.31,1540.15,1615.68,1479.22,1518.11,1587.6,1601.36,1613.15,1616.52,1591.89,1599.54,1594.83,1712.2,1672.4,1754.88,1784.85,1804.16,1784.5,1828.3,1836.52,1811.17,1748,1689.32,1755.44,1690.51,1716.27,1692.05,1676.05,1528.85,1538.4,1541.27,1553.63,1550.54,1549.21,1536.22,1530.04,1499.72,1828.44,1889.58,1842.69,1821.7,1807.88,1753.83,1747.72,1704.62,1764.99,2025.34,2084.16,2254.81,2456.83,2305.84,2318.12,2184.33,2251.3,2377.79,2428.75,2400.88,2384.11,2474.8,2376.74,2374.21,2336.73,2336.73,2422.86,2506.6,2466.8,2512.49,2593.64,2732.14,2736.14,2814.75,2981.68,2934.86,3062.12,3250.18,3368.38,3089.5,3061.7,2955.64,3022.6,3244.98,3244.98,3187.77,3030.04,2930.02,2834.76,2662.36,2881.09,2885.37,2768.22,2772.29,2772.29,2770.88,2831.04,2782.25,3005.9,2904.82,2993.82,2993.82,2976.77,2913.87,2894.71,2853.99,2787.8,2794.4,2731.29,2809.77,2840.1,2693.25,2753.12,2654.57,2627.54,2538.4,2461.95,2305.91,2362.14,2498.53,2497.82,2497.82,2485.68,2530.96,2487.72,2371.19,2320.16,2125.51,2041.27,1979.15,2056.58,1998.1,1909.59,1959.15,1849.29,1843.82,1559.39,1618.56,1741.47,1689.46,1754.74,1670.71,1581.57,1655.62,1658.43,1745.82,1954.16,2022.6,1909.73,1917.24,1849.99,1819.18,1884.46,1984.84,1876.18,1680.68,1637.58,1557.35,1910.71,1771.73,1771.09,1771.37,1783.73,1695.56,1694.3,1694.3,1596.94,1670.43,1760.07,1821.63,2000.21,2006.74,2049.91,1980.63,1969.11,2016.07,1967.29,1932.82,1938.93,1999.3,2093.64,2234.87,2345.01,2440.54,2406.43,2456.69,2401.31,2413.45,2348.87,2393.94,2382,2382,2547.31,2505.26,2516,2431.98,2405.52,2416.61,2330.83,1998.46,2071.74,2166.08,2288.99,2291.38,2240,2283.52,2310.33,2220.62,2260.63,2260.63,2261.41,2447.56,2389.93,2299.24,2286.82,2271.73,2229.82,2110.84,2215.71,2213.6,2213.6,2063.32,2090.48,2076.93,2175.14,2200.69,2224.48,2181.52,2257.97,2242.1,2313.98,2305.84,2331.25,2334.41,2143.06,2218.59,2285.48,2254.67,2239.51,2163.91,2124.32,2170.86,2167.06,2245.61,2262.18,2313.98,2379.83,2392.53,2382.28,2355.61,2320.37,2352.66,2311.6,2273.62,2247.02,2386.71,2432.96,2468.55,2454.02,2428.61,2343.61,2343.61,2311.95,2345.15,2376.32,2462.73,2431.56,2435.56,2441.32,2588.87,2779.31,2878.28,2959.57,2989.33,2926.08,2990.8,3047.94,2989.26,3108.17,2971.99,3091.39,3111.12,3121.72,3225.19,3060.51,3017.2,3181.59,3040.08,3079.39,3057.28,2902.5,3059.81,3013.06,3054.54,3009.62,3083.74,3140.74,3106.84,3081.36,3151.62,3044.5,3175.77,3232.84,3239.58,3089.29,3204.83,3287.73,3118.49,3243.51,3130.07,3015.02,3125.3,3085.92,3022.6,2821.77,2838.34,2870.42,2816.58,2835.81,2774.32,2745.26,2932.61,2943.98,2994.38,2994.38,3019.58,3019.37,3013.06,3135.9,3190.58,3193.88,3085.64,3124.88,3168.96,3136.95,3221.68,3336.45,3438.72,3279.94,3393.02,3377.79,3430.65,3408.4,3407.27,3407.27,3335.6,3226.45,3189.88,3156.82,3075.04,3170.5,3039.17,3028.29,3059.1,3123.75,3151.48,3139.13,3082.97,3078.55,3071.04,3071.04,2942.93,3028.5,3154.29,3152.18,3054.89,3024.71,3028.64,2924.05,3021.27,2960.9,2961.95,2849.99,2788.22,2885.79,2929.38,2984.77,3006.25,2927.63,2930.23,2930.23,2882.42,2887.27,2890,2890.78,2806.61,2873.65,2929.95,2868.03,2825.42,2831.11,2754.67,2849.5,2846.76,2784.85,2798.54,2802.47,2862.7,2772.78,2746.03,2776.64,2802.68,2757.12,2669.52,2582.9,2673.38,2688.68,2709.18,2612.03,2539.87,2493.89,2609.5,2676.26,2531.17,2531.17,2476.63,2433.31,2409.45,2426.08,2449.46,2473.82,2556.51,2751.3,2729.89,2812.16,2755.16,2712.48,2720.13,2623.33,2641.44,2658.08,2639.48,2616.87,2678.86,2743.37,2755.23,2733.19,2798.89,2890.57,3006.81,3123.68,3042.61,3125.58,3111.75,2963.92,2877.93,2836.66,2928.96,2933.1,2990.38,2990.38,3043.59,3091.11,3103.33,3059.03,2919.28,2974.45,2974.17,2937.32,2744.63,2870.63,2784.5,2678.58,2801.84,2852.94,2886.07,2840.52,2782.4,2811.25,2811.25,2843.25,2678.72,2636.04,2633.16,2665.38,2890.92,2952.41,2985.4,2761.83,2761.83,2946.58,2828.16,2766.11,2853.78,2862.28,2771.02,2780.99,2768.92,2745.05,2673.31,2594.2,2659.9,2625.37,2244.07,2197.32,2170.57,2158.08,2094.06,2167.98,2184.54,2260.85,2297.84,2257.12,2242.95,2306.47,2322.62,2336.16,2298.96,2386.35,2402.57,2381.72,2364.66,2464.69,2422.64,2547.1,2449.46,2458.58,2427.49,2490.59,2448.06,2582.83,2499.58,2506.04,2641.93,2485.47,2485.47,2584.3,2581.85,2552.01,2565.21,2519.79,2503.02,2513.55,2570.55,2557,2634.42,2659.69,2668.26,2652.96,2612.03,2509.13,2476.77,2490.59,2485.68,2601.36,2658.5,2672.19,2652.04,2632.32,2686.37,2653.59,2633.93,2577.28,2544.15,2489.96,2583.6,2623.26,2712.83,2629.37,2612.8,2748.98,2860.17,2837.43,2830.97,2806.47,2834.62,2797.28,2703.85,2412.54,2514.53,2653.73,2665.87,2743.51,2789.91,2739.15,2665.59,2668.19,2693.53,2628.18,2427.49,2705.74,2700.27,2668.4,2668.4,2807.81,2904.18,2979.5,2980.42,2981.61,2882.56,2584.02,2560.02,2449.95,2441.88,2451,2545.07,2570.41,2552.01,2639.55,2760.99,2748.42,2752.77,2765.83,2762.32,2762.32,2708.34,2697.18],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26,1925.89,2050.53,2150.11,2179.37,2165.79,2187.68,2191.16,2191.16,2177.05,2195.05]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
