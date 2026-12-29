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
  "checkedAt": "2026-12-28T23:41:43.336Z",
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
  "history": {"updatedAt":"2026-12-29T05:34:04.948Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216,20261217,20261218,20261221,20261222,20261223,20261224,20261225,20261228,20261229],"series":{"AMD":[null,100,97.84,97.84,98.62,98.62,96.98,97.67,99.14,98.71,96.64,92.84,91.29,91.29,84.73,85.25,84.3,84.12,85.5,90.08,89.3,90.77,92.06,91.54,89.47,104.06,105.95,105.61,117.6,114.67,117,115.79,117.17,116.39,114.41,114.75,111.91,113.29,113.29,120.79,123.21,123.55,121.83,131.15,124.76,129.08,119.93,112.42,112.51,112.6,114.06,115.01,120.02,123.21,121.66,120.62,117.77,116.39,124.25,119.24,121.66,118.98,118.21,118.21,118.12,118.29,121.23,125.54,126.32,122.17,122.26,114.5,116.65,113.03,113.03,110.09,106.21,106.21,110.35,111.73,110.79,113.11,112.17,113.29,116.39,115.7,117.52,114.75,117.52,89.04,89.65,87.14,87.92,86.63,87.83,93.1,95.51,97.15,98.53,110.01,96.64,97.33,98.45,95.25,93.96,93.96,94.74,94.91,94.91,95.94,96.55,94.31,94.05,96.98,103.8,106.82,111.3,105.95,104.31,103.19,101.55,99.22,98.71,102.93,109.06,120.62,124.07,122.26,121.48,115.62,114.15,108.71,107.68,104.83,104.83,113.8,112.34,115.27,119.15,119.84,123.3,116.74,120.1,119.07,116.31,116.91,119.07,119.76,122.17,121.74,127.35,121.83,120.36,117.43,118.29,115.36,114.24,113.2,115.88,113.11,110.7,104.57,105.52,110.09,112.34,108.97,106.47,106.73,103.97,105,107.68,107.85,107.25,105.52,104.83,109.32,112.17,113.8,113.8,111.48,110.96,108.97,105.69,108.28,106.13,105.44,105.78,108.02,112.86,113.2,118.55,115.7,114.75,108.8,107.42,109.92,109.92,110.01,109.66,115.79,114.84,115.1,114.15,116.22,118.21,119.76,122.52,122.69,123.04,122.17,121.4,120.36,119.15,121.66,122.95,106.38,103.62,102.16,93.96,94.82,93.18,93.62,95.94,102.93,103.97,101.04,95.94,97.15,95.69,95.94,95.51,97.07,98.19,97.84,98.36,98.1,98.1,98.19,99.65,96.38,93.44,93.96,92.58,86.54,85.5,86.28,86.63,85.76,87.66,85.42,87.23,87.4,88.78,94.74,94.48,94.74,93.96,90.94,90.94,90.25,90.85,91.03,88.7,94.74,99.65,104.57,102.5,105.95,101.98,103.19,104.75,103.71,103.71,102.76,105.09,107.59,108.63,109.15,111.65,109.66,107.08,111.73,114.93,111.04,118.55,114.32,107.42,99.83,100.52,100.09,96.81,97.58,100.78,101.64,105.26,105.18,101.98,101.98,103.71,101.12,102.16,104.14,107.16,108.11,104.49,102.67,101.9,102.76,101.47,105.61,103.28,100.95,99.4,100.43,98.02,98.88,98.96,98.62,95.86,97.15,94.13,91.72,90.08,86.28,84.64,86.71,86.71,82.23,82.4,84.3,86.45,82.92,82.23,86.11,84.73,86.97,85.68,87.06,90.77,89.39,87.23,86.19,86.63,87.06,83.78,95.25,95.86,93.87,96.03,94.65,94.31,97.33,100,100.17,103.11,104.66,103.11,105.52,107.42,110.61,110.61,112.17,112.08,111.99,113.03,115.7,116.82,116.82,115.27,119.24,118.46,124.25,128.13,128.13,135.2,128.47,131.58,135.72,136.76,140.81,140.21,140.98,147.63,144,142.54,135.03,136.32,130.37,133.74,129.16,132.1,129.34,130.8,129.42,129.42,133.74,141.16,143.31,142.8,140.38,142.88,140.38,143.05,145.56,145.38,144.18,142.36,143.74,139.69,138.48,158.33,163.42,167.56,158.15,159.45,162.12,159.53,167.64,168.77,168.94,164.8,164.45,170.23,172.74,169.97,166.78,170.58,172.39,176.01,180.33,192.32,206.9,217.95,216.13,217.43,214.75,217.17,217.17,242.11,245.99,240.21,236.24,257.89,259.71,277.91,262.99,282.31,279.81,275.5,269.28,269.03,267.64,281.36,281.02,277.74,281.19,266.52,271.1,250.39,245.3,239.69,235.98,228.3,235.03,215.7,218.29,227.26,226.57,243.14,235.55,229.68,204.14,215.96,216.48,196.64,166.26,152.11,145.38,148.4,157.12,174.46,174.55,171.7,178.43,188.44,182.92,181.45,164.19,169.2,179.55,185.42,178.26,164.88,165.75,161.6,161.6,167.21,173.25,181.62,184.12,184.9,183.78,204.57,182.23,182.23,183.78,167.9,172.48,172.39,176.7,171.35,171.7,162.47,168.25,156.69,154.79,146.07,143.66,143.66,154.44,150.91,153.75,159.28,162.47,147.11,163.93,177.48,179.03,174.2,170.32,174.89,174.55,175.84,170.23,174.72,179.21,179.21,170.49,170.84,179.9,189.21,174.12,166.09,199.22,210.61,211.48,208.2,201.12,200.69,195.6,198.88,198.1,196.89,197.15,199.57,204.31,204.31,206.64,206.64,206.38,210.18,213.2,208.89,202.59,203.02,204.31,201.64,202.76,193.36,190.51,189.91,198.1,202.67,201.73,196.89,200.95,200.6,224.33,221.74,240.64,227.52,224.07,221.66,214.75,216.22,220.19,227.44,230.8,250.39,250.99,250.04,246.16,235.03,240.12,239.78,240.29,235.81,240.98,237.19,238.83,238.83,243.14,241.33,245.56,238.65,240.55,238.91,238.4,231.32,244.09,243.49,236.58,230.03,233.74,234.77,241.24,226.4,235.72,237.96,241.67,237.27,230.2,235.98,236.5,227.44,228.13,228.13,250.65,242.36,241.85,236.5,237.96,255.13,254.53,274.55,279.64,286.71,279.64,277.65,270.84,261.95,251.94,262.73,263.16,258.93,251.08,252.46,249.01,258.15,265.23,262.04,269.2,269.54,269.11,269.11,271.79,276.45,286.02,291.54,285.25,286.54,296.72,292.06,289.91,284.73,280.5,283.43,288.96,294.31,290.51,293.53,288.87,292.23,262.73,257.64,254.01,241.5,249.01,251.86,292.67,295,279.81,277.05,260.91,256,269.03,271.61,265.06,273.51,275.24,254.87,261.26,260.57,265.57,271.35,271.35,271.35,266.61,267.04,271.79,263.68,263.16,260.83,256.77,260.66,264.8,266.01,267.39,262.47,261.35,259.28,264.37,254.7,254.87,254.27,247.8,250.13,248.14,244.26,247.45,250.3,249.61,243.57,245.56,244.87,256.69,263.42,265.06,265.83,268.68,267.21,276.36,271.87,270.58,273.68,282.23,290.68,284.99,285.85,292.75,301.04,313.11,311.91,310.01,313.03,313.11,313.29,316.74,323.73,330.89,332.7,344.09,356.26,353.58,340.98,337.79,343.31,336.41,340.03,340.03,337.79,334.17,335.63,342.45,341.85,341.93,335.89,340.29,340.55,367.47,355.05,365.4,369.03,364.97,369.54,380.93,392.23,401.55,401.55,402.33,398.45,392.75,395.69,423.64,419.33,417.52,416.31,412.68,422.52,415.62,420.62,415.96,418.9,429.42,439.43,439.43,440.47,443.74,446.16,434.43,425.02,435.98,409.92,420.88,405.52,414.32,426.66,430.03,425.54,429.08,450.91,464.19,464.97,470.49,477.22,477.22,490.85,508.2,494.13,459.71,423.81,410.44,409.75,379.72,392.41,409.49,403.36,432.36,415.1,419.24,373.34,391.54,394.31,336.58,378.77,333.99,361.35,337.53,343.57,341.76,359.28,398.79,385.07,409.84,401.9,412.94,392.41,376.7,383.87,367.47,410.01,410.35,420.97,417.43,417.43,439.52,473.94,474.46,491.37,488.35,491.54,456.6,482.48,482.31,484.73,487.4,478.95,462.99,452.03,430.37,453.49,450.3,450.04,448.23,458.93,480.93,463.85,450.22,470.32,467.64,471.01,478.6,486.54,471.53,476.01,476.01,458.93,455.05,446.42,464.19,462.73,461.95,454.96,454.1,458.15,457.03,486.54,495.6,455.82,461.6,471.79,469.89,470.66,466.26,467.9,472.48,465.83,452.03,448.06,432.27,433.82,453.93,453.67,451.6,451.6,460.74,456.69,461,494.05,482.14,462.38,472.13,477.48,473.86,474.89,495.77,491.8,533.13,513.98,598.79,595.08,583.35,656.51,674.72,668.08,670.15,733.74,736.07,748.14,732.1,709.58,663.33,712.77,706.13,701.47,711.13,704.57,699.65,714.15,723.12,716.82,745.04,742.19,723.04,738.14,783.61,795.34,778.43,712.17,707.59,707.59,678.95,706.73,681.45,658.67,672.13,681.02,661.43,660.48,646.51,672.48,670.41,644.78,654.18,673.51,685.76,705.52,707.42,732.18,705.78,743.31,728.9,747.97,746.42,717,727.26,735.81,726.57,717.26,717.6,707.51,703.71,683.35,685.25,707.16,709.49,680.59,659.19,673.17,649.61,644.52,660.74,701.9,716.13,740.98,717.17,672.91,701.29,706.13,702.59,722.43,719.24,712.17,738.05,730.28,736.07,733.99,748.14,748.14,752.29,799.48,799.22,808.8,796.46,811.39,811.65,801.73,775.06,790.85,790.77,817.77,837.96,835.63,835.55,827.61,804.4,803.8,789.91,792.15,792.15,790.34,781.88,796.29,791.29,796.38,800.43,779.38,821.05,816.05,839.09,822.78,791.89,783.35,761.09,761.09,771.79,765.75,789.73,800.6,812.17,817.17,766.52,755.13,738.91,756.34,766.7,758.33,757.89,758.41,789.21,784.38,796.81,799.48,809.06,809.06,789.13,776.01,764.8,772.91,736.58,731.15,750.13,711.13,729.16,745.38,725.88,697.67,670.84,677.48,638.14,677.57,668.85,700.86,699.31,711.82,713.98,712.94,674.03,682.14,692.84,676.27,659.88,657.64,667.9,665.57,655.74,677.31,699.65,699.65,702.59,702.67,709.23,719.15,714.06,678,691.89,677.74,716.22,708.8,699.83,683.95,704.14,682.14,714.06,736.93,735.2,724.94,723.99,704.23,677.74,678.26,671.53,672.04,679.98,655.65,662.9,644,630.63,643.57,644.09,642.28,657.72,673.51,665.83,668.16,671.79,675.93,676.62,690.94,690.94,697.24,707.25,692.67,703.88,701.9,697.93,689.91,703.71,701.55,703.62,694.31,691.2,729.59,730.37,712.6,721.14,723.21,742.88,738.74,751.34,772.39,810.44,805.09,817.08,817.08,815.1,781.19,774.29,784.3,783.52,778.77,768.33,750.04,741.07,747.02,751.6,771.44,786.97,795.08,792.23,785.42,844.95,888.27,916.22,937.27,971.18,1024.76,969.37,950.04,928.21,918.72,929.08,918.9,953.84,927.35,928.04,892.49,894.74,902.93,938.48,928.82,934.43,925.54,961.17,960.48,955.31,949.01,942.19,948.4,948.4,941.76,916.05,915.88,907.68,904.23,912.25,911.13,916.48,896.29,876.19,887.14,900.6,915.88,912.86,933.22,875.93,865.83,887.83,883.95,865.75,878.43,894.22,918.46,906.47,903.19,906.3,941.85,966.26,967.39,1004.57,1003.71,1004.23,1029.59,1033.82,1055.74,1060.66,1055.05,1045.38,1037.36,1080.5,1101.21,1126.23,1186.37,1176.36,1295.6,1284.9,1206.82,1259.79,1276.01,1263.93,1315.36,1305.78,1337.53,1340.9,1315.96,1293.53,1361.52,1361.52,1335.72,1396.98,1366.44,1286.54,1300.09,1242.54,1199.83,1249.78,1253.15,1191.54,1195.43,1154.44,1169.97,1264.02,1196.2,1188.52,1171.7,1244.61,1241.42,1260.91,1260.91,1331.84,1321.4,1279.21,1252.37,1241.59,1296.29,1246.07,1174.72,1175.41,1138.91,1138.91,1184.73,1186.11,1145.3,1181.02,1181.02,1138.31,1106.73,1051.68,1025.11,1005.44,958.84,955.22,885.25,908.02,985.76,1007.59,1059.19,1036.07,1066.44,1067.04,1106.38,1146.25,1085.16,976.53,985.94,1048.06,1015.44,969.54,982.14,982.14,997.84,947.02,1006.13,1044.52,1064.19,982.14,1020.53,966.18,935.38,888.27,910.53,958.15,918.55,899.83,882.23,943.31,995.43,963.68,978.95,1000.17,990.34,982.92,1039.95,1032.53,1037.45,1063.24,1028.65,943.4,933.48,953.67,921.66,894.48,894.91,871.44,840.12,820.53,843.31,802.93,802.93,810.09,836.32,811.22,775.24,760.48,782.48,734.77,732.61,773.43,737.88,775.15,786.28,857.81,809.92,822.61,745.13,765.57,758.58,751.16,820.71,813.11,884.12,830.72,834.08,806.73,820.28,786.54,799.4,852.03,882.31,882.31,878.86,873.34,936.93,917.17,911.56,908.37,879.21,852.46,818.12,750.56,750.56,770.49,707.94,703.8,703.8,722.95,722.61,711.22,751.34,743.4,696.98,672.91,659.79,635.63,635.63,648.84,650.13,684.21,684.64,663.93,658.84,668.85,678.17,699.83,702.59,740.98,771.61,785.94,760.14,755.31,735.55,774.98,790.94,815.1,835.03,856.69,846.33,896.55,882.74,863.42,824.33,854.62,846.59,869.97,871.53,864.54,847.89,866.61,827.87,801.04,798.02,800.09,838.48,786.71,763.5,750.13,732.27,710.35,692.32,692.32,679.21,686.89,714.24,737.27,730.28,664.62,668.25,661.43,660.14,662.38,649.27,642.62,599.65,586.37,572.04,579.55,589.82,553.41,546.68,570.41,585.85,586.2,585.42,504.23,498.79,497.24,499.14,508.54,482.66,500.09,499.74,493.79,498.45,507.51,506.47,530.37,515.36,505.61,535.03,518.21,514.75,505.87,518.64,536.58,544.26,550.91,517,590.77,624.42,634.43,658.93,627.26,637.62,634.77,625.19,649.27,659.19,659.19,648.32,631.49,633.22,669.8,668.51,646.94,635.2,606.3,605.18,608.02,591.8,609.75,618.21,594.74,574.03,564.37,557.29,561.26,583.95,550.99,556.69,556.69,545.9,539.86,559.28,558.84,558.84,552.37,557.89,537.79,551.86,580.16,587.14,595.86,610.87,612.6,612.6,617.69,608.54,584.21,604.57,660.31,644.52,646.33,648.49,650.56,625.11,648.4,730.28,761.95,742.8,722,741.24,730.72,717.95,703.02,717.26,741.59,734.94,690.94,677.31,677.31,662.38,661,688.09,673.77,679.64,678,675.5,694.05,703.36,700.26,708.46,736.58,725.02,713.29,707.59,754.53,773.77,833.48,844.18,835.29,827.7,841.93,865.23,845.13,833.56,815.88,829.08,844.52,845.64,833.13,827.18,798.62,797.84,797.84,823.81,811.3,796.64,794.56,791.63,775.41,774.63,776.01,777.48,762.99,755.57,723.04,741.5,754.44,771.1,773.86,775.75,704.23,747.28,775.15,820.02,820.19,837.1,837.79,821.92,840.38,875.58,895.17,931.23,913.03,931.84,932.87,934.17,1038.4,1096.03,1096.03,1080.85,1019.93,1030.8,1016.91,1017.52,1071.87,1016.65,1044.43,1077.83,1114.67,1074.46,1098.62,1071.96,1036.07,1036.07,1026.14,967.3,955.13,949.18,927.61,952.46,950.56,959.79,982.83,999.31,999.31,983.18,979.12,976.45,979.98,960.48,988.61,1000.17,1000.35,1020.88,1017.52,1004.57,951.25,957.29,954.36,974.98,949.87,958.58,974.63,987.06,1014.67,943.49,976.27,999.31,1007.85,976.96,953.15,951.08,928.13,966.18,960.74,924.85,901.12,909.84,933.74,911.65,944.18,878.34,882.23,885.33,913.89,919.67,912.17,944.35,944.35,955.82,942.88,919.67,915.36,908.71,908.63,929.34,920.02,875.67,883.26,876.7,865.75,829.25,830.03,840.21,827.96,846.16,886.63,887.14,891.03,863.5,897.93,887.92,925.28,922.95,940.55,934.51,938.65,906.73,918.55,907.16,881.54,883.52,878.43,862.9,877.22,828.82,808.2,832.01,829.85,849.87,932.18,930.37,968.51,964.19,978.86,980.07,979.21,1023.21,1007.68,1034.34,1018.12,1033.91,1040.72,1048.58,1028.13,1057.03,1057.03,1055.31,1058.24,1052.72,1068.59,1045.38,1047.37,1023.04,1021.4,1007.94,1107.59,1112.34,1159.71,1187.32,1192.32,1190.68,1200.6,1198.45,1209.23,1168.85,1207.16,1204.49,1204.49,1237.36,1260.31,1283.52,1271.87,1195.69,1167.56,1173.51,1195.69,1261.26,1287.83,1281.62,1277.14,1264.54,1264.54,1369.63,1381.97,1403.54,1503.28,1451.08,1453.15,1538.31,1555.91,1529.34,1534.34,1484.56,1446.85,1470.92,1532.87,1503.28,1448.49,1474.89,1461.17,1488.18,1483.26,1480.07,1541.85,1525.11,1500.17,1500.17,1429.59,1417.52,1569.11,1523.04,1518.64,1535.81,1523.21,1661.17,1748.4,1771.87,1769.89,1817.34,1823.81,1789.39,1711.73,1749.44,1680.67,1613.98,1648.49,1644.95,1565.31,1550.73,1541.67,1550.04,1541.24,1534.69,1549.53,1557.29,1557.29,1581.88,1541.85,1559.71,1430.8,1470.41,1465.92,1473.51,1442.11,1471.1,1408.8,1383.26,1410.35,1328.9,1338.05,1265.23,1282.48,1313.81,1309.23,1326.66,1358.07,1382.23,1366.52,1244.78,1261.09,1299.4,1344.09,1332.44,1325.45,1314.84,1310.79,1299.05,1321.48,1377.65,1403.11,1419.07,1435.12,1420.71,1428.13,1384.21,1435.38,1435.38,1480.67,1424.85,1438.74,1440.03,1411.13,1380.41,1433.74,1439,1448.4,1383.43,1371.53,1382.57,1379.64,1377.31,1366.7,1334.17,1334.17,1395.86,1391.11,1382.66,1382.66,1359.28,1375.93,1399.57,1360.57,1417.69,1414.15,1414.15,1483.18,1541.76,1528.04,1587.23,1569.8,1566.95,1551.6,1531.92,1375.58,1344,1307.85,1344.87,1328.73,1247.89,1193.44,1207.85,1205.78,1194.48,1246.59,1143.57,1143.23,1163.24,1123.21,1110.18,1176.19,1158.5,1180.07,1217.69,1214.41,1271.44,1281.79,1339.78,1349.44,1361.6,1308.89,1337.19,1294.13,1298.53,1262.81,1255.31,1281.79,1281.79,1181.54,1215.44,1203.11,1159.19,1191.98,1232.44,1293.01,1300.86,1314.15,1312.17,1301.29,1279.46,1352.37,1345.56,1352.46,1366.01,1397.93,1445.13,1418.03,1415.7,1378.34,1378.6,1405.09,1474.55,1475.15,1490.94,1475.58,1416.57,1448.58,1425.97,1351.51,1347.11,1348.14,1345.73,1362.38,1329.51,1319.33,1323.9,1347.97,1379.81,1434.43,1282.14,1243.05,1223.99,1214.06,1222.26,1251.94,1292.67,1276.53,1271.35,1239.26,1201.9,1197.93,1163.93,1198.71,1202.67,1187.23,1186.28,1193.7,1217.69,1188.27,1175.5,1175.5,1183.61,1225.71,1225.02,1242.36,1219.67,1195.77,1129.16,1102.16,1122.95,1126.83,1095,1093.1,1078.69,1047.54,1025.71,1028.56,1075.06,1089.65,1089.65,1079.03,1080.16,1056.43,1042.19,1040.81,1081.71,1117.77,1098.62,1051.25,1051.25,1001.21,1012.25,1001.64,1035.03,1021.92,1047.97,1047.97,1055.05,1067.73,1061.6,1059.88,992.32,985.07,1012.51,1025.54,1000.43,985.94,1031.06,966.44,950.47,928.04,953.24,958.58,963.93,964.71,975.84,975.84,986.02,989.56,985.07,956.34,932.79,896.98,903.71,858.58,861.6,847.54,869.28,877.22,852.89,865.49,833.74,834.86,869.63,846.51,871.18,902.42,893.1,916.57,924.42,918.38,982.31,990.6,950.73,920.19,890.6,886.45,886.8,888.35,809.32,739.95,721.66,674.81,835.55,765.31,805.87,815.36,822.17,761.78,754.96,754.96,738.22,744.26,779.9,815.1,833.91,831.67,828.82,839.95,833.91,852.46,867.9,850.91,865.92,877.48,887.32,932.87,970.32,1015.7,992.15,1010.96,989.99,979.38,966.87,955.22,951.77,951.77,988.44,973.77,975.24,955.39,989.04,1012.17,1023.12,998.19,1002.5,1050.3,1063.33,1045.21,1022.43,1002.24,1090.51,1096.64,1093.96,1093.96,1106.47,1118.03,1194.39,1237.27,1239.69,1240.81,1224.33,1174.37,1195.17,1189.91,1189.91,1163.07,1189.13,1194.22,1243.83,1263.33,1261.78,1342.62,1381.19,1384.04,1354.53,1354.62,1334.94,1368.85,1398.79,1436.32,1498.36,1530.97,1548.84,1521.23,1481.45,1525.28,1503.97,1407.42,1487.49,1490.6,1486.45,1509.49,1591.2,1561.26,1531.58,1519.76,1437.01,1425.37,1412.51,1447.45,1409.49,1437.62,1442.02,1454.53,1403.19,1403.19,1400.52,1398.88,1395.94,1304.06,1306.38,1344.43,1376.53,1343.14,1368.16,1390.51,1384.47,1373.25,1362.55,1357.98,1378.69,1388.27,1388.09,1391.46,1375.84,1392.23,1395.94,1415.1,1464.45,1420.79,1757.64,1824.94,2032.44,2009.4,1854.18,1867.3,1881.71,2058.67,2023.81,2011.04,2075.58,2053.75,1986.45,2027.52,2182.23,2240.47,2226.14,2280.67,2198.79,2209.84,2240.29,2157.46,2211.65,2050.91,2015.01,2105.09,2049.35,2233.74,2139.43,2129.51,2075.24,1986.97,1928.82,1777.57,1758.24,1855.48,1778.52,1848.49,1848.49,1876.88,1896.12,1857.12,1877.48,1863.5,1880.67,1907.77,1912.17,1910.44,1910.53,1818.64,1791.03,1804.75,1709.32,1734.77,1841.5,1854.62,1854.18,1855.39,1855.39,1854.96,1860.31,1857.98,1847.8,1928.13,1907.51,1849.44,1812.08,1766.01,1752.98,1791.98,1906.56,1929.25,1966.52,2000.26,2000.26,2001.04,2155.31,2189.21,2240.55,2168.33,2174.55,2180.67,2175.84,2042.54,2124.85,2088.96,1727.26,1660.91,1798.45,1863.68,1842.71,1842.8,1776.88,1788.78,1788.78,1752.2,1726.66,1754.7,1726.92,1696.29,1845.04,1819.33,1757.38,1727.44,1713.72,1647.54,1743.49,1720.88,1660.31,1748.75,1753.49,1767.3,1706.13,1668.59,1696.12,1693.79,1720.97,1771.1,1737.1,1748.75,1771.96,1900.52,1758.15,1742.8,1691.46,1755.22,1813.72,1876.62,1876.62,1899.74,1911.39,2000.17,2041.76,2114.24,2129.68,2200.78,2227.09,2400.86,2401.98,2372.3,2454.62,2618.29,2634.43,3000.95,2887.23,2788.7,2908.63,3058.58,3110.79,2946.85,3065.23,3635.81,3524.24,3927.44,3958.5,3867.9,3843.83,3880.07,3659.19,3632.36,3572.48,3861.78,3879.12,4033.74,4033.74,4347.63,4275.58,4470.15,4452.98,4401.47,4499.91,4680.93,4514.24,4023.99,4230.63,4102.76,3903.36,4214.41,4413.89,4721.83,4376.96,4421.74,4636.5,4636.5,4759.53,4485.33,4484.38,4595.08,4500.26,4654.79,5012.17,4666.78,4467.82,4467.82,4763.16,4453.06,4464.28,4717.17,4813.55,4610.79,4729.34,4565.49,4322.17,4277.48,4344.87,4697.41,4765.57,4656.51,4503.45,4270.49,3922.52,3706.3,4188.01,4108.28,4181.54,4474.37,4159.19,4221.57,4170.49,4051.42,4092.49,4166.78,4167.47,4438.22,4365.83,4179.38,4024.33,4050.56,4083.26,3940.9,4134.43,4149.53,4112.77,4017.08,4061.43,3965.57,3943.57,3935.81,4120.53,4120.53,4363.59,4496.12,4345.13,4453.24,4257.2,4350.3,4421.92,4703.11,4830.2,5310.79,5381.97,5302.93,5429.34,5441.16,5244.78,5242.19,5278.34,5312.6,5469.46,5450.82,5603.28,5572.56,5355.31,5246.76,5127.18,5224.59,4925.11,4850.99,4562.12,4642.36,4613.8,4768.94,4382.48,4458.93,4583.95,4833.99,4990.85,4887.14,4355.48,4027.96,4175.15,4217.26,3489.21,3874.37,4388.09,4445.3,4770.49,5050.04,4607.94,4350.99,4343.49,4574.12,4220.79,3661.69,3912.51,3565.75,3503.28,3503.28,3662.99,3690.94,4000.86,3949.53,4231.49,3892.49,3698.79,3614.84,3777.83,3515.53,3626.23,3524.59,3587.49,3921.05,4376.01,4424.85,4356.69,4103.88,4207.25,4150.99,4150.99,4177.14,4177.14],"EuroStoxx50":[100,99.79,100.36,100.36,101.11,101.18,101.15,101.29,100.92,100.84,100.89,100.24,101.39,100.48,100.19,100.47,100.35,100.63,99.83,100.09,101.45,101.23,100.75,99.51,98.53,99.4,99.23,99.83,98.77,98.69,98.76,99.97,99.76,100.81,100.92,101.37,100.99,100.92,101.03,101.85,101.85,101.68,100.77,100.93,101.25,103.4,103.23,103.8,103.32,103.25,103.38,104,104.2,104.17,103.68,103.98,104.92,105.18,104.84,104.6,104.33,105.29,105.05,104.83,105.68,105.99,106.19,106.78,105.92,106.19,105.91,106.43,106.62,106.15,105.84,105.79,105.17,105.17,105.17,104,104.34,104.92,104.93,109.11,109.29,109.15,108.68,108.57,108.57,109.13,109.38,110.65,111.59,111.08,111.3,111.19,110.52,110.94,111.08,111.08,109.34,108.65,109.4,109.08,109.65,109.39,109.39,109.16,109.16,108.62,108.41,108.79,109.55,109.55,108.4,108.24,108.7,109.37,108.09,108.51,108.19,107.53,108.09,109.18,108.6,108.41,108.45,108.08,108.63,107.92,107.84,105.87,104.98,106.5,106.12,106.09,105.59,105.65,106.08,105.67,107.21,107.6,107.54,107.25,106.1,106.76,106.73,105.28,105.32,105.94,106.48,106.54,105.76,105.2,105.2,105.51,105.72,106.97,106.93,107.23,105.79,104.72,103.89,105.24,105.59,106.28,105.59,105.1,104.42,105.39,104.88,105.06,104.87,104.34,103.34,103.81,104.35,105.04,104.63,104.34,104.73,105.15,105.15,106.6,107.13,107.45,107.56,107.22,107.56,107.7,107.53,107.96,108.01,107.9,107.86,108.43,108.69,109.64,109.88,109.97,109.64,110.21,109.9,110.12,109.76,110.02,109.97,109.94,109.99,110.04,110.4,109.86,109.95,110.07,110.12,109.54,110.93,111.39,111.7,112.05,112.77,112.51,112.54,112.31,111.59,111.48,110.18,109.61,109.02,108.47,108.14,108.73,108.2,108.62,109.17,108.66,108.95,109.23,108.7,109.3,109.49,108.88,107.59,109.07,108.9,108.63,108.98,109.54,109.26,109.81,109.24,108.46,108.6,110.09,109.26,108.35,108.91,108.38,108.38,108.38,108.28,107.49,106.87,106.87,107.05,108.85,110.03,110.3,110.5,110.1,109.65,110.18,110.16,110.47,110.19,110.44,111.3,111.79,112,111.12,110.72,111.24,111.11,110,110.08,109.11,107.46,106.1,103.54,105.36,103.01,101.44,102.73,101.9,102.78,103.38,104.52,103.94,104.77,104.62,104.67,104.96,105.63,105.47,104.89,103.67,101.4,102.34,102.41,103.01,104.1,104.33,104.6,103.62,103.42,104.13,104.84,103.54,104.07,103.73,102.12,100.59,100,101.17,101.6,102.52,102.52,102.52,102.08,101.88,104.61,103.95,104.15,104.88,104.3,105.04,105.16,104.95,106.08,106.47,106.34,106.57,107.15,107.08,106.32,106.93,107.32,107.86,107.86,108.39,107.64,108.29,108.71,108.51,108.88,108.88,108.75,108.75,108.71,108.67,109.56,109,109,109.41,108.02,107.41,107.22,106.22,104.56,104.96,103.9,105.33,105.82,105.43,105.55,105.52,105.14,106.15,106,106.13,107.58,106.9,105.73,104.78,104.91,103.81,104.97,102.76,102.74,103.61,102.65,103.56,102.85,103.89,104.07,104.95,105.18,105.54,105.93,104.38,105.09,105.36,105.2,105.45,106.29,105.88,105.53,105.35,106.24,105.79,107.03,107.58,107.12,107.53,107.53,105.81,106.21,106.24,106.88,106.55,106.57,104.5,103.99,103.99,102.45,103.01,102.87,103.51,104.05,104.31,104.29,104.54,105.41,105.15,105.41,104.64,103.48,103.55,102.46,101.13,100.53,100.45,100.93,101,101.46,101.68,102.01,102.06,102.43,102.74,103.79,104.64,104.02,104.3,104.71,105.22,103.67,104.13,103.36,103.87,102.94,102.04,100.95,101.31,99.64,97.88,97.43,97.92,99.35,98.91,97.95,97.93,97.3,95.8,95.47,96.51,95.61,96.22,95.99,97.52,97.73,98.04,98.13,97.83,99.01,98.75,98.5,97.42,98.36,97.76,97.3,97.01,96.39,95.04,96.19,95.36,95.68,96.77,96.57,96.63,96.81,96.78,98.06,97.27,96.08,92.9,93.28,92.02,93.19,94.79,94.92,94.32,93.44,92.72,93.07,91.5,91.52,91.52,91.52,91.52,89.59,91.09,91.09,91.09,90.12,92.78,92.53,93.17,93.64,93.81,93.64,93.18,93.57,93.85,93.61,95.61,95.31,94.94,94.92,95.35,96.48,95.69,96.18,96.43,96.36,96.72,96.54,98.06,97.99,96.1,95.64,96.55,97.32,97.67,97.07,98.86,98.97,98.8,99.41,99.54,99.75,100.04,100.32,100.12,100.6,101.02,101.17,101.48,101.4,100.92,100.15,100.78,100.77,101.36,101.93,103.27,103.33,103.97,102.86,102.7,100.82,100.66,101.24,101.32,101.27,102.23,103.25,103.57,104.78,104.98,105.15,104.86,104.22,104.45,104.78,105.16,105.24,105.63,106.07,106.73,106.73,106.73,106.87,106.83,106.5,106.76,106.81,107.19,107.19,106.41,106.82,105.62,103.73,104.23,102.2,102.51,101.28,102.61,103.27,104.88,104.48,102.78,103.29,103.29,101.48,102.2,102.6,102.14,100.58,100.58,100.05,100.66,101.67,101.87,101.82,103.04,103.04,103.73,103.29,103.41,103.06,103.19,105.31,105.37,105.78,105.74,105.39,105.05,105.01,104.99,105.95,106.68,106.99,107.99,108.1,107.6,107.47,107.05,106.8,106.65,106.68,106.82,107.4,106.8,106.23,106.14,106.44,107.75,107.75,107.06,107.5,107.47,105.62,105.74,105.74,102.97,100.98,100.39,100.95,102.95,101.68,101.46,102.39,100.3,100.12,101.54,102.76,102.18,103.54,102.9,101.69,102.14,102.8,102.64,104.04,104.52,104.69,104.33,105.25,106.28,106.6,106.6,106.72,107.26,107.93,108.28,107.31,107.4,107.6,108.35,108.93,107.88,107.73,107.15,107.73,108.15,108.87,107.31,104.1,104.23,105.12,105.87,104.7,105.59,106.56,108.88,108.46,109.76,109.78,109.45,109.17,109.8,109.95,110.01,110.45,110.55,110.58,110.47,110.42,109.93,110.52,111.79,112.13,112.51,113.05,112.84,112.75,113.22,112.83,112.51,113.2,113,112.74,112.36,112.23,112.46,113.08,113.02,113.24,112.99,112.96,110.61,110.13,111.63,111.27,112.62,112,111.99,112.47,113.04,113.8,115.07,114.23,114.04,114.04,115.18,115.19,115.19,115.19,115.19,115.36,114.33,114.33,114.33,115.09,114.45,114.66,115.06,115.77,115.58,115.28,115.13,114.95,115.11,116.15,115.87,115.57,114.98,113.97,115.26,112.17,113.44,113.96,112.57,111.05,111.67,113.83,115.22,116.07,115.85,115.69,116.69,117.56,117.32,117.15,117.52,117.01,117.89,116.6,115.91,111.26,108.96,109.12,105.4,101.55,101.83,102.84,104.33,102.59,98.58,90.25,88.75,88.62,77.63,78.87,74.74,77.18,72.77,74.85,77.73,75.81,82.81,85.4,86.86,83.22,84.35,85,81.75,82,81.22,85.28,87.16,86.96,88.23,88.23,88.23,88.99,85.65,85.78,88.09,88.74,85.14,86.46,87,85.68,87.9,89.43,91.38,89.3,89.3,85.9,87.71,86.73,87.86,88.7,87.95,87.97,85.72,84.19,84.51,88.81,88.53,89.74,89.74,88.62,90.63,91.48,93.06,94.38,93.03,93.03,96.35,99.72,99.48,103.22,102.67,101.28,100.46,95.91,96.19,95.66,98.9,99.65,99.12,99.71,98.87,100.61,97.48,98.18,97.73,98.58,98.64,98.47,101.26,100.48,102.17,101.31,100.22,99.46,100.53,102.17,101.3,103.03,102.64,102.65,103.34,103.86,102.81,102.84,100.98,100.74,100.76,100.65,97.85,96.82,99.07,99.25,99.68,98.83,99.2,99.42,101.63,102.58,101.96,100.8,100.83,100.33,101.19,99.86,99.42,101.62,101.56,102.38,101.6,101.12,99.81,99.97,101.8,100.78,99.45,101.08,99.65,101.41,101.04,101.13,101.16,101.63,101.83,101.15,100.15,96.41,96.51,96.99,96.37,95.68,98.31,98.04,97.4,97.42,97.32,98.22,98.61,98.62,99.3,99.83,100.59,100.01,99.83,97.38,98.99,98.9,98.45,97.01,96.73,97.56,94.71,93.65,90.39,90.28,90.22,92.1,94.51,96.41,98.07,97.72,103.94,105,105.75,104.56,104.68,105.72,105.79,106.21,105.28,105.76,105.62,106.99,107.11,107.08,107.6,106.52,107.52,107.4,107.27,107.95,107.67,107.54,107.63,107.43,106.32,106.87,107.4,108.06,108.61,108.14,105.18,106.67,107.95,107.95,107.95,109.05,109.23,108.93,108.93,108.71,108.21,110.14,110.48,111.17,110.43,110.17,110.3,111.06,109.79,109.88,109.66,110.53,110.36,109.87,108.37,109.58,107.86,108.49,106.18,107.69,109.51,110.1,111.08,111.5,111.8,111.66,111.27,111.99,112.72,113.89,113.65,112.84,112.27,113.26,112.84,112.52,113.03,112.4,110.91,113.05,113.08,113.24,113,111.92,114.78,115.47,116.51,117.29,116.92,116.81,117.45,117.42,117.96,117.03,116.93,116.72,116.89,116.89,117.93,118.43,119.75,119.53,120.35,120.35,120.35,121.1,120.68,121.32,121.35,120.84,120.99,121.28,121.8,123.01,122.61,120.18,121.28,122.45,122.41,122.63,122.36,122.46,121.9,121.23,122.01,119.71,122.08,121.98,123.04,122.71,120.35,120.4,120.4,122.53,122.21,122.16,120.07,122,122.79,122.79,123.1,122.96,123.19,124.15,123.2,124.19,124.7,124.42,124.72,124.98,124.93,124.95,124.93,125.86,126.05,126.38,126.63,126.82,124.54,125.42,125.75,124.31,125.73,125.68,124.74,125.28,123.96,124.4,124.57,124.66,123.61,124.39,121.74,124.08,124.85,124.88,125.03,123.72,123.09,119.82,120.67,122.81,123.8,125.33,125.13,123.98,125.14,125.56,124.72,125.56,125.6,126.42,126.91,127.32,127.4,127.73,128.29,128.9,129,128.17,127.99,127.78,125.8,126.5,127.38,127.43,127.52,127.18,127.82,128.06,127.99,128.93,129.08,128.16,129.51,128.86,127.4,127.4,127.19,127.78,127.84,126.45,127.18,125.99,123.33,124.97,126.58,127.94,126.83,127.05,123.79,124.45,123.47,123.08,121.89,123.99,122.38,125,124.23,124.21,123.68,124.54,126.55,127.58,126.62,127.09,127.25,126.75,127.76,127.74,128.83,128.74,129.13,129.64,130.55,131.03,131.44,132.17,133.07,132.75,132.51,132.64,132.92,133.29,133.78,134.24,134.22,133.7,132.87,132.33,130.66,130.42,130.94,124.73,125.34,123.92,127.46,125.29,124.44,126.18,130.42,129.11,128.35,128.07,127.58,126.41,126.87,128.16,126.92,125.27,127.34,128.62,130.11,130.11,130.78,131.51,130.69,131.33,131.33,132.12,133.21,133.96,131.91,131.33,129.3,130.59,131.65,131.63,130.3,131.21,129.86,130.18,131.14,129,123.66,124.39,127.02,127.64,126.17,127.32,128.84,128.77,126.3,124.64,125.68,125.94,128.22,128.01,126.73,123.96,126.38,126.18,125.45,124.26,121.56,121.56,121.19,116.79,121.1,119.69,114.86,116.53,114.12,108.46,107.12,106.91,114.86,111.37,112.45,114.1,114.01,118.63,118.5,119.02,118.39,119.75,118.01,117.83,117.96,118.56,122.07,120.75,119.03,119.52,120.51,119.49,116.65,115.96,117.68,117.11,116.86,116.75,117.38,117.38,117.38,116.84,118.85,119.8,117.12,114.61,113.5,113.91,115.2,115.99,113.84,114.72,113.61,112.75,110.69,107.57,108.42,111.26,110.21,112.95,112.4,114.11,112.57,110.82,111.54,113.1,111.25,112.15,112.15,116.17,117.17,115.57,114.66,115.75,115.4,115.4,116.1,115.56,113.59,109.77,106.83,105.99,107.73,104.55,104.87,105.83,106.57,105.67,104.81,107.76,107.93,108.25,107.19,105.37,105.17,105.3,102.47,104.37,106.4,106.95,105.89,106.35,105.35,103.6,106.05,107.11,109.42,109.35,109.69,109.69,109.93,109.05,110.04,111.39,113.1,113.1,112.38,113.84,114.51,113.62,114.59,113.32,114.35,114.59,115.19,115.58,116.06,114.56,115.21,113.77,111.57,111.4,111.86,112.07,109.91,108.9,108.64,107.28,105.43,108.1,106.44,106.75,106.81,107.13,108.89,111.22,109.38,108.81,108.02,106.76,106.73,105.75,106.5,104.53,102.13,101.95,101.52,101.73,100.01,101.2,101.94,106.28,105.15,104.72,102.95,102.38,101.88,101.61,102.55,103.14,104.97,105.65,105.87,106.53,106.04,107.6,109.36,109.96,109.94,110.2,110.33,111.36,110.47,109.59,112.49,113.12,114.05,113.7,117.32,117.99,118.57,119.41,118.42,118.29,119.71,119.23,119.86,120.37,120.84,120.85,120.03,120,120.92,121.53,121.32,120.67,120.14,119.59,119.6,120.25,119.61,121.6,121.24,116.99,116.02,116.24,115.97,118.1,116.61,116.42,116.42,116.9,116.17,117.43,115.7,115.7,118.41,121.2,120.76,122.54,124.09,123.75,125.04,125.86,126.6,126.79,127.32,127.32,124.87,125.66,126.6,126.67,126.52,127.31,127.43,126.84,126.98,127.23,129.35,129.87,128.27,128.38,128.38,129.63,128.04,129.36,129.28,130.54,131.06,130.38,130.27,129.64,129.41,129.87,127.45,129.56,129.27,128.58,129.34,130.99,131.57,130.51,130.8,130.73,129,124.94,127.47,123.06,125.57,123.98,125.64,127.54,127.97,128.32,125.98,127.02,127.13,129.05,130.7,131.61,131.49,131.62,131.1,131.44,131.44,131.44,132.16,132.19,133.08,133.92,133.21,134.01,134,133.74,134.46,134.25,133.52,132.6,132.92,132.96,132.96,130.99,131.46,130.75,132.38,132.63,131.85,131.35,131.45,131.69,131.65,131.62,131.86,131.86,134.06,133.76,132.44,130.04,130.22,132.29,132.29,130.89,128.65,129.86,131.87,130.94,131,130.9,131.08,130.84,131.65,132.6,133.47,133.13,134.04,133.05,132.46,131.84,131.29,130.28,130.56,131.31,132.51,132.82,134.17,134.14,133.92,132.7,128.8,129.22,129.82,130.74,132.99,133.95,134.2,132.88,133.28,133.05,133.4,133.94,133.68,133.93,132.56,135.65,136.23,136.37,136.37,132.26,131.29,132.15,132.29,130.81,131.68,133.71,131.8,132.07,130.8,130.67,128.95,128.49,128.86,129.94,130.13,129.08,129.2,130.96,131.96,131.62,131.06,130.62,130.53,130.21,129.27,128.74,129.23,129.76,129.39,128.81,130.53,131,129.5,129.4,130.42,128.48,128.32,127.1,125.94,126.02,126.93,127.33,126.2,124.91,125.04,125.04,126.4,125.43,128.26,128.12,128.04,126.15,126.57,126.64,125.23,124.75,122.75,123.27,123.99,124.24,123.51,122.44,122.86,123.86,124.8,127.17,127.33,126.84,126.68,127.44,128.99,128.02,129.08,130.9,131.62,131.22,132.39,132.44,132.12,132.74,133.02,133.35,132.81,132.61,133.3,133.66,134.76,134.65,135.81,136.74,136.45,137.96,138.47,138.37,138.17,138.44,138.76,137.89,138.33,138.28,138.01,137.9,137.9,137.9,138.11,137.69,137.91,137.91,135.67,136.46,136.14,136.81,136.25,136.3,135.49,136.64,135.87,135.62,134.29,135.82,135.69,136.65,136.21,139.2,139.76,141.38,141.5,142.21,141.77,141.48,141.96,141.98,143.07,142.7,143.68,143.83,144.76,143.02,143.63,144.67,145.35,145.27,145.19,145.65,148.09,148.61,148.36,149.01,148.95,148.77,149.29,149.84,149.24,149.92,151.71,151.31,150.38,151.99,152.52,152.29,152.07,151.97,152.74,152.51,154.09,153.45,153.85,154.46,154.99,155.04,155.04,155.04,153.78,154.61,154.66,152.95,153.9,152.22,152.52,151.48,151.13,152.03,149.97,149.88,150.56,150,150.57,152.75,152.19,150.64,152.71,151.92,150.1,150.1,149.16,150.1,151.19,152.99,153.66,153.66,155.09,154.91,154.95,155.58,154.71,154.45,154.45,153.93,153.27,153.65,153.58,154.3,153.42,151.38,151.96,152,152.61,151.08,153.59,154.61,154.06,153,151.43,153.55,150.53,147.59,148.85,149.92,149,150.9,149.67,151,150.55,149.93,149.53,149.27,150.36,149.64,151.46,152.12,151.87,151.58,149.56,151.24,151.77,153.81,151.98,150.91,149.19,148.54,147.23,149.37,149.96,148.29,146.74,148.3,146.87,147.65,148.62,148.62,141.48,139.43,139.54,142.37,142.4,142.59,142.49,143.19,144.19,146.64,147.63,148.58,148.15,149,148.99,149.73,149.35,149.41,149.85,151.47,151.22,151.68,149.83,147.87,146.86,144.51,145.75,144.79,145.29,146.83,147.74,147.24,148.25,147.48,150.77,148.58,149.01,150.69,149.96,153.49,154.56,152.51,151.1,151.38,150.1,151.12,151.57,150.94,151.97,151.59,152.62,153.75,150.87,149.71,150.89,152.08,150.71,150.65,150.14,150.53,150.76,151.58,150.97,149.01,147.24,148.77,147.99,148.54,146.42,147.98,146.48,148.05,144.71,144.58,147.42,146.24,146.1,144.91,144.25,145.05,146.07,146.39,145.24,144.36,145.14,146.53,147.82,148.79,150.03,151.02,151.82,152.06,151.03,151.26,151.45,151.52,150.88,150.75,151.2,148.81,148.3,148.01,148.01,148.01,148.01,149.41,148.51,148.51,148.51,148.58,152.09,152.86,152.39,153.04,151.8,151.1,151.9,153.48,155.76,157.02,157.51,157.56,158.78,159.13,159.19,158.25,158.47,159.53,161.11,161.25,159.14,160.57,160.77,163.38,162.42,163.43,164.42,164.87,167.76,167.55,168.35,168.78,166.56,166.56,166.98,166.34,166.16,168.6,166.91,166.64,168.99,164.31,167.42,168.37,166.78,164.3,161.95,163.46,162.51,164.83,166.09,167.29,167.97,166.25,165.43,165.18,166.99,165.05,164.12,162.61,160.07,162.27,161.77,155.95,148.79,142.02,145.59,140.97,146.98,146.01,149.8,151.6,151.48,150.53,150.53,150.53,151.32,155.51,156.01,157.2,157.7,157.44,157.39,157.39,161.2,161.13,160.53,159.52,161.31,161.95,164.47,165.19,164.8,165.07,165.54,165.53,166.37,166.36,165.45,162.45,164.56,165.17,164.04,164.04,163.68,163.34,163.96,164.86,165.02,165.62,165.62,165.17,164.49,163.5,161.36,162.86,161.3,160.64,158.51,159.62,159.27,161.56,160.18,159.94,162.43,161.75,161.11,162.22,162.96,161.31,162.92,163.84,166.09,165.87,164.19,163.81,163.3,161.59,164,163.45,162.96,161.36,163,163.33,163.24,162.79,164.06,164.49,162.26,162.26,159.89,160.11,160.53,162.63,163.1,162.62,162.75,164.34,165.76,166.18,165.75,167.24,166.9,166.59,167.39,166.04,164.2,164.49,164.6,163.23,163.69,161.38,162.41,163.07,162.2,163.56,163.75,163.52,164.29,164.42,165.93,163.85,163.77,166.43,166.48,165.98,166.91,166.67,166.07,167.74,167.96,168.66,170.23,172.2,172.38,171.67,171.21,172.32,171.58,168.7,169.83,169.34,170.95,172.38,171.02,173.27,173.45,171.99,172.88,173.07,174.19,173.98,174.03,173.82,172.69,173.22,172.63,172.91,171.14,169.78,172.76,174.63,176.51,175.15,173.66,172.05,168.81,169.03,169.88,168.21,168.62,170,172.49,172.42,172.88,172.86,173.43,173.68,174.4,174.58,174.63,174.41,174.1,175.49,174.48,175.45,174.39,173.29,175.12,175.69,175.18,175.35,175.35,175.35,175.35,175.43,176.78,176.78,176.78,180.67,180.92,180.67,180.08,182.92,183.5,183.91,183.15,184.25,183.9,180.74,179.71,179.43,181.66,181.42,181.71,182.83,180.96,179.7,181.41,183.23,182.86,182.1,180.73,182.95,184.8,184.43,184.09,183.34,182.55,182.35,183.66,186.15,184.82,187,186.47,186.55,188.28,187.93,187.22,182.6,176.04,179.06,176.38,174.46,173.4,178.03,176.74,175.34,174.35,175.04,175.96,174.97,171.22,167.79,170.02,170.23,172.3,169.76,167.93,169.02,169.88,174.85,173.63,173.63,173.63,171.81,180.36,179.84,180.74,180.1,182.53,181.18,180.96,184.76,182.47,180.87,180.14,179.79,179.44,178.74,178,177.4,179.38,179.38,175.79,179.02,183.83,182.16,180.3,179.81,177.16,178.76,178.76,177.74,178.39,178.46,182.27,181.79,183.59,183.59,184.95,185.15,184.68,184.54,184.06,186.29,184.63,186.15,184.89,184.9,184.52,183.3,184.74,188.72,190,190.85,192.15,192.86,191.94,192.49,190.03,189.55,191.16,189.76,190.06,193,191.61,193.99,195.58,195.14,192.75,189.25,191.67,191.23,191.26,191.54,191.1,191.65,190.04,189.93,191.71,192.67,189.41,191.57,191.61,191.83,190.59,193.5,193.92,196.01,197.84,197.55,198.33,198.98,199.33,199.81,199.28,199.63,199.46,199.18,197.28,196.55,195.87,197.1,196.66,196.89,197.36,195.95,197.81,195.81,194.25,194.04,194.67,194.98,195.32,195.6,192.5,191.2,192.91,190.94,190.21,191.13,192.85,190.2,192.7,192.9,192.14,191.31,192.23,192.19,192.77,191.2,188.35,190.27,190.38,191.3,188.5,186.86,188.29,189.14,188.09,188.8,188.13,189.23,187.41,186.71,189.33,185.65,185.08,186.54,188.02,188.12,189.31,187,188.37,187.41,191.1,190.06,188.2,191.86,193,195,195.17,194.8,193.62,189.47,187.71,186.47,181.23,185.27,183.11,179.78,183.45,185.72,185.81,187.19,189.42,189.74,189.15,188.74,188.3,189.41,186.69,185.3,185.29,183.25,181.43,184.56,186.68,187.89,188.28,190.36,190.36,190.36,191.86,191.86],"HSCEI":[null,100,100.88,100.88,101.58,101.38,103.07,103.2,103.11,103.77,104.52,104.41,105.1,103.79,104.18,105.26,105.15,104.33,104.45,104.79,104.61,105.82,105.28,105.28,105.28,104.77,104.12,103.98,105.66,105.73,106.9,108.19,108.72,110.15,110.11,112.06,112.27,111.25,112.16,111.77,113.15,112.98,111.88,110.93,110.58,110.47,110.03,108.93,109.22,109.85,110.39,108.41,108.12,110.16,110.76,110.31,113.03,112.89,113.65,114.3,112.29,112.61,112.51,111.27,111.95,112.08,111.2,110.32,110.76,110.76,111.3,110.35,110.32,110.1,109.16,109.62,109.57,109.57,109.57,107.85,107.2,107.98,107.92,108.54,110.3,110.79,110.18,109.74,109.74,109.24,109.24,108.32,106.59,107.19,108.76,109.82,110.15,110.41,112.22,112.04,111.49,110.29,110.25,111.4,111.62,111.58,113.52,113.6,114.03,114.03,113.85,114.04,114.54,113.79,113.89,113.95,114.36,113.74,112.6,113.02,112.91,111.1,111.51,112.97,112.41,111.61,111.7,112,113.08,112.73,111.76,112.02,111.3,111.81,110.67,111.47,111.1,110.08,109.68,111.85,112.94,114.65,115.2,115.79,115.49,116.62,116.47,115.83,116.19,115.78,116.31,116.59,115.5,116.27,118.38,118.71,118.14,118.15,118.7,118.97,117.72,115.78,113.53,114.97,115.3,116.16,115.99,114.83,115.45,117.63,117.63,118.67,121.21,121.79,121.3,122.14,121.29,121.18,120.08,120.17,119.5,119.18,119.72,120.49,120.72,120.13,119.2,118.84,120.22,119.47,119.98,120.25,119.29,117.18,117.78,118.5,116.77,117.15,117.15,121.4,122.38,122.38,123.05,122.26,122.61,122.54,123.49,123.7,124.59,124.22,124.8,121.96,124.11,123.39,122.47,123.41,122.91,125.03,124.17,123.57,124.95,124.54,124.59,123.75,125.05,124.3,126.11,126.13,125.47,124.58,122.55,123.85,124.65,123.9,127.51,128.41,126.03,127.87,126.41,125.69,125.08,123.23,122.94,123.68,123.32,119.86,119.74,121.23,122.75,121.47,123.7,123.83,122.05,122.58,123.94,123.55,124.53,125.13,125.13,125.13,124.75,125.46,125.73,129.6,129.81,131.04,131.13,131.38,131.6,131.96,132.03,133.89,133.91,137.31,138.18,140.61,141.52,141.79,144.86,146.26,143.76,147.37,146.68,143.77,145.62,144.26,145.38,144.75,136.23,133.51,132.94,127.8,127.78,128.9,131.66,134.61,134.61,134.61,133.12,136.23,134.53,136.75,137.81,135.8,132.96,133.46,131.05,128.77,132.2,130.79,132.45,133.49,136.34,136.87,136.21,136.59,136.08,135.95,135.27,134.46,133.45,130.23,130.98,132.09,128.87,128.84,128.84,128.84,130.32,127.32,127.32,128.51,129.64,132.33,132.34,131.96,131.66,128.94,127.79,128.71,131.43,129.44,128.86,131.48,129.87,128.31,129.57,132.41,132.41,130.93,129.06,127.68,128.49,130.41,130.85,131.37,132.56,134.7,133.59,133.58,131.85,132.67,132.61,132.61,129.83,130.49,129.37,130.09,128.42,126.38,128.62,129.07,131.54,131.64,131.9,133.23,130.64,130.7,131.07,129.24,128.33,127.46,127.46,123.41,123.55,122.03,121.77,120.36,119.39,116.82,116.7,118.9,118.9,116.75,115.03,113.91,114.07,115.63,116.24,114.45,115.46,115.39,114.94,113.73,113.59,113,114.71,115.23,117.84,118.91,118.35,118.63,118.61,118.38,117.83,115.25,114.83,114.92,116.68,117.06,118.33,117.51,115.61,115.37,113.13,112.53,112.9,114.17,115.3,116.51,116.13,115.75,118.65,119.17,119.01,117.77,116.78,116.12,116.94,114.31,113.59,113.39,112.04,110.96,109.94,112.78,113.56,112.34,113.36,115.34,115.89,118.41,116.27,116.27,117.96,117.46,118.31,118.31,115.48,115.82,113.26,113.07,111.6,111.9,112.13,108.37,110.59,108.93,109.51,109.51,108.85,109.77,112.65,109.9,109.81,109.28,108.01,107.52,107.37,108.87,110.38,114.76,113.23,114.17,114.27,114.93,112.01,112.11,112.52,111.73,113.34,113.65,114.16,112.38,112.6,112.17,111.55,112.98,112.91,114.2,113.66,114.06,116.85,117.12,115.51,112.54,111.35,110.31,110.01,111.86,113.36,111.24,111.16,109.85,109.48,108.35,108.46,108.06,108.06,108.06,107.28,107.3,108.72,105.59,105.61,107.7,108.71,108.82,111.23,111.62,112.26,110.52,112.78,113.34,112.88,114.22,115.04,113.97,114.16,114.8,116.76,116.86,116.69,117.01,118.5,118.8,118.51,118.51,118.51,118.51,117.65,118.3,118.6,120.26,119.95,117.44,119.72,119.37,120.58,121.4,122.71,124.89,123.96,123.03,122.06,123.56,124.3,124.37,124.47,123.06,119.8,121.09,123.12,122.48,122.92,123.57,125.36,125.49,124.83,123.96,123.67,120.61,120.61,121.4,121.28,122.19,124.11,123.99,125.69,125.55,125.55,126.64,126.87,126.32,124.75,125.2,124.9,126.94,127.23,126.37,126.37,126.37,125.97,125.25,123.51,123.6,124.97,123.94,123.94,124.1,124.29,120.63,120.92,119.16,116.45,117.38,117.38,115.58,116.01,116.09,114.78,114.18,114.19,113.87,111.69,112.16,111.7,111.85,111.57,112.21,111.54,112,111.04,111.08,110.97,110.97,113.04,114.04,112.69,112.45,111.89,111.98,112.83,115.59,117.28,117.27,117.61,115.35,115.61,117.01,116.85,116.85,117.92,117.28,117.19,116.99,115.17,114.37,114.92,115.8,115.84,116.39,116.67,116.48,115.8,117.14,115.65,116.08,116.6,117.37,116.54,115.76,116.17,114.63,114.05,111.12,108.26,107.51,107.31,107.83,107.31,107.36,105.73,105.94,106.34,107,108.55,108.81,109.28,108.7,109.47,107.52,107.34,107.17,107.3,108.27,108.49,107.76,110.47,111.5,112,111.86,111.71,113.45,113.74,114.76,114.13,112.77,112.52,111.52,111.41,110.47,110.29,109.19,109.66,108.98,109.54,109.54,109.34,109.75,108.96,108.96,109.54,109.2,109.73,112.24,112.83,112.75,113.09,113.7,113.18,113.21,113.04,112.23,113.1,112.39,113.5,113.25,112.52,113.11,114.06,116.11,116.8,116.62,117.43,116.85,113.97,114.8,112.95,111.97,111.94,113.36,114.86,114.03,112.21,112.81,114.13,114.01,114.04,113.41,110.62,111.29,111.2,110.11,110.84,111.75,111.76,111.62,112.78,113.98,116.38,115.74,117.74,118.38,117.97,118.44,118.68,118.5,118.5,118.5,120.21,120.54,119.92,121.56,120.84,119.89,120.25,118.97,121.14,120.99,122.38,121.93,121.29,121.64,122.63,121.68,117.8,119.99,117.6,117.86,117.86,117.86,114.02,110.87,109.96,110.26,112.05,112.68,115.59,114.95,114.41,116.06,116.88,116.35,116.65,117.66,116.03,117.14,117.19,115.87,113.48,113.61,112.77,113.75,110.63,112.59,112.59,112.98,115.2,112.29,107.21,109.03,108.14,104.43,103.62,99.09,98.96,94.5,91.91,97.92,93.98,98.62,102.33,101.45,102.06,100.96,103.03,100.99,102.3,101.92,103.65,105.74,103.96,105.35,105.35,105.35,105.74,104.42,103.86,105.4,105.49,103.24,103.84,104.2,103.69,106.04,107.2,107.82,107.82,107.82,103.07,104.14,105.32,104.85,105.97,107.28,105.58,105.62,104.02,103.89,104.44,106.13,106.28,105.77,101.22,101.64,103.03,102.73,102.56,102.67,105.6,106.05,107.03,107.04,108.09,107.47,108.68,108.92,106.78,105.58,103.68,105.96,106.41,106.48,107.11,106.08,107.31,106.7,106.7,105.8,104.78,104.79,104.79,107.99,109.99,115.18,113.83,115.41,115.78,113.19,113.56,111.73,111.57,108.82,109.57,110.55,112.16,109.99,110.87,108.25,108.19,109.01,109.36,108.42,107.81,107.74,109.57,110.14,109.55,108.06,107.28,109.03,109.7,110.01,110.24,111.52,111.95,110.74,109.05,109.66,111,110.51,110.6,109.55,109.34,107.29,107.52,107.39,106.74,106.13,104.85,105.56,104.46,103.98,104.72,105.3,105.54,105.72,104.5,105.27,103.52,102.84,102.64,100.63,99.89,100.76,99.66,100.91,100.91,100.91,101.45,102.4,103.4,103.35,103.28,106.08,106.08,106.53,104.83,106.47,107.15,107.25,108.21,108.29,108.73,108.73,107.41,106.99,106.9,104.81,106.7,108.15,108.44,112.52,112.72,114.18,113.68,113.19,113.6,113.23,113.6,113.29,114.25,113.34,113.32,114.54,113.96,113.37,114.91,115.87,113.25,114.46,113.54,113.68,114.09,112.46,111.78,112.62,111.84,112.24,112.14,111.67,112.34,113.24,112.57,111.69,111.5,112.56,112,112,110.72,112.2,114.5,115.31,115.14,115.69,117.04,115.93,117.64,118.76,120.46,120.1,121.33,121.56,123.08,126,128.31,127.67,125.39,128.43,125.59,125.11,121.7,120.36,122.99,124.66,125.12,124.17,124.14,124.13,124.59,126.82,127.57,127.57,127.57,129.24,131.31,129.3,130,127.71,127.89,123.59,125.82,120.77,122.99,122,125.27,121.61,121.26,118.28,117.83,118.76,121.77,119.97,119.66,121.65,121.97,123.17,121.17,121.41,119.31,116.49,115.37,117.75,117.5,118.34,117.82,120.45,120.45,120.45,120.45,118.88,119.29,117.87,116.77,116.51,118.11,117.11,118.41,119.12,119.04,116.92,117.46,118.85,117.92,117.94,118.28,118.65,116.24,115.04,115.6,115.13,115.5,114.89,114.37,112.01,113.36,111.03,111.73,112.79,114.41,114.41,114.28,114.92,114.27,115.89,116.57,116.49,115.9,116.93,118.02,117.6,116.26,116.03,115.41,115.21,114.95,115.07,115.44,115.44,114.56,113.42,113.71,114.32,113.26,112.42,114.62,114.65,116.81,116.65,115.51,114.5,114.5,111.84,110.32,110.27,108.99,105.47,106.15,106.8,108.6,108.08,109.25,109.02,106.93,105.93,105.57,107.45,105.65,100.46,95.35,97.41,101.11,99.15,100.26,100.08,101.14,99.82,99.58,100.01,102,102.53,101.64,100.7,99.49,97.26,98.26,95.74,93.88,94.66,97.7,97.46,95.97,96.19,96.6,98.61,99.56,100.31,99.77,100.63,101.67,101.47,98.61,100.8,99.21,97.52,95.96,94.56,96,92.76,92.78,92.78,93.78,92.4,92.17,93.64,94.07,93.7,93.7,91.5,91.44,90.34,93.56,94.23,96.63,95.02,95.02,95.02,96.28,96.33,98.1,99.61,99.58,100.47,100.1,99.43,97.65,97.21,96.23,95.56,95.18,95.11,96.14,94.72,94.43,94.56,95.69,97.16,97.87,97.56,99.07,98.72,97.03,96.33,95.89,94.79,94.44,94.6,92.09,91.25,89.86,90.48,91.34,90.79,88.85,91.56,91.52,92.97,92.11,91.82,90.4,89.59,89.66,88.24,86.36,87.42,88,88.1,88.07,88.07,87.99,86.96,86.94,88.44,87.93,87.84,86.07,86.64,88.39,89.83,89.87,92.48,92.37,91.86,90.88,90.72,90.65,94.08,94.36,92.97,91.31,91.4,89.03,88.16,89.66,89.66,89.66,89.66,92.18,92.23,91.42,93.67,94.39,94.33,92.54,91.58,93.19,93.54,91.68,90.8,88.81,89.31,86.24,85.81,86.16,86.47,84.92,84.83,82.54,79.6,77.72,77.2,77.91,75.82,70.39,65.76,73.98,79.54,79.1,77.79,80.95,81.99,80.84,78.21,79.42,80.67,81.71,80.81,80.93,83.44,83.44,81.7,80.49,80.43,77.4,78.01,78.55,79.31,79.31,79.31,76.97,76.22,74.76,74.87,71.78,72.45,72.87,74.29,78.37,78.37,78.04,76.64,76.43,73.12,73.12,71.5,72.69,70.81,73.09,73.3,75.99,76.12,74.08,76.47,75.41,73.91,74.08,73.85,76.05,77.91,79.64,78.88,78.04,78.04,80.53,80.19,82.46,81.68,81.71,78.82,78.75,80.03,77.95,79.11,79.46,81.07,78.76,80.14,81.92,83.94,84.76,82.62,82.33,82.33,82.12,82.06,81.03,80.95,81.09,78.61,77.22,76.73,76.52,74.71,76.98,76.21,77.09,76.23,76.31,75.99,77.15,76.15,76.05,73.94,73.84,71.97,72.34,73.87,74.12,73.25,72.96,71.34,73.27,73.64,73.17,72.24,72.54,71.95,72.16,71.89,71.4,70.5,73.54,74.32,73.79,73.45,73.72,72.4,71.65,70.63,70.4,69.94,69.12,71.17,71.17,71.23,69.48,69.89,68.94,68.06,68.78,67.3,66.53,65.66,65.91,66.04,63.98,63.49,63.51,62.89,62.89,66.84,66.42,65.23,63.15,61.52,61.12,59.71,60.45,60.49,61.81,60.11,59.19,59.25,54.92,55.63,56.03,56.3,54,53.03,55.94,57.5,55.52,58.87,60.52,60.16,59.43,58.17,63,64.21,67.32,66.85,65.94,65.77,64.45,63.37,63.84,64.35,64.12,63.06,66.97,68.45,68.56,68.39,72.01,71.44,69.08,71.59,73.39,71.17,71.46,71.97,70.78,71.24,70.92,69.5,69.8,72.12,71.33,71.33,71.33,72.73,71.9,72,72,73.38,75.87,77.02,76.71,78.24,78,78.5,78.51,79.37,78.93,78.54,78.82,78.52,80.36,80.36,80.36,80.36,82.75,83.47,80.49,79.73,81.18,80.6,79.32,77.2,77.66,77.2,78.53,76.52,76.72,76.35,75.36,76.13,75.07,75.85,74.36,73.37,73.66,71.98,71.62,70.67,74.25,73.63,74.52,74.49,74.22,72.24,71.4,69.22,70.77,69.14,70.44,69.61,71.04,69.47,70.33,71.3,73.41,72.96,71.39,72.26,73.87,74.34,74.83,74.53,73.83,73.83,74.03,74.03,74.03,74.63,73.73,73.83,74.25,75.77,75.2,73.97,74.04,72.63,72.3,70.89,71.45,71.68,71.97,71.97,71.73,70.76,72.15,72.99,74.07,72.32,71.76,71.89,71.55,72.8,72.9,71.26,72.11,70.81,71.88,70.91,69.56,68.01,68.01,67.12,67.47,66.18,66.03,69.03,69.41,69.58,70.24,70.23,70.76,70.72,71.07,70.62,72.72,73.37,72.77,71.46,69.86,69.86,68.66,68.42,69.85,70.02,69.01,68.99,70.77,71.01,69.69,67.31,66.56,66.95,67.6,68.49,70.27,70.43,70.43,68.72,68.53,68.34,68.88,67.34,70.92,70.32,71.63,73.11,74.08,73.6,71.62,71.43,72.29,72.31,70.74,71.01,71.18,70.23,68.98,68.36,67.36,67.57,66.01,64.76,65.48,65.69,67.3,66.31,67.07,68.58,68.26,68,68,70.16,68.69,68.76,67.81,67.81,67.64,67.22,66.96,67.38,67.75,66.68,66.96,66.38,65.49,67.25,65.83,64.76,65.18,64.33,66.02,66.02,63.88,63.17,63.22,64.15,64.41,64.99,65.85,67.3,65.67,64.96,65.42,65.24,63.61,63.05,63.05,62.27,62.86,62.92,64.2,64,62.94,62.92,63.47,64.99,66.38,65.36,64.86,64.75,63.36,64.31,64.05,66.62,65.68,64.15,65.54,65.25,65.23,66.26,64.87,64.7,63.97,62.48,62.9,61.87,61.24,60.24,60.82,60.3,60.11,59.41,60.29,59.61,59.85,61.21,60.5,60.05,60.27,60.35,58.94,58.94,58.94,60.17,61.9,61.94,60.91,60.44,60.66,60.21,58.85,58.52,58.21,59,58.86,58.48,57.38,55.12,55.54,55.06,53.71,55.2,57.48,58.72,57.56,58.08,56.65,55.77,56.09,56.04,56.02,58.78,58.22,57.56,56.98,56.98,56.98,57.84,58.1,59.69,58.9,59.27,60.59,61.83,61.91,61.46,62.35,61.08,60.97,61.52,61.34,59.73,60.92,60.28,60.74,61.73,63.89,63.7,63.43,62.5,62.8,62.07,62.32,63.41,61.83,61.79,62.55,61.51,62.4,62.4,62.4,64.01,63.09,63.09,62.96,63.02,63.3,64.61,64.47,63.13,62.89,61.68,61.74,62.32,61.71,62.62,63.94,65.5,65.72,67.32,67.47,67.37,67.37,69.12,70.3,70.57,70.08,69.33,70.45,72.15,72.61,72.39,72.39,73.78,74.46,74.79,73.24,73.21,71.96,70.93,71.82,71.8,70.41,69.4,68.64,70.14,70.38,70.25,70.39,69.91,69.91,69.28,68.29,68.96,68.45,68.44,68.38,70.74,70.4,69.15,69.16,69.42,69.55,67.91,67.99,67.99,68.45,69.32,69.48,68.53,67.49,67.39,67.12,68.42,70.15,68.96,67.83,67.62,67.72,66.2,67.15,66.52,65.96,64.61,64.54,65.29,64.28,65.58,65.36,64.16,63.1,62.85,63.71,63.8,64.62,64.75,64.96,64.7,64.81,66.17,66.85,66.53,65.95,66.84,66.78,67.42,67.72,66.85,67.08,67.98,66.7,66.61,65.87,65.56,65.56,64.46,64.71,64.24,64.62,65.2,65.4,66.32,66.32,67.71,68.52,68.61,72.1,72.65,76.1,78.39,80.64,80.64,86.35,84.98,87.58,89.46,80.36,79.09,81.83,81.83,81.39,78.15,78.04,77.09,80.23,78.82,79.06,80.3,79.02,79.3,79.37,79.65,78.24,78,78.85,79.11,81.14,79.07,81.04,80.12,78.98,76.53,76.57,74.88,74.95,75.78,76.05,76.14,75.54,73.95,73.69,73.57,75.46,74.36,74.59,75.26,75.94,76.08,75.32,76.63,79.04,78.45,77.84,79.03,77.17,76.59,76.3,77.11,76.8,76.71,77.46,78.43,78.43,78.43,78.44,78.18,78.28,76.14,76.88,76.62,75.7,75.07,74.94,74.07,73.49,75.03,75.29,76.23,76.33,77.7,78.61,77.07,76.93,78.52,79.28,79.27,79.27,79.27,79.27,79.29,82.08,81.25,82.58,83.58,85.33,84.21,86.53,85.93,89.46,89.38,91.01,90.88,89.37,93.06,92.55,91.26,94.42,93.79,90.39,90.41,89.85,92.67,95.98,95.72,93.69,94.01,93.23,92.78,95.33,95.87,98.55,98.4,96.11,93.88,95.04,92.52,92.93,93.18,92.42,91.45,91.67,91.61,90.42,90.42,77.99,79.79,80.92,82.34,83.77,85.54,85.72,83.53,84.8,84.8,84.8,85.38,87.15,86.51,86.77,86.76,86.63,86.72,86.72,88.38,88.38,88.71,88.5,89.13,89.22,91.91,90.05,92.27,91.38,90.93,90.85,92.23,93,91.89,92.17,90.6,90.95,90.67,91.91,90.54,89.76,91.49,92.1,93.26,92.67,94.28,94.14,95.2,93.74,92.94,93.74,93.36,92.28,90.32,91.56,92.32,94.07,95.13,94.54,94.09,93.19,93.19,93.69,92.87,92.45,92.44,93.51,92.32,93.08,93.29,93.77,95.32,95.15,95.06,96.5,97.07,97.45,99.23,99.41,98.26,98.54,98.21,97.05,95.38,94.54,95.5,96.12,95.92,96.45,95.52,95.44,95.75,98.25,98.03,97.06,97,96.71,96.78,96.37,97.5,99.3,98.24,96.86,95.75,96.08,97.95,97.8,97.18,95.97,97.26,97.95,99.24,100.17,99.44,100.56,100.77,100.79,103.05,101.54,101.71,100.62,99.76,101.4,101.41,99.9,101.52,102.6,102.6,104.42,103.71,102.8,102.8,102.27,102.33,100.49,99.03,97.49,99.34,99.43,96.77,99.14,99.89,99.04,99.87,100.55,101.66,100.68,100.68,100.37,98.45,99.42,98.5,98.39,100.46,99.51,101.4,101.6,102.43,103.07,100.91,100.17,98.52,98.26,98.18,95.78,97.49,98.34,98.39,98.41,98.04,98.5,98.6,96.95,97.78,98.77,97.54,95.96,96.16,95.94,97.49,95.76,94.04,94.96,94.94,95.58,95.99,95.72,95.73,95.73,95.73,95.48,96.55,95.71,98.46,98.24,99.26,98.13,97.06,97.16,99,99.71,100.03,99.51,99.01,98.09,97.66,97.96,97.87,98.37,98.22,99.27,102.14,102.58,100.05,97.5,97.21,97.16,97.64,96.98,98.45,99.25,99.52,98.52,96.99,97.4,97.4,97.4,97.4,96.21,98.76,96.73,97.01,94.65,95.13,93.44,92.44,91.1,90.75,92.65,92.15,93.53,93.47,93.42,93.11,94.67,94.78,94.88,93.38,92.07,89.21,91.27,92.16,90.09,90.78,90.19,89.92,91.32,90.81,90.81,90.81,90.81,93.18,92.47,92.94,92.37,93.12,93.62,95.62,94.98,95.56,96.04,94.51,93.77,94.23,94.02,92.83,94.55,93.23,93.23,94.22,93.75,94.5,95.78,95.45,95.4,95.38,95.31,95.12,93.32,92.32,92.78,92.4,91.01,91.82,91.82,92.1,90.88,89.82,90.48,91.36,94.1,92.31,91.29,90.59,89.57,89.39,89.33,88.23,89.92,89.94,88.48,87.45,85.65,85.65,84.99,83.32,83.38,81.7,80.11,81.67,81.16,81.16,81.74,82.68,83.89,83.44,86.81,85.87,86.32,86.61,87.01,87.88,89.32,87.37,90,89.78,88.6,89.69,88.81,89.83,90.59,92.6,92.83,92.48,92.91,92.07,92.39,91.26,91.61,92.58,91.57,90.7,90.48,89.56,90.63,90.77,90.96,91.79,92.72,90.97,90.69,91.64,91.17,91.17,91.41,90.87,90.74,90.04,91.86,90.52,90.17,89.87,88.85,88.55,88.96,88.1,88.12,87.79,88.32,89.55,89.8,88.84,88.76,87.68,88.23,87.82,88.27,88.27,86.23,86.46,87.29,86.79,86.02,87.49,87.71,87.78,87.87,87.01,87.28,87.28,86.23,85.3,82.57,83.29,83.78,83.4,83.67,83.28,84.42,84.9,85.29,86.52,89.87,88.85,88.7,88.76,87.74,86.51,85.23,85.71,84.88,84.15,82.58,81.12,80.84,80.03,79.3,80.46,82.08,82.78,82.43,81.67,80.88,80.1,80.48,81.1,80.74,80.98,80.89,81.48,80.92,80.4,80.24,80.7,81.65,81.4,82.75,83.21,83.21,81.71,82.5],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[null,100,99.84,99.84,99.84,102.35,101.96,101.61,101.61,100.82,101.15,99.95,100.74,99.74,98.27,98.69,99.62,99.96,98.67,98.13,99.54,101.34,101.68,101.17,99.46,100.02,98.8,98.81,99.12,98.78,99.28,98.76,101.22,101.64,100.49,101.53,101.06,100.47,100.55,101.23,101.23,101.18,100.72,99.8,99.86,101.3,102.19,101.69,101.22,101.04,100.57,100.91,102.4,102.55,102.43,102.26,102.32,101.97,101.97,101.62,99.46,99.69,100.61,99.17,100.3,100.38,99.57,98.77,99.15,98.25,98.52,97.14,97.49,98.19,97.92,96.91,96.25,95.77,95.87,96.21,96.28,96.27,97.26,98.59,99.66,100.75,100.56,100.27,100.86,101.57,101.57,101.57,101.57,103.92,103.65,103.94,104.26,103.86,103.79,104.05,103.5,102.13,102.33,102.78,102.45,103.12,103.49,102.83,102.81,102.78,102.64,103.73,105.39,105.36,104.36,104.38,103.99,104.53,103.99,103.94,103.86,103.59,104.17,104.82,105.67,105.19,105.04,105.16,105.27,105.64,105.15,105.62,104.64,104.76,104.63,104.89,104.43,104.09,104.89,105.49,104.98,104.99,105.09,105.09,104.46,104.57,105.22,104.99,104.34,104.23,104.73,104.88,104.26,104.07,104.39,104.88,104.62,104.22,104.76,104.44,103.1,103.05,103.05,102.05,103.18,103.05,102.91,101.7,101.3,101.25,101.51,101.09,101.61,101.59,101.14,101.89,102.62,102.85,101.9,101.26,101.11,101.31,100.68,102.09,103.3,103.76,103.46,103.99,103.99,106.03,106.09,106.28,106.01,106.54,106.19,105.86,106.36,106.33,106.56,107.67,107.74,107.75,108.07,108.07,108.77,109.07,109.45,110.5,111.02,111.44,111.58,112.03,112.08,113.33,113.89,113.38,113.55,114.96,114.97,114.97,117.11,117.73,117.73,117.78,119.81,119.68,119.45,118.47,116.9,116.9,115.06,116.75,116.98,116.28,117.09,117.64,117.64,117.79,117.5,117.45,118.03,118.7,119.19,118.61,118.16,115.84,117.51,119.15,119.81,119.44,118.87,118.54,117.8,119.62,119.45,119.57,119.44,119.63,119.82,119.57,119.67,119.01,118.91,118.91,118.91,122.78,123.87,123.87,124.57,124.25,123.85,123.55,123.87,125.11,124.67,124.12,124.36,124.4,126.01,125.05,123.63,123.44,123.42,121.66,120.65,122.67,121.57,118.47,112.88,113.06,114.34,111.69,111.69,110.97,110.49,112.12,113.45,115.69,114.52,114.76,113.54,114.35,115.71,116.95,115.27,113.47,110.64,109.91,111.87,111.01,111.61,112.14,113.99,114.75,113.75,113.89,113.22,112.2,111.68,111.68,112.78,107.69,108.47,111.35,109.85,110.52,112.06,111.72,111.22,111.36,113.06,112.65,113.23,113.84,113.28,113.14,113.76,114.05,114.12,115.74,115.91,115.76,115.37,116.36,116.04,116.58,117.36,117.36,117.57,117.38,117.38,117.38,117.35,117.57,117.05,117.51,118.87,119.43,119.18,118.66,119.29,119.77,120.15,119.93,118.51,117.19,117.27,117.42,116.78,115.01,115.97,115.81,117.4,117.73,118.18,119.21,118.54,119.11,119.5,119.96,118.77,119.36,118.47,116.37,117.81,118.53,117.61,116.68,116.7,116.33,116.32,116.5,113.93,113.79,113.43,112.55,113.81,115.18,115.94,114.56,115.89,118.03,118.03,118.55,119.06,118.91,118.56,116.99,117.58,118.12,117.98,118.63,117.76,117.8,118.81,117.59,117.65,117.56,118.37,118.28,118.04,116.47,114.17,116.77,115.98,115.91,116.32,115.95,116.06,116.81,117.06,118.05,119.09,119.16,119.34,119.45,119.43,118.61,118.55,117.95,117.46,116.52,116.86,118.38,118.07,119.2,120.63,120.63,122.33,123.65,123.66,124.68,124.68,125.05,125.53,124.3,125.99,126.64,126.77,125.94,125.23,124.23,124.23,122.59,122.78,118,118.54,116.33,117.78,119.31,118.35,117.69,118.12,114.97,115.39,111.09,110.65,110.47,112.08,114.5,113.28,116.18,114.38,115.68,115.36,117.45,116.22,116.32,113.92,114.11,113.89,113.24,113.98,112.73,112.34,113.07,113.07,113.93,114.66,115.84,116.28,116.75,117.91,115.1,114.49,112.31,113.23,110.83,110.46,112.84,113.95,111.65,112.34,110.29,109.63,106.52,105.33,105.33,100.06,100.95,104.87,104.54,104.54,104.54,104.54,102.18,104.67,105.53,106.7,105.32,106.34,106.34,107.37,106.78,106.57,107.94,108.22,107.72,107.57,107.47,108.51,107.86,107.94,107.37,108.51,108.58,109.08,108.88,109.03,108.39,106.21,106.21,108.98,110.44,110.42,109.17,111.16,111.27,111.94,112.11,111.91,112.45,112.04,112.6,111.7,112.84,113.98,113.48,112.81,112.07,109.82,110.34,112.32,111.2,111.19,112.04,112.74,112.65,112.87,112.87,112.97,109.57,111.93,111.67,109.86,110.76,112.35,112.33,113.41,113.48,113.91,113.67,113.88,113.28,113.4,114.24,115.79,116.07,116.36,115.38,115.96,116.05,116.27,115.96,116.52,116.26,116.26,116.26,116.26,116.26,116.26,116.26,114.51,112.84,111.79,111.49,110.69,110.04,110.67,110.02,110.99,111.26,111.11,111.17,110.48,110.3,110.64,111.05,109.71,109.39,107.61,106.61,106.6,108.52,108.51,109.09,110.39,110.76,110.37,109.86,110.3,110.34,109.55,111.43,112.11,111.04,111.18,110.7,110.14,111.45,111.13,113.5,113.63,113.02,113.36,113.59,112.48,112.64,112.47,113.05,113.27,113.27,112.48,112.14,109.93,112.13,111.87,112.93,113.39,113.64,113.13,112.91,113.39,112.41,112.51,110.14,108.23,107.52,107.16,107.56,108.04,108.04,106.84,107.89,106.58,106.65,107.41,108,107.7,107.75,108.18,105.83,106.85,106.97,106.87,108.14,107.7,107.73,107.86,110.14,110.73,111.35,111.74,112.81,113.66,114.85,114.85,114.92,114.71,115.14,115.32,115.32,115.43,115.02,115.16,114.28,113.64,114.31,113.76,111.47,111.83,111.65,112.76,112.07,112.57,113.86,113.86,115.99,117.38,117.27,117.49,117.78,117.78,118.18,118.83,119.09,119.44,120,119.32,119.75,119.36,119.36,121.45,121.72,121.86,122.18,121.87,122.85,121.81,120.87,121.72,122.31,121.66,120.91,120.34,120.72,121.66,122.08,122.42,122.27,121.67,122.9,122.12,120.84,121.7,121.99,122.38,122.28,122.18,122.35,125.48,125.11,125.7,125.02,124.65,124.4,124.42,124.47,124.22,124.97,124.51,123.56,123.56,123.56,123.56,121.2,123.14,121.2,124,124.58,124.58,125.49,124.92,125.01,125.57,125.79,124.65,125.52,124.29,124.46,121.93,121.26,122.12,120.02,121.21,119.99,120.58,121.8,124.7,124.46,123.72,123.72,124.63,124.46,123.73,122.87,121.15,122.23,122.64,122.15,122.15,118.07,117.14,114.64,110.44,111.49,110.12,110.21,111.41,108.38,102.89,103.77,101.42,96.94,91.05,88.81,88.86,87.37,86.46,86.46,88.21,94.5,102.1,97.49,101.28,99.69,98.81,94.36,93.07,93.08,97.03,98.98,101.09,101.05,101.85,99.47,102.58,102.12,100.76,103.93,102.74,100.71,99.96,101.48,100.61,103.33,103.27,103.27,105.48,102.48,102.48,102.48,102.48,102.77,105.4,106.51,106.38,105.86,104.02,104.66,105.16,106.73,107.57,107.35,106.49,108.34,111.1,111.88,114.47,114.27,115.24,116.61,118.12,118.55,119.42,121.07,120.61,120.79,117.38,116.51,112.46,117.95,117.29,116.77,117.41,117.2,117.78,117.7,116.27,117.59,114.89,116.42,115.55,115.67,116.51,118.64,118.12,117.2,117.68,116.43,119.01,117.98,119.85,118.94,118.55,118.66,119.53,118.84,118.84,118.84,118.65,118.35,116.99,116.68,113.4,115.93,117.91,117.6,117.1,116.64,116.64,118.83,119.32,121.44,121.65,120.64,120.4,120.71,119.51,119.72,120.06,121.69,121.65,121.23,119.52,120.86,120.86,121.43,122.57,121.21,120.6,121.57,120.3,121.36,122.26,123.06,122.51,122.62,121.8,122.02,122.02,122.02,121.94,120.59,121.2,122.81,122.95,121.1,121.1,120.29,121.77,122.4,122.34,123.51,123.37,123.05,123.28,123.41,122.78,122.28,123.64,123.1,123.47,122.61,122.83,122.72,122.67,122.32,121.87,120.02,121.68,121.68,123.77,125.91,127.06,129.74,130.09,132.41,133.3,132.6,135.32,135.88,134.38,133.89,133.34,133.34,136.67,137.36,138.61,139.17,138.07,139.92,139.99,140.03,139.73,138.66,138.24,140.08,139.75,139.21,139.63,139.4,139.76,140.02,139.79,139.54,138.08,138.55,139.3,139.23,140.27,144,143.35,143.35,142.38,141.86,141.32,143.59,146.98,146.98,147.11,148.64,149.9,148.96,147.52,149.56,148.98,150.2,149.55,150.55,149.1,149.57,147.28,144.49,146.73,148.14,149.63,148.04,150.32,153.5,154.12,154.41,154.41,154.19,157.14,159.14,158.22,157.93,156.79,157.51,157.51,154.98,157.58,151.3,154.94,153.61,154.39,151.11,150.77,150.13,151.62,151.67,152.58,155.22,155.48,156.29,156.25,157.83,155.61,152.38,151.45,148.37,150.06,152.4,153.48,153.73,152.41,153.51,155.94,157.16,155.11,155.29,155.18,155.49,154.29,155.4,154.72,154.83,155.04,155.05,152,148.91,152.46,151.58,152.13,151.43,151.76,151.76,150.5,150.5,150.5,150.5,153.21,153.34,154.18,149.43,147.02,143.37,146.69,145.34,148.38,146.48,146.76,147.91,148.16,149.14,149.61,149.12,152.25,150.74,150.5,151.19,151.78,151.17,151.57,151.28,150.75,151.26,151.21,152.32,153.78,152.99,151.57,151.29,146.31,150.87,150.82,150.82,151.82,151.73,150.5,150.39,149.94,150.34,149.38,149.61,148.17,146.87,145.94,149.22,150,149.43,147.71,146.27,144.44,143.06,143.89,143.89,143.89,145.38,146.1,144.07,145.11,142.51,145.11,144.38,144.08,144.83,145.31,145.31,145.67,146.62,146.33,146.13,143.76,143.25,144.09,142.5,141.1,143.61,144.85,144.81,144.91,144.38,145.15,146.72,148.61,149.09,152.14,154.92,156.26,157.64,156.74,158.69,159.03,160.2,159.37,158.39,159.31,159.31,155.86,154.81,154.81,158,157.95,157.66,154.32,153.84,150.28,148.57,145.32,143.79,144.57,146.51,148.85,147.46,146.98,149.13,151.83,151.61,152.6,152.81,149.95,150.46,149.39,152.03,151.99,150.53,150.91,154.85,154.2,154.2,155.62,154.67,154.12,152.97,152.03,152.93,154.66,155.53,155.7,155.07,154.6,155.37,155.52,155.52,153.06,154.08,150.18,147.73,145.32,145.91,144.96,146.41,145.87,148.63,150.75,150.04,148.54,149.6,148.51,148.65,151.82,149.1,145.93,148.95,149.19,150.42,150.34,149.78,151.84,150.99,150.39,150.39,150.39,153.05,153.21,148.8,148.75,148.75,147.41,150.25,148.81,146.9,147.99,147.59,143.47,145.07,143.76,144.1,141.71,141.09,136.69,139.55,141.04,141.44,143.82,142.29,143.33,142.33,142.51,144.06,144.66,144.66,141.44,140.32,143.43,142.24,141.67,140.56,138.15,138.15,135.65,138.29,138.56,140.22,137.86,138.82,135.73,131.74,129.49,129.11,134.19,131.43,132.19,132.39,134.56,139.21,140.13,140.13,142.2,146.46,146.83,147.03,145.96,147.57,146.39,145.32,144.51,144.87,145.14,142.86,140.45,140.95,140.1,137.55,140.21,141.93,141.51,139.98,140.95,142.17,143.92,141.58,138.89,139.46,137.82,140.23,140.23,140.08,140.08,140.08,140.08,141.05,137.47,136.68,136.92,134.49,138.04,138.66,139.25,140.56,137.91,139.66,141.04,139.71,139.35,138.96,139.89,142.96,142.49,143.42,143.19,145.01,145.81,145.96,147.47,147.54,145.33,140.96,139.09,137.51,138.06,135.61,134.61,137.09,136.59,136.7,138.37,140.36,141.29,140.01,137.86,135.47,136.61,138.02,136.37,138.37,138.51,140.05,137.56,138.31,139.17,139.92,139.92,140.83,144.58,145.22,145.81,144.68,144.45,144.77,145.29,145.22,146.22,144.13,144.9,145.9,147.17,147.55,146.25,145.31,145.31,149.11,150.8,150.79,152.64,151.17,151.11,150.4,148.62,147.89,148.75,149.6,145.62,147.27,146.73,144.48,144.43,144.26,144.3,143.28,146.59,147.37,149.08,149.46,145.3,145.6,143.99,143.99,144.62,142.66,141.83,141.83,138.06,138.79,136.71,138.01,135.48,136.93,140.99,141.66,142.65,141.63,141.63,137.9,137.88,137.04,141.5,139.86,141.84,142.37,141.06,140.46,140.9,142.34,143.28,142.83,141.58,144.1,144.57,144.49,144.49,142.07,143.78,145.58,144.77,143.36,147.63,146.06,146.2,146.4,145.89,145.73,145.96,146.86,146.86,148.25,147.73,147.1,146.4,146.09,147.43,145.09,145.31,145.66,144.61,144.03,145.73,145.43,146.02,147.07,146.52,143.78,142.27,138.77,137.83,138.46,137.03,137.92,138.14,137.58,136.29,136.3,136.3,136.3,134.33,134.87,135.67,135.67,136.72,138.13,138.15,136.43,134.88,136.53,139.94,137.92,138.7,140.54,142.59,143.09,142.92,143.03,143.29,142.74,142.84,143.13,143.69,144.65,144.61,144.2,144.08,144.53,143.26,144.18,143.65,144.67,143.71,143.81,143.5,141.57,141.57,143.4,143.24,143.36,143.73,143.63,145.87,147.49,147.87,148.57,149.51,147,145.38,142.19,142.23,141.08,142.77,140.74,140.74,143.47,143.22,143.04,143.52,143.73,145.64,145.12,146.47,147.23,147.75,145.28,143.5,143.74,144.34,145.85,146.68,147.07,148.83,148.94,149.69,149.42,149.69,149.2,149.35,149.49,148.43,148.64,150.72,152.12,152.3,152.3,152.3,152.3,151.21,152.74,152.11,152.14,153.5,154.75,155.88,157.19,159.7,160.92,162.37,161.7,160.26,160.88,161.48,163.14,163.64,161.34,162.69,164.66,168.28,169.79,166.69,165.27,168.53,169.41,172.46,174.99,174.9,176.06,174.3,174.4,175.37,173.75,171.23,170.79,169.96,173.38,173.59,173.35,176.3,174.57,174.14,171.18,169.17,168.14,168.21,166.85,169.33,169.19,169.19,169.72,171.82,169.71,168.73,170.81,170.71,170.64,171.8,171.11,173.27,174.86,170.84,167.98,168.15,168.47,169.11,168.21,169.62,169.62,167.46,168.39,165.93,165.19,164.28,164.88,166.4,167.2,168.64,165.18,168.03,168.33,168.89,170.38,170.86,172.05,172.56,173.63,172.32,170.31,169.59,171.2,170.83,173.25,175.15,175.15,173.63,172.49,170.13,169.25,170.69,168.79,169.09,166.48,166.4,165.89,163.16,159.45,162.31,161.89,161.89,165.82,166.81,169.73,168.79,165.36,167.35,167.36,164.17,163.28,161.92,162.25,163.33,159.84,161.88,160.34,161.18,165.06,166.88,166.88,170.84,168.56,168.01,170.52,170.11,170.2,170.78,175.08,174.58,175.42,174.39,174.22,174.73,174.73,175.63,174.71,174.5,174.05,174.91,174.62,173.58,171.2,174.7,171.63,168.75,171.28,171.55,171.98,170.73,172.21,171.11,173.51,175.9,173.1,173.25,173.69,173.97,175.93,175.19,174.79,174.79,174.79,173.87,174.34,174.34,176.35,179.9,183.07,185.83,187.52,186.05,185.31,185.25,187.85,190.89,190.74,189.22,189.27,186.74,188.18,188.38,189.53,188.1,188.86,189.89,188.88,188.66,192.55,192.72,192.72,198.3,196.93,199.31,201.03,200.94,200.38,199.85,204.22,204.22,204.93,204.96,204.79,204.58,208.46,209.5,209.44,209.4,206.83,207.31,202.77,202.65,202.12,202.7,202.18,207.57,208.95,208.95,213.19,213.57,211.09,211.01,212.91,209.81,210.86,207.9,208.09,206.07,207.75,203.67,205.52,207.75,206.75,206.02,206.44,204.92,200.94,198.28,198.9,193.62,195.55,196.14,200.89,196.54,198.14,198.14,200.6,199.92,199.72,199.72,199.72,202.85,199.54,198.87,199.68,199.42,200.34,200.5,203.29,202.6,204.07,203.43,201.71,204.25,201.86,203.18,202.95,201.39,198.77,201.03,203.31,202.86,201.04,202.16,202.06,203.91,204.41,203.06,202.25,202.74,199.02,201,201.47,201.79,201.6,202.69,204.61,207.19,205.49,206.75,207,209.32,211.96,213.7,213.7,213.01,217.18,218.5,220.55,215.15,215.15,215.59,214.66,209.59,209.26,206.84,206.81,204.52,197.8,196.75,200.93,201.23,204.24,199.14,187.57,164.32,181.12,183.28,181.93,182.94,182.94,189.25,190.35,191.83,198.81,195.29,198.81,198.23,199.59,200.39,199.06,199.99,200.43,200.38,201.87,202.14,202.07,193.51,191.47,190.08,189.16,188.87,186.05,192.39,191.08,191.08,189.1,190.02,194.07,197.04,197.04,198.17,197.81,203.32,208.04,198.06,201.89,197.48,201.37,201.8,205.45,203.38,205.16,205.7,206.87,206.87,208.46,204.65,203.24,203.61,203.47,200.64,199.03,199.23,198.03,201.65,203.2,205.16,204.13,198.76,198.76,200.96,206.22,205.7,206.32,206.49,205.67,202.25,201.28,201.84,199.64,200.65,200.32,198.62,199.97,202.56,200.79,199.19,200.31,199.57,201.16,205.01,205.15,205.77,204.18,204.55,205.63,205.65,208.14,206.16,206.1,205.61,204.13,202.73,202.15,204.55,203.9,204.39,206.67,210.4,208.38,208.38,208.38,208.38,205.31,209.37,208.83,206.87,204.7,204.7,200.96,200.81,201.47,200.84,203.2,203.85,207.08,208.72,208.58,206.66,203.8,205.87,206.39,206.7,201.2,202.65,202.83,204.05,202.59,202.67,202.67,203.52,206.12,204.49,204.62,205.12,204.57,202.03,202.54,202.54,199.73,199.23,199.82,194.07,197.36,194.99,195.45,196.94,192.67,193.41,192.18,192.32,192.16,193.54,195.33,197.68,197.19,197.19,196.8,196.44,197.34,198.63,197.44,193.89,186.04,186.08,186.61,181.43,176.44,162.63,172.43,165.65,180.77,175.43,177.5,178.99,177.17,179.56,181.41,179.05,178.74,182.13,183.02,186.5,187.2,187.2,188.27,190.4,192.38,192.38,192.38,192.11,192.89,195.89,196.63,199.44,199.15,197.21,197.2,195.86,196.03,194.82,193.19,194.1,196.04,197.04,197.03,200.75,198.3,195.72,195.59,197.16,196.16,197.13,198.95,199.59,200.68,199.39,197.62,200.11,201.29,203.11,201.03,200.59,200.33,202.61,203.4,206.76,209.72,211.48,208.86,207.69,207.81,207.94,206.78,207.3,208,207.08,206.68,206.11,207.25,207.17,208.41,207.99,207.99,207.75,215.05,218.47,216.54,214.14,212.45,212.35,214.52,213.11,210.45,211.8,213.08,214.46,218.44,218.44,223.13,226.03,222.77,226.58,228.33,227.45,224.02,222.56,222.68,223.6,221.44,222.09,223.71,223.13,220.36,221,219.06,222.41,224.7,227.96,227,228.98,231.77,233.84,233.84,234.54,233.95,236.63,235.29,237.63,237.63,238.34,238.99,236.9,235.28,234.69,232.7,234.72,239.07,250.43,250.46,249.33,253.75,251.18,251.18,244.7,249.01,252.17,248.53,256.91,257.59,257.55,254.07,257.5,263.84,262.31,267.99,268.09,273.76,273.76,268.98,262.27,265.78,262.61,265.93,265.57,266.72,267.86,263.13,262.85,254.39,253.52,260.24,253.99,253.99,254.16,258.86,262.04,262.49,257.52,257.52,260.46,266.53,263.73,264.2,264.58,264.31,261.94,265.53,262.04,257.94,258.62,255.95,258.59,263.26,263.32,262.96,263.29,265.08,263.92,262.94,262.94,262.94,270.74,274.32,271.41,267,271.3,271.3,279.7,283.84,282.63,281.72,279.88,276.79,275.66,280.43,281.26,276.23,278.57,278.71,278.79,278.52,275.03,285.82,283.59,281.11,283.38,294.4,301.12,301.12,301.07,297.42,296.71,295.46,298.48,300.17,296.82,296.82,299.4,305.99,306.88,307.39,303.25,293.96,283.34,288.73,290.52,275.42,283.35,287.41,284.42,281.11,280.76,280.49,288.53,278.78,278.78,269.08,272.93,280.75,279.99,278.78,271.01,266.72,280.7,274.03,277.48,278.99,279.08,294.11,291.96,297.33,295.13,302.31,303.65,310.88,305.43,307.26,310,311.23,308.9,311.91,316.2,312.96,312.96,309.66,310.85,310.85,310.85,310.85,328.2,327.57,326.02,327.72,330.49,327.26,320.76,317.66,316.27,312.37,322.19,330.84,340.34,339.49,339.51,337.91,346.46,349.62,348.57,357.28,352.42,347.81,334.42,341.69,335.22,335.42,344.84,362.06,362.52,365.12,371.13,372.16,377.92,364.52,361.32,377.99,362.29,362.85,365.95,368.11,359.01,364.29,364.26,356.52,349.01,353.84,358.09,351.23,353.84,359.11,349.1,335.03,335.03,345.95,345.34,346.94,337.48,339.15,325.75,320.89,323.15,336.18,333.01,334.07,346.3,343.08,342.68,349.8,349.8,352.7,356.79,358.91,361.56,352.36,341.22,345.87,344.82,342.27,343.99,346.1,345.42,346.85,346.36,345.86,335.99,335.41,339.62,346.82,340.92,340.26,340.93,334.35,331.64,331.59,333.89,335,339.61,339.61,339.61,339.61,342.2,346.64,344.1,342.03,348.67,360.18,356.8,365.35,369.2,365.81,360.62,360.57,360.57,354.02,353.85,336.51,341.21,339.08,334.68,337.53,328.58,327.46,324.83,330.47,334.05,337.73,330.58,329.49,329.49,324.83,319.03,300,307,315.8,319.92,317.68,319.36,311.63,307.44,308.3,310.49,294.78,294.78,306.32,297.79,300.33,306.66,313.76,315.25,316.7,321.8,313.11,311.43,313.46,310.03,312.42,300.67,306.52,303.98,303.12,312.17,315.91,320.91,318.69,314.42,316.61,314.68,313.12,316.47],"S&P500":[null,100,99.54,99.54,100.38,100.96,100.88,101.23,100.87,100.87,101.16,100.94,101.13,101.13,100.83,101.01,100.64,100.98,100.71,101.37,102.18,102.11,102.02,101.41,101.32,101.35,101.4,102.14,101.93,101.95,102.02,102.61,102.97,103.51,103.93,104.45,104.36,104.53,104.53,105.16,105.05,105.09,105.25,105.36,105.09,106.52,105.9,105.95,105.6,105.3,105.06,105.14,105.48,105.52,105.17,106.05,105.87,105.73,105.52,104.21,104.41,104.3,104.21,104.1,104.86,104.97,105.28,105.04,104.87,104.93,104.61,104.81,104.73,104.8,104.65,104.25,103.54,103.54,104.43,104.13,103.95,104.74,104.42,105.55,106.2,106.14,106.2,106,106.18,106.31,106.17,106.24,106.67,106.67,106.56,106.69,106.45,106.3,106.8,106.73,104.79,105.18,105.89,106.44,106.63,106.9,107.37,107.41,107.41,107.28,107.23,108.04,108.44,108.31,108.01,108.18,108.2,108.11,108.01,108.5,108.39,108.14,108.18,109.08,108.35,108.28,108.24,108.4,108.44,107.56,108.51,107.58,107.74,107.99,107.99,108.15,107.14,107.82,107.92,107.84,108.62,108.83,109.34,109.33,109.4,109.98,109.97,109.93,109.81,110.13,110.16,110.05,109.91,109.83,110.1,110.15,109.91,110.12,110.3,110.03,109.99,108.4,108.54,109.63,109.57,109.73,108.04,107.84,107.96,109.04,108.66,108.43,108.62,108.67,108.76,109.26,109.89,110.11,110.11,109.27,109.62,109.6,109.43,110.62,110.99,111.08,110.95,111.16,111.32,111.44,111.51,111.17,111.25,111,111.01,111.46,111.59,112.01,112.44,112.69,112.83,113.46,113.34,113.14,113.4,113.6,113.41,113.51,113.71,113.79,113.87,113.91,114.49,114.04,114.22,113.69,113.83,114.75,114.39,114.49,114.68,114.7,115.05,115.2,115.18,115.34,114.91,114.81,114.92,114.65,114.02,114.96,114.65,114.8,115.55,115.46,115.46,115.7,115.66,116.8,116.75,117.71,117.47,117.35,116.91,116.89,117.24,117.88,118.26,118.44,118.39,117.91,118.96,119.6,119.22,119.12,119.35,119.3,119.3,119.17,119.27,119.49,118.87,119.85,120.62,121.11,121.96,122.16,122.32,122.18,123.04,123.87,123.87,123.44,124.6,124.4,124.94,125.95,126.23,126.15,126.23,127.73,126.87,125.48,125.54,125.46,122.8,117.77,119.82,119.22,114.75,116.46,118.08,118.39,119.98,121.43,121.47,121.47,120.76,120.1,120.22,122.14,123.58,122.01,120.65,119.05,119.65,120.97,121.29,121.23,121.77,123.89,123.73,122.94,122.24,122.14,122.35,120.61,120.79,120.57,117.54,115.07,118.2,116.15,115.82,117.41,117.41,114.79,116.24,117.58,118.39,115.79,116.18,118.12,117.47,118.44,118.1,119.05,120.32,120.42,119.73,118.71,118.72,117.13,117.35,118.57,118.7,117.73,118.03,117.18,116.92,118.41,118.82,118.79,119.94,121.07,121.27,121.38,120.55,121.04,120.93,120.62,121.51,121.13,121.52,121.27,120.99,120.99,119.59,121.11,120.27,121.58,122.12,122.21,123.26,123.17,123.55,123.69,123.9,123.4,123.71,123.58,123.32,122.82,123.03,122.25,122.48,120.8,121.06,120.02,120.76,120.86,121.23,120.63,120.63,121.67,122.7,123.78,124.21,123.33,124.41,124.54,124.42,124.91,125.18,124.69,124.57,124.8,125.39,126.53,126.15,125.32,124.6,125.21,125.08,125.7,126.28,126.73,127.08,127.05,126.87,125.96,125.46,126.26,125.3,126.29,126.71,127.02,127.28,127.23,127.02,127.81,128.79,128.82,129.56,128.98,129,129,128.79,128.42,127.96,127.67,127.91,128.39,128.44,129.12,129.15,128.43,129.12,129.28,130.3,130.25,129.79,129.62,129.2,129.55,129.55,130.02,129.97,130.07,129,128.29,128.24,128.06,123.85,121.3,123.02,122.3,124.93,124.89,123.1,123.05,122.52,121.85,118.09,120.29,118.2,117.43,119.27,120.56,121.83,121.06,121.74,122.5,125.1,124.79,123.64,121.21,121.03,120.11,121.38,121.65,119.63,117.46,117.81,117.81,117.04,118.86,119.25,121.99,121.72,122.71,124.06,120.04,120.04,119.86,117.06,117.27,117.23,117.86,117.84,115.59,113.19,113.2,111.46,109.7,107.44,104.53,104.53,109.71,110.65,110.51,111.45,111.59,108.83,112.57,113.36,114.46,114.92,115.44,115.43,114.82,116.05,116.31,117.19,118.74,118.74,117.06,117.31,117.48,118.47,117.54,117.37,119.2,120.22,120.33,121.15,121.72,121.44,120.31,120.39,120.48,122.03,122.4,122.07,123.4,123.4,123.59,123.81,123.37,124.16,124.31,124.21,124.15,123.8,124.65,124.17,124.03,123.22,122.21,121.95,123.74,124.11,124.97,124.86,125.48,125.95,125.93,125.56,126.93,124.52,124.41,125.31,124.72,125.17,126.01,127.47,127.47,127.75,128.01,128.61,128.74,127.96,128.41,128.41,129.26,129.18,129.25,128.95,129.15,129.15,129.29,130.43,130.14,130.09,130.7,130.84,130.97,129.99,129.71,130.96,130.37,128.22,128.02,127.63,128.1,125.01,126.02,126.75,127.88,127.13,126.27,127.35,126.99,125.47,125.64,125.64,124.59,123.73,123.99,122.35,122.02,124.63,125.65,126.42,127.75,128.34,128.3,128.04,128.56,128.35,128.47,129.72,130.11,131.34,131.17,130.95,129.7,129.54,130.04,130.79,131.79,132.18,133.19,133.19,132.95,132.31,132.47,133.07,133.37,133.99,134.01,133.56,132.68,133.16,132.34,132.71,133.62,134.25,133.54,134.53,134.31,133.96,132.5,131.31,130.36,126.47,128.12,128.22,130.62,129.76,128.16,130.1,126.29,126.6,128.43,129.98,128.95,130.02,129.95,126.58,127.97,127.56,128.4,130.02,130.11,130.11,129.21,130.61,132.31,132.43,132.42,132.46,133.42,133.8,133.71,133.29,133.63,133.68,133.68,133.02,133.01,131.89,132.7,132.38,131.68,132.34,130.72,128.38,129.4,131.24,130.66,128.62,129.79,130.63,132.06,131.87,133.19,132.92,133.29,132.76,133.68,133.2,133.58,133.83,134.38,135.13,135.02,135.46,135.05,136.35,136.86,136.69,136.79,137.16,137.52,137.25,137.46,137.56,137.67,138.73,138.8,138.72,138.2,137.98,138.28,139.32,139.62,140.21,140.21,139.65,138.44,137.52,138.39,138.6,139.86,139.42,139.27,139.67,140.87,140.88,141.89,141.94,141.88,142.51,143.21,143.34,143.31,143.31,144.04,144.05,143.22,143.64,144.84,143.82,144.33,143.92,144.63,145.59,145.17,146.19,145.97,146.24,147.46,148.03,148.03,147.64,147.68,147.85,146.51,144.21,145.66,145.53,145.99,143.4,144.44,146.61,148.26,148.75,147.95,149.03,149.28,150.25,150,150.28,150.28,149.84,150.55,149.97,148.39,143.42,139.08,138.55,132.43,131.34,137.39,133.53,139.16,134.44,132.15,122.11,128.14,121.88,110.29,120.53,106.09,112.45,106.62,107.12,102.47,99.47,108.81,110.06,116.93,112.99,116.78,114.91,109.84,112.34,110.64,118.42,118.23,122.26,124.03,124.03,122.78,126.53,123.75,124.47,127.8,125.52,121.66,124.45,124.39,126.12,127.97,127.3,130.69,129.48,125.85,126.39,127.53,126.64,128.1,130.26,130.27,127.6,125.37,126.82,127.32,131.33,129.95,132.12,131.09,131.4,131.4,133.01,134.98,134.7,135.35,135.85,136.97,138.84,138.37,142,143.71,142.59,141.83,133.47,135.21,136.34,138.92,138.42,138.51,137.72,138.62,139.21,135.61,137.1,133.78,135.74,137.84,138.53,139.16,139.16,141.37,139.84,140.93,140.14,141.6,140.28,142.16,143.45,142.96,143.37,144.57,144.82,145.65,143.85,142.96,144.02,143.09,144.87,144.32,145.43,146.48,147,147.95,148.9,148.99,149.4,148.21,150.29,149.98,149.95,150.36,150.71,150.04,150.52,151.03,152.55,153.1,154.66,154.92,155.96,155.62,156.79,159.2,153.61,152.36,152.36,148.13,151.11,148.46,148.54,150.43,151.21,150.52,149.25,147.58,145.87,147.41,143.91,144.34,146.65,149.01,148.29,149.52,150.31,148.87,151.54,149.43,152.03,153.24,154.59,157.13,156.14,155.1,154.87,154.89,152.36,153.08,152.74,153.54,154.07,151.2,150.75,145.43,147.16,145.38,147.17,149.79,153.09,156.07,156.03,157.85,157.63,158.84,157.25,159.39,161.25,160.48,158.62,159.25,158.16,159.06,161.63,161.37,161.37,161.76,161.01,162.83,163.12,163.02,164.46,164.14,164.6,163.29,163.08,162.87,162.16,164.26,164.55,165.5,164.92,164.27,163.93,164.05,164.63,164.63,166.07,165.7,165.92,166.99,164.53,165.69,166.64,169.11,170.04,168.93,169,169.38,168.75,167.53,167.53,168.9,171.25,171.3,170.79,171.41,171.15,166.76,168.38,165.13,167.78,170.11,170.29,172.13,172.8,174.08,173.89,173.83,174.12,174.94,174.94,174.84,174.78,174.01,173.69,172.35,172.56,174.52,170.25,169.44,173.47,172.07,169.82,167.54,170.81,169.89,172.3,173.34,175.14,175.32,176.46,176.18,176.69,174.08,173.97,175.19,173.86,172.91,173.81,176.7,176.55,175.99,176.63,178.72,178.72,181.3,181.12,181.39,182.16,183.56,183.53,184.13,183.38,185.41,186.08,185.09,183.84,185.55,183.84,185.85,186.18,186.14,185.98,187.24,185.89,186.4,185.16,185.29,186.8,188.18,186.21,184.6,180.64,182.84,185.57,185.1,183.52,182.98,184.91,184.77,186.6,186.2,186.55,186.77,186.91,186.91,186.82,187.09,186.41,188.06,187.91,187.94,187.6,188.47,188.84,189.18,188.8,187.78,187.7,185.24,187.83,188.79,188.59,189.68,190.32,190.76,190.81,191.06,192.06,193.5,193.5,193.11,193.76,192.1,194.27,194.94,194.25,194.48,193.84,192.38,189.33,192.2,193.78,194.17,196.14,196.61,195.68,195.65,196.47,195.41,195.05,196.65,195.74,196.91,197.24,197.06,197.25,197.51,198.32,198.64,199.16,197.76,195.63,195.88,197.47,199.16,199.45,199.9,198.73,200.48,201.35,201.07,201.14,201.71,201.64,201.64,200.96,200.69,199.77,198.22,198.68,197.53,199.21,198.9,197.09,193.74,193.58,195.43,197.8,198.09,197.54,193.51,193.82,191.51,193.71,191.19,193.21,194,195.61,195.23,193.89,193.43,194.01,197.32,198.79,199.46,200.94,201.67,202.28,202.06,203.02,203.39,202.36,204.35,204.75,205.12,205.87,207.2,208.07,208.85,209.03,208.3,206.59,206.7,208.2,208.19,209,208.45,209.16,208.87,208.2,208.54,209.02,209.02,204.27,206.97,203.04,200.65,203.49,201.77,204.14,208.37,209.01,207.51,209.49,207.58,206.03,209.4,207.56,205.43,203.09,206.7,208.8,210.1,210.1,213.01,212.8,213.09,212.46,211.9,213.25,213.12,208.98,208.78,207.94,207.64,209.54,210.13,207.14,207.31,207.31,203.49,201.52,199.3,195.53,196.07,193.68,193.39,192.35,197.04,200.76,202.13,204.04,199.06,200.09,199.35,201.02,203.94,200.25,196.45,195.69,198.78,198.95,194.74,193.35,193.35,191.39,187.86,190.67,194.94,194.46,191.45,195.02,194,192.46,186.78,185.43,190.19,189.37,186.92,185.53,189.5,193.75,196.14,198.43,198.34,200.58,198.12,200.96,201.98,203.42,205.92,204.62,201.42,202.1,203.74,201.18,199.23,200.08,199.54,196.18,195.51,197.69,195.29,195.29,195.25,198.39,198.26,195.34,189.92,191,185.63,186.01,190.62,183.7,184.74,185.64,191.18,184.37,183.32,177.45,177.88,174.95,174.73,178.9,178.19,181.79,174.44,173.43,173.45,176.67,175.23,176.89,180.41,184.87,184.87,183.71,182.34,185.7,182.66,183.23,184.98,182.98,178.63,173.43,166.71,166.08,168.5,163.02,163.38,163.38,167.38,167.16,168.75,173.91,173.4,169.9,169.78,168.29,170.07,170.07,170.34,170.95,173.51,173.36,171.36,169.78,169.02,168.52,171.75,170.32,175.02,176.05,177.79,176.13,176.36,174.33,178.89,181.06,183.63,183.11,181.89,184.73,184.59,184.29,184.06,183.28,187.18,187.05,190.29,191.05,191.41,190.02,190.45,187.99,183.97,183.56,184.09,186.69,180.4,179.2,177.22,175.84,176.36,174.47,174.47,173.75,176.94,178.11,180.83,182.74,174.84,175.44,173.45,172.2,173.39,171.43,168.5,167.08,164.2,162.5,162.16,165.35,161.85,159.41,163.54,168.54,168.2,166.48,161.82,160.6,159.56,159.03,163.16,159.3,163.52,165.39,164.28,162.98,166.84,168.83,171.57,170.3,169.27,173.44,172.14,171.44,167.15,165.38,167.64,169.25,170.19,166.66,175.9,177.52,175.94,177.47,176,175.46,176.3,175.61,178,179.05,179.05,179,176.23,175.95,181.4,181.24,181.02,177.78,175.22,174.9,176.21,174.92,177.42,178.71,177.63,173.2,171.27,169.73,169.91,172.43,169.94,170.94,170.94,170.24,168.2,171.14,170.7,170.7,170.02,171.3,169.3,173.17,173.04,174.25,176.49,177.09,177.8,177.8,177.43,174.67,173.34,176.62,178.72,178.59,178.56,180.52,180.97,178.63,181.24,183.14,185.83,183.9,182.77,185.13,183.08,181.46,181.86,183.94,183.89,184.4,181.86,181.35,181.35,177.72,177.44,178.38,176.5,177.05,176.51,175.68,177.01,179.87,179.99,177.23,177.48,174.2,171.68,171.42,174.25,173.03,176.07,174.13,175.68,177.96,175.03,175.56,176.55,176.84,176.56,179.07,180.1,182.7,183.37,182.31,181.85,182.51,182.51,182.69,182.68,181.92,184.34,183.96,184.56,184.72,184.71,183.61,183.77,183.93,181.02,180.33,183.85,185.37,185.3,183.15,181.87,180.56,183.89,183.98,183.13,183.96,183.64,183.35,183.9,182.72,184.9,186.64,186.37,186.4,184.31,182.96,184.56,186.97,186.97,186.97,185.83,187.66,190.39,190.01,190.46,189.73,190.9,191.12,192.9,194.24,194.4,196.77,196.05,196.05,195.12,194.09,194.81,193.32,192.46,194.66,194.59,195.46,197.86,198.09,198.09,197.7,196.14,195.57,196.04,197.37,198.83,200.51,200.31,201.08,202.51,202.99,201.62,201.68,202.5,203.07,203.03,201.73,203.72,204.02,203.48,200.66,200.15,199.09,200.89,200.04,198.63,198.68,198.47,199.61,197.3,195.81,194.3,194.27,195.61,195.07,197.22,194.57,195.87,197.1,199.96,200.73,200.41,200.77,200.77,199.92,198.53,197.89,198.18,199.51,198.37,198.62,200.29,197.86,198,197.57,195.72,192.51,192.07,192.84,190,190.04,191.16,190.64,190.66,188.04,189.56,189.32,191.55,192.76,193.76,194.6,193.38,192.41,194.45,194.43,191.82,190.2,187.8,187.49,188.85,186.14,183.94,183.05,185.25,186.45,188.41,191.96,193.77,194.11,194.66,194.85,193.28,196.3,196.13,199.87,200.19,200.43,200.69,202.17,201.76,202.58,202.58,202.7,202.31,202.51,202.31,203.08,204.27,203.17,203.05,202.26,203.87,204.71,205.51,206.45,209.27,209.83,209.81,210.76,212,208.88,211.04,211.39,211.39,212.28,212.58,212.66,212.06,210.86,209.17,208.45,208.83,211.78,211.47,212.67,212.53,212.68,212.68,211.89,210.7,212.56,215.17,215.65,216.28,216.45,217.59,217.45,219.09,218.96,215.43,218.12,220.46,219.75,220.26,222.08,222.2,223.48,223.27,220.21,222.32,223.62,222.54,222.54,221.21,221.49,226.16,226.24,225.39,225.77,225.4,226.58,228.39,228.12,225.79,226.95,229.29,227.79,227.54,230.09,229.64,228.99,227.5,228.94,230.23,232.28,233.03,232.71,232,231.35,233.34,233.6,233.6,233.13,231.45,231.7,228.84,231.38,231.29,231.63,229.44,231.15,227.78,225.04,224.58,223.28,222.79,220.84,222.77,225.43,225.48,224.45,226.74,227.46,223.88,223.11,225.15,227.98,230.33,230.64,230.64,231.81,232.2,232.14,233.26,236,235.5,235.78,235.99,236.58,235.94,234.2,235.84,235.84,235.9,234.16,232.76,234.63,234.9,235.25,238.04,237.99,237.72,238.34,238.98,241.01,241.58,241.48,243.33,243.95,243.95,243.33,242.95,242.21,243.16,243.54,243.76,242.77,243.42,244.93,246.17,246.17,247.51,247.76,247.95,250.48,248.28,249.65,250.36,251.96,248.45,246.51,244.75,247.39,247,241.29,240.04,242.71,242.9,241.7,245.52,242.15,237.7,230.58,232.97,231.16,236.49,237.6,237.61,241.61,242.53,246.45,246.94,249.34,248.84,249.9,247.67,250.51,249.72,250.12,248.62,248.61,251.12,251.12,245.81,245.42,244.68,240.45,243.24,244.33,246.93,248.78,250.13,250.44,250.51,249.78,254.02,253.53,254.24,254.88,254.41,255.43,255.11,256.19,253.81,253.84,253.41,255.69,253.24,255.69,257.51,256.98,258.53,260.52,258.54,259.75,259.71,260.74,260.26,260.14,257.75,258.3,258.22,258.91,259.33,258.47,253.66,254.7,253.98,257.1,263.6,265.56,266.56,266.81,266.04,266.1,264.49,261,262.02,263.06,263.07,264.47,265.39,266.19,267.72,266.7,266.7,268.19,268.85,268.97,270.6,270.09,270.77,269.1,268.31,270.5,269.03,269.03,270.05,269,261.07,260.84,263.68,265.6,268.53,268.53,268.43,265.46,262.62,261.49,260.91,264.2,265.66,262.71,263.12,263.12,259.06,259.47,259.77,264.53,263.97,266.61,266.61,268.94,270.59,272.03,271.26,267.3,269.76,268.5,269.92,268.56,266.51,268.44,269.49,270.47,267.91,269.71,269.8,269.06,271.87,271.85,271.85,272.52,273.16,271.98,267.34,266.01,264.76,264.8,260.6,264.73,260.07,256.89,259.76,255.13,256.54,249.62,247.73,248.94,245.48,250.7,252.31,249.62,252.32,251.77,251.97,256.42,256.82,253.96,253.12,248.12,249.5,250.44,252.13,239.92,225.59,225.06,221.53,242.61,234.21,238.45,240.34,239.93,234.55,234.86,234.86,229.33,235.09,239.01,243.85,245.65,245.8,247.23,247.6,249.15,252.82,251.21,249.28,250.36,251.81,251.63,259.83,261.71,261.98,263.06,264.9,265.14,264.11,259.85,259.73,257.99,257.99,263.27,261.8,262.85,262.83,263.91,265.44,265.46,264.06,266.77,267.02,268.48,267.74,268.77,265.73,268.23,265.99,265.9,265.9,265.32,267.87,270.85,270.85,273.02,274.45,275.87,275.56,276.87,279.17,279.17,276.98,276.78,278.46,279.22,278.3,278.69,277.59,278.48,279.97,279.95,280.34,280.52,282.71,282.91,284.03,284.08,283.24,282.89,281.84,277.34,281.42,280.06,282.1,281.87,284.07,283.36,286.57,287.5,287.59,286.75,286.72,285.04,284.35,283.21,287.51,286.29,287.47,288.16,289.07,287.22,287.22,285.23,286.68,289.08,288.16,288.77,289.54,290.41,292.87,292.73,294.11,293.73,293.45,294.85,296.29,297.6,295.96,295.12,293.64,295.37,296.15,297.36,298.37,298.56,298.58,299.67,298.52,300.26,299.44,291.32,295.86,295.4,296.59,294.72,296.28,299.44,299.45,297.85,299.58,301.95,305.66,306.36,306.35,303.31,304.11,304.63,301.06,302.16,298.78,299.16,303.76,304.39,304.59,299.54,299.39,296.65,294.2,295.3,290.71,293.56,298.1,300.8,302.88,302.88,304.5,302.88,303.63,304.53,304.86,305.45,304.39,304.12,306.18,306.81,303.54,303.06,302.33,298.83,301.2,303.86,305.81,307.2,308.19,308.19,308.1,307.02,306.6,304.34,304.92,306.86,308.76,307.7,307.72,309.71,310.2,309.6,307.95,308.74,308.55,308.55,302.18,305.68,307.36,307.46,309,310.26,310.24,309.84,308.5,310.17,307.56,306,302.25,308.2,309.65,308.63,308.61,303.78,303.93,303.93,304.24,305.94,305.07,307.19,304,306.33,308.82,307.16,305.83,305.95,303.06,305.41,303.69,299.65,302.14,301.5,301.25,296.66,294.86,297.85,298.59,294.53,293.72,289.27,292.59,291.49,293.07,287.97,283.15,282.04,290.25,292.33,292.66,292.66,293.96,294.18,301.56,303.42,303.07,306.16,309.76,312.23,313.05,316.82,316.07,314.06,317.34,316.03,318.55,318.95,317.38,317.26,320.51,321.44,320.14,322.74,327.45,326.2,328.95,329.57,329.04,330.96,333.5,329.37,329.13,326.93,330.46,331.03,332.26,332.26,334.29,334.35,336.27,337,337.89,338.32,335.83,337.19,328.27,329.25,328.4,323.08,328.74,330.4,335.86,333.95,329.89,333.47,333.47,332.23,327.46,327.14,327.11,326.95,330.79,333.41,332.7,332.7,332.7,335.11,333.61,332.67,335.38,336.79,334.12,335.38,336.66,334.94,331.56,330.92,333.85,333.4,329.37,329.53,329.58,330.28,325.27,330.67,332.99,337.91,343.96,343.38,342.78,344.9,344.7,343.59,344.49,346.74,346.15,344.34,341.97,342.69,339.72,341.2,340.24,341.32,341.25,343.71,342.86,341.72,339.29,340.85,344.46,343.16,343.16,341.16,339.51,337.52,340.42,338.78,337.25,335.75,339.57,340.13,345.21,345.21,342.6,342.52,344.26,341.61,341.04,340.18,340.84,343.34,345.62,347.62,346.86,345.24,347.29,347.1,347.02,343.18,344.29,340.53,341.92,342.89,344.88,340.71,338.94,341.3,343.34,344.29,343.24,337,335.28,336.51,341.83,326.94,327.97,335.66,334.37,338.75,337.55,336.18,329.73,326.35,325.6,319.03,307.23,321.76,320.15,319.34,319.34,324.44,326.54,329.18,329.05,329.26,324.42,321.11,322.64,322.69,313.28,314.16,310.53,306.48,310.06,319.95,324.61,326.74,325.35,328.04,330.37,330.37,329.84,329.84],"SK하이닉스":[null,100,100,102.46,105.7,104.03,105.03,107.38,110.85,111.3,115.44,113.2,112.53,110.29,110.29,109.28,110.96,109.96,113.65,115.44,115.66,119.24,119.24,119.24,120.13,120.81,118.12,120.13,120.13,119.24,122.15,117.9,111.86,113.42,108.39,107.16,110.96,112.75,111.63,113.87,113.2,112.3,106.26,102.91,104.47,104.47,106.71,105.37,110.4,109.17,107.38,107.38,110.07,114.09,112.53,109.17,109.96,104.59,106.49,106.38,108.84,108.39,110.74,113.42,113.65,114.77,113.87,112.98,115.88,114.09,112.53,110.51,111.41,109.62,109.28,109.62,111.3,111.41,110.07,112.3,111.52,114.99,116.33,117.23,117.23,120.13,119.91,120.81,120.81,123.94,123.94,125.06,125.06,127.29,127.29,124.38,126.17,123.71,124.38,123.71,122.37,124.61,121.25,125.28,123.27,124.83,124.83,127.74,129.53,128.41,127.52,126.17,127.74,125.5,125.5,126.4,126.85,130.43,128.64,131.54,132.66,135.57,135.35,140.49,143.18,144.97,145.41,145.41,151.01,154.81,150.34,153.24,150.78,148.32,147.2,152.13,152.35,148.99,150.56,154.36,154.14,157.94,159.06,159.28,158.39,158.84,159.51,159.28,163.31,157.49,149.44,153.02,144.52,147.65,146.53,152.13,146.53,143.18,143.4,148.32,143.62,144.07,137.36,145.64,145.64,147.87,148.55,149.89,150.34,152.57,152.13,152.35,153.02,151.9,151.23,153.24,153.47,153.69,152.35,156.38,160.4,159.73,162.42,165.1,167.11,169.35,171.81,172.71,178.3,177.18,180.54,185.91,185.91,193.06,193.06,184.34,186.13,185.46,185.46,185.46,185.46,185.46,185.46,185.46,198.43,199.33,197.99,192.62,188.37,186.8,180.98,176.73,181.66,189.49,183,182.77,176.06,175.39,178.52,183.89,190.83,186.58,188.81,186.8,184.34,186.13,184.34,183.45,184.12,186.58,183.45,184.56,185.68,183.67,190.16,194.18,189.49,190.38,185.91,184.79,184.34,171.81,173.15,176.96,174.27,173.38,170.02,176.06,176.06,174.05,171.81,170.02,169.35,172.71,179.42,179.42,172.26,171.59,171.59,165.55,168.01,171.14,171.14,171.36,173.83,172.48,177.4,174.94,172.04,163.09,162.42,166.44,162.64,166.44,165.77,168.23,163.98,159.06,159.51,161.97,169.57,168.9,168.46,163.53,164.43,166.44,161.52,157.05,157.05,159.06,165.32,164.21,166.67,173.83,173.6,173.6,173.6,171.14,168.9,172.04,169.8,172.93,173.38,176.06,171.81,171.81,173.15,175.17,184.34,185.01,186.8,186.35,189.93,201.34,202.91,200.45,200.89,201.12,200.45,197.76,198.21,185.91,187.92,182.1,179.64,179.64,181.88,181.88,183,179.87,185.46,179.64,180.31,179.87,181.66,187.92,188.37,187.92,185.23,189.26,196.64,188.81,188.81,183.67,184.34,193.51,194.85,189.04,189.04,185.91,185.46,185.68,185.68,186.8,186.58,191.95,192.62,191.05,189.26,194.63,193.96,196.64,199.33,199.33,213.2,211.63,212.98,211.41,212.08,212.53,208.95,204.47,200.89,203.58,203.58,203.36,197.76,199.55,197.76,197.76,193.06,194.63,187.92,188.14,196.42,197.99,200.22,189.71,188.59,190.6,186.8,191.72,187.25,192.62,190.16,192.84,190.83,195.97,195.3,194.18,191.5,198.66,199.78,198.21,199.78,202.01,196.64,182.77,187.02,180.09,185.91,192.62,192.17,193.06,191.5,186.13,186.35,177.63,180.54,178.52,174.5,168.01,168.68,169.8,169.8,167.11,166.67,167.11,175.39,178.52,181.43,183,186.8,184.34,185.23,185.01,185.68,180.31,181.66,178.97,176.29,169.8,171.14,171.36,168.01,166.67,173.83,172.71,174.5,176.29,176.96,171.59,171.59,171.59,171.59,167.79,163.53,164.88,160.4,160.4,156.6,157.27,159.28,159.28,157.27,154.36,161.97,157.27,155.93,157.49,153.69,158.39,156.6,154.59,149.22,144.74,149.89,149.44,152.57,152.57,152.8,162.42,157.72,156.82,158.39,163.09,163.09,166.67,160.85,157.49,160.63,156.82,156.15,151.01,152.35,155.03,155.03,158.61,158.39,160.85,159.96,155.7,157.72,154.36,152.57,147.65,149.44,146.53,145.19,148.1,146.53,138.26,139.15,136.69,134.9,131.1,134.23,135.12,135.12,134.45,137.81,135.35,135.35,135.57,129.08,130.43,131.32,132.44,142.28,146.09,145.64,138.93,143.18,144.97,145.19,144.52,149.89,148.99,149.44,157.72,166.89,160.63,164.21,169.8,165.32,169.8,169.8,169.8,169.8,171.59,164.43,165.77,169.8,170.47,173.15,165.1,167.11,164.88,169.35,171.59,171.59,168.68,168.23,164.88,156.6,156.6,156.82,155.93,152.35,152.35,149.22,148.99,151.45,149.44,150.56,152.35,151.68,152.13,157.72,169.8,170.25,163.09,162.64,164.21,161.74,166,171.36,170.92,178.75,175.39,176.73,174.27,174.05,175.84,175.39,174.72,178.3,179.87,179.42,177.18,183,180.09,181.21,175.62,179.42,175.84,178.97,176.73,176.73,180.54,179.87,179.87,178.75,179.64,170.02,166.44,164.43,166.89,166.67,160.85,160.18,158.61,157.27,154.14,152.13,151.23,149.66,147.43,147.87,147.43,146.09,148.99,145.64,145.64,145.64,146.31,149.44,150.34,146.98,142.06,141.16,142.51,141.83,150.34,150.56,147.43,149.66,149.22,154.14,157.05,155.48,156.6,159.73,154.59,157.05,153.02,150.78,156.15,163.09,168.9,167.11,170.47,170.25,166.89,167.11,171.81,175.39,176.29,173.6,177.18,178.52,172.26,176.51,172.04,173.83,170.25,168.68,161.07,163.98,161.74,163.98,166.67,166.67,172.04,172.04,170.92,168.01,170.92,169.57,165.1,166.44,160.63,163.31,163.98,163.98,173.15,173.6,172.26,178.97,185.68,183.22,188.59,185.91,184.79,184.79,184.79,177.85,177.63,179.42,185.01,183.89,185.23,186.58,183.22,186.35,182.1,183.89,183.45,177.85,177.85,179.64,179.64,180.98,180.98,176.73,178.97,180.09,181.66,184.34,181.21,173.15,173.38,176.96,173.83,178.97,185.46,185.46,185.68,182.33,183.45,185.91,189.49,190.38,186.8,187.02,184.12,181.88,186.13,186.58,186.58,190.6,191.28,190.83,185.01,180.98,182.77,182.77,184.12,185.01,185.23,180.98,180.09,176.06,173.83,176.29,180.31,180.54,180.54,180.31,186.58,196.64,198.21,207.61,208.05,209.4,212.53,211.63,209.84,209.84,212.08,214.77,210.51,210.51,211.86,211.41,210.96,210.29,217.9,221.48,221.25,224.83,224.83,219.69,221.92,221.48,223.49,222.15,225.95,220.81,220.81,220.81,215.44,219.02,210.29,209.17,211.86,217.23,218.57,224.83,222.15,221.03,223.27,223.71,228.19,233.78,234.9,228.19,231.54,232.66,230.43,222.6,219.24,211.63,207.61,196.64,206.04,207.61,210.96,212.3,207.16,207.16,199.33,191.28,185.23,184.56,180.31,179.87,163.53,154.36,167.34,155.26,176.06,189.04,180.54,186.35,187.25,186.35,175.39,178.97,178.08,185.91,191.95,189.04,190.16,188.14,182.1,184.12,184.12,181.88,188.14,183.45,181.88,187.7,184.79,182.1,184.79,186.58,187.25,187.25,187.25,181.21,181.21,184.34,184.34,190.16,189.04,191.72,187.02,180.31,183.22,181.43,185.01,188.14,186.58,181.88,182.1,183.22,182.1,187.7,182.33,187.02,186.35,198.43,196.2,202.24,203.58,200.89,203.13,197.99,190.6,183.45,191.05,194.18,192.84,191.05,189.93,188.14,192.39,188.59,189.26,187.02,190.38,190.83,188.81,191.05,192.39,189.71,187.25,185.68,185.23,185.68,185.46,185.68,185.01,185.46,183.89,188.14,186.13,184.34,187.25,185.23,185.91,186.13,190.83,185.23,183,182.55,180.54,181.43,180.31,182.1,181.88,181.21,180.54,179.42,179.42,174.72,167.79,160.63,166.67,168.9,172.26,176.29,176.96,174.05,168.01,168.23,168.9,176.06,176.06,175.39,177.63,172.93,171.36,175.39,178.97,183.22,182.33,183.89,187.25,189.04,181.88,187.02,188.59,185.46,184.56,187.92,187.92,187.92,187.92,186.13,185.68,186.58,185.46,185.46,191.28,197.32,193.51,194.85,190.83,193.96,190.6,187.47,186.35,187.7,186.13,184.79,185.46,182.77,178.75,178.08,182.1,186.13,192.62,193.06,192.39,193.51,194.63,197.09,200.67,219.24,219.46,219.24,219.69,216.55,223.71,220.58,217.45,222.37,221.03,218.12,224.83,243.85,249.44,257.27,263.98,257.27,269.57,260.63,258.39,261.74,262.86,262.86,267.34,265.1,259.51,251.68,259.51,263.98,263.98,258.39,259.51,265.1,265.1,281.88,291.95,293.06,300.89,308.72,297.54,288.59,297.54,291.95,285.23,290.83,291.95,291.95,294.18,287.47,302.01,288.59,287.47,275.17,274.05,279.64,290.83,290.83,279.64,285.23,279.64,280.76,281.88,281.88,281.88,295.3,296.42,290.83,281.88,297.54,305.37,309.84,304.25,332.21,316.55,316.55,323.27,328.86,317.67,313.2,303.13,305.37,297.54,306.49,313.2,305.37,314.32,313.2,317.67,308.72,308.72,302.01,298.66,297.54,302.01,295.3,300.89,296.42,314.32,315.44,319.91,319.91,321.03,322.15,313.2,307.61,312.08,306.49,307.61,307.61,308.72,309.84,296.42,297.54,296.42,294.18,302.01,290.83,290.83,286.35,294.18,295.3,295.3,288.59,289.71,290.83,275.17,267.34,262.86,265.1,262.86,270.69,270.69,274.05,274.05,267.34,275.17,275.17,280.76,279.64,284.12,287.47,281.88,288.59,287.47,287.47,285.23,274.05,275.17,286.35,284.12,287.47,289.71,283,278.52,272.93,272.93,277.4,281.88,287.47,281.88,279.64,285.23,278.52,274.05,275.17,279.64,276.29,271.81,267.34,268.46,275.17,276.29,276.29,271.81,266.22,265.1,261.74,267.34,265.1,261.74,259.51,255.03,255.03,251.68,259.51,268.46,270.69,268.46,263.98,259.51,251.68,236.02,224.83,227.07,227.07,227.07,232.66,229.31,229.31,230.43,234.9,231.54,232.66,231.54,231.54,238.26,241.61,238.26,239.37,237.14,233.78,237.14,230.43,234.9,238.26,240.49,240.49,232.66,239.37,239.37,239.37,239.37,236.02,232.66,233.78,231.54,223.71,230.43,223.71,223.71,219.02,215.88,214.09,210.29,210.29,204.7,205.82,209.84,220.13,217.23,218.57,219.02,215.44,220.36,223.71,228.19,227.07,238.26,230.43,238.26,240.49,236.02,237.14,239.37,240.49,243.85,242.73,240.49,238.26,248.32,250.56,247.2,246.09,249.44,267.34,266.22,267.34,262.86,258.39,259.51,255.03,260.63,268.46,263.98,265.1,271.81,268.46,276.29,269.57,271.81,270.69,276.29,277.4,272.93,269.57,278.52,284.12,285.23,286.35,281.88,285.23,284.12,293.06,293.06,293.06,287.47,280.76,279.64,284.12,278.52,286.35,287.47,289.71,287.47,284.12,283,284.12,279.64,266.22,266.22,263.98,263.98,253.91,269.57,269.57,269.57,269.57,277.4,278.52,275.17,275.17,275.17,289.71,295.3,296.42,284.12,291.95,297.54,294.18,294.18,294.18,294.18,274.05,275.17,275.17,275.17,279.64,288.59,288.59,267.34,263.98,263.98,263.98,263.98,259.51,259.51,259.51,259.51,277.4,277.4,276.29,276.29,269.57,263.98,263.98,268.46,270.69,263.98,259.51,261.74,260.63,252.8,253.91,250.56,249.44,248.32,252.8,246.09,241.61,243.85,251.68,251.68,252.8,247.2,241.61,248.32,242.73,244.97,251.68,247.2,246.09,244.97,244.97,240.49,240.49,246.09,247.2,243.85,251.68,247.2,251.68,253.91,248.32,251.68,252.8,242.73,241.61,230.43,237.14,239.37,241.61,241.61,239.37,239.37,239.37,232.66,237.14,236.02,231.54,221.48,221.7,219.02,217.9,215.66,211.41,212.98,206.26,201.79,204.92,212.53,213.2,210.29,203.58,195.75,199.33,206.94,206.04,210.07,212.08,209.62,208.72,210.29,210.29,220.81,225.95,223.71,228.19,229.31,223.71,223.71,224.83,223.71,222.37,219.02,217.23,215.88,218.12,218.12,220.36,215.44,212.75,205.37,208.72,208.72,208.72,216.33,217.23,214.09,215.66,212.98,209.4,208.5,210.51,212.75,206.94,208.5,212.98,206.71,205.15,203.8,205.37,202.24,202.24,202.24,202.24,212.08,208.05,205.82,204.03,201.34,196.87,196.87,192.39,186.8,184.56,183.45,181.66,180.76,185.91,185.91,192.84,200.89,201.12,204.03,204.03,201.79,210.29,212.3,213.65,212.98,214.32,207.83,201.79,202.46,205.37,209.17,210.07,201.34,186.58,185.01,187.7,189.04,185.01,189.04,193.51,196.2,199.55,199.33,209.17,203.36,204.92,204.7,196.2,197.76,193.06,190.6,190.6,194.41,190.38,185.91,187.25,190.16,189.49,183.22,181.21,181.21,176.51,176.29,182.33,181.43,184.12,183,179.42,175.39,176.73,175.17,174.5,177.18,174.05,172.26,172.26,170.02,167.79,167.79,169.35,169.13,181.21,182.1,185.91,192.39,193.51,195.3,194.18,191.72,191.95,192.39,190.38,191.28,195.97,195.97,195.97,204.47,204.47,204.7,202.91,197.99,204.47,204.47,206.26,199.33,203.13,212.3,212.3,209.17,202.68,208.95,205.15,207.83,205.82,206.94,204.03,199.33,207.38,203.58,201.34,200,200,197.09,195.3,200.67,198.88,194.18,191.5,186.35,188.59,181.43,176.96,176.73,187.92,187.25,187.02,194.41,197.99,195.3,191.28,197.76,194.41,198.66,198.21,195.08,189.04,189.26,187.47,199.33,202.91,205.37,202.01,198.43,199.78,197.99,195.97,197.32,196.2,199.33,195.08,191.28,195.53,198.66,200.22,200.22,201.79,200.89,198.43,198.43,198.43,195.3,194.41,193.06,195.08,193.29,202.24,205.59,209.4,217.67,219.69,219.02,218.57,231.54,244.3,244.3,246.76,242.95,246.76,246.76,243.18,243.18,241.61,245.41,258.17,256.82,267.34,265.77,266.22,266,256.82,259.73,257.49,255.03,254.14,253.91,252.8,255.7,259.96,257.72,263.09,263.76,261.07,254.59,250.11,246.76,253.69,258.17,255.26,263.98,262.19,263.53,262.86,261.52,257.49,255.03,253.69,252.8,277.4,286.35,276.06,279.87,267.34,268.46,268.68,272.71,265.32,265.1,265.1,257.94,257.05,257.05,259.06,256.82,262.19,260.4,260.63,259.51,270.47,260.63,259.28,265.32,267.11,272.48,268.46,266.67,267.11,264.43,265.1,254.36,259.28,261.07,265.1,273.38,273.83,266.22,266.67,263.98,260.63,262.42,261.74,257.27,256.6,256.6,256.6,256.6,256.6,258.17,268.9,269.35,269.35,267.34,266.67,277.85,278.97,277.63,290.83,290.83,281.21,282.33,277.4,283.67,285.23,268.46,266.44,266.44,260.18,269.13,280.31,281.43,297.54,291.72,285.46,286.35,291.95,294.85,290.83,300,295.97,290.6,293.96,295.3,293.74,291.05,286.35,292.39,293.96,291.72,299.55,296.64,293.29,281.66,280.98,280.98,285.23,288.37,293.06,293.51,305.82,313.2,313.2,309.17,314.32,314.32,314.54,314.54,315.21,314.09,316.55,316.55,318.57,306.04,305.15,307.61,304.25,307.38,298.66,304.25,300,300,295.53,293.06,304.7,316.11,319.02,314.99,316.55,307.38,304.25,302.01,306.26,301.34,296.87,301.79,295.97,308.72,308.72,319.46,319.46,319.46,335.57,332.66,333.11,328.41,338.48,334.68,333.33,350.11,361.07,361.97,344.07,353.47,349.44,349.44,372.48,370.92,364.43,368.9,384.56,372.71,370.69,366,362.19,360.63,367.56,358.39,350.11,380.31,379.87,378.97,395.08,405.37,398.66,409.4,414.99,416.78,400.89,420.58,408.95,405.37,409.17,409.17,421.48,419.24,421.03,400.67,399.78,407.83,387.7,383.89,382.55,402.24,381.66,397.76,393.51,389.71,389.71,388.37,387.47,387.47,401.79,398.21,392.39,402.46,411.19,414.54,414.54,431.77,424.83,425.28,429.53,442.28,447.43,444.3,450.78,453.02,453.02,437.81,423.27,434.45,432.44,433.33,433.33,464.21,465.32,475.39,480.98,496.64,494.41,498.88,524.61,522.37,531.32,523.49,498.88,503.36,530.2,529.08,529.08,526.85,519.02,527.96,514.54,527.96,522.37,533.56,534.68,539.15,521.25,514.54,521.25,493.29,475.39,468.68,458.61,458.61,466.44,425.06,429.08,437.58,422.6,435.35,432.44,387.47,349.22,366.22,378.75,365.55,383.67,395.97,406.94,417.67,417.67,446.76,433.78,446.76,430.87,427.52,414.99,401.79,391.5,401.12,379.64,388.59,389.26,376.51,346.31,356.6,349.89,351.23,347.87,351.68,377.63,364.21,364.21,364.21,364.21,341.83,351.45,362.42,365.77,369.8,404.7,411.19,390.6,390.6,378.3,378.3,389.49,413.65,398.21,398.21,417.67,416.11,416.11,431.54,422.15,438.48,419.02,427.07,420.13,438.48,443.4,449.66,438.48,425.73,436.24,416.78,407.61,434,432.21,438.03,438.03,448.55,430.87,415.66,409.17,387.02,398.66,384.12,381.66,381.66,377.63,395.3,395.97,396.2,376.51,360.4,357.72,355.26,368.9,375.84,387.02,373.83,377.85,381.21,384.34,393.96,392.62,401.12,411.63,410.51,391.5,376.96,379.42,376.96,376.96,380.54,390.38,389.04,389.04,383,406.94,446.98,436.24,435.57,458.61,455.26,434.68,436.24,443.4,469.8,479.87,474.27,487.7,504.47,491.05,494.41,494.41,494.41,494.41,494.41,445.64,427.07,427.52,444.74,455.26,454.14,443.18,446.76,444.97,466.44,469.8,474.27,469.8,488.81,474.27,468.68,458.61,448.55,454.14,445.64,425.5,425.5,416.33,431.99,430.43,430.43,420.36,420.13,444.97,446.76,457.49,460.85,454.14,459.73,469.8,482.1,473.15,465.32,478.75,463.09,445.86,426.62,440.72,442.73,435.35,407.61,368.68,379.19,369.13,409.84,404.47,403.13,404.03,389.26,391.5,391.5,395.08,388.81,404.92,398.88,412.53,407.16,404.47,397.09,397.09,416.11,416.11,416.11,426.85,425.73,425.28,436.24,444.07,460.85,448.55,457.49,446.09,451.9,448.55,440.49,447.43,454.14,453.02,465.32,474.27,457.49,464.21,464.21,486.58,502.24,502.24,512.3,515.66,536.91,526.85,526.85,554.81,557.05,551.45,550.34,574.94,580.54,623.04,639.82,655.48,635.35,653.24,638.7,624.16,623.04,605.15,606.26,630.87,628.64,664.43,658.84,671.14,667.79,662.19,602.91,601.79,609.62,600.67,601.79,602.91,595.08,586.13,587.25,589.49,611.86,577.18,577.18,589.49,578.3,586.13,573.83,597.32,601.79,621.92,618.57,618.57,598.43,588.37,571.59,548.1,561.52,580.54,585.01,581.66,600.67,601.79,572.71,582.77,587.25,593.96,611.86,619.69,644.3,680.09,686.8,734.9,740.49,778.52,746.09,795.3,795.3,785.23,807.61,799.78,797.54,752.8,780.76,777.4,805.37,884.79,884.79,884.79,884.79,884.79,884.79,957.49,928.41,920.58,945.19,1012.3,1041.39,1086.13,1071.59,1077.18,1070.47,1140.94,1196.87,1165.55,1248.32,1270.69,1250.56,1387.02,1310.96,1295.3,1326.62,1297.54,1355.7,1384.79,1380.31,1369.13,1252.8,1355.7,1275.17,1257.27,1277.4,1165.55,1163.31,1161.07,1172.26,1217,1185.68,1203.58,1248.32,1234.9,1212.53,1217,1290.83,1266.22,1313.2,1263.98,1277.4,1239.37,1185.68,1232.66,1234.9,1223.71,1297.54,1306.49,1315.44,1315.44,1340.04,1431.77,1456.38,1456.38,1514.54,1557.05,1624.16,1659.96,1691.28,1664.43,1675.62,1651.01,1659.96,1675.62,1691.28,1709.17,1662.19,1655.48,1689.04,1715.88,1646.53,1789.71,1881.43,1926.17,2033.56,1856.82,2029.08,2013.42,1883.67,1876.96,1984.34,1959.73,1923.94,1986.58,1968.68,1968.68,1968.68,1968.68,2000,2123.04,2127.52,2248.32,2277.4,2458.61,2373.6,2373.6,2100.67,1899.33,2105.15,2067.11,1870.25,2098.43,2136.47,2080.54,2035.79,2178.97,2170.02,2362.42,2266.22,2252.8,2087.25,2205.82,2225.95,2087.25,2087.25,1953.02,1805.37,2006.71,1856.82,1959.73,1982.1,2049.22,2310.96,2232.66,2297.54,2326.62,2467.56,2541.39,2583.89,2523.49,2608.5,2738.26,2736.02,2740.49,2733.78,2890.38,2908.28,2892.62,2876.96,2876.96,3237.14,3237.14,3581.66,3700.22,3771.81,4205.82,4105.15,4420.58,4407.16,4069.35,4116.33,3903.8,3903.8,4340.04,4342.28,4342.28,4590.6,5017.9,5120.81,5219.24,5286.35,5279.64,5279.64,5140.94,4630.87,4275.17,4955.26,4581.66,4700.22,4809.84,5118.57,5328.86,5639.82,6006.71,6183.45,6530.2,5715.88,5863.53,6525.73,5979.87,5879.19,5928.41,5727.07,4892.62,5425.06,5241.61,4923.94,4644.3,4890.38,4876.96,4127.52,4279.64,4657.72,4120.81,4120.81,3946.31,4107.38,4093.96,4293.06,3935.12,4062.64,3467.56,3134.23,2957.49,3843.4,3505.59,3527.96,3731.54,3344.52,3181.21,3176.73,3187.92,3364.65,3563.76,3680.09,3680.09,3718.12,3355.7,3783,3870.25,3738.26,3753.91,3776.29,3870.25,3697.99,3744.97,3787.47,3608.5,3570.47,3684.56,3988.81,4011.19,4152.13,4145.41,4053.69,3796.42,3780.76,3935.12,3903.8,4154.36,4178.97,4116.33,4165.55,4165.55,4165.55,3955.26,3948.55,3973.15,4100.67,4118.57,4118.57,3966.44,3854.59,3760.63,3760.63,3590.6,3228.19,3174.5,2823.27,2845.64,2856.82,2736.02,2894.85,2736.02,2856.82,2852.35,3000,3326.62,3413.87,3172.26,3293.06,3127.52,3123.04,2827.74,2532.44,2541.39,2711.41,2856.82,2805.37,2720.36,2505.59,2456.38,2559.28,2646.53,2489.93,2427.29,2590.6,2304.25,2355.7,2483.22,2767.34,2818.79,2888.14,2991.05,2803.13,2760.63,2841.16,2749.44,2836.69,2606.26,2664.43,2583.89,2630.87,2738.26,2740.49,2789.71,2644.3,2633.11,2635.35,2635.35,2536.91,2590.6],"마이크론 테크놀로지":[null,100,98.43,98.43,101.26,100.4,99.28,98.97,100.31,100.94,102.33,100.18,99.6,99.6,97.62,100.22,97.49,98.61,98.29,102.6,105.79,105.61,107.63,108.58,108.26,111.14,111.32,110.46,109.3,110.46,108.71,109.79,107.99,107.32,103.82,103.37,103.19,104.85,104.85,106.74,106.65,105.43,104.36,106.69,105.25,110.24,110.91,114.82,115.45,115.13,113.96,112.93,113.07,115.4,114.86,117.29,116.93,115.85,117.69,114.59,117.02,118.86,127.66,129.14,128.83,127.97,130.09,129.77,128.6,128.38,126.9,128.51,128.06,124.11,122.05,119.85,120.07,120.07,121.82,121.87,122.41,125.55,122.68,119.31,121.19,120.3,124.07,124.25,127.03,124.7,125.73,124.79,126.63,126,129.37,131.66,130.35,129.91,129.46,130.31,121.24,123.39,124.92,126,127.03,130.18,132.15,133.63,133.63,137.85,138.17,138.12,140.14,140.14,141.76,145.94,145.71,137.4,140.1,141.63,139.47,137.22,134.08,140.1,138.44,143.74,143.2,142.48,145.94,142.16,144.77,141.31,134.08,130.85,130.85,137,135.16,135.61,136.96,140.86,141.22,139.78,142.75,142.43,143.24,142.88,143.69,143.74,142.21,134.26,133.86,135.79,131.48,126.27,127.26,128.56,124.97,125.37,128.38,129.5,128.33,123.44,125.77,131.3,133.27,137.81,133,136.42,132.73,136.73,136.73,135.7,136.01,139.56,141.36,141.94,143.56,146.39,146.39,144.01,144.81,147.24,145.71,150.16,153.97,155.32,155.28,155.59,159.09,161.43,161.52,161.25,161.97,156.58,153.48,166.55,170.45,176.61,179.66,181.28,177.64,176.78,178.13,183.92,188.5,186.84,182.22,181.41,186.3,181.37,187.02,185.5,186.35,186.62,186.8,184.37,182.31,183.43,187.02,198.97,199.28,199.1,196.27,194.21,197.35,197.98,195.33,201.08,204.76,205.66,203.68,207.36,207.27,213.92,221.82,220.66,220.66,223.08,215.76,215.22,196.41,190.35,188.55,179.16,185.05,186.71,193.98,194.03,193.13,187.97,188.82,189.67,190.39,196.27,197.49,205.43,199.46,198.11,198.11,189.72,190.75,187.74,184.64,196.09,201.98,210.51,205.66,204.54,192.95,194.48,192.28,192.23,192.23,192.73,198.74,197.53,191.96,192.55,197.35,193.44,193.13,196.09,194.39,187.11,196.32,190.79,183.3,176.92,197.04,188.64,179.61,181.45,189.45,191.42,195.11,195.33,198.52,198.52,201.62,200,198.7,208.94,215.45,218.14,219.17,213.83,220.52,233.63,241.31,242.34,247.96,245.13,266.59,266.86,268.43,264.21,272.03,270.05,274.58,274.23,264.57,243.42,249.48,235.29,231.21,234.13,234.13,224.79,231.48,239.74,223.8,217.6,215.36,226.67,226.67,236.15,234.53,231.93,234.67,242.52,230.89,227.3,220.12,211.54,213.74,225.15,213.38,206.47,210.1,206.06,209.34,213.65,217.69,218.1,229.05,236.46,232.69,237.99,242.52,253.7,245.62,239.74,249.12,265.07,269.29,276.11,275.48,275.48,281.19,280.96,258.6,263.76,265.38,266.77,266.82,267.76,275.66,275.66,271.89,269.65,265.74,261.47,262.46,266.05,264.71,266.91,256.4,238.71,245.13,234.67,238.62,235.47,244.63,231.16,231.16,237.27,239.02,243.87,250.29,243.29,248.99,253.03,252.13,255.77,257.97,252.45,247.06,243.78,238.75,239.74,241.4,242.3,238.03,237.05,234.8,239.78,237.14,236.51,238.17,239.74,234.67,230.67,230.53,227.3,213.25,211.5,211.54,215.85,224.25,225.59,223.17,227.66,233.81,235.02,232.73,236.91,235.83,235.83,233.18,222.45,200.49,201.44,201.62,195.78,187.43,195.87,198.92,195.69,203.55,202.33,206.83,200.9,202.78,200.45,199.15,202.02,203.1,202.74,205.48,202.74,198.29,195.69,193.4,189.81,186.84,188.46,190.7,190.12,194.03,190.17,185.45,181.63,178.54,173.69,159.09,165.15,158.96,155.64,161.7,169.38,180.15,181.05,179.25,178.72,183.79,181.59,175.62,168.12,169.96,170.77,179.21,177.1,165.38,162.19,163.36,163.36,163.45,164.21,166.14,173.82,170.23,173.15,179.75,165.6,165.6,169.15,158.55,156.26,158.11,161.79,157.25,153.57,152.13,153.17,141.04,140.46,136.15,130.31,130.31,138.71,143.38,141.76,142.48,147.06,139.2,146.83,152.67,151.5,159.14,161.25,161.7,155.68,152.63,150.79,152.13,160.57,160.57,152.09,153.75,164.3,174.94,170.99,167.89,171.71,171.62,177.82,177.23,176.78,186.44,176.83,173.24,173.24,181.41,187.16,189.63,188.55,188.55,188.41,189.54,186.48,191.15,191.96,192.91,185.54,183.57,186.71,184.37,179.57,170.32,169.87,173.55,175.26,176.25,174.36,172.47,177.55,177.86,181.28,180.2,197.53,186.89,182.08,181.05,176.16,176.65,185.59,189.72,190.57,197.13,192.59,194.52,192.64,187.34,189.36,189.85,188.64,187.79,192.01,193.76,194.88,194.88,194.88,192.05,193.22,191.96,189.04,189.09,188.86,188.15,191.11,194.57,189.18,180.78,178.49,176.34,174.85,167.85,172.92,172.47,167.53,161.92,155.46,160.04,155.95,151.86,152.67,152.67,147.91,149.48,149.62,146.43,146.79,154.87,149.71,150.29,152.63,156.89,156.44,148,149.89,146.65,145.62,153.97,152.4,153.35,149.3,149.03,146.74,166.32,170.95,173.28,180.11,177.82,177.77,177.77,177.01,181.45,185.68,192.64,195.24,199.87,199.37,193.35,194.75,200.58,204.4,211.9,210.82,215.49,214.5,213.25,210.24,213.11,201.57,195.78,197.93,188.33,191.38,187.47,191.42,186.44,189.18,198.34,188.77,189.67,195.55,202.11,198.61,198.34,201.08,192.91,195.02,190.57,193.76,200.58,203.28,203.28,202.02,210.19,220.16,219.89,220.61,221.78,226.67,226.49,226.76,225.19,228.29,226.67,223.71,220.75,222.72,217.83,222.14,218.23,194.03,192.41,189.94,188.5,195.15,200.04,198.29,191.47,192.55,194.34,202.51,201.44,208.62,202.78,204.31,195.2,203.05,200.54,200.54,211.5,215.67,218.63,216.03,215,213.52,217.24,222.68,218.59,214.1,217.33,211.9,207.72,210.6,207.9,210.15,214.23,214.73,209.16,204.63,204.54,205.97,213.38,209.79,216.26,216.26,213.34,208.31,203.1,207.9,209.34,215.22,208.58,213.11,221.19,228.87,229.91,237.72,237.99,238.17,244.86,247.24,248.77,248.85,248.85,247.46,242.61,238.93,241.49,248.72,244.86,240.55,261.65,258.28,257.34,254.47,257.97,258.28,252.22,259,258.91,258.91,264.8,265.69,265.83,259.36,248.81,253.57,248.32,247.1,238.39,241.49,249.21,254.92,263.49,255.41,257.43,257.07,266.14,266.41,262.69,262.69,259.32,269.38,264.93,255.9,247.01,233.95,235.16,227.12,236.01,245.13,232.6,248.27,241.22,231.12,206.42,214.91,196.32,174.27,193.04,154.78,167.85,155.77,162.95,162.15,171.76,194.3,190.84,201.12,195.24,199.91,188.86,179.12,184.51,185.09,208.22,208.98,216.84,207.14,207.14,207.32,213.83,208.49,204.45,205.21,194.88,185.95,197.17,196.54,198.29,203.32,203.46,223.75,215.04,202.33,199.64,203.91,206.92,209.21,216.66,216.43,205.16,195.46,205.34,199.42,206.2,202.6,209.43,203.05,201.8,201.8,205.66,222.05,208.67,215.13,208.08,210.24,219.67,230,241.22,241.13,238.66,235.61,217.87,218.63,221.1,229.1,228.83,226.67,228.24,229.68,223.8,216.84,220.88,217.74,220.7,231.34,223.17,223.75,223.75,228.65,220.43,223.22,224.43,227.66,222.09,223.22,226.81,224.97,222.14,229.95,231.34,231.93,236.37,224.61,231.66,224.92,226.27,227.84,224.79,226.27,230.35,229.23,218.68,218.9,220.7,214.46,217.69,207.18,204.76,203.05,199.37,197.8,193.04,191.56,196.5,202.51,201.89,200.36,205.16,204.36,205.48,214.77,208.04,208.71,208.71,202.2,202.74,201.48,206.96,220.16,220.25,225.46,228.92,227.84,220.7,223.17,223.84,222.14,220.66,223.26,227.71,210.87,215.18,209.03,213.74,212.48,217.38,224.07,224.02,227.57,232.82,231.84,233.23,231.75,236.33,240.37,239.38,244.19,237.31,234.13,233.32,224.52,226.67,226.04,223.22,229.37,233.32,245.08,247.69,251.28,248.81,253.08,252.58,260.13,277.77,278.36,272.74,277.64,275.71,288.19,287.16,284.82,284.82,288.41,287.79,301.21,310.33,313.88,329.32,326.04,328.65,320.66,320.07,316.7,321.24,328.47,327.75,324.47,320.88,320.93,316.3,314.1,316.93,316.93,317.29,315.27,322.95,337.58,332.51,346.92,346.25,355.23,347.64,353.26,356.8,358.82,365.07,362.46,362.46,383.92,374.94,381.72,369.47,364.98,357.03,337.18,352,351.46,361.16,366.5,355.23,364.84,364.17,377.23,374.14,369.78,388.33,395.2,395.2,393.98,386.39,397.58,408.44,387.43,396.18,415.45,395.69,411,425.51,409.03,400.13,378.67,399.33,381.9,400.99,383.52,401.03,394.12,398.97,410.55,425.51,403.32,406.42,409.88,383.48,372.7,377.59,395.11,388.82,388.59,396.09,414.95,414.95,420.97,419.8,421.91,427.89,427.93,429.23,413.79,407.14,405.34,407.09,396.99,392.82,401.84,380.38,386.3,394.43,401.71,386.3,395.42,386.48,381.77,379.03,382.35,380.78,386.08,363.04,362.28,344.86,346.61,357.88,360.98,354.2,358.91,364.3,362.46,372.25,364.75,369.29,376.87,377.82,377.82,377.86,378.72,368.34,376.11,377.37,361.61,353.21,355.99,356.26,361.43,369.02,361.43,362.1,345.53,346.07,348.72,354.83,361.83,368.34,374.41,372.38,381.59,359.72,360.71,360.71,364.08,351.23,346.25,353.57,357.25,352.27,352.45,345.4,336.82,334.89,338.53,346.61,339.16,341,342.61,333.27,339.25,346.12,348.36,348.63,363.09,368.12,365.92,368.21,360.17,340.86,336.91,315.45,318.46,318.5,317.83,317.11,315.58,315.36,322.14,323.22,332.47,326.76,332.29,328.51,330.94,331.03,332.24,331.43,331.43,330.67,324.52,327.21,330.04,333.86,330,331.48,335.11,333.63,324.97,323.93,332.15,332.47,332.51,337.58,328.24,321.69,318.72,318.77,317.11,316.57,314.05,316.75,314.86,310.82,299.6,298.07,304.45,303.91,302.02,303.41,306.56,308.22,303.14,308.76,309.56,306.42,312.44,310.28,317.47,317.74,319.94,324.38,327.44,334.8,339.43,329.64,334.76,347.1,344.77,344.9,338.84,345.85,372.83,376.56,383.52,387.11,387.11,374.58,386.8,377.19,382.35,372.16,366.5,370.23,385.41,386.26,381.37,384.1,378.76,374,384.64,371.31,372.7,368.34,407.18,405.66,423.98,423.98,424.02,417.33,431.84,421.6,418.28,429.95,432.6,423.89,429.5,424.11,421.6,422.99,427.08,429.37,437.18,437.18,417.02,404.13,381.99,367.89,372.47,362.46,368.07,353.48,355.95,369.42,365.74,379.48,368.07,364.48,363.13,377.73,395.69,408.71,403.05,403.5,431.07,431.34,420.88,407.72,407.72,406.69,392.05,398.88,404.58,399.01,387.34,418.95,400.45,367.8,339.92,346.48,356.71,340.01,326.99,311.63,328.29,357.75,361.56,356.58,351.82,355.28,339.69,351.19,350.7,358.6,368.43,355.46,349.75,342.07,348.77,335.02,331.3,329.05,323.93,323.44,323.13,325.01,314.91,314.91,319.49,326.58,328.69,318.46,311.67,314.86,301.21,298.47,315.13,306.2,317.02,319.98,330.58,320.12,315.9,305.03,309.43,300.67,304.04,322.95,316.43,334.44,319.04,311.63,309.38,312.48,299.15,304.76,317.02,329.23,329.23,331.57,330.26,338.44,314.05,316.34,317.74,308.04,296.45,281.19,264.21,263.58,265.47,247.01,250.34,250.34,255.05,252.99,252.45,262.42,263.94,259.81,251.55,248.23,240.91,240.91,254.74,257.61,264.26,265.56,259.59,265.74,264.3,266.5,276.29,271.44,280.2,284.24,285.77,275.21,270.09,267.89,277.91,278.72,277.77,280.83,280.51,288.5,291.2,280.47,275.93,265.6,275.71,279.84,292.05,290.53,286.75,276.7,282.8,271.71,261.83,259.81,261.83,274.81,258.78,255.99,252.81,253.84,257.34,252.94,252.94,248,246.97,248.72,257.93,260.17,240.77,238.48,236.6,237.31,233.95,228.11,224.97,222.99,224.97,219.49,227.12,229.01,224.56,224.97,232.24,242.3,245.76,245.26,237.58,230.71,241.18,236.87,246.34,236.73,240.23,235.97,238.12,241.13,251.68,252.54,250.88,248.99,234.44,242.66,242.93,246.34,240.01,240.14,252.18,253.97,258.15,251.32,270.63,280.74,277.41,283.34,264.35,263.76,263.04,256.67,263.22,264.62,264.62,262.28,250.34,247.51,258.87,249.17,245.53,242.66,241.04,241.67,247.87,246.39,248.54,248.05,245.13,233.68,233.81,232.24,227.57,229.86,221.96,225.42,225.42,224.61,220.57,227.44,224.43,224.43,226.18,243.38,245.67,254.92,253.08,256.89,260.71,257.16,255.64,255.64,255.28,253.75,253.08,262.51,277.59,275.08,276.34,281.99,286.8,277.1,270.77,281.1,283.66,280.24,269.33,278.99,270.54,270.23,268.61,269.96,278.72,277.68,269.65,264.98,264.98,258.64,255.86,263.81,261.25,259.99,259.63,257.48,253.39,254.96,255.19,249.48,255.46,249.66,246.65,242.03,243.69,243.06,254.02,254.42,258.82,263.27,261.2,275.44,274.63,268.48,266.19,285.32,283.3,270.95,267.67,257.16,256.04,262.95,262.95,284.1,285.45,278.22,282.89,281.23,280.83,278.09,272.34,275.98,274.49,267.22,261.07,274,277.95,289,279.97,277.95,273.51,271.71,274.94,273.33,273.6,269.38,276.65,273.55,290.26,286.17,291.51,303.41,306.11,297.4,296.41,298.74,312.57,331.97,331.97,321.91,306.24,310.24,310.6,304.31,303.28,301.12,293.31,293.8,302.87,304.76,310.37,309.03,303.82,303.82,300.4,295.46,297.49,293.13,293.89,299.91,301.17,288.86,283.39,286.93,286.93,278.67,274.94,272.34,280.56,285.59,286.44,289.76,287.74,292.59,291.6,291.69,290.48,294.79,294.03,294.93,302.56,319.13,319.71,320.57,317.74,306.11,310.64,313.92,311.54,303.77,299.51,293.85,289.04,306.6,293.35,288.37,285.41,285.54,287.2,284.73,292.73,285.99,286.12,293.26,299.42,305.75,314.05,316.08,316.08,315.63,316.17,313.74,315.13,314.46,315.72,318.14,322.36,313.79,316.57,317.51,312.89,304.89,309.29,307.95,305.07,306.29,292.77,305.48,305.16,304.58,305.84,310.06,314.14,311.99,310.15,315.27,313.2,310.78,310.19,309.83,310.46,303.23,301.84,300.31,305.66,298.61,289.76,294.79,296.68,300.27,311.63,316.3,325.91,327.44,326.9,324.56,330.35,338.39,335.79,346.52,346.39,344.27,348.27,353.03,344.45,346.21,346.21,345.17,348.05,341.81,344.36,341.81,340.95,333.59,330.89,328.38,330.71,336.6,349.3,350.97,358.28,369.06,365.56,366.23,368.97,353.35,383.83,388.37,388.37,390.93,389.13,386.17,383.21,369.74,369.38,371.4,374.72,381.45,374.18,369.91,374.45,369.96,369.96,379.93,373.96,380.87,392.95,400.72,393.04,395.51,400.54,395.37,399.96,386.89,385.05,384.42,388.33,390.57,379.88,382.44,381.14,384.19,384.82,366.1,367.44,366.55,356.98,356.98,362.42,365.92,385.77,386.17,401.71,412.44,402.83,406.87,427.26,430.04,424.2,429.1,444.45,438.35,424.38,437.45,422.81,410.55,418.72,421.1,422.09,432.2,493.26,494.88,525.95,533.45,535.47,529.37,529.37,558.15,551.19,574.81,557.21,554.92,552.09,550.65,548.72,572.56,550.16,544.99,546.79,522.36,502.6,479.43,489.99,504.98,501.93,501.03,515.67,513.52,507.23,492.59,504.4,515.04,539.43,535.29,535.79,529.01,544.41,552.31,560.44,573.91,574.27,562.6,579.25,572.52,567.04,567,581.45,581.45,595.73,590.84,567.09,561.29,575.53,568.66,600.4,584.06,587.97,605.39,606.51,632.02,642.75,634.76,663.81,689.04,689.04,647.46,626.58,624.2,633.68,639.25,593.76,590.62,590.57,595.37,614.37,614.37,590.93,586.84,588.86,612.44,584.78,599.69,587.65,572.47,536.6,527.39,513.07,517.65,513.02,495.2,482.49,491.29,484.28,460.53,493.13,455.81,416.26,406.02,399.64,389.76,413.43,417.96,424.97,437.54,450.88,480.24,484.91,487.79,484.91,486.44,468.16,461.83,444.14,439.43,425.95,429.14,432.15,432.15,397.75,400.94,401.39,387.88,387.38,389.99,407.05,391.6,409.61,391.47,398.43,392.23,400.76,408.17,420.16,422.09,430.04,493.4,482.71,465.69,450.43,448.36,457.21,459.14,462.1,460.44,456.67,474.58,480.11,486.48,468.43,490.53,503.14,499.1,489.81,484.15,471.71,479.79,484.55,477.73,485.77,467.36,447.46,447.82,456.8,473.69,502.16,509.25,502.47,487.88,467.44,448.68,445.35,432.6,437.85,438.84,441.72,461.43,460.89,469.15,457.12,440.95,440.95,439.83,442.52,448.32,463.4,452.94,454.29,461.7,440.5,458.28,441.13,460.26,486.12,487.65,466.55,391.06,404.67,402.87,400.9,400.9,403.32,397.98,383.07,377.91,392.14,403.55,445.71,457.61,446.39,446.39,446.07,426.85,437.18,463.36,460.71,474.85,474.85,491.15,490.48,470.77,463.36,409.12,396.27,399.69,415.36,409.7,403.77,407.09,420.3,424.52,414.46,430.76,422.45,411.67,429.55,446.88,446.88,479.52,468.61,463.31,443.83,428.42,418.59,438.75,412.3,420.43,406.56,409.52,423.62,400.85,417.42,391.02,399.87,429.46,426.04,452.58,463,456.76,458.28,462.51,425.33,435.29,422.9,413.7,409.34,397.13,390.17,398.34,397.84,333.81,290.62,307,294.3,349.66,314.55,312.3,318.9,318.99,311.32,308.94,308.94,299.69,315.27,327.48,347.64,358.24,352.76,345.22,345.53,349.21,362.46,361.11,361.52,370.99,382.35,385.54,414.41,435.25,428.02,428.6,440.05,442.97,440.5,430.35,425.82,419.26,419.26,432.78,431.88,434.67,424.16,440.86,459.14,463.63,477.28,487.47,498.2,512.53,521.01,521.69,519.08,538.12,540.37,547.01,547.01,555.01,548.18,574.36,571.4,565.78,560.22,553.44,542.84,546.65,549.12,549.12,538.48,558.69,548.9,552.81,559.18,532.6,539.34,522.81,508.58,513.65,508.44,490.44,493.17,501.71,499.6,499.55,502.74,515.22,490.08,470.95,483.92,489.72,488.46,502.33,533.86,555.55,573.64,558.02,562.6,542.75,554.78,548.05,526.31,519.94,528.42,522.77,523.13,528.74,547.82,534.4,534.4,532.02,533.09,557.75,589.9,590.3,607.27,628.65,676.11,706.02,708.44,713.16,718.41,758.37,730.71,739.2,747.24,726.13,704.22,706.2,735.97,751.32,817.92,825.1,843.42,857.48,833.81,882.53,863.63,815.45,865.6,839.96,861.88,909.43,908.76,928.47,908.35,891.2,928.2,983.48,988.33,996.45,1017.65,1005.88,1004.8,1053.88,979.03,1066.46,1070.18,1068.34,1137.4,1082.67,1099.69,1063.99,1108.35,1086.44,1026.04,1014.46,904.22,931.16,1005.52,1008.22,1033.95,1033.95,1061.88,1079.75,1075.39,1051.46,1017.74,1065.2,1108.76,1133.45,1184.15,1160.57,1082.8,1066.46,1044.05,1012.66,1116.08,1194.07,1241.98,1240.55,1287.29,1287.29,1278.81,1321.82,1314.01,1281.59,1416.34,1401.66,1542.12,1524.7,1468.43,1549.57,1553.08,1518.32,1496.86,1511.59,1628.87,1628.87,1638.98,1747.24,1785.27,1794.57,1747.15,1842.12,1954.56,1956.85,1862.95,1965.87,1883.43,1703.64,1719.31,1772.29,1722.05,1676.02,1842.57,1858.87,1848.5,1848.5,1795.15,1890.21,1874.05,1922.63,1890.3,1877.01,1926.36,1866.01,1851.68,1853.03,1704.89,1799.6,1782.89,1662.77,1748.18,1810.1,1880.06,1820.16,1913.47,1983.83,2073.15,2073.33,1994.93,1898.97,1815.67,1776.07,1715.72,1596.14,1604.04,1444.99,1517.02,1651.77,1644.54,1644.54,1696.27,1695.46,1826.36,1892.73,1888.59,1915.4,2090.97,2048.63,2053.12,2043.42,2013.56,2017.87,2188.95,2163.09,2230.44,2355.46,2264.44,2328.06,2322.23,2434.71,2588.46,2874.72,2993.22,2903.59,3353.44,3571.31,3442.21,3608.58,3484.55,3253.97,3060.35,3137.58,3286.89,3422.09,3372.25,3372.25,4022.81,4168.88,4146.92,4360.13,4649.75,4778.18,4847.64,4472.38,3879.7,4262.6,4202.47,4004.85,4471.8,4407.77,4885.45,4583.57,4684.28,5092.01,5092.01,5439.51,4722.81,4708.17,5449.3,5084.55,5142.7,5183.16,4635.29,4380.6,4380.6,4421.87,4213.65,4260.44,4452.81,4397.4,4207.45,4414.55,4060.53,3831.16,3812.08,3886.21,4359.32,4308.4,4446.39,4135.38,4042.21,3684.46,3318.37,3927.53,3695.69,3724.74,4008.4,4010.73,3958.1,3940.59,3866.19,3899.96,4092.01,4265.07,4363.09,4543.11,4224.34,4207.95,4375.08,4341.18,4088.15,4189.36,4213.74,4200.22,4188.86,4305.03,4191.47,4293.13,4302.47,4564.84,4564.84,4491.51,4615.04,4388.91,4379.25,4149.21,4165.24,4160.53,4389.31,4561.29,4687.74,4922.14,4813.11,4851.95,4859.81,4732.73,4782.58,4782.71,4927.66,4826.63,4777.55,4694.93,4885.5,4651.28,4620.57,4441.13,4280.15,4104.76,4181.59,3946.3,4063.31,4023.66,4102.69,3845.94,3940.5,4057.93,4170.45,4415.04,4195.2,3972.79,3743.11,3839.69,3570.86,2947.42,3098.34,3292.1,3255.99,3643.02,3585.27,3494.88,3228.65,3199.01,3166.91,3100.31,2669.56,3177.82,2827.97,2699.82,2699.82,2905.03,3100.4,3285.05,3230.85,3417.6,3264.84,3044.99,2986.75,3318.72,3187.11,3398.07,3321.28,3337.49,3600.31,3860.84,3620.88,3592.28,3475.17,3462.19,3413.52,3413.52,3350.97,3350.97],"삼성전자":[null,100,100,100.17,101.22,100.33,98.67,100.44,103.27,103.33,106.22,107.66,103.94,101.72,102.55,102.5,104,103.22,105.6,105.88,109.32,110.71,110.71,110.71,109.49,108.55,109.21,109.49,109.77,107.71,106.55,106.55,106.44,105.33,104.27,104.66,105.49,105.05,107.27,108.05,109.05,108.71,106.05,105.6,106.66,106.66,110.21,109.93,111.21,111.54,111.54,111.54,111.49,112.65,114.76,114.87,116.09,117.65,116.26,118.09,117.81,115.98,115.15,114.32,115.09,115.93,116.48,114.32,114.98,116.76,116.93,116.09,115.43,116.37,115.43,116.26,117.7,116.59,115.32,115.15,113.49,111.76,113.1,114.43,118.48,118.76,121.64,123.81,123.81,124.58,124.58,126.3,126.3,130.47,130.47,126.53,126.25,127.14,127.91,128.69,128.58,127.47,124.08,125.14,124.64,124.53,126.75,127.86,126.58,123.86,124.03,123.97,127.52,127.47,127.47,125.69,125.31,127.91,125.92,125.97,125.86,126.75,126.47,129.19,133.57,131.74,133.07,132.13,133.96,134.02,132.35,133.02,131.91,131.02,130.41,132.02,133.35,132.8,135.02,135.96,138.4,140.29,140.07,140.51,141.07,140.79,142.06,141.73,141.12,138.73,138.29,138.18,132.52,133.74,134.85,135.96,132.57,132.35,132.02,132.41,128.41,127.36,123.81,124.86,124.86,128.19,130.52,130.13,129.97,130.41,131.74,131.85,130.47,127.91,127.86,128.19,128.52,128.97,127.75,129.74,130.41,133.52,136.18,138.18,137.62,137.68,139.57,139.84,145.62,144.62,144.89,146.5,146.5,148.78,148.78,143.4,142.23,142.29,142.29,142.29,142.29,142.29,142.29,142.29,146.5,151.61,152.05,149.83,149.61,152.05,151.94,147,149.39,150.67,149.94,149.56,145.39,147.28,149.94,152.83,158.77,158.32,156.44,156.44,155.66,157.49,156.33,156.49,156.44,155.16,153.55,154.77,154.88,153.16,153.39,155.27,153.44,153.88,146.06,147.84,145.95,140.95,141.07,142.45,142.23,138.79,140.79,144.28,143.67,144.56,142.4,141.68,140.46,142.06,143.06,143.06,136.35,137.9,137.9,133.74,136.96,141.4,141.4,141.56,143.23,141.73,144.62,144.34,139.84,135.52,133.85,133.74,134.68,138.73,137.68,138.46,136.85,133.85,136.4,136.9,139.46,140.9,142.12,138.18,138.46,138.24,132.35,132.96,131.58,127.08,127.64,124.03,126.86,131.91,135.96,135.96,135.96,134.24,131.52,131.19,129.74,131.02,131.47,131.47,130.58,130.58,127.69,125.42,130.47,134.91,136.51,138.01,138.01,143.34,143.62,143.01,141.9,140.79,142.06,141.68,143.67,137.96,139.51,138.68,135.13,136.07,136.57,134.68,133.52,130.19,135.24,134.3,136.51,135.63,135.57,135.96,138.18,139.68,138.68,142.51,146.45,143.23,144.01,140.01,139.84,144.67,147.06,147.06,147.06,147.06,147.06,144.01,144.01,145.95,141.23,143.17,142.34,139.01,136.51,138.32,137.07,137.35,138.73,138.73,143.73,142.62,146.23,145.12,142.34,137.35,140.68,142.34,141.79,142.34,142.34,140.4,137.76,138.46,137.07,137.07,133.74,132.21,129.3,130.41,130.41,130.55,131.1,129.44,130.41,133.05,129.86,129.44,126.39,128.05,128.33,127.5,124.58,126.53,128.47,127.64,126.25,129.02,127.77,127.22,129.16,130.13,131.66,129.02,128.05,128.05,130.13,130.13,129.02,128.33,129.16,126.39,126.94,127.08,129.58,129.86,130.13,125.97,125,125.28,125.28,122.78,122.36,121.67,124.31,127.91,128.19,128.05,128.47,129.16,129.86,132.21,134.43,131.66,132.21,129.3,127.91,124.58,126.25,125,123.61,122.23,127.22,125.28,126.25,128.05,131.1,131.52,131.52,131.52,131.52,131.8,128.88,128.61,126.8,126.8,124.03,124.03,124.72,124.72,125.69,119.59,122.09,121.53,120.98,122.5,122.23,121.81,120.84,119.45,118.06,113.76,113.76,114.87,117.51,117.65,116.95,122.5,121.53,121.39,122.09,122.23,122.92,125.42,123.47,122.36,122.78,122.09,121.12,118.76,116.81,117.79,117.65,118.2,119.45,119.73,119.73,116.12,120.01,116.95,115.01,112.38,113.62,111.54,111.68,112.24,110.99,108.07,108.63,107.94,108.49,107.24,107.24,107.66,107.66,106.41,106.13,107.38,107.38,107.52,104.33,103.91,107.52,105.72,109.88,110.43,112.38,111.13,114.04,115.01,116.4,117.37,118.62,116.95,116.54,119.45,124.17,125,126.25,128.75,128.05,128.61,128.61,128.61,128.61,128.19,124.31,124.86,127.77,128.19,131.8,127.77,128.19,127.5,130.13,130.27,130.83,131.38,129.72,129.72,125.14,125.14,124.45,122.78,122.09,123.34,121.53,121.12,123.89,121.67,121.67,122.64,121.25,121.81,122.23,127.22,129.16,126.25,125.55,125.83,124.45,123.89,125,126.94,129.3,130.27,129.99,129.44,129.44,129.58,128.33,129.99,130.55,131.1,130.55,126.53,125.69,125.83,125.42,124.17,123.89,124.45,128.05,127.22,127.22,127.36,125.69,125.69,124.45,122.78,117.79,119.03,118.34,118.34,118.06,115.29,114.32,116.54,119.73,120.7,121.67,118.48,118.34,118.06,115.98,118.06,117.92,121.53,120.56,121.81,121.81,122.64,124.31,124.45,123.75,121.39,122.09,121.81,123.06,125.83,126.25,126.8,126.25,126.53,126.8,129.02,130.41,129.3,128.33,125.97,127.64,126.66,123.2,125.14,126.39,128.19,128.47,128.88,129.99,127.77,127.91,129.86,130.97,131.24,128.75,130.97,130.83,127.91,129.16,125.83,125.42,124.72,121.95,120.7,119.87,118.34,119.73,121.25,119.31,121.25,121.25,121.81,120.98,123.34,123.47,122.23,121.95,120.98,122.23,122.5,120.42,122.09,121.53,120.01,122.36,126.8,128.47,130.13,130.41,130.83,130.83,130.83,130.69,130.13,132.35,136.38,136.51,136.79,137.35,135.68,136.51,134.3,136.1,135.54,132.08,132.08,133.19,132.49,135.68,135.68,134.71,136.38,138.73,139.01,140.68,140.12,138.46,139.57,142.06,142.06,140.68,141.23,142.34,141.79,139.84,139.84,142.06,145.12,146.23,147.89,146.78,144.56,143.17,145.95,145.67,146.5,149,148.45,148.45,144.28,141.51,143.17,143.73,143.73,144.84,142.34,139.57,139.84,138.46,137.21,137.35,139.84,142.06,142.9,144.01,147.89,151.78,151.78,157.33,156.22,155.38,155.38,154,152.61,152.61,153.72,156.77,154.83,154.83,153.16,154,154,154.83,157.6,162.6,165.09,166.48,166.48,163.71,168.42,170.09,173.14,170.37,172.86,168.7,168.7,168.7,163.15,163.98,158.71,156.49,158.71,163.43,165.09,169.53,167.59,165.65,166.2,167.87,168.42,171.48,170.64,165.93,167.04,166.48,164.26,157.6,160.65,156.77,155.11,150.39,152.61,153.72,159.27,160.38,156.77,156.77,151.5,144.56,144.56,138.6,135.68,131.24,126.53,119.17,125.97,117.92,130.27,134.99,132.63,134.02,132.77,132.49,127.08,129.86,130.41,135.13,137.62,134.85,136.24,136.65,134.02,135.96,135.96,135.96,142.62,139.01,136.65,138.32,138.32,136.93,138.32,139.01,138.73,138.73,138.73,134.57,134.57,136.51,135.41,135.41,134.3,132.91,134.71,133.19,132.77,135.41,139.57,138.73,138.6,135.27,135.54,136.65,138.46,139.84,140.68,142.06,142.62,151.22,151.5,154,152.33,154,153.72,150.67,145.12,138.46,144.56,144.84,145.12,146.78,144.28,142.62,146.78,144.01,147.89,145.39,146.5,145.95,146.78,148.72,152.61,148.17,147.06,146.5,146.23,148.17,149.28,151.78,149.28,150.94,150.39,153.44,151.78,150.11,150.39,154.27,162.6,163.71,163.71,160.65,157.6,158.99,157.88,160.93,159.54,160.38,161.49,163.71,162.87,160.93,160.93,162.04,160.38,153.72,155.11,155.66,156.49,156.49,154.27,153.72,149.83,150.39,150.94,156.49,154.27,156.77,162.87,162.04,164.26,163.71,167.59,169.26,169.26,165.09,164.54,164.26,161.49,162.6,160.38,160.65,161.49,161.49,161.49,161.49,161.49,162.87,163.71,166.2,165.65,165.65,167.59,168.98,168.98,166.48,165.09,166.48,168.98,168.98,166.76,167.04,167.59,165.93,163.71,161.21,157.05,159.27,163.15,162.32,167.31,166.76,167.04,167.04,170.09,169.26,175.36,183.96,182.3,179.8,179.25,179.52,187.29,187.85,184.79,188.68,189.23,185.07,188.12,192.84,193.4,198.39,202.28,198.95,205.05,202.28,203.66,204.77,204.77,204.77,203.39,202.55,202.55,200.61,205.05,215.87,215.87,218.37,217.26,224.75,224.75,230.3,232.8,228.08,230.02,246.39,252.5,251.39,248.89,248.89,244.17,235.85,241.4,241.95,244.45,240.84,248.06,240.57,237.51,232.24,227.52,230.3,234.18,234.74,228.91,231.69,230.3,229.47,226.42,226.42,226.42,233.63,235.57,230.85,227.8,229.19,228.08,227.52,227.52,236.68,228.91,228.91,231.96,233.07,228.63,227.8,227.52,225.86,224.47,227.52,229.74,226.97,229.74,228.36,230.02,227.25,227.52,226.97,224.75,225.31,226.14,226.42,228.08,225.86,230.02,235.29,236.96,238.62,237.51,235.02,231.96,230.85,233.07,233.07,233.35,232.8,231.13,232.8,229.19,228.63,229.74,231.69,230.02,227.8,226.69,226.14,226.69,229.19,229.19,228.36,227.25,230.85,225.31,221.98,217.81,222.25,220.87,220.87,220.87,220.59,222.25,221.14,221.7,221.42,220.87,222.25,223.36,223.64,224.2,229.74,228.08,227.25,227.25,225.03,224.75,224.75,223.36,224.47,226.97,224.47,223.36,221.7,221.98,222.25,225.31,226.42,227.25,224.75,223.92,222.25,221.98,223.09,225.31,224.2,221.7,220.31,221.14,221.42,220.59,223.64,221.42,219.2,219.2,217.81,221.14,220.03,218.65,217.81,219.76,219.2,217.81,220.03,225.86,230.02,227.8,226.14,226.14,222.53,217.81,213.65,206.44,206.44,205.88,205.05,202.83,201.72,203.39,209.77,210.04,206.99,206.16,206.99,212.82,213.1,210.88,212.54,214.48,211.15,211.71,208.93,208.93,211.71,212.54,213.65,211.15,214.21,214.21,214.21,214.21,214.76,214.48,215.59,211.71,205.6,205.6,203.11,203.11,200.33,197.84,198.67,198.39,198.39,191.45,190.9,192.56,194.51,194.78,195.89,195.06,194.78,195.34,194.78,197.28,194.51,196.17,193.67,193.95,198.39,195.34,195.89,194.78,195.89,195.62,194.78,193.95,195.89,198.11,197.84,196.17,194.78,197.56,207.82,208.93,207.55,204.5,200.61,200.61,197.84,206.44,210.32,209.77,211.71,214.76,214.76,216.98,213.37,213.1,213.65,215.32,215.87,216.43,213.93,216.7,220.31,221.7,223.36,222.53,222.81,218.65,217.26,217.26,217.26,218.37,214.76,213.37,217.26,216.43,218.92,218.92,216.15,214.48,215.04,213.65,211.71,212.26,209.77,208.38,205.33,205.33,197.84,203.39,203.39,203.39,203.39,203.39,205.33,202.55,202.55,202.55,209.21,207.82,204.5,204.5,207.55,208.1,206.16,206.16,206.16,206.16,198.39,199.5,199.5,199.5,198.95,202.28,202.28,194.51,192.84,192.84,192.84,194.23,194.78,194.78,195.34,195.34,196.17,193.95,195.06,195.62,193.67,193.67,193.4,194.78,193.95,193.12,191.73,192.29,192.01,190.07,188.68,188.12,188.4,185.9,190.62,187.29,184.79,185.07,186.74,187.01,187.85,185.9,183.96,183.41,180.36,179.8,187.01,186.74,187.29,188.4,188.4,184.52,184.52,182.3,182.3,180.08,184.52,183.96,187.57,188.96,187.29,188.68,188.4,184.52,184.24,182.85,184.52,187.85,187.01,187.01,185.07,185.35,185.35,181.74,181.19,180.91,177.03,172.31,171.75,168.42,168.98,165.93,162.87,162.32,159.82,159.27,162.04,163.15,164.82,160.93,158.16,155.94,158.44,158.71,156.49,161.49,162.87,163.15,161.21,160.93,159.54,166.48,171.75,168.98,167.87,171.48,170.09,169.53,171.2,171.48,171.75,170.37,170.09,171.2,170.09,170.64,170.64,168.7,166.48,163.98,166.2,167.04,167.04,169.26,167.59,170.64,168.98,166.48,163.98,163.71,165.65,166.48,162.6,163.15,165.65,162.04,159.54,158.44,158.44,155.38,154.27,154.27,154.27,161.21,157.6,155.38,155.94,156.49,154.83,153.44,150.94,151.22,149.56,150.39,146.78,145.95,147.34,147.34,153.16,155.38,156.22,155.94,155.94,153.72,154.83,153.16,156.22,157.05,156.77,154.83,154,155.11,159.54,160.1,164.82,165.09,158.99,164.82,166.48,165.37,164.26,164.82,167.04,171.48,172.03,167.59,174.53,171.75,173.14,173.97,170.37,171.48,170.37,168.15,169.26,170.37,169.26,166.76,168.15,172.59,173.7,167.59,167.31,164.26,163.43,164.26,167.59,165.09,165.65,167.87,164.54,165.09,165.09,162.6,160.93,163.98,161.21,160.65,161.21,157.05,153.44,153.44,154,153.72,160.38,161.49,163.71,168.42,167.59,167.87,167.87,168.7,169.53,169.26,167.59,170.64,171.48,171.48,171.48,175.64,177.03,179.25,175.64,170.37,169.26,176.19,176.19,170.92,172.03,175.08,175.64,174.53,174.53,175.36,172.59,176.75,173.7,173.97,172.31,169.53,172.03,170.09,167.87,168.15,168.15,168.7,167.87,170.64,168.42,167.31,166.76,165.09,166.48,163.71,165.93,166.2,170.09,167.04,167.31,169.53,172.86,174.81,172.31,174.53,173.97,175.36,177.58,175.08,176.47,177.3,172.86,180.36,182.3,182.85,183.13,183.41,180.63,181.19,182.02,181.74,181.19,182.3,180.91,176.47,177.86,179.25,181.74,181.74,182.3,181.47,180.63,180.63,182.85,181.19,179.25,178.14,177.86,178.97,181.47,180.36,183.68,189.79,190.07,189.79,190.07,190.9,195.06,195.06,200.61,198.11,196.73,200.33,198.95,198.95,197,196.73,199.78,197,199.78,199.5,198.39,199.22,197.56,198.11,195.62,197.84,198.67,200.89,201.44,201.72,200.89,200.33,202.55,202.55,199.78,198.67,193.95,192.84,198.39,199.5,199.5,203.66,203.39,199.78,198.95,197,195.06,195.34,194.23,193.67,198.95,195.89,193.67,197.28,193.95,190.9,189.51,190.07,187.57,191.18,188.68,187.29,186.74,186.74,185.9,185.07,183.96,184.79,184.79,186.18,189.23,186.18,185.35,185.35,186.18,185.63,197,197.56,196.17,194.23,195.34,195.06,196.45,195.62,196.73,198.95,199.78,194.78,193.67,193.12,191.18,190.9,192.56,190.34,189.79,189.79,189.79,189.79,189.79,187.29,185.07,183.13,183.13,184.24,189.23,191.18,188.68,186.74,192.56,195.62,192.84,190.9,189.79,190.07,188.68,185.07,186.74,186.74,185.63,190.34,193.4,193.12,196.73,196.73,193.95,195.06,195.62,195.34,196.45,200.33,202,201.17,201.72,202,202,200.89,198.95,197.84,201.72,201.72,202,199.78,201.44,197.56,198.95,198.39,201.44,202.55,203.94,202,202.83,203.39,202.28,203.66,207.55,208.1,210.6,210.6,212.54,216.43,217.81,217.81,220.87,213.65,212.54,212.54,212.26,207.27,204.22,203.11,202.83,205.05,201.44,197,198.95,207.27,208.38,208.66,205.33,205.6,203.66,206.44,206.16,201.72,204.22,208.66,206.16,206.44,208.1,205.6,205.6,205.6,208.66,205.33,203.11,202,204.77,203.39,202.55,202.83,202.28,202,202.28,203.11,203.66,203.66,207.82,204.5,202.28,200.33,203.39,200.89,203.39,205.6,206.16,200.61,202,202,213.37,220.03,218.92,216.98,221.7,221.42,224.2,228.63,227.52,235.85,233.35,236.68,234.46,234.46,231.96,231.96,233.35,232.24,228.08,221.98,218.92,220.87,215.32,211.15,209.49,218.09,211.71,212.82,212.82,215.04,215.04,216.43,215.32,215.32,225.58,225.58,221.14,219.76,217.54,217.26,217.26,216.98,214.76,218.92,217.54,215.59,217.26,210.6,214.21,215.32,208.66,203.94,203.94,210.04,208.93,214.76,214.76,214.48,210.04,208.66,212.26,218.09,220.87,216.7,221.42,225.31,226.42,221.98,223.64,224.2,225.58,226.42,226.14,226.97,226.97,226.97,234.74,241.68,242.51,243.62,243.62,243.06,234.18,240.57,243.34,240.57,241.12,234.18,230.3,232.8,227.52,223.09,224.47,225.31,224.75,232.8,230.58,220.87,198.11,201.17,207.27,203.66,207.27,209.49,211.15,214.21,214.21,222.53,217.26,218.92,217.26,217.26,215.59,211.15,210.32,211.99,205.33,206.16,206.44,201.17,194.23,191.45,191.18,187.29,183.68,180.08,183.96,178.69,178.69,178.69,178.69,175.08,174.81,173.7,175.36,172.59,179.52,178.14,170.64,170.64,170.09,170.09,168.15,169.26,167.31,167.31,163.43,164.54,164.54,169.26,165.09,165.65,164.26,163.71,160.1,163.98,157.05,155.11,161.21,165.37,163.98,164.26,161.76,162.87,159.82,158.99,158.99,158.16,152.61,147.06,140.4,138.46,148.45,157.33,156.22,153.44,156.49,155.38,160.65,161.76,156.22,154,150.39,148.72,148.72,147.34,149,150.11,148.17,149.83,149.83,155.11,155.66,154.27,150.39,152.33,147.34,147.06,148.45,150.94,150.94,148.72,149,147.61,147.61,148.17,150.94,155.11,153.72,158.99,155.66,153.44,150.11,149.56,149,150.67,149,148.17,148.45,150.67,149,149,149,149,149,149,145.39,141.51,146.23,146.78,149.83,149,154.27,154.55,154.83,154.83,155.38,155.38,157.88,162.87,162.04,161.49,158.99,158.71,157.05,156.22,151.22,151.22,151.22,149.83,150.67,149,149,148.72,152.33,151.78,151.78,159.82,159.82,162.32,167.04,171.2,167.87,165.93,170.37,171.48,167.04,160.38,163.15,163.15,159.82,155.66,147.61,148.45,147.06,156.49,153.16,155.94,157.05,151.78,152.89,153.44,153.72,152.61,154.55,154.55,154.55,154.83,154.83,154,154,150.67,150.67,150.67,151.5,151.5,152.05,159.82,157.88,159.27,158.99,157.6,154.83,155.11,154.55,151.78,150.39,151.78,149.56,155.11,155.66,155.94,157.6,157.6,160.38,163.98,163.98,165.93,164.26,166.2,165.09,161.76,158.71,161.21,165.93,164.26,165.09,160.93,167.87,170.09,167.04,168.7,165.93,167.04,168.7,177.03,175.64,171.2,170.37,167.59,169.26,173.7,173.42,176.75,179.52,185.07,186.18,188.12,183.13,184.24,183.13,182.85,195.34,195.89,201.44,198.11,191.18,193.4,193.95,190.9,195.62,199.22,197,197.28,199.5,198.67,198.67,194.23,194.23,195.62,195.89,198.11,198.39,195.06,195.89,193.12,193.4,187.57,191.73,193.67,194.51,192.84,194.51,198.39,201.44,203.66,209.21,212.26,220.31,216.98,222.81,222.81,231.69,235.02,236.96,238.9,231.13,233.63,232.8,238.62,249.03,249.03,249.03,249.03,249.03,249.03,261.93,258.88,254.16,263.6,271.09,271.64,272.2,270.53,273.58,267.76,274.14,283.02,276.08,278.86,288.85,298.28,308.27,291.07,279.13,275.25,271.64,279.13,287.18,286.07,285.24,269.7,279.13,271.37,267.76,279.13,263.04,268.31,275.53,285.24,287.18,278.86,279.69,286.9,289.96,291.62,300.78,303.83,300.78,299.67,297.72,302.16,290.79,285.24,299.39,298.56,294.95,306.6,309.38,308.27,308.27,324.64,331.58,332.69,332.69,356.55,383.19,385.41,391.23,385.13,385.68,385.13,381.8,389.29,399.28,413.15,414.26,402.89,414.82,422.59,422.03,422.03,442.56,450.61,445.89,445.34,417.31,464.76,469.2,442.01,440.07,461.71,460.04,465.59,495.56,502.77,502.77,502.77,502.77,527.19,527.47,535.52,554.94,564.65,604.88,600.72,600.72,541.34,477.8,531.63,522.2,481.41,521.37,527.19,521.37,509.16,523.58,538.01,578.52,556.33,553.27,516.93,526.36,524.42,499.72,499.72,489.18,463.93,526.22,495.01,516.65,535.79,545.23,584.07,566.04,571.59,557.71,572.97,585.46,603.5,599.33,595.17,607.66,603.5,622.92,609.05,622.92,615.98,627.08,611.82,611.82,645.12,645.12,738.07,753.33,745.01,792.18,774.14,788.01,821.31,750.55,779.69,764.43,765.82,831.02,811.6,811.6,829.63,851.83,831.02,879.58,968.37,1000.28,1000.28,975.31,912.87,819.92,893.45,839.35,829.63,894.84,935.07,951.72,961.43,1005.83,982.24,980.85,860.16,944.78,994.73,942.01,896.23,926.75,872.64,793.56,858.77,882.35,821.31,769.98,771.37,790.79,706.16,729.74,775.53,707.55,707.55,677.03,718.65,722.81,749.17,692.29,704.77,610.43,578.52,574.36,728.36,664.54,665.93,682.57,639.57,640.95,638.18,664.54,708.93,743.62,761.65,761.65,745.01,686.74,751.94,781.08,713.1,713.1,725.58,738.07,713.1,721.42,724.2,695.06,693.67,708.93,749.17,747.78,747.78,746.39,720.03,690.9,689.51,703.39,700.61,724.2,760.27,767.2,792.18,792.18,792.18,749.17,756.1,745.01,765.82,765.82,765.82,754.72,745.01,726.97,726.97,695.06,643.73,643.73,582.69,597.95,604.88,586.85,620.14,595.17,597.95,591.01,615.98,671.48,643.73,624.31,635.41,609.05,604.88,559.1,523.58,526.91,551.89,571.59,577.14,571.59,546.06,528.02,540.23,546.34,508.05,492.51,525.53,473.64,475.31,496.95,531.91,536.07,542.45,557.71,523.86,514.71,518.87,506.1,518.59,488.07,486.96,476.42,482.8,496.67,494.17,514.98,496.39,501.66,509.71,509.71,495.84,501.11],"어플라이드 머티어리얼즈":[null,100,98.81,98.81,97.8,98.71,98.29,98.1,100.37,101.44,102.48,101.99,103.46,103.46,101.96,103.15,103.34,103.61,103.34,104.19,105.39,104.04,107.29,105.14,104.87,107.26,106.98,108.11,107.72,108.82,109,108.42,108.14,108.57,107.87,108.67,107.72,109.22,109.22,112,111.79,110.72,111.15,111.54,110.9,112.83,111.73,112.89,112.86,113.2,113.87,114.45,116.72,117.7,117.18,119.17,119.57,120.27,121.16,118.13,118.86,118.95,119.32,118.98,118.86,119.01,119.08,119.11,119.08,119.41,117.51,118.13,119.2,118.98,116.96,115.65,114.88,114.88,116.41,116.5,120.18,122.14,121.83,123.82,124.89,124.65,126.55,124.34,127.68,127.71,127.22,127.43,128.08,127.19,128.72,131.26,133.13,133.01,135.7,138,130.92,134.45,134.97,136.96,137.51,136.65,137.84,139.31,139.31,139.5,140.48,140.85,143.29,143.05,142.59,144.7,145.22,136.99,135.76,137.32,134.66,132.15,132,135.61,132.76,133.56,132.7,135,132.42,128.26,130.71,126.88,126.49,125.57,125.57,128.97,128.93,133.31,135.36,139.01,138.64,138.7,141.21,141.3,142.74,144.46,144.67,143.33,143.23,142.07,145.28,140.97,138.55,135.67,135.03,130.83,130.74,131.11,134.6,134.42,134.14,128.69,131.9,134.05,134.35,136.13,132.03,135.64,132.61,136.1,134.78,133.86,132.61,133.59,134.78,139.22,138.15,138.09,138.09,136.19,136.96,138.46,135.79,139.56,139.77,141.21,144.06,144.34,147.12,147.76,144.76,144.37,146.26,141.86,140.6,149.54,154.99,159.49,159.46,158.73,157.99,157.47,160.44,161.33,161.02,162.98,163.23,165.16,168.52,168.8,169.44,169.41,171.74,172.6,172.63,169.32,171.25,173.58,171.16,172.78,170.58,172.26,173.15,172.47,172.9,174.28,169.87,172.57,174.62,172.75,170.76,177.1,172.96,176.42,180.04,176.61,176.61,177.31,174.34,175.54,162,161.57,158.94,152.39,153.34,156.18,160.13,157.47,158.05,154.53,155.42,157.1,160.87,163.5,162.16,163.17,158.88,159.4,159.4,156.31,158.24,158.36,156.52,162.4,165.28,166.23,167.18,171.22,167.97,163.2,162.89,163.66,163.66,166.87,175.57,175.75,175.75,175.93,176.94,174.16,170.73,174.89,169.41,163.44,164.21,163.14,155.17,147.92,153.86,149.08,140.08,147.21,151.56,151.71,159.09,165.31,168.49,168.49,173.48,171.86,171.68,174.56,180.07,176.48,176.33,174.74,177.68,176.45,183.68,181.94,181.78,188.64,186.68,182.76,184.42,184.57,182,179.12,181.35,186.1,180.53,169.57,179.03,169.75,165.52,170.27,170.27,161.94,165.28,170.12,166.23,160.26,162.34,167.79,168.25,172.78,171.68,174.13,177.16,167.58,156.74,156.43,153.64,149.17,150.46,154.59,151.26,152.08,155.88,154.72,155.27,160.93,161.02,163.66,165.74,170.02,167.91,169.2,165.62,168.92,165.22,151.59,153.09,153.86,154.13,155.45,155.7,155.7,159.28,157.96,155.48,159.95,160.1,162,160.84,156.92,156.61,152.76,155.73,156.09,152.14,150.98,147.95,148.65,148.74,150,146.85,143.02,142.9,138.55,138.67,141.43,139.87,137.17,137.17,139.13,141.24,142.44,143.11,138.4,139.87,141.24,141.79,144.83,147.83,142.9,143.17,142.16,140.57,140.72,144.43,147.89,146.69,148.9,146.88,147.31,149.54,151.5,151.96,153.64,150.52,147.37,147.73,148.13,145.47,145.22,134.02,133.28,133.99,131.63,131.02,130.83,133.96,132.88,131.97,132.09,131.72,131.72,130.5,130.13,123.3,122.01,121.25,119.96,117.54,119.08,119.72,118.49,119.99,119.53,120.61,121.34,119.72,118.13,117.15,117.42,118.34,117.39,119.11,119.17,116.01,114.02,112.03,109.37,105.42,100.4,103.15,102.36,106.43,107.04,103.86,104.99,102.66,102.63,97.4,99.94,99.08,95.28,99.27,100.67,108.24,107.99,105.08,106.77,107.93,106.98,104.96,99.88,102.54,102.82,107.23,108.39,105.39,109.52,107.75,107.75,107.32,110.26,110.23,113.63,111.88,114.15,117.39,108.48,108.48,106.22,103,104.62,104.16,104.72,103.21,99.97,100.03,101.9,96.54,94.61,92.8,88.76,88.76,93.82,96.6,99.14,100.24,102.51,96.57,103.18,105.02,100.77,105.02,106.43,106.49,103.67,103.34,103,105.76,109.34,109.34,105.45,105.05,115.8,119.99,118.49,116.96,121.25,119.66,120.36,119.11,119.78,123.33,122.23,121.8,122.17,124.59,125.08,124.65,119.72,119.72,120.33,119.41,118.89,120.73,121.43,121.19,118.74,117.39,118.06,119.66,119.2,116.56,115.03,115.55,117.91,118.52,118.19,119.2,123.67,122.47,123.61,121.16,126.55,122.05,120.64,121.34,119.2,117.91,121.43,125.93,125.51,129.91,130.5,131.78,131.41,128.63,129.12,130.04,131.63,130.77,133.86,134.38,134.57,134.57,134.08,134.2,136.13,136.1,136.74,135.46,134.94,132.82,133.8,134.6,132,128.75,127.31,125.35,124.92,119.69,122.5,127.07,127.56,130.74,123.55,126.36,123.97,122.29,120.94,120.94,119.44,120.55,121.71,118.46,118.74,123.76,124.28,126.7,127.1,132.09,133.96,127.07,127.53,126.24,124,129.55,130.22,132.3,131.54,129.61,128.54,133.44,136.83,137.51,139.87,136.74,136.77,136.77,134.66,133.04,134.63,136.93,138.64,142.41,141.7,140.88,141.52,147.49,146.39,155.33,156.25,159.64,155.6,155.36,155.14,155.33,151.16,148.41,145.59,139.19,141.86,142.93,146.54,144.37,142.25,147.15,143.02,144.4,142.77,144.21,143.08,143.39,144,138.15,139.65,139.34,140.54,144.86,147.03,147.03,145.77,151.59,154.16,153.4,155.11,153.67,157.87,156.92,157.23,155.91,156.77,159.49,158.24,156.03,158.48,156.64,159,159.68,151.35,152.79,153.15,151.44,151.99,155.79,155.08,150.98,155.66,156.18,158.45,159.03,162,157.87,159.64,158.24,161.18,159.15,154.72,168.62,170.61,174.37,169.99,169.04,166.14,169.81,170.67,171.1,170.91,171.28,171.56,173.27,172.75,174.89,174.4,190.02,190.91,186.59,182.64,172.81,171.28,178.44,176.27,178.48,178.48,177.28,173.61,169.44,171.74,170.97,173.3,173.3,173.36,180.77,184.81,183.31,183.59,186.13,184.87,185.76,189.25,187.02,188.3,188.3,187.72,187.29,186.56,186.9,190.45,187.42,183.37,188.67,188.55,189.74,188.21,189.25,190.91,189.62,193.54,192.44,192.44,193.51,195.62,195.62,189.83,180.8,184.29,183.16,184.48,177.56,182.85,192.93,195.35,193.48,188.95,192.65,197.34,200.15,206.28,204.68,204.68,199.51,206.4,203.31,196.79,187.02,180.22,183.13,174.53,177.95,184.2,177.71,185.3,181.05,176.94,159.43,171.98,160.72,138.12,155.82,124.1,137.35,119.96,123.06,116.32,122.99,138.21,136.96,150.64,137.94,144.83,140.29,132.58,132.39,129.45,141.3,145.62,157.56,151.84,151.84,152.73,160.66,154.23,159.92,162.89,155.02,147.98,159.55,155.85,158.42,156.25,154.38,166.38,152.11,143.57,145.68,149.57,154.62,156.92,164.76,165.37,160.23,157.65,166.66,159.34,166.44,169.84,174.16,168.46,166.53,166.53,168.83,172.69,167.39,172.01,170.51,170.82,177.01,177.99,184.29,183.4,183.07,183.28,169.66,173.15,174.68,179.24,183.71,184.87,186.62,187.6,186.28,183.62,183.65,178.75,180.83,185.09,182.73,186.77,186.77,194.3,190.39,192.19,194.4,191.64,188.33,191.49,190.14,190.88,190.75,195.13,195.38,196.63,194.83,185.61,192.93,190.75,193.66,197.24,196.97,199.05,198.56,198.62,194.76,194.64,199.76,197.37,203.61,199.23,207.04,204.96,203.4,201.68,195.32,190.66,195.16,196.11,195.22,189.93,193.11,188.61,189.5,199.27,188.18,186.65,186.65,170.33,169.01,168.77,168.4,172.87,175.14,172.9,172.5,171.92,175.51,177.25,175.29,176.94,178.29,181.75,182.64,182.03,185.7,178.23,185.55,184.94,187.14,191.67,193.78,198.04,198.07,195.9,194.46,192.9,189.99,190.63,190.17,188.92,186.62,182.21,180.13,175.51,182.18,181.35,184.72,189.31,198.59,214.18,215.95,218.31,212.46,217.88,213.72,222.93,228.05,227.71,231.81,236.53,234.91,246.48,253.98,248.44,248.44,253.09,252.54,258.02,261.15,263.63,272.01,272.93,274.8,268.89,269.11,270.36,270.97,270.88,271.13,267.91,263.59,264.57,262.22,257.29,261.27,261.27,259.86,258.02,266.32,264.24,265.98,274.34,278.11,289.53,292.59,299.94,306.22,300.21,323.94,315.8,315.8,334.42,330.19,330.59,325.57,331.05,323.12,301.84,309.71,296.02,309.89,317.18,305.79,316.11,308.36,325.14,322.66,324.19,345.99,357.32,357.32,362.37,354.29,347.31,365.77,352.82,355.6,376.03,348.84,361.88,374.31,359.77,353.46,331.41,347.37,323.58,349.72,345.01,358.82,349.94,351.75,362.83,367.12,349.91,351.68,365.37,356.34,370.79,366.56,393.88,384.91,388.12,409.06,433.31,433.31,438,427.25,426.03,426.67,425.32,413.35,413.66,410.72,411.54,409.46,400.77,393.72,413.5,403.4,412.92,420.39,418.8,415.46,414.54,406.34,406.77,394.12,398.93,403.34,407.07,381.78,378.29,351.75,367.18,382.21,378.35,372.96,382.12,398.99,393.94,412.06,421,419.17,421.98,422.93,422.93,423.18,425.63,417.58,428.2,425.51,415.98,412.28,419.96,418.92,425.69,424.49,419.41,420.45,401.81,407.38,408.57,414.88,423.33,416.99,431.69,434.54,436.01,422.38,423.03,423.03,418.8,412.95,405.79,413.04,418.86,417.3,415.34,407.84,392.47,393.82,404.07,422.54,420.02,423.85,424,413.04,420.12,421,428.44,434.81,435.27,437.11,435.61,436.77,434.78,422.72,412.8,395.65,397.73,403.21,394.37,389.99,395.59,389.47,402.6,402.45,406.67,405.66,418.1,416.56,413.75,408.63,411.67,415.89,415.89,417.91,408.94,413.35,418.98,426.94,429.09,432.42,441.18,431.11,414.97,413.9,422.84,432.06,434.54,437.05,406.89,392.74,394.15,395.38,383.34,392.13,387.39,391.55,386.47,390.39,388.12,392.56,404.38,402.91,408.08,412.12,410.23,408.27,416.2,415.68,404.16,404.65,416.47,418.4,427.16,432.36,437.08,459.68,469.35,468.34,478.54,460.5,471.22,480.16,478.48,483.34,477.59,486.04,459.37,451.78,455.97,456.25,456.25,438.73,463.01,450.67,464.39,448.53,446.51,451.26,480.37,481.6,467.39,467.64,450.4,452.33,470.48,449.17,447.49,444,463.63,466.38,476.09,476.09,498.22,488.79,492.9,483.71,481.81,489.68,484.87,470.73,478.69,461.76,458.02,466.78,488.52,481.26,511.33,511.33,466.5,438.06,426.06,413.53,426.48,407.2,415.13,398.5,405.54,423.09,424.4,430.99,417.97,415.09,416.81,424.83,441.52,427.95,405.66,403.74,428.17,431.6,417.85,408.3,408.3,398.84,391.49,408.51,415.55,410.9,396.85,407.78,400,385,365.03,380.13,393.82,382.64,378.57,367.82,380.92,399.51,404.13,413.78,410.9,414.82,402.39,424.34,419.66,421.49,433.07,415.8,403.55,390.11,396.33,372.66,365.37,374.77,367.3,355.91,350.77,357.81,347.09,347.09,351.71,358.42,360.96,354.23,345.38,350.49,333.5,333.16,350.98,337.88,345.9,348.44,363.78,347.43,344.46,323.79,328.17,318.19,326.88,342.5,338.27,357.75,340.91,339.07,325.96,336.59,326.36,332.3,352.33,365.83,365.83,359.12,350.46,359.25,351.99,352.11,354.16,344.34,328.35,311.94,294.92,295.84,298.29,274.31,275.05,275.05,291.4,287.63,285.61,298.1,298.87,290.94,281.51,278.57,264.15,264.15,263.32,265.03,277.86,279.21,271.34,271.68,272.75,280.68,289.25,285.18,300.77,313.01,317.94,311.3,309.25,302.85,316.78,321.98,324.49,325.78,321.46,333.77,340.05,335.64,330.16,305.14,321.65,323.12,337.97,336.13,332.18,324.56,331.51,320.36,308.67,312.09,310.72,321.49,302.51,295.59,289.41,288.03,281.11,279.36,279.36,276.45,281.51,287.17,295.5,294.86,276.76,277.53,272.26,272.11,274.71,269.81,266.66,260.38,258.08,253.95,257.65,263.32,258.48,250.86,264.08,273.76,273.18,269.81,252.91,242.47,233.62,232.73,243.17,229.09,227.83,230.34,236.56,240.85,252.36,260.07,268,269.87,264.97,274.71,270.33,274.92,268.71,264.24,280.77,291,298.41,288.98,320.85,338.43,329.49,338.21,319.11,319.81,320.58,321.92,327.74,329.67,329.67,324,316.81,316.14,335.58,327.65,326.73,325.87,320.61,324.89,332.55,328.66,334.87,342.53,335.7,320.15,320.67,318.4,316.9,324.25,298.84,297.67,297.67,291.92,288.52,297.43,298.16,298.16,296.17,304.07,299.82,319.26,326.06,330.8,336.99,337.42,336.71,336.71,335,335.88,325.05,335.73,349.54,345.96,348.9,353.89,344.46,331.29,341.37,364.39,380.47,367.36,360.35,369.01,355.02,355.42,351.41,356.8,362.65,365.77,353.31,353.46,353.46,340.72,338.06,345.71,340.81,343.14,355.63,359.03,362.68,364.24,362.95,356.31,363.29,358.36,350.24,354.68,368.46,362.77,376.09,375.38,379.79,368.65,363.93,375.93,365.98,363.96,356.4,366.96,373.88,376.09,374.53,367.79,359.22,350.43,350.43,356.71,356.34,346.48,347.43,345.68,342.28,340.69,337.84,350.24,347.4,347.86,338.67,337.75,341.95,346.08,345.84,343.42,346.88,344.3,355.36,354.41,348.56,353.37,353.52,355.45,370.82,370.24,384.87,397.8,388.7,387.48,381.17,372.72,399.48,416.6,416.6,418.16,408.14,412.83,412.22,409.46,410.1,413.38,417.02,416.78,428.69,434.14,432.24,429,425.38,425.38,424.13,418.46,425.35,416.63,428.05,448.71,441,441.61,442.56,445.41,445.41,435.58,429.82,427.34,430.37,421.19,425.26,436.77,437.05,445.5,442.47,434.11,410.41,417.64,423.61,428.84,425.66,447.46,465.19,464.15,467.33,451.1,452.57,445.99,460.44,453.18,444.46,442.77,425.08,434.45,428.9,423.3,421.28,436.8,455.51,452.69,453.15,436.37,442.01,445.25,459.22,462.19,467.73,471.49,471.49,470.33,469.01,453.86,451.71,449.2,440.81,442.68,442.65,423.3,429.49,421.65,419.38,413.93,416.93,418.22,410.53,413.53,423.21,423.91,427.16,418.62,426.52,426.45,429.55,429.12,432.95,435.33,443.97,432.15,431.72,436.99,433.1,411.6,410.66,410.99,413.04,398.38,400.61,402.02,401.19,405.24,414.24,424.1,427.89,429.76,433.99,441.61,438.36,461.36,458.48,471.77,475.72,474,454.96,467.15,456.98,457.69,457.69,460.32,461.76,453.34,457.32,458.6,464.15,453.98,447.49,443.05,454.35,452.3,475.02,481.38,480.68,495.22,495.87,491,497.03,480.47,494.15,496.17,496.17,503,502.79,499.45,496.23,472.66,463.72,457.16,456.22,464.05,462.43,458.7,465.25,463.1,463.1,470.79,469.6,490.94,514.21,515.31,511.48,533.19,528.57,511.02,515.86,509,503.06,511.24,514.94,523.85,516.53,523.27,532.42,569.01,568.1,552.08,570.09,574.59,611.05,611.05,579.12,582.76,611.54,603.67,623.24,621.13,604.84,617.33,643.75,641.43,635,649.63,650.98,629.39,616.56,627.5,614.08,614.67,608.24,614.61,616.47,627.86,645.44,643.75,638.27,632.79,636.86,631.45,631.45,638.98,631.08,634.97,622.75,636.41,640.05,644.24,640.69,652.11,636.44,629.76,641.4,612.03,594.98,581.05,580.1,591.67,600.31,604.72,622.72,628.48,608.24,593.97,605.97,624.89,639.5,634.78,634.91,631.75,642.16,632.67,642.44,665.92,655.33,649.36,673.45,672.99,667.94,667.33,676.33,676.33,677.65,670.7,663.01,658.54,655.88,649.79,683.93,678.97,678.9,698.59,704.13,727.65,727.34,725.75,743.6,758.82,758.82,734.81,720.79,703.74,717.3,710.87,711.97,722.57,726.91,737.48,744.98,744.98,742.77,754.1,769.96,780.68,738.7,745.25,751.84,752.73,673.82,666.41,643.78,684.23,672.54,632.36,619.47,632.18,629.42,602.39,649.72,601.04,556.67,556.92,561.27,546.57,583.44,585.36,591.21,614.82,617.36,648.59,636.56,645.87,631.23,640.29,612.98,620.55,600.83,599.42,590.6,590.88,603.98,603.98,561.45,558.42,551.87,535.06,543.63,545.16,569.32,560.96,577.07,574.34,577.43,569.93,602.3,588.36,594.12,602.51,604.13,641.79,627.43,618.65,603.8,615.89,611.11,618.4,612.77,615.06,627.86,624.49,627.86,654.9,584.87,565.19,561.05,570.61,564.79,560.32,559.4,562.61,571.1,567.48,582.12,567.36,555.97,561.48,556.71,570.97,574.16,594.27,587.97,577.34,571.37,559.68,569.5,517.09,522.75,518.4,522.01,538.12,535.46,534.45,530.31,524.56,524.56,534.94,561.15,560.81,554.68,526.73,529.76,526.21,514.91,523.97,517.7,518.52,518.71,521.56,506.58,494.3,500.89,512.74,515.52,515.52,513.01,510.81,501.04,497.95,501.75,520.7,543.42,544.46,541.92,541.92,525.57,523.15,531.69,546.17,570.97,588.03,588.03,590.54,598.62,583.89,571.8,534.51,529.24,536.68,556.4,552.2,547.46,546.72,553.18,559.71,551.13,562.34,560.93,553.86,564.21,518.06,518.06,526.64,532.95,538.92,526.58,516.14,506.86,515.95,479.61,483.99,465.8,468.06,475.57,463.99,476.67,459.25,450.06,456.4,459.12,476.61,476,470.02,472.93,472.69,465.77,474.43,470.42,461.36,452.17,444.15,444.34,445.99,452.39,414.91,388.7,406.77,394.86,458.45,423.27,443.78,442.53,445.35,423.12,420.88,420.88,415.06,423.45,439.62,459.8,464.02,461.7,457.9,461.45,456.09,474.89,473.39,468.55,477.07,477.65,476.45,514.36,529.79,533.19,535.06,506.95,508.08,507.44,496.72,491.49,482.27,482.27,495.5,494.76,488.3,479.94,481.54,495.22,495.81,502.73,510.53,519.87,532.06,529.06,535.82,522.32,540.57,533.04,529.21,529.21,518.86,526.52,551.68,560.53,561.91,560.96,560.53,562.65,581.78,584.97,584.97,584.14,597.03,598.25,606.34,606.03,603.49,610.2,596.48,589.47,583.1,589.74,572.99,572.6,576,568.55,582.58,576.88,579.88,551.32,551.1,559.77,548.53,545.44,560.78,566.04,564.54,577.01,581.84,576.36,495.28,500.7,496.69,492.84,489.41,497.52,495.99,503.7,503.34,506.03,492.22,492.22,482.46,478.41,484.51,498.32,496.17,500.61,500.37,520.97,513.78,523.36,531.35,545.41,581.02,582.06,613.96,615.03,616.78,611.15,624.37,627.53,626.88,666.69,684.6,666.04,685.58,647.76,665.98,674.53,642.84,672.01,668.06,696.82,697.24,688.89,698.5,691.98,675.32,699.54,700.4,708.3,697,721.83,712.03,713.72,727.83,704.81,737.57,715.03,704.44,719.78,700.15,706.46,683.5,692.01,700.28,689.28,719.93,674.31,685.88,707.01,742.38,765.37,765.37,772.35,780.01,812.4,822.5,824.98,820.58,821.07,817.94,842.47,827.04,793.66,799.97,792.53,760.17,776.18,785.09,793.05,796.79,798.47,798.47,801.9,805.42,795.99,786.86,823.24,870.55,906.34,894.67,862.34,922.17,940.72,933.47,924.34,976.97,1001.26,1001.26,974.37,995.84,976.09,987.08,978.14,1018.71,1031.08,1045.13,986.9,1005.51,975.72,911.21,930.77,987.48,1012.16,1007.56,1040.66,1005.48,1086.68,1086.68,1099.6,1130.74,1132.36,1149.36,1143.75,1157.16,1209.28,1150.4,1139.93,1139.56,1075.69,1095.41,1061.02,994.3,1037.78,1059.03,1074.92,1032.67,1045.71,1059.95,1079.18,1070.02,1093.72,1093.26,1107.75,1145.1,1130.86,1036.59,1032.36,989.34,1046.51,1083.28,1066.96,1066.96,1079.67,1084.84,1181.02,1218.03,1223.18,1211.67,1211.39,1207.16,1193.82,1215.37,1199.08,1207.38,1235.4,1236.71,1276.91,1239.62,1166.9,1171.43,1207.87,1191.3,1198.35,1257.87,1312.37,1257.32,1333.25,1358.3,1320.27,1336.83,1348.93,1336.86,1266.29,1245.9,1306.95,1308.51,1323.21,1323.21,1392.8,1372.47,1376.85,1378.02,1402.85,1500.46,1533.28,1536.13,1387.05,1506.95,1528.51,1521.77,1692.1,1736.83,1793.57,1739.83,1815.43,1889.5,1889.5,1960.13,1793.88,1803.34,2045.32,1919.29,2126.88,2213.72,1992.99,1846.42,1846.42,1815.03,1697.8,1746.79,1802.39,1844.76,1761.76,1823.94,1774.13,1717.48,1621.74,1609.61,1728.57,1696.02,1723.21,1641.92,1582.64,1458.85,1336.34,1536.34,1554.41,1586.68,1673.67,1635.76,1615.06,1650.77,1598.65,1609.34,1678.35,1636.68,1552.91,1639.04,1574.8,1519.2,1519.32,1507.41,1482.52,1469.81,1468.95,1476.91,1413.56,1403.52,1352.88,1342.5,1334.69,1392.25,1392.25,1447.61,1435.55,1390.11,1397.7,1298.87,1289.56,1271.83,1278.02,1361.21,1421.43,1446.6,1452.48,1452.08,1485,1490.39,1567.7,1565.77,1620.64,1653.52,1660.38,1623.61,1594.15,1560.23,1552.45,1523.36,1421.43,1367.51,1316.63,1253.18,1264.88,1239.99,1252.11,1149.97,1155.05,1186.74,1212.28,1273.73,1291.06,1194.4,1146.75,1169.38,1131.05,977.5,1018.74,1134.57,1140.63,1209.68,1166.41,1134.42,1072.41,1069.29,1078.69,1037.75,926.61,1062.06,991.3,952.79,952.79,986.04,1015.4,1058.05,1014.18,1053.52,984.69,955.48,968.71,998.1,909.06,948.78,910.2,888.33,933.56,999.91,1005.08,972.9,918.4,925.05,910.96,910.96,930.77,930.77],"테슬라":[null,100,99.54,99.54,101.08,105.73,105.62,106.68,107.73,107.08,107.01,106.95,110.75,110.75,109.74,111.03,113.55,114,115.95,118.6,118.53,117.62,117.83,116.75,117.35,116.1,117.17,117.07,120.07,119.94,122.08,125.4,125.41,130.71,130.88,130.31,125.28,126.81,126.81,129.21,127.4,119.24,119.71,114.7,116.45,116.46,116.68,117.18,117.02,115.8,114.99,114.08,113.51,114.67,120.18,119.12,122.07,121.81,122,116.77,118.79,118.68,122.58,125.87,129.24,129.21,129.46,129.63,139.05,141.47,137.41,139.14,140.93,145.51,143.8,138.27,141.61,141.61,140.41,139.86,142.31,140.91,142.35,143.48,146.17,144.48,143.76,146.3,150.38,148.54,144.88,137.63,143.63,143.09,149.65,151.49,150.5,151.3,147.14,147.67,142.59,145.83,144.79,144.56,141.54,144.5,147.58,151.45,151.45,156.09,158.85,158.55,158.31,161.78,164.36,167.53,172.35,166.44,167.23,175.12,177.32,174.84,173,172.26,173.39,175.33,178.22,178.61,175.84,168.8,172.93,168.04,168.44,164.25,164.25,152.36,143.86,145.9,147.22,152.42,153.49,150.65,152.68,148.86,152.9,151.51,153.68,152.97,159.55,158.19,160.17,155.79,156.08,150.68,148.86,151.8,161.68,166.25,165.44,170.12,169.34,165.55,166.7,169.46,168.78,169.05,163.93,161.85,157.38,159,164.32,164.4,162.13,161.01,161.8,164.51,165.78,165.55,165.55,162.84,160.49,163.32,159.96,169.41,168.97,170.59,175.91,176.92,179.34,174.73,174.17,170.71,163.54,160.7,160.82,158.83,158.19,158.89,159.09,162.17,165.37,165.52,166.24,159.74,165.64,165.18,165.68,165.63,163.31,165.71,167.53,163.88,160.75,156.99,157.14,151.78,151.93,149.46,149.1,154.43,149.56,139.4,142.58,141.04,142.56,141.79,141.14,141.14,146.92,143.8,145.01,145.57,146.75,143.81,148.04,145.61,145.61,146.99,147.57,147.92,143.26,143.87,142.78,142.17,141.47,145.92,144.98,146.79,153.21,158.86,157.92,157.39,159.98,157.85,154.23,153.24,154.49,151.48,151.48,147.8,145.16,146.9,145.03,149.31,147.78,146.55,147.47,156.7,155.44,155.95,157.42,156.61,156.61,158.4,161.71,160.5,163.04,163.76,164.33,161.12,157.28,159.7,162.81,161.09,165.04,162.68,160.12,155.18,155.57,160.7,146.84,144.6,147.07,150.76,150.14,155.61,156.27,156.27,155.94,155.25,161.25,163.99,166.49,163.49,159.8,154.15,156.1,155.28,152.88,154.79,153.3,152.4,160.94,159.23,152.15,151.67,149.69,146.06,144.66,147.44,143.98,140.46,141.69,130.04,120.08,123.97,123.97,117.61,124.62,133.66,142.41,139.42,134.93,141.93,140.18,136.99,139.9,135.65,134.01,136.65,139.78,135.2,132,132.04,130.75,132.98,136.99,136.9,139.71,140.28,132.5,136.99,141.03,140.66,142.93,142.08,140.24,136,132.37,133.45,132.54,128.95,132.52,128.1,129.99,129.43,129.89,129.89,132.18,135.89,132.63,135.93,138.22,135.61,148.83,147.24,147.97,154.7,159.67,160.6,166.63,166.84,172.74,164.22,168.73,161.87,155.41,155.12,159.31,160.47,163,159.75,156.08,144.8,144.8,144.01,143.89,148.37,150.21,148.57,147.53,148.53,144.45,150.31,150.85,149.17,146.07,141.23,138.55,143.81,142.84,138.43,135.16,138.88,140.13,162.82,162.18,159.3,176.81,172.51,164.17,165.59,166.02,161.93,157.77,156.26,142.3,143.67,149.94,149.82,149.11,150.37,148.72,145.27,142.08,141.21,140.52,140.52,134.6,130.77,130.87,122.62,132.99,130.17,135.34,134.83,137.51,137.34,132.74,139.29,138.96,139.32,139.59,140.2,144.21,143.25,123.33,144.73,140.22,137.32,131.28,122.02,116.71,122.41,119.66,117.49,120.54,120.92,128.84,126.6,122.93,121.11,121.55,137.01,134.39,146.66,154.14,155.98,153.67,157.13,160.37,161.36,159.03,158.87,162.18,163.69,163.27,154.31,157.78,160.24,162.31,165.04,164.65,161.86,157.53,157.53,151.77,161.17,160.2,162.04,158.92,163.26,166.99,167.55,167.55,169.12,166.75,170.09,170.84,170.77,175.51,170.35,162.3,156.99,155.1,146.91,148.95,137.6,137.6,151.9,147.26,155.52,155.02,144.46,139.91,147.98,156.03,156.21,157.69,160.69,161.76,155.77,160.44,161.19,161.78,140.8,140.8,139.24,133.96,135.79,138.36,138.06,138.56,143.83,143.01,145.43,145.75,149.69,147.76,143.24,142.44,145.72,145.24,143.55,141.5,143.41,143.41,142.37,140.94,135.66,137.28,139.17,138.75,146.61,149,137.32,132.92,128.81,128.68,128.84,132.36,135.51,131.99,134.6,135.07,128.3,125.53,124.59,127.45,127.64,123.22,121.31,124.73,128.02,129.78,130.36,134.7,133.17,135.93,124.73,128.08,127.26,126.84,128.59,125.03,124.7,124.08,127.33,126.34,127.29,127.29,122.39,122.93,120.49,115.35,109.53,112.48,111.18,109,113.7,118.8,118.94,115.08,114.05,112.72,111.57,105.74,108.21,108.04,106.36,98.3,95.66,95.53,89.78,91.06,88.8,88.8,87.9,88.44,87.67,86.25,83.37,90.18,91.57,95.93,95.26,99.16,101.13,97.48,99.64,100.11,104.82,104.69,105.47,102.3,103.34,104.17,102.37,102.14,103.8,104.09,105.82,104.6,109.42,109.42,108.58,107.29,107.16,111.29,111.14,114.16,118.08,117.56,118.72,118.1,120.26,119.1,121.19,123.38,106.59,106.22,109.82,112.85,112.54,108.93,109.16,106.35,107.49,108.73,111,109.47,106.68,109.47,102.3,100.45,102.45,105.66,105.21,102.86,103.48,98.47,100.15,99.72,100.42,103.27,105.09,105.09,104.81,102.79,106.94,105.95,107.97,109.72,115.1,114.53,114.22,113.1,114.03,113.42,114.87,112.08,112.37,103.97,106.53,112.99,112.79,112.2,113.98,113.25,108.55,107.8,110.73,111.82,113.9,114,115.47,119.69,120.13,120.99,122.03,119.69,118.08,119.05,118.63,139.59,152.85,152.65,147.3,146.73,146.69,145.94,147.88,147.76,152.12,156.3,157.04,160.75,163,161.22,162.73,164.04,163.03,167.47,164.07,165.28,155.13,156.67,153.21,154.32,154.32,153.69,155.99,156.61,155.13,153.89,156.46,158.16,162.49,164.29,167.54,166.94,177.71,176.54,183.13,188.21,188.93,195.28,198.09,198.09,200.74,200.48,193.17,194.86,200.42,206.36,210.33,218.49,229.24,224.21,222.73,244.48,250.57,241.52,239.19,237.8,237.8,254.89,265.31,266.54,263.1,259.93,264.07,270.63,298.5,303.04,363.33,413.2,342.23,348.87,348.46,359.27,360.71,357.41,374.51,372.66,372.66,399.85,427.34,418.95,419.69,388.39,372.61,362.77,316.28,311.16,346.39,347.27,349.12,337.5,327.69,283.21,300.6,295.43,261.11,254.62,207.32,200.39,168.26,199.2,199.15,202.3,235.23,251.19,246.02,239.59,233.9,244.08,224.32,211.7,223.59,240.47,254.08,255.65,266.91,266.91,303.22,330.67,339.96,347.13,351.17,347.66,319.88,341.02,328.69,337.78,372.07,358.26,372.89,364.21,326.68,354.57,357.84,364.53,363.35,381.69,377.91,377.03,368.44,374.2,372.26,379,376.38,379.9,385.5,380.51,380.51,381.44,382.07,375.35,388.95,418.34,410.64,411.29,402.64,412.55,442.48,438.17,477.48,453.16,435.66,461.57,457.49,461.99,467.65,466.23,463.16,466.64,447.57,459.28,447.06,470.16,502.99,521.53,563.01,563.01,638.9,647.41,636.24,649.47,719.51,697.34,706.54,720.15,699.01,699.11,765.33,730.56,741.72,704.8,660.05,717.16,687.76,698.3,692.89,666.46,691.73,692.66,691.74,693.86,676.69,660.78,640.2,724.22,755.08,768.92,855.06,879.02,875.04,932.47,954.9,938.23,942.49,1002.97,1042.83,1031.02,1160.61,1106.41,1041.95,947.92,974.29,974.29,769.07,853.08,864.87,868.08,977.32,1047.51,1028.88,986.19,1029.79,1046.65,988.05,885.88,903.18,948.71,980.99,976.03,999.18,1043.79,966.76,991.43,964.18,990.54,991.99,1010.81,1030.14,1040.27,1074.39,1045.46,1024.01,1003.42,982.72,984.35,991.69,979.67,978.85,989.1,945.64,956.84,903.76,932.81,987.28,980.48,1020.33,1001.37,981.13,955.75,971.52,959.01,951.42,950.46,1028.53,1133.41,1162.82,1140.33,1215.41,1293.51,1336.87,1336.87,1364.26,1321.97,1361.93,1324.81,1382.01,1395.19,1494.69,1513.6,1407.86,1460.48,1420.7,1490.19,1474.87,1450.46,1527.62,1618.69,1513.55,1491.38,1504.52,1541.29,1541.29,1545.77,1551.12,1618.18,1643.54,1699.67,1712.11,1760.71,1900.6,2049.61,1889.3,1978.39,1989.96,1968.05,1924.17,1924.17,1967,1980.74,1968.02,1971.86,2051.43,2056.76,2012.67,1945.76,1848.17,1955.96,2032.77,1990.61,1979.67,1984.88,2010.95,1978.43,1874.46,1890.4,1900.78,1900.78,1854.43,1858.93,1833.85,1819.68,1664.1,1627.63,1728.2,1588.92,1573.27,1673.26,1598.75,1521.33,1447.36,1392.65,1311.25,1568.8,1555.94,1629.4,1615.73,1648.83,1576.49,1634.55,1521.24,1525.22,1560.46,1542.2,1467.93,1491.5,1441.01,1423.72,1480.39,1555.64,1541.25,1541.25,1609.49,1610.82,1562.72,1592.6,1576.81,1634.94,1775.48,1705.4,1720.82,1722.98,1664.41,1674.56,1733.09,1676.19,1698.81,1719.3,1641.37,1617.29,1576.77,1652.32,1595.16,1568.85,1562.65,1545.42,1565.98,1465.06,1437.49,1373.88,1331.49,1373.53,1343.46,1345.89,1312.33,1366.64,1352.9,1412.43,1408.35,1441.98,1469.28,1456.17,1456.17,1453.09,1409.35,1334.17,1395.22,1409.38,1405.79,1394.59,1421,1420.46,1438.63,1395.94,1408.77,1436.09,1451.72,1445.94,1452.65,1529.18,1583.33,1564.82,1604.06,1585.52,1583.05,1578.91,1581.19,1581.19,1536.19,1501.42,1520.43,1530.07,1597.03,1557.06,1521.75,1515.28,1500.42,1505.08,1538.34,1526.2,1512.16,1498.46,1531.63,1501.72,1506.85,1577.58,1600.52,1652.86,1653.02,1655.77,1664.41,1628.24,1662.38,1653.6,1648.55,1682.15,1670.32,1598.12,1550.47,1604.69,1568.54,1584.36,1645.01,1650.11,1656.42,1633.04,1658.1,1702.32,1713.53,1709.73,1705.77,1708.52,1708.52,1753.59,1755.8,1758.11,1714.81,1730.48,1733.95,1760.36,1763.07,1768.89,1700.6,1722.05,1751.3,1755.26,1803.59,1843.12,1810.97,1819.71,1806.13,1805.52,1820.22,1818.03,1823.06,1848.36,1829.44,1844.47,1876.56,1889.04,1905.91,1963.46,2026.53,2012.93,2016.49,2082.17,2118.69,2386.95,2371.97,2417.23,2508.48,2594.56,2814.86,2729.64,2827.14,2864.52,2846.31,2708.54,2383.78,2487.31,2476.97,2406.88,2360.23,2456.52,2536.36,2553.52,2648.27,2694.41,2582.98,2599.22,2599.22,2519.84,2648.1,2666.2,2550.31,2526.09,2363.91,2350.03,2449.58,2489.66,2337.9,2368.71,2250.82,2232.42,2273.13,2158.84,2172,2096,2185.88,2349.71,2485.09,2485.09,2547.84,2535.1,2529.79,2492.87,2461.29,2794.35,2677.45,2534.28,2479.74,2391.84,2464.41,2479.04,2576.44,2402.55,2444.59,2444.59,2400.11,2318.92,2320.36,2198.39,2166.01,2139,2183.27,1931.01,1971.19,2181.67,2168.93,2109.33,2075.51,2150.46,2113.24,2147.38,2170.67,2106.74,2002.98,2039.69,2148.38,2150.62,2041.06,1995.95,1995.95,1913.38,1779.49,1865.03,1886.23,2027.27,2013.16,2049.31,1954.75,1952.42,1873.91,1920.07,2000.58,1952.44,1852.41,1784.91,1867.64,1956.94,2030,2108.7,2145.43,2315.03,2326.98,2361.47,2353.83,2542.95,2560.95,2547.96,2509.78,2526.06,2667.81,2541.6,2435.63,2462.41,2388.42,2272.99,2298.65,2381.15,2294.11,2294.11,2339.04,2394.61,2275.95,2349.5,2340.81,2324.44,2041.22,2053.08,2043.76,2028.04,2102.99,2117.69,2218.7,2033.91,2016.14,1833.22,1863.33,1709.52,1695.55,1792.41,1687.09,1773.83,1653.18,1652.27,1546.25,1571.87,1463.01,1534.38,1648.34,1769.21,1769.21,1766.02,1724.36,1805.01,1638.6,1664.9,1669.14,1689.96,1674.86,1622.62,1507.38,1543.39,1628,1488.96,1514.53,1514.53,1656.21,1649.57,1642.47,1716.79,1711.29,1625.65,1596.49,1568.43,1587.92,1587.92,1628.47,1619.15,1708.66,1752.12,1637.39,1628.49,1656.23,1665.13,1677.38,1680.73,1715.55,1729.32,1898.45,1902.2,1875.58,1808.69,1920.21,1962.69,2076.23,2077.11,2100.24,2147.82,2156.47,2013.49,2029.23,1979.69,2056.71,2002.72,2096.35,2161.26,2142,2124.07,2116.2,2072.85,2025.67,2071.36,2075.86,2068.68,2012.93,1990.08,1940.33,1925.73,1936.56,1888,1888,1917.41,1982.25,2021.1,2093.91,2127.03,2041.15,2114.38,2122.34,2119.55,2159.52,2157.14,2101.73,2016.42,1923.77,1928.52,1976.94,2010.97,1874.02,1853.34,1693.68,1742.87,1682.57,1663.85,1558.62,1557.85,1512.72,1517.89,1549.19,1432.29,1532.63,1538.5,1551.43,1448.3,1498.32,1476.03,1554.08,1569.59,1572.74,1596.7,1589.85,1591.81,1502.1,1504.4,1449.62,1377.03,1336.64,1240.85,1332.59,1369.27,1334.2,1358.44,1306.04,1279.84,1259.01,1172.93,1187.19,1280.04,1280.04,1277.67,1278.09,1263.49,1360.4,1360.4,1361.51,1274.8,1256.43,1216.04,1211.85,1251.05,1172.58,1124.58,1095.58,1101.66,1049.68,1047.16,962.83,961.22,875.84,860.47,860.47,762.3,787.52,851.17,860.68,860.68,755.31,794.02,770.96,789.97,836.85,830.42,860.96,863.33,855.23,855.23,918.74,899.8,888.56,932.22,1004.4,1005.38,1009.15,1119.83,1243.01,1164.48,1210.31,1267.54,1315.47,1327.42,1360.82,1375.14,1406.44,1448.57,1375.7,1359.98,1462.06,1496.93,1411.68,1455.49,1455.49,1379.05,1403.44,1411.89,1375.63,1450.74,1437.33,1416.78,1333.85,1381.99,1354.18,1311.56,1271.66,1208.22,1211.85,1219.12,1280.46,1260.83,1286.54,1258.59,1280.39,1380.52,1335.59,1343.07,1330.42,1340.2,1321.9,1354.67,1364.45,1449.55,1360.89,1345.58,1296.25,1293.04,1293.04,1289.2,1305.13,1261.46,1298.91,1292.62,1306.88,1287.8,1261.81,1138.83,1153.44,1135.76,1122.62,1074.27,1119.27,1148.06,1130.73,1120.11,1122.21,1126.33,1188.23,1200.32,1181.88,1177.61,1202.35,1173.7,1162.31,1163.5,1214.78,1235.96,1258.66,1319.66,1298,1277.95,1288.92,1349.71,1349.71,1405.53,1424.89,1449.97,1495.04,1520.47,1546.32,1569.1,1641,1707.66,1745.6,1807.64,1794.23,1788.01,1820.43,1820.43,1917.62,1812.88,1848.87,1792.9,1684.25,1748.25,1790.39,1799.19,1829.02,1955.14,1955.14,1973.73,1932.22,1917.48,1883.8,1885.06,1900.43,1941.73,1966.04,2028.93,2049.61,2035.08,1836.92,1816.8,1879.96,1853.55,1847.05,1786.68,1861.65,1868.57,1824.13,1775.5,1811.91,1773.76,1756.92,1744.69,1692.22,1714.23,1695.43,1675.24,1627.73,1576.3,1531.72,1505.66,1615.99,1629.33,1654.97,1607.32,1667.06,1668.67,1796.95,1795,1803.24,1711.92,1711.92,1792.13,1760.2,1757.2,1736.31,1911.54,1868.92,1895.61,1928.73,1917.2,1853.55,1862.07,1834.75,1786.61,1711.01,1725.75,1705.7,1680.41,1721.49,1748.32,1757.97,1722.54,1824.76,1817.01,1820.36,1814.35,1841.95,1837.55,1808.76,1754.61,1774.18,1780.67,1695.64,1537.94,1481.2,1481.83,1512.86,1484.21,1437.67,1448.43,1378.98,1403.3,1436.98,1526.76,1536.89,1532.07,1552.4,1551.91,1467.16,1499.79,1563.09,1658.82,1696.76,1632.13,1637.09,1646.17,1685.3,1636.46,1636.46,1645.12,1649.52,1723.87,1705.84,1677.47,1668.74,1646.03,1667.97,1672.51,1695.36,1703.75,1675.1,1656.02,1671.95,1754.12,1771.24,1761.32,1797.23,1726.8,1778.23,1764.53,1764.53,1792.97,1826.72,1769,1736.17,1735.75,1666.08,1662.45,1659.38,1680.06,1641.7,1634.57,1587.62,1529.42,1529.42,1536.54,1506.08,1480.44,1482.6,1458.92,1461.29,1452.14,1276.06,1280.39,1334.06,1338.67,1308.62,1319.59,1312.95,1265.09,1293.32,1310.65,1324.48,1352.5,1314.49,1285.77,1318.54,1400.57,1397.08,1397.08,1353.83,1360.89,1379.33,1341.32,1393.24,1395.54,1411.68,1410.56,1415.87,1314.56,1262.86,1233.51,1248.25,1225.13,1242.1,1240.5,1184.18,1135.41,1142.89,1214.37,1197.04,1227.36,1207.52,1193.61,1206.19,1241.41,1256.5,1228.27,1228.27,1224.29,1164.27,1176.5,1195.57,1152.18,1208.64,1235.89,1200.11,1219.96,1195.15,1128.28,1097.75,1086.15,1047.58,1027.46,992.52,1010.9,1132.83,1189.07,1175.87,1355.86,1280.6,1257.62,1257.76,1266,1290.94,1242.38,1220.79,1201.58,1177.12,1201.02,1240.57,1215.69,1221.63,1239.94,1222.4,1303.8,1258.45,1213.95,1252.38,1252.38,1234.98,1231.06,1249.23,1244.27,1231.76,1221.14,1222.75,1243.29,1240.08,1214.3,1192.43,1238.75,1274.94,1243.78,1309.67,1291.64,1291.64,1268.66,1278.72,1275.71,1309.04,1372.07,1379.4,1382.62,1466.32,1615.85,1721.56,1721.56,1757.41,1767.33,1832.94,1839.44,1684.11,1734.42,1765.23,1792.62,1736.31,1741.41,1671.32,1757.34,1721.49,1509.15,1538.92,1535.77,1621.72,1555.48,1621.51,1515.23,1451.02,1389.6,1401.9,1339.85,1389.32,1397.43,1379.89,1452.14,1407.07,1496.23,1510.06,1556.18,1544.86,1560.02,1471.91,1539.41,1489.73,1461.78,1437.6,1441.31,1496.02,1496.02,1471.49,1533.05,1608.23,1472.4,1511.11,1580.28,1593.98,1605.72,1609.07,1584.54,1592.16,1587.48,1704.3,1664.69,1746.79,1776.62,1795.84,1776.27,1819.87,1828.05,1802.82,1739.94,1681.53,1747.34,1682.71,1708.36,1684.25,1668.32,1521.8,1531.3,1534.17,1546.46,1543.39,1542.06,1529.14,1522.99,1492.8,1820.01,1880.87,1834.2,1813.3,1799.54,1745.74,1739.66,1696.76,1756.85,2016,2074.55,2244.41,2445.5,2295.21,2307.43,2174.26,2240.92,2366.82,2417.55,2389.81,2373.11,2463.39,2365.78,2363.26,2325.95,2325.95,2411.68,2495.04,2455.42,2500.91,2581.68,2719.54,2723.52,2801.77,2967.93,2921.32,3048,3235.19,3352.85,3075.25,3047.58,2942.01,3008.66,3230.02,3230.02,3173.07,3016.07,2916.5,2821.69,2650.08,2867.8,2872.07,2755.45,2759.5,2759.5,2758.1,2817.98,2769.42,2992.03,2891.42,2980.02,2980.02,2963.04,2900.43,2881.36,2840.83,2774.94,2781.51,2718.7,2796.81,2827,2680.83,2740.43,2642.33,2615.43,2526.69,2450.6,2295.28,2351.24,2487,2486.31,2486.31,2474.22,2519.28,2476.24,2360.26,2309.46,2115.71,2031.86,1970.03,2047.09,1988.89,1900.78,1950.11,1840.76,1835.31,1552.19,1611.1,1733.44,1681.67,1746.65,1663.01,1574.27,1647.99,1650.78,1737.77,1945.15,2013.28,1900.92,1908.4,1841.46,1810.79,1875.77,1975.68,1867.52,1672.93,1630.03,1550.17,1901.9,1763.55,1762.93,1763.21,1775.5,1687.74,1686.49,1686.49,1589.58,1662.73,1751.96,1813.23,1990.99,1997.48,2040.46,1971.49,1960.03,2006.78,1958.22,1923.91,1929.99,1990.08,2083.99,2224.57,2334.2,2429.29,2395.33,2445.36,2390.23,2402.32,2338.04,2382.9,2371.02,2371.02,2535.56,2493.71,2504.4,2420.77,2394.42,2405.46,2320.08,1989.24,2062.19,2156.09,2278.44,2280.81,2229.67,2272.99,2299.68,2210.38,2250.21,2250.21,2250.98,2436.28,2378.91,2288.64,2276.27,2261.25,2219.54,2101.1,2205.49,2203.4,2203.4,2053.8,2080.84,2067.36,2165.11,2190.54,2214.23,2171.46,2247.55,2231.76,2303.31,2295.21,2320.5,2323.64,2133.17,2208.36,2274.94,2244.27,2229.18,2153.93,2114.52,2160.84,2157.07,2235.26,2251.75,2303.31,2368.85,2381.5,2371.3,2344.75,2309.67,2341.81,2300.94,2263.14,2236.65,2375.7,2421.74,2457.17,2442.71,2417.41,2332.8,2332.8,2301.29,2334.33,2365.36,2451.37,2420.35,2424.33,2430.06,2576.93,2766.49,2865.01,2945.92,2975.54,2912.59,2977.01,3033.89,2975.48,3093.84,2958.29,3077.14,3096.77,3107.32,3210.31,3046.39,3003.28,3166.92,3026.06,3065.19,3043.18,2889.11,3045.7,2999.16,3040.46,2995.74,3069.52,3126.26,3092.51,3067.15,3137.09,3030.46,3161.12,3217.93,3224.64,3075.04,3190.05,3272.57,3104.11,3228.55,3115.64,3001.12,3110.89,3071.69,3008.66,2808.76,2825.25,2857.18,2803.59,2822.74,2761.53,2732.6,2919.09,2930.41,2980.58,2980.58,3005.66,3005.45,2999.16,3121.44,3175.87,3179.15,3071.41,3110.47,3154.35,3122.48,3206.82,3321.06,3422.86,3264.81,3377.38,3362.21,3414.83,3392.68,3391.56,3391.56,3320.22,3211.57,3175.17,3142.26,3060.86,3155.88,3025.15,3014.32,3045,3109.35,3136.95,3124.65,3068.75,3064.35,3056.88,3056.88,2929.36,3014.53,3139.74,3137.65,3040.8,3010.76,3014.67,2910.56,3007.34,2947.25,2948.3,2836.85,2775.36,2872.48,2915.87,2971,2992.38,2914.13,2916.71,2916.71,2869.13,2873.95,2876.68,2877.45,2793.67,2860.4,2916.43,2854.81,2812.4,2818.05,2741.96,2836.36,2833.64,2772.01,2785.63,2789.55,2849.5,2759.99,2733.37,2763.83,2789.76,2744.41,2657.21,2570.99,2661.05,2676.29,2696.69,2599.99,2528.16,2482.39,2597.47,2663.92,2519.49,2519.49,2465.2,2422.09,2398.34,2414.9,2438.16,2462.41,2544.72,2738.61,2717.3,2799.19,2742.45,2699.97,2707.59,2611.24,2629.26,2645.82,2627.31,2604.81,2666.5,2730.72,2742.52,2720.58,2785.98,2877.24,2992.94,3109.28,3028.58,3111.17,3097.4,2950.25,2864.66,2823.57,2915.46,2919.58,2976.59,2976.59,3029.56,3076.86,3089.02,3044.93,2905.81,2960.73,2960.45,2923.77,2731.97,2857.39,2771.66,2666.22,2788.92,2839.78,2872.76,2827.42,2769.56,2798.28,2798.28,2830.14,2666.36,2623.88,2621.02,2653.09,2877.59,2938.79,2971.63,2749.09,2749.09,2932.99,2815.12,2753.35,2840.62,2849.08,2758.24,2768.17,2756.15,2732.39,2660.98,2582.24,2647.64,2613.26,2233.72,2187.19,2160.56,2148.13,2084.4,2157.98,2174.47,2250.42,2287.24,2246.72,2232.6,2295.84,2311.91,2325.39,2288.36,2375.35,2391.49,2370.74,2353.76,2453.33,2411.47,2535.35,2438.16,2447.25,2416.29,2479.11,2436.77,2570.92,2488.05,2494.48,2629.75,2474.01,2474.01,2572.39,2569.94,2540.25,2553.38,2508.17,2491.48,2501.96,2558.69,2545.21,2622.27,2647.43,2655.95,2640.72,2599.99,2497.55,2465.34,2479.11,2474.22,2589.37,2646.24,2659.87,2639.81,2620.18,2673.98,2641.35,2621.79,2565.4,2532.42,2478.48,2571.69,2611.17,2700.32,2617.24,2600.75,2736.31,2846.98,2824.34,2817.91,2793.53,2821.55,2784.38,2691.38,2401.41,2502.93,2641.49,2653.58,2730.86,2777.04,2726.52,2653.3,2655.88,2681.11,2616.06,2416.29,2693.26,2687.81,2656.09,2656.09,2794.86,2890.79,2965.76,2966.67,2967.86,2869.27,2572.11,2548.21,2438.65,2430.62,2439.7,2533.33,2558.55,2540.25,2627.38,2748.25,2735.75,2740.08,2753.07,2749.58,2749.58,2695.85,2695.85],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26,1925.89,2050.53,2150.11,2179.37,2165.79,2187.68,2191.16,2191.16,2177.05,2177.05]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
