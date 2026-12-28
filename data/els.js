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
  "history": {"updatedAt":"2026-12-28T23:41:44.548Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216,20261217,20261218,20261221,20261222,20261223,20261224,20261225,20261228],"series":{"AMD":[null,100,97.84,97.84,98.62,98.62,96.98,97.67,99.14,98.71,96.64,92.84,91.29,91.29,84.73,85.25,84.3,84.12,85.5,90.08,89.3,90.77,92.06,91.54,89.47,104.06,105.95,105.61,117.6,114.67,117,115.79,117.17,116.39,114.41,114.75,111.91,113.29,113.29,120.79,123.21,123.55,121.83,131.15,124.76,129.08,119.93,112.42,112.51,112.6,114.06,115.01,120.02,123.21,121.66,120.62,117.77,116.39,124.25,119.24,121.66,118.98,118.21,118.21,118.12,118.29,121.23,125.54,126.32,122.17,122.26,114.5,116.65,113.03,113.03,110.09,106.21,106.21,110.35,111.73,110.79,113.11,112.17,113.29,116.39,115.7,117.52,114.75,117.52,89.04,89.65,87.14,87.92,86.63,87.83,93.1,95.51,97.15,98.53,110.01,96.64,97.33,98.45,95.25,93.96,93.96,94.74,94.91,94.91,95.94,96.55,94.31,94.05,96.98,103.8,106.82,111.3,105.95,104.31,103.19,101.55,99.22,98.71,102.93,109.06,120.62,124.07,122.26,121.48,115.62,114.15,108.71,107.68,104.83,104.83,113.8,112.34,115.27,119.15,119.84,123.3,116.74,120.1,119.07,116.31,116.91,119.07,119.76,122.17,121.74,127.35,121.83,120.36,117.43,118.29,115.36,114.24,113.2,115.88,113.11,110.7,104.57,105.52,110.09,112.34,108.97,106.47,106.73,103.97,105,107.68,107.85,107.25,105.52,104.83,109.32,112.17,113.8,113.8,111.48,110.96,108.97,105.69,108.28,106.13,105.44,105.78,108.02,112.86,113.2,118.55,115.7,114.75,108.8,107.42,109.92,109.92,110.01,109.66,115.79,114.84,115.1,114.15,116.22,118.21,119.76,122.52,122.69,123.04,122.17,121.4,120.36,119.15,121.66,122.95,106.38,103.62,102.16,93.96,94.82,93.18,93.62,95.94,102.93,103.97,101.04,95.94,97.15,95.69,95.94,95.51,97.07,98.19,97.84,98.36,98.1,98.1,98.19,99.65,96.38,93.44,93.96,92.58,86.54,85.5,86.28,86.63,85.76,87.66,85.42,87.23,87.4,88.78,94.74,94.48,94.74,93.96,90.94,90.94,90.25,90.85,91.03,88.7,94.74,99.65,104.57,102.5,105.95,101.98,103.19,104.75,103.71,103.71,102.76,105.09,107.59,108.63,109.15,111.65,109.66,107.08,111.73,114.93,111.04,118.55,114.32,107.42,99.83,100.52,100.09,96.81,97.58,100.78,101.64,105.26,105.18,101.98,101.98,103.71,101.12,102.16,104.14,107.16,108.11,104.49,102.67,101.9,102.76,101.47,105.61,103.28,100.95,99.4,100.43,98.02,98.88,98.96,98.62,95.86,97.15,94.13,91.72,90.08,86.28,84.64,86.71,86.71,82.23,82.4,84.3,86.45,82.92,82.23,86.11,84.73,86.97,85.68,87.06,90.77,89.39,87.23,86.19,86.63,87.06,83.78,95.25,95.86,93.87,96.03,94.65,94.31,97.33,100,100.17,103.11,104.66,103.11,105.52,107.42,110.61,110.61,112.17,112.08,111.99,113.03,115.7,116.82,116.82,115.27,119.24,118.46,124.25,128.13,128.13,135.2,128.47,131.58,135.72,136.76,140.81,140.21,140.98,147.63,144,142.54,135.03,136.32,130.37,133.74,129.16,132.1,129.34,130.8,129.42,129.42,133.74,141.16,143.31,142.8,140.38,142.88,140.38,143.05,145.56,145.38,144.18,142.36,143.74,139.69,138.48,158.33,163.42,167.56,158.15,159.45,162.12,159.53,167.64,168.77,168.94,164.8,164.45,170.23,172.74,169.97,166.78,170.58,172.39,176.01,180.33,192.32,206.9,217.95,216.13,217.43,214.75,217.17,217.17,242.11,245.99,240.21,236.24,257.89,259.71,277.91,262.99,282.31,279.81,275.5,269.28,269.03,267.64,281.36,281.02,277.74,281.19,266.52,271.1,250.39,245.3,239.69,235.98,228.3,235.03,215.7,218.29,227.26,226.57,243.14,235.55,229.68,204.14,215.96,216.48,196.64,166.26,152.11,145.38,148.4,157.12,174.46,174.55,171.7,178.43,188.44,182.92,181.45,164.19,169.2,179.55,185.42,178.26,164.88,165.75,161.6,161.6,167.21,173.25,181.62,184.12,184.9,183.78,204.57,182.23,182.23,183.78,167.9,172.48,172.39,176.7,171.35,171.7,162.47,168.25,156.69,154.79,146.07,143.66,143.66,154.44,150.91,153.75,159.28,162.47,147.11,163.93,177.48,179.03,174.2,170.32,174.89,174.55,175.84,170.23,174.72,179.21,179.21,170.49,170.84,179.9,189.21,174.12,166.09,199.22,210.61,211.48,208.2,201.12,200.69,195.6,198.88,198.1,196.89,197.15,199.57,204.31,204.31,206.64,206.64,206.38,210.18,213.2,208.89,202.59,203.02,204.31,201.64,202.76,193.36,190.51,189.91,198.1,202.67,201.73,196.89,200.95,200.6,224.33,221.74,240.64,227.52,224.07,221.66,214.75,216.22,220.19,227.44,230.8,250.39,250.99,250.04,246.16,235.03,240.12,239.78,240.29,235.81,240.98,237.19,238.83,238.83,243.14,241.33,245.56,238.65,240.55,238.91,238.4,231.32,244.09,243.49,236.58,230.03,233.74,234.77,241.24,226.4,235.72,237.96,241.67,237.27,230.2,235.98,236.5,227.44,228.13,228.13,250.65,242.36,241.85,236.5,237.96,255.13,254.53,274.55,279.64,286.71,279.64,277.65,270.84,261.95,251.94,262.73,263.16,258.93,251.08,252.46,249.01,258.15,265.23,262.04,269.2,269.54,269.11,269.11,271.79,276.45,286.02,291.54,285.25,286.54,296.72,292.06,289.91,284.73,280.5,283.43,288.96,294.31,290.51,293.53,288.87,292.23,262.73,257.64,254.01,241.5,249.01,251.86,292.67,295,279.81,277.05,260.91,256,269.03,271.61,265.06,273.51,275.24,254.87,261.26,260.57,265.57,271.35,271.35,271.35,266.61,267.04,271.79,263.68,263.16,260.83,256.77,260.66,264.8,266.01,267.39,262.47,261.35,259.28,264.37,254.7,254.87,254.27,247.8,250.13,248.14,244.26,247.45,250.3,249.61,243.57,245.56,244.87,256.69,263.42,265.06,265.83,268.68,267.21,276.36,271.87,270.58,273.68,282.23,290.68,284.99,285.85,292.75,301.04,313.11,311.91,310.01,313.03,313.11,313.29,316.74,323.73,330.89,332.7,344.09,356.26,353.58,340.98,337.79,343.31,336.41,340.03,340.03,337.79,334.17,335.63,342.45,341.85,341.93,335.89,340.29,340.55,367.47,355.05,365.4,369.03,364.97,369.54,380.93,392.23,401.55,401.55,402.33,398.45,392.75,395.69,423.64,419.33,417.52,416.31,412.68,422.52,415.62,420.62,415.96,418.9,429.42,439.43,439.43,440.47,443.74,446.16,434.43,425.02,435.98,409.92,420.88,405.52,414.32,426.66,430.03,425.54,429.08,450.91,464.19,464.97,470.49,477.22,477.22,490.85,508.2,494.13,459.71,423.81,410.44,409.75,379.72,392.41,409.49,403.36,432.36,415.1,419.24,373.34,391.54,394.31,336.58,378.77,333.99,361.35,337.53,343.57,341.76,359.28,398.79,385.07,409.84,401.9,412.94,392.41,376.7,383.87,367.47,410.01,410.35,420.97,417.43,417.43,439.52,473.94,474.46,491.37,488.35,491.54,456.6,482.48,482.31,484.73,487.4,478.95,462.99,452.03,430.37,453.49,450.3,450.04,448.23,458.93,480.93,463.85,450.22,470.32,467.64,471.01,478.6,486.54,471.53,476.01,476.01,458.93,455.05,446.42,464.19,462.73,461.95,454.96,454.1,458.15,457.03,486.54,495.6,455.82,461.6,471.79,469.89,470.66,466.26,467.9,472.48,465.83,452.03,448.06,432.27,433.82,453.93,453.67,451.6,451.6,460.74,456.69,461,494.05,482.14,462.38,472.13,477.48,473.86,474.89,495.77,491.8,533.13,513.98,598.79,595.08,583.35,656.51,674.72,668.08,670.15,733.74,736.07,748.14,732.1,709.58,663.33,712.77,706.13,701.47,711.13,704.57,699.65,714.15,723.12,716.82,745.04,742.19,723.04,738.14,783.61,795.34,778.43,712.17,707.59,707.59,678.95,706.73,681.45,658.67,672.13,681.02,661.43,660.48,646.51,672.48,670.41,644.78,654.18,673.51,685.76,705.52,707.42,732.18,705.78,743.31,728.9,747.97,746.42,717,727.26,735.81,726.57,717.26,717.6,707.51,703.71,683.35,685.25,707.16,709.49,680.59,659.19,673.17,649.61,644.52,660.74,701.9,716.13,740.98,717.17,672.91,701.29,706.13,702.59,722.43,719.24,712.17,738.05,730.28,736.07,733.99,748.14,748.14,752.29,799.48,799.22,808.8,796.46,811.39,811.65,801.73,775.06,790.85,790.77,817.77,837.96,835.63,835.55,827.61,804.4,803.8,789.91,792.15,792.15,790.34,781.88,796.29,791.29,796.38,800.43,779.38,821.05,816.05,839.09,822.78,791.89,783.35,761.09,761.09,771.79,765.75,789.73,800.6,812.17,817.17,766.52,755.13,738.91,756.34,766.7,758.33,757.89,758.41,789.21,784.38,796.81,799.48,809.06,809.06,789.13,776.01,764.8,772.91,736.58,731.15,750.13,711.13,729.16,745.38,725.88,697.67,670.84,677.48,638.14,677.57,668.85,700.86,699.31,711.82,713.98,712.94,674.03,682.14,692.84,676.27,659.88,657.64,667.9,665.57,655.74,677.31,699.65,699.65,702.59,702.67,709.23,719.15,714.06,678,691.89,677.74,716.22,708.8,699.83,683.95,704.14,682.14,714.06,736.93,735.2,724.94,723.99,704.23,677.74,678.26,671.53,672.04,679.98,655.65,662.9,644,630.63,643.57,644.09,642.28,657.72,673.51,665.83,668.16,671.79,675.93,676.62,690.94,690.94,697.24,707.25,692.67,703.88,701.9,697.93,689.91,703.71,701.55,703.62,694.31,691.2,729.59,730.37,712.6,721.14,723.21,742.88,738.74,751.34,772.39,810.44,805.09,817.08,817.08,815.1,781.19,774.29,784.3,783.52,778.77,768.33,750.04,741.07,747.02,751.6,771.44,786.97,795.08,792.23,785.42,844.95,888.27,916.22,937.27,971.18,1024.76,969.37,950.04,928.21,918.72,929.08,918.9,953.84,927.35,928.04,892.49,894.74,902.93,938.48,928.82,934.43,925.54,961.17,960.48,955.31,949.01,942.19,948.4,948.4,941.76,916.05,915.88,907.68,904.23,912.25,911.13,916.48,896.29,876.19,887.14,900.6,915.88,912.86,933.22,875.93,865.83,887.83,883.95,865.75,878.43,894.22,918.46,906.47,903.19,906.3,941.85,966.26,967.39,1004.57,1003.71,1004.23,1029.59,1033.82,1055.74,1060.66,1055.05,1045.38,1037.36,1080.5,1101.21,1126.23,1186.37,1176.36,1295.6,1284.9,1206.82,1259.79,1276.01,1263.93,1315.36,1305.78,1337.53,1340.9,1315.96,1293.53,1361.52,1361.52,1335.72,1396.98,1366.44,1286.54,1300.09,1242.54,1199.83,1249.78,1253.15,1191.54,1195.43,1154.44,1169.97,1264.02,1196.2,1188.52,1171.7,1244.61,1241.42,1260.91,1260.91,1331.84,1321.4,1279.21,1252.37,1241.59,1296.29,1246.07,1174.72,1175.41,1138.91,1138.91,1184.73,1186.11,1145.3,1181.02,1181.02,1138.31,1106.73,1051.68,1025.11,1005.44,958.84,955.22,885.25,908.02,985.76,1007.59,1059.19,1036.07,1066.44,1067.04,1106.38,1146.25,1085.16,976.53,985.94,1048.06,1015.44,969.54,982.14,982.14,997.84,947.02,1006.13,1044.52,1064.19,982.14,1020.53,966.18,935.38,888.27,910.53,958.15,918.55,899.83,882.23,943.31,995.43,963.68,978.95,1000.17,990.34,982.92,1039.95,1032.53,1037.45,1063.24,1028.65,943.4,933.48,953.67,921.66,894.48,894.91,871.44,840.12,820.53,843.31,802.93,802.93,810.09,836.32,811.22,775.24,760.48,782.48,734.77,732.61,773.43,737.88,775.15,786.28,857.81,809.92,822.61,745.13,765.57,758.58,751.16,820.71,813.11,884.12,830.72,834.08,806.73,820.28,786.54,799.4,852.03,882.31,882.31,878.86,873.34,936.93,917.17,911.56,908.37,879.21,852.46,818.12,750.56,750.56,770.49,707.94,703.8,703.8,722.95,722.61,711.22,751.34,743.4,696.98,672.91,659.79,635.63,635.63,648.84,650.13,684.21,684.64,663.93,658.84,668.85,678.17,699.83,702.59,740.98,771.61,785.94,760.14,755.31,735.55,774.98,790.94,815.1,835.03,856.69,846.33,896.55,882.74,863.42,824.33,854.62,846.59,869.97,871.53,864.54,847.89,866.61,827.87,801.04,798.02,800.09,838.48,786.71,763.5,750.13,732.27,710.35,692.32,692.32,679.21,686.89,714.24,737.27,730.28,664.62,668.25,661.43,660.14,662.38,649.27,642.62,599.65,586.37,572.04,579.55,589.82,553.41,546.68,570.41,585.85,586.2,585.42,504.23,498.79,497.24,499.14,508.54,482.66,500.09,499.74,493.79,498.45,507.51,506.47,530.37,515.36,505.61,535.03,518.21,514.75,505.87,518.64,536.58,544.26,550.91,517,590.77,624.42,634.43,658.93,627.26,637.62,634.77,625.19,649.27,659.19,659.19,648.32,631.49,633.22,669.8,668.51,646.94,635.2,606.3,605.18,608.02,591.8,609.75,618.21,594.74,574.03,564.37,557.29,561.26,583.95,550.99,556.69,556.69,545.9,539.86,559.28,558.84,558.84,552.37,557.89,537.79,551.86,580.16,587.14,595.86,610.87,612.6,612.6,617.69,608.54,584.21,604.57,660.31,644.52,646.33,648.49,650.56,625.11,648.4,730.28,761.95,742.8,722,741.24,730.72,717.95,703.02,717.26,741.59,734.94,690.94,677.31,677.31,662.38,661,688.09,673.77,679.64,678,675.5,694.05,703.36,700.26,708.46,736.58,725.02,713.29,707.59,754.53,773.77,833.48,844.18,835.29,827.7,841.93,865.23,845.13,833.56,815.88,829.08,844.52,845.64,833.13,827.18,798.62,797.84,797.84,823.81,811.3,796.64,794.56,791.63,775.41,774.63,776.01,777.48,762.99,755.57,723.04,741.5,754.44,771.1,773.86,775.75,704.23,747.28,775.15,820.02,820.19,837.1,837.79,821.92,840.38,875.58,895.17,931.23,913.03,931.84,932.87,934.17,1038.4,1096.03,1096.03,1080.85,1019.93,1030.8,1016.91,1017.52,1071.87,1016.65,1044.43,1077.83,1114.67,1074.46,1098.62,1071.96,1036.07,1036.07,1026.14,967.3,955.13,949.18,927.61,952.46,950.56,959.79,982.83,999.31,999.31,983.18,979.12,976.45,979.98,960.48,988.61,1000.17,1000.35,1020.88,1017.52,1004.57,951.25,957.29,954.36,974.98,949.87,958.58,974.63,987.06,1014.67,943.49,976.27,999.31,1007.85,976.96,953.15,951.08,928.13,966.18,960.74,924.85,901.12,909.84,933.74,911.65,944.18,878.34,882.23,885.33,913.89,919.67,912.17,944.35,944.35,955.82,942.88,919.67,915.36,908.71,908.63,929.34,920.02,875.67,883.26,876.7,865.75,829.25,830.03,840.21,827.96,846.16,886.63,887.14,891.03,863.5,897.93,887.92,925.28,922.95,940.55,934.51,938.65,906.73,918.55,907.16,881.54,883.52,878.43,862.9,877.22,828.82,808.2,832.01,829.85,849.87,932.18,930.37,968.51,964.19,978.86,980.07,979.21,1023.21,1007.68,1034.34,1018.12,1033.91,1040.72,1048.58,1028.13,1057.03,1057.03,1055.31,1058.24,1052.72,1068.59,1045.38,1047.37,1023.04,1021.4,1007.94,1107.59,1112.34,1159.71,1187.32,1192.32,1190.68,1200.6,1198.45,1209.23,1168.85,1207.16,1204.49,1204.49,1237.36,1260.31,1283.52,1271.87,1195.69,1167.56,1173.51,1195.69,1261.26,1287.83,1281.62,1277.14,1264.54,1264.54,1369.63,1381.97,1403.54,1503.28,1451.08,1453.15,1538.31,1555.91,1529.34,1534.34,1484.56,1446.85,1470.92,1532.87,1503.28,1448.49,1474.89,1461.17,1488.18,1483.26,1480.07,1541.85,1525.11,1500.17,1500.17,1429.59,1417.52,1569.11,1523.04,1518.64,1535.81,1523.21,1661.17,1748.4,1771.87,1769.89,1817.34,1823.81,1789.39,1711.73,1749.44,1680.67,1613.98,1648.49,1644.95,1565.31,1550.73,1541.67,1550.04,1541.24,1534.69,1549.53,1557.29,1557.29,1581.88,1541.85,1559.71,1430.8,1470.41,1465.92,1473.51,1442.11,1471.1,1408.8,1383.26,1410.35,1328.9,1338.05,1265.23,1282.48,1313.81,1309.23,1326.66,1358.07,1382.23,1366.52,1244.78,1261.09,1299.4,1344.09,1332.44,1325.45,1314.84,1310.79,1299.05,1321.48,1377.65,1403.11,1419.07,1435.12,1420.71,1428.13,1384.21,1435.38,1435.38,1480.67,1424.85,1438.74,1440.03,1411.13,1380.41,1433.74,1439,1448.4,1383.43,1371.53,1382.57,1379.64,1377.31,1366.7,1334.17,1334.17,1395.86,1391.11,1382.66,1382.66,1359.28,1375.93,1399.57,1360.57,1417.69,1414.15,1414.15,1483.18,1541.76,1528.04,1587.23,1569.8,1566.95,1551.6,1531.92,1375.58,1344,1307.85,1344.87,1328.73,1247.89,1193.44,1207.85,1205.78,1194.48,1246.59,1143.57,1143.23,1163.24,1123.21,1110.18,1176.19,1158.5,1180.07,1217.69,1214.41,1271.44,1281.79,1339.78,1349.44,1361.6,1308.89,1337.19,1294.13,1298.53,1262.81,1255.31,1281.79,1281.79,1181.54,1215.44,1203.11,1159.19,1191.98,1232.44,1293.01,1300.86,1314.15,1312.17,1301.29,1279.46,1352.37,1345.56,1352.46,1366.01,1397.93,1445.13,1418.03,1415.7,1378.34,1378.6,1405.09,1474.55,1475.15,1490.94,1475.58,1416.57,1448.58,1425.97,1351.51,1347.11,1348.14,1345.73,1362.38,1329.51,1319.33,1323.9,1347.97,1379.81,1434.43,1282.14,1243.05,1223.99,1214.06,1222.26,1251.94,1292.67,1276.53,1271.35,1239.26,1201.9,1197.93,1163.93,1198.71,1202.67,1187.23,1186.28,1193.7,1217.69,1188.27,1175.5,1175.5,1183.61,1225.71,1225.02,1242.36,1219.67,1195.77,1129.16,1102.16,1122.95,1126.83,1095,1093.1,1078.69,1047.54,1025.71,1028.56,1075.06,1089.65,1089.65,1079.03,1080.16,1056.43,1042.19,1040.81,1081.71,1117.77,1098.62,1051.25,1051.25,1001.21,1012.25,1001.64,1035.03,1021.92,1047.97,1047.97,1055.05,1067.73,1061.6,1059.88,992.32,985.07,1012.51,1025.54,1000.43,985.94,1031.06,966.44,950.47,928.04,953.24,958.58,963.93,964.71,975.84,975.84,986.02,989.56,985.07,956.34,932.79,896.98,903.71,858.58,861.6,847.54,869.28,877.22,852.89,865.49,833.74,834.86,869.63,846.51,871.18,902.42,893.1,916.57,924.42,918.38,982.31,990.6,950.73,920.19,890.6,886.45,886.8,888.35,809.32,739.95,721.66,674.81,835.55,765.31,805.87,815.36,822.17,761.78,754.96,754.96,738.22,744.26,779.9,815.1,833.91,831.67,828.82,839.95,833.91,852.46,867.9,850.91,865.92,877.48,887.32,932.87,970.32,1015.7,992.15,1010.96,989.99,979.38,966.87,955.22,951.77,951.77,988.44,973.77,975.24,955.39,989.04,1012.17,1023.12,998.19,1002.5,1050.3,1063.33,1045.21,1022.43,1002.24,1090.51,1096.64,1093.96,1093.96,1106.47,1118.03,1194.39,1237.27,1239.69,1240.81,1224.33,1174.37,1195.17,1189.91,1189.91,1163.07,1189.13,1194.22,1243.83,1263.33,1261.78,1342.62,1381.19,1384.04,1354.53,1354.62,1334.94,1368.85,1398.79,1436.32,1498.36,1530.97,1548.84,1521.23,1481.45,1525.28,1503.97,1407.42,1487.49,1490.6,1486.45,1509.49,1591.2,1561.26,1531.58,1519.76,1437.01,1425.37,1412.51,1447.45,1409.49,1437.62,1442.02,1454.53,1403.19,1403.19,1400.52,1398.88,1395.94,1304.06,1306.38,1344.43,1376.53,1343.14,1368.16,1390.51,1384.47,1373.25,1362.55,1357.98,1378.69,1388.27,1388.09,1391.46,1375.84,1392.23,1395.94,1415.1,1464.45,1420.79,1757.64,1824.94,2032.44,2009.4,1854.18,1867.3,1881.71,2058.67,2023.81,2011.04,2075.58,2053.75,1986.45,2027.52,2182.23,2240.47,2226.14,2280.67,2198.79,2209.84,2240.29,2157.46,2211.65,2050.91,2015.01,2105.09,2049.35,2233.74,2139.43,2129.51,2075.24,1986.97,1928.82,1777.57,1758.24,1855.48,1778.52,1848.49,1848.49,1876.88,1896.12,1857.12,1877.48,1863.5,1880.67,1907.77,1912.17,1910.44,1910.53,1818.64,1791.03,1804.75,1709.32,1734.77,1841.5,1854.62,1854.18,1855.39,1855.39,1854.96,1860.31,1857.98,1847.8,1928.13,1907.51,1849.44,1812.08,1766.01,1752.98,1791.98,1906.56,1929.25,1966.52,2000.26,2000.26,2001.04,2155.31,2189.21,2240.55,2168.33,2174.55,2180.67,2175.84,2042.54,2124.85,2088.96,1727.26,1660.91,1798.45,1863.68,1842.71,1842.8,1776.88,1788.78,1788.78,1752.2,1726.66,1754.7,1726.92,1696.29,1845.04,1819.33,1757.38,1727.44,1713.72,1647.54,1743.49,1720.88,1660.31,1748.75,1753.49,1767.3,1706.13,1668.59,1696.12,1693.79,1720.97,1771.1,1737.1,1748.75,1771.96,1900.52,1758.15,1742.8,1691.46,1755.22,1813.72,1876.62,1876.62,1899.74,1911.39,2000.17,2041.76,2114.24,2129.68,2200.78,2227.09,2400.86,2401.98,2372.3,2454.62,2618.29,2634.43,3000.95,2887.23,2788.7,2908.63,3058.58,3110.79,2946.85,3065.23,3635.81,3524.24,3927.44,3958.5,3867.9,3843.83,3880.07,3659.19,3632.36,3572.48,3861.78,3879.12,4033.74,4033.74,4347.63,4275.58,4470.15,4452.98,4401.47,4499.91,4680.93,4514.24,4023.99,4230.63,4102.76,3903.36,4214.41,4413.89,4721.83,4376.96,4421.74,4636.5,4636.5,4759.53,4485.33,4484.38,4595.08,4500.26,4654.79,5012.17,4666.78,4467.82,4467.82,4763.16,4453.06,4464.28,4717.17,4813.55,4610.79,4729.34,4565.49,4322.17,4277.48,4344.87,4697.41,4765.57,4656.51,4503.45,4270.49,3922.52,3706.3,4188.01,4108.28,4181.54,4474.37,4159.19,4221.57,4170.49,4051.42,4092.49,4166.78,4167.47,4438.22,4365.83,4179.38,4024.33,4050.56,4083.26,3940.9,4134.43,4149.53,4112.77,4017.08,4061.43,3965.57,3943.57,3935.81,4120.53,4120.53,4363.59,4496.12,4345.13,4453.24,4257.2,4350.3,4421.92,4703.11,4830.2,5310.79,5381.97,5302.93,5429.34,5441.16,5244.78,5242.19,5278.34,5312.6,5469.46,5450.82,5603.28,5572.56,5355.31,5246.76,5127.18,5224.59,4925.11,4850.99,4562.12,4642.36,4613.8,4768.94,4382.48,4458.93,4583.95,4833.99,4990.85,4887.14,4355.48,4027.96,4175.15,4217.26,3489.21,3874.37,4388.09,4445.3,4770.49,5050.04,4607.94,4350.99,4343.49,4574.12,4220.79,3661.69,3912.51,3565.75,3503.28,3503.28,3662.99,3690.94,4000.86,3949.53,4231.49,3892.49,3698.79,3614.84,3777.83,3515.53,3626.23,3524.59,3587.49,3921.05,4376.01,4424.85,4356.69,4103.88,4207.25,4150.99,4150.99,4177.14],"EuroStoxx50":[100,99.79,100.36,100.36,101.11,101.18,101.15,101.29,100.92,100.84,100.89,100.24,101.39,100.48,100.19,100.47,100.35,100.63,99.83,100.09,101.45,101.23,100.75,99.51,98.53,99.4,99.23,99.83,98.77,98.69,98.76,99.97,99.76,100.81,100.92,101.37,100.99,100.92,101.03,101.85,101.85,101.68,100.77,100.93,101.25,103.4,103.23,103.8,103.32,103.25,103.38,104,104.2,104.17,103.68,103.98,104.92,105.18,104.84,104.6,104.33,105.29,105.05,104.83,105.68,105.99,106.19,106.78,105.92,106.19,105.91,106.43,106.62,106.15,105.84,105.79,105.17,105.17,105.17,104,104.34,104.92,104.93,109.11,109.29,109.15,108.68,108.57,108.57,109.13,109.38,110.65,111.59,111.08,111.3,111.19,110.52,110.94,111.08,111.08,109.34,108.65,109.4,109.08,109.65,109.39,109.39,109.16,109.16,108.62,108.41,108.79,109.55,109.55,108.4,108.24,108.7,109.37,108.09,108.51,108.19,107.53,108.09,109.18,108.6,108.41,108.45,108.08,108.63,107.92,107.84,105.87,104.98,106.5,106.12,106.09,105.59,105.65,106.08,105.67,107.21,107.6,107.54,107.25,106.1,106.76,106.73,105.28,105.32,105.94,106.48,106.54,105.76,105.2,105.2,105.51,105.72,106.97,106.93,107.23,105.79,104.72,103.89,105.24,105.59,106.28,105.59,105.1,104.42,105.39,104.88,105.06,104.87,104.34,103.34,103.81,104.35,105.04,104.63,104.34,104.73,105.15,105.15,106.6,107.13,107.45,107.56,107.22,107.56,107.7,107.53,107.96,108.01,107.9,107.86,108.43,108.69,109.64,109.88,109.97,109.64,110.21,109.9,110.12,109.76,110.02,109.97,109.94,109.99,110.04,110.4,109.86,109.95,110.07,110.12,109.54,110.93,111.39,111.7,112.05,112.77,112.51,112.54,112.31,111.59,111.48,110.18,109.61,109.02,108.47,108.14,108.73,108.2,108.62,109.17,108.66,108.95,109.23,108.7,109.3,109.49,108.88,107.59,109.07,108.9,108.63,108.98,109.54,109.26,109.81,109.24,108.46,108.6,110.09,109.26,108.35,108.91,108.38,108.38,108.38,108.28,107.49,106.87,106.87,107.05,108.85,110.03,110.3,110.5,110.1,109.65,110.18,110.16,110.47,110.19,110.44,111.3,111.79,112,111.12,110.72,111.24,111.11,110,110.08,109.11,107.46,106.1,103.54,105.36,103.01,101.44,102.73,101.9,102.78,103.38,104.52,103.94,104.77,104.62,104.67,104.96,105.63,105.47,104.89,103.67,101.4,102.34,102.41,103.01,104.1,104.33,104.6,103.62,103.42,104.13,104.84,103.54,104.07,103.73,102.12,100.59,100,101.17,101.6,102.52,102.52,102.52,102.08,101.88,104.61,103.95,104.15,104.88,104.3,105.04,105.16,104.95,106.08,106.47,106.34,106.57,107.15,107.08,106.32,106.93,107.32,107.86,107.86,108.39,107.64,108.29,108.71,108.51,108.88,108.88,108.75,108.75,108.71,108.67,109.56,109,109,109.41,108.02,107.41,107.22,106.22,104.56,104.96,103.9,105.33,105.82,105.43,105.55,105.52,105.14,106.15,106,106.13,107.58,106.9,105.73,104.78,104.91,103.81,104.97,102.76,102.74,103.61,102.65,103.56,102.85,103.89,104.07,104.95,105.18,105.54,105.93,104.38,105.09,105.36,105.2,105.45,106.29,105.88,105.53,105.35,106.24,105.79,107.03,107.58,107.12,107.53,107.53,105.81,106.21,106.24,106.88,106.55,106.57,104.5,103.99,103.99,102.45,103.01,102.87,103.51,104.05,104.31,104.29,104.54,105.41,105.15,105.41,104.64,103.48,103.55,102.46,101.13,100.53,100.45,100.93,101,101.46,101.68,102.01,102.06,102.43,102.74,103.79,104.64,104.02,104.3,104.71,105.22,103.67,104.13,103.36,103.87,102.94,102.04,100.95,101.31,99.64,97.88,97.43,97.92,99.35,98.91,97.95,97.93,97.3,95.8,95.47,96.51,95.61,96.22,95.99,97.52,97.73,98.04,98.13,97.83,99.01,98.75,98.5,97.42,98.36,97.76,97.3,97.01,96.39,95.04,96.19,95.36,95.68,96.77,96.57,96.63,96.81,96.78,98.06,97.27,96.08,92.9,93.28,92.02,93.19,94.79,94.92,94.32,93.44,92.72,93.07,91.5,91.52,91.52,91.52,91.52,89.59,91.09,91.09,91.09,90.12,92.78,92.53,93.17,93.64,93.81,93.64,93.18,93.57,93.85,93.61,95.61,95.31,94.94,94.92,95.35,96.48,95.69,96.18,96.43,96.36,96.72,96.54,98.06,97.99,96.1,95.64,96.55,97.32,97.67,97.07,98.86,98.97,98.8,99.41,99.54,99.75,100.04,100.32,100.12,100.6,101.02,101.17,101.48,101.4,100.92,100.15,100.78,100.77,101.36,101.93,103.27,103.33,103.97,102.86,102.7,100.82,100.66,101.24,101.32,101.27,102.23,103.25,103.57,104.78,104.98,105.15,104.86,104.22,104.45,104.78,105.16,105.24,105.63,106.07,106.73,106.73,106.73,106.87,106.83,106.5,106.76,106.81,107.19,107.19,106.41,106.82,105.62,103.73,104.23,102.2,102.51,101.28,102.61,103.27,104.88,104.48,102.78,103.29,103.29,101.48,102.2,102.6,102.14,100.58,100.58,100.05,100.66,101.67,101.87,101.82,103.04,103.04,103.73,103.29,103.41,103.06,103.19,105.31,105.37,105.78,105.74,105.39,105.05,105.01,104.99,105.95,106.68,106.99,107.99,108.1,107.6,107.47,107.05,106.8,106.65,106.68,106.82,107.4,106.8,106.23,106.14,106.44,107.75,107.75,107.06,107.5,107.47,105.62,105.74,105.74,102.97,100.98,100.39,100.95,102.95,101.68,101.46,102.39,100.3,100.12,101.54,102.76,102.18,103.54,102.9,101.69,102.14,102.8,102.64,104.04,104.52,104.69,104.33,105.25,106.28,106.6,106.6,106.72,107.26,107.93,108.28,107.31,107.4,107.6,108.35,108.93,107.88,107.73,107.15,107.73,108.15,108.87,107.31,104.1,104.23,105.12,105.87,104.7,105.59,106.56,108.88,108.46,109.76,109.78,109.45,109.17,109.8,109.95,110.01,110.45,110.55,110.58,110.47,110.42,109.93,110.52,111.79,112.13,112.51,113.05,112.84,112.75,113.22,112.83,112.51,113.2,113,112.74,112.36,112.23,112.46,113.08,113.02,113.24,112.99,112.96,110.61,110.13,111.63,111.27,112.62,112,111.99,112.47,113.04,113.8,115.07,114.23,114.04,114.04,115.18,115.19,115.19,115.19,115.19,115.36,114.33,114.33,114.33,115.09,114.45,114.66,115.06,115.77,115.58,115.28,115.13,114.95,115.11,116.15,115.87,115.57,114.98,113.97,115.26,112.17,113.44,113.96,112.57,111.05,111.67,113.83,115.22,116.07,115.85,115.69,116.69,117.56,117.32,117.15,117.52,117.01,117.89,116.6,115.91,111.26,108.96,109.12,105.4,101.55,101.83,102.84,104.33,102.59,98.58,90.25,88.75,88.62,77.63,78.87,74.74,77.18,72.77,74.85,77.73,75.81,82.81,85.4,86.86,83.22,84.35,85,81.75,82,81.22,85.28,87.16,86.96,88.23,88.23,88.23,88.99,85.65,85.78,88.09,88.74,85.14,86.46,87,85.68,87.9,89.43,91.38,89.3,89.3,85.9,87.71,86.73,87.86,88.7,87.95,87.97,85.72,84.19,84.51,88.81,88.53,89.74,89.74,88.62,90.63,91.48,93.06,94.38,93.03,93.03,96.35,99.72,99.48,103.22,102.67,101.28,100.46,95.91,96.19,95.66,98.9,99.65,99.12,99.71,98.87,100.61,97.48,98.18,97.73,98.58,98.64,98.47,101.26,100.48,102.17,101.31,100.22,99.46,100.53,102.17,101.3,103.03,102.64,102.65,103.34,103.86,102.81,102.84,100.98,100.74,100.76,100.65,97.85,96.82,99.07,99.25,99.68,98.83,99.2,99.42,101.63,102.58,101.96,100.8,100.83,100.33,101.19,99.86,99.42,101.62,101.56,102.38,101.6,101.12,99.81,99.97,101.8,100.78,99.45,101.08,99.65,101.41,101.04,101.13,101.16,101.63,101.83,101.15,100.15,96.41,96.51,96.99,96.37,95.68,98.31,98.04,97.4,97.42,97.32,98.22,98.61,98.62,99.3,99.83,100.59,100.01,99.83,97.38,98.99,98.9,98.45,97.01,96.73,97.56,94.71,93.65,90.39,90.28,90.22,92.1,94.51,96.41,98.07,97.72,103.94,105,105.75,104.56,104.68,105.72,105.79,106.21,105.28,105.76,105.62,106.99,107.11,107.08,107.6,106.52,107.52,107.4,107.27,107.95,107.67,107.54,107.63,107.43,106.32,106.87,107.4,108.06,108.61,108.14,105.18,106.67,107.95,107.95,107.95,109.05,109.23,108.93,108.93,108.71,108.21,110.14,110.48,111.17,110.43,110.17,110.3,111.06,109.79,109.88,109.66,110.53,110.36,109.87,108.37,109.58,107.86,108.49,106.18,107.69,109.51,110.1,111.08,111.5,111.8,111.66,111.27,111.99,112.72,113.89,113.65,112.84,112.27,113.26,112.84,112.52,113.03,112.4,110.91,113.05,113.08,113.24,113,111.92,114.78,115.47,116.51,117.29,116.92,116.81,117.45,117.42,117.96,117.03,116.93,116.72,116.89,116.89,117.93,118.43,119.75,119.53,120.35,120.35,120.35,121.1,120.68,121.32,121.35,120.84,120.99,121.28,121.8,123.01,122.61,120.18,121.28,122.45,122.41,122.63,122.36,122.46,121.9,121.23,122.01,119.71,122.08,121.98,123.04,122.71,120.35,120.4,120.4,122.53,122.21,122.16,120.07,122,122.79,122.79,123.1,122.96,123.19,124.15,123.2,124.19,124.7,124.42,124.72,124.98,124.93,124.95,124.93,125.86,126.05,126.38,126.63,126.82,124.54,125.42,125.75,124.31,125.73,125.68,124.74,125.28,123.96,124.4,124.57,124.66,123.61,124.39,121.74,124.08,124.85,124.88,125.03,123.72,123.09,119.82,120.67,122.81,123.8,125.33,125.13,123.98,125.14,125.56,124.72,125.56,125.6,126.42,126.91,127.32,127.4,127.73,128.29,128.9,129,128.17,127.99,127.78,125.8,126.5,127.38,127.43,127.52,127.18,127.82,128.06,127.99,128.93,129.08,128.16,129.51,128.86,127.4,127.4,127.19,127.78,127.84,126.45,127.18,125.99,123.33,124.97,126.58,127.94,126.83,127.05,123.79,124.45,123.47,123.08,121.89,123.99,122.38,125,124.23,124.21,123.68,124.54,126.55,127.58,126.62,127.09,127.25,126.75,127.76,127.74,128.83,128.74,129.13,129.64,130.55,131.03,131.44,132.17,133.07,132.75,132.51,132.64,132.92,133.29,133.78,134.24,134.22,133.7,132.87,132.33,130.66,130.42,130.94,124.73,125.34,123.92,127.46,125.29,124.44,126.18,130.42,129.11,128.35,128.07,127.58,126.41,126.87,128.16,126.92,125.27,127.34,128.62,130.11,130.11,130.78,131.51,130.69,131.33,131.33,132.12,133.21,133.96,131.91,131.33,129.3,130.59,131.65,131.63,130.3,131.21,129.86,130.18,131.14,129,123.66,124.39,127.02,127.64,126.17,127.32,128.84,128.77,126.3,124.64,125.68,125.94,128.22,128.01,126.73,123.96,126.38,126.18,125.45,124.26,121.56,121.56,121.19,116.79,121.1,119.69,114.86,116.53,114.12,108.46,107.12,106.91,114.86,111.37,112.45,114.1,114.01,118.63,118.5,119.02,118.39,119.75,118.01,117.83,117.96,118.56,122.07,120.75,119.03,119.52,120.51,119.49,116.65,115.96,117.68,117.11,116.86,116.75,117.38,117.38,117.38,116.84,118.85,119.8,117.12,114.61,113.5,113.91,115.2,115.99,113.84,114.72,113.61,112.75,110.69,107.57,108.42,111.26,110.21,112.95,112.4,114.11,112.57,110.82,111.54,113.1,111.25,112.15,112.15,116.17,117.17,115.57,114.66,115.75,115.4,115.4,116.1,115.56,113.59,109.77,106.83,105.99,107.73,104.55,104.87,105.83,106.57,105.67,104.81,107.76,107.93,108.25,107.19,105.37,105.17,105.3,102.47,104.37,106.4,106.95,105.89,106.35,105.35,103.6,106.05,107.11,109.42,109.35,109.69,109.69,109.93,109.05,110.04,111.39,113.1,113.1,112.38,113.84,114.51,113.62,114.59,113.32,114.35,114.59,115.19,115.58,116.06,114.56,115.21,113.77,111.57,111.4,111.86,112.07,109.91,108.9,108.64,107.28,105.43,108.1,106.44,106.75,106.81,107.13,108.89,111.22,109.38,108.81,108.02,106.76,106.73,105.75,106.5,104.53,102.13,101.95,101.52,101.73,100.01,101.2,101.94,106.28,105.15,104.72,102.95,102.38,101.88,101.61,102.55,103.14,104.97,105.65,105.87,106.53,106.04,107.6,109.36,109.96,109.94,110.2,110.33,111.36,110.47,109.59,112.49,113.12,114.05,113.7,117.32,117.99,118.57,119.41,118.42,118.29,119.71,119.23,119.86,120.37,120.84,120.85,120.03,120,120.92,121.53,121.32,120.67,120.14,119.59,119.6,120.25,119.61,121.6,121.24,116.99,116.02,116.24,115.97,118.1,116.61,116.42,116.42,116.9,116.17,117.43,115.7,115.7,118.41,121.2,120.76,122.54,124.09,123.75,125.04,125.86,126.6,126.79,127.32,127.32,124.87,125.66,126.6,126.67,126.52,127.31,127.43,126.84,126.98,127.23,129.35,129.87,128.27,128.38,128.38,129.63,128.04,129.36,129.28,130.54,131.06,130.38,130.27,129.64,129.41,129.87,127.45,129.56,129.27,128.58,129.34,130.99,131.57,130.51,130.8,130.73,129,124.94,127.47,123.06,125.57,123.98,125.64,127.54,127.97,128.32,125.98,127.02,127.13,129.05,130.7,131.61,131.49,131.62,131.1,131.44,131.44,131.44,132.16,132.19,133.08,133.92,133.21,134.01,134,133.74,134.46,134.25,133.52,132.6,132.92,132.96,132.96,130.99,131.46,130.75,132.38,132.63,131.85,131.35,131.45,131.69,131.65,131.62,131.86,131.86,134.06,133.76,132.44,130.04,130.22,132.29,132.29,130.89,128.65,129.86,131.87,130.94,131,130.9,131.08,130.84,131.65,132.6,133.47,133.13,134.04,133.05,132.46,131.84,131.29,130.28,130.56,131.31,132.51,132.82,134.17,134.14,133.92,132.7,128.8,129.22,129.82,130.74,132.99,133.95,134.2,132.88,133.28,133.05,133.4,133.94,133.68,133.93,132.56,135.65,136.23,136.37,136.37,132.26,131.29,132.15,132.29,130.81,131.68,133.71,131.8,132.07,130.8,130.67,128.95,128.49,128.86,129.94,130.13,129.08,129.2,130.96,131.96,131.62,131.06,130.62,130.53,130.21,129.27,128.74,129.23,129.76,129.39,128.81,130.53,131,129.5,129.4,130.42,128.48,128.32,127.1,125.94,126.02,126.93,127.33,126.2,124.91,125.04,125.04,126.4,125.43,128.26,128.12,128.04,126.15,126.57,126.64,125.23,124.75,122.75,123.27,123.99,124.24,123.51,122.44,122.86,123.86,124.8,127.17,127.33,126.84,126.68,127.44,128.99,128.02,129.08,130.9,131.62,131.22,132.39,132.44,132.12,132.74,133.02,133.35,132.81,132.61,133.3,133.66,134.76,134.65,135.81,136.74,136.45,137.96,138.47,138.37,138.17,138.44,138.76,137.89,138.33,138.28,138.01,137.9,137.9,137.9,138.11,137.69,137.91,137.91,135.67,136.46,136.14,136.81,136.25,136.3,135.49,136.64,135.87,135.62,134.29,135.82,135.69,136.65,136.21,139.2,139.76,141.38,141.5,142.21,141.77,141.48,141.96,141.98,143.07,142.7,143.68,143.83,144.76,143.02,143.63,144.67,145.35,145.27,145.19,145.65,148.09,148.61,148.36,149.01,148.95,148.77,149.29,149.84,149.24,149.92,151.71,151.31,150.38,151.99,152.52,152.29,152.07,151.97,152.74,152.51,154.09,153.45,153.85,154.46,154.99,155.04,155.04,155.04,153.78,154.61,154.66,152.95,153.9,152.22,152.52,151.48,151.13,152.03,149.97,149.88,150.56,150,150.57,152.75,152.19,150.64,152.71,151.92,150.1,150.1,149.16,150.1,151.19,152.99,153.66,153.66,155.09,154.91,154.95,155.58,154.71,154.45,154.45,153.93,153.27,153.65,153.58,154.3,153.42,151.38,151.96,152,152.61,151.08,153.59,154.61,154.06,153,151.43,153.55,150.53,147.59,148.85,149.92,149,150.9,149.67,151,150.55,149.93,149.53,149.27,150.36,149.64,151.46,152.12,151.87,151.58,149.56,151.24,151.77,153.81,151.98,150.91,149.19,148.54,147.23,149.37,149.96,148.29,146.74,148.3,146.87,147.65,148.62,148.62,141.48,139.43,139.54,142.37,142.4,142.59,142.49,143.19,144.19,146.64,147.63,148.58,148.15,149,148.99,149.73,149.35,149.41,149.85,151.47,151.22,151.68,149.83,147.87,146.86,144.51,145.75,144.79,145.29,146.83,147.74,147.24,148.25,147.48,150.77,148.58,149.01,150.69,149.96,153.49,154.56,152.51,151.1,151.38,150.1,151.12,151.57,150.94,151.97,151.59,152.62,153.75,150.87,149.71,150.89,152.08,150.71,150.65,150.14,150.53,150.76,151.58,150.97,149.01,147.24,148.77,147.99,148.54,146.42,147.98,146.48,148.05,144.71,144.58,147.42,146.24,146.1,144.91,144.25,145.05,146.07,146.39,145.24,144.36,145.14,146.53,147.82,148.79,150.03,151.02,151.82,152.06,151.03,151.26,151.45,151.52,150.88,150.75,151.2,148.81,148.3,148.01,148.01,148.01,148.01,149.41,148.51,148.51,148.51,148.58,152.09,152.86,152.39,153.04,151.8,151.1,151.9,153.48,155.76,157.02,157.51,157.56,158.78,159.13,159.19,158.25,158.47,159.53,161.11,161.25,159.14,160.57,160.77,163.38,162.42,163.43,164.42,164.87,167.76,167.55,168.35,168.78,166.56,166.56,166.98,166.34,166.16,168.6,166.91,166.64,168.99,164.31,167.42,168.37,166.78,164.3,161.95,163.46,162.51,164.83,166.09,167.29,167.97,166.25,165.43,165.18,166.99,165.05,164.12,162.61,160.07,162.27,161.77,155.95,148.79,142.02,145.59,140.97,146.98,146.01,149.8,151.6,151.48,150.53,150.53,150.53,151.32,155.51,156.01,157.2,157.7,157.44,157.39,157.39,161.2,161.13,160.53,159.52,161.31,161.95,164.47,165.19,164.8,165.07,165.54,165.53,166.37,166.36,165.45,162.45,164.56,165.17,164.04,164.04,163.68,163.34,163.96,164.86,165.02,165.62,165.62,165.17,164.49,163.5,161.36,162.86,161.3,160.64,158.51,159.62,159.27,161.56,160.18,159.94,162.43,161.75,161.11,162.22,162.96,161.31,162.92,163.84,166.09,165.87,164.19,163.81,163.3,161.59,164,163.45,162.96,161.36,163,163.33,163.24,162.79,164.06,164.49,162.26,162.26,159.89,160.11,160.53,162.63,163.1,162.62,162.75,164.34,165.76,166.18,165.75,167.24,166.9,166.59,167.39,166.04,164.2,164.49,164.6,163.23,163.69,161.38,162.41,163.07,162.2,163.56,163.75,163.52,164.29,164.42,165.93,163.85,163.77,166.43,166.48,165.98,166.91,166.67,166.07,167.74,167.96,168.66,170.23,172.2,172.38,171.67,171.21,172.32,171.58,168.7,169.83,169.34,170.95,172.38,171.02,173.27,173.45,171.99,172.88,173.07,174.19,173.98,174.03,173.82,172.69,173.22,172.63,172.91,171.14,169.78,172.76,174.63,176.51,175.15,173.66,172.05,168.81,169.03,169.88,168.21,168.62,170,172.49,172.42,172.88,172.86,173.43,173.68,174.4,174.58,174.63,174.41,174.1,175.49,174.48,175.45,174.39,173.29,175.12,175.69,175.18,175.35,175.35,175.35,175.35,175.43,176.78,176.78,176.78,180.67,180.92,180.67,180.08,182.92,183.5,183.91,183.15,184.25,183.9,180.74,179.71,179.43,181.66,181.42,181.71,182.83,180.96,179.7,181.41,183.23,182.86,182.1,180.73,182.95,184.8,184.43,184.09,183.34,182.55,182.35,183.66,186.15,184.82,187,186.47,186.55,188.28,187.93,187.22,182.6,176.04,179.06,176.38,174.46,173.4,178.03,176.74,175.34,174.35,175.04,175.96,174.97,171.22,167.79,170.02,170.23,172.3,169.76,167.93,169.02,169.88,174.85,173.63,173.63,173.63,171.81,180.36,179.84,180.74,180.1,182.53,181.18,180.96,184.76,182.47,180.87,180.14,179.79,179.44,178.74,178,177.4,179.38,179.38,175.79,179.02,183.83,182.16,180.3,179.81,177.16,178.76,178.76,177.74,178.39,178.46,182.27,181.79,183.59,183.59,184.95,185.15,184.68,184.54,184.06,186.29,184.63,186.15,184.89,184.9,184.52,183.3,184.74,188.72,190,190.85,192.15,192.86,191.94,192.49,190.03,189.55,191.16,189.76,190.06,193,191.61,193.99,195.58,195.14,192.75,189.25,191.67,191.23,191.26,191.54,191.1,191.65,190.04,189.93,191.71,192.67,189.41,191.57,191.61,191.83,190.59,193.5,193.92,196.01,197.84,197.55,198.33,198.98,199.33,199.81,199.28,199.63,199.46,199.18,197.28,196.55,195.87,197.1,196.66,196.89,197.36,195.95,197.81,195.81,194.25,194.04,194.67,194.98,195.32,195.6,192.5,191.2,192.91,190.94,190.21,191.13,192.85,190.2,192.7,192.9,192.14,191.31,192.23,192.19,192.77,191.2,188.35,190.27,190.38,191.3,188.5,186.86,188.29,189.14,188.09,188.8,188.13,189.23,187.41,186.71,189.33,185.65,185.08,186.54,188.02,188.12,189.31,187,188.37,187.41,191.1,190.06,188.2,191.86,193,195,195.17,194.8,193.62,189.47,187.71,186.47,181.23,185.27,183.11,179.78,183.45,185.72,185.81,187.19,189.42,189.74,189.15,188.74,188.3,189.41,186.69,185.3,185.29,183.25,181.43,184.56,186.68,187.89,188.28,190.36,190.36,190.36,191.86],"HSCEI":[100,100.13,101.01,101.01,101.71,101.51,103.2,103.34,103.24,103.91,104.66,104.54,105.23,103.93,104.32,105.4,105.29,104.46,104.58,104.93,104.75,105.95,105.41,105.41,105.41,104.9,104.25,104.11,105.8,105.86,107.04,108.33,108.87,110.29,110.26,112.21,112.41,111.39,112.31,111.91,113.3,113.13,112.02,111.08,110.72,110.62,110.17,109.07,109.36,109.99,110.53,108.55,108.26,110.3,110.91,110.45,113.18,113.04,113.8,114.45,112.43,112.76,112.66,111.41,112.1,112.22,111.34,110.46,110.9,110.9,111.45,110.49,110.46,110.25,109.3,109.76,109.72,109.72,109.72,107.99,107.34,108.12,108.06,108.68,110.44,110.93,110.33,109.88,109.88,109.39,109.39,108.47,106.73,107.33,108.91,109.96,110.29,110.56,112.36,112.18,111.64,110.44,110.39,111.54,111.77,111.72,113.67,113.75,114.18,114.18,114,114.18,114.69,113.94,114.04,114.09,114.51,113.89,112.74,113.17,113.06,111.24,111.66,113.12,112.56,111.75,111.85,112.14,113.23,112.87,111.91,112.16,111.45,111.95,110.81,111.61,111.24,110.23,109.83,111.99,113.08,114.8,115.35,115.94,115.64,116.77,116.62,115.98,116.35,115.94,116.46,116.75,115.65,116.42,118.53,118.87,118.3,118.3,118.86,119.13,117.87,115.93,113.68,115.12,115.45,116.31,116.14,114.98,115.6,117.79,117.79,118.82,121.37,121.95,121.46,122.3,121.45,121.34,120.24,120.33,119.66,119.33,119.88,120.65,120.87,120.28,119.36,119,120.38,119.62,120.14,120.4,119.44,117.33,117.93,118.66,116.92,117.3,117.3,121.55,122.54,122.54,123.21,122.42,122.77,122.7,123.65,123.86,124.75,124.38,124.96,122.11,124.27,123.55,122.63,123.58,123.07,125.19,124.33,123.73,125.12,124.71,124.75,123.91,125.21,124.47,126.28,126.29,125.63,124.74,122.71,124.01,124.82,124.06,127.67,128.58,126.2,128.04,126.57,125.86,125.24,123.39,123.1,123.84,123.48,120.02,119.89,121.39,122.91,121.63,123.86,123.99,122.21,122.74,124.1,123.71,124.69,125.29,125.29,125.29,124.91,125.63,125.9,129.77,129.98,131.21,131.3,131.55,131.77,132.13,132.2,134.07,134.08,137.49,138.36,140.8,141.71,141.98,145.05,146.45,143.95,147.56,146.87,143.96,145.81,144.44,145.57,144.93,136.41,133.68,133.11,127.97,127.95,129.07,131.83,134.78,134.78,134.78,133.29,136.41,134.71,136.93,137.99,135.98,133.13,133.63,131.22,128.94,132.37,130.96,132.62,133.66,136.52,137.05,136.38,136.76,136.26,136.12,135.45,134.63,133.62,130.4,131.15,132.27,129.04,129.01,129.01,129.01,130.49,127.49,127.49,128.68,129.81,132.51,132.51,132.13,131.83,129.11,127.95,128.87,131.6,129.61,129.03,131.66,130.04,128.48,129.74,132.59,132.59,131.1,129.23,127.85,128.66,130.58,131.02,131.54,132.74,134.88,133.76,133.76,132.02,132.84,132.78,132.78,130,130.66,129.54,130.26,128.58,126.54,128.79,129.24,131.71,131.81,132.07,133.41,130.81,130.87,131.24,129.41,128.49,127.63,127.63,123.57,123.71,122.19,121.93,120.52,119.55,116.97,116.86,119.06,119.06,116.9,115.18,114.06,114.21,115.78,116.39,114.6,115.61,115.55,115.09,113.88,113.74,113.15,114.86,115.38,117.99,119.07,118.5,118.78,118.77,118.54,117.98,115.4,114.98,115.07,116.83,117.21,118.49,117.66,115.76,115.52,113.27,112.68,113.04,114.32,115.45,116.66,116.28,115.9,118.8,119.32,119.16,117.92,116.93,116.27,117.1,114.46,113.74,113.54,112.18,111.1,110.09,112.93,113.7,112.49,113.51,115.49,116.04,118.56,116.42,116.42,118.12,117.62,118.46,118.46,115.63,115.97,113.41,113.22,111.75,112.04,112.28,108.51,110.74,109.07,109.65,109.65,108.99,109.91,112.8,110.05,109.95,109.42,108.15,107.66,107.51,109.01,110.52,114.91,113.38,114.32,114.42,115.08,112.16,112.25,112.67,111.88,113.49,113.8,114.31,112.53,112.75,112.32,111.7,113.13,113.06,114.34,113.81,114.2,117,117.28,115.66,112.69,111.49,110.46,110.15,112,113.51,111.38,111.3,110,109.62,108.5,108.61,108.2,108.2,108.2,107.42,107.44,108.86,105.73,105.75,107.84,108.85,108.96,111.37,111.76,112.41,110.66,112.92,113.49,113.03,114.37,115.19,114.12,114.3,114.95,116.91,117.01,116.85,117.17,118.66,118.96,118.66,118.66,118.66,118.66,117.8,118.45,118.75,120.41,120.1,117.6,119.87,119.53,120.74,121.56,122.87,125.06,124.12,123.19,122.22,123.72,124.46,124.54,124.64,123.22,119.96,121.25,123.28,122.63,123.08,123.74,125.53,125.65,124.99,124.12,123.84,120.77,120.76,121.55,121.44,122.35,124.27,124.15,125.85,125.72,125.72,126.8,127.03,126.49,124.92,125.37,125.07,127.1,127.4,126.54,126.54,126.54,126.13,125.41,123.67,123.76,125.13,124.1,124.1,124.26,124.45,120.78,121.08,119.32,116.61,117.53,117.53,115.73,116.17,116.25,114.93,114.33,114.34,114.02,111.83,112.31,111.85,112,111.72,112.36,111.68,112.15,111.19,111.23,111.11,111.11,113.19,114.19,112.84,112.6,112.03,112.13,112.98,115.74,117.44,117.43,117.77,115.5,115.76,117.17,117,117,118.07,117.44,117.34,117.14,115.32,114.52,115.07,115.95,116,116.54,116.83,116.64,115.96,117.3,115.8,116.23,116.75,117.52,116.69,115.91,116.32,114.78,114.2,111.27,108.4,107.65,107.45,107.97,107.45,107.5,105.87,106.08,106.48,107.14,108.69,108.95,109.43,108.84,109.61,107.66,107.48,107.31,107.44,108.41,108.63,107.9,110.62,111.65,112.15,112.01,111.86,113.59,113.89,114.91,114.27,112.92,112.66,111.66,111.56,110.62,110.43,109.33,109.8,109.12,109.68,109.68,109.49,109.9,109.1,109.1,109.68,109.34,109.87,112.39,112.98,112.9,113.24,113.84,113.33,113.36,113.18,112.38,113.25,112.53,113.65,113.4,112.67,113.25,114.21,116.27,116.96,116.78,117.58,117.01,114.12,114.95,113.1,112.11,112.09,113.5,115.01,114.18,112.36,112.96,114.28,114.16,114.19,113.56,110.76,111.43,111.35,110.25,110.98,111.9,111.91,111.77,112.92,114.13,116.53,115.89,117.9,118.54,118.12,118.6,118.84,118.66,118.66,118.66,120.36,120.69,120.08,121.72,121,120.05,120.41,119.13,121.3,121.15,122.54,122.09,121.45,121.8,122.79,121.84,117.95,120.15,117.76,118.02,118.02,118.02,114.17,111.01,110.11,110.4,112.2,112.83,115.74,115.1,114.56,116.21,117.03,116.5,116.8,117.82,116.18,117.29,117.35,116.02,113.63,113.75,112.91,113.9,110.77,112.74,112.74,113.13,115.35,112.43,107.35,109.17,108.28,104.57,103.76,99.21,99.09,94.62,92.03,98.04,94.1,98.75,102.46,101.58,102.2,101.09,103.16,101.12,102.43,102.05,103.78,105.87,104.1,105.49,105.49,105.49,105.88,104.56,104,105.53,105.63,103.38,103.97,104.34,103.82,106.18,107.34,107.96,107.96,107.96,103.21,104.27,105.45,104.98,106.1,107.42,105.71,105.75,104.16,104.02,104.58,106.27,106.42,105.91,101.36,101.78,103.17,102.87,102.7,102.8,105.73,106.19,107.17,107.17,108.23,107.62,108.82,109.06,106.92,105.72,103.82,106.1,106.55,106.62,107.25,106.22,107.45,106.84,106.84,105.94,104.91,104.92,104.92,108.13,110.14,115.33,113.98,115.56,115.93,113.34,113.71,111.88,111.72,108.96,109.71,110.69,112.31,110.14,111.02,108.39,108.33,109.15,109.5,108.56,107.95,107.88,109.71,110.28,109.7,108.2,107.42,109.17,109.84,110.15,110.38,111.67,112.09,110.89,109.19,109.8,111.14,110.66,110.75,109.69,109.49,107.43,107.66,107.53,106.88,106.27,104.99,105.7,104.6,104.12,104.86,105.44,105.68,105.86,104.64,105.4,103.65,102.97,102.78,100.76,100.02,100.89,99.79,101.04,101.04,101.04,101.58,102.54,103.53,103.48,103.41,106.22,106.22,106.67,104.96,106.6,107.28,107.39,108.36,108.44,108.87,108.87,107.55,107.13,107.04,104.94,106.84,108.29,108.59,112.67,112.87,114.33,113.83,113.34,113.75,113.38,113.74,113.44,114.4,113.49,113.47,114.69,114.11,113.52,115.06,116.02,113.4,114.61,113.69,113.82,114.24,112.61,111.92,112.77,111.99,112.38,112.28,111.82,112.49,113.39,112.72,111.84,111.65,112.71,112.15,112.15,110.87,112.35,114.65,115.46,115.29,115.84,117.19,116.09,117.79,118.91,120.61,120.26,121.49,121.72,123.24,126.17,128.48,127.83,125.56,128.6,125.75,125.27,121.86,120.52,123.15,124.82,125.28,124.33,124.31,124.29,124.75,126.98,127.74,127.74,127.74,129.41,131.48,129.47,130.17,127.88,128.05,123.75,125.99,120.93,123.15,122.16,125.43,121.77,121.41,118.43,117.98,118.91,121.93,120.13,119.82,121.81,122.13,123.33,121.32,121.57,119.47,116.64,115.52,117.91,117.66,118.5,117.97,120.61,120.61,120.61,120.61,119.03,119.45,118.03,116.93,116.66,118.26,117.26,118.57,119.27,119.19,117.07,117.62,119,118.07,118.09,118.43,118.81,116.39,115.19,115.75,115.28,115.65,115.04,114.52,112.16,113.5,111.18,111.87,112.94,114.55,114.55,114.43,115.07,114.42,116.04,116.72,116.64,116.05,117.08,118.17,117.75,116.41,116.18,115.56,115.36,115.1,115.22,115.59,115.59,114.71,113.57,113.86,114.47,113.41,112.57,114.77,114.8,116.96,116.8,115.66,114.65,114.65,111.99,110.47,110.42,109.13,105.61,106.29,106.94,108.74,108.22,109.39,109.16,107.07,106.06,105.7,107.59,105.79,100.59,95.47,97.53,101.24,99.28,100.39,100.21,101.28,99.95,99.71,100.14,102.13,102.66,101.77,100.83,99.62,97.39,98.38,95.86,94,94.78,97.83,97.59,96.09,96.31,96.72,98.74,99.68,100.44,99.9,100.76,101.8,101.6,98.74,100.93,99.34,97.65,96.09,94.68,96.13,92.88,92.9,92.9,93.9,92.52,92.29,93.76,94.19,93.83,93.83,91.62,91.56,90.45,93.68,94.36,96.76,95.15,95.15,95.15,96.4,96.46,98.23,99.74,99.71,100.6,100.23,99.56,97.78,97.33,96.36,95.69,95.3,95.23,96.26,94.84,94.55,94.68,95.81,97.29,98,97.69,99.2,98.85,97.16,96.45,96.01,94.91,94.56,94.72,92.21,91.37,89.98,90.6,91.46,90.91,88.97,91.68,91.64,93.09,92.23,91.94,90.52,89.7,89.78,88.36,86.48,87.54,88.11,88.21,88.19,88.19,88.11,87.08,87.05,88.56,88.05,87.95,86.18,86.76,88.5,89.94,89.98,92.61,92.49,91.98,91,90.84,90.76,94.2,94.48,93.09,91.43,91.52,89.15,88.28,89.78,89.78,89.78,89.78,92.3,92.35,91.53,93.79,94.51,94.45,92.67,91.7,93.32,93.66,91.8,90.92,88.93,89.43,86.35,85.93,86.27,86.59,85.03,84.94,82.65,79.7,77.82,77.3,78.01,75.92,70.49,65.84,74.08,79.65,79.2,77.89,81.05,82.09,80.94,78.32,79.52,80.78,81.82,80.92,81.04,83.55,83.55,81.81,80.59,80.54,77.51,78.11,78.65,79.41,79.41,79.41,77.07,76.32,74.86,74.97,71.87,72.55,72.96,74.39,78.48,78.48,78.14,76.74,76.53,73.22,73.22,71.59,72.79,70.91,73.19,73.4,76.09,76.22,74.18,76.57,75.51,74.01,74.17,73.94,76.15,78.01,79.74,78.98,78.14,78.14,80.64,80.29,82.57,81.78,81.82,78.92,78.85,80.13,78.05,79.22,79.56,81.17,78.87,80.24,82.03,84.05,84.87,82.73,82.43,82.43,82.23,82.17,81.13,81.06,81.2,78.71,77.32,76.83,76.62,74.81,77.08,76.31,77.19,76.33,76.41,76.09,77.25,76.25,76.15,74.03,73.94,72.06,72.44,73.97,74.21,73.34,73.06,71.44,73.36,73.73,73.27,72.34,72.63,72.04,72.25,71.99,71.49,70.59,73.64,74.41,73.89,73.55,73.81,72.49,71.74,70.72,70.49,70.03,69.21,71.27,71.27,71.32,69.57,69.98,69.03,68.15,68.87,67.38,66.62,65.74,65.99,66.13,64.07,63.57,63.59,62.97,62.97,66.93,66.51,65.31,63.23,61.6,61.2,59.79,60.53,60.57,61.89,60.19,59.27,59.32,54.99,55.7,56.1,56.37,54.07,53.1,56.01,57.58,55.59,58.95,60.6,60.24,59.51,58.24,63.09,64.29,67.41,66.94,66.02,65.86,64.53,63.45,63.92,64.43,64.2,63.14,67.06,68.54,68.65,68.48,72.11,71.53,69.17,71.68,73.48,71.27,71.55,72.06,70.87,71.34,71.01,69.59,69.89,72.21,71.42,71.42,71.42,72.82,71.99,72.09,72.09,73.48,75.97,77.12,76.81,78.34,78.1,78.61,78.62,79.47,79.03,78.64,78.93,78.63,80.46,80.46,80.46,80.46,82.86,83.58,80.6,79.83,81.29,80.7,79.42,77.3,77.76,77.3,78.64,76.62,76.82,76.45,75.46,76.23,75.17,75.95,74.46,73.47,73.76,72.08,71.72,70.76,74.34,73.73,74.61,74.59,74.32,72.33,71.5,69.31,70.86,69.23,70.53,69.7,71.13,69.56,70.42,71.39,73.51,73.06,71.49,72.36,73.96,74.43,74.93,74.62,73.92,73.92,74.12,74.12,74.12,74.73,73.83,73.92,74.34,75.87,75.3,74.07,74.14,72.73,72.39,70.98,71.55,71.77,72.06,72.06,71.83,70.85,72.24,73.09,74.16,72.42,71.86,71.99,71.65,72.9,73,71.36,72.21,70.9,71.97,71,69.65,68.1,68.1,67.21,67.56,66.27,66.12,69.12,69.5,69.67,70.33,70.32,70.85,70.81,71.16,70.71,72.82,73.47,72.86,71.55,69.95,69.95,68.75,68.51,69.94,70.12,69.1,69.08,70.86,71.11,69.78,67.4,66.65,67.04,67.69,68.58,70.36,70.52,70.52,68.81,68.62,68.43,68.97,67.43,71.01,70.42,71.72,73.2,74.18,73.7,71.71,71.52,72.39,72.41,70.83,71.11,71.27,70.32,69.07,68.45,67.45,67.65,66.09,64.84,65.56,65.77,67.39,66.4,67.16,68.67,68.34,68.09,68.09,70.25,68.78,68.85,67.9,67.9,67.72,67.31,67.05,67.47,67.84,66.76,67.05,66.47,65.58,67.34,65.91,64.84,65.26,64.41,66.11,66.11,63.97,63.25,63.31,64.24,64.49,65.08,65.94,67.39,65.76,65.05,65.51,65.33,63.7,63.13,63.13,62.35,62.94,63,64.29,64.09,63.03,63,63.56,65.07,66.47,65.45,64.94,64.84,63.45,64.39,64.13,66.71,65.77,64.24,65.62,65.34,65.32,66.35,64.95,64.78,64.05,62.56,62.98,61.95,61.32,60.31,60.9,60.38,60.19,59.49,60.37,59.68,59.93,61.29,60.58,60.13,60.35,60.43,59.02,59.02,59.02,60.25,61.98,62.02,60.99,60.52,60.74,60.29,58.93,58.6,58.29,59.08,58.94,58.56,57.45,55.19,55.61,55.13,53.78,55.28,57.56,58.8,57.63,58.16,56.72,55.85,56.16,56.11,56.1,58.85,58.29,57.63,57.06,57.06,57.06,57.91,58.18,59.77,58.97,59.34,60.67,61.91,61.99,61.54,62.44,61.16,61.05,61.6,61.42,59.81,61,60.36,60.82,61.81,63.97,63.79,63.51,62.58,62.88,62.15,62.4,63.49,61.91,61.87,62.63,61.59,62.48,62.48,62.48,64.09,63.17,63.17,63.04,63.1,63.39,64.69,64.55,63.22,62.97,61.76,61.82,62.4,61.79,62.7,64.02,65.59,65.81,67.41,67.55,67.46,67.46,69.21,70.4,70.67,70.17,69.42,70.54,72.24,72.7,72.48,72.48,73.88,74.56,74.89,73.34,73.3,72.06,71.02,71.91,71.89,70.51,69.49,68.73,70.23,70.47,70.34,70.48,70,70,69.37,68.38,69.05,68.54,68.53,68.47,70.83,70.49,69.24,69.26,69.51,69.64,68,68.08,68.08,68.54,69.41,69.57,68.62,67.57,67.48,67.21,68.51,70.24,69.05,67.92,67.71,67.81,66.29,67.24,66.61,66.04,64.69,64.63,65.38,64.37,65.66,65.44,64.24,63.19,62.93,63.79,63.88,64.7,64.83,65.04,64.78,64.89,66.25,66.94,66.61,66.04,66.92,66.87,67.51,67.81,66.94,67.17,68.07,66.79,66.7,65.95,65.65,65.65,64.54,64.79,64.32,64.7,65.28,65.48,66.4,66.4,67.8,68.61,68.7,72.19,72.74,76.2,78.49,80.74,80.74,86.46,85.09,87.7,89.57,80.46,79.19,81.94,81.94,81.5,78.25,78.15,77.19,80.34,78.93,79.17,80.41,79.13,79.41,79.47,79.75,78.34,78.1,78.95,79.22,81.25,79.17,81.14,80.23,79.09,76.63,76.67,74.97,75.05,75.88,76.15,76.24,75.64,74.05,73.78,73.67,75.56,74.45,74.69,75.36,76.04,76.18,75.42,76.73,79.14,78.56,77.95,79.14,77.27,76.69,76.4,77.21,76.9,76.81,77.56,78.53,78.53,78.53,78.55,78.28,78.38,76.24,76.98,76.72,75.8,75.16,75.04,74.17,73.58,75.13,75.39,76.33,76.43,77.8,78.71,77.17,77.03,78.62,79.38,79.37,79.37,79.37,79.37,79.39,82.18,81.35,82.69,83.69,85.44,84.32,86.64,86.04,89.58,89.5,91.13,90.99,89.48,93.18,92.67,91.38,94.54,93.91,90.5,90.53,89.97,92.79,96.1,95.84,93.81,94.14,93.35,92.9,95.46,96,98.68,98.53,96.23,94,95.16,92.64,93.05,93.3,92.54,91.57,91.79,91.73,90.53,90.53,78.09,79.89,81.02,82.45,83.88,85.65,85.83,83.64,84.91,84.91,84.91,85.49,87.27,86.63,86.88,86.88,86.75,86.84,86.84,88.5,88.5,88.83,88.62,89.24,89.34,92.03,90.17,92.39,91.5,91.05,90.97,92.35,93.12,92.01,92.29,90.72,91.07,90.79,92.03,90.66,89.88,91.61,92.22,93.38,92.79,94.4,94.27,95.32,93.86,93.06,93.86,93.48,92.4,90.43,91.68,92.44,94.19,95.25,94.66,94.21,93.31,93.31,93.81,92.99,92.57,92.56,93.64,92.44,93.2,93.41,93.89,95.45,95.28,95.19,96.62,97.2,97.58,99.36,99.54,98.39,98.67,98.34,97.18,95.51,94.66,95.62,96.24,96.04,96.57,95.64,95.56,95.87,98.38,98.15,97.19,97.13,96.83,96.91,96.5,97.63,99.43,98.37,96.99,95.87,96.21,98.08,97.93,97.31,96.09,97.38,98.08,99.37,100.3,99.57,100.69,100.9,100.92,103.18,101.68,101.85,100.75,99.89,101.53,101.54,100.03,101.65,102.74,102.74,104.56,103.85,102.93,102.93,102.4,102.47,100.62,99.16,97.62,99.47,99.56,96.9,99.27,100.02,99.17,100,100.68,101.79,100.81,100.81,100.5,98.58,99.55,98.63,98.52,100.6,99.64,101.53,101.73,102.56,103.21,101.05,100.3,98.65,98.39,98.31,95.91,97.62,98.47,98.51,98.54,98.17,98.63,98.73,97.07,97.91,98.9,97.67,96.08,96.28,96.06,97.62,95.88,94.16,95.09,95.06,95.71,96.12,95.84,95.86,95.86,95.86,95.6,96.67,95.84,98.58,98.36,99.39,98.26,97.19,97.29,99.13,99.84,100.16,99.64,99.14,98.21,97.79,98.09,98,98.5,98.35,99.4,102.28,102.71,100.18,97.63,97.34,97.29,97.77,97.11,98.58,99.38,99.65,98.65,97.12,97.52,97.52,97.52,97.52,96.33,98.89,96.85,97.14,94.77,95.26,93.56,92.56,91.22,90.87,92.77,92.27,93.65,93.59,93.54,93.24,94.79,94.9,95,93.5,92.19,89.33,91.39,92.28,90.21,90.89,90.31,90.04,91.44,90.93,90.93,90.93,90.93,93.3,92.59,93.06,92.49,93.24,93.74,95.75,95.1,95.68,96.16,94.64,93.89,94.36,94.15,92.95,94.68,93.35,93.35,94.34,93.87,94.63,95.9,95.57,95.52,95.5,95.44,95.25,93.45,92.45,92.9,92.52,91.13,91.94,91.94,92.22,90.99,89.93,90.59,91.48,94.22,92.43,91.41,90.71,89.69,89.51,89.44,88.35,90.04,90.06,88.6,87.56,85.76,85.76,85.1,83.43,83.49,81.8,80.22,81.77,81.27,81.27,81.85,82.79,84,83.55,86.92,85.99,86.44,86.72,87.12,88,89.44,87.49,90.12,89.89,88.72,89.81,88.93,89.94,90.71,92.72,92.95,92.6,93.03,92.19,92.51,91.38,91.73,92.7,91.69,90.81,90.6,89.68,90.75,90.89,91.08,91.91,92.84,91.08,90.8,91.76,91.29,91.29,91.53,90.99,90.86,90.16,91.98,90.64,90.29,89.98,88.97,88.66,89.08,88.22,88.23,87.9,88.44,89.67,89.91,88.96,88.88,87.8,88.35,87.94,88.38,88.38,86.34,86.57,87.4,86.9,86.13,87.61,87.83,87.89,87.99,87.13,87.39,87.39,86.34,85.41,82.67,83.39,83.89,83.51,83.78,83.39,84.53,85.01,85.4,86.63,89.98,88.96,88.81,88.87,87.86,86.63,85.34,85.82,84.99,84.26,82.69,81.22,80.94,80.13,79.4,80.57,82.19,82.88,82.54,81.78,80.99,80.2,80.59,81.2,80.84,81.08,81,81.58,81.02,80.51,80.35,80.8,81.75,81.51,82.86,83.32,83.32,83.32],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,98.68,98.52,98.52,98.52,100.99,100.61,100.27,100.27,99.48,99.81,98.62,99.41,98.42,96.97,97.39,98.3,98.64,97.37,96.84,98.23,100,100.34,99.83,98.14,98.69,97.49,97.51,97.81,97.47,97.97,97.45,99.88,100.3,99.16,100.19,99.72,99.14,99.22,99.9,99.89,99.84,99.39,98.48,98.54,99.96,100.84,100.35,99.88,99.7,99.24,99.57,101.05,101.2,101.07,100.91,100.97,100.62,100.62,100.28,98.14,98.37,99.28,97.86,98.98,99.05,98.26,97.46,97.84,96.95,97.21,95.85,96.2,96.89,96.63,95.62,94.98,94.51,94.61,94.93,95,94.99,95.97,97.29,98.34,99.42,99.23,98.94,99.53,100.23,100.23,100.23,100.23,102.55,102.27,102.57,102.89,102.49,102.41,102.67,102.13,100.78,100.97,101.43,101.09,101.76,102.12,101.47,101.45,101.42,101.28,102.36,104,103.96,102.98,103,102.62,103.15,102.61,102.56,102.48,102.22,102.79,103.43,104.27,103.8,103.65,103.77,103.87,104.24,103.76,104.22,103.26,103.37,103.25,103.5,103.05,102.72,103.5,104.09,103.59,103.6,103.7,103.7,103.08,103.19,103.83,103.6,102.96,102.85,103.34,103.49,102.88,102.7,103.01,103.5,103.23,102.84,103.37,103.06,101.74,101.69,101.69,100.7,101.81,101.69,101.55,100.35,99.96,99.91,100.17,99.75,100.26,100.25,99.8,100.54,101.26,101.49,100.55,99.92,99.77,99.97,99.35,100.74,101.93,102.39,102.09,102.62,102.62,104.63,104.68,104.87,104.61,105.13,104.79,104.46,104.96,104.92,105.15,106.25,106.31,106.32,106.64,106.64,107.33,107.63,108,109.04,109.56,109.97,110.11,110.55,110.6,111.83,112.39,111.89,112.05,113.44,113.45,113.45,115.56,116.17,116.17,116.22,118.22,118.1,117.87,116.9,115.36,115.35,113.54,115.2,115.44,114.74,115.54,116.09,116.09,116.23,115.95,115.9,116.47,117.13,117.61,117.04,116.6,114.3,115.96,117.57,118.23,117.86,117.3,116.97,116.24,118.04,117.87,117.99,117.86,118.04,118.23,117.99,118.09,117.43,117.33,117.33,117.33,121.16,122.23,122.23,122.93,122.61,122.21,121.92,122.23,123.45,123.02,122.48,122.71,122.75,124.34,123.4,122,121.8,121.79,120.05,119.05,121.05,119.96,116.91,111.38,111.56,112.83,110.21,110.21,109.5,109.03,110.63,111.95,114.16,113.01,113.24,112.03,112.84,114.18,115.4,113.74,111.97,109.17,108.45,110.39,109.54,110.13,110.66,112.49,113.23,112.24,112.38,111.72,110.72,110.2,110.2,111.29,106.27,107.03,109.87,108.4,109.06,110.58,110.24,109.74,109.88,111.56,111.16,111.73,112.33,111.78,111.64,112.25,112.54,112.61,114.21,114.38,114.23,113.85,114.83,114.5,115.04,115.8,115.8,116.01,115.83,115.83,115.83,115.8,116.01,115.5,115.95,117.3,117.85,117.61,117.09,117.71,118.19,118.56,118.34,116.95,115.64,115.72,115.87,115.24,113.49,114.43,114.28,115.85,116.17,116.62,117.64,116.97,117.54,117.92,118.37,117.2,117.78,116.9,114.83,116.25,116.96,116.06,115.13,115.15,114.79,114.79,114.96,112.42,112.29,111.93,111.06,112.3,113.66,114.41,113.04,114.36,116.47,116.47,116.99,117.49,117.33,116.99,115.44,116.02,116.56,116.42,117.07,116.2,116.25,117.24,116.03,116.1,116.01,116.81,116.71,116.48,114.93,112.66,115.23,114.44,114.38,114.79,114.42,114.52,115.26,115.51,116.49,117.51,117.58,117.76,117.87,117.85,117.04,116.98,116.39,115.91,114.97,115.31,116.82,116.51,117.63,119.03,119.03,120.71,122.01,122.02,123.03,123.03,123.39,123.87,122.65,124.32,124.97,125.1,124.27,123.57,122.59,122.59,120.97,121.15,116.44,116.97,114.79,116.22,117.73,116.78,116.13,116.56,113.45,113.86,109.62,109.19,109.01,110.59,112.98,111.78,114.65,112.87,114.15,113.83,115.9,114.68,114.78,112.42,112.6,112.38,111.74,112.47,111.24,110.85,111.57,111.57,112.42,113.15,114.3,114.75,115.2,116.35,113.58,112.98,110.82,111.74,109.37,109,111.34,112.44,110.17,110.85,108.83,108.18,105.11,103.94,103.94,98.73,99.62,103.48,103.16,103.16,103.16,103.16,100.83,103.28,104.14,105.28,103.93,104.94,104.94,105.95,105.37,105.16,106.52,106.79,106.29,106.14,106.05,107.07,106.43,106.51,105.95,107.07,107.15,107.64,107.44,107.59,106.96,104.8,104.8,107.54,108.98,108.96,107.73,109.69,109.8,110.46,110.63,110.43,110.96,110.55,111.11,110.22,111.34,112.47,111.98,111.31,110.59,108.37,108.88,110.83,109.73,109.72,110.56,111.25,111.16,111.38,111.38,111.47,108.12,110.45,110.19,108.41,109.3,110.86,110.84,111.91,111.97,112.4,112.16,112.37,111.78,111.9,112.72,114.26,114.53,114.82,113.86,114.43,114.52,114.73,114.42,114.98,114.73,114.73,114.73,114.73,114.73,114.73,114.73,113,111.34,110.31,110.02,109.22,108.58,109.21,108.56,109.53,109.79,109.64,109.7,109.02,108.84,109.18,109.58,108.26,107.94,106.18,105.2,105.19,107.08,107.07,107.64,108.93,109.29,108.91,108.4,108.84,108.88,108.1,109.96,110.62,109.57,109.71,109.24,108.68,109.98,109.66,112,112.13,111.53,111.86,112.08,110.99,111.15,110.99,111.55,111.77,111.77,111,110.66,108.48,110.64,110.39,111.44,111.9,112.14,111.63,111.42,111.89,110.93,111.03,108.69,106.8,106.1,105.75,106.14,106.61,106.61,105.43,106.46,105.17,105.24,105.99,106.57,106.27,106.32,106.75,104.43,105.43,105.55,105.46,106.71,106.28,106.31,106.43,108.68,109.27,109.88,110.26,111.32,112.15,113.33,113.33,113.4,113.19,113.62,113.8,113.8,113.9,113.5,113.64,112.77,112.13,112.8,112.25,110,110.35,110.17,111.27,110.59,111.08,112.36,112.36,114.46,115.83,115.72,115.93,116.22,116.22,116.62,117.26,117.51,117.86,118.41,117.74,118.17,117.78,117.78,119.84,120.11,120.25,120.57,120.26,121.23,120.19,119.28,120.11,120.69,120.05,119.31,118.75,119.13,120.06,120.47,120.8,120.65,120.06,121.28,120.5,119.24,120.09,120.37,120.77,120.66,120.57,120.74,123.82,123.45,124.04,123.36,123,122.76,122.78,122.83,122.58,123.31,122.86,121.93,121.93,121.93,121.93,119.6,121.51,119.6,122.36,122.93,122.93,123.83,123.27,123.36,123.91,124.13,123,123.86,122.65,122.81,120.32,119.66,120.5,118.43,119.6,118.4,118.98,120.19,123.05,122.81,122.08,122.08,122.99,122.81,122.09,121.24,119.55,120.61,121.02,120.54,120.54,116.51,115.59,113.13,108.97,110.01,108.66,108.75,109.93,106.95,101.53,102.4,100.07,95.66,89.84,87.63,87.68,86.21,85.32,85.32,87.04,93.25,100.75,96.2,99.94,98.37,97.5,93.11,91.84,91.85,95.75,97.67,99.75,99.71,100.5,98.15,101.22,100.76,99.43,102.55,101.38,99.38,98.64,100.14,99.28,101.97,101.9,101.9,104.08,101.12,101.12,101.12,101.12,101.41,104.01,105.1,104.97,104.46,102.64,103.28,103.77,105.32,106.15,105.93,105.08,106.91,109.64,110.4,112.96,112.76,113.71,115.07,116.56,116.98,117.84,119.46,119.02,119.19,115.83,114.97,110.97,116.39,115.74,115.22,115.86,115.65,116.22,116.15,114.73,116.03,113.37,114.88,114.02,114.14,114.97,117.07,116.56,115.65,116.12,114.89,117.44,116.42,118.27,117.36,116.98,117.09,117.95,117.27,117.27,117.27,117.08,116.78,115.44,115.14,111.9,114.4,116.35,116.05,115.55,115.09,115.09,117.26,117.74,119.83,120.04,119.04,118.81,119.12,117.93,118.14,118.47,120.08,120.05,119.62,117.94,119.27,119.26,119.82,120.95,119.61,119.01,119.96,118.71,119.76,120.64,121.43,120.89,121,120.19,120.4,120.4,120.4,120.33,119,119.6,121.18,121.32,119.5,119.5,118.7,120.16,120.78,120.73,121.88,121.74,121.43,121.65,121.78,121.16,120.66,122.01,121.47,121.84,120.99,121.21,121.09,121.05,120.7,120.26,118.43,120.07,120.07,122.13,124.24,125.38,128.03,128.37,130.66,131.54,130.84,133.53,134.08,132.61,132.12,131.57,131.57,134.86,135.54,136.78,137.33,136.24,138.07,138.14,138.18,137.88,136.83,136.42,138.22,137.91,137.37,137.78,137.55,137.91,138.17,137.94,137.69,136.26,136.71,137.45,137.39,138.41,142.09,141.45,141.45,140.49,139.98,139.45,141.69,145.03,145.03,145.16,146.67,147.92,146.99,145.57,147.58,147.01,148.22,147.57,148.56,147.13,147.59,145.33,142.58,144.79,146.18,147.65,146.08,148.33,151.47,152.08,152.37,152.37,152.15,155.06,157.04,156.13,155.84,154.72,155.43,155.43,152.93,155.49,149.3,152.89,151.58,152.35,149.11,148.77,148.15,149.62,149.66,150.56,153.17,153.42,154.22,154.18,155.74,153.55,150.37,149.45,146.41,148.08,150.38,151.45,151.7,150.39,151.48,153.87,155.09,153.06,153.24,153.13,153.43,152.25,153.35,152.67,152.78,152.99,153,149.99,146.94,150.44,149.58,150.12,149.43,149.75,149.75,148.51,148.51,148.51,148.51,151.18,151.32,152.14,147.45,145.08,141.47,144.75,143.41,146.41,144.55,144.82,145.96,146.2,147.17,147.63,147.15,150.24,148.75,148.51,149.19,149.77,149.17,149.57,149.28,148.75,149.26,149.21,150.31,151.75,150.97,149.57,149.29,144.37,148.87,148.83,148.83,149.81,149.72,148.51,148.4,147.96,148.35,147.4,147.63,146.21,144.93,144.01,147.25,148.02,147.45,145.76,144.33,142.53,141.16,141.99,141.99,141.99,143.46,144.16,142.16,143.2,140.62,143.19,142.47,142.17,142.92,143.39,143.39,143.74,144.68,144.39,144.2,141.86,141.35,142.18,140.61,139.23,141.71,142.94,142.9,142.99,142.47,143.23,144.78,146.64,147.12,150.13,152.87,154.19,155.56,154.67,156.59,156.93,158.08,157.26,156.29,157.2,157.2,153.8,152.77,152.77,155.91,155.86,155.57,152.28,151.8,148.29,146.61,143.4,141.89,142.66,144.57,146.88,145.51,145.04,147.16,149.83,149.6,150.58,150.79,147.97,148.47,147.41,150.02,149.98,148.54,148.92,152.81,152.16,152.16,153.57,152.62,152.08,150.94,150.02,150.9,152.62,153.48,153.64,153.02,152.56,153.32,153.46,153.46,151.03,152.04,148.19,145.78,143.4,143.99,143.05,144.47,143.94,146.67,148.75,148.06,146.57,147.62,146.55,146.69,149.81,147.13,144,146.98,147.21,148.43,148.35,147.8,149.83,148.99,148.4,148.4,148.4,151.03,151.18,146.83,146.78,146.78,145.46,148.26,146.84,144.96,146.04,145.64,141.57,143.15,141.85,142.2,139.84,139.22,134.89,137.71,139.17,139.57,141.91,140.41,141.43,140.45,140.63,142.15,142.75,142.75,139.57,138.47,141.54,140.36,139.79,138.7,136.33,136.33,133.86,136.46,136.72,138.36,136.03,136.98,133.93,130,127.78,127.4,132.41,129.69,130.44,130.64,132.78,137.37,138.27,138.27,140.32,144.52,144.89,145.09,144.03,145.62,144.46,143.4,142.6,142.96,143.22,140.97,138.59,139.09,138.24,135.74,138.36,140.05,139.64,138.13,139.09,140.29,142.01,139.71,137.05,137.62,136,138.38,138.38,138.23,138.23,138.23,138.23,139.18,135.65,134.87,135.11,132.71,136.21,136.83,137.41,138.71,136.09,137.82,139.17,137.86,137.5,137.13,138.04,141.07,140.61,141.52,141.3,143.09,143.88,144.03,145.52,145.59,143.41,139.1,137.26,135.69,136.23,133.82,132.83,135.28,134.78,134.89,136.54,138.5,139.42,138.16,136.03,133.68,134.8,136.19,134.56,136.54,136.67,138.2,135.74,136.48,137.32,138.07,138.07,138.97,142.67,143.3,143.88,142.77,142.54,142.85,143.37,143.29,144.28,142.23,142.99,143.97,145.22,145.6,144.32,143.39,143.39,147.14,148.81,148.8,150.62,149.17,149.11,148.41,146.65,145.93,146.79,147.62,143.69,145.33,144.79,142.57,142.52,142.36,142.39,141.38,144.65,145.42,147.11,147.49,143.38,143.68,142.09,142.09,142.71,140.78,139.96,139.96,136.23,136.96,134.91,136.18,133.69,135.12,139.12,139.78,140.77,139.76,139.76,136.08,136.05,135.23,139.63,138.01,139.97,140.49,139.2,138.6,139.03,140.45,141.39,140.94,139.71,142.19,142.66,142.58,142.58,140.19,141.88,143.66,142.86,141.46,145.68,144.13,144.27,144.46,143.96,143.8,144.03,144.91,144.91,146.29,145.78,145.16,144.46,144.16,145.48,143.17,143.39,143.73,142.7,142.12,143.81,143.5,144.08,145.12,144.58,141.88,140.39,136.94,136.01,136.63,135.22,136.1,136.32,135.76,134.49,134.5,134.5,134.5,132.55,133.09,133.87,133.87,134.91,136.31,136.33,134.62,133.09,134.72,138.09,136.1,136.86,138.68,140.7,141.2,141.03,141.13,141.4,140.85,140.95,141.24,141.79,142.74,142.7,142.29,142.17,142.62,141.37,142.27,141.75,142.75,141.81,141.9,141.6,139.7,139.7,141.5,141.35,141.46,141.83,141.73,143.94,145.54,145.91,146.61,147.53,145.06,143.46,140.31,140.35,139.22,140.88,138.88,138.88,141.57,141.33,141.15,141.62,141.83,143.72,143.2,144.53,145.29,145.8,143.35,141.6,141.83,142.43,143.92,144.74,145.13,146.86,146.97,147.71,147.44,147.71,147.23,147.38,147.51,146.46,146.68,148.73,150.11,150.29,150.29,150.29,150.29,149.21,150.72,150.1,150.12,151.47,152.7,153.82,155.11,157.58,158.79,160.23,159.56,158.14,158.75,159.35,160.98,161.47,159.2,160.54,162.48,166.05,167.55,164.49,163.08,166.3,167.17,170.18,172.68,172.59,173.73,172,172.09,173.05,171.45,168.96,168.54,167.71,171.09,171.29,171.06,173.97,172.27,171.83,168.92,166.94,165.91,165.98,164.64,167.1,166.95,166.95,167.48,169.55,167.46,166.5,168.55,168.45,168.38,169.53,168.85,170.98,172.54,168.58,165.75,165.93,166.25,166.88,165.99,167.38,167.38,165.24,166.17,163.73,163.01,162.1,162.7,164.2,164.99,166.41,163,165.81,166.1,166.65,168.13,168.6,169.77,170.28,171.33,170.04,168.06,167.34,168.94,168.58,170.95,172.84,172.84,171.34,170.21,167.88,167.01,168.43,166.56,166.85,164.28,164.2,163.7,161.01,157.34,160.17,159.75,159.75,163.63,164.61,167.48,166.56,163.18,165.14,165.15,162,161.12,159.78,160.1,161.17,157.73,159.74,158.22,159.05,162.88,164.68,164.68,168.59,166.33,165.79,168.27,167.86,167.95,168.52,172.77,172.28,173.1,172.09,171.91,172.42,172.42,173.31,172.4,172.19,171.74,172.6,172.31,171.28,168.93,172.39,169.36,166.52,169.01,169.28,169.71,168.47,169.94,168.85,171.22,173.57,170.81,170.96,171.4,171.66,173.6,172.87,172.48,172.48,172.48,171.57,172.03,172.03,174.02,177.52,180.65,183.37,185.04,183.59,182.86,182.8,185.36,188.37,188.22,186.72,186.77,184.27,185.69,185.89,187.03,185.61,186.37,187.38,186.38,186.17,190,190.18,190.18,195.67,194.33,196.67,198.37,198.28,197.73,197.21,201.52,201.52,202.22,202.25,202.09,201.87,205.71,206.73,206.67,206.64,204.1,204.56,200.09,199.97,199.45,200.02,199.51,204.83,206.19,206.19,210.37,210.75,208.3,208.22,210.1,207.03,208.07,205.15,205.34,203.34,205,200.97,202.8,205,204.01,203.29,203.71,202.21,198.29,195.66,196.27,191.06,192.97,193.55,198.23,193.94,195.52,195.52,197.95,197.27,197.08,197.08,197.08,200.16,196.9,196.24,197.04,196.78,197.69,197.85,200.6,199.92,201.37,200.74,199.04,201.55,199.19,200.5,200.27,198.73,196.14,198.37,200.62,200.18,198.39,199.48,199.38,201.21,201.71,200.38,199.57,200.06,196.39,198.34,198.8,199.12,198.93,200.01,201.91,204.45,202.77,204.02,204.27,206.55,209.16,210.88,210.87,210.19,214.31,215.61,217.63,212.3,212.3,212.74,211.82,206.82,206.5,204.1,204.08,201.81,195.19,194.14,198.27,198.57,201.54,196.51,185.09,162.14,178.72,180.86,179.53,180.53,180.53,186.75,187.83,189.3,196.18,192.71,196.18,195.61,196.95,197.74,196.43,197.35,197.78,197.73,199.2,199.47,199.4,190.95,188.94,187.57,186.66,186.37,183.59,189.85,188.55,188.55,186.6,187.51,191.51,194.44,194.44,195.55,195.19,200.63,205.29,195.44,199.22,194.87,198.7,199.14,202.73,200.69,202.45,202.98,204.14,204.14,205.71,201.94,200.56,200.92,200.78,197.98,196.4,196.6,195.42,198.98,200.52,202.44,201.43,196.14,196.14,198.31,203.49,202.98,203.59,203.76,202.95,199.58,198.62,199.17,197,197.99,197.67,195.99,197.32,199.88,198.14,196.55,197.66,196.93,198.5,202.3,202.44,203.05,201.48,201.84,202.91,202.93,205.39,203.44,203.37,202.89,201.43,200.05,199.48,201.84,201.2,201.69,203.94,207.62,205.62,205.62,205.62,205.62,202.6,206.6,206.07,204.13,201.99,201.99,198.3,198.15,198.81,198.19,200.51,201.16,204.34,205.96,205.82,203.93,201.1,203.15,203.66,203.96,198.54,199.97,200.14,201.36,199.92,199.99,199.99,200.83,203.39,201.78,201.91,202.41,201.86,199.35,199.86,199.86,197.08,196.59,197.18,191.51,194.75,192.41,192.86,194.34,190.12,190.85,189.64,189.77,189.62,190.98,192.75,195.06,194.58,194.58,194.19,193.84,194.73,196,194.83,191.32,183.58,183.62,184.14,179.04,174.11,160.48,170.15,163.46,178.38,173.11,175.15,176.62,174.83,177.19,179.01,176.68,176.38,179.72,180.6,184.03,184.73,184.73,185.78,187.88,189.83,189.83,189.83,189.57,190.34,193.3,194.03,196.8,196.52,194.6,194.59,193.27,193.43,192.25,190.63,191.53,193.44,194.44,194.43,198.09,195.68,193.13,193.01,194.56,193.56,194.53,196.32,196.95,198.03,196.75,195,197.46,198.63,200.42,198.38,197.94,197.68,199.93,200.71,204.03,206.94,208.68,206.1,204.94,205.06,205.19,204.04,204.56,205.25,204.34,203.95,203.38,204.51,204.43,205.66,205.23,205.23,205.01,212.2,215.58,213.67,211.31,209.64,209.54,211.68,210.29,207.67,209,210.26,211.63,215.55,215.55,220.18,223.05,219.82,223.58,225.31,224.45,221.06,219.62,219.74,220.64,218.51,219.16,220.75,220.18,217.45,218.08,216.16,219.47,221.73,224.95,224,225.95,228.7,230.74,230.74,231.43,230.86,233.5,232.17,234.48,234.48,235.19,235.83,233.77,232.16,231.59,229.62,231.61,235.9,247.12,247.15,246.03,250.39,247.86,247.86,241.46,245.71,248.83,245.25,253.51,254.18,254.14,250.71,254.1,260.35,258.84,264.45,264.54,270.14,270.14,265.43,258.8,262.26,259.13,262.41,262.05,263.19,264.32,259.65,259.38,251.02,250.17,256.8,250.63,250.63,250.8,255.44,258.57,259.02,254.12,254.12,257.01,263.01,260.24,260.71,261.09,260.82,258.48,262.02,258.58,254.53,255.2,252.56,255.17,259.78,259.84,259.48,259.81,261.58,260.42,259.46,259.46,259.46,267.16,270.69,267.82,263.47,267.71,267.71,276,280.08,278.9,278,276.18,273.13,272.01,276.72,277.54,272.58,274.89,275.02,275.11,274.84,271.39,282.04,279.84,277.39,279.63,290.51,297.14,297.14,297.09,293.49,292.79,291.55,294.53,296.2,292.89,292.89,295.44,301.95,302.83,303.33,299.24,290.07,279.59,284.91,286.68,271.77,279.61,283.61,280.66,277.4,277.04,276.78,284.71,275.09,275.09,265.52,269.32,277.04,276.28,275.09,267.43,263.19,276.98,270.41,273.81,275.3,275.39,290.22,288.09,293.4,291.23,298.31,299.63,306.77,301.4,303.19,305.9,307.12,304.82,307.79,312.02,308.83,308.83,305.57,306.74,306.74,306.74,306.74,323.86,323.24,321.71,323.39,326.12,322.93,316.51,313.46,312.09,308.24,317.93,326.46,335.84,335,335.02,333.44,341.87,344.99,343.96,352.56,347.76,343.21,329.99,337.17,330.79,330.99,340.28,357.28,357.72,360.29,366.22,367.24,372.93,359.7,356.54,372.99,357.5,358.05,361.11,363.24,354.26,359.47,359.44,351.81,344.4,349.16,353.36,346.58,349.16,354.36,344.48,330.6,330.6,341.37,340.77,342.35,333.02,334.67,321.44,316.64,318.88,331.73,328.6,329.65,341.72,338.54,338.15,345.18,345.18,348.03,352.07,354.16,356.77,347.7,336.7,341.29,340.26,337.74,339.44,341.53,340.86,342.27,341.78,341.29,331.55,330.97,335.13,342.24,336.41,335.76,336.42,329.93,327.25,327.21,329.47,330.57,335.12,335.12,335.12,335.12,337.67,342.05,339.55,337.5,344.06,355.42,352.08,360.52,364.32,360.98,355.86,355.8,355.8,349.34,349.17,332.06,336.69,334.59,330.26,333.07,324.24,323.13,320.54,326.1,329.63,333.27,326.21,325.14,325.14,320.53,314.81,296.03,302.94,311.62,315.69,313.47,315.14,307.51,303.38,304.22,306.39,290.88,290.88,302.27,293.85,296.36,302.61,309.62,311.09,312.51,317.55,308.97,307.31,309.31,305.93,308.29,296.7,302.47,299.96,299.11,308.04,311.74,316.67,314.48,310.26,312.42,310.51,310.51],"S&P500":[null,100,99.54,99.54,100.38,100.96,100.88,101.23,100.87,100.87,101.16,100.94,101.13,101.13,100.83,101.01,100.64,100.98,100.71,101.37,102.18,102.11,102.02,101.41,101.32,101.35,101.4,102.14,101.93,101.95,102.02,102.61,102.97,103.51,103.93,104.45,104.36,104.53,104.53,105.16,105.05,105.09,105.25,105.36,105.09,106.52,105.9,105.95,105.6,105.3,105.06,105.14,105.48,105.52,105.17,106.05,105.87,105.73,105.52,104.21,104.41,104.3,104.21,104.1,104.86,104.97,105.28,105.04,104.87,104.93,104.61,104.81,104.73,104.8,104.65,104.25,103.54,103.54,104.43,104.13,103.95,104.74,104.42,105.55,106.2,106.14,106.2,106,106.18,106.31,106.17,106.24,106.67,106.67,106.56,106.69,106.45,106.3,106.8,106.73,104.79,105.18,105.89,106.44,106.63,106.9,107.37,107.41,107.41,107.28,107.23,108.04,108.44,108.31,108.01,108.18,108.2,108.11,108.01,108.5,108.39,108.14,108.18,109.08,108.35,108.28,108.24,108.4,108.44,107.56,108.51,107.58,107.74,107.99,107.99,108.15,107.14,107.82,107.92,107.84,108.62,108.83,109.34,109.33,109.4,109.98,109.97,109.93,109.81,110.13,110.16,110.05,109.91,109.83,110.1,110.15,109.91,110.12,110.3,110.03,109.99,108.4,108.54,109.63,109.57,109.73,108.04,107.84,107.96,109.04,108.66,108.43,108.62,108.67,108.76,109.26,109.89,110.11,110.11,109.27,109.62,109.6,109.43,110.62,110.99,111.08,110.95,111.16,111.32,111.44,111.51,111.17,111.25,111,111.01,111.46,111.59,112.01,112.44,112.69,112.83,113.46,113.34,113.14,113.4,113.6,113.41,113.51,113.71,113.79,113.87,113.91,114.49,114.04,114.22,113.69,113.83,114.75,114.39,114.49,114.68,114.7,115.05,115.2,115.18,115.34,114.91,114.81,114.92,114.65,114.02,114.96,114.65,114.8,115.55,115.46,115.46,115.7,115.66,116.8,116.75,117.71,117.47,117.35,116.91,116.89,117.24,117.88,118.26,118.44,118.39,117.91,118.96,119.6,119.22,119.12,119.35,119.3,119.3,119.17,119.27,119.49,118.87,119.85,120.62,121.11,121.96,122.16,122.32,122.18,123.04,123.87,123.87,123.44,124.6,124.4,124.94,125.95,126.23,126.15,126.23,127.73,126.87,125.48,125.54,125.46,122.8,117.77,119.82,119.22,114.75,116.46,118.08,118.39,119.98,121.43,121.47,121.47,120.76,120.1,120.22,122.14,123.58,122.01,120.65,119.05,119.65,120.97,121.29,121.23,121.77,123.89,123.73,122.94,122.24,122.14,122.35,120.61,120.79,120.57,117.54,115.07,118.2,116.15,115.82,117.41,117.41,114.79,116.24,117.58,118.39,115.79,116.18,118.12,117.47,118.44,118.1,119.05,120.32,120.42,119.73,118.71,118.72,117.13,117.35,118.57,118.7,117.73,118.03,117.18,116.92,118.41,118.82,118.79,119.94,121.07,121.27,121.38,120.55,121.04,120.93,120.62,121.51,121.13,121.52,121.27,120.99,120.99,119.59,121.11,120.27,121.58,122.12,122.21,123.26,123.17,123.55,123.69,123.9,123.4,123.71,123.58,123.32,122.82,123.03,122.25,122.48,120.8,121.06,120.02,120.76,120.86,121.23,120.63,120.63,121.67,122.7,123.78,124.21,123.33,124.41,124.54,124.42,124.91,125.18,124.69,124.57,124.8,125.39,126.53,126.15,125.32,124.6,125.21,125.08,125.7,126.28,126.73,127.08,127.05,126.87,125.96,125.46,126.26,125.3,126.29,126.71,127.02,127.28,127.23,127.02,127.81,128.79,128.82,129.56,128.98,129,129,128.79,128.42,127.96,127.67,127.91,128.39,128.44,129.12,129.15,128.43,129.12,129.28,130.3,130.25,129.79,129.62,129.2,129.55,129.55,130.02,129.97,130.07,129,128.29,128.24,128.06,123.85,121.3,123.02,122.3,124.93,124.89,123.1,123.05,122.52,121.85,118.09,120.29,118.2,117.43,119.27,120.56,121.83,121.06,121.74,122.5,125.1,124.79,123.64,121.21,121.03,120.11,121.38,121.65,119.63,117.46,117.81,117.81,117.04,118.86,119.25,121.99,121.72,122.71,124.06,120.04,120.04,119.86,117.06,117.27,117.23,117.86,117.84,115.59,113.19,113.2,111.46,109.7,107.44,104.53,104.53,109.71,110.65,110.51,111.45,111.59,108.83,112.57,113.36,114.46,114.92,115.44,115.43,114.82,116.05,116.31,117.19,118.74,118.74,117.06,117.31,117.48,118.47,117.54,117.37,119.2,120.22,120.33,121.15,121.72,121.44,120.31,120.39,120.48,122.03,122.4,122.07,123.4,123.4,123.59,123.81,123.37,124.16,124.31,124.21,124.15,123.8,124.65,124.17,124.03,123.22,122.21,121.95,123.74,124.11,124.97,124.86,125.48,125.95,125.93,125.56,126.93,124.52,124.41,125.31,124.72,125.17,126.01,127.47,127.47,127.75,128.01,128.61,128.74,127.96,128.41,128.41,129.26,129.18,129.25,128.95,129.15,129.15,129.29,130.43,130.14,130.09,130.7,130.84,130.97,129.99,129.71,130.96,130.37,128.22,128.02,127.63,128.1,125.01,126.02,126.75,127.88,127.13,126.27,127.35,126.99,125.47,125.64,125.64,124.59,123.73,123.99,122.35,122.02,124.63,125.65,126.42,127.75,128.34,128.3,128.04,128.56,128.35,128.47,129.72,130.11,131.34,131.17,130.95,129.7,129.54,130.04,130.79,131.79,132.18,133.19,133.19,132.95,132.31,132.47,133.07,133.37,133.99,134.01,133.56,132.68,133.16,132.34,132.71,133.62,134.25,133.54,134.53,134.31,133.96,132.5,131.31,130.36,126.47,128.12,128.22,130.62,129.76,128.16,130.1,126.29,126.6,128.43,129.98,128.95,130.02,129.95,126.58,127.97,127.56,128.4,130.02,130.11,130.11,129.21,130.61,132.31,132.43,132.42,132.46,133.42,133.8,133.71,133.29,133.63,133.68,133.68,133.02,133.01,131.89,132.7,132.38,131.68,132.34,130.72,128.38,129.4,131.24,130.66,128.62,129.79,130.63,132.06,131.87,133.19,132.92,133.29,132.76,133.68,133.2,133.58,133.83,134.38,135.13,135.02,135.46,135.05,136.35,136.86,136.69,136.79,137.16,137.52,137.25,137.46,137.56,137.67,138.73,138.8,138.72,138.2,137.98,138.28,139.32,139.62,140.21,140.21,139.65,138.44,137.52,138.39,138.6,139.86,139.42,139.27,139.67,140.87,140.88,141.89,141.94,141.88,142.51,143.21,143.34,143.31,143.31,144.04,144.05,143.22,143.64,144.84,143.82,144.33,143.92,144.63,145.59,145.17,146.19,145.97,146.24,147.46,148.03,148.03,147.64,147.68,147.85,146.51,144.21,145.66,145.53,145.99,143.4,144.44,146.61,148.26,148.75,147.95,149.03,149.28,150.25,150,150.28,150.28,149.84,150.55,149.97,148.39,143.42,139.08,138.55,132.43,131.34,137.39,133.53,139.16,134.44,132.15,122.11,128.14,121.88,110.29,120.53,106.09,112.45,106.62,107.12,102.47,99.47,108.81,110.06,116.93,112.99,116.78,114.91,109.84,112.34,110.64,118.42,118.23,122.26,124.03,124.03,122.78,126.53,123.75,124.47,127.8,125.52,121.66,124.45,124.39,126.12,127.97,127.3,130.69,129.48,125.85,126.39,127.53,126.64,128.1,130.26,130.27,127.6,125.37,126.82,127.32,131.33,129.95,132.12,131.09,131.4,131.4,133.01,134.98,134.7,135.35,135.85,136.97,138.84,138.37,142,143.71,142.59,141.83,133.47,135.21,136.34,138.92,138.42,138.51,137.72,138.62,139.21,135.61,137.1,133.78,135.74,137.84,138.53,139.16,139.16,141.37,139.84,140.93,140.14,141.6,140.28,142.16,143.45,142.96,143.37,144.57,144.82,145.65,143.85,142.96,144.02,143.09,144.87,144.32,145.43,146.48,147,147.95,148.9,148.99,149.4,148.21,150.29,149.98,149.95,150.36,150.71,150.04,150.52,151.03,152.55,153.1,154.66,154.92,155.96,155.62,156.79,159.2,153.61,152.36,152.36,148.13,151.11,148.46,148.54,150.43,151.21,150.52,149.25,147.58,145.87,147.41,143.91,144.34,146.65,149.01,148.29,149.52,150.31,148.87,151.54,149.43,152.03,153.24,154.59,157.13,156.14,155.1,154.87,154.89,152.36,153.08,152.74,153.54,154.07,151.2,150.75,145.43,147.16,145.38,147.17,149.79,153.09,156.07,156.03,157.85,157.63,158.84,157.25,159.39,161.25,160.48,158.62,159.25,158.16,159.06,161.63,161.37,161.37,161.76,161.01,162.83,163.12,163.02,164.46,164.14,164.6,163.29,163.08,162.87,162.16,164.26,164.55,165.5,164.92,164.27,163.93,164.05,164.63,164.63,166.07,165.7,165.92,166.99,164.53,165.69,166.64,169.11,170.04,168.93,169,169.38,168.75,167.53,167.53,168.9,171.25,171.3,170.79,171.41,171.15,166.76,168.38,165.13,167.78,170.11,170.29,172.13,172.8,174.08,173.89,173.83,174.12,174.94,174.94,174.84,174.78,174.01,173.69,172.35,172.56,174.52,170.25,169.44,173.47,172.07,169.82,167.54,170.81,169.89,172.3,173.34,175.14,175.32,176.46,176.18,176.69,174.08,173.97,175.19,173.86,172.91,173.81,176.7,176.55,175.99,176.63,178.72,178.72,181.3,181.12,181.39,182.16,183.56,183.53,184.13,183.38,185.41,186.08,185.09,183.84,185.55,183.84,185.85,186.18,186.14,185.98,187.24,185.89,186.4,185.16,185.29,186.8,188.18,186.21,184.6,180.64,182.84,185.57,185.1,183.52,182.98,184.91,184.77,186.6,186.2,186.55,186.77,186.91,186.91,186.82,187.09,186.41,188.06,187.91,187.94,187.6,188.47,188.84,189.18,188.8,187.78,187.7,185.24,187.83,188.79,188.59,189.68,190.32,190.76,190.81,191.06,192.06,193.5,193.5,193.11,193.76,192.1,194.27,194.94,194.25,194.48,193.84,192.38,189.33,192.2,193.78,194.17,196.14,196.61,195.68,195.65,196.47,195.41,195.05,196.65,195.74,196.91,197.24,197.06,197.25,197.51,198.32,198.64,199.16,197.76,195.63,195.88,197.47,199.16,199.45,199.9,198.73,200.48,201.35,201.07,201.14,201.71,201.64,201.64,200.96,200.69,199.77,198.22,198.68,197.53,199.21,198.9,197.09,193.74,193.58,195.43,197.8,198.09,197.54,193.51,193.82,191.51,193.71,191.19,193.21,194,195.61,195.23,193.89,193.43,194.01,197.32,198.79,199.46,200.94,201.67,202.28,202.06,203.02,203.39,202.36,204.35,204.75,205.12,205.87,207.2,208.07,208.85,209.03,208.3,206.59,206.7,208.2,208.19,209,208.45,209.16,208.87,208.2,208.54,209.02,209.02,204.27,206.97,203.04,200.65,203.49,201.77,204.14,208.37,209.01,207.51,209.49,207.58,206.03,209.4,207.56,205.43,203.09,206.7,208.8,210.1,210.1,213.01,212.8,213.09,212.46,211.9,213.25,213.12,208.98,208.78,207.94,207.64,209.54,210.13,207.14,207.31,207.31,203.49,201.52,199.3,195.53,196.07,193.68,193.39,192.35,197.04,200.76,202.13,204.04,199.06,200.09,199.35,201.02,203.94,200.25,196.45,195.69,198.78,198.95,194.74,193.35,193.35,191.39,187.86,190.67,194.94,194.46,191.45,195.02,194,192.46,186.78,185.43,190.19,189.37,186.92,185.53,189.5,193.75,196.14,198.43,198.34,200.58,198.12,200.96,201.98,203.42,205.92,204.62,201.42,202.1,203.74,201.18,199.23,200.08,199.54,196.18,195.51,197.69,195.29,195.29,195.25,198.39,198.26,195.34,189.92,191,185.63,186.01,190.62,183.7,184.74,185.64,191.18,184.37,183.32,177.45,177.88,174.95,174.73,178.9,178.19,181.79,174.44,173.43,173.45,176.67,175.23,176.89,180.41,184.87,184.87,183.71,182.34,185.7,182.66,183.23,184.98,182.98,178.63,173.43,166.71,166.08,168.5,163.02,163.38,163.38,167.38,167.16,168.75,173.91,173.4,169.9,169.78,168.29,170.07,170.07,170.34,170.95,173.51,173.36,171.36,169.78,169.02,168.52,171.75,170.32,175.02,176.05,177.79,176.13,176.36,174.33,178.89,181.06,183.63,183.11,181.89,184.73,184.59,184.29,184.06,183.28,187.18,187.05,190.29,191.05,191.41,190.02,190.45,187.99,183.97,183.56,184.09,186.69,180.4,179.2,177.22,175.84,176.36,174.47,174.47,173.75,176.94,178.11,180.83,182.74,174.84,175.44,173.45,172.2,173.39,171.43,168.5,167.08,164.2,162.5,162.16,165.35,161.85,159.41,163.54,168.54,168.2,166.48,161.82,160.6,159.56,159.03,163.16,159.3,163.52,165.39,164.28,162.98,166.84,168.83,171.57,170.3,169.27,173.44,172.14,171.44,167.15,165.38,167.64,169.25,170.19,166.66,175.9,177.52,175.94,177.47,176,175.46,176.3,175.61,178,179.05,179.05,179,176.23,175.95,181.4,181.24,181.02,177.78,175.22,174.9,176.21,174.92,177.42,178.71,177.63,173.2,171.27,169.73,169.91,172.43,169.94,170.94,170.94,170.24,168.2,171.14,170.7,170.7,170.02,171.3,169.3,173.17,173.04,174.25,176.49,177.09,177.8,177.8,177.43,174.67,173.34,176.62,178.72,178.59,178.56,180.52,180.97,178.63,181.24,183.14,185.83,183.9,182.77,185.13,183.08,181.46,181.86,183.94,183.89,184.4,181.86,181.35,181.35,177.72,177.44,178.38,176.5,177.05,176.51,175.68,177.01,179.87,179.99,177.23,177.48,174.2,171.68,171.42,174.25,173.03,176.07,174.13,175.68,177.96,175.03,175.56,176.55,176.84,176.56,179.07,180.1,182.7,183.37,182.31,181.85,182.51,182.51,182.69,182.68,181.92,184.34,183.96,184.56,184.72,184.71,183.61,183.77,183.93,181.02,180.33,183.85,185.37,185.3,183.15,181.87,180.56,183.89,183.98,183.13,183.96,183.64,183.35,183.9,182.72,184.9,186.64,186.37,186.4,184.31,182.96,184.56,186.97,186.97,186.97,185.83,187.66,190.39,190.01,190.46,189.73,190.9,191.12,192.9,194.24,194.4,196.77,196.05,196.05,195.12,194.09,194.81,193.32,192.46,194.66,194.59,195.46,197.86,198.09,198.09,197.7,196.14,195.57,196.04,197.37,198.83,200.51,200.31,201.08,202.51,202.99,201.62,201.68,202.5,203.07,203.03,201.73,203.72,204.02,203.48,200.66,200.15,199.09,200.89,200.04,198.63,198.68,198.47,199.61,197.3,195.81,194.3,194.27,195.61,195.07,197.22,194.57,195.87,197.1,199.96,200.73,200.41,200.77,200.77,199.92,198.53,197.89,198.18,199.51,198.37,198.62,200.29,197.86,198,197.57,195.72,192.51,192.07,192.84,190,190.04,191.16,190.64,190.66,188.04,189.56,189.32,191.55,192.76,193.76,194.6,193.38,192.41,194.45,194.43,191.82,190.2,187.8,187.49,188.85,186.14,183.94,183.05,185.25,186.45,188.41,191.96,193.77,194.11,194.66,194.85,193.28,196.3,196.13,199.87,200.19,200.43,200.69,202.17,201.76,202.58,202.58,202.7,202.31,202.51,202.31,203.08,204.27,203.17,203.05,202.26,203.87,204.71,205.51,206.45,209.27,209.83,209.81,210.76,212,208.88,211.04,211.39,211.39,212.28,212.58,212.66,212.06,210.86,209.17,208.45,208.83,211.78,211.47,212.67,212.53,212.68,212.68,211.89,210.7,212.56,215.17,215.65,216.28,216.45,217.59,217.45,219.09,218.96,215.43,218.12,220.46,219.75,220.26,222.08,222.2,223.48,223.27,220.21,222.32,223.62,222.54,222.54,221.21,221.49,226.16,226.24,225.39,225.77,225.4,226.58,228.39,228.12,225.79,226.95,229.29,227.79,227.54,230.09,229.64,228.99,227.5,228.94,230.23,232.28,233.03,232.71,232,231.35,233.34,233.6,233.6,233.13,231.45,231.7,228.84,231.38,231.29,231.63,229.44,231.15,227.78,225.04,224.58,223.28,222.79,220.84,222.77,225.43,225.48,224.45,226.74,227.46,223.88,223.11,225.15,227.98,230.33,230.64,230.64,231.81,232.2,232.14,233.26,236,235.5,235.78,235.99,236.58,235.94,234.2,235.84,235.84,235.9,234.16,232.76,234.63,234.9,235.25,238.04,237.99,237.72,238.34,238.98,241.01,241.58,241.48,243.33,243.95,243.95,243.33,242.95,242.21,243.16,243.54,243.76,242.77,243.42,244.93,246.17,246.17,247.51,247.76,247.95,250.48,248.28,249.65,250.36,251.96,248.45,246.51,244.75,247.39,247,241.29,240.04,242.71,242.9,241.7,245.52,242.15,237.7,230.58,232.97,231.16,236.49,237.6,237.61,241.61,242.53,246.45,246.94,249.34,248.84,249.9,247.67,250.51,249.72,250.12,248.62,248.61,251.12,251.12,245.81,245.42,244.68,240.45,243.24,244.33,246.93,248.78,250.13,250.44,250.51,249.78,254.02,253.53,254.24,254.88,254.41,255.43,255.11,256.19,253.81,253.84,253.41,255.69,253.24,255.69,257.51,256.98,258.53,260.52,258.54,259.75,259.71,260.74,260.26,260.14,257.75,258.3,258.22,258.91,259.33,258.47,253.66,254.7,253.98,257.1,263.6,265.56,266.56,266.81,266.04,266.1,264.49,261,262.02,263.06,263.07,264.47,265.39,266.19,267.72,266.7,266.7,268.19,268.85,268.97,270.6,270.09,270.77,269.1,268.31,270.5,269.03,269.03,270.05,269,261.07,260.84,263.68,265.6,268.53,268.53,268.43,265.46,262.62,261.49,260.91,264.2,265.66,262.71,263.12,263.12,259.06,259.47,259.77,264.53,263.97,266.61,266.61,268.94,270.59,272.03,271.26,267.3,269.76,268.5,269.92,268.56,266.51,268.44,269.49,270.47,267.91,269.71,269.8,269.06,271.87,271.85,271.85,272.52,273.16,271.98,267.34,266.01,264.76,264.8,260.6,264.73,260.07,256.89,259.76,255.13,256.54,249.62,247.73,248.94,245.48,250.7,252.31,249.62,252.32,251.77,251.97,256.42,256.82,253.96,253.12,248.12,249.5,250.44,252.13,239.92,225.59,225.06,221.53,242.61,234.21,238.45,240.34,239.93,234.55,234.86,234.86,229.33,235.09,239.01,243.85,245.65,245.8,247.23,247.6,249.15,252.82,251.21,249.28,250.36,251.81,251.63,259.83,261.71,261.98,263.06,264.9,265.14,264.11,259.85,259.73,257.99,257.99,263.27,261.8,262.85,262.83,263.91,265.44,265.46,264.06,266.77,267.02,268.48,267.74,268.77,265.73,268.23,265.99,265.9,265.9,265.32,267.87,270.85,270.85,273.02,274.45,275.87,275.56,276.87,279.17,279.17,276.98,276.78,278.46,279.22,278.3,278.69,277.59,278.48,279.97,279.95,280.34,280.52,282.71,282.91,284.03,284.08,283.24,282.89,281.84,277.34,281.42,280.06,282.1,281.87,284.07,283.36,286.57,287.5,287.59,286.75,286.72,285.04,284.35,283.21,287.51,286.29,287.47,288.16,289.07,287.22,287.22,285.23,286.68,289.08,288.16,288.77,289.54,290.41,292.87,292.73,294.11,293.73,293.45,294.85,296.29,297.6,295.96,295.12,293.64,295.37,296.15,297.36,298.37,298.56,298.58,299.67,298.52,300.26,299.44,291.32,295.86,295.4,296.59,294.72,296.28,299.44,299.45,297.85,299.58,301.95,305.66,306.36,306.35,303.31,304.11,304.63,301.06,302.16,298.78,299.16,303.76,304.39,304.59,299.54,299.39,296.65,294.2,295.3,290.71,293.56,298.1,300.8,302.88,302.88,304.5,302.88,303.63,304.53,304.86,305.45,304.39,304.12,306.18,306.81,303.54,303.06,302.33,298.83,301.2,303.86,305.81,307.2,308.19,308.19,308.1,307.02,306.6,304.34,304.92,306.86,308.76,307.7,307.72,309.71,310.2,309.6,307.95,308.74,308.55,308.55,302.18,305.68,307.36,307.46,309,310.26,310.24,309.84,308.5,310.17,307.56,306,302.25,308.2,309.65,308.63,308.61,303.78,303.93,303.93,304.24,305.94,305.07,307.19,304,306.33,308.82,307.16,305.83,305.95,303.06,305.41,303.69,299.65,302.14,301.5,301.25,296.66,294.86,297.85,298.59,294.53,293.72,289.27,292.59,291.49,293.07,287.97,283.15,282.04,290.25,292.33,292.66,292.66,293.96,294.18,301.56,303.42,303.07,306.16,309.76,312.23,313.05,316.82,316.07,314.06,317.34,316.03,318.55,318.95,317.38,317.26,320.51,321.44,320.14,322.74,327.45,326.2,328.95,329.57,329.04,330.96,333.5,329.37,329.13,326.93,330.46,331.03,332.26,332.26,334.29,334.35,336.27,337,337.89,338.32,335.83,337.19,328.27,329.25,328.4,323.08,328.74,330.4,335.86,333.95,329.89,333.47,333.47,332.23,327.46,327.14,327.11,326.95,330.79,333.41,332.7,332.7,332.7,335.11,333.61,332.67,335.38,336.79,334.12,335.38,336.66,334.94,331.56,330.92,333.85,333.4,329.37,329.53,329.58,330.28,325.27,330.67,332.99,337.91,343.96,343.38,342.78,344.9,344.7,343.59,344.49,346.74,346.15,344.34,341.97,342.69,339.72,341.2,340.24,341.32,341.25,343.71,342.86,341.72,339.29,340.85,344.46,343.16,343.16,341.16,339.51,337.52,340.42,338.78,337.25,335.75,339.57,340.13,345.21,345.21,342.6,342.52,344.26,341.61,341.04,340.18,340.84,343.34,345.62,347.62,346.86,345.24,347.29,347.1,347.02,343.18,344.29,340.53,341.92,342.89,344.88,340.71,338.94,341.3,343.34,344.29,343.24,337,335.28,336.51,341.83,326.94,327.97,335.66,334.37,338.75,337.55,336.18,329.73,326.35,325.6,319.03,307.23,321.76,320.15,319.34,319.34,324.44,326.54,329.18,329.05,329.26,324.42,321.11,322.64,322.69,313.28,314.16,310.53,306.48,310.06,319.95,324.61,326.74,325.35,328.04,330.37,330.37,329.84],"SK하이닉스":[100,98.57,98.57,100.99,104.19,102.54,103.53,105.84,109.26,109.7,113.78,111.58,110.92,108.71,108.71,107.72,109.37,108.38,112.02,113.78,114,117.53,117.53,117.53,118.41,119.07,116.43,118.41,118.41,117.53,120.4,116.21,110.25,111.8,106.84,105.62,109.37,111.14,110.03,112.24,111.58,110.69,104.74,101.43,102.98,102.98,105.18,103.86,108.82,107.61,105.84,105.84,108.49,112.46,110.92,107.61,108.38,103.09,104.96,104.85,107.28,106.84,109.15,111.8,112.02,113.12,112.24,111.36,114.22,112.46,110.92,108.93,109.81,108.05,107.72,108.05,109.7,109.81,108.49,110.69,109.92,113.34,114.66,115.55,115.55,118.41,118.19,119.07,119.07,122.16,122.16,123.26,123.26,125.47,125.47,122.6,124.37,121.94,122.6,121.94,120.62,122.82,119.51,123.48,121.5,123.04,123.04,125.91,127.67,126.57,125.69,124.37,125.91,123.7,123.7,124.59,125.03,128.56,126.79,129.66,130.76,133.63,133.41,138.48,141.12,142.89,143.33,143.33,148.84,152.59,148.18,151.05,148.62,146.2,145.09,149.94,150.17,146.86,148.4,152.15,151.93,155.68,156.78,157,156.12,156.56,157.22,157,160.97,155.24,147.3,150.83,142.45,145.53,144.43,149.94,144.43,141.12,141.35,146.2,141.57,142.01,135.39,143.55,143.55,145.76,146.42,147.74,148.18,150.39,149.94,150.17,150.83,149.72,149.06,151.05,151.27,151.49,150.17,154.13,158.1,157.44,160.09,162.73,164.72,166.92,169.35,170.23,175.74,174.64,177.95,183.24,183.24,190.3,190.3,181.7,183.46,182.8,182.8,182.8,182.8,182.8,182.8,182.8,195.59,196.47,195.15,189.86,185.67,184.12,178.39,174.2,179.05,186.77,180.37,180.15,173.54,172.88,175.96,181.26,188.09,183.9,186.11,184.12,181.7,183.46,181.7,180.82,181.48,183.9,180.82,181.92,183.02,181.04,187.43,191.4,186.77,187.65,183.24,182.14,181.7,169.35,170.67,174.42,171.78,170.89,167.59,173.54,173.54,171.55,169.35,167.59,166.92,170.23,176.85,176.85,169.79,169.13,169.13,163.18,165.6,168.69,168.69,168.91,171.33,170.01,174.86,172.44,169.57,160.75,160.09,164.06,160.31,164.06,163.4,165.82,161.63,156.78,157.22,159.65,167.14,166.48,166.04,161.19,162.07,164.06,159.21,154.8,154.8,156.78,162.95,161.85,164.28,171.33,171.11,171.11,171.11,168.69,166.48,169.57,167.36,170.45,170.89,173.54,169.35,169.35,170.67,172.66,181.7,182.36,184.12,183.68,187.21,198.46,200,197.57,198.02,198.24,197.57,194.93,195.37,183.24,185.23,179.49,177.07,177.07,179.27,179.27,180.37,177.29,182.8,177.07,177.73,177.29,179.05,185.23,185.67,185.23,182.58,186.55,193.83,186.11,186.11,181.04,181.7,190.74,192.06,186.33,186.33,183.24,182.8,183.02,183.02,184.12,183.9,189.2,189.86,188.31,186.55,191.84,191.18,193.83,196.47,196.47,210.14,208.6,209.92,208.38,209.04,209.48,205.95,201.54,198.02,200.66,200.66,200.44,194.93,196.69,194.93,194.93,190.3,191.84,185.23,185.45,193.61,195.15,197.35,186.99,185.89,187.87,184.12,188.97,184.56,189.86,187.43,190.08,188.09,193.16,192.5,191.4,188.75,195.81,196.91,195.37,196.91,199.12,193.83,180.15,184.34,177.51,183.24,189.86,189.42,190.3,188.75,183.46,183.68,175.08,177.95,175.96,172,165.6,166.26,167.36,167.36,164.72,164.28,164.72,172.88,175.96,178.83,180.37,184.12,181.7,182.58,182.36,183.02,177.73,179.05,176.41,173.76,167.36,168.69,168.91,165.6,164.28,171.33,170.23,172,173.76,174.42,169.13,169.13,169.13,169.13,165.38,161.19,162.51,158.1,158.1,154.36,155.02,157,157,155.02,152.15,159.65,155.02,153.69,155.24,151.49,156.12,154.36,152.37,147.08,142.67,147.74,147.3,150.39,150.39,150.61,160.09,155.46,154.58,156.12,160.75,160.75,164.28,158.54,155.24,158.32,154.58,153.91,148.84,150.17,152.81,152.81,156.34,156.12,158.54,157.66,153.47,155.46,152.15,150.39,145.53,147.3,144.43,143.11,145.98,144.43,136.27,137.16,134.73,132.97,129.22,132.3,133.19,133.19,132.52,135.83,133.41,133.41,133.63,127.23,128.56,129.44,130.54,140.24,143.99,143.55,136.93,141.12,142.89,143.11,142.45,147.74,146.86,147.3,155.46,164.5,158.32,161.85,167.36,162.95,167.36,167.36,167.36,167.36,169.13,162.07,163.4,167.36,168.03,170.67,162.73,164.72,162.51,166.92,169.13,169.13,166.26,165.82,162.51,154.36,154.36,154.58,153.69,150.17,150.17,147.08,146.86,149.28,147.3,148.4,150.17,149.5,149.94,155.46,167.36,167.81,160.75,160.31,161.85,159.43,163.62,168.91,168.47,176.19,172.88,174.2,171.78,171.55,173.32,172.88,172.22,175.74,177.29,176.85,174.64,180.37,177.51,178.61,173.1,176.85,173.32,176.41,174.2,174.2,177.95,177.29,177.29,176.19,177.07,167.59,164.06,162.07,164.5,164.28,158.54,157.88,156.34,155.02,151.93,149.94,149.06,147.52,145.31,145.76,145.31,143.99,146.86,143.55,143.55,143.55,144.21,147.3,148.18,144.87,140.02,139.14,140.46,139.8,148.18,148.4,145.31,147.52,147.08,151.93,154.8,153.25,154.36,157.44,152.37,154.8,150.83,148.62,153.91,160.75,166.48,164.72,168.03,167.81,164.5,164.72,169.35,172.88,173.76,171.11,174.64,175.96,169.79,173.98,169.57,171.33,167.81,166.26,158.77,161.63,159.43,161.63,164.28,164.28,169.57,169.57,168.47,165.6,168.47,167.14,162.73,164.06,158.32,160.97,161.63,161.63,170.67,171.11,169.79,176.41,183.02,180.6,185.89,183.24,182.14,182.14,182.14,175.3,175.08,176.85,182.36,181.26,182.58,183.9,180.6,183.68,179.49,181.26,180.82,175.3,175.3,177.07,177.07,178.39,178.39,174.2,176.41,177.51,179.05,181.7,178.61,170.67,170.89,174.42,171.33,176.41,182.8,182.8,183.02,179.71,180.82,183.24,186.77,187.65,184.12,184.34,181.48,179.27,183.46,183.9,183.9,187.87,188.53,188.09,182.36,178.39,180.15,180.15,181.48,182.36,182.58,178.39,177.51,173.54,171.33,173.76,177.73,177.95,177.95,177.73,183.9,193.83,195.37,204.63,205.07,206.39,209.48,208.6,206.84,206.84,209.04,211.69,207.5,207.5,208.82,208.38,207.94,207.28,214.77,218.3,218.08,221.61,221.61,216.54,218.74,218.3,220.29,218.96,222.71,217.64,217.64,217.64,212.35,215.88,207.28,206.17,208.82,214.11,215.44,221.61,218.96,217.86,220.07,220.51,224.92,230.43,231.53,224.92,228.22,229.33,227.12,219.4,216.1,208.6,204.63,193.83,203.09,204.63,207.94,209.26,204.19,204.19,196.47,188.53,182.58,181.92,177.73,177.29,161.19,152.15,164.94,153.03,173.54,186.33,177.95,183.68,184.56,183.68,172.88,176.41,175.52,183.24,189.2,186.33,187.43,185.45,179.49,181.48,181.48,179.27,185.45,180.82,179.27,185.01,182.14,179.49,182.14,183.9,184.56,184.56,184.56,178.61,178.61,181.7,181.7,187.43,186.33,188.97,184.34,177.73,180.6,178.83,182.36,185.45,183.9,179.27,179.49,180.6,179.49,185.01,179.71,184.34,183.68,195.59,193.38,199.34,200.66,198.02,200.22,195.15,187.87,180.82,188.31,191.4,190.08,188.31,187.21,185.45,189.64,185.89,186.55,184.34,187.65,188.09,186.11,188.31,189.64,186.99,184.56,183.02,182.58,183.02,182.8,183.02,182.36,182.8,181.26,185.45,183.46,181.7,184.56,182.58,183.24,183.46,188.09,182.58,180.37,179.93,177.95,178.83,177.73,179.49,179.27,178.61,177.95,176.85,176.85,172.22,165.38,158.32,164.28,166.48,169.79,173.76,174.42,171.55,165.6,165.82,166.48,173.54,173.54,172.88,175.08,170.45,168.91,172.88,176.41,180.6,179.71,181.26,184.56,186.33,179.27,184.34,185.89,182.8,181.92,185.23,185.23,185.23,185.23,183.46,183.02,183.9,182.8,182.8,188.53,194.49,190.74,192.06,188.09,191.18,187.87,184.79,183.68,185.01,183.46,182.14,182.8,180.15,176.19,175.52,179.49,183.46,189.86,190.3,189.64,190.74,191.84,194.27,197.79,216.1,216.32,216.1,216.54,213.45,220.51,217.42,214.33,219.18,217.86,214.99,221.61,240.35,245.87,253.58,260.2,253.58,265.71,256.89,254.69,257.99,259.1,259.1,263.51,261.3,255.79,248.07,255.79,260.2,260.2,254.69,255.79,261.3,261.3,277.84,287.76,288.86,296.58,304.3,293.27,284.45,293.27,287.76,281.15,286.66,287.76,287.76,289.97,283.35,297.68,284.45,283.35,271.22,270.12,275.63,286.66,286.66,275.63,281.15,275.63,276.74,277.84,277.84,277.84,291.07,292.17,286.66,277.84,293.27,300.99,305.4,299.89,327.45,312.02,312.02,318.63,324.15,313.12,308.71,298.79,300.99,293.27,302.09,308.71,300.99,309.81,308.71,313.12,304.3,304.3,297.68,294.38,293.27,297.68,291.07,296.58,292.17,309.81,310.92,315.33,315.33,316.43,317.53,308.71,303.2,307.61,302.09,303.2,303.2,304.3,305.4,292.17,293.27,292.17,289.97,297.68,286.66,286.66,282.25,289.97,291.07,291.07,284.45,285.56,286.66,271.22,263.51,259.1,261.3,259.1,266.81,266.81,270.12,270.12,263.51,271.22,271.22,276.74,275.63,280.04,283.35,277.84,284.45,283.35,283.35,281.15,270.12,271.22,282.25,280.04,283.35,285.56,278.94,274.53,269.02,269.02,273.43,277.84,283.35,277.84,275.63,281.15,274.53,270.12,271.22,275.63,272.33,267.92,263.51,264.61,271.22,272.33,272.33,267.92,262.4,261.3,257.99,263.51,261.3,257.99,255.79,251.38,251.38,248.07,255.79,264.61,266.81,264.61,260.2,255.79,248.07,232.64,221.61,223.81,223.81,223.81,229.33,226.02,226.02,227.12,231.53,228.22,229.33,228.22,228.22,234.84,238.15,234.84,235.94,233.74,230.43,233.74,227.12,231.53,234.84,237.05,237.05,229.33,235.94,235.94,235.94,235.94,232.64,229.33,230.43,228.22,220.51,227.12,220.51,220.51,215.88,212.79,211.03,207.28,207.28,201.76,202.87,206.84,216.98,214.11,215.44,215.88,212.35,217.2,220.51,224.92,223.81,234.84,227.12,234.84,237.05,232.64,233.74,235.94,237.05,240.35,239.25,237.05,234.84,244.76,246.97,243.66,242.56,245.87,263.51,262.4,263.51,259.1,254.69,255.79,251.38,256.89,264.61,260.2,261.3,267.92,264.61,272.33,265.71,267.92,266.81,272.33,273.43,269.02,265.71,274.53,280.04,281.15,282.25,277.84,281.15,280.04,288.86,288.86,288.86,283.35,276.74,275.63,280.04,274.53,282.25,283.35,285.56,283.35,280.04,278.94,280.04,275.63,262.4,262.4,260.2,260.2,250.28,265.71,265.71,265.71,265.71,273.43,274.53,271.22,271.22,271.22,285.56,291.07,292.17,280.04,287.76,293.27,289.97,289.97,289.97,289.97,270.12,271.22,271.22,271.22,275.63,284.45,284.45,263.51,260.2,260.2,260.2,260.2,255.79,255.79,255.79,255.79,273.43,273.43,272.33,272.33,265.71,260.2,260.2,264.61,266.81,260.2,255.79,257.99,256.89,249.17,250.28,246.97,245.87,244.76,249.17,242.56,238.15,240.35,248.07,248.07,249.17,243.66,238.15,244.76,239.25,241.46,248.07,243.66,242.56,241.46,241.46,237.05,237.05,242.56,243.66,240.35,248.07,243.66,248.07,250.28,244.76,248.07,249.17,239.25,238.15,227.12,233.74,235.94,238.15,238.15,235.94,235.94,235.94,229.33,233.74,232.64,228.22,218.3,218.52,215.88,214.77,212.57,208.38,209.92,203.31,198.9,201.98,209.48,210.14,207.28,200.66,192.94,196.47,203.97,203.09,207.06,209.04,206.62,205.73,207.28,207.28,217.64,222.71,220.51,224.92,226.02,220.51,220.51,221.61,220.51,219.18,215.88,214.11,212.79,214.99,214.99,217.2,212.35,209.7,202.43,205.73,205.73,205.73,213.23,214.11,211.03,212.57,209.92,206.39,205.51,207.5,209.7,203.97,205.51,209.92,203.75,202.21,200.88,202.43,199.34,199.34,199.34,199.34,209.04,205.07,202.87,201.1,198.46,194.05,194.05,189.64,184.12,181.92,180.82,179.05,178.17,183.24,183.24,190.08,198.02,198.24,201.1,201.1,198.9,207.28,209.26,210.58,209.92,211.25,204.85,198.9,199.56,202.43,206.17,207.06,198.46,183.9,182.36,185.01,186.33,182.36,186.33,190.74,193.38,196.69,196.47,206.17,200.44,201.98,201.76,193.38,194.93,190.3,187.87,187.87,191.62,187.65,183.24,184.56,187.43,186.77,180.6,178.61,178.61,173.98,173.76,179.71,178.83,181.48,180.37,176.85,172.88,174.2,172.66,172,174.64,171.55,169.79,169.79,167.59,165.38,165.38,166.92,166.7,178.61,179.49,183.24,189.64,190.74,192.5,191.4,188.97,189.2,189.64,187.65,188.53,193.16,193.16,193.16,201.54,201.54,201.76,200,195.15,201.54,201.54,203.31,196.47,200.22,209.26,209.26,206.17,199.78,205.95,202.21,204.85,202.87,203.97,201.1,196.47,204.41,200.66,198.46,197.13,197.13,194.27,192.5,197.79,196.03,191.4,188.75,183.68,185.89,178.83,174.42,174.2,185.23,184.56,184.34,191.62,195.15,192.5,188.53,194.93,191.62,195.81,195.37,192.28,186.33,186.55,184.79,196.47,200,202.43,199.12,195.59,196.91,195.15,193.16,194.49,193.38,196.47,192.28,188.53,192.72,195.81,197.35,197.35,198.9,198.02,195.59,195.59,195.59,192.5,191.62,190.3,192.28,190.52,199.34,202.65,206.39,214.55,216.54,215.88,215.44,228.22,240.79,240.79,243.22,239.47,243.22,243.22,239.69,239.69,238.15,241.9,254.47,253.14,263.51,261.96,262.4,262.18,253.14,256.01,253.8,251.38,250.5,250.28,249.17,252.04,256.23,254.02,259.32,259.98,257.33,250.94,246.53,243.22,250.06,254.47,251.6,260.2,258.43,259.76,259.1,257.77,253.8,251.38,250.06,249.17,273.43,282.25,272.11,275.85,263.51,264.61,264.83,268.8,261.52,261.3,261.3,254.24,253.36,253.36,255.35,253.14,258.43,256.67,256.89,255.79,266.59,256.89,255.57,261.52,263.29,268.58,264.61,262.84,263.29,260.64,261.3,250.72,255.57,257.33,261.3,269.46,269.9,262.4,262.84,260.2,256.89,258.65,257.99,253.58,252.92,252.92,252.92,252.92,252.92,254.47,265.05,265.49,265.49,263.51,262.84,273.87,274.97,273.65,286.66,286.66,277.18,278.28,273.43,279.6,281.15,264.61,262.62,262.62,256.45,265.27,276.3,277.4,293.27,287.54,281.37,282.25,287.76,290.63,286.66,295.7,291.73,286.44,289.75,291.07,289.53,286.88,282.25,288.2,289.75,287.54,295.26,292.39,289.08,277.62,276.96,276.96,281.15,284.23,288.86,289.31,301.43,308.71,308.71,304.74,309.81,309.81,310.03,310.03,310.69,309.59,312.02,312.02,314,301.65,300.77,303.2,299.89,302.98,294.38,299.89,295.7,295.7,291.29,288.86,300.33,311.58,314.44,310.47,312.02,302.98,299.89,297.68,301.87,297.02,292.61,297.46,291.73,304.3,304.3,314.88,314.88,314.88,330.76,327.89,328.34,323.7,333.63,329.88,328.56,345.09,355.9,356.78,339.14,348.4,344.43,344.43,367.14,365.6,359.21,363.62,379.05,367.36,365.38,360.75,357,355.46,362.29,353.25,345.09,374.86,374.42,373.54,389.42,399.56,392.94,403.53,409.04,410.8,395.15,414.55,403.09,399.56,403.31,403.31,415.44,413.23,414.99,394.93,394.05,401.98,382.14,378.39,377.07,396.47,376.19,392.06,387.87,384.12,384.12,382.8,381.92,381.92,396.03,392.5,386.77,396.69,405.29,408.6,408.6,425.58,418.74,419.18,423.37,435.94,441.01,437.93,444.32,446.53,446.53,431.53,417.2,428.22,426.24,427.12,427.12,457.55,458.65,468.58,474.09,489.53,487.32,491.73,517.09,514.88,523.7,515.99,491.73,496.14,522.6,521.5,521.5,519.29,511.58,520.4,507.17,520.4,514.88,525.91,527.01,531.42,513.78,507.17,513.78,486.22,468.58,461.96,452.04,452.04,459.76,418.96,422.93,431.31,416.54,429.11,426.24,381.92,344.21,360.97,373.32,360.31,378.17,390.3,401.1,411.69,411.69,440.35,427.56,440.35,424.7,421.39,409.04,396.03,385.89,395.37,374.2,383.02,383.68,371.11,341.35,351.49,344.87,346.2,342.89,346.64,372.22,358.99,358.99,358.99,358.99,336.93,346.42,357.22,360.53,364.5,398.9,405.29,385.01,385.01,372.88,372.88,383.9,407.72,392.5,392.5,411.69,410.14,410.14,425.36,416.1,432.19,413.01,420.95,414.11,432.19,437.05,443.22,432.19,419.63,429.99,410.8,401.76,427.78,426.02,431.75,431.75,442.12,424.7,409.7,403.31,381.48,392.94,378.61,376.19,376.19,372.22,389.64,390.3,390.52,371.11,355.24,352.59,350.17,363.62,370.45,381.48,368.47,372.44,375.74,378.83,388.31,386.99,395.37,405.73,404.63,385.89,371.55,373.98,371.55,371.55,375.08,384.79,383.46,383.46,377.51,401.1,440.57,429.99,429.33,452.04,448.73,428.45,429.99,437.05,463.07,472.99,467.48,480.71,497.24,484.01,487.32,487.32,487.32,487.32,487.32,439.25,420.95,421.39,438.37,448.73,447.63,436.82,440.35,438.59,459.76,463.07,467.48,463.07,481.81,467.48,461.96,452.04,442.12,447.63,439.25,419.4,419.4,410.36,425.8,424.26,424.26,414.33,414.11,438.59,440.35,450.94,454.24,447.63,453.14,463.07,475.19,466.37,458.65,471.89,456.45,439.47,420.51,434.4,436.38,429.11,401.76,363.4,373.76,363.84,403.97,398.68,397.35,398.24,383.68,385.89,385.89,389.42,383.24,399.12,393.16,406.62,401.32,398.68,391.4,391.4,410.14,410.14,410.14,420.73,419.63,419.18,429.99,437.71,454.24,442.12,450.94,439.69,445.42,442.12,434.18,441.01,447.63,446.53,458.65,467.48,450.94,457.55,457.55,479.6,495.04,495.04,504.96,508.27,529.22,519.29,519.29,546.86,549.06,543.55,542.45,566.7,572.22,614.11,630.65,646.09,626.24,643.88,629.55,615.21,614.11,596.47,597.57,621.83,619.63,654.91,649.39,661.52,658.21,652.7,594.27,593.16,600.88,592.06,593.16,594.27,586.55,577.73,578.83,581.04,603.09,568.91,568.91,581.04,570.01,577.73,565.6,588.75,593.16,613.01,609.7,609.7,589.86,579.93,563.4,540.24,553.47,572.22,576.63,573.32,592.06,593.16,564.5,574.42,578.83,585.45,603.09,610.8,635.06,670.34,676.96,724.37,729.88,767.36,735.39,783.9,783.9,773.98,796.03,788.31,786.11,742.01,769.57,766.26,793.83,872.11,872.11,872.11,872.11,872.11,872.11,943.77,915.1,907.39,931.64,997.79,1026.46,1070.56,1056.23,1061.74,1055.13,1124.59,1179.71,1148.84,1230.43,1252.48,1232.64,1367.14,1292.17,1276.74,1307.61,1278.94,1336.27,1364.94,1360.53,1349.5,1234.84,1336.27,1256.89,1239.25,1259.1,1148.84,1146.64,1144.43,1155.46,1199.56,1168.69,1186.33,1230.43,1217.2,1195.15,1199.56,1272.33,1248.07,1294.38,1245.87,1259.1,1221.61,1168.69,1214.99,1217.2,1206.17,1278.94,1287.76,1296.58,1296.58,1320.84,1411.25,1435.5,1435.5,1492.83,1534.73,1600.88,1636.16,1667.03,1640.57,1651.6,1627.34,1636.16,1651.6,1667.03,1684.67,1638.37,1631.75,1664.83,1691.29,1622.93,1764.06,1854.47,1898.57,2004.41,1830.21,2000,1984.56,1856.67,1850.06,1955.9,1931.64,1896.36,1958.1,1940.46,1940.46,1940.46,1940.46,1971.33,2092.61,2097.02,2216.1,2244.76,2423.37,2339.58,2339.58,2070.56,1872.11,2074.97,2037.49,1843.44,2068.36,2105.84,2050.72,2006.62,2147.74,2138.92,2328.56,2233.74,2220.51,2057.33,2174.2,2194.05,2057.33,2057.33,1925.03,1779.49,1977.95,1830.21,1931.64,1953.69,2019.85,2277.84,2200.66,2264.61,2293.27,2432.19,2504.96,2546.86,2487.32,2571.11,2699.01,2696.8,2701.21,2694.6,2848.95,2866.59,2851.16,2835.72,2835.72,3190.74,3190.74,3530.32,3647.19,3717.75,4145.53,4046.31,4357.22,4343.99,4011.03,4057.33,3847.85,3847.85,4277.84,4280.04,4280.04,4524.81,4945.98,5047.41,5144.43,5210.58,5203.97,5203.97,5067.25,4564.5,4213.89,4884.23,4515.99,4632.86,4740.9,5045.2,5252.48,5558.99,5920.62,6094.82,6436.6,5633.96,5779.49,6432.19,5894.16,5794.93,5843.44,5644.98,4822.49,5347.3,5166.48,4853.36,4577.73,4820.29,4807.06,4068.36,4218.3,4590.96,4061.74,4061.74,3889.75,4048.51,4035.28,4231.53,3878.72,4004.41,3417.86,3089.31,2915.1,3788.31,3455.35,3477.4,3678.06,3296.58,3135.61,3131.2,3142.23,3316.43,3512.68,3627.34,3627.34,3664.83,3307.61,3728.78,3814.77,3684.67,3700.11,3722.16,3814.77,3644.98,3691.29,3733.19,3556.78,3519.29,3631.75,3931.64,3953.69,4092.61,4086,3995.59,3742.01,3726.57,3878.72,3847.85,4094.82,4119.07,4057.33,4105.84,4105.84,4105.84,3898.57,3891.95,3916.21,4041.9,4059.54,4059.54,3909.59,3799.34,3706.73,3706.73,3539.14,3181.92,3129,2782.8,2804.85,2815.88,2696.8,2853.36,2696.8,2815.88,2811.47,2957,3278.94,3364.94,3126.79,3245.87,3082.69,3078.28,2787.21,2496.14,2504.96,2672.55,2815.88,2765.16,2681.37,2469.68,2421.17,2522.6,2608.6,2454.24,2392.5,2553.47,2271.22,2321.94,2447.63,2727.67,2778.39,2846.75,2948.18,2762.95,2721.06,2800.44,2710.03,2796.03,2568.91,2626.24,2546.86,2593.16,2699.01,2701.21,2749.72,2606.39,2595.37,2597.57,2597.57,2500.55],"마이크론 테크놀로지":[null,100,98.43,98.43,101.26,100.4,99.28,98.97,100.31,100.94,102.33,100.18,99.6,99.6,97.62,100.22,97.49,98.61,98.29,102.6,105.79,105.61,107.63,108.58,108.26,111.14,111.32,110.46,109.3,110.46,108.71,109.79,107.99,107.32,103.82,103.37,103.19,104.85,104.85,106.74,106.65,105.43,104.36,106.69,105.25,110.24,110.91,114.82,115.45,115.13,113.96,112.93,113.07,115.4,114.86,117.29,116.93,115.85,117.69,114.59,117.02,118.86,127.66,129.14,128.83,127.97,130.09,129.77,128.6,128.38,126.9,128.51,128.06,124.11,122.05,119.85,120.07,120.07,121.82,121.87,122.41,125.55,122.68,119.31,121.19,120.3,124.07,124.25,127.03,124.7,125.73,124.79,126.63,126,129.37,131.66,130.35,129.91,129.46,130.31,121.24,123.39,124.92,126,127.03,130.18,132.15,133.63,133.63,137.85,138.17,138.12,140.14,140.14,141.76,145.94,145.71,137.4,140.1,141.63,139.47,137.22,134.08,140.1,138.44,143.74,143.2,142.48,145.94,142.16,144.77,141.31,134.08,130.85,130.85,137,135.16,135.61,136.96,140.86,141.22,139.78,142.75,142.43,143.24,142.88,143.69,143.74,142.21,134.26,133.86,135.79,131.48,126.27,127.26,128.56,124.97,125.37,128.38,129.5,128.33,123.44,125.77,131.3,133.27,137.81,133,136.42,132.73,136.73,136.73,135.7,136.01,139.56,141.36,141.94,143.56,146.39,146.39,144.01,144.81,147.24,145.71,150.16,153.97,155.32,155.28,155.59,159.09,161.43,161.52,161.25,161.97,156.58,153.48,166.55,170.45,176.61,179.66,181.28,177.64,176.78,178.13,183.92,188.5,186.84,182.22,181.41,186.3,181.37,187.02,185.5,186.35,186.62,186.8,184.37,182.31,183.43,187.02,198.97,199.28,199.1,196.27,194.21,197.35,197.98,195.33,201.08,204.76,205.66,203.68,207.36,207.27,213.92,221.82,220.66,220.66,223.08,215.76,215.22,196.41,190.35,188.55,179.16,185.05,186.71,193.98,194.03,193.13,187.97,188.82,189.67,190.39,196.27,197.49,205.43,199.46,198.11,198.11,189.72,190.75,187.74,184.64,196.09,201.98,210.51,205.66,204.54,192.95,194.48,192.28,192.23,192.23,192.73,198.74,197.53,191.96,192.55,197.35,193.44,193.13,196.09,194.39,187.11,196.32,190.79,183.3,176.92,197.04,188.64,179.61,181.45,189.45,191.42,195.11,195.33,198.52,198.52,201.62,200,198.7,208.94,215.45,218.14,219.17,213.83,220.52,233.63,241.31,242.34,247.96,245.13,266.59,266.86,268.43,264.21,272.03,270.05,274.58,274.23,264.57,243.42,249.48,235.29,231.21,234.13,234.13,224.79,231.48,239.74,223.8,217.6,215.36,226.67,226.67,236.15,234.53,231.93,234.67,242.52,230.89,227.3,220.12,211.54,213.74,225.15,213.38,206.47,210.1,206.06,209.34,213.65,217.69,218.1,229.05,236.46,232.69,237.99,242.52,253.7,245.62,239.74,249.12,265.07,269.29,276.11,275.48,275.48,281.19,280.96,258.6,263.76,265.38,266.77,266.82,267.76,275.66,275.66,271.89,269.65,265.74,261.47,262.46,266.05,264.71,266.91,256.4,238.71,245.13,234.67,238.62,235.47,244.63,231.16,231.16,237.27,239.02,243.87,250.29,243.29,248.99,253.03,252.13,255.77,257.97,252.45,247.06,243.78,238.75,239.74,241.4,242.3,238.03,237.05,234.8,239.78,237.14,236.51,238.17,239.74,234.67,230.67,230.53,227.3,213.25,211.5,211.54,215.85,224.25,225.59,223.17,227.66,233.81,235.02,232.73,236.91,235.83,235.83,233.18,222.45,200.49,201.44,201.62,195.78,187.43,195.87,198.92,195.69,203.55,202.33,206.83,200.9,202.78,200.45,199.15,202.02,203.1,202.74,205.48,202.74,198.29,195.69,193.4,189.81,186.84,188.46,190.7,190.12,194.03,190.17,185.45,181.63,178.54,173.69,159.09,165.15,158.96,155.64,161.7,169.38,180.15,181.05,179.25,178.72,183.79,181.59,175.62,168.12,169.96,170.77,179.21,177.1,165.38,162.19,163.36,163.36,163.45,164.21,166.14,173.82,170.23,173.15,179.75,165.6,165.6,169.15,158.55,156.26,158.11,161.79,157.25,153.57,152.13,153.17,141.04,140.46,136.15,130.31,130.31,138.71,143.38,141.76,142.48,147.06,139.2,146.83,152.67,151.5,159.14,161.25,161.7,155.68,152.63,150.79,152.13,160.57,160.57,152.09,153.75,164.3,174.94,170.99,167.89,171.71,171.62,177.82,177.23,176.78,186.44,176.83,173.24,173.24,181.41,187.16,189.63,188.55,188.55,188.41,189.54,186.48,191.15,191.96,192.91,185.54,183.57,186.71,184.37,179.57,170.32,169.87,173.55,175.26,176.25,174.36,172.47,177.55,177.86,181.28,180.2,197.53,186.89,182.08,181.05,176.16,176.65,185.59,189.72,190.57,197.13,192.59,194.52,192.64,187.34,189.36,189.85,188.64,187.79,192.01,193.76,194.88,194.88,194.88,192.05,193.22,191.96,189.04,189.09,188.86,188.15,191.11,194.57,189.18,180.78,178.49,176.34,174.85,167.85,172.92,172.47,167.53,161.92,155.46,160.04,155.95,151.86,152.67,152.67,147.91,149.48,149.62,146.43,146.79,154.87,149.71,150.29,152.63,156.89,156.44,148,149.89,146.65,145.62,153.97,152.4,153.35,149.3,149.03,146.74,166.32,170.95,173.28,180.11,177.82,177.77,177.77,177.01,181.45,185.68,192.64,195.24,199.87,199.37,193.35,194.75,200.58,204.4,211.9,210.82,215.49,214.5,213.25,210.24,213.11,201.57,195.78,197.93,188.33,191.38,187.47,191.42,186.44,189.18,198.34,188.77,189.67,195.55,202.11,198.61,198.34,201.08,192.91,195.02,190.57,193.76,200.58,203.28,203.28,202.02,210.19,220.16,219.89,220.61,221.78,226.67,226.49,226.76,225.19,228.29,226.67,223.71,220.75,222.72,217.83,222.14,218.23,194.03,192.41,189.94,188.5,195.15,200.04,198.29,191.47,192.55,194.34,202.51,201.44,208.62,202.78,204.31,195.2,203.05,200.54,200.54,211.5,215.67,218.63,216.03,215,213.52,217.24,222.68,218.59,214.1,217.33,211.9,207.72,210.6,207.9,210.15,214.23,214.73,209.16,204.63,204.54,205.97,213.38,209.79,216.26,216.26,213.34,208.31,203.1,207.9,209.34,215.22,208.58,213.11,221.19,228.87,229.91,237.72,237.99,238.17,244.86,247.24,248.77,248.85,248.85,247.46,242.61,238.93,241.49,248.72,244.86,240.55,261.65,258.28,257.34,254.47,257.97,258.28,252.22,259,258.91,258.91,264.8,265.69,265.83,259.36,248.81,253.57,248.32,247.1,238.39,241.49,249.21,254.92,263.49,255.41,257.43,257.07,266.14,266.41,262.69,262.69,259.32,269.38,264.93,255.9,247.01,233.95,235.16,227.12,236.01,245.13,232.6,248.27,241.22,231.12,206.42,214.91,196.32,174.27,193.04,154.78,167.85,155.77,162.95,162.15,171.76,194.3,190.84,201.12,195.24,199.91,188.86,179.12,184.51,185.09,208.22,208.98,216.84,207.14,207.14,207.32,213.83,208.49,204.45,205.21,194.88,185.95,197.17,196.54,198.29,203.32,203.46,223.75,215.04,202.33,199.64,203.91,206.92,209.21,216.66,216.43,205.16,195.46,205.34,199.42,206.2,202.6,209.43,203.05,201.8,201.8,205.66,222.05,208.67,215.13,208.08,210.24,219.67,230,241.22,241.13,238.66,235.61,217.87,218.63,221.1,229.1,228.83,226.67,228.24,229.68,223.8,216.84,220.88,217.74,220.7,231.34,223.17,223.75,223.75,228.65,220.43,223.22,224.43,227.66,222.09,223.22,226.81,224.97,222.14,229.95,231.34,231.93,236.37,224.61,231.66,224.92,226.27,227.84,224.79,226.27,230.35,229.23,218.68,218.9,220.7,214.46,217.69,207.18,204.76,203.05,199.37,197.8,193.04,191.56,196.5,202.51,201.89,200.36,205.16,204.36,205.48,214.77,208.04,208.71,208.71,202.2,202.74,201.48,206.96,220.16,220.25,225.46,228.92,227.84,220.7,223.17,223.84,222.14,220.66,223.26,227.71,210.87,215.18,209.03,213.74,212.48,217.38,224.07,224.02,227.57,232.82,231.84,233.23,231.75,236.33,240.37,239.38,244.19,237.31,234.13,233.32,224.52,226.67,226.04,223.22,229.37,233.32,245.08,247.69,251.28,248.81,253.08,252.58,260.13,277.77,278.36,272.74,277.64,275.71,288.19,287.16,284.82,284.82,288.41,287.79,301.21,310.33,313.88,329.32,326.04,328.65,320.66,320.07,316.7,321.24,328.47,327.75,324.47,320.88,320.93,316.3,314.1,316.93,316.93,317.29,315.27,322.95,337.58,332.51,346.92,346.25,355.23,347.64,353.26,356.8,358.82,365.07,362.46,362.46,383.92,374.94,381.72,369.47,364.98,357.03,337.18,352,351.46,361.16,366.5,355.23,364.84,364.17,377.23,374.14,369.78,388.33,395.2,395.2,393.98,386.39,397.58,408.44,387.43,396.18,415.45,395.69,411,425.51,409.03,400.13,378.67,399.33,381.9,400.99,383.52,401.03,394.12,398.97,410.55,425.51,403.32,406.42,409.88,383.48,372.7,377.59,395.11,388.82,388.59,396.09,414.95,414.95,420.97,419.8,421.91,427.89,427.93,429.23,413.79,407.14,405.34,407.09,396.99,392.82,401.84,380.38,386.3,394.43,401.71,386.3,395.42,386.48,381.77,379.03,382.35,380.78,386.08,363.04,362.28,344.86,346.61,357.88,360.98,354.2,358.91,364.3,362.46,372.25,364.75,369.29,376.87,377.82,377.82,377.86,378.72,368.34,376.11,377.37,361.61,353.21,355.99,356.26,361.43,369.02,361.43,362.1,345.53,346.07,348.72,354.83,361.83,368.34,374.41,372.38,381.59,359.72,360.71,360.71,364.08,351.23,346.25,353.57,357.25,352.27,352.45,345.4,336.82,334.89,338.53,346.61,339.16,341,342.61,333.27,339.25,346.12,348.36,348.63,363.09,368.12,365.92,368.21,360.17,340.86,336.91,315.45,318.46,318.5,317.83,317.11,315.58,315.36,322.14,323.22,332.47,326.76,332.29,328.51,330.94,331.03,332.24,331.43,331.43,330.67,324.52,327.21,330.04,333.86,330,331.48,335.11,333.63,324.97,323.93,332.15,332.47,332.51,337.58,328.24,321.69,318.72,318.77,317.11,316.57,314.05,316.75,314.86,310.82,299.6,298.07,304.45,303.91,302.02,303.41,306.56,308.22,303.14,308.76,309.56,306.42,312.44,310.28,317.47,317.74,319.94,324.38,327.44,334.8,339.43,329.64,334.76,347.1,344.77,344.9,338.84,345.85,372.83,376.56,383.52,387.11,387.11,374.58,386.8,377.19,382.35,372.16,366.5,370.23,385.41,386.26,381.37,384.1,378.76,374,384.64,371.31,372.7,368.34,407.18,405.66,423.98,423.98,424.02,417.33,431.84,421.6,418.28,429.95,432.6,423.89,429.5,424.11,421.6,422.99,427.08,429.37,437.18,437.18,417.02,404.13,381.99,367.89,372.47,362.46,368.07,353.48,355.95,369.42,365.74,379.48,368.07,364.48,363.13,377.73,395.69,408.71,403.05,403.5,431.07,431.34,420.88,407.72,407.72,406.69,392.05,398.88,404.58,399.01,387.34,418.95,400.45,367.8,339.92,346.48,356.71,340.01,326.99,311.63,328.29,357.75,361.56,356.58,351.82,355.28,339.69,351.19,350.7,358.6,368.43,355.46,349.75,342.07,348.77,335.02,331.3,329.05,323.93,323.44,323.13,325.01,314.91,314.91,319.49,326.58,328.69,318.46,311.67,314.86,301.21,298.47,315.13,306.2,317.02,319.98,330.58,320.12,315.9,305.03,309.43,300.67,304.04,322.95,316.43,334.44,319.04,311.63,309.38,312.48,299.15,304.76,317.02,329.23,329.23,331.57,330.26,338.44,314.05,316.34,317.74,308.04,296.45,281.19,264.21,263.58,265.47,247.01,250.34,250.34,255.05,252.99,252.45,262.42,263.94,259.81,251.55,248.23,240.91,240.91,254.74,257.61,264.26,265.56,259.59,265.74,264.3,266.5,276.29,271.44,280.2,284.24,285.77,275.21,270.09,267.89,277.91,278.72,277.77,280.83,280.51,288.5,291.2,280.47,275.93,265.6,275.71,279.84,292.05,290.53,286.75,276.7,282.8,271.71,261.83,259.81,261.83,274.81,258.78,255.99,252.81,253.84,257.34,252.94,252.94,248,246.97,248.72,257.93,260.17,240.77,238.48,236.6,237.31,233.95,228.11,224.97,222.99,224.97,219.49,227.12,229.01,224.56,224.97,232.24,242.3,245.76,245.26,237.58,230.71,241.18,236.87,246.34,236.73,240.23,235.97,238.12,241.13,251.68,252.54,250.88,248.99,234.44,242.66,242.93,246.34,240.01,240.14,252.18,253.97,258.15,251.32,270.63,280.74,277.41,283.34,264.35,263.76,263.04,256.67,263.22,264.62,264.62,262.28,250.34,247.51,258.87,249.17,245.53,242.66,241.04,241.67,247.87,246.39,248.54,248.05,245.13,233.68,233.81,232.24,227.57,229.86,221.96,225.42,225.42,224.61,220.57,227.44,224.43,224.43,226.18,243.38,245.67,254.92,253.08,256.89,260.71,257.16,255.64,255.64,255.28,253.75,253.08,262.51,277.59,275.08,276.34,281.99,286.8,277.1,270.77,281.1,283.66,280.24,269.33,278.99,270.54,270.23,268.61,269.96,278.72,277.68,269.65,264.98,264.98,258.64,255.86,263.81,261.25,259.99,259.63,257.48,253.39,254.96,255.19,249.48,255.46,249.66,246.65,242.03,243.69,243.06,254.02,254.42,258.82,263.27,261.2,275.44,274.63,268.48,266.19,285.32,283.3,270.95,267.67,257.16,256.04,262.95,262.95,284.1,285.45,278.22,282.89,281.23,280.83,278.09,272.34,275.98,274.49,267.22,261.07,274,277.95,289,279.97,277.95,273.51,271.71,274.94,273.33,273.6,269.38,276.65,273.55,290.26,286.17,291.51,303.41,306.11,297.4,296.41,298.74,312.57,331.97,331.97,321.91,306.24,310.24,310.6,304.31,303.28,301.12,293.31,293.8,302.87,304.76,310.37,309.03,303.82,303.82,300.4,295.46,297.49,293.13,293.89,299.91,301.17,288.86,283.39,286.93,286.93,278.67,274.94,272.34,280.56,285.59,286.44,289.76,287.74,292.59,291.6,291.69,290.48,294.79,294.03,294.93,302.56,319.13,319.71,320.57,317.74,306.11,310.64,313.92,311.54,303.77,299.51,293.85,289.04,306.6,293.35,288.37,285.41,285.54,287.2,284.73,292.73,285.99,286.12,293.26,299.42,305.75,314.05,316.08,316.08,315.63,316.17,313.74,315.13,314.46,315.72,318.14,322.36,313.79,316.57,317.51,312.89,304.89,309.29,307.95,305.07,306.29,292.77,305.48,305.16,304.58,305.84,310.06,314.14,311.99,310.15,315.27,313.2,310.78,310.19,309.83,310.46,303.23,301.84,300.31,305.66,298.61,289.76,294.79,296.68,300.27,311.63,316.3,325.91,327.44,326.9,324.56,330.35,338.39,335.79,346.52,346.39,344.27,348.27,353.03,344.45,346.21,346.21,345.17,348.05,341.81,344.36,341.81,340.95,333.59,330.89,328.38,330.71,336.6,349.3,350.97,358.28,369.06,365.56,366.23,368.97,353.35,383.83,388.37,388.37,390.93,389.13,386.17,383.21,369.74,369.38,371.4,374.72,381.45,374.18,369.91,374.45,369.96,369.96,379.93,373.96,380.87,392.95,400.72,393.04,395.51,400.54,395.37,399.96,386.89,385.05,384.42,388.33,390.57,379.88,382.44,381.14,384.19,384.82,366.1,367.44,366.55,356.98,356.98,362.42,365.92,385.77,386.17,401.71,412.44,402.83,406.87,427.26,430.04,424.2,429.1,444.45,438.35,424.38,437.45,422.81,410.55,418.72,421.1,422.09,432.2,493.26,494.88,525.95,533.45,535.47,529.37,529.37,558.15,551.19,574.81,557.21,554.92,552.09,550.65,548.72,572.56,550.16,544.99,546.79,522.36,502.6,479.43,489.99,504.98,501.93,501.03,515.67,513.52,507.23,492.59,504.4,515.04,539.43,535.29,535.79,529.01,544.41,552.31,560.44,573.91,574.27,562.6,579.25,572.52,567.04,567,581.45,581.45,595.73,590.84,567.09,561.29,575.53,568.66,600.4,584.06,587.97,605.39,606.51,632.02,642.75,634.76,663.81,689.04,689.04,647.46,626.58,624.2,633.68,639.25,593.76,590.62,590.57,595.37,614.37,614.37,590.93,586.84,588.86,612.44,584.78,599.69,587.65,572.47,536.6,527.39,513.07,517.65,513.02,495.2,482.49,491.29,484.28,460.53,493.13,455.81,416.26,406.02,399.64,389.76,413.43,417.96,424.97,437.54,450.88,480.24,484.91,487.79,484.91,486.44,468.16,461.83,444.14,439.43,425.95,429.14,432.15,432.15,397.75,400.94,401.39,387.88,387.38,389.99,407.05,391.6,409.61,391.47,398.43,392.23,400.76,408.17,420.16,422.09,430.04,493.4,482.71,465.69,450.43,448.36,457.21,459.14,462.1,460.44,456.67,474.58,480.11,486.48,468.43,490.53,503.14,499.1,489.81,484.15,471.71,479.79,484.55,477.73,485.77,467.36,447.46,447.82,456.8,473.69,502.16,509.25,502.47,487.88,467.44,448.68,445.35,432.6,437.85,438.84,441.72,461.43,460.89,469.15,457.12,440.95,440.95,439.83,442.52,448.32,463.4,452.94,454.29,461.7,440.5,458.28,441.13,460.26,486.12,487.65,466.55,391.06,404.67,402.87,400.9,400.9,403.32,397.98,383.07,377.91,392.14,403.55,445.71,457.61,446.39,446.39,446.07,426.85,437.18,463.36,460.71,474.85,474.85,491.15,490.48,470.77,463.36,409.12,396.27,399.69,415.36,409.7,403.77,407.09,420.3,424.52,414.46,430.76,422.45,411.67,429.55,446.88,446.88,479.52,468.61,463.31,443.83,428.42,418.59,438.75,412.3,420.43,406.56,409.52,423.62,400.85,417.42,391.02,399.87,429.46,426.04,452.58,463,456.76,458.28,462.51,425.33,435.29,422.9,413.7,409.34,397.13,390.17,398.34,397.84,333.81,290.62,307,294.3,349.66,314.55,312.3,318.9,318.99,311.32,308.94,308.94,299.69,315.27,327.48,347.64,358.24,352.76,345.22,345.53,349.21,362.46,361.11,361.52,370.99,382.35,385.54,414.41,435.25,428.02,428.6,440.05,442.97,440.5,430.35,425.82,419.26,419.26,432.78,431.88,434.67,424.16,440.86,459.14,463.63,477.28,487.47,498.2,512.53,521.01,521.69,519.08,538.12,540.37,547.01,547.01,555.01,548.18,574.36,571.4,565.78,560.22,553.44,542.84,546.65,549.12,549.12,538.48,558.69,548.9,552.81,559.18,532.6,539.34,522.81,508.58,513.65,508.44,490.44,493.17,501.71,499.6,499.55,502.74,515.22,490.08,470.95,483.92,489.72,488.46,502.33,533.86,555.55,573.64,558.02,562.6,542.75,554.78,548.05,526.31,519.94,528.42,522.77,523.13,528.74,547.82,534.4,534.4,532.02,533.09,557.75,589.9,590.3,607.27,628.65,676.11,706.02,708.44,713.16,718.41,758.37,730.71,739.2,747.24,726.13,704.22,706.2,735.97,751.32,817.92,825.1,843.42,857.48,833.81,882.53,863.63,815.45,865.6,839.96,861.88,909.43,908.76,928.47,908.35,891.2,928.2,983.48,988.33,996.45,1017.65,1005.88,1004.8,1053.88,979.03,1066.46,1070.18,1068.34,1137.4,1082.67,1099.69,1063.99,1108.35,1086.44,1026.04,1014.46,904.22,931.16,1005.52,1008.22,1033.95,1033.95,1061.88,1079.75,1075.39,1051.46,1017.74,1065.2,1108.76,1133.45,1184.15,1160.57,1082.8,1066.46,1044.05,1012.66,1116.08,1194.07,1241.98,1240.55,1287.29,1287.29,1278.81,1321.82,1314.01,1281.59,1416.34,1401.66,1542.12,1524.7,1468.43,1549.57,1553.08,1518.32,1496.86,1511.59,1628.87,1628.87,1638.98,1747.24,1785.27,1794.57,1747.15,1842.12,1954.56,1956.85,1862.95,1965.87,1883.43,1703.64,1719.31,1772.29,1722.05,1676.02,1842.57,1858.87,1848.5,1848.5,1795.15,1890.21,1874.05,1922.63,1890.3,1877.01,1926.36,1866.01,1851.68,1853.03,1704.89,1799.6,1782.89,1662.77,1748.18,1810.1,1880.06,1820.16,1913.47,1983.83,2073.15,2073.33,1994.93,1898.97,1815.67,1776.07,1715.72,1596.14,1604.04,1444.99,1517.02,1651.77,1644.54,1644.54,1696.27,1695.46,1826.36,1892.73,1888.59,1915.4,2090.97,2048.63,2053.12,2043.42,2013.56,2017.87,2188.95,2163.09,2230.44,2355.46,2264.44,2328.06,2322.23,2434.71,2588.46,2874.72,2993.22,2903.59,3353.44,3571.31,3442.21,3608.58,3484.55,3253.97,3060.35,3137.58,3286.89,3422.09,3372.25,3372.25,4022.81,4168.88,4146.92,4360.13,4649.75,4778.18,4847.64,4472.38,3879.7,4262.6,4202.47,4004.85,4471.8,4407.77,4885.45,4583.57,4684.28,5092.01,5092.01,5439.51,4722.81,4708.17,5449.3,5084.55,5142.7,5183.16,4635.29,4380.6,4380.6,4421.87,4213.65,4260.44,4452.81,4397.4,4207.45,4414.55,4060.53,3831.16,3812.08,3886.21,4359.32,4308.4,4446.39,4135.38,4042.21,3684.46,3318.37,3927.53,3695.69,3724.74,4008.4,4010.73,3958.1,3940.59,3866.19,3899.96,4092.01,4265.07,4363.09,4543.11,4224.34,4207.95,4375.08,4341.18,4088.15,4189.36,4213.74,4200.22,4188.86,4305.03,4191.47,4293.13,4302.47,4564.84,4564.84,4491.51,4615.04,4388.91,4379.25,4149.21,4165.24,4160.53,4389.31,4561.29,4687.74,4922.14,4813.11,4851.95,4859.81,4732.73,4782.58,4782.71,4927.66,4826.63,4777.55,4694.93,4885.5,4651.28,4620.57,4441.13,4280.15,4104.76,4181.59,3946.3,4063.31,4023.66,4102.69,3845.94,3940.5,4057.93,4170.45,4415.04,4195.2,3972.79,3743.11,3839.69,3570.86,2947.42,3098.34,3292.1,3255.99,3643.02,3585.27,3494.88,3228.65,3199.01,3166.91,3100.31,2669.56,3177.82,2827.97,2699.82,2699.82,2905.03,3100.4,3285.05,3230.85,3417.6,3264.84,3044.99,2986.75,3318.72,3187.11,3398.07,3321.28,3337.49,3600.31,3860.84,3620.88,3592.28,3475.17,3462.19,3413.52,3413.52,3350.97],"삼성전자":[100,100.78,100.78,100.95,102.01,101.12,99.44,101.23,104.08,104.14,107.05,108.5,104.75,102.52,103.36,103.3,104.81,104.03,106.43,106.71,110.18,111.58,111.58,111.58,110.35,109.4,110.07,110.35,110.63,108.56,107.38,107.38,107.27,106.15,105.09,105.48,106.32,105.87,108.11,108.89,109.9,109.56,106.88,106.43,107.49,107.49,111.07,110.79,112.08,112.42,112.42,112.42,112.36,113.53,115.66,115.77,117,118.57,117.17,119.02,118.74,116.89,116.05,115.21,116,116.83,117.39,115.21,115.88,117.67,117.84,117,116.33,117.28,116.33,117.17,118.62,117.51,116.22,116.05,114.37,112.64,113.98,115.32,119.41,119.69,122.6,124.78,124.78,125.56,125.56,127.29,127.29,131.49,131.49,127.52,127.24,128.13,128.91,129.7,129.59,128.47,125.06,126.12,125.62,125.5,127.74,128.86,127.57,124.83,125,124.94,128.52,128.47,128.47,126.68,126.29,128.91,126.9,126.96,126.85,127.74,127.46,130.2,134.62,132.77,134.12,133.17,135.01,135.07,133.39,134.06,132.94,132.05,131.43,133.05,134.4,133.84,136.07,137.02,139.49,141.39,141.16,141.61,142.17,141.89,143.18,142.84,142.23,139.82,139.37,139.26,133.56,134.79,135.91,137.02,133.61,133.39,133.05,133.45,129.42,128.36,124.78,125.84,125.84,129.19,131.54,131.15,130.98,131.43,132.77,132.89,131.49,128.91,128.86,129.19,129.53,129.98,128.75,130.76,131.43,134.56,137.25,139.26,138.7,138.76,140.66,140.94,146.76,145.75,146.03,147.65,147.65,149.94,149.94,144.52,143.34,143.4,143.4,143.4,143.4,143.4,143.4,143.4,147.65,152.8,153.24,151.01,150.78,153.24,153.13,148.15,150.56,151.85,151.12,150.73,146.53,148.43,151.12,154.03,160.01,159.56,157.66,157.66,156.88,158.72,157.55,157.72,157.66,156.38,154.75,155.98,156.1,154.36,154.59,156.49,154.64,155.09,147.2,148.99,147.09,142.06,142.17,143.57,143.34,139.88,141.89,145.41,144.8,145.69,143.51,142.79,141.55,143.18,144.18,144.18,137.42,138.98,138.98,134.79,138.03,142.51,142.51,142.67,144.35,142.84,145.75,145.47,140.94,136.58,134.9,134.79,135.74,139.82,138.76,139.54,137.92,134.9,137.47,137.98,140.55,142,143.23,139.26,139.54,139.32,133.39,134,132.61,128.08,128.64,125,127.85,132.94,137.02,137.02,137.02,135.29,132.55,132.21,130.76,132.05,132.49,132.49,131.6,131.6,128.69,126.4,131.49,135.96,137.58,139.09,139.09,144.46,144.74,144.13,143.01,141.89,143.18,142.79,144.8,139.04,140.6,139.77,136.19,137.14,137.64,135.74,134.56,131.21,136.3,135.35,137.58,136.69,136.63,137.02,139.26,140.77,139.77,143.62,147.6,144.35,145.13,141.11,140.94,145.81,148.21,148.21,148.21,148.21,148.21,145.13,145.13,147.09,142.34,144.3,143.46,140.1,137.58,139.4,138.14,138.42,139.82,139.82,144.85,143.74,147.37,146.25,143.46,138.42,141.78,143.46,142.9,143.46,143.46,141.5,138.84,139.54,138.14,138.14,134.79,133.25,130.31,131.43,131.43,131.57,132.13,130.45,131.43,134.09,130.87,130.45,127.38,129.05,129.33,128.5,125.56,127.52,129.47,128.64,127.24,130.03,128.78,128.22,130.17,131.15,132.69,130.03,129.05,129.05,131.15,131.15,130.03,129.33,130.17,127.38,127.94,128.08,130.59,130.87,131.15,126.96,125.98,126.26,126.26,123.74,123.32,122.62,125.28,128.91,129.19,129.05,129.47,130.17,130.87,133.25,135.49,132.69,133.25,130.31,128.91,125.56,127.24,125.98,124.58,123.18,128.22,126.26,127.24,129.05,132.13,132.55,132.55,132.55,132.55,132.83,129.89,129.61,127.8,127.8,125,125,125.7,125.7,126.68,120.53,123.04,122.48,121.92,123.46,123.18,122.76,121.78,120.39,118.99,114.65,114.65,115.77,118.43,118.57,117.87,123.46,122.48,122.34,123.04,123.18,123.88,126.4,124.44,123.32,123.74,123.04,122.06,119.69,117.73,118.71,118.57,119.13,120.39,120.67,120.67,117.03,120.95,117.87,115.91,113.26,114.51,112.42,112.56,113.12,111.86,108.92,109.48,108.78,109.34,108.08,108.08,108.5,108.5,107.24,106.96,108.22,108.22,108.36,105.15,104.73,108.36,106.54,110.74,111.3,113.26,112,114.93,115.91,117.31,118.29,119.55,117.87,117.45,120.39,125.14,125.98,127.24,129.75,129.05,129.61,129.61,129.61,129.61,129.19,125.28,125.84,128.78,129.19,132.83,128.78,129.19,128.5,131.15,131.29,131.85,132.41,130.73,130.73,126.12,126.12,125.42,123.74,123.04,124.3,122.48,122.06,124.86,122.62,122.62,123.6,122.2,122.76,123.18,128.22,130.17,127.24,126.54,126.82,125.42,124.86,125.98,127.94,130.31,131.29,131.01,130.45,130.45,130.59,129.33,131.01,131.57,132.13,131.57,127.52,126.68,126.82,126.4,125.14,124.86,125.42,129.05,128.22,128.22,128.36,126.68,126.68,125.42,123.74,118.71,119.97,119.27,119.27,118.99,116.19,115.21,117.45,120.67,121.64,122.62,119.41,119.27,118.99,116.89,118.99,118.85,122.48,121.5,122.76,122.76,123.6,125.28,125.42,124.72,122.34,123.04,122.76,124.02,126.82,127.24,127.8,127.24,127.52,127.8,130.03,131.43,130.31,129.33,126.96,128.64,127.66,124.16,126.12,127.38,129.19,129.47,129.89,131.01,128.78,128.91,130.87,131.99,132.27,129.75,131.99,131.85,128.91,130.17,126.82,126.4,125.7,122.9,121.64,120.81,119.27,120.67,122.2,120.25,122.2,122.2,122.76,121.92,124.3,124.44,123.18,122.9,121.92,123.18,123.46,121.36,123.04,122.48,120.95,123.32,127.8,129.47,131.15,131.43,131.85,131.85,131.85,131.71,131.15,133.39,137.44,137.58,137.86,138.42,136.74,137.58,135.35,137.16,136.61,133.11,133.11,134.23,133.53,136.74,136.74,135.77,137.44,139.82,140.1,141.78,141.22,139.54,140.66,143.18,143.18,141.78,142.34,143.46,142.9,140.94,140.94,143.18,146.25,147.37,149.05,147.93,145.69,144.3,147.09,146.81,147.65,150.17,149.61,149.61,145.41,142.62,144.3,144.85,144.85,145.97,143.46,140.66,140.94,139.54,138.28,138.42,140.94,143.18,144.02,145.13,149.05,152.96,152.96,158.56,157.44,156.6,156.6,155.2,153.8,153.8,154.92,158,156.04,156.04,154.36,155.2,155.2,156.04,158.84,163.87,166.39,167.79,167.79,164.99,169.74,171.42,174.5,171.7,174.22,170.02,170.02,170.02,164.43,165.27,159.96,157.72,159.96,164.71,166.39,170.86,168.9,166.95,167.51,169.18,169.74,172.82,171.98,167.23,168.34,167.79,165.55,158.84,161.91,158,156.32,151.57,153.8,154.92,160.51,161.63,158,158,152.68,145.69,145.69,139.68,136.74,132.27,127.52,120.11,126.96,118.85,131.29,136.05,133.67,135.07,133.81,133.53,128.08,130.87,131.43,136.19,138.7,135.91,137.3,137.72,135.07,137.02,137.02,137.02,143.74,140.1,137.72,139.4,139.4,138,139.4,140.1,139.82,139.82,139.82,135.63,135.63,137.58,136.47,136.47,135.35,133.95,135.77,134.23,133.81,136.47,140.66,139.82,139.68,136.33,136.61,137.72,139.54,140.94,141.78,143.18,143.74,152.4,152.68,155.2,153.52,155.2,154.92,151.85,146.25,139.54,145.69,145.97,146.25,147.93,145.41,143.74,147.93,145.13,149.05,146.53,147.65,147.09,147.93,149.89,153.8,149.33,148.21,147.65,147.37,149.33,150.45,152.96,150.45,152.13,151.57,154.64,152.96,151.29,151.57,155.48,163.87,164.99,164.99,161.91,158.84,160.23,159.12,162.19,160.79,161.63,162.75,164.99,164.15,162.19,162.19,163.31,161.63,154.92,156.32,156.88,157.72,157.72,155.48,154.92,151.01,151.57,152.13,157.72,155.48,158,164.15,163.31,165.55,164.99,168.9,170.58,170.58,166.39,165.83,165.55,162.75,163.87,161.63,161.91,162.75,162.75,162.75,162.75,162.75,164.15,164.99,167.51,166.95,166.95,168.9,170.3,170.3,167.79,166.39,167.79,170.3,170.3,168.06,168.34,168.9,167.23,164.99,162.47,158.28,160.51,164.43,163.59,168.62,168.06,168.34,168.34,171.42,170.58,176.73,185.4,183.72,181.21,180.65,180.93,188.76,189.32,186.24,190.16,190.72,186.52,189.6,194.35,194.91,199.94,203.86,200.5,206.66,203.86,205.26,206.38,206.38,206.38,204.98,204.14,204.14,202.18,206.66,217.56,217.56,220.08,218.96,226.51,226.51,232.1,234.62,229.87,231.82,248.32,254.47,253.36,250.84,250.84,246.09,237.7,243.29,243.85,246.36,242.73,250,242.45,239.37,234.06,229.31,232.1,236.02,236.58,230.7,233.5,232.1,231.26,228.19,228.19,228.19,235.46,237.42,232.66,229.59,230.98,229.87,229.31,229.31,238.53,230.7,230.7,233.78,234.9,230.43,229.59,229.31,227.63,226.23,229.31,231.54,228.75,231.54,230.15,231.82,229.03,229.31,228.75,226.51,227.07,227.91,228.19,229.87,227.63,231.82,237.14,238.81,240.49,239.37,236.86,233.78,232.66,234.9,234.9,235.18,234.62,232.94,234.62,230.98,230.43,231.54,233.5,231.82,229.59,228.47,227.91,228.47,230.98,230.98,230.15,229.03,232.66,227.07,223.71,219.52,223.99,222.6,222.6,222.6,222.32,223.99,222.87,223.43,223.15,222.6,223.99,225.11,225.39,225.95,231.54,229.87,229.03,229.03,226.79,226.51,226.51,225.11,226.23,228.75,226.23,225.11,223.43,223.71,223.99,227.07,228.19,229.03,226.51,225.67,223.99,223.71,224.83,227.07,225.95,223.43,222.04,222.87,223.15,222.32,225.39,223.15,220.92,220.92,219.52,222.87,221.76,220.36,219.52,221.48,220.92,219.52,221.76,227.63,231.82,229.59,227.91,227.91,224.27,219.52,215.32,208.05,208.05,207.49,206.66,204.42,203.3,204.98,211.41,211.69,208.61,207.77,208.61,214.49,214.77,212.53,214.21,216.16,212.81,213.37,210.57,210.57,213.37,214.21,215.32,212.81,215.88,215.88,215.88,215.88,216.44,216.16,217.28,213.37,207.21,207.21,204.7,204.7,201.9,199.38,200.22,199.94,199.94,192.95,192.39,194.07,196.03,196.31,197.43,196.59,196.31,196.87,196.31,198.83,196.03,197.71,195.19,195.47,199.94,196.87,197.43,196.31,197.43,197.15,196.31,195.47,197.43,199.66,199.38,197.71,196.31,199.11,209.45,210.57,209.17,206.1,202.18,202.18,199.38,208.05,211.97,211.41,213.37,216.44,216.44,218.68,215.04,214.77,215.32,217,217.56,218.12,215.6,218.4,222.04,223.43,225.11,224.27,224.55,220.36,218.96,218.96,218.96,220.08,216.44,215.04,218.96,218.12,220.64,220.64,217.84,216.16,216.72,215.32,213.37,213.93,211.41,210.01,206.94,206.94,199.38,204.98,204.98,204.98,204.98,204.98,206.94,204.14,204.14,204.14,210.85,209.45,206.1,206.1,209.17,209.73,207.77,207.77,207.77,207.77,199.94,201.06,201.06,201.06,200.5,203.86,203.86,196.03,194.35,194.35,194.35,195.75,196.31,196.31,196.87,196.87,197.71,195.47,196.59,197.15,195.19,195.19,194.91,196.31,195.47,194.63,193.23,193.79,193.51,191.55,190.16,189.6,189.88,187.36,192.11,188.76,186.24,186.52,188.2,188.48,189.32,187.36,185.4,184.84,181.77,181.21,188.48,188.2,188.76,189.88,189.88,185.96,185.96,183.72,183.72,181.49,185.96,185.4,189.04,190.44,188.76,190.16,189.88,185.96,185.68,184.28,185.96,189.32,188.48,188.48,186.52,186.8,186.8,183.17,182.61,182.33,178.41,173.66,173.1,169.74,170.3,167.23,164.15,163.59,161.07,160.51,163.31,164.43,166.11,162.19,159.4,157.16,159.68,159.96,157.72,162.75,164.15,164.43,162.47,162.19,160.79,167.79,173.1,170.3,169.18,172.82,171.42,170.86,172.54,172.82,173.1,171.7,171.42,172.54,171.42,171.98,171.98,170.02,167.79,165.27,167.51,168.34,168.34,170.58,168.9,171.98,170.3,167.79,165.27,164.99,166.95,167.79,163.87,164.43,166.95,163.31,160.79,159.68,159.68,156.6,155.48,155.48,155.48,162.47,158.84,156.6,157.16,157.72,156.04,154.64,152.13,152.4,150.73,151.57,147.93,147.09,148.49,148.49,154.36,156.6,157.44,157.16,157.16,154.92,156.04,154.36,157.44,158.28,158,156.04,155.2,156.32,160.79,161.35,166.11,166.39,160.23,166.11,167.79,166.67,165.55,166.11,168.34,172.82,173.38,168.9,175.89,173.1,174.5,175.34,171.7,172.82,171.7,169.46,170.58,171.7,170.58,168.06,169.46,173.94,175.06,168.9,168.62,165.55,164.71,165.55,168.9,166.39,166.95,169.18,165.83,166.39,166.39,163.87,162.19,165.27,162.47,161.91,162.47,158.28,154.64,154.64,155.2,154.92,161.63,162.75,164.99,169.74,168.9,169.18,169.18,170.02,170.86,170.58,168.9,171.98,172.82,172.82,172.82,177.01,178.41,180.65,177.01,171.7,170.58,177.57,177.57,172.26,173.38,176.45,177.01,175.89,175.89,176.73,173.94,178.13,175.06,175.34,173.66,170.86,173.38,171.42,169.18,169.46,169.46,170.02,169.18,171.98,169.74,168.62,168.06,166.39,167.79,164.99,167.23,167.51,171.42,168.34,168.62,170.86,174.22,176.17,173.66,175.89,175.34,176.73,178.97,176.45,177.85,178.69,174.22,181.77,183.72,184.28,184.56,184.84,182.05,182.61,183.45,183.17,182.61,183.72,182.33,177.85,179.25,180.65,183.17,183.17,183.72,182.89,182.05,182.05,184.28,182.61,180.65,179.53,179.25,180.37,182.89,181.77,185.12,191.28,191.55,191.28,191.55,192.39,196.59,196.59,202.18,199.66,198.27,201.9,200.5,200.5,198.55,198.27,201.34,198.55,201.34,201.06,199.94,200.78,199.11,199.66,197.15,199.38,200.22,202.46,203.02,203.3,202.46,201.9,204.14,204.14,201.34,200.22,195.47,194.35,199.94,201.06,201.06,205.26,204.98,201.34,200.5,198.55,196.59,196.87,195.75,195.19,200.5,197.43,195.19,198.83,195.47,192.39,191,191.55,189.04,192.67,190.16,188.76,188.2,188.2,187.36,186.52,185.4,186.24,186.24,187.64,190.72,187.64,186.8,186.8,187.64,187.08,198.55,199.11,197.71,195.75,196.87,196.59,197.99,197.15,198.27,200.5,201.34,196.31,195.19,194.63,192.67,192.39,194.07,191.83,191.28,191.28,191.28,191.28,191.28,188.76,186.52,184.56,184.56,185.68,190.72,192.67,190.16,188.2,194.07,197.15,194.35,192.39,191.28,191.55,190.16,186.52,188.2,188.2,187.08,191.83,194.91,194.63,198.27,198.27,195.47,196.59,197.15,196.87,197.99,201.9,203.58,202.74,203.3,203.58,203.58,202.46,200.5,199.38,203.3,203.3,203.58,201.34,203.02,199.11,200.5,199.94,203.02,204.14,205.54,203.58,204.42,204.98,203.86,205.26,209.17,209.73,212.25,212.25,214.21,218.12,219.52,219.52,222.6,215.32,214.21,214.21,213.93,208.89,205.82,204.7,204.42,206.66,203.02,198.55,200.5,208.89,210.01,210.29,206.94,207.21,205.26,208.05,207.77,203.3,205.82,210.29,207.77,208.05,209.73,207.21,207.21,207.21,210.29,206.94,204.7,203.58,206.38,204.98,204.14,204.42,203.86,203.58,203.86,204.7,205.26,205.26,209.45,206.1,203.86,201.9,204.98,202.46,204.98,207.21,207.77,202.18,203.58,203.58,215.04,221.76,220.64,218.68,223.43,223.15,225.95,230.43,229.31,237.7,235.18,238.53,236.3,236.3,233.78,233.78,235.18,234.06,229.87,223.71,220.64,222.6,217,212.81,211.13,219.8,213.37,214.49,214.49,216.72,216.72,218.12,217,217,227.35,227.35,222.87,221.48,219.24,218.96,218.96,218.68,216.44,220.64,219.24,217.28,218.96,212.25,215.88,217,210.29,205.54,205.54,211.69,210.57,216.44,216.44,216.16,211.69,210.29,213.93,219.8,222.6,218.4,223.15,227.07,228.19,223.71,225.39,225.95,227.35,228.19,227.91,228.75,228.75,228.75,236.58,243.57,244.41,245.53,245.53,244.97,236.02,242.45,245.25,242.45,243.01,236.02,232.1,234.62,229.31,224.83,226.23,227.07,226.51,234.62,232.38,222.6,199.66,202.74,208.89,205.26,208.89,211.13,212.81,215.88,215.88,224.27,218.96,220.64,218.96,218.96,217.28,212.81,211.97,213.65,206.94,207.77,208.05,202.74,195.75,192.95,192.67,188.76,185.12,181.49,185.4,180.09,180.09,180.09,180.09,176.45,176.17,175.06,176.73,173.94,180.93,179.53,171.98,171.98,171.42,171.42,169.46,170.58,168.62,168.62,164.71,165.83,165.83,170.58,166.39,166.95,165.55,164.99,161.35,165.27,158.28,156.32,162.47,166.67,165.27,165.55,163.03,164.15,161.07,160.23,160.23,159.4,153.8,148.21,141.5,139.54,149.61,158.56,157.44,154.64,157.72,156.6,161.91,163.03,157.44,155.2,151.57,149.89,149.89,148.49,150.17,151.29,149.33,151.01,151.01,156.32,156.88,155.48,151.57,153.52,148.49,148.21,149.61,152.13,152.13,149.89,150.17,148.77,148.77,149.33,152.13,156.32,154.92,160.23,156.88,154.64,151.29,150.73,150.17,151.85,150.17,149.33,149.61,151.85,150.17,150.17,150.17,150.17,150.17,150.17,146.53,142.62,147.37,147.93,151.01,150.17,155.48,155.76,156.04,156.04,156.6,156.6,159.12,164.15,163.31,162.75,160.23,159.96,158.28,157.44,152.4,152.4,152.4,151.01,151.85,150.17,150.17,149.89,153.52,152.96,152.96,161.07,161.07,163.59,168.34,172.54,169.18,167.23,171.7,172.82,168.34,161.63,164.43,164.43,161.07,156.88,148.77,149.61,148.21,157.72,154.36,157.16,158.28,152.96,154.08,154.64,154.92,153.8,155.76,155.76,155.76,156.04,156.04,155.2,155.2,151.85,151.85,151.85,152.68,152.68,153.24,161.07,159.12,160.51,160.23,158.84,156.04,156.32,155.76,152.96,151.57,152.96,150.73,156.32,156.88,157.16,158.84,158.84,161.63,165.27,165.27,167.23,165.55,167.51,166.39,163.03,159.96,162.47,167.23,165.55,166.39,162.19,169.18,171.42,168.34,170.02,167.23,168.34,170.02,178.41,177.01,172.54,171.7,168.9,170.58,175.06,174.78,178.13,180.93,186.52,187.64,189.6,184.56,185.68,184.56,184.28,196.87,197.43,203.02,199.66,192.67,194.91,195.47,192.39,197.15,200.78,198.55,198.83,201.06,200.22,200.22,195.75,195.75,197.15,197.43,199.66,199.94,196.59,197.43,194.63,194.91,189.04,193.23,195.19,196.03,194.35,196.03,199.94,203.02,205.26,210.85,213.93,222.04,218.68,224.55,224.55,233.5,236.86,238.81,240.77,232.94,235.46,234.62,240.49,250.98,250.98,250.98,250.98,250.98,250.98,263.98,260.91,256.15,265.66,273.21,273.77,274.33,272.65,275.73,269.85,276.29,285.23,278.24,281.04,291.11,300.62,310.68,293.34,281.32,277.4,273.77,281.32,289.43,288.31,287.47,271.81,281.32,273.49,269.85,281.32,265.1,270.41,277.68,287.47,289.43,281.04,281.88,289.15,292.23,293.9,303.13,306.21,303.13,302.01,300.06,304.53,293.06,287.47,301.73,300.89,297.26,309,311.8,310.68,310.68,327.18,334.17,335.29,335.29,359.34,386.19,388.42,394.3,388.14,388.7,388.14,384.79,392.34,402.4,416.39,417.51,406.04,418.06,425.89,425.34,425.34,446.03,454.14,449.38,448.83,420.58,468.4,472.87,445.47,443.51,465.32,463.65,469.24,499.44,506.71,506.71,506.71,506.71,531.32,531.6,539.71,559.28,569.07,609.62,605.43,605.43,545.58,481.54,535.79,526.29,485.18,525.45,531.32,525.45,513.14,527.68,542.23,583.05,560.68,557.61,520.97,530.48,528.52,503.64,503.64,493.01,467.56,530.34,498.88,520.69,539.99,549.5,588.65,570.47,576.06,562.08,577.46,590.04,608.22,604.03,599.83,612.42,608.22,627.8,613.81,627.8,620.81,631.99,616.61,616.61,650.17,650.17,743.85,759.23,750.84,798.38,780.2,794.18,827.74,756.43,785.79,770.41,771.81,837.53,817.95,817.95,836.13,858.5,837.53,886.47,975.95,1008.11,1008.11,982.94,920.02,826.34,900.45,845.92,836.13,901.85,942.39,959.17,968.96,1013.7,989.93,988.53,866.89,952.18,1002.52,949.38,903.24,934,879.47,799.78,865.49,889.26,827.74,776.01,777.4,796.98,711.69,735.46,781.6,713.09,713.09,682.33,724.27,728.47,755.03,697.71,710.29,615.21,583.05,578.86,734.06,669.74,671.14,687.92,644.57,645.97,643.18,669.74,714.49,749.44,767.62,767.62,750.84,692.11,757.83,787.19,718.68,718.68,731.26,743.85,718.68,727.07,729.87,700.5,699.11,714.49,755.03,753.64,753.64,752.24,725.67,696.31,694.91,708.89,706.1,729.87,766.22,773.21,798.38,798.38,798.38,755.03,762.02,750.84,771.81,771.81,771.81,760.63,750.84,732.66,732.66,700.5,648.77,648.77,587.25,602.63,609.62,591.44,625,599.83,602.63,595.64,620.81,676.73,648.77,629.19,640.38,613.81,609.62,563.48,527.68,531.04,556.21,576.06,581.66,576.06,550.34,532.16,544.46,550.62,512.02,496.36,529.64,477.35,479.03,500.84,536.07,540.27,546.7,562.08,527.96,518.74,522.93,510.07,522.65,491.89,490.77,480.15,486.58,500.56,498.04,519.02,500.28,505.59,513.7,513.7,499.72],"어플라이드 머티어리얼즈":[null,100,98.81,98.81,97.8,98.71,98.29,98.1,100.37,101.44,102.48,101.99,103.46,103.46,101.96,103.15,103.34,103.61,103.34,104.19,105.39,104.04,107.29,105.14,104.87,107.26,106.98,108.11,107.72,108.82,109,108.42,108.14,108.57,107.87,108.67,107.72,109.22,109.22,112,111.79,110.72,111.15,111.54,110.9,112.83,111.73,112.89,112.86,113.2,113.87,114.45,116.72,117.7,117.18,119.17,119.57,120.27,121.16,118.13,118.86,118.95,119.32,118.98,118.86,119.01,119.08,119.11,119.08,119.41,117.51,118.13,119.2,118.98,116.96,115.65,114.88,114.88,116.41,116.5,120.18,122.14,121.83,123.82,124.89,124.65,126.55,124.34,127.68,127.71,127.22,127.43,128.08,127.19,128.72,131.26,133.13,133.01,135.7,138,130.92,134.45,134.97,136.96,137.51,136.65,137.84,139.31,139.31,139.5,140.48,140.85,143.29,143.05,142.59,144.7,145.22,136.99,135.76,137.32,134.66,132.15,132,135.61,132.76,133.56,132.7,135,132.42,128.26,130.71,126.88,126.49,125.57,125.57,128.97,128.93,133.31,135.36,139.01,138.64,138.7,141.21,141.3,142.74,144.46,144.67,143.33,143.23,142.07,145.28,140.97,138.55,135.67,135.03,130.83,130.74,131.11,134.6,134.42,134.14,128.69,131.9,134.05,134.35,136.13,132.03,135.64,132.61,136.1,134.78,133.86,132.61,133.59,134.78,139.22,138.15,138.09,138.09,136.19,136.96,138.46,135.79,139.56,139.77,141.21,144.06,144.34,147.12,147.76,144.76,144.37,146.26,141.86,140.6,149.54,154.99,159.49,159.46,158.73,157.99,157.47,160.44,161.33,161.02,162.98,163.23,165.16,168.52,168.8,169.44,169.41,171.74,172.6,172.63,169.32,171.25,173.58,171.16,172.78,170.58,172.26,173.15,172.47,172.9,174.28,169.87,172.57,174.62,172.75,170.76,177.1,172.96,176.42,180.04,176.61,176.61,177.31,174.34,175.54,162,161.57,158.94,152.39,153.34,156.18,160.13,157.47,158.05,154.53,155.42,157.1,160.87,163.5,162.16,163.17,158.88,159.4,159.4,156.31,158.24,158.36,156.52,162.4,165.28,166.23,167.18,171.22,167.97,163.2,162.89,163.66,163.66,166.87,175.57,175.75,175.75,175.93,176.94,174.16,170.73,174.89,169.41,163.44,164.21,163.14,155.17,147.92,153.86,149.08,140.08,147.21,151.56,151.71,159.09,165.31,168.49,168.49,173.48,171.86,171.68,174.56,180.07,176.48,176.33,174.74,177.68,176.45,183.68,181.94,181.78,188.64,186.68,182.76,184.42,184.57,182,179.12,181.35,186.1,180.53,169.57,179.03,169.75,165.52,170.27,170.27,161.94,165.28,170.12,166.23,160.26,162.34,167.79,168.25,172.78,171.68,174.13,177.16,167.58,156.74,156.43,153.64,149.17,150.46,154.59,151.26,152.08,155.88,154.72,155.27,160.93,161.02,163.66,165.74,170.02,167.91,169.2,165.62,168.92,165.22,151.59,153.09,153.86,154.13,155.45,155.7,155.7,159.28,157.96,155.48,159.95,160.1,162,160.84,156.92,156.61,152.76,155.73,156.09,152.14,150.98,147.95,148.65,148.74,150,146.85,143.02,142.9,138.55,138.67,141.43,139.87,137.17,137.17,139.13,141.24,142.44,143.11,138.4,139.87,141.24,141.79,144.83,147.83,142.9,143.17,142.16,140.57,140.72,144.43,147.89,146.69,148.9,146.88,147.31,149.54,151.5,151.96,153.64,150.52,147.37,147.73,148.13,145.47,145.22,134.02,133.28,133.99,131.63,131.02,130.83,133.96,132.88,131.97,132.09,131.72,131.72,130.5,130.13,123.3,122.01,121.25,119.96,117.54,119.08,119.72,118.49,119.99,119.53,120.61,121.34,119.72,118.13,117.15,117.42,118.34,117.39,119.11,119.17,116.01,114.02,112.03,109.37,105.42,100.4,103.15,102.36,106.43,107.04,103.86,104.99,102.66,102.63,97.4,99.94,99.08,95.28,99.27,100.67,108.24,107.99,105.08,106.77,107.93,106.98,104.96,99.88,102.54,102.82,107.23,108.39,105.39,109.52,107.75,107.75,107.32,110.26,110.23,113.63,111.88,114.15,117.39,108.48,108.48,106.22,103,104.62,104.16,104.72,103.21,99.97,100.03,101.9,96.54,94.61,92.8,88.76,88.76,93.82,96.6,99.14,100.24,102.51,96.57,103.18,105.02,100.77,105.02,106.43,106.49,103.67,103.34,103,105.76,109.34,109.34,105.45,105.05,115.8,119.99,118.49,116.96,121.25,119.66,120.36,119.11,119.78,123.33,122.23,121.8,122.17,124.59,125.08,124.65,119.72,119.72,120.33,119.41,118.89,120.73,121.43,121.19,118.74,117.39,118.06,119.66,119.2,116.56,115.03,115.55,117.91,118.52,118.19,119.2,123.67,122.47,123.61,121.16,126.55,122.05,120.64,121.34,119.2,117.91,121.43,125.93,125.51,129.91,130.5,131.78,131.41,128.63,129.12,130.04,131.63,130.77,133.86,134.38,134.57,134.57,134.08,134.2,136.13,136.1,136.74,135.46,134.94,132.82,133.8,134.6,132,128.75,127.31,125.35,124.92,119.69,122.5,127.07,127.56,130.74,123.55,126.36,123.97,122.29,120.94,120.94,119.44,120.55,121.71,118.46,118.74,123.76,124.28,126.7,127.1,132.09,133.96,127.07,127.53,126.24,124,129.55,130.22,132.3,131.54,129.61,128.54,133.44,136.83,137.51,139.87,136.74,136.77,136.77,134.66,133.04,134.63,136.93,138.64,142.41,141.7,140.88,141.52,147.49,146.39,155.33,156.25,159.64,155.6,155.36,155.14,155.33,151.16,148.41,145.59,139.19,141.86,142.93,146.54,144.37,142.25,147.15,143.02,144.4,142.77,144.21,143.08,143.39,144,138.15,139.65,139.34,140.54,144.86,147.03,147.03,145.77,151.59,154.16,153.4,155.11,153.67,157.87,156.92,157.23,155.91,156.77,159.49,158.24,156.03,158.48,156.64,159,159.68,151.35,152.79,153.15,151.44,151.99,155.79,155.08,150.98,155.66,156.18,158.45,159.03,162,157.87,159.64,158.24,161.18,159.15,154.72,168.62,170.61,174.37,169.99,169.04,166.14,169.81,170.67,171.1,170.91,171.28,171.56,173.27,172.75,174.89,174.4,190.02,190.91,186.59,182.64,172.81,171.28,178.44,176.27,178.48,178.48,177.28,173.61,169.44,171.74,170.97,173.3,173.3,173.36,180.77,184.81,183.31,183.59,186.13,184.87,185.76,189.25,187.02,188.3,188.3,187.72,187.29,186.56,186.9,190.45,187.42,183.37,188.67,188.55,189.74,188.21,189.25,190.91,189.62,193.54,192.44,192.44,193.51,195.62,195.62,189.83,180.8,184.29,183.16,184.48,177.56,182.85,192.93,195.35,193.48,188.95,192.65,197.34,200.15,206.28,204.68,204.68,199.51,206.4,203.31,196.79,187.02,180.22,183.13,174.53,177.95,184.2,177.71,185.3,181.05,176.94,159.43,171.98,160.72,138.12,155.82,124.1,137.35,119.96,123.06,116.32,122.99,138.21,136.96,150.64,137.94,144.83,140.29,132.58,132.39,129.45,141.3,145.62,157.56,151.84,151.84,152.73,160.66,154.23,159.92,162.89,155.02,147.98,159.55,155.85,158.42,156.25,154.38,166.38,152.11,143.57,145.68,149.57,154.62,156.92,164.76,165.37,160.23,157.65,166.66,159.34,166.44,169.84,174.16,168.46,166.53,166.53,168.83,172.69,167.39,172.01,170.51,170.82,177.01,177.99,184.29,183.4,183.07,183.28,169.66,173.15,174.68,179.24,183.71,184.87,186.62,187.6,186.28,183.62,183.65,178.75,180.83,185.09,182.73,186.77,186.77,194.3,190.39,192.19,194.4,191.64,188.33,191.49,190.14,190.88,190.75,195.13,195.38,196.63,194.83,185.61,192.93,190.75,193.66,197.24,196.97,199.05,198.56,198.62,194.76,194.64,199.76,197.37,203.61,199.23,207.04,204.96,203.4,201.68,195.32,190.66,195.16,196.11,195.22,189.93,193.11,188.61,189.5,199.27,188.18,186.65,186.65,170.33,169.01,168.77,168.4,172.87,175.14,172.9,172.5,171.92,175.51,177.25,175.29,176.94,178.29,181.75,182.64,182.03,185.7,178.23,185.55,184.94,187.14,191.67,193.78,198.04,198.07,195.9,194.46,192.9,189.99,190.63,190.17,188.92,186.62,182.21,180.13,175.51,182.18,181.35,184.72,189.31,198.59,214.18,215.95,218.31,212.46,217.88,213.72,222.93,228.05,227.71,231.81,236.53,234.91,246.48,253.98,248.44,248.44,253.09,252.54,258.02,261.15,263.63,272.01,272.93,274.8,268.89,269.11,270.36,270.97,270.88,271.13,267.91,263.59,264.57,262.22,257.29,261.27,261.27,259.86,258.02,266.32,264.24,265.98,274.34,278.11,289.53,292.59,299.94,306.22,300.21,323.94,315.8,315.8,334.42,330.19,330.59,325.57,331.05,323.12,301.84,309.71,296.02,309.89,317.18,305.79,316.11,308.36,325.14,322.66,324.19,345.99,357.32,357.32,362.37,354.29,347.31,365.77,352.82,355.6,376.03,348.84,361.88,374.31,359.77,353.46,331.41,347.37,323.58,349.72,345.01,358.82,349.94,351.75,362.83,367.12,349.91,351.68,365.37,356.34,370.79,366.56,393.88,384.91,388.12,409.06,433.31,433.31,438,427.25,426.03,426.67,425.32,413.35,413.66,410.72,411.54,409.46,400.77,393.72,413.5,403.4,412.92,420.39,418.8,415.46,414.54,406.34,406.77,394.12,398.93,403.34,407.07,381.78,378.29,351.75,367.18,382.21,378.35,372.96,382.12,398.99,393.94,412.06,421,419.17,421.98,422.93,422.93,423.18,425.63,417.58,428.2,425.51,415.98,412.28,419.96,418.92,425.69,424.49,419.41,420.45,401.81,407.38,408.57,414.88,423.33,416.99,431.69,434.54,436.01,422.38,423.03,423.03,418.8,412.95,405.79,413.04,418.86,417.3,415.34,407.84,392.47,393.82,404.07,422.54,420.02,423.85,424,413.04,420.12,421,428.44,434.81,435.27,437.11,435.61,436.77,434.78,422.72,412.8,395.65,397.73,403.21,394.37,389.99,395.59,389.47,402.6,402.45,406.67,405.66,418.1,416.56,413.75,408.63,411.67,415.89,415.89,417.91,408.94,413.35,418.98,426.94,429.09,432.42,441.18,431.11,414.97,413.9,422.84,432.06,434.54,437.05,406.89,392.74,394.15,395.38,383.34,392.13,387.39,391.55,386.47,390.39,388.12,392.56,404.38,402.91,408.08,412.12,410.23,408.27,416.2,415.68,404.16,404.65,416.47,418.4,427.16,432.36,437.08,459.68,469.35,468.34,478.54,460.5,471.22,480.16,478.48,483.34,477.59,486.04,459.37,451.78,455.97,456.25,456.25,438.73,463.01,450.67,464.39,448.53,446.51,451.26,480.37,481.6,467.39,467.64,450.4,452.33,470.48,449.17,447.49,444,463.63,466.38,476.09,476.09,498.22,488.79,492.9,483.71,481.81,489.68,484.87,470.73,478.69,461.76,458.02,466.78,488.52,481.26,511.33,511.33,466.5,438.06,426.06,413.53,426.48,407.2,415.13,398.5,405.54,423.09,424.4,430.99,417.97,415.09,416.81,424.83,441.52,427.95,405.66,403.74,428.17,431.6,417.85,408.3,408.3,398.84,391.49,408.51,415.55,410.9,396.85,407.78,400,385,365.03,380.13,393.82,382.64,378.57,367.82,380.92,399.51,404.13,413.78,410.9,414.82,402.39,424.34,419.66,421.49,433.07,415.8,403.55,390.11,396.33,372.66,365.37,374.77,367.3,355.91,350.77,357.81,347.09,347.09,351.71,358.42,360.96,354.23,345.38,350.49,333.5,333.16,350.98,337.88,345.9,348.44,363.78,347.43,344.46,323.79,328.17,318.19,326.88,342.5,338.27,357.75,340.91,339.07,325.96,336.59,326.36,332.3,352.33,365.83,365.83,359.12,350.46,359.25,351.99,352.11,354.16,344.34,328.35,311.94,294.92,295.84,298.29,274.31,275.05,275.05,291.4,287.63,285.61,298.1,298.87,290.94,281.51,278.57,264.15,264.15,263.32,265.03,277.86,279.21,271.34,271.68,272.75,280.68,289.25,285.18,300.77,313.01,317.94,311.3,309.25,302.85,316.78,321.98,324.49,325.78,321.46,333.77,340.05,335.64,330.16,305.14,321.65,323.12,337.97,336.13,332.18,324.56,331.51,320.36,308.67,312.09,310.72,321.49,302.51,295.59,289.41,288.03,281.11,279.36,279.36,276.45,281.51,287.17,295.5,294.86,276.76,277.53,272.26,272.11,274.71,269.81,266.66,260.38,258.08,253.95,257.65,263.32,258.48,250.86,264.08,273.76,273.18,269.81,252.91,242.47,233.62,232.73,243.17,229.09,227.83,230.34,236.56,240.85,252.36,260.07,268,269.87,264.97,274.71,270.33,274.92,268.71,264.24,280.77,291,298.41,288.98,320.85,338.43,329.49,338.21,319.11,319.81,320.58,321.92,327.74,329.67,329.67,324,316.81,316.14,335.58,327.65,326.73,325.87,320.61,324.89,332.55,328.66,334.87,342.53,335.7,320.15,320.67,318.4,316.9,324.25,298.84,297.67,297.67,291.92,288.52,297.43,298.16,298.16,296.17,304.07,299.82,319.26,326.06,330.8,336.99,337.42,336.71,336.71,335,335.88,325.05,335.73,349.54,345.96,348.9,353.89,344.46,331.29,341.37,364.39,380.47,367.36,360.35,369.01,355.02,355.42,351.41,356.8,362.65,365.77,353.31,353.46,353.46,340.72,338.06,345.71,340.81,343.14,355.63,359.03,362.68,364.24,362.95,356.31,363.29,358.36,350.24,354.68,368.46,362.77,376.09,375.38,379.79,368.65,363.93,375.93,365.98,363.96,356.4,366.96,373.88,376.09,374.53,367.79,359.22,350.43,350.43,356.71,356.34,346.48,347.43,345.68,342.28,340.69,337.84,350.24,347.4,347.86,338.67,337.75,341.95,346.08,345.84,343.42,346.88,344.3,355.36,354.41,348.56,353.37,353.52,355.45,370.82,370.24,384.87,397.8,388.7,387.48,381.17,372.72,399.48,416.6,416.6,418.16,408.14,412.83,412.22,409.46,410.1,413.38,417.02,416.78,428.69,434.14,432.24,429,425.38,425.38,424.13,418.46,425.35,416.63,428.05,448.71,441,441.61,442.56,445.41,445.41,435.58,429.82,427.34,430.37,421.19,425.26,436.77,437.05,445.5,442.47,434.11,410.41,417.64,423.61,428.84,425.66,447.46,465.19,464.15,467.33,451.1,452.57,445.99,460.44,453.18,444.46,442.77,425.08,434.45,428.9,423.3,421.28,436.8,455.51,452.69,453.15,436.37,442.01,445.25,459.22,462.19,467.73,471.49,471.49,470.33,469.01,453.86,451.71,449.2,440.81,442.68,442.65,423.3,429.49,421.65,419.38,413.93,416.93,418.22,410.53,413.53,423.21,423.91,427.16,418.62,426.52,426.45,429.55,429.12,432.95,435.33,443.97,432.15,431.72,436.99,433.1,411.6,410.66,410.99,413.04,398.38,400.61,402.02,401.19,405.24,414.24,424.1,427.89,429.76,433.99,441.61,438.36,461.36,458.48,471.77,475.72,474,454.96,467.15,456.98,457.69,457.69,460.32,461.76,453.34,457.32,458.6,464.15,453.98,447.49,443.05,454.35,452.3,475.02,481.38,480.68,495.22,495.87,491,497.03,480.47,494.15,496.17,496.17,503,502.79,499.45,496.23,472.66,463.72,457.16,456.22,464.05,462.43,458.7,465.25,463.1,463.1,470.79,469.6,490.94,514.21,515.31,511.48,533.19,528.57,511.02,515.86,509,503.06,511.24,514.94,523.85,516.53,523.27,532.42,569.01,568.1,552.08,570.09,574.59,611.05,611.05,579.12,582.76,611.54,603.67,623.24,621.13,604.84,617.33,643.75,641.43,635,649.63,650.98,629.39,616.56,627.5,614.08,614.67,608.24,614.61,616.47,627.86,645.44,643.75,638.27,632.79,636.86,631.45,631.45,638.98,631.08,634.97,622.75,636.41,640.05,644.24,640.69,652.11,636.44,629.76,641.4,612.03,594.98,581.05,580.1,591.67,600.31,604.72,622.72,628.48,608.24,593.97,605.97,624.89,639.5,634.78,634.91,631.75,642.16,632.67,642.44,665.92,655.33,649.36,673.45,672.99,667.94,667.33,676.33,676.33,677.65,670.7,663.01,658.54,655.88,649.79,683.93,678.97,678.9,698.59,704.13,727.65,727.34,725.75,743.6,758.82,758.82,734.81,720.79,703.74,717.3,710.87,711.97,722.57,726.91,737.48,744.98,744.98,742.77,754.1,769.96,780.68,738.7,745.25,751.84,752.73,673.82,666.41,643.78,684.23,672.54,632.36,619.47,632.18,629.42,602.39,649.72,601.04,556.67,556.92,561.27,546.57,583.44,585.36,591.21,614.82,617.36,648.59,636.56,645.87,631.23,640.29,612.98,620.55,600.83,599.42,590.6,590.88,603.98,603.98,561.45,558.42,551.87,535.06,543.63,545.16,569.32,560.96,577.07,574.34,577.43,569.93,602.3,588.36,594.12,602.51,604.13,641.79,627.43,618.65,603.8,615.89,611.11,618.4,612.77,615.06,627.86,624.49,627.86,654.9,584.87,565.19,561.05,570.61,564.79,560.32,559.4,562.61,571.1,567.48,582.12,567.36,555.97,561.48,556.71,570.97,574.16,594.27,587.97,577.34,571.37,559.68,569.5,517.09,522.75,518.4,522.01,538.12,535.46,534.45,530.31,524.56,524.56,534.94,561.15,560.81,554.68,526.73,529.76,526.21,514.91,523.97,517.7,518.52,518.71,521.56,506.58,494.3,500.89,512.74,515.52,515.52,513.01,510.81,501.04,497.95,501.75,520.7,543.42,544.46,541.92,541.92,525.57,523.15,531.69,546.17,570.97,588.03,588.03,590.54,598.62,583.89,571.8,534.51,529.24,536.68,556.4,552.2,547.46,546.72,553.18,559.71,551.13,562.34,560.93,553.86,564.21,518.06,518.06,526.64,532.95,538.92,526.58,516.14,506.86,515.95,479.61,483.99,465.8,468.06,475.57,463.99,476.67,459.25,450.06,456.4,459.12,476.61,476,470.02,472.93,472.69,465.77,474.43,470.42,461.36,452.17,444.15,444.34,445.99,452.39,414.91,388.7,406.77,394.86,458.45,423.27,443.78,442.53,445.35,423.12,420.88,420.88,415.06,423.45,439.62,459.8,464.02,461.7,457.9,461.45,456.09,474.89,473.39,468.55,477.07,477.65,476.45,514.36,529.79,533.19,535.06,506.95,508.08,507.44,496.72,491.49,482.27,482.27,495.5,494.76,488.3,479.94,481.54,495.22,495.81,502.73,510.53,519.87,532.06,529.06,535.82,522.32,540.57,533.04,529.21,529.21,518.86,526.52,551.68,560.53,561.91,560.96,560.53,562.65,581.78,584.97,584.97,584.14,597.03,598.25,606.34,606.03,603.49,610.2,596.48,589.47,583.1,589.74,572.99,572.6,576,568.55,582.58,576.88,579.88,551.32,551.1,559.77,548.53,545.44,560.78,566.04,564.54,577.01,581.84,576.36,495.28,500.7,496.69,492.84,489.41,497.52,495.99,503.7,503.34,506.03,492.22,492.22,482.46,478.41,484.51,498.32,496.17,500.61,500.37,520.97,513.78,523.36,531.35,545.41,581.02,582.06,613.96,615.03,616.78,611.15,624.37,627.53,626.88,666.69,684.6,666.04,685.58,647.76,665.98,674.53,642.84,672.01,668.06,696.82,697.24,688.89,698.5,691.98,675.32,699.54,700.4,708.3,697,721.83,712.03,713.72,727.83,704.81,737.57,715.03,704.44,719.78,700.15,706.46,683.5,692.01,700.28,689.28,719.93,674.31,685.88,707.01,742.38,765.37,765.37,772.35,780.01,812.4,822.5,824.98,820.58,821.07,817.94,842.47,827.04,793.66,799.97,792.53,760.17,776.18,785.09,793.05,796.79,798.47,798.47,801.9,805.42,795.99,786.86,823.24,870.55,906.34,894.67,862.34,922.17,940.72,933.47,924.34,976.97,1001.26,1001.26,974.37,995.84,976.09,987.08,978.14,1018.71,1031.08,1045.13,986.9,1005.51,975.72,911.21,930.77,987.48,1012.16,1007.56,1040.66,1005.48,1086.68,1086.68,1099.6,1130.74,1132.36,1149.36,1143.75,1157.16,1209.28,1150.4,1139.93,1139.56,1075.69,1095.41,1061.02,994.3,1037.78,1059.03,1074.92,1032.67,1045.71,1059.95,1079.18,1070.02,1093.72,1093.26,1107.75,1145.1,1130.86,1036.59,1032.36,989.34,1046.51,1083.28,1066.96,1066.96,1079.67,1084.84,1181.02,1218.03,1223.18,1211.67,1211.39,1207.16,1193.82,1215.37,1199.08,1207.38,1235.4,1236.71,1276.91,1239.62,1166.9,1171.43,1207.87,1191.3,1198.35,1257.87,1312.37,1257.32,1333.25,1358.3,1320.27,1336.83,1348.93,1336.86,1266.29,1245.9,1306.95,1308.51,1323.21,1323.21,1392.8,1372.47,1376.85,1378.02,1402.85,1500.46,1533.28,1536.13,1387.05,1506.95,1528.51,1521.77,1692.1,1736.83,1793.57,1739.83,1815.43,1889.5,1889.5,1960.13,1793.88,1803.34,2045.32,1919.29,2126.88,2213.72,1992.99,1846.42,1846.42,1815.03,1697.8,1746.79,1802.39,1844.76,1761.76,1823.94,1774.13,1717.48,1621.74,1609.61,1728.57,1696.02,1723.21,1641.92,1582.64,1458.85,1336.34,1536.34,1554.41,1586.68,1673.67,1635.76,1615.06,1650.77,1598.65,1609.34,1678.35,1636.68,1552.91,1639.04,1574.8,1519.2,1519.32,1507.41,1482.52,1469.81,1468.95,1476.91,1413.56,1403.52,1352.88,1342.5,1334.69,1392.25,1392.25,1447.61,1435.55,1390.11,1397.7,1298.87,1289.56,1271.83,1278.02,1361.21,1421.43,1446.6,1452.48,1452.08,1485,1490.39,1567.7,1565.77,1620.64,1653.52,1660.38,1623.61,1594.15,1560.23,1552.45,1523.36,1421.43,1367.51,1316.63,1253.18,1264.88,1239.99,1252.11,1149.97,1155.05,1186.74,1212.28,1273.73,1291.06,1194.4,1146.75,1169.38,1131.05,977.5,1018.74,1134.57,1140.63,1209.68,1166.41,1134.42,1072.41,1069.29,1078.69,1037.75,926.61,1062.06,991.3,952.79,952.79,986.04,1015.4,1058.05,1014.18,1053.52,984.69,955.48,968.71,998.1,909.06,948.78,910.2,888.33,933.56,999.91,1005.08,972.9,918.4,925.05,910.96,910.96,930.77],"테슬라":[null,100,99.54,99.54,101.08,105.73,105.62,106.68,107.73,107.08,107.01,106.95,110.75,110.75,109.74,111.03,113.55,114,115.95,118.6,118.53,117.62,117.83,116.75,117.35,116.1,117.17,117.07,120.07,119.94,122.08,125.4,125.41,130.71,130.88,130.31,125.28,126.81,126.81,129.21,127.4,119.24,119.71,114.7,116.45,116.46,116.68,117.18,117.02,115.8,114.99,114.08,113.51,114.67,120.18,119.12,122.07,121.81,122,116.77,118.79,118.68,122.58,125.87,129.24,129.21,129.46,129.63,139.05,141.47,137.41,139.14,140.93,145.51,143.8,138.27,141.61,141.61,140.41,139.86,142.31,140.91,142.35,143.48,146.17,144.48,143.76,146.3,150.38,148.54,144.88,137.63,143.63,143.09,149.65,151.49,150.5,151.3,147.14,147.67,142.59,145.83,144.79,144.56,141.54,144.5,147.58,151.45,151.45,156.09,158.85,158.55,158.31,161.78,164.36,167.53,172.35,166.44,167.23,175.12,177.32,174.84,173,172.26,173.39,175.33,178.22,178.61,175.84,168.8,172.93,168.04,168.44,164.25,164.25,152.36,143.86,145.9,147.22,152.42,153.49,150.65,152.68,148.86,152.9,151.51,153.68,152.97,159.55,158.19,160.17,155.79,156.08,150.68,148.86,151.8,161.68,166.25,165.44,170.12,169.34,165.55,166.7,169.46,168.78,169.05,163.93,161.85,157.38,159,164.32,164.4,162.13,161.01,161.8,164.51,165.78,165.55,165.55,162.84,160.49,163.32,159.96,169.41,168.97,170.59,175.91,176.92,179.34,174.73,174.17,170.71,163.54,160.7,160.82,158.83,158.19,158.89,159.09,162.17,165.37,165.52,166.24,159.74,165.64,165.18,165.68,165.63,163.31,165.71,167.53,163.88,160.75,156.99,157.14,151.78,151.93,149.46,149.1,154.43,149.56,139.4,142.58,141.04,142.56,141.79,141.14,141.14,146.92,143.8,145.01,145.57,146.75,143.81,148.04,145.61,145.61,146.99,147.57,147.92,143.26,143.87,142.78,142.17,141.47,145.92,144.98,146.79,153.21,158.86,157.92,157.39,159.98,157.85,154.23,153.24,154.49,151.48,151.48,147.8,145.16,146.9,145.03,149.31,147.78,146.55,147.47,156.7,155.44,155.95,157.42,156.61,156.61,158.4,161.71,160.5,163.04,163.76,164.33,161.12,157.28,159.7,162.81,161.09,165.04,162.68,160.12,155.18,155.57,160.7,146.84,144.6,147.07,150.76,150.14,155.61,156.27,156.27,155.94,155.25,161.25,163.99,166.49,163.49,159.8,154.15,156.1,155.28,152.88,154.79,153.3,152.4,160.94,159.23,152.15,151.67,149.69,146.06,144.66,147.44,143.98,140.46,141.69,130.04,120.08,123.97,123.97,117.61,124.62,133.66,142.41,139.42,134.93,141.93,140.18,136.99,139.9,135.65,134.01,136.65,139.78,135.2,132,132.04,130.75,132.98,136.99,136.9,139.71,140.28,132.5,136.99,141.03,140.66,142.93,142.08,140.24,136,132.37,133.45,132.54,128.95,132.52,128.1,129.99,129.43,129.89,129.89,132.18,135.89,132.63,135.93,138.22,135.61,148.83,147.24,147.97,154.7,159.67,160.6,166.63,166.84,172.74,164.22,168.73,161.87,155.41,155.12,159.31,160.47,163,159.75,156.08,144.8,144.8,144.01,143.89,148.37,150.21,148.57,147.53,148.53,144.45,150.31,150.85,149.17,146.07,141.23,138.55,143.81,142.84,138.43,135.16,138.88,140.13,162.82,162.18,159.3,176.81,172.51,164.17,165.59,166.02,161.93,157.77,156.26,142.3,143.67,149.94,149.82,149.11,150.37,148.72,145.27,142.08,141.21,140.52,140.52,134.6,130.77,130.87,122.62,132.99,130.17,135.34,134.83,137.51,137.34,132.74,139.29,138.96,139.32,139.59,140.2,144.21,143.25,123.33,144.73,140.22,137.32,131.28,122.02,116.71,122.41,119.66,117.49,120.54,120.92,128.84,126.6,122.93,121.11,121.55,137.01,134.39,146.66,154.14,155.98,153.67,157.13,160.37,161.36,159.03,158.87,162.18,163.69,163.27,154.31,157.78,160.24,162.31,165.04,164.65,161.86,157.53,157.53,151.77,161.17,160.2,162.04,158.92,163.26,166.99,167.55,167.55,169.12,166.75,170.09,170.84,170.77,175.51,170.35,162.3,156.99,155.1,146.91,148.95,137.6,137.6,151.9,147.26,155.52,155.02,144.46,139.91,147.98,156.03,156.21,157.69,160.69,161.76,155.77,160.44,161.19,161.78,140.8,140.8,139.24,133.96,135.79,138.36,138.06,138.56,143.83,143.01,145.43,145.75,149.69,147.76,143.24,142.44,145.72,145.24,143.55,141.5,143.41,143.41,142.37,140.94,135.66,137.28,139.17,138.75,146.61,149,137.32,132.92,128.81,128.68,128.84,132.36,135.51,131.99,134.6,135.07,128.3,125.53,124.59,127.45,127.64,123.22,121.31,124.73,128.02,129.78,130.36,134.7,133.17,135.93,124.73,128.08,127.26,126.84,128.59,125.03,124.7,124.08,127.33,126.34,127.29,127.29,122.39,122.93,120.49,115.35,109.53,112.48,111.18,109,113.7,118.8,118.94,115.08,114.05,112.72,111.57,105.74,108.21,108.04,106.36,98.3,95.66,95.53,89.78,91.06,88.8,88.8,87.9,88.44,87.67,86.25,83.37,90.18,91.57,95.93,95.26,99.16,101.13,97.48,99.64,100.11,104.82,104.69,105.47,102.3,103.34,104.17,102.37,102.14,103.8,104.09,105.82,104.6,109.42,109.42,108.58,107.29,107.16,111.29,111.14,114.16,118.08,117.56,118.72,118.1,120.26,119.1,121.19,123.38,106.59,106.22,109.82,112.85,112.54,108.93,109.16,106.35,107.49,108.73,111,109.47,106.68,109.47,102.3,100.45,102.45,105.66,105.21,102.86,103.48,98.47,100.15,99.72,100.42,103.27,105.09,105.09,104.81,102.79,106.94,105.95,107.97,109.72,115.1,114.53,114.22,113.1,114.03,113.42,114.87,112.08,112.37,103.97,106.53,112.99,112.79,112.2,113.98,113.25,108.55,107.8,110.73,111.82,113.9,114,115.47,119.69,120.13,120.99,122.03,119.69,118.08,119.05,118.63,139.59,152.85,152.65,147.3,146.73,146.69,145.94,147.88,147.76,152.12,156.3,157.04,160.75,163,161.22,162.73,164.04,163.03,167.47,164.07,165.28,155.13,156.67,153.21,154.32,154.32,153.69,155.99,156.61,155.13,153.89,156.46,158.16,162.49,164.29,167.54,166.94,177.71,176.54,183.13,188.21,188.93,195.28,198.09,198.09,200.74,200.48,193.17,194.86,200.42,206.36,210.33,218.49,229.24,224.21,222.73,244.48,250.57,241.52,239.19,237.8,237.8,254.89,265.31,266.54,263.1,259.93,264.07,270.63,298.5,303.04,363.33,413.2,342.23,348.87,348.46,359.27,360.71,357.41,374.51,372.66,372.66,399.85,427.34,418.95,419.69,388.39,372.61,362.77,316.28,311.16,346.39,347.27,349.12,337.5,327.69,283.21,300.6,295.43,261.11,254.62,207.32,200.39,168.26,199.2,199.15,202.3,235.23,251.19,246.02,239.59,233.9,244.08,224.32,211.7,223.59,240.47,254.08,255.65,266.91,266.91,303.22,330.67,339.96,347.13,351.17,347.66,319.88,341.02,328.69,337.78,372.07,358.26,372.89,364.21,326.68,354.57,357.84,364.53,363.35,381.69,377.91,377.03,368.44,374.2,372.26,379,376.38,379.9,385.5,380.51,380.51,381.44,382.07,375.35,388.95,418.34,410.64,411.29,402.64,412.55,442.48,438.17,477.48,453.16,435.66,461.57,457.49,461.99,467.65,466.23,463.16,466.64,447.57,459.28,447.06,470.16,502.99,521.53,563.01,563.01,638.9,647.41,636.24,649.47,719.51,697.34,706.54,720.15,699.01,699.11,765.33,730.56,741.72,704.8,660.05,717.16,687.76,698.3,692.89,666.46,691.73,692.66,691.74,693.86,676.69,660.78,640.2,724.22,755.08,768.92,855.06,879.02,875.04,932.47,954.9,938.23,942.49,1002.97,1042.83,1031.02,1160.61,1106.41,1041.95,947.92,974.29,974.29,769.07,853.08,864.87,868.08,977.32,1047.51,1028.88,986.19,1029.79,1046.65,988.05,885.88,903.18,948.71,980.99,976.03,999.18,1043.79,966.76,991.43,964.18,990.54,991.99,1010.81,1030.14,1040.27,1074.39,1045.46,1024.01,1003.42,982.72,984.35,991.69,979.67,978.85,989.1,945.64,956.84,903.76,932.81,987.28,980.48,1020.33,1001.37,981.13,955.75,971.52,959.01,951.42,950.46,1028.53,1133.41,1162.82,1140.33,1215.41,1293.51,1336.87,1336.87,1364.26,1321.97,1361.93,1324.81,1382.01,1395.19,1494.69,1513.6,1407.86,1460.48,1420.7,1490.19,1474.87,1450.46,1527.62,1618.69,1513.55,1491.38,1504.52,1541.29,1541.29,1545.77,1551.12,1618.18,1643.54,1699.67,1712.11,1760.71,1900.6,2049.61,1889.3,1978.39,1989.96,1968.05,1924.17,1924.17,1967,1980.74,1968.02,1971.86,2051.43,2056.76,2012.67,1945.76,1848.17,1955.96,2032.77,1990.61,1979.67,1984.88,2010.95,1978.43,1874.46,1890.4,1900.78,1900.78,1854.43,1858.93,1833.85,1819.68,1664.1,1627.63,1728.2,1588.92,1573.27,1673.26,1598.75,1521.33,1447.36,1392.65,1311.25,1568.8,1555.94,1629.4,1615.73,1648.83,1576.49,1634.55,1521.24,1525.22,1560.46,1542.2,1467.93,1491.5,1441.01,1423.72,1480.39,1555.64,1541.25,1541.25,1609.49,1610.82,1562.72,1592.6,1576.81,1634.94,1775.48,1705.4,1720.82,1722.98,1664.41,1674.56,1733.09,1676.19,1698.81,1719.3,1641.37,1617.29,1576.77,1652.32,1595.16,1568.85,1562.65,1545.42,1565.98,1465.06,1437.49,1373.88,1331.49,1373.53,1343.46,1345.89,1312.33,1366.64,1352.9,1412.43,1408.35,1441.98,1469.28,1456.17,1456.17,1453.09,1409.35,1334.17,1395.22,1409.38,1405.79,1394.59,1421,1420.46,1438.63,1395.94,1408.77,1436.09,1451.72,1445.94,1452.65,1529.18,1583.33,1564.82,1604.06,1585.52,1583.05,1578.91,1581.19,1581.19,1536.19,1501.42,1520.43,1530.07,1597.03,1557.06,1521.75,1515.28,1500.42,1505.08,1538.34,1526.2,1512.16,1498.46,1531.63,1501.72,1506.85,1577.58,1600.52,1652.86,1653.02,1655.77,1664.41,1628.24,1662.38,1653.6,1648.55,1682.15,1670.32,1598.12,1550.47,1604.69,1568.54,1584.36,1645.01,1650.11,1656.42,1633.04,1658.1,1702.32,1713.53,1709.73,1705.77,1708.52,1708.52,1753.59,1755.8,1758.11,1714.81,1730.48,1733.95,1760.36,1763.07,1768.89,1700.6,1722.05,1751.3,1755.26,1803.59,1843.12,1810.97,1819.71,1806.13,1805.52,1820.22,1818.03,1823.06,1848.36,1829.44,1844.47,1876.56,1889.04,1905.91,1963.46,2026.53,2012.93,2016.49,2082.17,2118.69,2386.95,2371.97,2417.23,2508.48,2594.56,2814.86,2729.64,2827.14,2864.52,2846.31,2708.54,2383.78,2487.31,2476.97,2406.88,2360.23,2456.52,2536.36,2553.52,2648.27,2694.41,2582.98,2599.22,2599.22,2519.84,2648.1,2666.2,2550.31,2526.09,2363.91,2350.03,2449.58,2489.66,2337.9,2368.71,2250.82,2232.42,2273.13,2158.84,2172,2096,2185.88,2349.71,2485.09,2485.09,2547.84,2535.1,2529.79,2492.87,2461.29,2794.35,2677.45,2534.28,2479.74,2391.84,2464.41,2479.04,2576.44,2402.55,2444.59,2444.59,2400.11,2318.92,2320.36,2198.39,2166.01,2139,2183.27,1931.01,1971.19,2181.67,2168.93,2109.33,2075.51,2150.46,2113.24,2147.38,2170.67,2106.74,2002.98,2039.69,2148.38,2150.62,2041.06,1995.95,1995.95,1913.38,1779.49,1865.03,1886.23,2027.27,2013.16,2049.31,1954.75,1952.42,1873.91,1920.07,2000.58,1952.44,1852.41,1784.91,1867.64,1956.94,2030,2108.7,2145.43,2315.03,2326.98,2361.47,2353.83,2542.95,2560.95,2547.96,2509.78,2526.06,2667.81,2541.6,2435.63,2462.41,2388.42,2272.99,2298.65,2381.15,2294.11,2294.11,2339.04,2394.61,2275.95,2349.5,2340.81,2324.44,2041.22,2053.08,2043.76,2028.04,2102.99,2117.69,2218.7,2033.91,2016.14,1833.22,1863.33,1709.52,1695.55,1792.41,1687.09,1773.83,1653.18,1652.27,1546.25,1571.87,1463.01,1534.38,1648.34,1769.21,1769.21,1766.02,1724.36,1805.01,1638.6,1664.9,1669.14,1689.96,1674.86,1622.62,1507.38,1543.39,1628,1488.96,1514.53,1514.53,1656.21,1649.57,1642.47,1716.79,1711.29,1625.65,1596.49,1568.43,1587.92,1587.92,1628.47,1619.15,1708.66,1752.12,1637.39,1628.49,1656.23,1665.13,1677.38,1680.73,1715.55,1729.32,1898.45,1902.2,1875.58,1808.69,1920.21,1962.69,2076.23,2077.11,2100.24,2147.82,2156.47,2013.49,2029.23,1979.69,2056.71,2002.72,2096.35,2161.26,2142,2124.07,2116.2,2072.85,2025.67,2071.36,2075.86,2068.68,2012.93,1990.08,1940.33,1925.73,1936.56,1888,1888,1917.41,1982.25,2021.1,2093.91,2127.03,2041.15,2114.38,2122.34,2119.55,2159.52,2157.14,2101.73,2016.42,1923.77,1928.52,1976.94,2010.97,1874.02,1853.34,1693.68,1742.87,1682.57,1663.85,1558.62,1557.85,1512.72,1517.89,1549.19,1432.29,1532.63,1538.5,1551.43,1448.3,1498.32,1476.03,1554.08,1569.59,1572.74,1596.7,1589.85,1591.81,1502.1,1504.4,1449.62,1377.03,1336.64,1240.85,1332.59,1369.27,1334.2,1358.44,1306.04,1279.84,1259.01,1172.93,1187.19,1280.04,1280.04,1277.67,1278.09,1263.49,1360.4,1360.4,1361.51,1274.8,1256.43,1216.04,1211.85,1251.05,1172.58,1124.58,1095.58,1101.66,1049.68,1047.16,962.83,961.22,875.84,860.47,860.47,762.3,787.52,851.17,860.68,860.68,755.31,794.02,770.96,789.97,836.85,830.42,860.96,863.33,855.23,855.23,918.74,899.8,888.56,932.22,1004.4,1005.38,1009.15,1119.83,1243.01,1164.48,1210.31,1267.54,1315.47,1327.42,1360.82,1375.14,1406.44,1448.57,1375.7,1359.98,1462.06,1496.93,1411.68,1455.49,1455.49,1379.05,1403.44,1411.89,1375.63,1450.74,1437.33,1416.78,1333.85,1381.99,1354.18,1311.56,1271.66,1208.22,1211.85,1219.12,1280.46,1260.83,1286.54,1258.59,1280.39,1380.52,1335.59,1343.07,1330.42,1340.2,1321.9,1354.67,1364.45,1449.55,1360.89,1345.58,1296.25,1293.04,1293.04,1289.2,1305.13,1261.46,1298.91,1292.62,1306.88,1287.8,1261.81,1138.83,1153.44,1135.76,1122.62,1074.27,1119.27,1148.06,1130.73,1120.11,1122.21,1126.33,1188.23,1200.32,1181.88,1177.61,1202.35,1173.7,1162.31,1163.5,1214.78,1235.96,1258.66,1319.66,1298,1277.95,1288.92,1349.71,1349.71,1405.53,1424.89,1449.97,1495.04,1520.47,1546.32,1569.1,1641,1707.66,1745.6,1807.64,1794.23,1788.01,1820.43,1820.43,1917.62,1812.88,1848.87,1792.9,1684.25,1748.25,1790.39,1799.19,1829.02,1955.14,1955.14,1973.73,1932.22,1917.48,1883.8,1885.06,1900.43,1941.73,1966.04,2028.93,2049.61,2035.08,1836.92,1816.8,1879.96,1853.55,1847.05,1786.68,1861.65,1868.57,1824.13,1775.5,1811.91,1773.76,1756.92,1744.69,1692.22,1714.23,1695.43,1675.24,1627.73,1576.3,1531.72,1505.66,1615.99,1629.33,1654.97,1607.32,1667.06,1668.67,1796.95,1795,1803.24,1711.92,1711.92,1792.13,1760.2,1757.2,1736.31,1911.54,1868.92,1895.61,1928.73,1917.2,1853.55,1862.07,1834.75,1786.61,1711.01,1725.75,1705.7,1680.41,1721.49,1748.32,1757.97,1722.54,1824.76,1817.01,1820.36,1814.35,1841.95,1837.55,1808.76,1754.61,1774.18,1780.67,1695.64,1537.94,1481.2,1481.83,1512.86,1484.21,1437.67,1448.43,1378.98,1403.3,1436.98,1526.76,1536.89,1532.07,1552.4,1551.91,1467.16,1499.79,1563.09,1658.82,1696.76,1632.13,1637.09,1646.17,1685.3,1636.46,1636.46,1645.12,1649.52,1723.87,1705.84,1677.47,1668.74,1646.03,1667.97,1672.51,1695.36,1703.75,1675.1,1656.02,1671.95,1754.12,1771.24,1761.32,1797.23,1726.8,1778.23,1764.53,1764.53,1792.97,1826.72,1769,1736.17,1735.75,1666.08,1662.45,1659.38,1680.06,1641.7,1634.57,1587.62,1529.42,1529.42,1536.54,1506.08,1480.44,1482.6,1458.92,1461.29,1452.14,1276.06,1280.39,1334.06,1338.67,1308.62,1319.59,1312.95,1265.09,1293.32,1310.65,1324.48,1352.5,1314.49,1285.77,1318.54,1400.57,1397.08,1397.08,1353.83,1360.89,1379.33,1341.32,1393.24,1395.54,1411.68,1410.56,1415.87,1314.56,1262.86,1233.51,1248.25,1225.13,1242.1,1240.5,1184.18,1135.41,1142.89,1214.37,1197.04,1227.36,1207.52,1193.61,1206.19,1241.41,1256.5,1228.27,1228.27,1224.29,1164.27,1176.5,1195.57,1152.18,1208.64,1235.89,1200.11,1219.96,1195.15,1128.28,1097.75,1086.15,1047.58,1027.46,992.52,1010.9,1132.83,1189.07,1175.87,1355.86,1280.6,1257.62,1257.76,1266,1290.94,1242.38,1220.79,1201.58,1177.12,1201.02,1240.57,1215.69,1221.63,1239.94,1222.4,1303.8,1258.45,1213.95,1252.38,1252.38,1234.98,1231.06,1249.23,1244.27,1231.76,1221.14,1222.75,1243.29,1240.08,1214.3,1192.43,1238.75,1274.94,1243.78,1309.67,1291.64,1291.64,1268.66,1278.72,1275.71,1309.04,1372.07,1379.4,1382.62,1466.32,1615.85,1721.56,1721.56,1757.41,1767.33,1832.94,1839.44,1684.11,1734.42,1765.23,1792.62,1736.31,1741.41,1671.32,1757.34,1721.49,1509.15,1538.92,1535.77,1621.72,1555.48,1621.51,1515.23,1451.02,1389.6,1401.9,1339.85,1389.32,1397.43,1379.89,1452.14,1407.07,1496.23,1510.06,1556.18,1544.86,1560.02,1471.91,1539.41,1489.73,1461.78,1437.6,1441.31,1496.02,1496.02,1471.49,1533.05,1608.23,1472.4,1511.11,1580.28,1593.98,1605.72,1609.07,1584.54,1592.16,1587.48,1704.3,1664.69,1746.79,1776.62,1795.84,1776.27,1819.87,1828.05,1802.82,1739.94,1681.53,1747.34,1682.71,1708.36,1684.25,1668.32,1521.8,1531.3,1534.17,1546.46,1543.39,1542.06,1529.14,1522.99,1492.8,1820.01,1880.87,1834.2,1813.3,1799.54,1745.74,1739.66,1696.76,1756.85,2016,2074.55,2244.41,2445.5,2295.21,2307.43,2174.26,2240.92,2366.82,2417.55,2389.81,2373.11,2463.39,2365.78,2363.26,2325.95,2325.95,2411.68,2495.04,2455.42,2500.91,2581.68,2719.54,2723.52,2801.77,2967.93,2921.32,3048,3235.19,3352.85,3075.25,3047.58,2942.01,3008.66,3230.02,3230.02,3173.07,3016.07,2916.5,2821.69,2650.08,2867.8,2872.07,2755.45,2759.5,2759.5,2758.1,2817.98,2769.42,2992.03,2891.42,2980.02,2980.02,2963.04,2900.43,2881.36,2840.83,2774.94,2781.51,2718.7,2796.81,2827,2680.83,2740.43,2642.33,2615.43,2526.69,2450.6,2295.28,2351.24,2487,2486.31,2486.31,2474.22,2519.28,2476.24,2360.26,2309.46,2115.71,2031.86,1970.03,2047.09,1988.89,1900.78,1950.11,1840.76,1835.31,1552.19,1611.1,1733.44,1681.67,1746.65,1663.01,1574.27,1647.99,1650.78,1737.77,1945.15,2013.28,1900.92,1908.4,1841.46,1810.79,1875.77,1975.68,1867.52,1672.93,1630.03,1550.17,1901.9,1763.55,1762.93,1763.21,1775.5,1687.74,1686.49,1686.49,1589.58,1662.73,1751.96,1813.23,1990.99,1997.48,2040.46,1971.49,1960.03,2006.78,1958.22,1923.91,1929.99,1990.08,2083.99,2224.57,2334.2,2429.29,2395.33,2445.36,2390.23,2402.32,2338.04,2382.9,2371.02,2371.02,2535.56,2493.71,2504.4,2420.77,2394.42,2405.46,2320.08,1989.24,2062.19,2156.09,2278.44,2280.81,2229.67,2272.99,2299.68,2210.38,2250.21,2250.21,2250.98,2436.28,2378.91,2288.64,2276.27,2261.25,2219.54,2101.1,2205.49,2203.4,2203.4,2053.8,2080.84,2067.36,2165.11,2190.54,2214.23,2171.46,2247.55,2231.76,2303.31,2295.21,2320.5,2323.64,2133.17,2208.36,2274.94,2244.27,2229.18,2153.93,2114.52,2160.84,2157.07,2235.26,2251.75,2303.31,2368.85,2381.5,2371.3,2344.75,2309.67,2341.81,2300.94,2263.14,2236.65,2375.7,2421.74,2457.17,2442.71,2417.41,2332.8,2332.8,2301.29,2334.33,2365.36,2451.37,2420.35,2424.33,2430.06,2576.93,2766.49,2865.01,2945.92,2975.54,2912.59,2977.01,3033.89,2975.48,3093.84,2958.29,3077.14,3096.77,3107.32,3210.31,3046.39,3003.28,3166.92,3026.06,3065.19,3043.18,2889.11,3045.7,2999.16,3040.46,2995.74,3069.52,3126.26,3092.51,3067.15,3137.09,3030.46,3161.12,3217.93,3224.64,3075.04,3190.05,3272.57,3104.11,3228.55,3115.64,3001.12,3110.89,3071.69,3008.66,2808.76,2825.25,2857.18,2803.59,2822.74,2761.53,2732.6,2919.09,2930.41,2980.58,2980.58,3005.66,3005.45,2999.16,3121.44,3175.87,3179.15,3071.41,3110.47,3154.35,3122.48,3206.82,3321.06,3422.86,3264.81,3377.38,3362.21,3414.83,3392.68,3391.56,3391.56,3320.22,3211.57,3175.17,3142.26,3060.86,3155.88,3025.15,3014.32,3045,3109.35,3136.95,3124.65,3068.75,3064.35,3056.88,3056.88,2929.36,3014.53,3139.74,3137.65,3040.8,3010.76,3014.67,2910.56,3007.34,2947.25,2948.3,2836.85,2775.36,2872.48,2915.87,2971,2992.38,2914.13,2916.71,2916.71,2869.13,2873.95,2876.68,2877.45,2793.67,2860.4,2916.43,2854.81,2812.4,2818.05,2741.96,2836.36,2833.64,2772.01,2785.63,2789.55,2849.5,2759.99,2733.37,2763.83,2789.76,2744.41,2657.21,2570.99,2661.05,2676.29,2696.69,2599.99,2528.16,2482.39,2597.47,2663.92,2519.49,2519.49,2465.2,2422.09,2398.34,2414.9,2438.16,2462.41,2544.72,2738.61,2717.3,2799.19,2742.45,2699.97,2707.59,2611.24,2629.26,2645.82,2627.31,2604.81,2666.5,2730.72,2742.52,2720.58,2785.98,2877.24,2992.94,3109.28,3028.58,3111.17,3097.4,2950.25,2864.66,2823.57,2915.46,2919.58,2976.59,2976.59,3029.56,3076.86,3089.02,3044.93,2905.81,2960.73,2960.45,2923.77,2731.97,2857.39,2771.66,2666.22,2788.92,2839.78,2872.76,2827.42,2769.56,2798.28,2798.28,2830.14,2666.36,2623.88,2621.02,2653.09,2877.59,2938.79,2971.63,2749.09,2749.09,2932.99,2815.12,2753.35,2840.62,2849.08,2758.24,2768.17,2756.15,2732.39,2660.98,2582.24,2647.64,2613.26,2233.72,2187.19,2160.56,2148.13,2084.4,2157.98,2174.47,2250.42,2287.24,2246.72,2232.6,2295.84,2311.91,2325.39,2288.36,2375.35,2391.49,2370.74,2353.76,2453.33,2411.47,2535.35,2438.16,2447.25,2416.29,2479.11,2436.77,2570.92,2488.05,2494.48,2629.75,2474.01,2474.01,2572.39,2569.94,2540.25,2553.38,2508.17,2491.48,2501.96,2558.69,2545.21,2622.27,2647.43,2655.95,2640.72,2599.99,2497.55,2465.34,2479.11,2474.22,2589.37,2646.24,2659.87,2639.81,2620.18,2673.98,2641.35,2621.79,2565.4,2532.42,2478.48,2571.69,2611.17,2700.32,2617.24,2600.75,2736.31,2846.98,2824.34,2817.91,2793.53,2821.55,2784.38,2691.38,2401.41,2502.93,2641.49,2653.58,2730.86,2777.04,2726.52,2653.3,2655.88,2681.11,2616.06,2416.29,2693.26,2687.81,2656.09,2656.09,2794.86,2890.79,2965.76,2966.67,2967.86,2869.27,2572.11,2548.21,2438.65,2430.62,2439.7,2533.33,2558.55,2540.25,2627.38,2748.25,2735.75,2740.08,2753.07,2749.58,2749.58,2695.85],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26,1925.89,2050.53,2150.11,2179.37,2165.79,2187.68,2191.16,2191.16,2177.05]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
