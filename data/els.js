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
  "checkedAt": "2026-12-31T05:32:40.166Z",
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
  "history": {"updatedAt":"2026-12-31T23:42:21.631Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216,20261217,20261218,20261221,20261222,20261223,20261224,20261225,20261228,20261229,20261230,20261231],"series":{"AMD":[null,null,100,100,98.34,99.04,100.52,100.09,97.99,94.14,92.56,92.56,85.91,86.44,85.48,85.3,86.7,91.34,90.55,92.04,93.35,92.83,90.73,105.51,107.44,107.09,119.25,116.27,118.64,117.41,118.81,118.02,116.01,116.36,113.47,114.87,114.87,122.48,124.93,125.28,123.53,132.98,126.51,130.88,121.61,114,114.09,114.17,115.66,116.62,121.7,124.93,123.36,122.31,119.42,118.02,125.98,120.91,123.36,120.65,119.86,119.86,119.77,119.95,122.92,127.3,128.08,123.88,123.97,116.1,118.29,114.61,114.61,111.64,107.7,107.7,111.9,113.3,112.34,114.7,113.74,114.87,118.02,117.32,119.16,116.36,119.16,90.29,90.9,88.36,89.15,87.84,89.06,94.4,96.85,98.51,99.91,111.55,97.99,98.69,99.83,96.59,95.28,95.28,96.06,96.24,96.24,97.29,97.9,95.63,95.36,98.34,105.25,108.31,112.86,107.44,105.77,104.64,102.97,100.61,100.09,104.37,110.59,122.31,125.81,123.97,123.18,117.24,115.75,110.24,109.19,106.3,106.3,115.4,113.91,116.89,120.82,121.52,125.02,118.37,121.78,120.73,117.94,118.55,120.73,121.43,123.88,123.45,129.13,123.53,122.05,119.07,119.95,116.97,115.84,114.79,117.5,114.7,112.25,106.04,107,111.64,113.91,110.5,107.96,108.22,105.42,106.47,109.19,109.36,108.75,107,106.3,110.85,113.74,115.4,115.4,113.04,112.51,110.5,107.17,109.8,107.61,106.91,107.26,109.54,114.44,114.79,120.21,117.32,116.36,110.32,108.92,111.46,111.46,111.55,111.2,117.41,116.45,116.71,115.75,117.85,119.86,121.43,124.23,124.41,124.76,123.88,123.1,122.05,120.82,123.36,124.67,107.87,105.07,103.59,95.28,96.15,94.49,94.93,97.29,104.37,105.42,102.45,97.29,98.51,97.03,97.29,96.85,98.43,99.56,99.21,99.74,99.48,99.48,99.56,101.05,97.73,94.75,95.28,93.88,87.75,86.7,87.49,87.84,86.96,88.89,86.61,88.45,88.63,90.03,96.06,95.8,96.06,95.28,92.21,92.21,91.51,92.13,92.3,89.94,96.06,101.05,106.04,103.94,107.44,103.41,104.64,106.21,105.16,105.16,104.2,106.56,109.1,110.15,110.67,113.21,111.2,108.57,113.3,116.54,112.6,120.21,115.92,108.92,101.22,101.92,101.49,98.16,98.95,102.19,103.06,106.74,106.65,103.41,103.41,105.16,102.54,103.59,105.6,108.66,109.62,105.95,104.11,103.32,104.2,102.89,107.09,104.72,102.36,100.79,101.84,99.39,100.26,100.35,100,97.2,98.51,95.45,93,91.34,87.49,85.83,87.93,87.93,83.38,83.55,85.48,87.66,84.08,83.38,87.31,85.91,88.19,86.88,88.28,92.04,90.64,88.45,87.4,87.84,88.28,84.95,96.59,97.2,95.19,97.38,95.98,95.63,98.69,101.4,101.57,104.55,106.12,104.55,107,108.92,112.16,112.16,113.74,113.65,113.56,114.61,117.32,118.46,118.46,116.89,120.91,120.12,125.98,129.92,129.92,137.1,130.27,133.42,137.62,138.67,142.78,142.17,142.96,149.69,146.02,144.53,136.92,138.23,132.2,135.61,130.97,133.95,131.15,132.63,131.23,131.23,135.61,143.13,145.32,144.79,142.34,144.88,142.34,145.06,147.59,147.42,146.19,144.36,145.76,141.64,140.42,160.54,165.7,169.9,160.37,161.68,164.39,161.77,169.99,171.13,171.3,167.1,166.75,172.62,175.15,172.35,169.12,172.97,174.8,178.48,182.85,195.01,209.8,221,219.16,220.47,217.76,220.21,220.21,245.49,249.43,243.57,239.55,261.5,263.34,281.8,266.67,286.26,283.73,279.35,273.05,272.79,271.39,285.3,284.95,281.63,285.13,270.25,274.89,253.89,248.73,243.04,239.28,231.5,238.32,218.72,221.35,230.45,229.75,246.54,238.85,232.9,207,218.99,219.51,199.39,168.59,154.24,147.42,150.48,159.32,176.9,176.99,174.1,180.93,191.08,185.48,183.99,166.49,171.57,182.06,188.01,180.75,167.19,168.07,163.87,163.87,169.55,175.68,184.16,186.7,187.49,186.35,207.44,184.78,184.78,186.35,170.25,174.89,174.8,179.18,173.75,174.1,164.74,170.6,158.88,156.96,148.12,145.67,145.67,156.61,153.02,155.91,161.5,164.74,149.17,166.23,179.96,181.54,176.64,172.7,177.34,176.99,178.3,172.62,177.17,181.71,181.71,172.88,173.23,182.41,191.86,176.55,168.42,202.01,213.56,214.44,211.11,203.94,203.5,198.34,201.66,200.87,199.65,199.91,202.36,207.17,207.17,209.54,209.54,209.27,213.12,216.19,211.81,205.42,205.86,207.17,204.46,205.6,196.06,193.18,192.56,200.87,205.51,204.55,199.65,203.76,203.41,227.47,224.85,244.01,230.71,227.21,224.76,217.76,219.25,223.27,230.62,234.03,253.89,254.51,253.54,249.61,238.32,243.48,243.13,243.66,239.11,244.36,240.51,242.17,242.17,246.54,244.71,248.99,241.99,243.92,242.26,241.73,234.56,247.51,246.89,239.9,233.25,237.01,238.06,244.62,229.57,239.02,241.29,245.06,240.59,233.42,239.28,239.81,230.62,231.32,231.32,254.16,245.76,245.23,239.81,241.29,258.71,258.09,278.39,283.55,290.73,283.55,281.54,274.63,265.62,255.47,266.4,266.84,262.55,254.59,255.99,252.49,261.77,268.94,265.7,272.97,273.32,272.88,272.88,275.59,280.31,290.03,295.63,289.24,290.55,300.87,296.15,293.96,288.71,284.43,287.4,293,298.43,294.58,297.64,292.91,296.33,266.4,261.24,257.57,244.88,252.49,255.38,296.76,299.13,283.73,280.93,264.57,259.58,272.79,275.42,268.77,277.34,279.09,258.44,264.92,264.22,269.29,275.15,275.15,275.15,270.34,270.78,275.59,267.37,266.84,264.48,260.37,264.3,268.5,269.73,271.13,266.14,265,262.9,268.07,258.27,258.44,257.83,251.27,253.63,251.62,247.68,250.92,253.81,253.11,246.98,248.99,248.29,260.28,267.1,268.77,269.55,272.44,270.95,280.23,275.68,274.37,277.52,286.18,294.75,288.98,289.85,296.85,305.25,317.5,316.27,314.35,317.41,317.5,317.67,321.17,328.26,335.52,337.36,348.91,361.24,358.53,345.76,342.52,348.12,341.12,344.79,344.79,342.52,338.85,340.33,347.24,346.63,346.72,340.59,345.06,345.32,372.62,360.02,370.52,374.19,370.08,374.72,386.26,397.73,407.17,407.17,407.96,404.02,398.25,401.22,429.57,425.2,423.36,422.13,418.46,428.43,421.43,426.51,421.78,424.76,435.43,445.58,445.58,446.63,449.96,452.41,440.51,430.97,442.08,415.66,426.77,411.2,420.12,432.63,436.05,431.5,435.08,457.22,470.69,471.48,477.08,483.9,483.9,497.73,515.31,501.05,466.14,429.75,416.19,415.49,385.04,397.9,415.22,409.01,438.41,420.91,425.11,378.57,397.03,399.83,341.29,384.08,338.67,366.4,342.26,348.38,346.54,364.3,404.37,390.46,415.57,407.52,418.72,397.9,381.98,389.24,372.62,415.75,416.1,426.86,423.27,423.27,445.67,480.58,481.1,498.25,495.19,498.43,462.99,489.24,489.06,491.51,494.23,485.65,469.47,458.36,436.4,459.84,456.61,456.34,454.51,465.35,487.66,470.34,456.52,476.9,474.19,477.6,485.3,493.35,478.13,482.68,482.68,465.35,461.42,452.67,470.69,469.2,468.42,461.33,460.45,464.57,463.43,493.35,502.54,462.2,468.07,478.39,476.47,477.25,472.79,474.45,479.09,472.35,458.36,454.33,438.32,439.89,460.28,460.02,457.92,457.92,467.19,463.08,467.45,500.96,488.89,468.85,478.74,484.16,480.49,481.54,502.71,498.69,540.59,521.17,607.17,603.41,591.51,665.7,684.16,677.43,679.53,744.01,746.37,758.62,742.34,719.51,672.62,722.75,716.01,711.29,721.08,714.44,709.45,724.15,733.25,726.86,755.47,752.58,733.16,748.47,794.58,806.47,789.33,722.13,717.5,717.5,688.45,716.62,690.99,667.89,681.54,690.55,670.69,669.73,655.56,681.89,679.79,653.81,663.34,682.94,695.36,715.4,717.32,742.43,715.66,753.72,739.11,758.44,756.87,727.03,737.45,746.11,736.75,727.3,727.65,717.41,713.56,692.91,694.84,717.06,719.42,690.11,668.42,682.59,658.71,653.54,669.99,711.72,726.16,751.36,727.21,682.33,711.11,716.01,712.42,732.55,729.31,722.13,748.38,740.51,746.37,744.27,758.62,758.62,762.82,810.67,810.41,820.12,807.61,822.75,823.01,812.95,785.91,801.92,801.84,829.22,849.69,847.33,847.24,839.2,815.66,815.05,800.96,803.24,803.24,801.4,792.83,807.44,802.36,807.52,811.64,790.29,832.55,827.47,850.83,834.3,802.97,794.31,771.74,771.74,782.59,776.47,800.79,811.81,823.53,828.61,777.25,765.7,749.26,766.93,777.43,768.94,768.5,769.03,800.26,795.36,807.96,810.67,820.38,820.38,800.17,786.88,775.5,783.73,746.89,741.38,760.63,721.08,739.37,755.82,736.05,707.44,680.23,686.96,647.07,687.05,678.22,710.67,709.1,721.78,723.97,722.92,683.46,691.69,702.54,685.74,669.12,666.84,677.25,674.89,664.92,686.79,709.45,709.45,712.42,712.51,719.16,729.22,724.06,687.49,701.57,687.23,726.25,718.72,709.62,693.53,714,691.69,724.06,747.24,745.49,735.08,734.12,714.09,687.23,687.75,680.93,681.45,689.5,664.83,672.18,653.02,639.46,652.58,653.11,651.27,666.93,682.94,675.15,677.52,681.19,685.39,686.09,700.61,700.61,707,717.15,702.36,713.74,711.72,707.7,699.56,713.56,711.37,713.47,704.02,700.87,739.81,740.59,722.57,731.23,733.33,753.28,749.08,761.85,783.2,821.78,816.36,828.52,828.52,826.51,792.13,785.13,795.28,794.49,789.68,779.09,760.54,751.44,757.48,762.12,782.24,797.99,806.21,803.32,796.41,856.78,900.7,929.05,950.39,984.78,1039.11,982.94,963.34,941.21,931.58,942.08,931.76,967.19,940.33,941.03,904.99,907.26,915.57,951.62,941.82,947.51,938.5,974.63,973.93,968.68,962.29,955.38,961.68,961.68,954.94,928.87,928.7,920.38,916.89,925.02,923.88,929.31,908.84,888.45,899.56,913.21,928.7,925.63,946.28,888.19,877.95,900.26,896.33,877.87,890.73,906.74,931.32,919.16,915.84,918.99,955.03,979.79,980.93,1018.64,1017.76,1018.29,1044.01,1048.29,1070.52,1075.5,1069.82,1060.02,1051.88,1095.63,1116.62,1141.99,1202.97,1192.83,1313.74,1302.89,1223.71,1277.43,1293.88,1281.63,1333.77,1324.06,1356.26,1359.67,1334.38,1311.64,1380.58,1380.58,1354.42,1416.54,1385.56,1304.55,1318.29,1259.93,1216.62,1267.28,1270.69,1208.22,1212.16,1170.6,1186.35,1281.71,1212.95,1205.16,1188.1,1262.03,1258.79,1278.57,1278.57,1350.48,1339.89,1297.11,1269.9,1258.97,1314.44,1263.52,1191.16,1191.86,1154.86,1154.86,1201.31,1202.71,1161.33,1197.55,1197.55,1154.24,1122.22,1066.4,1039.46,1019.51,972.27,968.59,897.64,920.73,999.56,1021.7,1074.02,1050.57,1081.36,1081.98,1121.87,1162.29,1100.35,990.2,999.74,1062.73,1029.66,983.11,995.89,995.89,1011.81,960.28,1020.21,1059.14,1079.09,995.89,1034.82,979.7,948.47,900.7,923.27,971.57,931.41,912.42,894.58,956.52,1009.36,977.17,992.65,1014.17,1004.2,996.68,1054.51,1046.98,1051.97,1078.13,1043.04,956.61,946.54,967.02,934.56,907,907.44,883.64,851.88,832.02,855.12,814.17,814.17,821.43,848.03,822.57,786.09,771.13,793.44,745.06,742.87,784.25,748.21,786,797.29,869.82,821.26,834.12,755.56,776.29,769.2,761.68,832.2,824.5,896.5,842.34,845.76,818.02,831.76,797.55,810.59,863.95,894.66,894.66,891.16,885.56,950.04,930.01,924.32,921.08,891.51,864.39,829.57,761.07,761.07,781.28,717.85,713.65,713.65,733.07,732.72,721.17,761.85,753.81,706.74,682.33,669.03,644.53,644.53,657.92,659.23,693.79,694.23,673.23,668.07,678.22,687.66,709.62,712.42,751.36,782.41,796.94,770.78,765.88,745.84,785.83,802.01,826.51,846.72,868.68,858.18,909.1,895.1,875.5,835.87,866.58,858.44,882.15,883.73,876.64,859.75,878.74,839.46,812.25,809.19,811.29,850.22,797.73,774.19,760.63,742.52,720.3,702.01,702.01,688.71,696.5,724.23,747.59,740.51,673.93,677.6,670.69,669.38,671.65,658.36,651.62,608.05,594.58,580.05,587.66,598.08,561.15,554.33,578.39,594.05,594.4,593.61,511.29,505.77,504.2,506.12,515.66,489.41,507.09,506.74,500.7,505.42,514.61,513.56,537.8,522.57,512.69,542.52,525.46,521.96,512.95,525.9,544.09,551.88,558.62,524.23,599.04,633.16,643.31,668.15,636.05,646.54,643.66,633.95,658.36,668.42,668.42,657.39,640.33,642.08,679.18,677.87,655.99,644.09,614.79,613.65,616.54,600.09,618.29,626.86,603.06,582.06,572.27,565.09,569.12,592.13,558.71,564.48,564.48,553.54,547.42,567.1,566.67,566.67,560.1,565.7,545.32,559.58,588.28,595.36,604.2,619.42,621.17,621.17,626.33,617.06,592.39,613.04,669.55,653.54,655.38,657.57,659.67,633.86,657.48,740.51,772.62,753.19,732.11,751.62,740.94,728,712.86,727.3,751.97,745.23,700.61,686.79,686.79,671.65,670.25,697.73,683.2,689.15,687.49,684.95,703.76,713.21,710.06,718.37,746.89,735.17,723.27,717.5,765.09,784.6,845.14,855.99,846.98,839.28,853.72,877.34,856.96,845.23,827.3,840.68,856.34,857.48,844.79,838.76,809.8,809.01,809.01,835.35,822.66,807.79,805.69,802.71,786.26,785.48,786.88,788.36,773.67,766.14,733.16,751.88,765,781.89,784.69,786.61,714.09,757.74,786,831.5,831.67,848.82,849.52,833.42,852.14,887.84,907.7,944.27,925.81,944.88,945.93,947.24,1052.93,1111.37,1111.37,1095.98,1034.21,1045.23,1031.15,1031.76,1086.88,1030.88,1059.06,1092.91,1130.27,1089.5,1114,1086.96,1050.57,1050.57,1040.51,980.84,968.5,962.47,940.59,965.79,963.87,973.23,996.59,1013.3,1013.3,996.94,992.83,990.11,993.7,973.93,1002.45,1014.17,1014.35,1035.17,1031.76,1018.64,964.57,970.69,967.72,988.63,963.17,972,988.28,1000.87,1028.87,956.69,989.94,1013.3,1021.96,990.64,966.49,964.39,941.12,979.7,974.19,937.8,913.74,922.57,946.81,924.41,957.39,890.64,894.58,897.73,926.68,932.55,924.93,957.57,957.57,969.2,956.08,932.55,928.17,921.43,921.35,942.34,932.9,887.93,895.63,888.98,877.87,840.86,841.64,851.97,839.55,858.01,899.04,899.56,903.5,875.59,910.5,900.35,938.23,935.87,953.72,947.59,951.79,919.42,931.41,919.86,893.88,895.89,890.73,874.98,889.5,840.42,819.51,843.66,841.47,861.77,945.23,943.39,982.06,977.69,992.56,993.79,992.91,1037.53,1021.78,1048.82,1032.37,1048.38,1055.29,1063.25,1042.52,1071.83,1071.83,1070.08,1073.05,1067.45,1083.55,1060.02,1062.03,1037.36,1035.7,1022.05,1123.1,1127.91,1175.94,1203.94,1209.01,1207.35,1217.41,1215.22,1226.16,1185.21,1224.06,1221.35,1221.35,1254.68,1277.95,1301.49,1289.68,1212.42,1183.9,1189.94,1212.42,1278.92,1305.86,1299.56,1295.01,1282.24,1282.24,1388.8,1401.31,1423.18,1524.32,1471.39,1473.49,1559.84,1577.69,1550.74,1555.82,1505.34,1467.1,1491.51,1554.33,1524.32,1468.77,1495.54,1481.63,1509.01,1504.02,1500.79,1563.43,1546.46,1521.17,1521.17,1449.61,1437.36,1591.08,1544.36,1539.89,1557.31,1544.53,1684.43,1772.88,1796.68,1794.66,1842.78,1849.34,1814.44,1735.7,1773.93,1704.2,1636.57,1671.57,1667.98,1587.23,1572.44,1563.25,1571.74,1562.82,1556.17,1571.22,1579.09,1579.09,1604.02,1563.43,1581.54,1450.83,1490.99,1486.44,1494.14,1462.29,1491.69,1428.52,1402.62,1430.1,1347.51,1356.78,1282.94,1300.44,1332.2,1327.56,1345.23,1377.08,1401.57,1385.65,1262.2,1278.74,1317.59,1362.9,1351.09,1344.01,1333.25,1329.13,1317.24,1339.98,1396.94,1422.75,1438.93,1455.21,1440.59,1448.12,1403.59,1455.47,1455.47,1501.4,1444.79,1458.88,1460.19,1430.88,1399.74,1453.81,1459.14,1468.68,1402.8,1390.73,1401.92,1398.95,1396.59,1385.83,1352.84,1352.84,1415.4,1410.59,1402.01,1402.01,1378.3,1395.19,1419.16,1379.62,1437.53,1433.95,1433.95,1503.94,1563.34,1549.43,1609.45,1591.78,1588.89,1573.32,1553.37,1394.84,1362.82,1326.16,1363.69,1347.33,1265.35,1210.15,1224.76,1222.66,1211.2,1264.04,1159.58,1159.23,1179.53,1138.93,1125.72,1192.65,1174.72,1196.59,1234.73,1231.41,1289.24,1299.74,1358.53,1368.33,1380.66,1327.21,1355.91,1312.25,1316.71,1280.49,1272.88,1299.74,1299.74,1198.08,1232.46,1219.95,1175.42,1208.66,1249.69,1311.11,1319.07,1332.55,1330.53,1319.51,1297.38,1371.3,1364.39,1371.39,1385.13,1417.5,1465.35,1437.88,1435.52,1397.64,1397.9,1424.76,1495.19,1495.8,1511.81,1496.24,1436.4,1468.85,1445.93,1370.43,1365.97,1367.02,1364.57,1381.45,1348.12,1337.8,1342.43,1366.84,1399.13,1454.51,1300.09,1260.45,1241.12,1231.06,1239.37,1269.47,1310.76,1294.4,1289.15,1256.61,1218.72,1214.7,1180.23,1215.49,1219.51,1203.85,1202.89,1210.41,1234.73,1204.9,1191.95,1191.95,1200.17,1242.87,1242.17,1259.76,1236.75,1212.51,1144.97,1117.59,1138.67,1142.61,1110.32,1108.4,1093.79,1062.2,1040.07,1042.96,1090.11,1104.9,1104.9,1094.14,1095.28,1071.22,1056.78,1055.38,1096.85,1133.42,1114,1065.97,1065.97,1015.22,1026.42,1015.66,1049.52,1036.22,1062.64,1062.64,1069.82,1082.68,1076.47,1074.72,1006.21,998.86,1026.68,1039.89,1014.44,999.74,1045.49,979.96,963.78,941.03,966.58,972,977.43,978.22,989.5,989.5,999.82,1003.41,998.86,969.73,945.84,909.54,916.36,870.6,873.67,859.41,881.45,889.5,864.83,877.6,845.41,846.54,881.8,858.36,883.38,915.05,905.6,929.4,937.36,931.23,996.06,1004.46,964.04,933.07,903.06,898.86,899.21,900.79,820.65,750.31,731.76,684.25,847.24,776.03,817.15,826.77,833.68,772.44,765.53,765.53,748.56,754.68,790.81,826.51,845.58,843.31,840.42,851.71,845.58,864.39,880.05,862.82,878.04,889.76,899.74,945.93,983.9,1029.92,1006.04,1025.11,1003.85,993.09,980.4,968.59,965.09,965.09,1002.27,987.4,988.89,968.77,1002.89,1026.33,1037.45,1012.16,1016.54,1065,1078.22,1059.84,1036.75,1016.27,1105.77,1111.99,1109.27,1109.27,1121.96,1133.68,1211.11,1254.59,1257.04,1258.18,1241.47,1190.81,1211.9,1206.56,1206.56,1179.35,1205.77,1210.94,1261.24,1281.01,1279.44,1361.42,1400.52,1403.41,1373.49,1373.58,1353.63,1388.01,1418.37,1456.43,1519.34,1552.41,1570.52,1542.52,1502.19,1546.63,1525.02,1427.12,1508.31,1511.46,1507.26,1530.62,1613.47,1583.11,1553.02,1541.03,1457.13,1445.32,1432.28,1467.72,1429.22,1457.74,1462.2,1474.89,1422.83,1422.83,1420.12,1418.46,1415.49,1322.31,1324.67,1363.25,1395.8,1361.94,1387.31,1409.97,1403.85,1392.48,1381.63,1376.99,1397.99,1407.7,1407.52,1410.94,1395.1,1411.72,1415.49,1434.91,1484.95,1440.68,1782.24,1850.48,2060.89,2037.53,1880.14,1893.44,1908.05,2087.49,2052.14,2039.2,2104.64,2082.5,2014.26,2055.91,2212.77,2271.83,2257.31,2312.6,2229.57,2240.77,2271.65,2187.66,2242.61,2079.61,2043.22,2134.56,2078.04,2265,2169.38,2159.32,2104.29,2014.79,1955.82,1802.45,1782.85,1881.45,1803.41,1874.37,1874.37,1903.15,1922.66,1883.11,1903.76,1889.59,1907,1934.47,1938.93,1937.18,1937.27,1844.09,1816.1,1830.01,1733.25,1759.06,1867.28,1880.58,1880.14,1881.36,1881.36,1880.93,1886.35,1883.99,1873.67,1955.12,1934.21,1875.33,1837.45,1790.73,1777.52,1817.06,1933.25,1956.26,1994.05,2028.26,2028.26,2029.05,2185.48,2219.86,2271.92,2198.69,2204.99,2211.2,2206.3,2071.13,2154.59,2118.2,1751.44,1684.16,1823.62,1889.76,1868.5,1868.59,1801.75,1813.82,1813.82,1776.73,1750.83,1779.27,1751.09,1720.04,1870.87,1844.79,1781.98,1751.62,1737.71,1670.6,1767.89,1744.97,1683.55,1773.23,1778.04,1792.04,1730.01,1691.95,1719.86,1717.5,1745.06,1795.89,1761.42,1773.23,1796.76,1927.12,1782.76,1767.19,1715.14,1779.79,1839.11,1902.89,1902.89,1926.33,1938.15,2028.17,2070.34,2143.83,2159.49,2231.58,2258.27,2434.47,2435.61,2405.51,2488.98,2654.94,2671.3,3042.96,2927.65,2827.73,2949.34,3101.4,3154.33,2988.1,3108.14,3686.7,3573.58,3982.41,4013.91,3922.05,3897.64,3934.38,3710.41,3683.2,3622.48,3915.84,3933.42,4090.2,4090.2,4408.49,4335.43,4532.72,4515.31,4463.08,4562.9,4746.46,4577.43,4080.31,4289.85,4160.19,3958.01,4273.4,4475.68,4787.93,4438.23,4483.64,4701.4,4701.4,4826.16,4548.12,4547.16,4659.41,4563.25,4719.95,5082.33,4732.11,4530.36,4530.36,4829.83,4515.4,4526.77,4783.2,4880.93,4675.33,4795.54,4629.4,4382.68,4337.36,4405.69,4763.17,4832.28,4721.7,4566.49,4330.27,3977.43,3758.18,4246.63,4165.79,4240.07,4537.01,4217.41,4280.66,4228.87,4108.14,4149.78,4225.11,4225.81,4500.35,4426.95,4237.88,4080.66,4107.26,4140.42,3996.06,4192.3,4207.61,4170.34,4073.32,4118.29,4021.08,3998.78,3990.9,4178.22,4178.22,4424.67,4559.05,4405.95,4515.57,4316.8,4411.2,4483.81,4768.94,4897.81,5385.13,5457.31,5377.17,5505.34,5517.32,5318.2,5315.57,5352.23,5386.96,5546.02,5527.12,5681.71,5650.57,5430.27,5320.21,5198.95,5297.73,4994.05,4918.9,4625.98,4707.35,4678.39,4835.7,4443.83,4521.35,4648.12,4901.66,5060.72,4955.56,4416.45,4084.34,4233.6,4276.29,3538.06,3928.61,4449.52,4507.52,4837.27,5120.73,4672.44,4411.9,4404.29,4638.15,4279.88,3712.95,3967.28,3615.66,3552.32,3552.32,3714.26,3742.61,4056.87,4004.81,4290.73,3946.98,3750.57,3665.44,3830.71,3564.74,3676.99,3573.93,3637.71,3975.94,4437.27,4486.79,4417.67,4161.33,4266.14,4209.1,4209.1,4235.61,4172.79,4138.67,4080.23],"EuroStoxx50":[100,100,100.74,100.82,100.79,100.93,100.56,100.48,100.53,99.88,101.03,100.12,99.83,100.11,99.99,100.27,99.47,99.73,101.08,100.87,100.39,99.16,98.18,99.04,98.88,99.47,98.41,98.33,98.41,99.61,99.4,100.45,100.56,101.01,100.62,100.56,100.66,101.48,101.48,101.32,100.41,100.57,100.88,103.03,102.86,103.43,102.95,102.87,103.01,103.63,103.82,103.8,103.31,103.61,104.54,104.8,104.47,104.23,103.96,104.91,104.67,104.46,105.3,105.61,105.81,106.39,105.54,105.81,105.53,106.05,106.24,105.77,105.46,105.41,104.79,104.79,104.79,103.62,103.97,104.54,104.55,108.72,108.89,108.76,108.29,108.18,108.18,108.74,108.99,110.25,111.19,110.68,110.9,110.8,110.12,110.55,110.68,110.68,108.94,108.26,109.01,108.69,109.25,109,109,108.77,108.77,108.23,108.03,108.4,109.16,109.16,108.01,107.85,108.31,108.98,107.7,108.12,107.8,107.14,107.7,108.78,108.21,108.02,108.06,107.69,108.24,107.53,107.45,105.49,104.6,106.12,105.74,105.71,105.21,105.27,105.7,105.29,106.83,107.21,107.15,106.86,105.72,106.37,106.35,104.9,104.94,105.56,106.1,106.16,105.39,104.83,104.83,105.13,105.34,106.59,106.54,106.84,105.41,104.35,103.52,104.87,105.21,105.9,105.21,104.73,104.04,105.02,104.5,104.69,104.5,103.97,102.97,103.44,103.98,104.66,104.25,103.96,104.35,104.78,104.78,106.22,106.75,107.07,107.17,106.84,107.18,107.31,107.14,107.57,107.62,107.52,107.47,108.04,108.3,109.25,109.49,109.58,109.25,109.82,109.51,109.72,109.37,109.63,109.57,109.54,109.6,109.64,110,109.47,109.56,109.67,109.73,109.15,110.54,110.99,111.29,111.65,112.37,112.1,112.14,111.91,111.19,111.08,109.79,109.22,108.63,108.08,107.76,108.34,107.81,108.23,108.78,108.27,108.56,108.83,108.31,108.9,109.1,108.49,107.2,108.68,108.51,108.24,108.59,109.15,108.86,109.42,108.85,108.07,108.21,109.69,108.86,107.97,108.52,107.99,107.99,107.99,107.89,107.1,106.49,106.49,106.67,108.46,109.64,109.91,110.1,109.7,109.26,109.79,109.76,110.07,109.79,110.04,110.9,111.39,111.6,110.72,110.32,110.85,110.71,109.61,109.69,108.72,107.07,105.72,103.17,104.98,102.64,101.08,102.36,101.53,102.41,103.01,104.14,103.56,104.39,104.24,104.3,104.59,105.25,105.09,104.51,103.3,101.04,101.97,102.05,102.64,103.73,103.95,104.22,103.25,103.05,103.76,104.46,103.17,103.69,103.36,101.75,100.23,99.64,100.8,101.24,102.16,102.16,102.16,101.71,101.51,104.24,103.57,103.78,104.51,103.93,104.66,104.79,104.57,105.69,106.09,105.96,106.19,106.76,106.7,105.94,106.55,106.94,107.48,107.48,108,107.25,107.9,108.32,108.13,108.49,108.49,108.36,108.36,108.32,108.28,109.17,108.61,108.61,109.02,107.64,107.03,106.83,105.84,104.18,104.58,103.53,104.95,105.44,105.05,105.18,105.14,104.76,105.77,105.62,105.74,107.19,106.52,105.35,104.4,104.53,103.43,104.59,102.39,102.38,103.24,102.28,103.19,102.48,103.52,103.69,104.57,104.8,105.16,105.56,104.01,104.71,104.98,104.82,105.07,105.91,105.5,105.15,104.97,105.86,105.41,106.65,107.19,106.74,107.14,107.14,105.43,105.83,105.86,106.5,106.17,106.19,104.13,103.62,103.61,102.08,102.65,102.5,103.13,103.68,103.94,103.91,104.16,105.03,104.77,105.03,104.27,103.11,103.17,102.09,100.76,100.17,100.09,100.57,100.64,101.1,101.31,101.64,101.69,102.06,102.37,103.42,104.26,103.64,103.93,104.33,104.84,103.3,103.76,102.99,103.49,102.57,101.67,100.58,100.95,99.28,97.53,97.08,97.56,98.99,98.56,97.6,97.58,96.95,95.45,95.13,96.17,95.27,95.88,95.64,97.17,97.38,97.69,97.78,97.47,98.65,98.39,98.15,97.07,98,97.41,96.95,96.66,96.04,94.7,95.85,95.02,95.34,96.42,96.23,96.29,96.46,96.43,97.7,96.92,95.74,92.57,92.95,91.69,92.85,94.45,94.58,93.99,93.11,92.39,92.73,91.17,91.19,91.19,91.19,91.19,89.27,90.76,90.76,90.76,89.79,92.44,92.19,92.84,93.31,93.47,93.3,92.85,93.24,93.52,93.28,95.27,94.97,94.6,94.58,95.01,96.13,95.34,95.83,96.09,96.02,96.37,96.19,97.71,97.64,95.75,95.29,96.2,96.97,97.32,96.72,98.5,98.61,98.45,99.06,99.18,99.39,99.68,99.96,99.76,100.24,100.66,100.81,101.11,101.04,100.56,99.79,100.42,100.41,101,101.57,102.9,102.96,103.6,102.49,102.34,100.46,100.3,100.88,100.96,100.9,101.86,102.88,103.2,104.41,104.6,104.77,104.48,103.85,104.08,104.4,104.78,104.86,105.25,105.69,106.34,106.34,106.34,106.48,106.45,106.12,106.38,106.43,106.81,106.81,106.03,106.44,105.24,103.36,103.85,101.83,102.14,100.92,102.24,102.89,104.5,104.11,102.41,102.92,102.92,101.11,101.83,102.23,101.77,100.22,100.22,99.69,100.29,101.31,101.5,101.46,102.67,102.67,103.36,102.92,103.04,102.69,102.82,104.93,104.99,105.4,105.36,105.02,104.68,104.63,104.62,105.57,106.29,106.61,107.6,107.71,107.22,107.09,106.66,106.41,106.27,106.29,106.43,107.02,106.41,105.84,105.76,106.06,107.37,107.37,106.67,107.11,107.08,105.24,105.36,105.36,102.6,100.62,100.03,100.59,102.58,101.31,101.09,102.03,99.94,99.76,101.17,102.39,101.81,103.17,102.53,101.33,101.77,102.43,102.28,103.67,104.14,104.32,103.96,104.87,105.9,106.22,106.21,106.34,106.88,107.55,107.89,106.93,107.01,107.22,107.97,108.54,107.49,107.34,106.76,107.34,107.76,108.48,106.92,103.73,103.86,104.75,105.49,104.32,105.21,106.18,108.49,108.08,109.36,109.38,109.06,108.78,109.41,109.55,109.61,110.05,110.16,110.19,110.08,110.02,109.54,110.13,111.39,111.73,112.1,112.65,112.43,112.35,112.81,112.43,112.1,112.8,112.59,112.34,111.95,111.83,112.06,112.68,112.61,112.83,112.58,112.55,110.22,109.74,111.23,110.87,112.21,111.6,111.59,112.06,112.64,113.39,114.65,113.82,113.63,113.63,114.77,114.77,114.77,114.77,114.77,114.94,113.92,113.92,113.92,114.67,114.04,114.24,114.65,115.36,115.16,114.87,114.72,114.54,114.7,115.73,115.45,115.15,114.57,113.56,114.85,111.77,113.03,113.55,112.16,110.65,111.27,113.43,114.81,115.65,115.44,115.28,116.27,117.14,116.9,116.73,117.1,116.59,117.46,116.18,115.49,110.86,108.57,108.73,105.03,101.18,101.47,102.48,103.95,102.22,98.22,89.93,88.44,88.3,77.35,78.59,74.47,76.9,72.51,74.58,77.45,75.54,82.51,85.1,86.54,82.92,84.05,84.69,81.46,81.7,80.93,84.97,86.85,86.65,87.91,87.91,87.91,88.67,85.34,85.47,87.78,88.42,84.83,86.15,86.69,85.37,87.59,89.11,91.05,88.98,88.98,85.59,87.4,86.42,87.54,88.38,87.64,87.65,85.41,83.88,84.2,88.49,88.21,89.42,89.42,88.3,90.3,91.15,92.72,94.04,92.7,92.7,96,99.36,99.12,102.85,102.3,100.92,100.1,95.56,95.84,95.32,98.55,99.29,98.77,99.35,98.52,100.25,97.13,97.82,97.38,98.22,98.28,98.11,100.9,100.12,101.81,100.94,99.87,99.11,100.17,101.81,100.94,102.66,102.27,102.28,102.97,103.49,102.44,102.47,100.62,100.37,100.4,100.29,97.5,96.47,98.72,98.9,99.33,98.48,98.85,99.06,101.26,102.21,101.59,100.44,100.47,99.97,100.82,99.5,99.06,101.25,101.19,102.01,101.23,100.76,99.45,99.61,101.44,100.42,99.09,100.72,99.3,101.04,100.68,100.77,100.8,101.27,101.47,100.79,99.79,96.06,96.16,96.64,96.02,95.34,97.95,97.68,97.05,97.07,96.97,97.86,98.26,98.27,98.94,99.47,100.23,99.66,99.48,97.03,98.63,98.54,98.1,96.66,96.38,97.21,94.37,93.32,90.06,89.96,89.9,91.76,94.17,96.07,97.72,97.37,103.57,104.62,105.37,104.18,104.3,105.34,105.41,105.82,104.91,105.38,105.24,106.61,106.73,106.7,107.21,106.14,107.13,107.01,106.89,107.56,107.28,107.15,107.25,107.04,105.94,106.49,107.02,107.67,108.22,107.76,104.81,106.29,107.56,107.56,107.56,108.66,108.84,108.54,108.54,108.32,107.82,109.74,110.09,110.77,110.03,109.77,109.91,110.66,109.39,109.49,109.27,110.14,109.96,109.48,107.98,109.19,107.47,108.1,105.8,107.3,109.12,109.7,110.69,111.1,111.4,111.26,110.88,111.58,112.31,113.48,113.25,112.44,111.87,112.85,112.44,112.11,112.63,112,110.51,112.65,112.68,112.83,112.59,111.52,114.37,115.06,116.09,116.87,116.5,116.39,117.03,116.99,117.54,116.61,116.51,116.3,116.47,116.47,117.51,118,119.32,119.11,119.92,119.92,119.92,120.66,120.25,120.89,120.92,120.4,120.56,120.84,121.36,122.56,122.17,119.75,120.84,122.01,121.97,122.19,121.92,122.02,121.47,120.79,121.57,119.28,121.65,121.54,122.6,122.27,119.92,119.96,119.96,122.09,121.77,121.72,119.64,121.56,122.34,122.34,122.66,122.52,122.75,123.71,122.76,123.74,124.25,123.97,124.28,124.53,124.48,124.5,124.48,125.41,125.59,125.92,126.17,126.37,124.09,124.98,125.3,123.87,125.28,125.23,124.29,124.83,123.52,123.96,124.12,124.22,123.16,123.95,121.31,123.63,124.4,124.44,124.59,123.28,122.65,119.39,120.23,122.37,123.36,124.88,124.68,123.53,124.69,125.11,124.28,125.11,125.15,125.96,126.46,126.87,126.94,127.27,127.83,128.44,128.54,127.71,127.53,127.32,125.35,126.04,126.92,126.97,127.07,126.72,127.37,127.6,127.53,128.47,128.61,127.7,129.04,128.4,126.94,126.94,126.74,127.32,127.39,126,126.72,125.54,122.89,124.52,126.13,127.49,126.38,126.59,123.35,124,123.02,122.63,121.45,123.55,121.95,124.55,123.79,123.77,123.24,124.09,126.09,127.12,126.16,126.63,126.79,126.29,127.3,127.28,128.37,128.27,128.67,129.18,130.08,130.56,130.97,131.69,132.59,132.27,132.03,132.16,132.44,132.82,133.3,133.76,133.74,133.22,132.39,131.85,130.19,129.96,130.47,124.28,124.89,123.48,127.01,124.84,124,125.73,129.96,128.65,127.89,127.61,127.12,125.95,126.41,127.7,126.46,124.82,126.88,128.16,129.64,129.64,130.31,131.04,130.22,130.86,130.86,131.65,132.73,133.48,131.43,130.86,128.84,130.12,131.18,131.16,129.83,130.74,129.4,129.71,130.67,128.54,123.21,123.94,126.56,127.18,125.72,126.87,128.38,128.31,125.85,124.19,125.23,125.49,127.76,127.55,126.28,123.52,125.93,125.73,125,123.82,121.13,121.12,120.75,116.37,120.67,119.26,114.45,116.11,113.71,108.07,106.74,106.53,114.45,110.97,112.04,113.69,113.6,118.21,118.08,118.6,117.97,119.32,117.59,117.41,117.54,118.13,121.63,120.32,118.6,119.09,120.08,119.06,116.23,115.54,117.26,116.69,116.44,116.33,116.96,116.96,116.96,116.42,118.43,119.37,116.7,114.19,113.09,113.5,114.78,115.57,113.43,114.3,113.2,112.34,110.29,107.18,108.03,110.86,109.81,112.55,112,113.71,112.16,110.42,111.14,112.7,110.85,111.75,111.75,115.75,116.75,115.16,114.25,115.34,114.99,114.99,115.69,115.15,113.19,109.38,106.44,105.61,107.35,104.18,104.5,105.45,106.18,105.29,104.43,107.37,107.55,107.86,106.8,104.99,104.8,104.92,102.11,103.99,106.02,106.57,105.51,105.97,104.97,103.22,105.67,106.73,109.02,108.96,109.3,109.3,109.53,108.66,109.64,110.99,112.69,112.69,111.98,113.43,114.1,113.22,114.18,112.91,113.94,114.18,114.78,115.17,115.64,114.15,114.8,113.37,111.17,111,111.46,111.67,109.52,108.51,108.25,106.89,105.05,107.71,106.06,106.37,106.43,106.74,108.49,110.82,108.99,108.42,107.64,106.38,106.35,105.37,106.12,104.15,101.77,101.58,101.16,101.36,99.65,100.84,101.57,105.89,104.78,104.34,102.58,102.02,101.51,101.25,102.18,102.77,104.59,105.27,105.49,106.15,105.66,107.21,108.97,109.57,109.54,109.8,109.94,110.96,110.07,109.2,112.09,112.71,113.64,113.3,116.9,117.57,118.14,118.98,118,117.87,119.28,118.8,119.43,119.93,120.41,120.42,119.6,119.57,120.49,121.09,120.89,120.24,119.71,119.16,119.17,119.82,119.19,121.16,120.81,116.57,115.61,115.82,115.56,117.68,116.19,116,116,116.48,115.75,117,115.29,115.29,117.98,120.77,120.33,122.1,123.65,123.31,124.59,125.41,126.14,126.33,126.86,126.86,124.43,125.21,126.14,126.21,126.06,126.85,126.97,126.38,126.53,126.77,128.89,129.4,127.81,127.92,127.92,129.16,127.58,128.9,128.82,130.07,130.59,129.92,129.8,129.17,128.94,129.41,127,129.1,128.81,128.12,128.87,130.52,131.1,130.04,130.33,130.26,128.54,124.5,127.02,122.62,125.12,123.54,125.19,127.08,127.51,127.86,125.53,126.56,126.67,128.59,130.24,131.14,131.01,131.14,130.63,130.97,130.97,130.97,131.69,131.71,132.6,133.44,132.73,133.53,133.52,133.26,133.98,133.77,133.04,132.13,132.44,132.48,132.48,130.52,130.99,130.28,131.91,132.16,131.38,130.88,130.97,131.22,131.18,131.15,131.38,131.38,133.57,133.28,131.97,129.58,129.76,131.82,131.82,130.42,128.19,129.39,131.39,130.47,130.53,130.43,130.61,130.37,131.18,132.12,132.99,132.66,133.56,132.57,131.99,131.37,130.81,129.82,130.09,130.84,132.04,132.34,133.69,133.66,133.44,132.22,128.34,128.75,129.36,130.27,132.52,133.47,133.72,132.4,132.8,132.57,132.92,133.46,133.2,133.45,132.08,135.16,135.74,135.88,135.88,131.79,130.82,131.68,131.82,130.34,131.21,133.23,131.33,131.6,130.33,130.2,128.49,128.03,128.4,129.47,129.67,128.62,128.74,130.49,131.48,131.14,130.59,130.15,130.07,129.74,128.8,128.28,128.77,129.29,128.92,128.35,130.06,130.53,129.03,128.94,129.95,128.02,127.86,126.65,125.49,125.56,126.47,126.87,125.74,124.47,124.6,124.59,125.95,124.98,127.8,127.66,127.59,125.7,126.12,126.19,124.78,124.31,122.31,122.83,123.55,123.79,123.06,122,122.42,123.42,124.35,126.72,126.87,126.38,126.22,126.99,128.53,127.56,128.62,130.43,131.15,130.75,131.92,131.97,131.65,132.26,132.54,132.87,132.33,132.14,132.82,133.18,134.28,134.17,135.32,136.25,135.96,137.46,137.98,137.87,137.67,137.95,138.26,137.4,137.83,137.78,137.51,137.41,137.41,137.41,137.62,137.19,137.41,137.41,135.18,135.97,135.65,136.32,135.76,135.81,135,136.15,135.38,135.13,133.81,135.33,135.2,136.16,135.72,138.7,139.26,140.87,140.99,141.7,141.27,140.97,141.45,141.48,142.56,142.19,143.16,143.32,144.24,142.51,143.11,144.15,144.83,144.75,144.67,145.12,147.56,148.08,147.83,148.48,148.42,148.24,148.76,149.31,148.7,149.38,151.17,150.77,149.84,151.44,151.97,151.74,151.53,151.43,152.19,151.96,153.54,152.9,153.29,153.9,154.44,154.49,154.49,154.49,153.23,154.06,154.1,152.4,153.35,151.68,151.98,150.94,150.58,151.48,149.43,149.34,150.02,149.46,150.03,152.2,151.64,150.1,152.16,151.38,149.56,149.56,148.63,149.57,150.64,152.44,153.11,153.11,154.54,154.35,154.39,155.02,154.15,153.9,153.9,153.38,152.72,153.09,153.03,153.75,152.87,150.83,151.41,151.46,152.06,150.53,153.04,154.05,153.51,152.45,150.89,153,149.99,147.06,148.32,149.38,148.47,150.36,149.13,150.46,150.01,149.4,148.99,148.73,149.82,149.11,150.91,151.57,151.33,151.03,149.02,150.7,151.23,153.26,151.44,150.37,148.65,148,146.7,148.83,149.42,147.75,146.22,147.77,146.34,147.12,148.09,148.09,140.97,138.93,139.04,141.86,141.88,142.08,141.98,142.68,143.67,146.11,147.11,148.04,147.62,148.47,148.46,149.19,148.81,148.88,149.31,150.93,150.67,151.13,149.29,147.34,146.33,143.99,145.23,144.27,144.77,146.3,147.21,146.71,147.72,146.95,150.23,148.05,148.47,150.15,149.43,152.94,154,151.97,150.56,150.84,149.56,150.58,151.03,150.4,151.42,151.05,152.07,153.2,150.33,149.18,150.35,151.53,150.17,150.11,149.6,149.99,150.22,151.03,150.43,148.48,146.71,148.24,147.46,148.01,145.89,147.45,145.96,147.52,144.19,144.06,146.89,145.72,145.58,144.39,143.74,144.53,145.54,145.87,144.72,143.84,144.62,146.01,147.29,148.26,149.49,150.48,151.28,151.51,150.49,150.72,150.9,150.98,150.34,150.21,150.65,148.27,147.77,147.48,147.48,147.48,147.48,148.88,147.98,147.98,147.98,148.04,151.55,152.31,151.84,152.5,151.26,150.56,151.36,152.93,155.2,156.46,156.95,157,158.21,158.56,158.62,157.68,157.9,158.96,160.53,160.67,158.57,159.99,160.19,162.79,161.84,162.84,163.83,164.28,167.16,166.95,167.75,168.18,165.97,165.96,166.38,165.74,165.56,168,166.31,166.04,168.38,163.72,166.82,167.77,166.19,163.71,161.37,162.87,161.93,164.23,165.49,166.69,167.37,165.66,164.83,164.59,166.39,164.46,163.53,162.02,159.5,161.69,161.19,155.39,148.25,141.51,145.07,140.47,146.45,145.49,149.26,151.05,150.93,149.99,149.99,149.99,150.78,154.95,155.45,156.64,157.13,156.87,156.82,156.82,160.62,160.55,159.96,158.95,160.73,161.36,163.88,164.6,164.21,164.47,164.94,164.94,165.77,165.76,164.85,161.87,163.97,164.58,163.45,163.45,163.09,162.76,163.37,164.26,164.43,165.02,165.02,164.58,163.9,162.92,160.78,162.27,160.72,160.06,157.94,159.05,158.7,160.98,159.61,159.37,161.85,161.17,160.53,161.64,162.38,160.73,162.33,163.26,165.5,165.27,163.61,163.22,162.72,161.01,163.41,162.87,162.37,160.78,162.41,162.75,162.65,162.21,163.48,163.9,161.67,161.67,159.32,159.54,159.95,162.04,162.52,162.04,162.16,163.75,165.16,165.59,165.16,166.64,166.31,166,166.79,165.44,163.61,163.9,164.01,162.64,163.11,160.8,161.83,162.49,161.62,162.98,163.16,162.94,163.71,163.83,165.34,163.27,163.19,165.83,165.88,165.39,166.31,166.07,165.47,167.14,167.36,168.06,169.61,171.58,171.76,171.06,170.6,171.7,170.96,168.1,169.22,168.73,170.34,171.77,170.41,172.65,172.82,171.38,172.26,172.45,173.56,173.36,173.4,173.2,172.07,172.59,172.02,172.29,170.53,169.17,172.14,174.01,175.88,174.53,173.04,171.43,168.2,168.42,169.27,167.61,168.02,169.39,171.87,171.8,172.26,172.24,172.8,173.06,173.77,173.95,174,173.78,173.47,174.86,173.85,174.82,173.77,172.67,174.49,175.06,174.55,174.72,174.72,174.72,174.72,174.8,176.15,176.15,176.15,180.02,180.27,180.02,179.43,182.27,182.84,183.25,182.5,183.59,183.24,180.09,179.06,178.78,181.01,180.77,181.06,182.18,180.31,179.06,180.76,182.57,182.2,181.44,180.08,182.29,184.14,183.77,183.43,182.69,181.89,181.7,183.01,185.48,184.15,186.33,185.8,185.89,187.61,187.25,186.55,181.94,175.4,178.42,175.74,173.83,172.78,177.39,176.1,174.71,173.73,174.41,175.33,174.34,170.61,167.19,169.41,169.62,171.69,169.15,167.32,168.42,169.27,174.22,173.01,173.01,173.01,171.2,179.71,179.19,180.1,179.46,181.87,180.53,180.31,184.1,181.81,180.22,179.49,179.14,178.8,178.1,177.36,176.76,178.74,178.74,175.16,178.38,183.17,181.51,179.65,179.16,176.52,178.12,178.12,177.11,177.75,177.82,181.61,181.14,182.93,182.93,184.29,184.49,184.02,183.88,183.4,185.62,183.97,185.48,184.23,184.24,183.85,182.64,184.07,188.04,189.31,190.17,191.46,192.17,191.25,191.8,189.35,188.87,190.47,189.07,189.38,192.31,190.93,193.3,194.88,194.44,192.06,188.57,190.98,190.55,190.58,190.86,190.41,190.96,189.36,189.25,191.02,191.98,188.73,190.88,190.92,191.14,189.9,192.81,193.22,195.3,197.13,196.84,197.61,198.26,198.62,199.09,198.57,198.92,198.74,198.46,196.57,195.85,195.17,196.39,195.96,196.19,196.65,195.25,197.1,195.11,193.56,193.35,193.97,194.28,194.62,194.9,191.81,190.52,192.22,190.26,189.53,190.44,192.16,189.52,192.01,192.21,191.45,190.62,191.54,191.5,192.07,190.52,187.67,189.59,189.7,190.62,187.82,186.19,187.61,188.46,187.42,188.13,187.46,188.55,186.74,186.04,188.65,184.99,184.42,185.87,187.35,187.44,188.63,186.33,187.69,186.74,190.42,189.38,187.52,191.17,192.31,194.3,194.47,194.1,192.93,188.79,187.03,185.8,180.58,184.61,182.46,179.13,182.79,185.05,185.14,186.52,188.74,189.06,188.47,188.07,187.63,188.73,186.02,184.63,184.63,182.59,180.78,183.9,186.01,187.21,187.6,189.68,189.68,189.68,191.17,191.36,191.8,191.48],"HSCEI":[null,null,100,99.8,101.47,101.6,101.51,102.16,102.9,102.79,103.47,102.18,102.57,103.63,103.52,102.71,102.83,103.17,102.99,104.17,103.64,103.64,103.64,103.14,102.5,102.36,104.02,104.09,105.24,106.51,107.04,108.44,108.4,110.32,110.52,109.52,110.42,110.03,111.4,111.23,110.14,109.21,108.86,108.76,108.32,107.24,107.52,108.14,108.68,106.73,106.44,108.45,109.05,108.6,111.28,111.14,111.89,112.52,110.54,110.87,110.76,109.54,110.22,110.34,109.47,108.61,109.04,109.04,109.58,108.64,108.61,108.4,107.47,107.92,107.87,107.87,107.87,106.17,105.54,106.31,106.24,106.85,108.59,109.07,108.48,108.04,108.04,107.55,107.55,106.64,104.93,105.53,107.08,108.12,108.44,108.7,110.47,110.3,109.76,108.58,108.54,109.67,109.89,109.85,111.76,111.84,112.26,112.26,112.09,112.27,112.76,112.02,112.12,112.18,112.58,111.97,110.85,111.27,111.16,109.37,109.78,111.22,110.67,109.87,109.97,110.26,111.32,110.98,110.03,110.28,109.57,110.07,108.95,109.74,109.37,108.38,107.98,110.11,111.18,112.87,113.41,113.99,113.7,114.81,114.67,114.03,114.39,113.99,114.5,114.79,113.71,114.46,116.54,116.87,116.31,116.32,116.86,117.13,115.89,113.98,111.77,113.19,113.51,114.36,114.19,113.05,113.66,115.81,115.81,116.82,119.33,119.9,119.41,120.24,119.41,119.3,118.22,118.31,117.65,117.33,117.87,118.62,118.84,118.26,117.35,117,118.36,117.61,118.12,118.38,117.44,115.36,115.95,116.66,114.96,115.33,115.33,119.51,120.48,120.48,121.14,120.36,120.71,120.63,121.57,121.78,122.66,122.29,122.86,120.06,122.19,121.48,120.57,121.5,121,123.09,122.24,121.65,123.01,122.61,122.65,121.83,123.11,122.38,124.16,124.17,123.52,122.65,120.65,121.93,122.72,121.97,125.53,126.42,124.08,125.89,124.45,123.74,123.13,121.31,121.04,121.76,121.41,118,117.88,119.35,120.85,119.59,121.78,121.91,120.15,120.67,122.01,121.63,122.6,123.19,123.19,123.19,122.82,123.52,123.78,127.59,127.8,129.01,129.09,129.34,129.56,129.91,129.98,131.81,131.83,135.18,136.04,138.43,139.33,139.59,142.61,143.99,141.53,145.08,144.4,141.54,143.36,142.02,143.12,142.5,134.11,131.44,130.88,125.82,125.8,126.9,129.61,132.52,132.52,132.52,131.05,134.12,132.44,134.63,135.67,133.69,130.9,131.39,129.01,126.77,130.15,128.76,130.4,131.41,134.23,134.75,134.09,134.47,133.97,133.84,133.17,132.37,131.38,128.21,128.95,130.04,126.87,126.84,126.84,126.84,128.3,125.35,125.35,126.51,127.63,130.28,130.29,129.91,129.62,126.94,125.8,126.71,129.39,127.43,126.86,129.44,127.85,126.32,127.56,130.36,130.36,128.9,127.06,125.7,126.5,128.39,128.82,129.33,130.51,132.61,131.52,131.51,129.8,130.61,130.55,130.55,127.82,128.47,127.36,128.07,126.42,124.42,126.63,127.07,129.49,129.6,129.85,131.17,128.61,128.67,129.04,127.23,126.33,125.48,125.48,121.49,121.63,120.14,119.88,118.49,117.54,115.01,114.89,117.06,117.06,114.93,113.25,112.14,112.3,113.84,114.43,112.67,113.67,113.6,113.16,111.97,111.83,111.24,112.93,113.44,116.01,117.07,116.51,116.79,116.77,116.55,116,113.46,113.05,113.13,114.87,115.24,116.5,115.68,113.82,113.58,111.37,110.78,111.15,112.4,113.51,114.7,114.32,113.96,116.8,117.32,117.16,115.94,114.97,114.31,115.13,112.54,111.83,111.63,110.3,109.24,108.24,111.03,111.79,110.6,111.6,113.55,114.09,116.57,114.46,114.46,116.13,115.64,116.47,116.47,113.69,114.02,111.5,111.32,109.87,110.16,110.39,106.69,108.88,107.24,107.81,107.81,107.16,108.06,110.9,108.2,108.11,107.58,106.33,105.85,105.7,107.18,108.67,112.98,111.47,112.4,112.49,113.15,110.27,110.37,110.77,110,111.59,111.88,112.39,110.64,110.85,110.43,109.82,111.23,111.16,112.42,111.9,112.29,115.04,115.31,113.72,110.8,109.62,108.6,108.3,110.12,111.6,109.51,109.43,108.15,107.78,106.67,106.78,106.38,106.38,106.38,105.62,105.63,107.03,103.96,103.97,106.03,107.02,107.13,109.5,109.88,110.52,108.8,111.03,111.59,111.13,112.45,113.25,112.2,112.38,113.02,114.95,115.04,114.88,115.2,116.66,116.96,116.67,116.67,116.67,116.67,115.83,116.46,116.76,118.39,118.09,115.62,117.86,117.52,118.71,119.52,120.8,122.96,122.03,121.12,120.17,121.64,122.37,122.44,122.54,121.15,117.94,119.21,121.21,120.57,121.01,121.66,123.42,123.54,122.89,122.04,121.76,118.74,118.73,119.51,119.4,120.3,122.18,122.06,123.74,123.6,123.6,124.67,124.9,124.36,122.82,123.26,122.96,124.97,125.26,124.41,124.41,124.41,124.01,123.3,121.59,121.69,123.03,122.02,122.02,122.17,122.36,118.75,119.04,117.31,114.65,115.56,115.56,113.79,114.21,114.29,112.99,112.41,112.42,112.1,109.95,110.42,109.97,110.12,109.84,110.47,109.81,110.27,109.32,109.36,109.25,109.25,111.28,112.27,110.94,110.71,110.15,110.24,111.08,113.8,115.46,115.45,115.79,113.56,113.81,115.2,115.04,115.04,116.09,115.46,115.37,115.18,113.38,112.59,113.13,114,114.05,114.58,114.86,114.68,114.01,115.33,113.86,114.28,114.79,115.55,114.73,113.97,114.36,112.85,112.28,109.4,106.58,105.84,105.64,106.15,105.65,105.69,104.09,104.3,104.69,105.34,106.87,107.12,107.59,107.01,107.77,105.86,105.67,105.51,105.64,106.59,106.81,106.09,108.76,109.77,110.27,110.13,109.98,111.69,111.98,112.98,112.35,111.02,110.77,109.79,109.68,108.76,108.58,107.5,107.96,107.29,107.84,107.84,107.65,108.05,107.27,107.27,107.84,107.5,108.02,110.5,111.08,111,111.34,111.93,111.42,111.46,111.28,110.49,111.35,110.64,111.74,111.5,110.78,111.35,112.29,114.31,114.99,114.81,115.61,115.04,112.2,113.02,111.2,110.23,110.2,111.6,113.08,112.26,110.47,111.06,112.36,112.24,112.27,111.65,108.9,109.56,109.48,108.4,109.12,110.02,110.03,109.89,111.03,112.21,114.57,113.95,115.91,116.55,116.14,116.6,116.84,116.66,116.66,116.66,118.34,118.67,118.06,119.67,118.96,118.03,118.39,117.13,119.26,119.11,120.48,120.04,119.41,119.76,120.72,119.79,115.97,118.13,115.78,116.03,116.03,116.03,112.25,109.15,108.26,108.55,110.32,110.93,113.79,113.17,112.63,114.26,115.07,114.54,114.84,115.84,114.22,115.32,115.38,114.07,111.72,111.84,111.02,111.98,108.91,110.84,110.84,111.23,113.41,110.54,105.55,107.33,106.46,102.81,102.01,97.55,97.43,93.03,90.49,96.4,92.52,97.09,100.74,99.87,100.48,99.39,101.43,99.42,100.71,100.33,102.04,104.1,102.35,103.72,103.72,103.72,104.1,102.8,102.25,103.76,103.86,101.64,102.23,102.58,102.08,104.4,105.54,106.15,106.15,106.15,101.47,102.52,103.68,103.22,104.32,105.61,103.94,103.98,102.41,102.27,102.82,104.48,104.64,104.13,99.65,100.07,101.43,101.14,100.97,101.07,103.96,104.41,105.37,105.37,106.41,105.81,106.99,107.23,105.13,103.94,102.07,104.31,104.76,104.83,105.44,104.43,105.64,105.04,105.04,104.16,103.15,103.16,103.16,106.31,108.29,113.4,112.06,113.62,113.98,111.44,111.8,110,109.84,107.13,107.87,108.84,110.42,108.29,109.15,106.57,106.51,107.32,107.66,106.74,106.14,106.06,107.87,108.43,107.85,106.38,105.61,107.33,108,108.3,108.53,109.79,110.21,109.03,107.36,107.96,109.28,108.8,108.89,107.85,107.65,105.62,105.85,105.72,105.08,104.49,103.23,103.92,102.84,102.37,103.1,103.67,103.91,104.08,102.88,103.63,101.91,101.24,101.05,99.07,98.34,99.19,98.12,99.34,99.34,99.34,99.88,100.81,101.79,101.74,101.67,104.43,104.43,104.88,103.2,104.81,105.48,105.59,106.54,106.61,107.04,107.04,105.75,105.33,105.24,103.18,105.04,106.47,106.76,110.78,110.98,112.41,111.92,111.44,111.84,111.48,111.83,111.53,112.48,111.58,111.56,112.76,112.19,111.61,113.13,114.07,111.49,112.69,111.78,111.91,112.32,110.72,110.04,110.88,110.11,110.5,110.4,109.94,110.6,111.48,110.82,109.96,109.77,110.81,110.26,110.26,109.01,110.46,112.72,113.52,113.36,113.9,115.23,114.14,115.81,116.91,118.59,118.24,119.45,119.67,121.17,124.05,126.32,125.69,123.45,126.44,123.64,123.17,119.82,118.49,121.09,122.72,123.18,122.24,122.22,122.2,122.66,124.85,125.59,125.59,125.59,127.24,129.27,127.29,127.98,125.73,125.9,121.67,123.87,118.9,121.08,120.1,123.33,119.73,119.37,116.44,116,116.92,119.88,118.11,117.81,119.77,120.08,121.26,119.29,119.53,117.46,114.68,113.58,115.93,115.68,116.51,115.99,118.58,118.58,118.58,118.58,117.03,117.44,116.05,114.96,114.7,116.28,115.29,116.58,117.27,117.19,115.11,115.64,117,116.09,116.11,116.44,116.81,114.44,113.25,113.81,113.34,113.71,113.1,112.6,110.28,111.6,109.31,109.99,111.04,112.63,112.63,112.51,113.14,112.49,114.09,114.76,114.68,114.1,115.11,116.19,115.78,114.45,114.23,113.62,113.43,113.16,113.29,113.65,113.65,112.78,111.66,111.95,112.55,111.5,110.68,112.84,112.87,115,114.84,113.72,112.73,112.73,110.11,108.61,108.56,107.3,103.84,104.5,105.14,106.91,106.4,107.56,107.33,105.28,104.28,103.93,105.78,104.01,98.9,93.87,95.89,99.54,97.61,98.7,98.53,99.57,98.28,98.03,98.46,100.42,100.94,100.06,99.14,97.95,95.75,96.73,94.25,92.42,93.19,96.19,95.95,94.48,94.7,95.1,97.08,98.01,98.75,98.23,99.07,100.09,99.89,97.08,99.23,97.67,96.01,94.47,93.09,94.51,91.32,91.34,91.34,92.33,90.97,90.74,92.19,92.61,92.25,92.25,90.08,90.02,88.93,92.11,92.77,95.13,93.55,93.55,93.55,94.78,94.84,96.58,98.07,98.03,98.91,98.55,97.88,96.13,95.7,94.74,94.08,93.7,93.63,94.65,93.25,92.96,93.09,94.2,95.65,96.35,96.05,97.53,97.18,95.52,94.83,94.4,93.32,92.97,93.13,90.66,89.84,88.47,89.08,89.92,89.39,87.48,90.14,90.1,91.52,90.68,90.4,89,88.2,88.27,86.88,85.02,86.07,86.63,86.73,86.71,86.71,86.63,85.61,85.59,87.07,86.57,86.48,84.74,85.3,87.02,88.43,88.47,91.05,90.94,90.44,89.47,89.32,89.24,92.62,92.89,91.53,89.89,89.99,87.65,86.79,88.27,88.27,88.27,88.27,90.75,90.8,90,92.22,92.92,92.86,91.11,90.16,91.75,92.09,90.26,89.39,87.43,87.92,84.9,84.48,84.82,85.13,83.6,83.51,81.26,78.36,76.51,76,76.7,74.64,69.3,64.74,72.83,78.31,77.87,76.58,79.69,80.71,79.58,77,78.19,79.42,80.44,79.56,79.68,82.15,82.15,80.44,79.24,79.18,76.2,76.79,77.33,78.08,78.08,78.08,75.77,75.04,73.6,73.71,70.67,71.33,71.74,73.14,77.16,77.16,76.82,75.45,75.24,71.99,71.99,70.39,71.56,69.72,71.96,72.16,74.81,74.94,72.93,75.28,74.24,72.76,72.93,72.7,74.87,76.7,78.4,77.65,76.83,76.83,79.28,78.95,81.18,80.41,80.44,77.6,77.53,78.79,76.74,77.89,78.22,79.81,77.54,78.89,80.65,82.64,83.45,81.34,81.05,81.05,80.85,80.79,79.77,79.7,79.83,77.39,76.03,75.54,75.33,73.56,75.78,75.03,75.89,75.05,75.13,74.81,75.96,74.97,74.87,72.79,72.7,70.85,71.22,72.73,72.97,72.11,71.83,70.24,72.13,72.49,72.04,71.12,71.41,70.83,71.04,70.78,70.29,69.41,72.4,73.16,72.65,72.31,72.57,71.27,70.54,69.53,69.3,68.85,68.04,70.07,70.07,70.12,68.4,68.81,67.87,67,67.71,66.25,65.5,64.64,64.88,65.02,62.99,62.5,62.52,61.91,61.91,65.8,65.39,64.22,62.17,60.57,60.18,58.79,59.51,59.55,60.85,59.18,58.27,58.33,54.07,54.76,55.16,55.42,53.16,52.21,55.07,56.61,54.66,57.96,59.58,59.23,58.51,57.27,62.03,63.21,66.27,65.81,64.91,64.75,63.45,62.38,62.85,63.35,63.12,62.08,65.93,67.39,67.5,67.33,70.89,70.33,68,70.48,72.25,70.07,70.35,70.85,69.68,70.14,69.82,68.42,68.72,71,70.22,70.22,70.22,71.6,70.78,70.88,70.88,72.24,74.69,75.82,75.52,77.02,76.79,77.29,77.3,78.13,77.7,77.32,77.6,77.31,79.11,79.11,79.11,79.11,81.47,82.18,79.24,78.49,79.92,79.35,78.09,76,76.45,76,77.32,75.33,75.53,75.17,74.19,74.95,73.91,74.68,73.21,72.23,72.52,70.86,70.51,69.57,73.09,72.49,73.36,73.34,73.07,71.12,70.3,68.14,69.67,68.07,69.35,68.53,69.94,68.39,69.24,70.19,72.27,71.83,70.29,71.14,72.72,73.18,73.67,73.37,72.68,72.68,72.88,72.88,72.88,73.47,72.59,72.68,73.09,74.59,74.03,72.83,72.89,71.51,71.18,69.79,70.35,70.57,70.85,70.85,70.62,69.66,71.03,71.86,72.92,71.2,70.65,70.78,70.44,71.67,71.77,70.16,70.99,69.71,70.76,69.81,68.48,66.95,66.95,66.08,66.43,65.15,65.01,67.96,68.33,68.5,69.15,69.14,69.66,69.62,69.96,69.53,71.6,72.23,71.64,70.35,68.78,68.78,67.6,67.36,68.76,68.94,67.94,67.92,69.67,69.91,68.61,66.27,65.53,65.91,66.56,67.42,69.18,69.34,69.34,67.66,67.47,67.28,67.82,66.29,69.82,69.23,70.52,71.97,72.93,72.46,70.5,70.32,71.17,71.19,69.64,69.91,70.07,69.14,67.91,67.3,66.31,66.52,64.98,63.75,64.46,64.67,66.26,65.28,66.03,67.52,67.2,66.94,66.94,69.07,67.62,67.7,66.75,66.75,66.59,66.18,65.92,66.34,66.7,65.64,65.92,65.35,64.48,66.2,64.8,63.75,64.17,63.33,65,65,62.89,62.19,62.24,63.16,63.41,63.98,64.83,66.25,64.65,63.95,64.41,64.23,62.63,62.07,62.07,61.31,61.88,61.94,63.21,63.01,61.97,61.94,62.49,63.98,65.35,64.35,63.85,63.75,62.38,63.31,63.05,65.59,64.66,63.16,64.52,64.24,64.22,65.24,63.86,63.69,62.97,61.51,61.92,60.91,60.29,59.3,59.88,59.37,59.18,58.49,59.35,58.68,58.92,60.26,59.56,59.12,59.33,59.41,58.03,58.03,58.03,59.24,60.94,60.98,59.97,59.5,59.72,59.27,57.94,57.61,57.31,58.08,57.95,57.58,56.49,54.26,54.68,54.2,52.88,54.35,56.59,57.81,56.66,57.18,55.77,54.91,55.22,55.17,55.15,57.86,57.31,56.66,56.1,56.1,56.1,56.94,57.2,58.76,57.98,58.35,59.65,60.87,60.94,60.5,61.39,60.13,60.02,60.56,60.39,58.81,59.97,59.35,59.8,60.77,62.89,62.71,62.44,61.53,61.82,61.1,61.36,62.43,60.87,60.83,61.58,60.55,61.43,61.43,61.43,63.01,62.11,62.11,61.99,62.04,62.32,63.61,63.47,62.15,61.91,60.72,60.78,61.35,60.75,61.64,62.95,64.49,64.7,66.28,66.42,66.32,66.32,68.05,69.21,69.48,69,68.26,69.35,71.03,71.48,71.27,71.27,72.64,73.31,73.63,72.11,72.07,70.85,69.83,70.7,70.68,69.32,68.32,67.58,69.05,69.29,69.16,69.3,68.82,68.82,68.21,67.23,67.89,67.39,67.38,67.32,69.64,69.31,68.08,68.09,68.34,68.47,66.85,66.94,66.94,67.39,68.25,68.41,67.47,66.44,66.34,66.08,67.36,69.06,67.89,66.77,66.57,66.67,65.17,66.11,65.49,64.93,63.6,63.54,64.28,63.29,64.56,64.34,63.16,62.12,61.87,62.72,62.81,63.62,63.74,63.95,63.69,63.8,65.14,65.82,65.5,64.93,65.8,65.75,66.37,66.67,65.82,66.04,66.93,65.66,65.58,64.84,64.54,64.54,63.46,63.71,63.24,63.61,64.18,64.38,65.29,65.29,66.66,67.46,67.54,70.98,71.52,74.92,77.17,79.39,79.39,85.01,83.66,86.23,88.07,79.11,77.86,80.56,80.56,80.13,76.94,76.83,75.9,78.99,77.6,77.84,79.05,77.8,78.07,78.14,78.41,77.03,76.79,77.62,77.89,79.88,77.84,79.78,78.88,77.76,75.34,75.38,73.71,73.79,74.6,74.87,74.96,74.37,72.81,72.54,72.43,74.29,73.2,73.44,74.09,74.76,74.9,74.15,75.44,77.81,77.24,76.64,77.81,75.97,75.4,75.11,75.91,75.61,75.52,76.26,77.21,77.21,77.21,77.23,76.96,77.06,74.96,75.68,75.43,74.52,73.9,73.78,72.92,72.35,73.87,74.12,75.04,75.15,76.49,77.39,75.87,75.74,77.3,78.05,78.04,78.04,78.04,78.04,78.06,80.8,79.99,81.3,82.29,84.01,82.91,85.18,84.6,88.07,87.99,89.6,89.47,87.98,91.62,91.11,89.85,92.95,92.34,88.98,89.01,88.46,91.23,94.49,94.23,92.23,92.56,91.78,91.34,93.85,94.39,97.02,96.87,94.62,92.42,93.56,91.08,91.49,91.73,90.98,90.03,90.25,90.19,89.01,89.01,76.78,78.55,79.66,81.06,82.47,84.21,84.39,82.23,83.49,83.49,83.49,84.05,85.8,85.17,85.42,85.42,85.29,85.38,85.38,87.01,87.01,87.34,87.13,87.74,87.84,90.48,88.65,90.84,89.96,89.52,89.44,90.8,91.56,90.47,90.74,89.2,89.54,89.26,90.49,89.14,88.37,90.07,90.67,91.81,91.23,92.82,92.68,93.72,92.29,91.5,92.29,91.91,90.85,88.91,90.14,90.89,92.61,93.65,93.07,92.63,91.74,91.74,92.23,91.43,91.01,91,92.06,90.88,91.64,91.84,92.32,93.84,93.68,93.59,95,95.57,95.94,97.69,97.87,96.73,97.01,96.68,95.55,93.9,93.07,94.02,94.62,94.43,94.95,94.03,93.96,94.26,96.73,96.5,95.56,95.5,95.21,95.28,94.88,95.99,97.76,96.71,95.36,94.26,94.59,96.43,96.28,95.67,94.48,95.75,96.43,97.7,98.61,97.89,99,99.21,99.23,101.45,99.97,100.14,99.06,98.21,99.82,99.84,98.35,99.94,101.01,101.01,102.8,102.1,101.2,101.2,100.68,100.75,98.93,97.49,95.98,97.79,97.88,95.27,97.6,98.34,97.51,98.32,98.99,100.08,99.11,99.11,98.81,96.92,97.88,96.97,96.87,98.91,97.97,99.83,100.02,100.84,101.47,99.35,98.61,96.99,96.74,96.66,94.29,95.98,96.82,96.86,96.88,96.52,96.97,97.07,95.44,96.27,97.24,96.02,94.47,94.66,94.45,95.98,94.27,92.58,93.49,93.47,94.1,94.5,94.23,94.24,94.24,94.24,94,95.05,94.23,96.93,96.71,97.72,96.61,95.56,95.65,97.47,98.16,98.48,97.96,97.48,96.56,96.14,96.44,96.35,96.84,96.7,97.73,100.56,100.98,98.49,95.99,95.7,95.65,96.13,95.47,96.92,97.71,97.98,96.99,95.49,95.89,95.89,95.89,95.89,94.71,97.23,95.23,95.51,93.18,93.66,91.99,91.01,89.69,89.34,91.21,90.72,92.08,92.02,91.97,91.67,93.2,93.31,93.4,91.93,90.64,87.82,89.85,90.73,88.69,89.37,88.79,88.53,89.91,89.4,89.4,89.4,89.4,91.73,91.04,91.5,90.94,91.67,92.16,94.14,93.5,94.07,94.55,93.05,92.32,92.77,92.57,91.39,93.09,91.78,91.78,92.76,92.29,93.04,94.29,93.97,93.92,93.9,93.84,93.65,91.88,90.89,91.34,90.97,89.6,90.39,90.39,90.67,89.47,88.42,89.07,89.94,92.64,90.88,89.88,89.19,88.18,88,87.94,86.87,88.53,88.54,87.11,86.09,84.32,84.32,83.67,82.03,82.09,80.43,78.87,80.4,79.9,79.9,80.47,81.4,82.59,82.14,85.46,84.54,84.98,85.27,85.66,86.52,87.93,86.02,88.61,88.38,87.22,88.3,87.44,88.43,89.18,91.16,91.39,91.04,91.46,90.64,90.95,89.84,90.19,91.14,90.15,89.29,89.08,88.17,89.22,89.36,89.55,90.36,91.28,89.55,89.28,90.21,89.75,89.75,90,89.46,89.33,88.64,90.44,89.11,88.77,88.47,87.48,87.17,87.58,86.74,86.75,86.42,86.95,88.16,88.4,87.47,87.38,86.32,86.86,86.46,86.9,86.9,84.89,85.12,85.93,85.44,84.68,86.13,86.35,86.42,86.51,85.66,85.93,85.93,84.89,83.97,81.28,81.99,82.48,82.11,82.37,81.99,83.11,83.58,83.97,85.18,88.47,87.47,87.32,87.38,86.38,85.17,83.91,84.38,83.56,82.84,81.3,79.86,79.58,78.78,78.07,79.21,80.81,81.49,81.15,80.4,79.63,78.85,79.23,79.84,79.49,79.72,79.64,80.21,79.66,79.16,79,79.44,80.38,80.14,81.47,81.92,81.92,80.45,80.83,81.74,81.74],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100],"Nikkei225":[100,100,100,102.51,102.13,101.78,101.78,100.98,101.31,100.11,100.9,99.9,98.43,98.85,99.78,100.12,98.83,98.29,99.7,101.51,101.85,101.33,99.62,100.18,98.95,98.97,99.28,98.93,99.44,98.92,101.38,101.8,100.65,101.69,101.22,100.63,100.72,101.4,101.39,101.35,100.89,99.96,100.02,101.46,102.36,101.86,101.39,101.2,100.73,101.07,102.56,102.72,102.59,102.42,102.49,102.13,102.13,101.79,99.62,99.85,100.78,99.33,100.46,100.54,99.73,98.93,99.31,98.41,98.68,97.29,97.65,98.34,98.08,97.06,96.4,95.93,96.03,96.36,96.43,96.42,97.42,98.75,99.82,100.92,100.72,100.43,101.03,101.73,101.73,101.73,101.73,104.09,103.81,104.11,104.43,104.03,103.95,104.21,103.66,102.3,102.49,102.95,102.61,103.29,103.66,102.99,102.97,102.95,102.81,103.9,105.56,105.53,104.53,104.55,104.16,104.7,104.16,104.1,104.02,103.75,104.34,104.99,105.84,105.36,105.21,105.33,105.44,105.81,105.32,105.79,104.81,104.93,104.8,105.06,104.6,104.26,105.06,105.66,105.15,105.16,105.26,105.26,104.63,104.74,105.39,105.16,104.51,104.4,104.9,105.05,104.42,104.24,104.56,105.05,104.79,104.38,104.93,104.61,103.27,103.22,103.22,102.21,103.34,103.22,103.08,101.86,101.46,101.41,101.68,101.25,101.77,101.76,101.3,102.05,102.78,103.02,102.06,101.42,101.27,101.48,100.84,102.26,103.46,103.93,103.63,104.16,104.16,106.2,106.26,106.45,106.18,106.71,106.36,106.03,106.53,106.5,106.73,107.85,107.91,107.92,108.25,108.25,108.94,109.24,109.63,110.68,111.2,111.62,111.76,112.21,112.26,113.51,114.08,113.57,113.74,115.14,115.16,115.16,117.29,117.92,117.92,117.97,120,119.88,119.64,118.66,117.09,117.08,115.24,116.93,117.17,116.47,117.28,117.83,117.83,117.98,117.69,117.64,118.22,118.89,119.38,118.8,118.35,116.02,117.7,119.34,120.01,119.63,119.06,118.73,117.99,119.81,119.64,119.76,119.63,119.82,120.01,119.77,119.86,119.2,119.1,119.1,119.1,122.98,124.07,124.07,124.78,124.45,124.05,123.75,124.07,125.31,124.87,124.32,124.56,124.6,126.21,125.25,123.83,123.63,123.62,121.86,120.84,122.87,121.76,118.67,113.06,113.24,114.53,111.87,111.87,111.15,110.67,112.3,113.63,115.88,114.7,114.94,113.72,114.54,115.9,117.14,115.45,113.66,110.82,110.09,112.05,111.19,111.79,112.32,114.18,114.93,113.93,114.07,113.4,112.38,111.86,111.86,112.96,107.87,108.64,111.53,110.03,110.7,112.24,111.9,111.39,111.54,113.24,112.83,113.41,114.02,113.46,113.32,113.94,114.24,114.3,115.92,116.1,115.95,115.56,116.55,116.22,116.77,117.54,117.54,117.75,117.57,117.57,117.57,117.54,117.76,117.24,117.7,119.06,119.63,119.38,118.85,119.48,119.96,120.34,120.12,118.71,117.38,117.46,117.61,116.97,115.19,116.15,115.99,117.59,117.92,118.37,119.4,118.73,119.3,119.69,120.15,118.96,119.55,118.66,116.55,118,118.72,117.8,116.87,116.89,116.52,116.51,116.69,114.11,113.97,113.62,112.73,113.99,115.37,116.13,114.74,116.08,118.22,118.22,118.75,119.25,119.1,118.75,117.17,117.77,118.31,118.17,118.83,117.95,117.99,119,117.78,117.84,117.75,118.56,118.47,118.23,116.66,114.35,116.96,116.17,116.1,116.51,116.14,116.25,116.99,117.25,118.24,119.28,119.35,119.53,119.65,119.62,118.8,118.74,118.14,117.65,116.7,117.05,118.57,118.26,119.39,120.82,120.82,122.53,123.85,123.86,124.88,124.88,125.25,125.74,124.5,126.19,126.85,126.98,126.14,125.43,124.43,124.43,122.78,122.98,118.19,118.73,116.52,117.97,119.5,118.54,117.88,118.31,115.15,115.57,111.27,110.83,110.65,112.26,114.68,113.46,116.37,114.57,115.87,115.55,117.64,116.41,116.51,114.11,114.29,114.07,113.42,114.16,112.92,112.52,113.25,113.25,114.11,114.85,116.02,116.47,116.93,118.1,115.29,114.67,112.49,113.42,111.01,110.64,113.02,114.14,111.83,112.52,110.47,109.8,106.69,105.5,105.5,100.22,101.11,105.04,104.71,104.71,104.71,104.71,102.34,104.84,105.7,106.87,105.49,106.52,106.52,107.54,106.95,106.74,108.12,108.4,107.89,107.74,107.64,108.68,108.03,108.11,107.54,108.68,108.76,109.26,109.05,109.21,108.56,106.38,106.38,109.15,110.62,110.6,109.35,111.34,111.45,112.12,112.29,112.09,112.63,112.22,112.78,111.88,113.02,114.17,113.66,112.99,112.25,110,110.52,112.5,111.38,111.37,112.22,112.92,112.83,113.05,113.05,113.15,109.75,112.11,111.85,110.04,110.94,112.53,112.51,113.6,113.66,114.09,113.85,114.06,113.46,113.59,114.42,115.98,116.26,116.55,115.57,116.15,116.24,116.46,116.14,116.71,116.45,116.45,116.45,116.45,116.45,116.45,116.45,114.7,113.02,111.97,111.67,110.87,110.22,110.85,110.19,111.17,111.44,111.29,111.35,110.66,110.48,110.82,111.23,109.88,109.56,107.78,106.78,106.77,108.69,108.68,109.26,110.57,110.93,110.54,110.03,110.48,110.51,109.72,111.61,112.29,111.22,111.36,110.88,110.32,111.63,111.31,113.68,113.81,113.2,113.54,113.77,112.66,112.82,112.66,113.23,113.45,113.45,112.67,112.32,110.11,112.31,112.05,113.11,113.58,113.82,113.31,113.09,113.58,112.59,112.7,110.32,108.4,107.7,107.34,107.74,108.22,108.22,107.02,108.06,106.76,106.82,107.58,108.18,107.87,107.92,108.35,106,107.02,107.14,107.04,108.32,107.88,107.9,108.03,110.31,110.91,111.53,111.92,112.99,113.84,115.04,115.04,115.1,114.89,115.33,115.51,115.51,115.61,115.2,115.35,114.46,113.82,114.5,113.94,111.65,112.01,111.83,112.94,112.25,112.75,114.04,114.04,116.18,117.57,117.46,117.67,117.97,117.97,118.37,119.02,119.28,119.63,120.19,119.51,119.95,119.55,119.55,121.65,121.92,122.06,122.38,122.06,123.05,122,121.07,121.92,122.51,121.86,121.11,120.53,120.92,121.86,122.28,122.62,122.47,121.87,123.1,122.32,121.04,121.9,122.18,122.58,122.47,122.38,122.55,125.68,125.31,125.91,125.22,124.85,124.6,124.62,124.67,124.42,125.17,124.71,123.76,123.76,123.76,123.76,121.4,123.34,121.4,124.2,124.78,124.78,125.69,125.12,125.21,125.78,126,124.85,125.72,124.49,124.66,122.13,121.46,122.31,120.21,121.4,120.18,120.77,122,124.9,124.66,123.92,123.92,124.83,124.66,123.93,123.07,121.34,122.42,122.84,122.35,122.35,118.26,117.33,114.83,110.61,111.67,110.3,110.39,111.59,108.56,103.06,103.94,101.58,97.1,91.19,88.95,89,87.51,86.6,86.6,88.35,94.65,102.26,97.65,101.44,99.85,98.97,94.51,93.22,93.23,97.19,99.14,101.25,101.21,102.01,99.63,102.74,102.28,100.92,104.1,102.9,100.87,100.12,101.65,100.77,103.5,103.44,103.44,105.65,102.64,102.64,102.64,102.64,102.93,105.57,106.68,106.55,106.03,104.19,104.83,105.33,106.9,107.75,107.52,106.66,108.51,111.28,112.06,114.66,114.46,115.42,116.8,118.31,118.74,119.62,121.26,120.8,120.98,117.57,116.69,112.64,118.14,117.48,116.96,117.6,117.38,117.97,117.89,116.46,117.78,115.07,116.6,115.73,115.86,116.7,118.83,118.31,117.39,117.87,116.62,119.2,118.17,120.04,119.13,118.74,118.85,119.72,119.03,119.03,119.03,118.84,118.54,117.17,116.87,113.58,116.12,118.1,117.79,117.28,116.82,116.82,119.02,119.51,121.63,121.84,120.83,120.6,120.91,119.7,119.91,120.25,121.88,121.85,121.42,119.71,121.06,121.05,121.62,122.76,121.4,120.8,121.76,120.5,121.56,122.45,123.25,122.71,122.82,122,122.21,122.21,122.21,122.14,120.79,121.4,123,123.15,121.3,121.3,120.48,121.96,122.6,122.54,123.71,123.57,123.25,123.48,123.61,122.98,122.48,123.84,123.29,123.67,122.81,123.03,122.91,122.87,122.52,122.06,120.21,121.87,121.87,123.97,126.11,127.26,129.95,130.3,132.62,133.52,132.81,135.54,136.1,134.6,134.11,133.55,133.55,136.89,137.58,138.83,139.4,138.29,140.14,140.21,140.26,139.95,138.89,138.47,140.3,139.98,139.44,139.86,139.62,139.99,140.24,140.02,139.76,138.31,138.77,139.52,139.46,140.49,144.23,143.58,143.58,142.61,142.08,141.55,143.82,147.21,147.21,147.35,148.88,150.14,149.2,147.75,149.8,149.22,150.45,149.79,150.79,149.34,149.81,147.52,144.73,146.96,148.38,149.87,148.28,150.56,153.75,154.37,154.66,154.66,154.44,157.39,159.4,158.48,158.19,157.04,157.77,157.77,155.23,157.83,151.54,155.19,153.85,154.64,151.35,151.01,150.38,151.86,151.91,152.83,155.47,155.73,156.54,156.5,158.08,155.86,152.63,151.7,148.61,150.31,152.64,153.73,153.98,152.65,153.75,156.19,157.42,155.36,155.54,155.43,155.74,154.54,155.65,154.97,155.08,155.29,155.3,152.24,149.15,152.7,151.83,152.38,151.68,152,152,150.74,150.74,150.74,150.74,153.45,153.59,154.43,149.67,147.26,143.6,146.93,145.57,148.62,146.72,147,148.15,148.39,149.38,149.85,149.36,152.5,150.99,150.75,151.44,152.02,151.41,151.82,151.53,150.99,151.5,151.45,152.56,154.03,153.24,151.81,151.53,146.54,151.11,151.06,151.07,152.06,151.97,150.74,150.63,150.19,150.58,149.62,149.85,148.41,147.1,146.17,149.46,150.24,149.67,147.95,146.5,144.67,143.29,144.12,144.12,144.12,145.61,146.33,144.3,145.35,142.74,145.34,144.61,144.31,145.06,145.55,145.55,145.9,146.86,146.57,146.37,143.99,143.48,144.32,142.73,141.32,143.84,145.09,145.05,145.14,144.61,145.38,146.96,148.85,149.33,152.39,155.17,156.51,157.9,156.99,158.95,159.29,160.46,159.63,158.64,159.57,159.57,156.11,155.06,155.06,158.25,158.21,157.91,154.57,154.09,150.52,148.81,145.56,144.02,144.8,146.74,149.09,147.69,147.22,149.37,152.08,151.85,152.85,153.06,150.19,150.7,149.63,152.27,152.23,150.78,151.16,155.1,154.44,154.44,155.87,154.92,154.37,153.21,152.28,153.17,154.91,155.78,155.95,155.32,154.85,155.62,155.77,155.77,153.3,154.33,150.42,147.97,145.55,146.15,145.2,146.64,146.11,148.87,150.99,150.28,148.78,149.84,148.75,148.89,152.07,149.34,146.16,149.19,149.43,150.66,150.58,150.03,152.08,151.23,150.63,150.63,150.63,153.3,153.46,149.04,148.99,148.99,147.65,150.49,149.05,147.14,148.23,147.83,143.7,145.3,143.99,144.33,141.94,141.31,136.91,139.78,141.27,141.67,144.05,142.52,143.56,142.56,142.74,144.29,144.9,144.9,141.67,140.55,143.66,142.47,141.89,140.79,138.38,138.38,135.87,138.52,138.78,140.44,138.08,139.04,135.95,131.95,129.7,129.31,134.4,131.64,132.4,132.6,134.78,139.44,140.35,140.35,142.43,146.7,147.06,147.27,146.19,147.81,146.63,145.55,144.74,145.11,145.38,143.09,140.67,141.18,140.32,137.78,140.44,142.15,141.74,140.21,141.18,142.39,144.15,141.81,139.11,139.69,138.05,140.46,140.46,140.31,140.31,140.31,140.31,141.27,137.69,136.9,137.14,134.71,138.26,138.89,139.47,140.79,138.13,139.89,141.26,139.94,139.57,139.19,140.11,143.19,142.72,143.65,143.42,145.24,146.05,146.19,147.71,147.78,145.57,141.19,139.32,137.73,138.28,135.83,134.83,137.31,136.81,136.92,138.6,140.58,141.51,140.23,138.08,135.69,136.83,138.24,136.59,138.59,138.73,140.27,137.78,138.53,139.39,140.15,140.15,141.05,144.81,145.46,146.04,144.91,144.68,145,145.52,145.45,146.45,144.37,145.14,146.13,147.41,147.79,146.49,145.54,145.54,149.35,151.05,151.03,152.88,151.42,151.35,150.64,148.86,148.13,148.99,149.84,145.85,147.51,146.97,144.72,144.66,144.5,144.53,143.51,146.83,147.61,149.32,149.7,145.54,145.84,144.22,144.22,144.86,142.89,142.06,142.06,138.28,139.02,136.93,138.23,135.69,137.15,141.21,141.89,142.88,141.86,141.86,138.12,138.1,137.27,141.73,140.08,142.07,142.6,141.29,140.68,141.12,142.56,143.51,143.06,141.81,144.33,144.81,144.73,144.73,142.3,144.02,145.82,145,143.59,147.87,146.3,146.44,146.63,146.12,145.96,146.2,147.09,147.09,148.49,147.97,147.34,146.63,146.32,147.67,145.32,145.55,145.89,144.85,144.26,145.97,145.66,146.25,147.3,146.76,144.01,142.5,139,138.05,138.68,137.25,138.15,138.37,137.8,136.51,136.52,136.52,136.52,134.54,135.09,135.89,135.89,136.94,138.36,138.38,136.65,135.09,136.75,140.16,138.14,138.92,140.76,142.82,143.32,143.15,143.26,143.52,142.97,143.07,143.36,143.92,144.88,144.84,144.43,144.31,144.77,143.49,144.41,143.88,144.9,143.94,144.04,143.73,141.8,141.8,143.63,143.47,143.59,143.96,143.86,146.11,147.73,148.1,148.81,149.75,147.24,145.61,142.42,142.46,141.31,143,140.97,140.97,143.7,143.45,143.27,143.75,143.97,145.88,145.35,146.7,147.47,147.99,145.51,143.73,143.97,144.57,146.09,146.92,147.31,149.07,149.18,149.93,149.66,149.93,149.44,149.59,149.73,148.67,148.88,150.97,152.36,152.54,152.54,152.54,152.54,151.46,152.99,152.36,152.38,153.75,155,156.13,157.44,159.95,161.18,162.64,161.96,160.52,161.14,161.74,163.4,163.9,161.6,162.96,164.92,168.55,170.06,166.96,165.54,168.8,169.68,172.74,175.27,175.18,176.34,174.58,174.68,175.65,174.03,171.5,171.07,170.23,173.66,173.87,173.63,176.59,174.86,174.42,171.46,169.45,168.41,168.48,167.12,169.61,169.46,169.46,170,172.1,169.98,169.01,171.08,170.98,170.91,172.08,171.39,173.55,175.14,171.12,168.25,168.42,168.75,169.39,168.48,169.89,169.89,167.73,168.66,166.19,165.46,164.54,165.14,166.66,167.47,168.92,165.45,168.3,168.6,169.16,170.65,171.13,172.33,172.84,173.91,172.6,170.59,169.86,171.48,171.11,173.52,175.43,175.43,173.91,172.77,170.4,169.52,170.96,169.06,169.36,166.75,166.67,166.16,163.43,159.71,162.58,162.15,162.15,166.09,167.08,170,169.07,165.63,167.62,167.63,164.43,163.54,162.18,162.51,163.59,160.1,162.14,160.6,161.44,165.33,167.15,167.15,171.12,168.84,168.28,170.8,170.39,170.47,171.05,175.36,174.87,175.71,174.68,174.5,175.01,175.01,175.92,174.99,174.78,174.33,175.19,174.9,173.85,171.47,174.98,171.9,169.02,171.56,171.83,172.26,171,172.49,171.38,173.79,176.18,173.38,173.53,173.97,174.25,176.21,175.47,175.07,175.07,175.07,174.15,174.62,174.62,176.64,180.19,183.37,186.13,187.83,186.35,185.61,185.55,188.15,191.2,191.05,189.52,189.58,187.04,188.48,188.68,189.84,188.4,189.17,190.19,189.18,188.97,192.86,193.03,193.03,198.61,197.25,199.63,201.35,201.26,200.71,200.17,204.55,204.55,205.26,205.29,205.12,204.9,208.8,209.84,209.78,209.74,207.17,207.64,203.1,202.98,202.44,203.03,202.51,207.91,209.29,209.29,213.53,213.91,211.43,211.35,213.26,210.15,211.2,208.24,208.42,206.4,208.08,203.99,205.85,208.08,207.08,206.35,206.77,205.25,201.27,198.6,199.22,193.93,195.87,196.46,201.21,196.86,198.46,198.46,200.93,200.24,200.04,200.04,200.04,203.17,199.86,199.19,200,199.74,200.67,200.82,203.62,202.92,204.4,203.76,202.03,204.57,202.18,203.51,203.28,201.72,199.09,201.36,203.63,203.18,201.37,202.48,202.38,204.23,204.74,203.39,202.57,203.06,199.34,201.33,201.79,202.12,201.92,203.01,204.94,207.52,205.82,207.09,207.34,209.66,212.31,214.05,214.04,213.35,217.53,218.85,220.9,215.5,215.5,215.94,215.01,209.93,209.6,207.17,207.14,204.85,198.12,197.06,201.26,201.55,204.57,199.46,187.87,164.58,181.41,183.58,182.22,183.24,183.24,189.56,190.65,192.14,199.13,195.6,199.13,198.55,199.91,200.71,199.38,200.31,200.75,200.7,202.19,202.47,202.39,193.82,191.78,190.39,189.47,189.17,186.35,192.7,191.38,191.38,189.4,190.33,194.38,197.36,197.36,198.49,198.12,203.65,208.37,198.38,202.21,197.8,201.69,202.13,205.78,203.71,205.49,206.03,207.2,207.2,208.8,204.98,203.57,203.94,203.8,200.96,199.35,199.55,198.35,201.97,203.53,205.49,204.46,199.08,199.08,201.29,206.55,206.03,206.65,206.83,206,202.58,201.61,202.17,199.96,200.97,200.65,198.94,200.29,202.88,201.12,199.51,200.63,199.89,201.49,205.34,205.48,206.1,204.51,204.87,205.96,205.98,208.48,206.5,206.43,205.94,204.46,203.06,202.48,204.88,204.23,204.72,207.01,210.74,208.71,208.71,208.71,208.71,205.64,209.7,209.17,207.2,205.03,205.03,201.28,201.13,201.8,201.17,203.52,204.18,207.42,209.05,208.91,207,204.12,206.2,206.72,207.03,201.52,202.98,203.15,204.38,202.92,202.99,202.99,203.85,206.45,204.82,204.95,205.45,204.9,202.35,202.87,202.87,200.05,199.55,200.14,194.39,197.68,195.3,195.76,197.26,192.98,193.72,192.49,192.63,192.47,193.85,195.65,197.99,197.51,197.51,197.11,196.76,197.66,198.95,197.76,194.2,186.34,186.38,186.91,181.73,176.73,162.9,172.71,165.92,181.06,175.71,177.78,179.28,177.46,179.85,181.7,179.34,179.03,182.42,183.31,186.8,187.5,187.5,188.58,190.71,192.69,192.69,192.69,192.42,193.2,196.2,196.94,199.76,199.47,197.52,197.51,196.18,196.34,195.14,193.5,194.41,196.35,197.36,197.35,201.07,198.62,196.03,195.91,197.48,196.47,197.45,199.27,199.91,201.01,199.71,197.94,200.43,201.61,203.43,201.36,200.91,200.66,202.94,203.73,207.09,210.06,211.82,209.2,208.02,208.15,208.28,207.11,207.64,208.33,207.42,207.02,206.44,207.58,207.51,208.75,208.32,208.32,208.09,215.39,218.82,216.89,214.49,212.8,212.69,214.86,213.45,210.79,212.14,213.43,214.81,218.79,218.79,223.49,226.4,223.13,226.94,228.7,227.82,224.38,222.92,223.04,223.96,221.79,222.45,224.07,223.49,220.72,221.35,219.41,222.77,225.06,228.33,227.36,229.34,232.14,234.21,234.21,234.91,234.33,237.01,235.66,238.01,238.01,238.72,239.37,237.28,235.65,235.07,233.08,235.09,239.45,250.83,250.86,249.73,254.16,251.58,251.58,245.09,249.41,252.57,248.93,257.32,258.01,257.96,254.48,257.92,264.26,262.73,268.42,268.52,274.2,274.2,269.42,262.69,266.21,263.03,266.35,265.99,267.15,268.29,263.55,263.28,254.8,253.93,260.66,254.39,254.39,254.57,259.28,262.46,262.91,257.94,257.94,260.88,266.96,264.16,264.63,265.01,264.74,262.36,265.96,262.46,258.36,259.03,256.36,259.01,263.69,263.74,263.38,263.72,265.51,264.34,263.36,263.36,263.36,271.17,274.76,271.85,267.43,271.73,271.73,280.15,284.3,283.09,282.18,280.33,277.23,276.1,280.88,281.71,276.68,279.02,279.15,279.24,278.97,275.47,286.28,284.04,281.56,283.84,294.88,301.61,301.61,301.55,297.9,297.19,295.94,298.96,300.65,297.29,297.29,299.88,306.49,307.38,307.88,303.74,294.43,283.79,289.2,290.99,275.86,283.81,287.87,284.88,281.57,281.21,280.94,288.99,279.23,279.23,269.51,273.37,281.2,280.44,279.23,271.45,267.15,281.15,274.47,277.92,279.44,279.53,294.59,292.43,297.81,295.6,302.8,304.14,311.38,305.93,307.75,310.5,311.73,309.4,312.42,316.71,313.47,313.47,310.16,311.35,311.35,311.35,311.35,328.73,328.1,326.55,328.25,331.02,327.79,321.27,318.17,316.78,312.88,322.71,331.37,340.89,340.04,340.06,338.45,347.01,350.18,349.13,357.86,352.98,348.37,334.96,342.24,335.76,335.96,345.39,362.65,363.1,365.71,371.73,372.76,378.53,365.11,361.9,378.6,362.87,363.43,366.54,368.7,359.59,364.88,364.84,357.1,349.57,354.41,358.67,351.79,354.41,359.68,349.66,335.56,335.56,346.5,345.89,347.5,338.02,339.7,326.27,321.4,323.67,336.72,333.54,334.6,346.86,343.63,343.23,350.37,350.37,353.26,357.37,359.49,362.14,352.93,341.77,346.42,345.38,342.82,344.54,346.66,345.98,347.41,346.92,346.42,336.53,335.95,340.17,347.38,341.47,340.81,341.48,334.89,332.17,332.13,334.42,335.54,340.16,340.16,340.16,340.16,342.75,347.2,344.65,342.58,349.23,360.76,357.37,365.94,369.79,366.4,361.21,361.15,361.15,354.59,354.42,337.06,341.75,339.62,335.22,338.08,329.11,327.99,325.36,331,334.59,338.28,331.11,330.02,330.02,325.35,319.54,300.48,307.49,316.3,320.43,318.19,319.88,312.13,307.94,308.8,310.99,295.26,295.26,306.81,298.27,300.82,307.16,314.27,315.76,317.21,322.32,313.61,311.93,313.96,310.53,312.93,301.16,307.01,304.47,303.61,312.68,316.42,321.43,319.2,314.93,317.12,315.18,313.62,317.85,319.45,319.45],"S&P500":[null,null,100,100.57,100.49,100.85,100.49,100.49,100.77,100.56,100.74,100.74,100.45,100.62,100.26,100.6,100.33,100.99,101.8,101.72,101.63,101.02,100.93,100.96,101.02,101.75,101.54,101.56,101.63,102.22,102.58,103.12,103.53,104.05,103.96,104.13,104.13,104.76,104.65,104.69,104.85,104.96,104.69,106.12,105.5,105.55,105.2,104.9,104.66,104.74,105.08,105.12,104.77,105.64,105.47,105.33,105.12,103.82,104.01,103.9,103.82,103.71,104.46,104.58,104.88,104.65,104.47,104.53,104.21,104.41,104.33,104.4,104.25,103.86,103.15,103.15,104.04,103.74,103.56,104.34,104.02,105.15,105.79,105.74,105.8,105.6,105.78,105.91,105.77,105.83,106.27,106.27,106.16,106.28,106.05,105.89,106.4,106.33,104.39,104.78,105.49,106.03,106.23,106.49,106.96,107,107,106.87,106.82,107.63,108.03,107.9,107.6,107.76,107.79,107.7,107.6,108.08,107.98,107.73,107.76,108.66,107.94,107.87,107.82,107.99,108.03,107.16,108.1,107.17,107.33,107.58,107.58,107.74,106.73,107.41,107.51,107.43,108.21,108.42,108.92,108.92,108.98,109.57,109.55,109.51,109.39,109.71,109.74,109.64,109.49,109.41,109.68,109.73,109.49,109.7,109.88,109.61,109.58,107.99,108.13,109.21,109.16,109.31,107.63,107.43,107.55,108.62,108.25,108.02,108.2,108.26,108.35,108.85,109.47,109.69,109.69,108.86,109.2,109.18,109.02,110.2,110.57,110.65,110.53,110.74,110.9,111.02,111.09,110.75,110.82,110.58,110.59,111.04,111.17,111.58,112.02,112.26,112.4,113.03,112.91,112.71,112.97,113.17,112.98,113.08,113.28,113.35,113.44,113.48,114.06,113.6,113.79,113.26,113.4,114.32,113.95,114.06,114.24,114.26,114.62,114.76,114.74,114.91,114.47,114.37,114.48,114.22,113.59,114.52,114.22,114.36,115.11,115.03,115.03,115.26,115.22,116.35,116.31,117.26,117.02,116.9,116.46,116.45,116.79,117.44,117.81,117.99,117.94,117.46,118.51,119.15,118.76,118.66,118.9,118.85,118.85,118.72,118.81,119.03,118.42,119.4,120.16,120.65,121.49,121.7,121.86,121.72,122.58,123.4,123.4,122.97,124.13,123.93,124.47,125.47,125.75,125.68,125.75,127.24,126.38,125.01,125.07,124.99,122.34,117.32,119.37,118.77,114.31,116.02,117.64,117.94,119.52,120.97,121.01,121.01,120.3,119.64,119.76,121.68,123.11,121.55,120.2,118.59,119.2,120.51,120.83,120.77,121.31,123.42,123.26,122.48,121.78,121.68,121.89,120.16,120.33,120.11,117.09,114.63,117.75,115.71,115.38,116.96,116.96,114.35,115.79,117.13,117.94,115.35,115.74,117.67,117.02,117.99,117.65,118.6,119.87,119.97,119.28,118.26,118.27,116.69,116.9,118.12,118.25,117.28,117.58,116.73,116.47,117.96,118.37,118.34,119.49,120.61,120.81,120.92,120.09,120.58,120.48,120.16,121.05,120.67,121.06,120.81,120.53,120.53,119.13,120.65,119.82,121.12,121.66,121.75,122.79,122.7,123.08,123.22,123.43,122.93,123.24,123.11,122.85,122.36,122.57,121.79,122.01,120.34,120.61,119.57,120.31,120.4,120.77,120.17,120.17,121.21,122.23,123.31,123.74,122.86,123.94,124.07,123.94,124.44,124.7,124.21,124.09,124.32,124.92,126.05,125.67,124.85,124.13,124.73,124.6,125.22,125.8,126.25,126.6,126.57,126.39,125.49,124.98,125.78,124.83,125.82,126.23,126.54,126.8,126.75,126.54,127.32,128.3,128.33,129.06,128.49,128.51,128.51,128.3,127.94,127.47,127.19,127.43,127.91,127.95,128.63,128.66,127.95,128.63,128.79,129.8,129.76,129.3,129.13,128.71,129.06,129.06,129.53,129.48,129.57,128.51,127.8,127.75,127.57,123.38,120.84,122.56,121.83,124.45,124.42,122.63,122.59,122.06,121.39,117.64,119.83,117.75,116.98,118.81,120.1,121.37,120.61,121.28,122.04,124.63,124.32,123.17,120.75,120.57,119.65,120.92,121.19,119.17,117.01,117.37,117.37,116.6,118.41,118.79,121.52,121.26,122.25,123.59,119.59,119.59,119.4,116.62,116.83,116.78,117.42,117.39,115.15,112.76,112.77,111.03,109.28,107.03,104.13,104.13,109.3,110.23,110.09,111.03,111.17,108.42,112.14,112.93,114.02,114.49,115.01,114.99,114.38,115.61,115.87,116.75,118.29,118.29,116.61,116.87,117.03,118.02,117.1,116.93,118.74,119.77,119.87,120.69,121.25,120.98,119.85,119.93,120.02,121.56,121.93,121.61,122.93,122.93,123.12,123.34,122.9,123.69,123.84,123.74,123.68,123.33,124.18,123.69,123.55,122.75,121.75,121.49,123.27,123.64,124.5,124.39,125.01,125.47,125.46,125.09,126.44,124.04,123.94,124.83,124.25,124.7,125.54,126.99,126.99,127.26,127.53,128.12,128.25,127.48,127.92,127.92,128.77,128.69,128.75,128.46,128.66,128.66,128.79,129.93,129.65,129.6,130.21,130.35,130.47,129.49,129.22,130.46,129.88,127.74,127.53,127.15,127.62,124.54,125.54,126.27,127.39,126.65,125.79,126.86,126.51,125,125.17,125.17,124.12,123.26,123.52,121.89,121.55,124.16,125.17,125.94,127.26,127.85,127.81,127.55,128.07,127.87,127.98,129.23,129.61,130.84,130.68,130.45,129.21,129.05,129.55,130.29,131.29,131.68,132.69,132.69,132.45,131.81,131.97,132.56,132.87,133.48,133.5,133.05,132.18,132.65,131.83,132.21,133.11,133.74,133.03,134.02,133.8,133.45,132,130.81,129.86,125.99,127.63,127.73,130.13,129.27,127.68,129.61,125.81,126.12,127.94,129.49,128.46,129.52,129.46,126.1,127.48,127.08,127.91,129.53,129.61,129.61,128.72,130.12,131.81,131.93,131.92,131.96,132.91,133.29,133.2,132.78,133.12,133.17,133.17,132.52,132.51,131.39,132.2,131.88,131.18,131.84,130.22,127.89,128.91,130.75,130.16,128.13,129.3,130.13,131.55,131.37,132.68,132.41,132.78,132.26,133.17,132.69,133.07,133.33,133.87,134.62,134.5,134.94,134.53,135.83,136.34,136.18,136.27,136.64,136.99,136.72,136.94,137.04,137.15,138.21,138.28,138.19,137.67,137.46,137.76,138.79,139.09,139.68,139.68,139.11,137.91,137,137.87,138.07,139.33,138.89,138.74,139.14,140.34,140.35,141.35,141.4,141.34,141.97,142.67,142.79,142.76,142.76,143.5,143.5,142.67,143.09,144.29,143.27,143.78,143.38,144.08,145.04,144.62,145.63,145.41,145.68,146.9,147.47,147.47,147.08,147.12,147.29,145.96,143.66,145.11,144.98,145.43,142.86,143.9,146.05,147.69,148.19,147.39,148.47,148.72,149.68,149.43,149.71,149.71,149.27,149.97,149.4,147.83,142.88,138.55,138.03,131.93,130.84,136.87,133.02,138.63,133.93,131.65,121.65,127.65,121.42,109.87,120.07,105.68,112.02,106.21,106.71,102.09,99.1,108.39,109.64,116.49,112.56,116.34,114.47,109.42,111.92,110.22,117.98,117.79,121.8,123.56,123.56,122.31,126.05,123.28,123.99,127.32,125.04,121.2,123.98,123.92,125.64,127.49,126.82,130.19,128.99,125.37,125.91,127.04,126.16,127.61,129.76,129.78,127.12,124.9,126.34,126.83,130.83,129.46,131.61,130.59,130.9,130.9,132.51,134.47,134.19,134.83,135.34,136.45,138.31,137.85,141.46,143.16,142.05,141.29,132.96,134.7,135.82,138.4,137.9,137.98,137.2,138.09,138.69,135.1,136.58,133.27,135.23,137.31,138,138.63,138.63,140.83,139.31,140.4,139.61,141.07,139.75,141.62,142.91,142.42,142.82,144.03,144.27,145.1,143.31,142.42,143.47,142.55,144.32,143.78,144.88,145.92,146.45,147.39,148.34,148.43,148.84,147.65,149.72,149.41,149.38,149.79,150.13,149.47,149.95,150.46,151.97,152.52,154.07,154.33,155.37,155.03,156.2,158.6,153.03,151.78,151.78,147.57,150.54,147.89,147.97,149.86,150.64,149.94,148.68,147.02,145.32,146.85,143.36,143.79,146.09,148.44,147.73,148.95,149.74,148.3,150.97,148.86,151.45,152.66,154,156.53,155.54,154.51,154.28,154.3,151.78,152.5,152.16,152.96,153.48,150.63,150.17,144.87,146.61,144.83,146.61,149.22,152.51,155.48,155.43,157.25,157.03,158.23,156.66,158.79,160.64,159.87,158.02,158.64,157.56,158.45,161.01,160.76,160.76,161.14,160.4,162.21,162.5,162.4,163.84,163.52,163.97,162.67,162.46,162.26,161.55,163.64,163.93,164.87,164.29,163.65,163.31,163.43,164.01,164.01,165.44,165.07,165.29,166.36,163.9,165.06,166.01,168.47,169.4,168.29,168.36,168.74,168.11,166.9,166.9,168.25,170.6,170.65,170.14,170.76,170.5,166.12,167.74,164.5,167.15,169.47,169.64,171.48,172.15,173.42,173.23,173.17,173.46,174.27,174.27,174.18,174.12,173.35,173.03,171.69,171.91,173.86,169.6,168.8,172.81,171.42,169.18,166.91,170.16,169.25,171.64,172.68,174.47,174.65,175.79,175.51,176.02,173.42,173.31,174.53,173.2,172.25,173.15,176.03,175.88,175.33,175.96,178.04,178.04,180.61,180.44,180.7,181.46,182.87,182.83,183.43,182.68,184.71,185.38,184.39,183.14,184.84,183.14,185.14,185.47,185.43,185.27,186.53,185.19,185.69,184.45,184.58,186.09,187.46,185.51,183.9,179.95,182.14,184.86,184.39,182.82,182.28,184.21,184.06,185.89,185.49,185.84,186.06,186.2,186.2,186.11,186.38,185.7,187.34,187.19,187.23,186.89,187.75,188.12,188.46,188.08,187.07,186.99,184.53,187.12,188.08,187.87,188.96,189.59,190.03,190.09,190.34,191.33,192.77,192.77,192.38,193.02,191.37,193.53,194.2,193.51,193.74,193.11,191.65,188.61,191.47,193.05,193.44,195.4,195.87,194.94,194.91,195.73,194.67,194.31,195.9,195,196.17,196.49,196.31,196.51,196.76,197.57,197.89,198.41,197.01,194.89,195.13,196.72,198.4,198.7,199.14,197.98,199.72,200.58,200.31,200.37,200.94,200.88,200.88,200.19,199.93,199.01,197.47,197.92,196.78,198.45,198.14,196.34,193.01,192.85,194.68,197.05,197.33,196.79,192.78,193.08,190.78,192.97,190.47,192.47,193.26,194.87,194.49,193.16,192.69,193.27,196.57,198.04,198.71,200.18,200.91,201.51,201.3,202.25,202.62,201.6,203.58,203.97,204.34,205.09,206.42,207.28,208.06,208.24,207.51,205.8,205.92,207.4,207.4,208.2,207.66,208.37,208.07,207.41,207.75,208.23,208.23,203.5,206.18,202.27,199.88,202.72,201.01,203.37,207.58,208.22,206.72,208.7,206.79,205.25,208.6,206.78,204.65,202.32,205.92,208.01,209.31,209.31,212.2,211.99,212.29,211.65,211.1,212.44,212.31,208.19,207.99,207.15,206.85,208.74,209.33,206.35,206.52,206.52,202.72,200.76,198.54,194.79,195.33,192.95,192.66,191.62,196.29,200,201.37,203.27,198.31,199.33,198.59,200.26,203.17,199.49,195.7,194.95,198.03,198.2,194,192.61,192.61,190.66,187.15,189.95,194.2,193.72,190.73,194.28,193.26,191.73,186.07,184.72,189.47,188.66,186.21,184.83,188.79,193.01,195.39,197.67,197.59,199.82,197.37,200.2,201.21,202.65,205.14,203.84,200.65,201.34,202.97,200.42,198.47,199.32,198.79,195.43,194.76,196.94,194.55,194.55,194.51,197.63,197.51,194.6,189.2,190.28,184.92,185.31,189.89,183,184.04,184.93,190.46,183.67,182.62,176.77,177.21,174.29,174.06,178.22,177.52,181.1,173.78,172.77,172.79,176,174.57,176.22,179.72,184.17,184.17,183.01,181.64,184.99,181.97,182.54,184.28,182.29,177.95,172.77,166.07,165.45,167.86,162.4,162.76,162.76,166.74,166.53,168.11,173.25,172.74,169.26,169.14,167.66,169.43,169.43,169.69,170.3,172.85,172.7,170.71,169.14,168.38,167.88,171.1,169.67,174.36,175.39,177.11,175.46,175.69,173.66,178.21,180.37,182.93,182.42,181.2,184.03,183.89,183.59,183.36,182.59,186.47,186.34,189.57,190.32,190.68,189.3,189.73,187.28,183.27,182.86,183.4,185.98,179.72,178.52,176.55,175.17,175.69,173.81,173.81,173.09,176.27,177.43,180.14,182.05,174.18,174.77,172.79,171.55,172.73,170.78,167.86,166.44,163.57,161.88,161.54,164.72,161.24,158.81,162.92,167.9,167.56,165.85,161.2,159.99,158.95,158.43,162.54,158.7,162.9,164.76,163.66,162.36,166.21,168.19,170.92,169.66,168.63,172.78,171.49,170.79,166.52,164.76,167,168.6,169.55,166.03,175.23,176.85,175.27,176.79,175.34,174.79,175.63,174.94,177.32,178.37,178.37,178.32,175.56,175.28,180.71,180.55,180.34,177.11,174.56,174.23,175.55,174.25,176.74,178.03,176.95,172.54,170.62,169.09,169.26,171.78,169.29,170.29,170.29,169.6,167.56,170.49,170.05,170.05,169.37,170.65,168.66,172.51,172.38,173.58,175.82,176.42,177.12,177.12,176.76,174.01,172.68,175.95,178.04,177.91,177.88,179.84,180.29,177.95,180.55,182.44,185.12,183.21,182.08,184.42,182.38,180.77,181.17,183.24,183.19,183.7,181.17,180.66,180.66,177.04,176.76,177.71,175.83,176.37,175.84,175.01,176.34,179.18,179.31,176.56,176.81,173.54,171.03,170.77,173.59,172.37,175.4,173.47,175.02,177.29,174.37,174.89,175.88,176.17,175.89,178.39,179.41,182,182.68,181.62,181.16,181.81,181.81,181.99,181.99,181.23,183.64,183.26,183.86,184.02,184,182.91,183.07,183.23,180.33,179.64,183.16,184.67,184.6,182.46,181.18,179.87,183.2,183.28,182.44,183.26,182.95,182.66,183.2,182.03,184.19,185.93,185.66,185.69,183.61,182.27,183.86,186.26,186.26,186.26,185.13,186.95,189.67,189.29,189.73,189.01,190.18,190.4,192.17,193.5,193.66,196.02,195.3,195.3,194.38,193.36,194.08,192.59,191.72,193.92,193.85,194.72,197.11,197.34,197.34,196.95,195.39,194.83,195.3,196.62,198.07,199.75,199.55,200.32,201.74,202.22,200.85,200.92,201.73,202.29,202.26,200.96,202.95,203.25,202.7,199.9,199.39,198.33,200.12,199.28,197.88,197.93,197.71,198.85,196.55,195.07,193.56,193.54,194.87,194.33,196.47,193.83,195.13,196.35,199.2,199.97,199.65,200,200,199.17,197.78,197.14,197.42,198.75,197.62,197.86,199.53,197.11,197.25,196.82,194.97,191.78,191.34,192.11,189.28,189.32,190.44,189.92,189.93,187.32,188.84,188.6,190.82,192.03,193.03,193.86,192.65,191.68,193.71,193.69,191.09,189.47,187.09,186.77,188.13,185.43,183.24,182.36,184.55,185.74,187.7,191.24,193.03,193.37,193.92,194.11,192.55,195.55,195.39,199.12,199.43,199.67,199.93,201.4,201,201.81,201.81,201.93,201.54,201.74,201.55,202.31,203.5,202.4,202.28,201.49,203.1,203.93,204.73,205.67,208.48,209.03,209.01,209.96,211.19,208.09,210.24,210.58,210.58,211.48,211.78,211.86,211.26,210.06,208.38,207.66,208.04,210.98,210.67,211.86,211.72,211.88,211.88,211.09,209.9,211.75,214.36,214.83,215.45,215.63,216.76,216.62,218.26,218.13,214.62,217.3,219.62,218.92,219.42,221.23,221.36,222.63,222.42,219.38,221.48,222.77,221.7,221.7,220.37,220.65,225.31,225.38,224.53,224.91,224.54,225.72,227.52,227.25,224.93,226.09,228.42,226.93,226.68,229.21,228.77,228.12,226.64,228.07,229.36,231.4,232.15,231.82,231.12,230.47,232.46,232.72,232.72,232.25,230.57,230.82,227.97,230.5,230.42,230.75,228.57,230.27,226.92,224.19,223.73,222.44,221.94,220,221.92,224.58,224.62,223.6,225.88,226.6,223.03,222.27,224.3,227.11,229.46,229.76,229.76,230.93,231.31,231.26,232.38,235.1,234.61,234.88,235.1,235.69,235.05,233.31,234.95,234.95,235.01,233.27,231.88,233.74,234,234.36,237.13,237.08,236.82,237.43,238.07,240.1,240.66,240.57,242.41,243.02,243.02,242.41,242.03,241.29,242.24,242.62,242.84,241.85,242.49,244,245.24,245.24,246.57,246.82,247.01,249.53,247.34,248.71,249.41,251,247.51,245.57,243.82,246.45,246.07,240.37,239.13,241.79,241.98,240.78,244.58,241.24,236.8,229.7,232.08,230.29,235.59,236.69,236.7,240.69,241.61,245.51,246,248.39,247.9,248.95,246.73,249.56,248.77,249.17,247.68,247.67,250.17,250.17,244.88,244.49,243.75,239.54,242.31,243.4,245.99,247.84,249.18,249.49,249.56,248.83,253.06,252.57,253.28,253.91,253.44,254.46,254.15,255.22,252.84,252.88,252.45,254.72,252.27,254.72,256.53,256,257.55,259.53,257.56,258.76,258.72,259.75,259.27,259.15,256.77,257.32,257.24,257.93,258.34,257.49,252.7,253.73,253.02,256.12,262.6,264.55,265.54,265.8,265.03,265.09,263.49,260.01,261.03,262.06,262.07,263.47,264.38,265.18,266.7,265.69,265.69,267.18,267.83,267.95,269.57,269.07,269.74,268.08,267.29,269.47,268.01,268,269.02,267.98,260.08,259.85,262.68,264.59,267.52,267.52,267.41,264.45,261.62,260.5,259.92,263.19,264.65,261.71,262.12,262.12,258.08,258.49,258.78,263.52,262.97,265.59,265.59,267.92,269.57,271,270.23,266.29,268.74,267.48,268.89,267.54,265.5,267.42,268.46,269.44,266.89,268.68,268.78,268.04,270.84,270.82,270.82,271.48,272.13,270.95,266.32,265,263.76,263.8,259.61,263.73,259.09,255.92,258.77,254.16,255.56,248.67,246.79,247.99,244.55,249.75,251.35,248.68,251.36,250.81,251.02,255.45,255.85,253,252.16,247.18,248.55,249.49,251.17,239.01,224.73,224.21,220.69,241.69,233.32,237.54,239.43,239.02,233.66,233.97,233.97,228.46,234.2,238.1,242.92,244.71,244.87,246.29,246.66,248.21,251.86,250.26,248.33,249.41,250.86,250.68,258.84,260.72,260.98,262.06,263.9,264.13,263.1,258.86,258.74,257.01,257.01,262.27,260.81,261.85,261.83,262.9,264.43,264.45,263.05,265.76,266,267.46,266.73,267.75,264.72,267.21,264.98,264.89,264.89,264.32,266.86,269.82,269.82,271.99,273.41,274.82,274.51,275.81,278.11,278.11,275.93,275.73,277.4,278.16,277.25,277.64,276.54,277.42,278.91,278.89,279.28,279.46,281.64,281.83,282.95,283,282.17,281.81,280.77,276.28,280.36,278.99,281.02,280.8,282.99,282.28,285.48,286.41,286.49,285.66,285.63,283.96,283.27,282.14,286.42,285.2,286.38,287.06,287.97,286.13,286.13,284.15,285.6,287.98,287.07,287.67,288.45,289.31,291.76,291.62,292.99,292.62,292.33,293.73,295.17,296.47,294.84,294,292.53,294.25,295.03,296.23,297.24,297.42,297.44,298.53,297.39,299.12,298.3,290.21,294.74,294.28,295.46,293.6,295.15,298.3,298.31,296.72,298.45,300.81,304.5,305.2,305.19,302.16,302.95,303.48,299.91,301.01,297.65,298.02,302.61,303.24,303.43,298.41,298.26,295.52,293.08,294.18,289.6,292.45,296.97,299.66,301.73,301.73,303.35,301.73,302.47,303.38,303.7,304.29,303.23,302.97,305.01,305.65,302.39,301.91,301.19,297.69,300.06,302.7,304.65,306.04,307.02,307.02,306.93,305.86,305.44,303.19,303.76,305.69,307.59,306.53,306.55,308.54,309.03,308.43,306.78,307.57,307.38,307.38,301.04,304.52,306.19,306.29,307.83,309.08,309.06,308.66,307.33,308.99,306.39,304.84,301.1,307.03,308.47,307.45,307.44,302.63,302.78,302.78,303.09,304.78,303.92,306.02,302.85,305.16,307.65,306,304.67,304.79,301.91,304.25,302.53,298.52,301,300.35,300.1,295.53,293.74,296.72,297.46,293.41,292.6,288.17,291.47,290.38,291.96,286.88,282.08,280.97,289.15,291.22,291.55,291.55,292.84,293.06,300.41,302.27,301.92,304.99,308.59,311.05,311.86,315.62,314.87,312.87,316.14,314.83,317.34,317.73,316.18,316.05,319.29,320.22,318.92,321.51,326.2,324.96,327.7,328.32,327.79,329.71,332.23,328.12,327.88,325.69,329.21,329.77,331,331,333.02,333.08,335,335.72,336.6,337.04,334.55,335.91,327.03,328,327.16,321.86,327.5,329.14,334.58,332.68,328.64,332.2,332.2,330.97,326.22,325.9,325.87,325.71,329.54,332.15,331.43,331.44,331.44,333.84,332.35,331.41,334.11,335.52,332.86,334.11,335.38,333.67,330.3,329.67,332.58,332.13,328.12,328.28,328.33,329.02,324.03,329.41,331.72,336.63,342.65,342.08,341.48,343.59,343.39,342.28,343.18,345.42,344.83,343.03,340.67,341.39,338.43,339.9,338.95,340.03,339.96,342.41,341.56,340.42,338,339.56,343.15,341.86,341.86,339.86,338.22,336.24,339.13,337.49,335.97,334.47,338.28,338.84,343.9,343.9,341.3,341.22,342.96,340.31,339.74,338.89,339.55,342.04,344.31,346.3,345.54,343.93,345.98,345.79,345.71,341.87,342.99,339.24,340.62,341.59,343.57,339.42,337.66,340.01,342.04,342.98,341.94,335.72,334.01,335.23,340.53,325.7,326.72,334.39,333.1,337.46,336.27,334.91,328.48,325.11,324.37,317.82,306.06,320.54,318.94,318.13,318.13,323.21,325.3,327.93,327.8,328.01,323.19,319.89,321.42,321.46,312.09,312.96,309.35,305.31,308.88,318.74,323.38,325.5,324.12,326.79,329.12,329.12,328.59,327.46,324.71,321.8],"SK하이닉스":[null,100,103.17,101.53,102.51,104.8,108.19,108.62,112.66,110.48,109.83,107.64,107.64,106.66,108.3,107.31,110.92,112.66,112.88,116.38,116.38,116.38,117.25,117.9,115.28,117.25,117.25,116.38,119.21,115.07,109.17,110.7,105.79,104.59,108.3,110.04,108.95,111.14,110.48,109.61,103.71,100.44,101.97,101.97,104.15,102.84,107.75,106.55,104.8,104.8,107.42,111.35,109.83,106.55,107.31,102.07,103.93,103.82,106.22,105.79,108.08,110.7,110.92,112.01,111.14,110.26,113.1,111.35,109.83,107.86,108.73,106.99,106.66,106.99,108.62,108.73,107.42,109.61,108.84,112.23,113.54,114.41,114.41,117.25,117.03,117.9,117.9,120.96,120.96,122.05,122.05,124.24,124.24,121.4,123.14,120.74,121.4,120.74,119.43,121.62,118.34,122.27,120.31,121.83,121.83,124.67,126.42,125.33,124.45,123.14,124.67,122.49,122.49,123.36,123.8,127.29,125.55,128.38,129.48,132.31,132.1,137.12,139.74,141.48,141.92,141.92,147.38,151.09,146.72,149.56,147.16,144.76,143.67,148.47,148.69,145.41,146.94,150.66,150.44,154.15,155.24,155.46,154.59,155.02,155.68,155.46,159.39,153.71,145.85,149.34,141.05,144.1,143.01,148.47,143.01,139.74,139.96,144.76,140.17,140.61,134.06,142.14,142.14,144.32,144.98,146.29,146.72,148.91,148.47,148.69,149.34,148.25,147.6,149.56,149.78,150,148.69,152.62,156.55,155.9,158.52,161.14,163.1,165.28,167.69,168.56,174.02,172.93,176.2,181.44,181.44,188.43,188.43,179.91,181.66,181,181,181,181,181,181,181,193.67,194.54,193.23,187.99,183.84,182.31,176.64,172.49,177.29,184.93,178.6,178.38,171.83,171.18,174.24,179.48,186.24,182.1,184.28,182.31,179.91,181.66,179.91,179.04,179.69,182.1,179.04,180.13,181.22,179.26,185.59,189.52,184.93,185.81,181.44,180.35,179.91,167.69,169,172.71,170.09,169.21,165.94,171.83,171.83,169.87,167.69,165.94,165.28,168.56,175.11,175.11,168.12,167.47,167.47,161.57,163.97,167.03,167.03,167.25,169.65,168.34,173.14,170.74,167.9,159.17,158.52,162.45,158.73,162.45,161.79,164.19,160.04,155.24,155.68,158.08,165.5,164.85,164.41,159.61,160.48,162.45,157.64,153.28,153.28,155.24,161.35,160.26,162.66,169.65,169.43,169.43,169.43,167.03,164.85,167.9,165.72,168.78,169.21,171.83,167.69,167.69,169,170.96,179.91,180.57,182.31,181.88,185.37,196.51,198.03,195.63,196.07,196.29,195.63,193.01,193.45,181.44,183.41,177.73,175.33,175.33,177.51,177.51,178.6,175.55,181,175.33,175.98,175.55,177.29,183.41,183.84,183.41,180.79,184.72,191.92,184.28,184.28,179.26,179.91,188.86,190.17,184.5,184.5,181.44,181,181.22,181.22,182.31,182.1,187.34,187.99,186.46,184.72,189.96,189.3,191.92,194.54,194.54,208.08,206.55,207.86,206.33,206.99,207.42,203.93,199.56,196.07,198.69,198.69,198.47,193.01,194.76,193.01,193.01,188.43,189.96,183.41,183.62,191.7,193.23,195.41,185.15,184.06,186.03,182.31,187.12,182.75,187.99,185.59,188.21,186.24,191.27,190.61,189.52,186.9,193.89,194.98,193.45,194.98,197.16,191.92,178.38,182.53,175.76,181.44,187.99,187.55,188.43,186.9,181.66,181.88,173.36,176.2,174.24,170.31,163.97,164.63,165.72,165.72,163.1,162.66,163.1,171.18,174.24,177.07,178.6,182.31,179.91,180.79,180.57,181.22,175.98,177.29,174.67,172.05,165.72,167.03,167.25,163.97,162.66,169.65,168.56,170.31,172.05,172.71,167.47,167.47,167.47,167.47,163.76,159.61,160.92,156.55,156.55,152.84,153.49,155.46,155.46,153.49,150.66,158.08,153.49,152.18,153.71,150,154.59,152.84,150.87,145.63,141.27,146.29,145.85,148.91,148.91,149.13,158.52,153.93,153.06,154.59,159.17,159.17,162.66,156.99,153.71,156.77,153.06,152.4,147.38,148.69,151.31,151.31,154.8,154.59,156.99,156.11,151.97,153.93,150.66,148.91,144.1,145.85,143.01,141.7,144.54,143.01,134.93,135.81,133.41,131.66,127.95,131,131.88,131.88,131.22,134.5,132.1,132.1,132.31,125.98,127.29,128.17,129.26,138.86,142.58,142.14,135.59,139.74,141.48,141.7,141.05,146.29,145.41,145.85,153.93,162.88,156.77,160.26,165.72,161.35,165.72,165.72,165.72,165.72,167.47,160.48,161.79,165.72,166.38,169,161.14,163.1,160.92,165.28,167.47,167.47,164.63,164.19,160.92,152.84,152.84,153.06,152.18,148.69,148.69,145.63,145.41,147.82,145.85,146.94,148.69,148.03,148.47,153.93,165.72,166.16,159.17,158.73,160.26,157.86,162.01,167.25,166.81,174.45,171.18,172.49,170.09,169.87,171.62,171.18,170.52,174.02,175.55,175.11,172.93,178.6,175.76,176.86,171.4,175.11,171.62,174.67,172.49,172.49,176.2,175.55,175.55,174.45,175.33,165.94,162.45,160.48,162.88,162.66,156.99,156.33,154.8,153.49,150.44,148.47,147.6,146.07,143.89,144.32,143.89,142.58,145.41,142.14,142.14,142.14,142.79,145.85,146.72,143.45,138.65,137.77,139.08,138.43,146.72,146.94,143.89,146.07,145.63,150.44,153.28,151.75,152.84,155.9,150.87,153.28,149.34,147.16,152.4,159.17,164.85,163.1,166.38,166.16,162.88,163.1,167.69,171.18,172.05,169.43,172.93,174.24,168.12,172.27,167.9,169.65,166.16,164.63,157.21,160.04,157.86,160.04,162.66,162.66,167.9,167.9,166.81,163.97,166.81,165.5,161.14,162.45,156.77,159.39,160.04,160.04,169,169.43,168.12,174.67,181.22,178.82,184.06,181.44,180.35,180.35,180.35,173.58,173.36,175.11,180.57,179.48,180.79,182.1,178.82,181.88,177.73,179.48,179.04,173.58,173.58,175.33,175.33,176.64,176.64,172.49,174.67,175.76,177.29,179.91,176.86,169,169.21,172.71,169.65,174.67,181,181,181.22,177.95,179.04,181.44,184.93,185.81,182.31,182.53,179.69,177.51,181.66,182.1,182.1,186.03,186.68,186.24,180.57,176.64,178.38,178.38,179.69,180.57,180.79,176.64,175.76,171.83,169.65,172.05,175.98,176.2,176.2,175.98,182.1,191.92,193.45,202.62,203.06,204.37,207.42,206.55,204.8,204.8,206.99,209.61,205.46,205.46,206.77,206.33,205.9,205.24,212.66,216.16,215.94,219.43,219.43,214.41,216.59,216.16,218.12,216.81,220.52,215.5,215.5,215.5,210.26,213.76,205.24,204.15,206.77,212.01,213.32,219.43,216.81,215.72,217.9,218.34,222.71,228.17,229.26,222.71,225.98,227.07,224.89,217.25,213.97,206.55,202.62,191.92,201.09,202.62,205.9,207.21,202.18,202.18,194.54,186.68,180.79,180.13,175.98,175.55,159.61,150.66,163.32,151.53,171.83,184.5,176.2,181.88,182.75,181.88,171.18,174.67,173.8,181.44,187.34,184.5,185.59,183.62,177.73,179.69,179.69,177.51,183.62,179.04,177.51,183.19,180.35,177.73,180.35,182.1,182.75,182.75,182.75,176.86,176.86,179.91,179.91,185.59,184.5,187.12,182.53,175.98,178.82,177.07,180.57,183.62,182.1,177.51,177.73,178.82,177.73,183.19,177.95,182.53,181.88,193.67,191.48,197.38,198.69,196.07,198.25,193.23,186.03,179.04,186.46,189.52,188.21,186.46,185.37,183.62,187.77,184.06,184.72,182.53,185.81,186.24,184.28,186.46,187.77,185.15,182.75,181.22,180.79,181.22,181,181.22,180.57,181,179.48,183.62,181.66,179.91,182.75,180.79,181.44,181.66,186.24,180.79,178.6,178.17,176.2,177.07,175.98,177.73,177.51,176.86,176.2,175.11,175.11,170.52,163.76,156.77,162.66,164.85,168.12,172.05,172.71,169.87,163.97,164.19,164.85,171.83,171.83,171.18,173.36,168.78,167.25,171.18,174.67,178.82,177.95,179.48,182.75,184.5,177.51,182.53,184.06,181,180.13,183.41,183.41,183.41,183.41,181.66,181.22,182.1,181,181,186.68,192.58,188.86,190.17,186.24,189.3,186.03,182.97,181.88,183.19,181.66,180.35,181,178.38,174.45,173.8,177.73,181.66,187.99,188.43,187.77,188.86,189.96,192.36,195.85,213.97,214.19,213.97,214.41,211.35,218.34,215.28,212.23,217.03,215.72,212.88,219.43,237.99,243.45,251.09,257.64,251.09,263.1,254.37,252.18,255.46,256.55,256.55,260.92,258.73,253.28,245.63,253.28,257.64,257.64,252.18,253.28,258.73,258.73,275.11,284.93,286.03,293.67,301.31,290.39,281.66,290.39,284.93,278.38,283.84,284.93,284.93,287.12,280.57,294.76,281.66,280.57,268.56,267.47,272.93,283.84,283.84,272.93,278.38,272.93,274.02,275.11,275.11,275.11,288.21,289.3,283.84,275.11,290.39,298.03,302.4,296.94,324.24,308.95,308.95,315.5,320.96,310.04,305.68,295.85,298.03,290.39,299.13,305.68,298.03,306.77,305.68,310.04,301.31,301.31,294.76,291.48,290.39,294.76,288.21,293.67,289.3,306.77,307.86,312.23,312.23,313.32,314.41,305.68,300.22,304.59,299.13,300.22,300.22,301.31,302.4,289.3,290.39,289.3,287.12,294.76,283.84,283.84,279.48,287.12,288.21,288.21,281.66,282.75,283.84,268.56,260.92,256.55,258.73,256.55,264.19,264.19,267.47,267.47,260.92,268.56,268.56,274.02,272.93,277.29,280.57,275.11,281.66,280.57,280.57,278.38,267.47,268.56,279.48,277.29,280.57,282.75,276.2,271.83,266.38,266.38,270.74,275.11,280.57,275.11,272.93,278.38,271.83,267.47,268.56,272.93,269.65,265.28,260.92,262.01,268.56,269.65,269.65,265.28,259.83,258.73,255.46,260.92,258.73,255.46,253.28,248.91,248.91,245.63,253.28,262.01,264.19,262.01,257.64,253.28,245.63,230.35,219.43,221.62,221.62,221.62,227.07,223.8,223.8,224.89,229.26,225.98,227.07,225.98,225.98,232.53,235.81,232.53,233.62,231.44,228.17,231.44,224.89,229.26,232.53,234.72,234.72,227.07,233.62,233.62,233.62,233.62,230.35,227.07,228.17,225.98,218.34,224.89,218.34,218.34,213.76,210.7,208.95,205.24,205.24,199.78,200.87,204.8,214.85,212.01,213.32,213.76,210.26,215.07,218.34,222.71,221.62,232.53,224.89,232.53,234.72,230.35,231.44,233.62,234.72,237.99,236.9,234.72,232.53,242.36,244.54,241.27,240.17,243.45,260.92,259.83,260.92,256.55,252.18,253.28,248.91,254.37,262.01,257.64,258.73,265.28,262.01,269.65,263.1,265.28,264.19,269.65,270.74,266.38,263.1,271.83,277.29,278.38,279.48,275.11,278.38,277.29,286.03,286.03,286.03,280.57,274.02,272.93,277.29,271.83,279.48,280.57,282.75,280.57,277.29,276.2,277.29,272.93,259.83,259.83,257.64,257.64,247.82,263.1,263.1,263.1,263.1,270.74,271.83,268.56,268.56,268.56,282.75,288.21,289.3,277.29,284.93,290.39,287.12,287.12,287.12,287.12,267.47,268.56,268.56,268.56,272.93,281.66,281.66,260.92,257.64,257.64,257.64,257.64,253.28,253.28,253.28,253.28,270.74,270.74,269.65,269.65,263.1,257.64,257.64,262.01,264.19,257.64,253.28,255.46,254.37,246.72,247.82,244.54,243.45,242.36,246.72,240.17,235.81,237.99,245.63,245.63,246.72,241.27,235.81,242.36,236.9,239.08,245.63,241.27,240.17,239.08,239.08,234.72,234.72,240.17,241.27,237.99,245.63,241.27,245.63,247.82,242.36,245.63,246.72,236.9,235.81,224.89,231.44,233.62,235.81,235.81,233.62,233.62,233.62,227.07,231.44,230.35,225.98,216.16,216.38,213.76,212.66,210.48,206.33,207.86,201.31,196.94,200,207.42,208.08,205.24,198.69,191.05,194.54,201.97,201.09,205.02,206.99,204.59,203.71,205.24,205.24,215.5,220.52,218.34,222.71,223.8,218.34,218.34,219.43,218.34,217.03,213.76,212.01,210.7,212.88,212.88,215.07,210.26,207.64,200.44,203.71,203.71,203.71,211.14,212.01,208.95,210.48,207.86,204.37,203.49,205.46,207.64,201.97,203.49,207.86,201.75,200.22,198.91,200.44,197.38,197.38,197.38,197.38,206.99,203.06,200.87,199.13,196.51,192.14,192.14,187.77,182.31,180.13,179.04,177.29,176.42,181.44,181.44,188.21,196.07,196.29,199.13,199.13,196.94,205.24,207.21,208.52,207.86,209.17,202.84,196.94,197.6,200.44,204.15,205.02,196.51,182.1,180.57,183.19,184.5,180.57,184.5,188.86,191.48,194.76,194.54,204.15,198.47,200,199.78,191.48,193.01,188.43,186.03,186.03,189.74,185.81,181.44,182.75,185.59,184.93,178.82,176.86,176.86,172.27,172.05,177.95,177.07,179.69,178.6,175.11,171.18,172.49,170.96,170.31,172.93,169.87,168.12,168.12,165.94,163.76,163.76,165.28,165.07,176.86,177.73,181.44,187.77,188.86,190.61,189.52,187.12,187.34,187.77,185.81,186.68,191.27,191.27,191.27,199.56,199.56,199.78,198.03,193.23,199.56,199.56,201.31,194.54,198.25,207.21,207.21,204.15,197.82,203.93,200.22,202.84,200.87,201.97,199.13,194.54,202.4,198.69,196.51,195.2,195.2,192.36,190.61,195.85,194.1,189.52,186.9,181.88,184.06,177.07,172.71,172.49,183.41,182.75,182.53,189.74,193.23,190.61,186.68,193.01,189.74,193.89,193.45,190.39,184.5,184.72,182.97,194.54,198.03,200.44,197.16,193.67,194.98,193.23,191.27,192.58,191.48,194.54,190.39,186.68,190.83,193.89,195.41,195.41,196.94,196.07,193.67,193.67,193.67,190.61,189.74,188.43,190.39,188.65,197.38,200.66,204.37,212.45,214.41,213.76,213.32,225.98,238.43,238.43,240.83,237.12,240.83,240.83,237.34,237.34,235.81,239.52,251.97,250.66,260.92,259.39,259.83,259.61,250.66,253.49,251.31,248.91,248.03,247.82,246.72,249.56,253.71,251.53,256.77,257.42,254.8,248.47,244.1,240.83,247.6,251.97,249.13,257.64,255.9,257.21,256.55,255.24,251.31,248.91,247.6,246.72,270.74,279.48,269.43,273.14,260.92,262.01,262.23,266.16,258.95,258.73,258.73,251.75,250.87,250.87,252.84,250.66,255.9,254.15,254.37,253.28,263.97,254.37,253.06,258.95,260.7,265.94,262.01,260.26,260.7,258.08,258.73,248.25,253.06,254.8,258.73,266.81,267.25,259.83,260.26,257.64,254.37,256.11,255.46,251.09,250.44,250.44,250.44,250.44,250.44,251.97,262.45,262.88,262.88,260.92,260.26,271.18,272.27,270.96,283.84,283.84,274.45,275.55,270.74,276.86,278.38,262.01,260.04,260.04,253.93,262.66,273.58,274.67,290.39,284.72,278.6,279.48,284.93,287.77,283.84,292.79,288.86,283.62,286.9,288.21,286.68,284.06,279.48,285.37,286.9,284.72,292.36,289.52,286.24,274.89,274.24,274.24,278.38,281.44,286.03,286.46,298.47,305.68,305.68,301.75,306.77,306.77,306.99,306.99,307.64,306.55,308.95,308.95,310.92,298.69,297.82,300.22,296.94,300,291.48,296.94,292.79,292.79,288.43,286.03,297.38,308.52,311.35,307.42,308.95,300,296.94,294.76,298.91,294.1,289.74,294.54,288.86,301.31,301.31,311.79,311.79,311.79,327.51,324.67,325.11,320.52,330.35,326.64,325.33,341.7,352.4,353.28,335.81,344.98,341.05,341.05,363.54,362.01,355.68,360.04,375.33,363.76,361.79,357.21,353.49,351.97,358.73,349.78,341.7,371.18,370.74,369.87,385.59,395.63,389.08,399.56,405.02,406.77,391.27,410.48,399.13,395.63,399.34,399.34,411.35,409.17,410.92,391.05,390.17,398.03,378.38,374.67,373.36,392.58,372.49,388.21,384.06,380.35,380.35,379.04,378.17,378.17,392.14,388.65,382.97,392.79,401.31,404.59,404.59,421.4,414.63,415.07,419.21,431.66,436.68,433.62,439.96,442.14,442.14,427.29,413.1,424.02,422.05,422.93,422.93,453.06,454.15,463.97,469.43,484.72,482.53,486.9,512.01,509.83,518.56,510.92,486.9,491.27,517.47,516.38,516.38,514.19,506.55,515.28,502.18,515.28,509.83,520.74,521.83,526.2,508.73,502.18,508.73,481.44,463.97,457.42,447.6,447.6,455.24,414.85,418.78,427.07,412.45,424.89,422.05,378.17,340.83,357.42,369.65,356.77,374.45,386.46,397.16,407.64,407.64,436.03,423.36,436.03,420.52,417.25,405.02,392.14,382.1,391.48,370.52,379.26,379.91,367.47,337.99,348.03,341.48,342.79,339.52,343.23,368.56,355.46,355.46,355.46,355.46,333.62,343.01,353.71,356.99,360.92,394.98,401.31,381.22,381.22,369.21,369.21,380.13,403.71,388.65,388.65,407.64,406.11,406.11,421.18,412.01,427.95,408.95,416.81,410.04,427.95,432.75,438.86,427.95,415.5,425.76,406.77,397.82,423.58,421.83,427.51,427.51,437.77,420.52,405.68,399.34,377.73,389.08,374.89,372.49,372.49,368.56,385.81,386.46,386.68,367.47,351.75,349.13,346.72,360.04,366.81,377.73,364.85,368.78,372.05,375.11,384.5,383.19,391.48,401.75,400.66,382.1,367.9,370.31,367.9,367.9,371.4,381,379.69,379.69,373.8,397.16,436.24,425.76,425.11,447.6,444.32,424.24,425.76,432.75,458.52,468.34,462.88,475.98,492.36,479.26,482.53,482.53,482.53,482.53,482.53,434.93,416.81,417.25,434.06,444.32,443.23,432.53,436.03,434.28,455.24,458.52,462.88,458.52,477.07,462.88,457.42,447.6,437.77,443.23,434.93,415.28,415.28,406.33,421.62,420.09,420.09,410.26,410.04,434.28,436.03,446.51,449.78,443.23,448.69,458.52,470.52,461.79,454.15,467.25,451.97,435.15,416.38,430.13,432.1,424.89,397.82,359.83,370.09,360.26,400,394.76,393.45,394.32,379.91,382.1,382.1,385.59,379.48,395.2,389.3,402.62,397.38,394.76,387.55,387.55,406.11,406.11,406.11,416.59,415.5,415.07,425.76,433.41,449.78,437.77,446.51,435.37,441.05,437.77,429.91,436.68,443.23,442.14,454.15,462.88,446.51,453.06,453.06,474.89,490.17,490.17,500,503.28,524.02,514.19,514.19,541.48,543.67,538.21,537.12,561.14,566.59,608.08,624.45,639.74,620.09,637.55,623.36,609.17,608.08,590.61,591.7,615.72,613.54,648.47,643.01,655.02,651.75,646.29,588.43,587.34,594.98,586.24,587.34,588.43,580.79,572.05,573.14,575.33,597.16,563.32,563.32,575.33,564.41,572.05,560.04,582.97,587.34,606.99,603.71,603.71,584.06,574.24,557.86,534.93,548.03,566.59,570.96,567.69,586.24,587.34,558.95,568.78,573.14,579.69,597.16,604.8,628.82,663.76,670.31,717.25,722.71,759.83,728.17,776.2,776.2,766.38,788.21,780.57,778.38,734.72,762.01,758.73,786.03,863.54,863.54,863.54,863.54,863.54,863.54,934.5,906.11,898.47,922.49,987.99,1016.38,1060.04,1045.85,1051.31,1044.76,1113.54,1168.12,1137.55,1218.34,1240.17,1220.52,1353.71,1279.48,1264.19,1294.76,1266.38,1323.14,1351.53,1347.16,1336.24,1222.71,1323.14,1244.54,1227.07,1246.72,1137.55,1135.37,1133.19,1144.1,1187.77,1157.21,1174.67,1218.34,1205.24,1183.41,1187.77,1259.83,1235.81,1281.66,1233.62,1246.72,1209.61,1157.21,1203.06,1205.24,1194.32,1266.38,1275.11,1283.84,1283.84,1307.86,1397.38,1421.4,1421.4,1478.17,1519.65,1585.15,1620.09,1650.66,1624.45,1635.37,1611.35,1620.09,1635.37,1650.66,1668.12,1622.27,1615.72,1648.47,1674.67,1606.99,1746.72,1836.24,1879.91,1984.72,1812.23,1980.35,1965.07,1838.43,1831.88,1936.68,1912.66,1877.73,1938.86,1921.4,1921.4,1921.4,1921.4,1951.97,2072.05,2076.42,2194.32,2222.71,2399.56,2316.59,2316.59,2050.22,1853.71,2054.59,2017.47,1825.33,2048.03,2085.15,2030.57,1986.9,2126.64,2117.9,2305.68,2211.79,2198.69,2037.12,2152.84,2172.49,2037.12,2037.12,1906.11,1762.01,1958.52,1812.23,1912.66,1934.5,2000,2255.46,2179.04,2242.36,2270.74,2408.3,2480.35,2521.83,2462.88,2545.85,2672.49,2670.31,2674.67,2668.12,2820.96,2838.43,2823.14,2807.86,2807.86,3159.39,3159.39,3495.63,3611.35,3681.22,4104.8,4006.55,4314.41,4301.31,3971.62,4017.47,3810.04,3810.04,4235.81,4237.99,4237.99,4480.35,4897.38,4997.82,5093.89,5159.39,5152.84,5152.84,5017.47,4519.65,4172.49,4836.24,4471.62,4587.34,4694.32,4995.63,5200.87,5504.37,5862.45,6034.93,6373.36,5578.6,5722.71,6369,5836.24,5737.99,5786.03,5589.52,4775.11,5294.76,5115.72,4805.68,4532.75,4772.93,4759.83,4028.38,4176.86,4545.85,4021.83,4021.83,3851.53,4008.73,3995.63,4189.96,3840.61,3965.07,3384.28,3058.95,2886.46,3751.09,3421.4,3443.23,3641.92,3264.19,3104.8,3100.44,3111.35,3283.84,3478.17,3591.7,3591.7,3628.82,3275.11,3692.14,3777.29,3648.47,3663.76,3685.59,3777.29,3609.17,3655.02,3696.51,3521.83,3484.72,3596.07,3893.01,3914.85,4052.4,4045.85,3956.33,3705.24,3689.96,3840.61,3810.04,4054.59,4078.6,4017.47,4065.5,4065.5,4065.5,3860.26,3853.71,3877.73,4002.18,4019.65,4019.65,3871.18,3762.01,3670.31,3670.31,3504.37,3150.66,3098.25,2755.46,2777.29,2788.21,2670.31,2825.33,2670.31,2788.21,2783.84,2927.95,3246.72,3331.88,3096.07,3213.97,3052.4,3048.03,2759.83,2471.62,2480.35,2646.29,2788.21,2737.99,2655.02,2445.41,2397.38,2497.82,2582.97,2430.13,2369,2528.38,2248.91,2299.13,2423.58,2700.87,2751.09,2818.78,2919.21,2735.81,2694.32,2772.93,2683.41,2768.56,2543.67,2600.44,2521.83,2567.69,2672.49,2674.67,2722.71,2580.79,2569.87,2572.05,2572.05,2475.98,2526.2,2454.15,2454.15],"마이크론 테크놀로지":[null,null,100,99.16,98.05,97.74,99.07,99.69,101.06,98.94,98.36,98.36,96.41,98.98,96.27,97.38,97.07,101.33,104.48,104.3,106.3,107.23,106.92,109.76,109.93,109.09,107.94,109.09,107.36,108.43,106.65,105.99,102.53,102.08,101.91,103.55,103.55,105.41,105.32,104.12,103.06,105.37,103.95,108.87,109.53,113.39,114.01,113.7,112.55,111.53,111.66,113.97,113.44,115.83,115.48,114.41,116.23,113.17,115.57,117.38,126.08,127.54,127.23,126.39,128.47,128.16,127.01,126.78,125.32,126.92,126.47,122.57,120.53,118.36,118.58,118.58,120.31,120.35,120.89,123.99,121.15,117.83,119.69,118.8,122.53,122.71,125.45,123.15,124.17,123.24,125.06,124.43,127.76,130.02,128.74,128.29,127.85,128.69,119.73,121.86,123.37,124.43,125.45,128.56,130.51,131.97,131.97,136.14,136.45,136.41,138.4,138.4,140,144.12,143.9,135.7,138.36,139.87,137.74,135.52,132.42,138.36,136.72,141.95,141.42,140.71,144.12,140.4,142.97,139.56,132.42,129.22,129.22,135.3,133.48,133.92,135.25,139.11,139.47,138.05,140.98,140.67,141.46,141.11,141.91,141.95,140.44,132.59,132.2,134.1,129.84,124.7,125.68,126.96,123.41,123.81,126.78,127.89,126.74,121.91,124.21,129.67,131.62,136.1,131.35,134.72,131.09,135.03,135.03,134.01,134.32,137.83,139.6,140.18,141.77,144.57,144.57,142.22,143.02,145.41,143.9,148.29,152.06,153.39,153.35,153.66,157.12,159.42,159.51,159.25,159.96,154.63,151.57,164.48,168.34,174.41,177.43,179.02,175.43,174.59,175.92,181.64,186.16,184.52,179.96,179.16,183.99,179.11,184.7,183.19,184.04,184.3,184.48,182.08,180.04,181.15,184.7,196.5,196.81,196.63,193.84,191.8,194.9,195.52,192.9,198.58,202.22,203.1,201.15,204.79,204.7,211.26,219.07,217.92,217.92,220.31,213.08,212.55,193.97,187.98,186.21,176.94,182.75,184.39,191.57,191.62,190.73,185.63,186.47,187.32,188.03,193.84,195.03,202.88,196.98,195.65,195.65,187.36,188.38,185.41,182.35,193.66,199.47,207.89,203.1,202,190.55,192.06,189.89,189.84,189.84,190.33,196.27,195.08,189.58,190.16,194.9,191.04,190.73,193.66,191.97,184.79,193.88,188.43,181.02,174.72,194.59,186.3,177.38,179.2,187.1,189.05,192.68,192.9,196.05,196.05,199.11,197.52,196.23,206.34,212.77,215.43,216.45,211.18,217.78,230.73,238.31,239.33,244.88,242.08,263.28,263.55,265.1,260.93,268.65,266.7,271.18,270.82,261.29,240.4,246.39,232.37,228.34,231.22,231.22,222,228.6,236.76,221.02,214.9,212.68,223.86,223.86,233.22,231.62,229.05,231.75,239.51,228.03,224.48,217.38,208.91,211.09,222.35,210.73,203.9,207.49,203.5,206.74,211,214.99,215.39,226.21,233.53,229.8,235.03,239.51,250.55,242.57,236.76,246.03,261.77,265.94,272.68,272.06,272.06,277.69,277.47,255.39,260.49,262.08,263.46,263.5,264.43,272.24,272.24,268.51,266.3,262.44,258.23,259.2,262.75,261.42,263.59,253.22,235.74,242.08,231.75,235.65,232.55,241.6,228.29,228.29,234.32,236.05,240.84,247.18,240.27,245.9,249.89,249,252.59,254.77,249.31,243.99,240.75,235.79,236.76,238.4,239.29,235.08,234.1,231.88,236.81,234.19,233.57,235.21,236.76,231.75,227.8,227.67,224.48,210.6,208.87,208.91,213.17,221.46,222.79,220.4,224.83,230.91,232.11,229.84,233.97,232.9,232.9,230.29,219.69,198,198.94,199.11,193.35,185.1,193.44,196.45,193.26,201.02,199.82,204.26,198.4,200.27,197.96,196.67,199.51,200.58,200.22,202.93,200.22,195.83,193.26,191,187.45,184.52,186.12,188.34,187.76,191.62,187.8,183.15,179.38,176.32,171.53,157.12,163.1,156.98,153.7,159.69,167.27,177.92,178.8,177.03,176.5,181.51,179.33,173.44,166.03,167.85,168.65,176.98,174.9,163.33,160.18,161.33,161.33,161.42,162.17,164.08,171.66,168.12,171,177.52,163.55,163.55,167.05,156.59,154.32,156.14,159.78,155.3,151.66,150.24,151.26,139.29,138.71,134.46,128.69,128.69,136.98,141.6,140,140.71,145.23,137.47,145.01,150.78,149.62,157.16,159.25,159.69,153.75,150.73,148.91,150.24,158.58,158.58,150.2,151.84,162.26,172.77,168.87,165.81,169.58,169.49,175.61,175.03,174.59,184.12,174.63,171.09,171.09,179.16,184.83,187.27,186.21,186.21,186.08,187.18,184.17,188.78,189.58,190.51,183.24,181.29,184.39,182.08,177.34,168.2,167.76,171.4,173.08,174.06,172.2,170.33,175.34,175.65,179.02,177.96,195.08,184.57,179.82,178.8,173.97,174.46,183.28,187.36,188.2,194.68,190.2,192.11,190.24,185.01,187.01,187.49,186.3,185.45,189.62,191.35,192.46,192.46,192.46,189.67,190.82,189.58,186.7,186.74,186.52,185.81,188.74,192.15,186.83,178.54,176.27,174.15,172.68,165.76,170.78,170.33,165.45,159.91,153.53,158.05,154.01,149.98,150.78,150.78,146.08,147.63,147.76,144.61,144.97,152.95,147.85,148.43,150.73,154.94,154.5,146.16,148.03,144.83,143.81,152.06,150.51,151.44,147.45,147.18,144.92,164.26,168.82,171.13,177.87,175.61,175.57,175.57,174.81,179.2,183.37,190.24,192.82,197.38,196.9,190.95,192.33,198.09,201.86,209.27,208.2,212.82,211.84,210.6,207.63,210.47,199.07,193.35,195.48,185.99,189,185.14,189.05,184.12,186.83,195.88,186.43,187.32,193.13,199.6,196.14,195.88,198.58,190.51,192.59,188.2,191.35,198.09,200.75,200.75,199.51,207.58,217.43,217.16,217.87,219.02,223.86,223.68,223.95,222.39,225.45,223.86,220.93,218,219.96,215.12,219.38,215.52,191.62,190.02,187.58,186.16,192.73,197.56,195.83,189.09,190.16,191.93,200,198.94,206.03,200.27,201.77,192.77,200.53,198.05,198.05,208.87,212.99,215.92,213.35,212.33,210.86,214.55,219.91,215.88,211.44,214.63,209.27,205.14,207.98,205.32,207.54,211.57,212.06,206.56,202.08,202,203.41,210.73,207.18,213.57,213.57,210.69,205.72,200.58,205.32,206.74,212.55,205.99,210.47,218.45,226.03,227.05,234.77,235.03,235.21,241.82,244.17,245.68,245.76,245.76,244.39,239.6,235.96,238.49,245.63,241.82,237.56,258.4,255.08,254.15,251.31,254.77,255.08,249.09,255.79,255.7,255.7,261.51,262.39,262.53,256.14,245.72,250.42,245.23,244.04,235.43,238.49,246.12,251.75,260.22,252.24,254.24,253.88,262.84,263.1,259.42,259.42,256.1,266.03,261.64,252.73,243.95,231.04,232.24,224.3,233.08,242.08,229.71,245.19,238.23,228.25,203.86,212.24,193.88,172.11,190.64,152.86,165.76,153.84,160.93,160.13,169.62,191.88,188.47,198.63,192.82,197.43,186.52,176.9,182.22,182.79,205.63,206.39,214.15,204.57,204.57,204.75,211.18,205.9,201.91,202.66,192.46,183.64,194.72,194.1,195.83,200.8,200.93,220.98,212.37,199.82,197.16,201.37,204.35,206.61,213.97,213.75,202.62,193.04,202.79,196.94,203.64,200.09,206.83,200.53,199.29,199.29,203.1,219.29,206.08,212.46,205.5,207.63,216.94,227.14,238.23,238.14,235.7,232.68,215.17,215.92,218.36,226.25,225.99,223.86,225.41,226.83,221.02,214.15,218.14,215.03,217.96,228.47,220.4,220.98,220.98,225.81,217.69,220.44,221.64,224.83,219.33,220.44,223.99,222.17,219.38,227.1,228.47,229.05,233.44,221.82,228.78,222.13,223.46,225.01,222,223.46,227.49,226.39,215.96,216.19,217.96,211.8,214.99,204.61,202.22,200.53,196.9,195.34,190.64,189.18,194.06,200,199.38,197.87,202.62,201.82,202.93,212.11,205.45,206.12,206.12,199.69,200.22,198.98,204.39,217.43,217.52,222.66,226.08,225.01,217.96,220.4,221.06,219.38,217.92,220.49,224.88,208.25,212.51,206.43,211.09,209.84,214.68,221.29,221.24,224.75,229.93,228.96,230.33,228.87,233.39,237.38,236.41,241.15,234.37,231.22,230.42,221.73,223.86,223.24,220.44,226.52,230.42,242.04,244.61,248.16,245.72,249.93,249.45,256.9,274.32,274.9,269.36,274.19,272.28,284.61,283.59,281.29,281.29,284.83,284.21,297.47,306.47,309.98,325.23,322,324.57,316.67,316.1,312.77,317.25,324.39,323.68,320.44,316.9,316.94,312.37,310.2,312.99,312.99,313.35,311.35,318.94,333.39,328.38,342.62,341.95,350.82,343.33,348.87,352.37,354.37,360.53,357.96,357.96,379.16,370.29,376.98,364.88,360.44,352.59,332.99,347.63,347.1,356.67,361.95,350.82,360.31,359.65,372.55,369.49,365.19,383.5,390.29,390.29,389.09,381.6,392.64,403.37,382.62,391.26,410.29,390.78,405.9,420.22,403.95,395.17,373.97,394.37,377.16,396.01,378.76,396.05,389.22,394.01,405.45,420.22,398.31,401.37,404.79,378.71,368.07,372.9,390.2,383.99,383.77,391.18,409.8,409.8,415.74,414.59,416.67,422.57,422.62,423.9,408.65,402.08,400.31,402.04,392.06,387.94,396.85,375.65,381.51,389.53,396.72,381.51,390.51,381.69,377.03,374.32,377.61,376.05,381.29,358.54,357.78,340.58,342.31,353.44,356.5,349.8,354.46,359.78,357.96,367.63,360.22,364.7,372.2,373.13,373.13,373.17,374.01,363.77,371.44,372.68,357.12,348.82,351.57,351.84,356.94,364.43,356.94,357.61,341.24,341.77,344.39,350.42,357.34,363.77,369.76,367.76,376.85,355.26,356.23,356.23,359.56,346.87,341.95,349.18,352.82,347.89,348.07,341.11,332.64,330.73,334.32,342.31,334.94,336.76,338.36,329.14,335.03,341.82,344.04,344.3,358.58,363.55,361.37,363.64,355.7,336.63,332.73,311.53,314.5,314.55,313.88,313.17,311.66,311.44,318.14,319.2,328.34,322.71,328.16,324.43,326.83,326.92,328.12,327.32,327.32,326.56,320.49,323.15,325.94,329.71,325.9,327.36,330.95,329.49,320.93,319.91,328.03,328.34,328.38,333.39,324.17,317.69,314.77,314.81,313.17,312.64,310.16,312.82,310.95,306.96,295.88,294.37,300.67,300.13,298.27,299.65,302.75,304.39,299.38,304.92,305.72,302.62,308.56,306.43,313.53,313.79,315.96,320.35,323.37,330.64,335.21,325.54,330.6,342.79,340.49,340.62,334.63,341.55,368.2,371.88,378.76,382.31,382.31,369.93,382,372.51,377.61,367.54,361.95,365.63,380.62,381.46,376.63,379.33,374.06,369.36,379.87,366.7,368.07,363.77,402.13,400.62,418.71,418.71,418.76,412.15,426.47,416.36,413.08,424.61,427.23,418.63,424.17,418.85,416.36,417.74,421.77,424.04,431.75,431.75,411.84,399.11,377.25,363.33,367.85,357.96,363.5,349.09,351.53,364.83,361.2,374.77,363.5,359.96,358.63,373.04,390.78,403.64,398.05,398.49,425.72,425.99,415.65,402.66,402.66,401.64,387.18,393.92,399.56,394.06,382.53,413.75,395.48,363.24,335.7,342.17,352.28,335.79,322.93,307.76,324.21,353.3,357.07,352.15,347.45,350.86,335.48,346.83,346.34,354.15,363.86,351.04,345.41,337.83,344.43,330.86,327.18,324.97,319.91,319.42,319.11,320.98,311,311,315.52,322.53,324.61,314.5,307.8,310.95,297.47,294.77,311.22,302.39,313.08,316.01,326.47,316.14,311.97,301.24,305.59,296.94,300.27,318.94,312.51,330.29,315.08,307.76,305.54,308.6,295.43,300.98,313.08,325.14,325.14,327.45,326.16,334.24,310.16,312.42,313.79,304.21,292.77,277.69,260.93,260.31,262.17,243.95,247.23,247.23,251.88,249.84,249.31,259.16,260.67,256.59,248.43,245.14,237.92,237.92,251.57,254.41,260.98,262.26,256.36,262.44,261.02,263.19,272.86,268.07,276.72,280.71,282.22,271.8,266.74,264.57,274.46,275.25,274.32,277.34,277.03,284.92,287.58,276.98,272.51,262.31,272.28,276.36,288.43,286.92,283.19,273.26,279.29,268.34,258.58,256.59,258.58,271.4,255.57,252.82,249.67,250.69,254.15,249.8,249.8,244.92,243.9,245.63,254.72,256.94,237.78,235.52,233.66,234.37,231.04,225.28,222.17,220.22,222.17,216.76,224.3,226.16,221.77,222.17,229.36,239.29,242.71,242.22,234.63,227.85,238.18,233.92,243.28,233.79,237.25,233.04,235.17,238.14,248.56,249.4,247.76,245.9,231.53,239.65,239.91,243.28,237.03,237.16,249.05,250.82,254.94,248.2,267.27,277.25,273.97,279.82,261.06,260.49,259.78,253.48,259.96,261.33,261.33,259.02,247.23,244.43,255.65,246.08,242.48,239.65,238.05,238.67,244.79,243.33,245.45,244.97,242.08,230.78,230.91,229.36,224.75,227.01,219.2,222.62,222.62,221.82,217.83,224.61,221.64,221.64,223.37,240.35,242.62,251.75,249.93,253.7,257.47,253.97,252.46,252.46,252.11,250.6,249.93,259.25,274.15,271.66,272.9,278.49,283.24,273.66,267.41,277.61,280.13,276.76,265.99,275.52,267.18,266.87,265.28,266.61,275.25,274.24,266.3,261.69,261.69,255.43,252.68,260.53,258,256.76,256.41,254.28,250.24,251.8,252.02,246.39,252.28,246.56,243.59,239.02,240.67,240.04,250.86,251.26,255.61,260,257.96,272.02,271.22,265.14,262.88,281.77,279.78,267.58,264.35,253.97,252.86,259.69,259.69,280.58,281.91,274.77,279.38,277.74,277.34,274.63,268.96,272.55,271.09,263.9,257.83,270.6,274.5,285.41,276.5,274.5,270.11,268.34,271.53,269.93,270.2,266.03,273.22,270.16,286.65,282.62,287.89,299.65,302.31,293.7,292.73,295.03,308.69,327.85,327.85,317.92,302.44,306.39,306.74,300.53,299.51,297.38,289.67,290.16,299.11,300.98,306.52,305.19,300.04,300.04,296.67,291.8,293.79,289.49,290.24,296.19,297.43,285.28,279.87,283.37,283.37,275.21,271.53,268.96,277.07,282.04,282.88,286.16,284.17,288.96,287.98,288.07,286.87,291.13,290.38,291.26,298.8,315.17,315.74,316.59,313.79,302.31,306.78,310.02,307.67,300,295.79,290.2,285.45,302.79,289.71,284.79,281.86,282,283.64,281.2,289.09,282.44,282.57,289.62,295.7,301.95,310.16,312.15,312.15,311.71,312.24,309.84,311.22,310.55,311.8,314.19,318.36,309.89,312.64,313.57,309,301.11,305.45,304.12,301.29,302.48,289.14,301.69,301.37,300.8,302.04,306.21,310.24,308.12,306.3,311.35,309.31,306.92,306.34,305.99,306.61,299.47,298.09,296.59,301.86,294.9,286.16,291.13,292.99,296.54,307.76,312.37,321.86,323.37,322.84,320.53,326.25,334.19,331.62,342.22,342.08,340,343.95,348.65,340.18,341.91,341.91,340.89,343.73,337.56,340.09,337.56,336.72,329.45,326.78,324.3,326.61,332.42,344.97,346.61,353.84,364.48,361.02,361.69,364.39,348.96,379.07,383.55,383.55,386.08,384.3,381.37,378.45,365.14,364.79,366.78,370.07,376.72,369.53,365.32,369.8,365.37,365.37,375.21,369.31,376.14,388.07,395.74,388.16,390.6,395.57,390.47,394.99,382.08,380.27,379.65,383.5,385.72,375.17,377.69,376.41,379.42,380.04,361.55,362.88,362,352.55,352.55,357.92,361.37,380.98,381.37,396.72,407.32,397.83,401.82,421.95,424.7,418.94,423.77,438.94,432.9,419.11,432.02,417.56,405.45,413.53,415.88,416.85,426.83,487.14,488.74,519.42,526.83,528.82,522.79,522.79,551.22,544.35,567.67,550.29,548.03,545.23,543.81,541.91,565.45,543.33,538.23,540,515.88,496.36,473.48,483.9,498.71,495.7,494.81,509.27,507.14,500.93,486.47,498.14,508.65,532.73,528.65,529.14,522.44,537.65,545.45,553.48,566.78,567.14,555.61,572.06,565.41,560,559.96,574.24,574.24,588.34,583.5,560.04,554.32,568.38,561.6,592.95,576.81,580.67,597.87,598.98,624.17,634.77,626.87,655.57,680.49,680.49,639.42,618.8,616.45,625.81,631.31,586.39,583.28,583.24,587.98,606.74,606.74,583.59,579.56,581.55,604.83,577.52,592.24,580.35,565.37,529.93,520.84,506.7,511.22,506.65,489.05,476.5,485.19,478.27,454.81,487.01,450.16,411.09,400.98,394.68,384.92,408.29,412.77,419.69,432.11,445.28,474.28,478.89,481.73,478.89,480.4,462.35,456.1,438.63,433.97,420.67,423.81,426.78,426.78,392.82,395.96,396.41,383.06,382.57,385.14,402,386.74,404.52,386.61,393.48,387.36,395.79,403.1,414.94,416.85,424.7,487.27,476.72,459.91,444.83,442.79,451.53,453.44,456.36,454.72,451,468.69,474.15,480.44,462.62,484.43,496.9,492.9,483.73,478.14,465.85,473.84,478.54,471.8,479.73,461.55,441.91,442.26,451.13,467.8,495.92,502.93,496.23,481.82,461.64,443.1,439.82,427.23,432.42,433.39,436.23,455.7,455.17,463.33,451.44,435.48,435.48,434.37,437.03,442.75,457.65,447.32,448.65,455.96,435.03,452.59,435.65,454.55,480.09,481.6,460.75,386.21,399.65,397.87,395.92,395.92,398.31,393.04,378.31,373.22,387.27,398.54,440.18,451.93,440.84,440.84,440.53,421.55,431.75,457.61,454.99,468.96,468.96,485.06,484.39,464.92,457.61,404.04,391.35,394.72,410.2,404.61,398.76,402.04,415.08,419.25,409.31,425.41,417.21,406.56,424.21,441.33,441.33,473.57,462.79,457.56,438.31,423.1,413.39,433.3,407.18,415.21,401.51,404.43,418.36,395.88,412.24,386.16,394.9,424.12,420.75,446.96,457.25,451.09,452.59,456.76,420.04,429.89,417.65,408.56,404.26,392.2,385.32,393.39,392.9,329.67,287.01,303.19,290.64,345.32,310.64,308.43,314.94,315.03,307.45,305.1,305.1,295.96,311.35,323.41,343.33,353.79,348.38,340.93,341.24,344.88,357.96,356.63,357.03,366.39,377.61,380.75,409.27,429.84,422.71,423.28,434.59,437.47,435.03,425.01,420.53,414.06,414.06,427.41,426.52,429.27,418.89,435.39,453.44,457.87,471.35,481.42,492.02,506.16,514.55,515.21,512.64,531.44,533.66,540.22,540.22,548.12,541.37,567.23,564.3,558.76,553.26,546.56,536.1,539.87,542.31,542.31,531.8,551.75,542.08,545.94,552.24,525.99,532.64,516.32,502.26,507.27,502.13,484.35,487.05,495.48,493.39,493.35,496.5,508.82,483.99,465.1,477.92,483.64,482.39,496.1,527.23,548.65,566.52,551.09,555.61,536.01,547.89,541.24,519.78,513.48,521.86,516.27,516.63,522.17,541.02,527.76,527.76,525.41,526.47,550.82,582.57,582.97,599.73,620.84,667.72,697.25,699.65,704.3,709.49,748.96,721.64,730.02,737.96,717.12,695.48,697.43,726.83,742,807.76,814.86,832.95,846.83,823.46,871.57,852.9,805.32,854.86,829.53,851.18,898.14,897.47,916.94,897.07,880.13,916.67,971.26,976.05,984.08,1005.01,993.39,992.33,1040.8,966.87,1053.22,1056.9,1055.08,1123.28,1069.22,1086.03,1050.78,1094.59,1072.95,1013.3,1001.86,892.99,919.6,993.04,995.7,1021.11,1021.11,1048.69,1066.34,1062.04,1038.4,1005.1,1051.97,1094.99,1119.38,1169.45,1146.16,1069.36,1053.22,1031.09,1000.09,1102.22,1179.25,1226.56,1225.14,1271.31,1271.31,1262.93,1305.41,1297.69,1265.68,1398.76,1384.26,1522.97,1505.76,1450.2,1530.33,1533.79,1499.47,1478.27,1492.82,1608.65,1608.65,1618.63,1725.54,1763.1,1772.28,1725.45,1819.25,1930.29,1932.55,1839.82,1941.46,1860.04,1682.48,1697.96,1750.29,1700.67,1655.21,1819.69,1835.79,1825.54,1825.54,1772.86,1866.74,1850.78,1898.76,1866.83,1853.7,1902.44,1842.84,1828.69,1830.02,1683.73,1777.25,1760.75,1642.13,1726.47,1787.63,1856.72,1797.56,1889.71,1959.2,2047.41,2047.58,1970.16,1875.39,1793.13,1754.01,1694.41,1576.32,1584.12,1427.05,1498.18,1631.26,1624.12,1624.12,1675.21,1674.41,1803.68,1869.22,1865.14,1891.62,2065.01,2023.19,2027.63,2018.05,1988.56,1992.82,2161.77,2136.23,2202.75,2326.21,2236.32,2299.16,2293.39,2404.48,2556.32,2839.02,2956.05,2867.54,3311.8,3526.96,3399.47,3563.77,3441.29,3213.57,3022.35,3098.63,3246.08,3379.6,3330.38,3330.38,3972.86,4117.12,4095.43,4305.99,4592.02,4718.85,4787.45,4416.85,3831.53,4209.67,4150.29,3955.12,4416.28,4353.04,4824.79,4526.65,4626.12,5028.78,5028.78,5371.97,4664.17,4649.71,5381.64,5021.42,5078.85,5118.8,4577.74,4326.21,4326.21,4366.96,4161.33,4207.54,4397.52,4342.79,4155.21,4359.73,4010.11,3783.59,3764.75,3837.96,4305.19,4254.9,4391.18,4084.04,3992.02,3638.71,3277.16,3878.76,3649.8,3678.49,3958.63,3960.93,3908.96,3891.66,3818.18,3851.53,4041.2,4212.11,4308.91,4486.7,4171.88,4155.7,4320.75,4287.27,4037.38,4137.34,4161.42,4148.07,4136.85,4251.57,4139.42,4239.82,4249.05,4508.16,4508.16,4435.74,4557.74,4334.41,4324.88,4097.69,4113.53,4108.87,4334.81,4504.66,4629.53,4861.02,4753.35,4791.71,4799.47,4673.97,4723.19,4723.33,4866.47,4766.7,4718.23,4636.63,4824.83,4593.53,4563.19,4385.99,4227.01,4053.79,4129.67,3897.3,4012.86,3973.7,4051.75,3798.18,3891.57,4007.54,4118.67,4360.22,4143.1,3923.46,3696.63,3792.02,3526.52,2910.82,3059.87,3251.22,3215.57,3597.78,3540.75,3451.49,3188.56,3159.29,3127.58,3061.82,2636.41,3138.36,2792.86,2666.3,2666.3,2868.96,3061.91,3244.26,3190.73,3375.17,3224.3,3007.18,2949.67,3277.52,3147.54,3355.88,3280.04,3296.05,3555.61,3812.9,3575.92,3547.67,3432.02,3419.2,3371.13,3371.13,3309.36,3158.98,3096.32,3015.65],"삼성전자":[null,100,101.05,100.17,98.5,100.28,103.1,103.16,106.04,107.48,103.77,101.55,102.38,102.33,103.82,103.05,105.43,105.71,109.14,110.53,110.53,110.53,109.31,108.37,109.03,109.31,109.58,107.53,106.37,106.37,106.26,105.15,104.1,104.49,105.32,104.88,107.09,107.87,108.86,108.53,105.87,105.43,106.48,106.48,110.03,109.75,111.02,111.36,111.36,111.36,111.3,112.47,114.57,114.68,115.9,117.45,116.07,117.89,117.62,115.79,114.96,114.13,114.9,115.73,116.29,114.13,114.79,116.57,116.73,115.9,115.24,116.18,115.24,116.07,117.51,116.4,115.12,114.96,113.3,111.58,112.91,114.24,118.28,118.56,121.44,123.6,123.6,124.38,124.38,126.09,126.09,130.25,130.25,126.32,126.04,126.93,127.7,128.48,128.37,127.26,123.88,124.93,124.43,124.32,126.54,127.65,126.37,123.66,123.82,123.77,127.31,127.26,127.26,125.48,125.1,127.7,125.71,125.76,125.65,126.54,126.26,128.98,133.35,131.52,132.85,131.91,133.74,133.8,132.13,132.8,131.69,130.8,130.19,131.8,133.13,132.58,134.79,135.73,138.17,140.06,139.83,140.28,140.83,140.55,141.83,141.5,140.89,138.5,138.06,137.95,132.3,133.52,134.63,135.73,132.35,132.13,131.8,132.19,128.2,127.15,123.6,124.65,124.65,127.98,130.3,129.92,129.75,130.19,131.52,131.63,130.25,127.7,127.65,127.98,128.31,128.75,127.53,129.53,130.19,133.3,135.96,137.95,137.4,137.45,139.34,139.61,145.37,144.38,144.65,146.26,146.26,148.53,148.53,143.16,141.99,142.05,142.05,142.05,142.05,142.05,142.05,142.05,146.26,151.36,151.8,149.58,149.36,151.8,151.69,146.76,149.14,150.42,149.7,149.31,145.15,147.04,149.7,152.58,158.5,158.06,156.18,156.18,155.4,157.23,156.07,156.23,156.18,154.9,153.3,154.52,154.63,152.91,153.13,155.01,153.19,153.63,145.82,147.59,145.71,140.72,140.83,142.22,141.99,138.56,140.55,144.04,143.43,144.32,142.16,141.44,140.22,141.83,142.83,142.83,136.12,137.67,137.67,133.52,136.73,141.16,141.16,141.33,142.99,141.5,144.38,144.1,139.61,135.29,133.63,133.52,134.46,138.5,137.45,138.23,136.62,133.63,136.18,136.68,139.22,140.66,141.88,137.95,138.23,138.01,132.13,132.74,131.36,126.87,127.42,123.82,126.65,131.69,135.73,135.73,135.73,134.02,131.3,130.97,129.53,130.8,131.25,131.25,130.36,130.36,127.48,125.21,130.25,134.68,136.29,137.78,137.78,143.1,143.38,142.77,141.66,140.55,141.83,141.44,143.43,137.73,139.28,138.45,134.9,135.84,136.34,134.46,133.3,129.97,135.01,134.07,136.29,135.4,135.35,135.73,137.95,139.45,138.45,142.27,146.2,142.99,143.77,139.78,139.61,144.43,146.81,146.81,146.81,146.81,146.81,143.77,143.77,145.71,141,142.94,142.11,138.78,136.29,138.09,136.84,137.12,138.5,138.5,143.49,142.38,145.98,144.88,142.11,137.12,140.44,142.11,141.55,142.11,142.11,140.17,137.53,138.23,136.84,136.84,133.52,131.99,129.09,130.19,130.19,130.33,130.89,129.22,130.19,132.83,129.64,129.22,126.18,127.84,128.12,127.29,124.38,126.32,128.25,127.42,126.04,128.81,127.56,127.01,128.95,129.92,131.44,128.81,127.84,127.84,129.92,129.92,128.81,128.12,128.95,126.18,126.73,126.87,129.36,129.64,129.92,125.76,124.79,125.07,125.07,122.58,122.16,121.47,124.1,127.7,127.98,127.84,128.25,128.95,129.64,131.99,134.21,131.44,131.99,129.09,127.7,124.38,126.04,124.79,123.41,122.02,127.01,125.07,126.04,127.84,130.89,131.3,131.3,131.3,131.3,131.58,128.67,128.39,126.59,126.59,123.82,123.82,124.52,124.52,125.48,119.39,121.88,121.33,120.78,122.3,122.02,121.61,120.64,119.25,117.87,113.57,113.57,114.68,117.31,117.45,116.76,122.3,121.33,121.19,121.88,122.02,122.71,125.21,123.27,122.16,122.58,121.88,120.91,118.56,116.62,117.59,117.45,118.01,119.25,119.53,119.53,115.93,119.81,116.76,114.82,112.19,113.43,111.36,111.5,112.05,110.8,107.89,108.45,107.76,108.31,107.06,107.06,107.48,107.48,106.23,105.96,107.2,107.2,107.34,104.16,103.74,107.34,105.54,109.7,110.25,112.19,110.94,113.85,114.82,116.2,117.17,118.42,116.76,116.34,119.25,123.96,124.79,126.04,128.53,127.84,128.39,128.39,128.39,128.39,127.98,124.1,124.65,127.56,127.98,131.58,127.56,127.98,127.29,129.92,130.06,130.61,131.16,129.5,129.5,124.93,124.93,124.24,122.58,121.88,123.13,121.33,120.91,123.68,121.47,121.47,122.44,121.05,121.61,122.02,127.01,128.95,126.04,125.35,125.62,124.24,123.68,124.79,126.73,129.09,130.06,129.78,129.22,129.22,129.36,128.12,129.78,130.33,130.89,130.33,126.32,125.48,125.62,125.21,123.96,123.68,124.24,127.84,127.01,127.01,127.15,125.48,125.48,124.24,122.58,117.59,118.84,118.14,118.14,117.87,115.1,114.13,116.34,119.53,120.5,121.47,118.28,118.14,117.87,115.79,117.87,117.73,121.33,120.36,121.61,121.61,122.44,124.1,124.24,123.55,121.19,121.88,121.61,122.85,125.62,126.04,126.59,126.04,126.32,126.59,128.81,130.19,129.09,128.12,125.76,127.42,126.45,122.99,124.93,126.18,127.98,128.25,128.67,129.78,127.56,127.7,129.64,130.75,131.02,128.53,130.75,130.61,127.7,128.95,125.62,125.21,124.52,121.75,120.5,119.67,118.14,119.53,121.05,119.11,121.05,121.05,121.61,120.78,123.13,123.27,122.02,121.75,120.78,122.02,122.3,120.22,121.88,121.33,119.81,122.16,126.59,128.25,129.92,130.19,130.61,130.61,130.61,130.47,129.92,132.13,136.15,136.29,136.57,137.12,135.46,136.29,134.07,135.87,135.32,131.86,131.86,132.96,132.27,135.46,135.46,134.49,136.15,138.5,138.78,140.44,139.89,138.23,139.34,141.83,141.83,140.44,141,142.11,141.55,139.61,139.61,141.83,144.88,145.98,147.65,146.54,144.32,142.94,145.71,145.43,146.26,148.75,148.2,148.2,144.04,141.27,142.94,143.49,143.49,144.6,142.11,139.34,139.61,138.23,136.98,137.12,139.61,141.83,142.66,143.77,147.65,151.52,151.52,157.06,155.96,155.12,155.12,153.74,152.35,152.35,153.46,156.51,154.57,154.57,152.91,153.74,153.74,154.57,157.34,162.33,164.82,166.2,166.2,163.43,168.14,169.81,172.85,170.08,172.58,168.42,168.42,168.42,162.88,163.71,158.45,156.23,158.45,163.16,164.82,169.25,167.31,165.37,165.93,167.59,168.14,171.19,170.36,165.65,166.76,166.2,163.99,157.34,160.39,156.51,154.85,150.14,152.35,153.46,159,160.11,156.51,156.51,151.25,144.32,144.32,138.37,135.46,131.02,126.32,118.98,125.76,117.73,130.06,134.76,132.41,133.8,132.55,132.27,126.87,129.64,130.19,134.9,137.4,134.63,136.01,136.43,133.8,135.73,135.73,135.73,142.38,138.78,136.43,138.09,138.09,136.7,138.09,138.78,138.5,138.5,138.5,134.35,134.35,136.29,135.18,135.18,134.07,132.69,134.49,132.96,132.55,135.18,139.34,138.5,138.37,135.04,135.32,136.43,138.23,139.61,140.44,141.83,142.38,150.97,151.25,153.74,152.08,153.74,153.46,150.42,144.88,138.23,144.32,144.6,144.88,146.54,144.04,142.38,146.54,143.77,147.65,145.15,146.26,145.71,146.54,148.48,152.35,147.92,146.81,146.26,145.98,147.92,149.03,151.52,149.03,150.69,150.14,153.19,151.52,149.86,150.14,154.02,162.33,163.43,163.43,160.39,157.34,158.73,157.62,160.66,159.28,160.11,161.22,163.43,162.6,160.66,160.66,161.77,160.11,153.46,154.85,155.4,156.23,156.23,154.02,153.46,149.58,150.14,150.69,156.23,154.02,156.51,162.6,161.77,163.99,163.43,167.31,168.98,168.98,164.82,164.27,163.99,161.22,162.33,160.11,160.39,161.22,161.22,161.22,161.22,161.22,162.6,163.43,165.93,165.37,165.37,167.31,168.7,168.7,166.2,164.82,166.2,168.7,168.7,166.48,166.76,167.31,165.65,163.43,160.94,156.79,159,162.88,162.05,167.04,166.48,166.76,166.76,169.81,168.98,175.07,183.66,181.99,179.5,178.95,179.22,186.98,187.53,184.49,188.37,188.92,184.76,187.81,192.52,193.07,198.06,201.94,198.61,204.71,201.94,203.32,204.43,204.43,204.43,203.05,202.22,202.22,200.28,204.71,215.51,215.51,218.01,216.9,224.38,224.38,229.92,232.41,227.7,229.64,245.98,252.08,250.97,248.48,248.48,243.77,235.46,241,241.55,244.04,240.44,247.65,240.17,237.12,231.86,227.15,229.92,233.8,234.35,228.53,231.3,229.92,229.09,226.04,226.04,226.04,233.24,235.18,230.47,227.42,228.81,227.7,227.15,227.15,236.29,228.53,228.53,231.58,232.69,228.25,227.42,227.15,225.48,224.1,227.15,229.36,226.59,229.36,227.98,229.64,226.87,227.15,226.59,224.38,224.93,225.76,226.04,227.7,225.48,229.64,234.9,236.57,238.23,237.12,234.63,231.58,230.47,232.69,232.69,232.96,232.41,230.75,232.41,228.81,228.25,229.36,231.3,229.64,227.42,226.32,225.76,226.32,228.81,228.81,227.98,226.87,230.47,224.93,221.61,217.45,221.88,220.5,220.5,220.5,220.22,221.88,220.78,221.33,221.05,220.5,221.88,222.99,223.27,223.82,229.36,227.7,226.87,226.87,224.65,224.38,224.38,222.99,224.1,226.59,224.1,222.99,221.33,221.61,221.88,224.93,226.04,226.87,224.38,223.55,221.88,221.61,222.71,224.93,223.82,221.33,219.94,220.78,221.05,220.22,223.27,221.05,218.84,218.84,217.45,220.78,219.67,218.28,217.45,219.39,218.84,217.45,219.67,225.48,229.64,227.42,225.76,225.76,222.16,217.45,213.3,206.09,206.09,205.54,204.71,202.49,201.39,203.05,209.42,209.7,206.65,205.82,206.65,212.47,212.74,210.53,212.19,214.13,210.8,211.36,208.59,208.59,211.36,212.19,213.3,210.8,213.85,213.85,213.85,213.85,214.4,214.13,215.24,211.36,205.26,205.26,202.77,202.77,200,197.51,198.34,198.06,198.06,191.14,190.58,192.24,194.18,194.46,195.57,194.74,194.46,195.01,194.46,196.95,194.18,195.84,193.35,193.63,198.06,195.01,195.57,194.46,195.57,195.29,194.46,193.63,195.57,197.78,197.51,195.84,194.46,197.23,207.48,208.59,207.2,204.16,200.28,200.28,197.51,206.09,209.97,209.42,211.36,214.4,214.4,216.62,213.02,212.74,213.3,214.96,215.51,216.07,213.57,216.34,219.94,221.33,222.99,222.16,222.44,218.28,216.9,216.9,216.9,218.01,214.4,213.02,216.9,216.07,218.56,218.56,215.79,214.13,214.68,213.3,211.36,211.91,209.42,208.03,204.99,204.99,197.51,203.05,203.05,203.05,203.05,203.05,204.99,202.22,202.22,202.22,208.86,207.48,204.16,204.16,207.2,207.76,205.82,205.82,205.82,205.82,198.06,199.17,199.17,199.17,198.61,201.94,201.94,194.18,192.52,192.52,192.52,193.91,194.46,194.46,195.01,195.01,195.84,193.63,194.74,195.29,193.35,193.35,193.07,194.46,193.63,192.8,191.41,191.97,191.69,189.75,188.37,187.81,188.09,185.6,190.3,186.98,184.49,184.76,186.43,186.7,187.53,185.6,183.66,183.1,180.06,179.5,186.7,186.43,186.98,188.09,188.09,184.21,184.21,181.99,181.99,179.78,184.21,183.66,187.26,188.64,186.98,188.37,188.09,184.21,183.93,182.55,184.21,187.53,186.7,186.7,184.76,185.04,185.04,181.44,180.89,180.61,176.73,172.02,171.47,168.14,168.7,165.65,162.6,162.05,159.56,159,161.77,162.88,164.54,160.66,157.89,155.68,158.17,158.45,156.23,161.22,162.6,162.88,160.94,160.66,159.28,166.2,171.47,168.7,167.59,171.19,169.81,169.25,170.91,171.19,171.47,170.08,169.81,170.91,169.81,170.36,170.36,168.42,166.2,163.71,165.93,166.76,166.76,168.98,167.31,170.36,168.7,166.2,163.71,163.43,165.37,166.2,162.33,162.88,165.37,161.77,159.28,158.17,158.17,155.12,154.02,154.02,154.02,160.94,157.34,155.12,155.68,156.23,154.57,153.19,150.69,150.97,149.31,150.14,146.54,145.71,147.09,147.09,152.91,155.12,155.96,155.68,155.68,153.46,154.57,152.91,155.96,156.79,156.51,154.57,153.74,154.85,159.28,159.83,164.54,164.82,158.73,164.54,166.2,165.1,163.99,164.54,166.76,171.19,171.75,167.31,174.24,171.47,172.85,173.68,170.08,171.19,170.08,167.87,168.98,170.08,168.98,166.48,167.87,172.3,173.41,167.31,167.04,163.99,163.16,163.99,167.31,164.82,165.37,167.59,164.27,164.82,164.82,162.33,160.66,163.71,160.94,160.39,160.94,156.79,153.19,153.19,153.74,153.46,160.11,161.22,163.43,168.14,167.31,167.59,167.59,168.42,169.25,168.98,167.31,170.36,171.19,171.19,171.19,175.35,176.73,178.95,175.35,170.08,168.98,175.9,175.9,170.64,171.75,174.79,175.35,174.24,174.24,175.07,172.3,176.45,173.41,173.68,172.02,169.25,171.75,169.81,167.59,167.87,167.87,168.42,167.59,170.36,168.14,167.04,166.48,164.82,166.2,163.43,165.65,165.93,169.81,166.76,167.04,169.25,172.58,174.52,172.02,174.24,173.68,175.07,177.29,174.79,176.18,177.01,172.58,180.06,181.99,182.55,182.83,183.1,180.33,180.89,181.72,181.44,180.89,181.99,180.61,176.18,177.56,178.95,181.44,181.44,181.99,181.16,180.33,180.33,182.55,180.89,178.95,177.84,177.56,178.67,181.16,180.06,183.38,189.47,189.75,189.47,189.75,190.58,194.74,194.74,200.28,197.78,196.4,200,198.61,198.61,196.68,196.4,199.45,196.68,199.45,199.17,198.06,198.89,197.23,197.78,195.29,197.51,198.34,200.55,201.11,201.39,200.55,200,202.22,202.22,199.45,198.34,193.63,192.52,198.06,199.17,199.17,203.32,203.05,199.45,198.61,196.68,194.74,195.01,193.91,193.35,198.61,195.57,193.35,196.95,193.63,190.58,189.2,189.75,187.26,190.86,188.37,186.98,186.43,186.43,185.6,184.76,183.66,184.49,184.49,185.87,188.92,185.87,185.04,185.04,185.87,185.32,196.68,197.23,195.84,193.91,195.01,194.74,196.12,195.29,196.4,198.61,199.45,194.46,193.35,192.8,190.86,190.58,192.24,190.03,189.47,189.47,189.47,189.47,189.47,186.98,184.76,182.83,182.83,183.93,188.92,190.86,188.37,186.43,192.24,195.29,192.52,190.58,189.47,189.75,188.37,184.76,186.43,186.43,185.32,190.03,193.07,192.8,196.4,196.4,193.63,194.74,195.29,195.01,196.12,200,201.66,200.83,201.39,201.66,201.66,200.55,198.61,197.51,201.39,201.39,201.66,199.45,201.11,197.23,198.61,198.06,201.11,202.22,203.6,201.66,202.49,203.05,201.94,203.32,207.2,207.76,210.25,210.25,212.19,216.07,217.45,217.45,220.5,213.3,212.19,212.19,211.91,206.93,203.88,202.77,202.49,204.71,201.11,196.68,198.61,206.93,208.03,208.31,204.99,205.26,203.32,206.09,205.82,201.39,203.88,208.31,205.82,206.09,207.76,205.26,205.26,205.26,208.31,204.99,202.77,201.66,204.43,203.05,202.22,202.49,201.94,201.66,201.94,202.77,203.32,203.32,207.48,204.16,201.94,200,203.05,200.55,203.05,205.26,205.82,200.28,201.66,201.66,213.02,219.67,218.56,216.62,221.33,221.05,223.82,228.25,227.15,235.46,232.96,236.29,234.07,234.07,231.58,231.58,232.96,231.86,227.7,221.61,218.56,220.5,214.96,210.8,209.14,217.73,211.36,212.47,212.47,214.68,214.68,216.07,214.96,214.96,225.21,225.21,220.78,219.39,217.17,216.9,216.9,216.62,214.4,218.56,217.17,215.24,216.9,210.25,213.85,214.96,208.31,203.6,203.6,209.7,208.59,214.4,214.4,214.13,209.7,208.31,211.91,217.73,220.5,216.34,221.05,224.93,226.04,221.61,223.27,223.82,225.21,226.04,225.76,226.59,226.59,226.59,234.35,241.27,242.11,243.21,243.21,242.66,233.8,240.17,242.94,240.17,240.72,233.8,229.92,232.41,227.15,222.71,224.1,224.93,224.38,232.41,230.19,220.5,197.78,200.83,206.93,203.32,206.93,209.14,210.8,213.85,213.85,222.16,216.9,218.56,216.9,216.9,215.24,210.8,209.97,211.63,204.99,205.82,206.09,200.83,193.91,191.14,190.86,186.98,183.38,179.78,183.66,178.39,178.39,178.39,178.39,174.79,174.52,173.41,175.07,172.3,179.22,177.84,170.36,170.36,169.81,169.81,167.87,168.98,167.04,167.04,163.16,164.27,164.27,168.98,164.82,165.37,163.99,163.43,159.83,163.71,156.79,154.85,160.94,165.1,163.71,163.99,161.5,162.6,159.56,158.73,158.73,157.89,152.35,146.81,140.17,138.23,148.2,157.06,155.96,153.19,156.23,155.12,160.39,161.5,155.96,153.74,150.14,148.48,148.48,147.09,148.75,149.86,147.92,149.58,149.58,154.85,155.4,154.02,150.14,152.08,147.09,146.81,148.2,150.69,150.69,148.48,148.75,147.37,147.37,147.92,150.69,154.85,153.46,158.73,155.4,153.19,149.86,149.31,148.75,150.42,148.75,147.92,148.2,150.42,148.75,148.75,148.75,148.75,148.75,148.75,145.15,141.27,145.98,146.54,149.58,148.75,154.02,154.29,154.57,154.57,155.12,155.12,157.62,162.6,161.77,161.22,158.73,158.45,156.79,155.96,150.97,150.97,150.97,149.58,150.42,148.75,148.75,148.48,152.08,151.52,151.52,159.56,159.56,162.05,166.76,170.91,167.59,165.65,170.08,171.19,166.76,160.11,162.88,162.88,159.56,155.4,147.37,148.2,146.81,156.23,152.91,155.68,156.79,151.52,152.63,153.19,153.46,152.35,154.29,154.29,154.29,154.57,154.57,153.74,153.74,150.42,150.42,150.42,151.25,151.25,151.8,159.56,157.62,159,158.73,157.34,154.57,154.85,154.29,151.52,150.14,151.52,149.31,154.85,155.4,155.68,157.34,157.34,160.11,163.71,163.71,165.65,163.99,165.93,164.82,161.5,158.45,160.94,165.65,163.99,164.82,160.66,167.59,169.81,166.76,168.42,165.65,166.76,168.42,176.73,175.35,170.91,170.08,167.31,168.98,173.41,173.13,176.45,179.22,184.76,185.87,187.81,182.83,183.93,182.83,182.55,195.01,195.57,201.11,197.78,190.86,193.07,193.63,190.58,195.29,198.89,196.68,196.95,199.17,198.34,198.34,193.91,193.91,195.29,195.57,197.78,198.06,194.74,195.57,192.8,193.07,187.26,191.41,193.35,194.18,192.52,194.18,198.06,201.11,203.32,208.86,211.91,219.94,216.62,222.44,222.44,231.3,234.63,236.57,238.5,230.75,233.24,232.41,238.23,248.61,248.61,248.61,248.61,248.61,248.61,261.5,258.45,253.74,263.16,270.64,271.19,271.75,270.08,273.13,267.31,273.68,282.55,275.62,278.39,288.37,297.78,307.76,290.58,278.67,274.79,271.19,278.67,286.7,285.6,284.76,269.25,278.67,270.91,267.31,278.67,262.6,267.87,275.07,284.76,286.7,278.39,279.22,286.43,289.47,291.14,300.28,303.32,300.28,299.17,297.23,301.66,290.3,284.76,298.89,298.06,294.46,306.09,308.86,307.76,307.76,324.1,331.02,332.13,332.13,355.96,382.55,384.76,390.58,384.49,385.04,384.49,381.16,388.64,398.61,412.47,413.57,402.22,414.13,421.88,421.33,421.33,441.83,449.86,445.15,444.6,416.62,463.99,468.42,441.27,439.34,460.94,459.28,464.82,494.74,501.94,501.94,501.94,501.94,526.32,526.59,534.63,554.02,563.71,603.88,599.72,599.72,540.44,477.01,530.75,521.33,480.61,520.5,526.32,520.5,508.31,522.71,537.12,577.56,555.4,552.35,516.07,525.48,523.55,498.89,498.89,488.37,463.16,525.35,494.18,515.79,534.9,544.32,583.1,565.1,570.64,556.79,572.02,584.49,602.49,598.34,594.18,606.65,602.49,621.88,608.03,621.88,614.96,626.04,610.8,610.8,644.04,644.04,736.84,752.08,743.77,790.86,772.85,786.7,819.94,749.31,778.39,763.16,764.54,829.64,810.25,810.25,828.25,850.42,829.64,878.12,966.76,998.61,998.61,973.68,911.36,818.56,891.97,837.95,828.25,893.35,933.52,950.14,959.83,1004.16,980.61,979.22,858.73,943.21,993.07,940.44,894.74,925.21,871.19,792.24,857.34,880.89,819.94,768.7,770.08,789.47,704.99,728.53,774.24,706.37,706.37,675.9,717.45,721.61,747.92,691.14,703.6,609.42,577.56,573.41,727.15,663.43,664.82,681.44,638.5,639.89,637.12,663.43,707.76,742.38,760.39,760.39,743.77,685.6,750.69,779.78,711.91,711.91,724.38,736.84,711.91,720.22,722.99,693.91,692.52,707.76,747.92,746.54,746.54,745.15,718.84,689.75,688.37,702.22,699.45,722.99,759,765.93,790.86,790.86,790.86,747.92,754.85,743.77,764.54,764.54,764.54,753.46,743.77,725.76,725.76,693.91,642.66,642.66,581.72,596.95,603.88,585.87,619.11,594.18,596.95,590.03,614.96,670.36,642.66,623.27,634.35,608.03,603.88,558.17,522.71,526.04,550.97,570.64,576.18,570.64,545.15,527.15,539.34,545.43,507.2,491.69,524.65,472.85,474.52,496.12,531.02,535.18,541.55,556.79,522.99,513.85,518.01,505.26,517.73,487.26,486.15,475.62,481.99,495.84,493.35,514.13,495.57,500.83,508.86,508.86,495.01,501.66,487.81,487.81],"어플라이드 머티어리얼즈":[null,null,100,100.94,100.5,100.31,102.63,103.73,104.79,104.29,105.79,105.79,104.26,105.48,105.67,105.95,105.67,106.54,107.76,106.39,109.71,107.51,107.23,109.67,109.39,110.55,110.14,111.27,111.46,110.86,110.58,111.02,110.3,111.11,110.14,111.68,111.68,114.53,114.31,113.21,113.65,114.06,113.4,115.37,114.25,115.44,115.4,115.75,116.44,117.03,119.35,120.35,119.82,121.85,122.26,122.98,123.89,120.79,121.54,121.63,122.01,121.67,121.54,121.7,121.76,121.79,121.76,122.1,120.16,120.79,121.88,121.67,119.6,118.25,117.47,117.47,119.04,119.13,122.89,124.89,124.58,126.61,127.71,127.46,129.4,127.14,130.56,130.59,130.09,130.31,130.96,130.06,131.62,134.22,136.13,136.01,138.76,141.11,133.88,137.48,138.01,140.04,140.61,139.73,140.95,142.45,142.45,142.64,143.64,144.02,146.52,146.27,145.8,147.96,148.5,140.08,138.82,140.42,137.7,135.13,134.97,138.67,135.75,136.57,135.69,138.04,135.41,131.15,133.66,129.74,129.34,128.4,128.4,131.87,131.84,136.32,138.42,142.14,141.77,141.83,144.4,144.49,145.96,147.71,147.93,146.56,146.46,145.27,148.56,144.15,141.67,138.73,138.07,133.78,133.69,134.06,137.63,137.45,137.16,131.59,134.88,137.07,137.38,139.2,135,138.7,135.6,139.17,137.82,136.88,135.6,136.6,137.82,142.36,141.26,141.2,141.2,139.26,140.04,141.58,138.85,142.71,142.92,144.4,147.31,147.59,150.44,151.1,148.03,147.62,149.56,145.05,143.77,152.91,158.48,163.09,163.06,162.3,161.55,161.02,164.06,164.97,164.65,166.66,166.91,168.88,172.32,172.6,173.26,173.23,175.61,176.49,176.52,173.14,175.11,177.49,175.02,176.68,174.42,176.14,177.05,176.36,176.8,178.21,173.7,176.46,178.55,176.64,174.61,181.09,176.86,180.4,184.1,180.59,180.59,181.31,178.27,179.49,165.65,165.22,162.52,155.82,156.79,159.71,163.74,161.02,161.62,158.02,158.92,160.64,164.5,167.19,165.81,166.84,162.46,162.99,162.99,159.83,161.8,161.93,160.05,166.06,169,169.97,170.95,175.08,171.76,166.88,166.56,167.35,167.35,170.63,179.52,179.71,179.71,179.9,180.93,178.08,174.58,178.84,173.23,167.13,167.91,166.81,158.67,151.25,157.33,152.44,143.24,150.53,154.98,155.13,162.68,169.04,172.29,172.29,177.4,175.74,175.55,178.49,184.13,180.46,180.31,178.68,181.68,180.43,187.82,186.04,185.88,192.89,190.89,186.88,188.57,188.73,186.1,183.16,185.44,190.29,184.6,173.39,183.06,173.58,169.25,174.11,174.11,165.59,169,173.95,169.97,163.87,166,171.57,172.04,176.68,175.55,178.05,181.15,171.35,160.27,159.96,157.11,152.54,153.85,158.08,154.66,155.51,159.39,158.2,158.77,164.56,164.65,167.35,169.47,173.86,171.7,173.01,169.35,172.73,168.94,155.01,156.54,157.33,157.61,158.95,159.2,159.2,162.87,161.52,158.99,163.56,163.71,165.65,164.46,160.46,160.14,156.2,159.24,159.61,155.57,154.38,151.28,152,152.1,153.38,150.16,146.24,146.12,141.67,141.8,144.61,143.02,140.26,140.26,142.27,144.43,145.65,146.34,141.52,143.02,144.43,144.99,148.09,151.16,146.12,146.4,145.37,143.74,143.89,147.68,151.22,150,152.25,150.19,150.63,152.91,154.92,155.39,157.11,153.91,150.69,151.06,151.47,148.75,148.5,137.04,136.29,137.01,134.6,133.97,133.78,136.98,135.88,134.94,135.07,134.69,134.69,133.44,133.06,126.08,124.77,123.98,122.67,120.19,121.76,122.42,121.16,122.7,122.23,123.32,124.08,122.42,120.79,119.79,120.07,121.01,120.04,121.79,121.85,118.63,116.59,114.56,111.83,107.8,102.66,105.48,104.66,108.83,109.46,106.2,107.36,104.98,104.95,99.59,102.19,101.31,97.43,101.5,102.94,110.68,110.43,107.45,109.17,110.36,109.39,107.33,102.13,104.85,105.13,109.64,110.83,107.76,111.99,110.18,110.18,109.74,112.74,112.71,116.19,114.4,116.72,120.04,110.93,110.93,108.61,105.32,106.98,106.51,107.08,105.54,102.22,102.29,104.2,98.72,96.74,94.9,90.76,90.76,95.93,98.78,101.38,102.5,104.82,98.75,105.51,107.39,103.04,107.39,108.83,108.89,106.01,105.67,105.32,108.14,111.8,111.8,107.83,107.42,118.41,122.7,121.16,119.6,123.98,122.35,123.07,121.79,122.48,126.11,124.98,124.55,124.92,127.4,127.9,127.46,122.42,122.42,123.04,122.1,121.57,123.45,124.17,123.92,121.42,120.04,120.73,122.35,121.88,119.19,117.63,118.16,120.57,121.2,120.85,121.88,126.46,125.23,126.39,123.89,129.4,124.8,123.36,124.08,121.88,120.57,124.17,128.77,128.33,132.84,133.44,134.75,134.38,131.53,132.03,132.97,134.6,133.72,136.88,137.41,137.6,137.6,137.1,137.23,139.2,139.17,139.82,138.51,137.98,135.82,136.82,137.63,134.97,131.65,130.18,128.18,127.74,122.39,125.27,129.93,130.43,133.69,126.33,129.21,126.77,125.05,123.67,123.67,122.14,123.26,124.45,121.13,121.42,126.55,127.08,129.56,129.96,135.07,136.98,129.93,130.4,129.09,126.8,132.47,133.16,135.28,134.5,132.53,131.43,136.44,139.92,140.61,143.02,139.82,139.86,139.86,137.7,136.04,137.66,140.01,141.77,145.62,144.9,144.05,144.71,150.81,149.69,158.83,159.77,163.24,159.11,158.86,158.64,158.83,154.57,151.75,148.87,142.33,145.05,146.15,149.84,147.62,145.46,150.47,146.24,147.65,145.99,147.46,146.31,146.62,147.24,141.26,142.8,142.49,143.71,148.12,150.34,150.34,149.06,155.01,157.64,156.86,158.61,157.14,161.43,160.46,160.77,159.42,160.3,163.09,161.8,159.55,162.05,160.18,162.59,163.27,154.76,156.23,156.61,154.85,155.42,159.3,158.58,154.38,159.17,159.71,162.02,162.62,165.65,161.43,163.24,161.8,164.81,162.74,158.2,172.42,174.45,178.3,173.83,172.86,169.88,173.64,174.51,174.95,174.77,175.14,175.42,177.18,176.64,178.84,178.33,194.3,195.21,190.8,186.76,176.71,175.14,182.47,180.24,182.5,182.5,181.28,177.52,173.26,175.61,174.83,177.21,177.21,177.27,184.85,188.98,187.45,187.73,190.33,189.04,189.95,193.52,191.23,192.55,192.55,191.95,191.52,190.76,191.11,194.74,191.64,187.51,192.92,192.8,194.02,192.45,193.52,195.21,193.89,197.9,196.78,196.78,197.87,200.03,200.03,194.11,184.88,188.45,187.29,188.63,181.56,186.98,197.28,199.75,197.84,193.21,196.99,201.78,204.67,210.93,209.3,209.3,204.01,211.05,207.89,201.22,191.23,184.28,187.26,178.46,181.97,188.35,181.72,189.48,185.13,180.93,163.02,175.86,164.34,141.23,159.33,126.89,140.45,122.67,125.83,118.94,125.77,141.33,140.04,154.04,141.05,148.09,143.46,135.57,135.38,132.37,144.49,148.9,161.11,155.26,155.26,156.17,164.28,157.7,163.53,166.56,158.52,151.31,163.15,159.36,161.99,159.77,157.86,170.13,155.54,146.81,148.97,152.94,158.11,160.46,168.47,169.1,163.84,161.21,170.41,162.93,170.19,173.67,178.08,172.26,170.29,170.29,172.64,176.58,171.16,175.89,174.36,174.67,181,182,188.45,187.54,187.19,187.41,173.48,177.05,178.62,183.28,187.85,189.04,190.83,191.83,190.48,187.76,187.79,182.78,184.91,189.26,186.85,190.98,190.98,198.69,194.68,196.52,198.78,195.96,192.58,195.8,194.43,195.18,195.05,199.53,199.78,201.06,199.22,189.79,197.28,195.05,198.03,201.69,201.41,203.54,203.04,203.1,199.15,199.03,204.26,201.82,208.2,203.73,211.71,209.58,207.98,206.23,199.72,194.96,199.56,200.53,199.62,194.21,197.46,192.86,193.77,203.76,192.42,190.86,190.86,174.17,172.82,172.57,172.2,176.77,179.09,176.8,176.39,175.8,179.46,181.25,179.24,180.93,182.31,185.85,186.76,186.13,189.89,182.25,189.73,189.1,191.36,195.99,198.15,202.5,202.54,200.31,198.84,197.24,194.27,194.93,194.46,193.17,190.83,186.32,184.19,179.46,186.29,185.44,188.89,193.58,203.07,219,220.82,223.23,217.25,222.79,218.53,227.96,233.19,232.84,237.04,241.86,240.2,252.04,259.71,254.04,254.04,258.8,258.23,263.84,267.03,269.57,278.15,279.09,281,274.95,275.17,276.46,277.08,276.99,277.24,273.95,269.54,270.54,268.13,263.09,267.16,267.16,265.72,263.84,272.32,270.19,271.98,280.53,284.38,296.06,299.19,306.7,313.12,306.98,331.25,322.92,322.92,341.95,337.63,338.04,332.91,338.51,330.4,308.64,316.69,302.69,316.88,324.33,312.68,323.23,315.31,332.47,329.93,331.5,353.79,365.37,365.37,370.54,362.27,355.13,374.01,360.77,363.62,384.5,356.7,370.04,382.75,367.88,361.43,338.89,355.2,330.87,357.61,352.79,366.91,357.83,359.67,371.01,375.39,357.8,359.61,373.61,364.37,379.15,374.83,402.76,393.58,396.87,418.28,443.08,443.08,447.87,436.88,435.63,436.29,434.91,422.67,422.98,419.97,420.82,418.69,409.8,402.6,422.82,412.49,422.23,429.87,428.24,424.83,423.89,415.5,415.94,403.01,407.92,412.43,416.25,390.39,386.82,359.67,375.45,390.83,386.88,381.37,390.73,407.98,402.82,421.35,430.49,428.62,431.5,432.47,432.47,432.72,435.22,426.99,437.85,435.1,425.36,421.57,429.43,428.37,435.28,434.06,428.87,429.93,410.86,416.56,417.78,424.23,432.87,426.39,441.42,444.33,445.84,431.9,432.56,432.56,428.24,422.26,414.93,422.35,428.3,426.71,424.7,417.03,401.31,402.69,413.18,432.06,429.49,433.41,433.56,422.35,429.59,430.49,438.1,444.61,445.08,446.96,445.43,446.62,444.58,432.25,422.1,404.57,406.7,412.3,403.26,398.78,404.51,398.25,411.68,411.52,415.84,414.81,427.52,425.95,423.07,417.85,420.95,425.27,425.27,427.33,418.16,422.67,428.43,436.57,438.76,442.17,451.13,440.83,424.33,423.23,432.37,441.8,444.33,446.9,416.06,401.6,403.04,404.29,391.98,400.97,396.12,400.38,395.18,399.19,396.87,401.41,413.49,411.99,417.28,421.42,419.47,417.47,425.58,425.05,413.27,413.78,425.86,427.83,436.79,442.11,446.93,470.04,479.93,478.9,489.32,470.88,481.84,490.98,489.26,494.24,488.35,496.99,469.72,461.96,466.25,466.53,466.53,448.62,473.45,460.83,474.86,458.64,456.57,461.43,491.2,492.45,477.93,478.18,460.55,462.52,481.09,459.3,457.58,454.01,474.08,476.89,486.82,486.82,509.46,499.81,504.01,494.61,492.67,500.72,495.8,481.34,489.48,472.17,468.35,477.3,499.53,492.11,522.86,522.86,477.02,447.93,435.66,422.86,436.1,416.37,424.48,407.48,414.68,432.62,433.97,440.7,427.4,424.45,426.21,434.41,451.47,437.6,414.81,412.84,437.82,441.33,427.27,417.5,417.5,407.83,400.31,417.72,424.92,420.16,405.79,416.97,409.02,393.68,373.26,388.7,402.69,391.26,387.1,376.11,389.51,408.52,413.24,423.11,420.16,424.17,411.46,433.91,429.12,431,442.83,425.17,412.65,398.9,405.26,381.06,373.61,383.22,375.58,363.93,358.67,365.87,354.92,354.92,359.64,366.5,369.1,362.21,353.16,358.39,341.01,340.67,358.89,345.49,353.69,356.29,371.98,355.26,352.22,331.09,335.57,325.36,334.25,350.22,345.9,365.81,348.59,346.71,333.31,344.18,333.72,339.79,360.27,374.08,374.08,367.22,358.36,367.35,359.92,360.05,362.15,352.1,335.75,318.97,301.57,302.5,305.01,280.49,281.25,281.25,297.96,294.11,292.05,304.82,305.6,297.5,287.85,284.85,270.1,270.1,269.25,271.01,284.13,285.5,277.46,277.8,278.9,287.01,295.77,291.61,307.55,320.07,325.11,318.32,316.22,309.67,323.92,329.24,331.81,333.12,328.71,341.3,347.71,343.21,337.6,312.02,328.9,330.4,345.59,343.71,339.67,331.87,338.98,327.58,315.62,319.13,317.72,328.74,309.33,302.25,295.93,294.52,287.45,285.66,285.66,282.69,287.85,293.64,302.16,301.5,283,283.78,278.4,278.24,280.9,275.89,272.67,266.25,263.9,259.67,263.46,269.25,264.31,256.51,270.04,279.93,279.34,275.89,258.61,247.93,238.89,237.98,248.65,234.25,232.97,235.54,241.89,246.27,258.05,265.94,274.05,275.95,270.95,280.9,276.42,281.12,274.77,270.19,287.1,297.56,305.13,295.49,328.08,346.06,336.91,345.84,326.3,327.02,327.8,329.18,335.13,337.1,337.1,331.31,323.95,323.26,343.14,335.03,334.1,333.22,327.83,332.22,340.04,336.07,342.42,350.25,343.27,327.36,327.9,325.58,324.05,331.56,305.57,304.38,304.38,298.5,295.02,304.13,304.88,304.88,302.85,310.93,306.57,326.46,333.41,338.26,344.58,345.02,344.3,344.3,342.55,343.46,332.37,343.3,357.42,353.76,356.76,361.87,352.22,338.76,349.06,372.6,389.04,375.64,368.47,377.33,363.02,363.43,359.33,364.84,370.82,374.01,361.27,361.43,361.43,348.4,345.68,353.51,348.5,350.88,363.65,367.13,370.85,372.45,371.13,364.34,371.48,366.44,358.14,362.68,376.77,370.95,384.56,383.84,388.35,376.96,372.14,384.41,374.23,372.17,364.43,375.23,382.31,384.56,382.97,376.08,367.31,358.33,358.33,364.75,364.37,354.29,355.26,353.48,350,348.37,345.46,358.14,355.23,355.7,346.31,345.37,349.66,353.88,353.63,351.16,354.7,352.07,363.37,362.4,356.42,361.33,361.49,363.46,379.18,378.58,393.55,406.76,397.46,396.21,389.76,381.12,408.48,425.99,425.99,427.58,417.35,422.14,421.51,418.69,419.35,422.7,426.42,426.17,438.35,443.93,441.98,438.67,434.97,434.97,433.69,427.9,434.94,426.02,437.7,458.83,450.94,451.57,452.54,455.45,455.45,445.4,439.51,436.98,440.08,430.68,434.85,446.62,446.9,455.54,452.44,443.89,419.66,427.05,433.16,438.51,435.25,457.55,475.67,474.61,477.86,461.27,462.77,456.04,470.82,463.4,454.48,452.76,434.66,444.24,438.57,432.84,430.78,446.65,465.78,462.9,463.37,446.21,451.97,455.29,469.57,472.6,478.27,482.12,482.12,480.93,479.59,464.09,461.9,459.33,450.75,452.66,452.63,432.84,439.17,431.15,428.84,423.26,426.33,427.65,419.79,422.86,432.75,433.47,436.79,428.05,436.13,436.07,439.23,438.79,442.71,445.15,453.98,441.89,441.45,446.84,442.86,420.88,419.91,420.26,422.35,407.36,409.64,411.08,410.24,414.37,423.58,433.66,437.54,439.45,443.77,451.57,448.25,471.76,468.82,482.4,486.44,484.69,465.22,477.68,467.28,468,468,470.7,472.17,463.56,467.63,468.94,474.61,464.21,457.58,453.04,464.59,462.49,485.72,492.24,491.52,506.39,507.04,502.07,508.23,491.3,505.29,507.36,507.36,514.34,514.12,510.71,507.42,483.31,474.17,467.47,466.5,474.51,472.86,469.04,475.74,473.54,473.54,481.4,480.18,502,525.8,526.93,523.01,545.21,540.48,522.54,527.49,520.48,514.4,522.76,526.55,535.66,528.18,535.07,544.43,581.84,580.9,564.53,582.94,587.54,624.83,624.83,592.17,595.9,625.33,617.28,637.29,635.13,618.47,631.25,658.27,655.89,649.31,664.28,665.65,643.58,630.46,641.64,627.93,628.52,621.95,628.46,630.37,642.02,659.99,658.27,652.66,647.06,651.22,645.68,645.68,653.38,645.3,649.28,636.79,650.75,654.48,658.77,655.13,666.81,650.78,643.96,655.85,625.83,608.39,594.15,593.17,605.01,613.84,618.35,636.76,642.64,621.95,607.36,619.63,638.98,653.91,649.09,649.22,645.99,656.64,646.93,656.92,680.93,670.1,663.99,688.63,688.17,683,682.37,691.58,691.58,692.92,685.82,677.96,673.39,670.66,664.43,699.34,694.27,694.21,714.34,720.01,744.05,743.74,742.11,760.36,775.92,775.92,751.38,737.04,719.6,733.47,726.89,728.02,738.85,743.3,754.1,761.77,761.77,759.52,771.1,787.32,798.28,755.35,762.05,768.79,769.69,689.01,681.43,658.3,699.66,687.7,646.62,633.44,646.43,643.61,615.97,664.37,614.59,569.22,569.47,573.92,558.89,596.59,598.56,604.54,628.68,631.28,663.21,650.91,660.43,645.46,654.73,626.8,634.53,614.37,612.93,603.91,604.2,617.6,617.6,574.11,571.01,564.31,547.12,555.89,557.45,582.15,573.61,590.08,587.29,590.45,582.78,615.87,601.63,607.51,616.09,617.75,656.26,641.58,632.59,617.41,629.77,624.89,632.34,626.58,628.93,642.02,638.57,642.02,669.66,598.06,577.93,573.7,583.47,577.52,572.95,572.01,575.3,583.97,580.28,595.24,580.15,568.5,574.14,569.25,583.84,587.1,607.67,601.22,590.36,584.25,572.29,582.34,528.74,534.53,530.09,533.78,550.25,547.53,546.49,542.27,536.38,536.38,546.99,573.79,573.45,567.19,538.6,541.7,538.07,526.52,535.79,529.37,530.21,530.4,533.31,518,505.45,512.18,524.3,527.14,527.14,524.58,522.32,512.34,509.17,513.06,532.44,555.67,556.73,554.13,554.13,537.41,534.94,543.68,558.48,583.84,601.28,601.28,603.85,612.12,597.06,584.69,546.56,541.17,548.78,568.94,564.65,559.8,559.05,565.65,572.32,563.56,575.02,573.58,566.34,576.93,529.74,529.74,538.51,544.96,551.06,538.45,527.77,518.28,527.58,490.42,494.9,476.3,478.62,486.29,474.45,487.41,469.6,460.21,466.69,469.47,487.35,486.73,480.62,483.59,483.34,476.27,485.13,481.03,471.76,462.37,454.16,454.35,456.04,462.59,424.26,397.46,415.94,403.76,468.79,432.81,453.79,452.5,455.39,432.65,430.37,430.37,424.42,433,449.53,470.16,474.48,472.1,468.22,471.85,466.37,485.6,484.06,479.12,487.82,488.42,487.19,525.95,541.73,545.21,547.12,518.38,519.54,518.88,507.92,502.57,493.14,493.14,506.67,505.92,499.31,490.76,492.39,506.39,506.98,514.06,522.04,531.59,544.05,540.98,547.9,534.1,552.76,545.05,541.14,541.14,530.56,538.38,564.12,573.17,574.58,573.61,573.17,575.33,594.9,598.15,598.15,597.31,610.49,611.74,620.01,619.69,617.09,623.95,609.92,602.76,596.24,603.04,585.91,585.5,588.98,581.37,595.71,589.89,592.96,563.74,563.53,572.39,560.9,557.73,573.42,578.8,577.27,590.01,594.96,589.36,506.45,511.99,507.89,503.94,500.44,508.74,507.17,515.06,514.68,517.44,503.32,503.32,493.33,489.2,495.43,509.55,507.36,511.9,511.65,532.72,525.36,535.16,543.33,557.7,594.11,595.18,627.8,628.9,630.68,624.92,638.45,641.67,641.01,681.72,700.03,681.06,701.03,662.37,681,689.73,657.33,687.16,683.12,712.52,712.96,704.41,714.25,707.58,690.54,715.31,716.19,724.26,712.71,738.1,728.08,729.81,744.24,720.7,754.2,731.15,720.32,736.01,715.94,722.39,698.9,707.61,716.06,704.82,736.16,689.51,701.35,722.95,759.11,782.62,782.62,789.76,797.59,830.71,841.05,843.58,839.07,839.57,836.38,861.46,845.68,811.55,818,810.39,777.3,793.68,802.79,810.93,814.75,816.47,816.47,819.97,823.58,813.93,804.6,841.8,890.17,926.77,914.84,881.78,942.96,961.93,954.51,945.18,999,1023.83,1023.83,996.34,1018.28,998.09,1009.33,1000.19,1041.67,1054.32,1068.69,1009.14,1028.18,997.71,931.75,951.75,1009.74,1034.97,1030.28,1064.12,1028.15,1111.18,1111.18,1124.39,1156.23,1157.89,1175.27,1169.54,1183.25,1236.54,1176.33,1165.62,1165.25,1099.94,1120.1,1084.94,1016.72,1061.18,1082.91,1099.15,1055.95,1069.29,1083.84,1103.51,1094.15,1118.38,1117.91,1132.72,1170.91,1156.36,1059.96,1055.64,1011.65,1070.1,1107.7,1091.01,1091.01,1104.01,1109.3,1207.64,1245.49,1250.75,1238.98,1238.7,1234.38,1220.73,1242.77,1226.11,1234.6,1263.24,1264.59,1305.7,1267.56,1193.21,1197.84,1235.1,1218.16,1225.36,1286.22,1341.95,1285.66,1363.31,1388.92,1350.03,1366.97,1379.34,1367,1294.83,1273.98,1336.41,1338.01,1353.04,1353.04,1424.2,1403.41,1407.89,1409.08,1434.47,1534.28,1567.85,1570.76,1418.32,1540.92,1562.96,1556.07,1730.24,1775.99,1834,1779.05,1856.36,1932.09,1932.09,2004.32,1834.31,1843.99,2091.42,1962.55,2174.83,2263.62,2037.91,1888.04,1888.04,1855.95,1736.07,1786.16,1843.02,1886.35,1801.47,1865.06,1814.12,1756.2,1658.3,1645.9,1767.53,1734.25,1762.05,1678.93,1618.32,1491.73,1366.47,1570.98,1589.45,1622.45,1711.4,1672.64,1651.47,1687.98,1634.69,1645.62,1716.19,1673.58,1587.91,1675.99,1610.3,1553.44,1553.57,1541.39,1515.94,1502.94,1502.07,1510.21,1445.43,1435.16,1383.38,1372.76,1364.78,1423.64,1423.64,1480.24,1467.91,1421.45,1429.21,1328.15,1318.63,1300.5,1306.83,1391.89,1453.48,1479.21,1485.22,1484.82,1518.47,1523.98,1603.04,1601.06,1657.17,1690.8,1697.81,1660.21,1630.09,1595.4,1587.45,1557.7,1453.48,1398.34,1346.31,1281.43,1293.39,1267.94,1280.34,1175.89,1181.09,1213.49,1239.61,1302.44,1320.16,1221.32,1172.6,1195.74,1156.54,999.53,1041.7,1160.14,1166.34,1236.94,1192.71,1159.99,1096.59,1093.39,1103.01,1061.15,947.5,1086,1013.65,974.26,974.26,1008.27,1038.29,1081.9,1037.04,1077.27,1006.89,977.02,990.54,1020.6,929.56,970.16,930.71,908.36,954.6,1022.45,1027.74,994.83,939.1,945.9,931.5,931.5,951.75,933.12,911.49,896.18],"테슬라":[null,null,100,104.61,104.5,105.54,106.59,105.94,105.87,105.81,109.57,109.57,108.57,109.85,112.34,112.78,114.71,117.34,117.27,116.37,116.57,115.5,116.1,114.86,115.93,115.83,118.79,118.66,120.78,124.06,124.07,129.31,129.49,128.93,123.95,125.46,125.46,127.84,126.05,117.97,118.44,113.48,115.21,115.22,115.43,115.94,115.77,114.56,113.77,112.86,112.3,113.45,118.9,117.85,120.77,120.51,120.71,115.53,117.52,117.42,121.28,124.53,127.86,127.83,128.08,128.25,137.57,139.96,135.95,137.66,139.43,143.97,142.27,136.8,140.1,140.1,138.92,138.37,140.8,139.41,140.84,141.96,144.61,142.94,142.23,144.74,148.78,146.96,143.33,136.16,142.1,141.57,148.05,149.88,148.9,149.69,145.57,146.09,141.07,144.27,143.25,143.03,140.03,142.97,146.01,149.84,149.84,154.43,157.15,156.86,156.62,160.06,162.61,165.74,170.51,164.67,165.45,173.26,175.43,172.98,171.16,170.42,171.55,173.46,176.33,176.71,173.97,167,171.09,166.25,166.65,162.51,162.51,150.74,142.32,144.35,145.65,150.8,151.86,149.04,151.06,147.27,151.27,149.9,152.04,151.34,157.85,156.5,158.46,154.14,154.42,149.07,147.27,150.19,159.96,164.48,163.68,168.31,167.53,163.79,164.92,167.66,166.98,167.25,162.18,160.13,155.7,157.31,162.57,162.65,160.4,159.3,160.08,162.76,164.02,163.79,163.79,161.11,158.78,161.58,158.26,167.61,167.17,168.78,174.04,175.04,177.43,172.87,172.32,168.89,161.8,158.99,159.11,157.14,156.5,157.2,157.39,160.44,163.61,163.75,164.47,158.04,163.87,163.42,163.92,163.86,161.57,163.95,165.74,162.13,159.04,155.32,155.46,150.16,150.32,147.87,147.51,152.79,147.97,137.91,141.06,139.54,141.04,140.28,139.63,139.63,145.35,142.26,143.46,144.02,145.19,142.28,146.46,144.06,144.06,145.42,146,146.34,141.73,142.33,141.26,140.65,139.96,144.37,143.44,145.23,151.58,157.16,156.24,155.72,158.28,156.17,152.59,151.61,152.85,149.87,149.87,146.22,143.62,145.33,143.49,147.72,146.2,144.99,145.9,155.03,153.78,154.29,155.74,154.95,154.95,156.72,159.99,158.8,161.31,162.02,162.58,159.4,155.6,158,161.08,159.37,163.28,160.95,158.42,153.52,153.91,158.99,145.27,143.06,145.5,149.16,148.54,153.96,154.61,154.61,154.28,153.6,159.53,162.24,164.72,161.75,158.1,152.51,154.44,153.62,151.25,153.14,151.67,150.78,159.23,157.54,150.53,150.05,148.09,144.5,143.12,145.87,142.45,138.96,140.18,128.66,118.8,122.65,122.65,116.36,123.29,132.24,140.89,137.93,133.49,140.42,138.68,135.53,138.41,134.2,132.58,135.19,138.29,133.76,130.59,130.63,129.36,131.56,135.53,135.44,138.22,138.79,131.09,135.53,139.53,139.16,141.41,140.57,138.74,134.55,130.96,132.02,131.13,127.57,131.11,126.74,128.61,128.05,128.51,128.51,130.77,134.44,131.22,134.49,136.75,134.17,147.24,145.67,146.39,153.05,157.97,158.89,164.86,165.06,170.9,162.47,166.93,160.15,153.75,153.47,157.61,158.76,161.27,158.05,154.42,143.26,143.26,142.48,142.36,146.79,148.61,146.99,145.96,146.95,142.91,148.71,149.25,147.58,144.51,139.73,137.07,142.28,141.32,136.96,133.73,137.4,138.64,161.09,160.45,157.61,174.93,170.67,162.43,163.83,164.25,160.21,156.09,154.59,140.79,142.14,148.35,148.23,147.52,148.77,147.14,143.72,140.56,139.71,139.02,139.02,133.16,129.38,129.48,121.31,131.57,128.78,133.9,133.4,136.04,135.88,131.32,137.8,137.49,137.84,138.11,138.71,142.67,141.72,122.02,143.19,138.73,135.86,129.88,120.72,115.47,121.11,118.38,116.24,119.26,119.63,127.47,125.25,121.62,119.82,120.26,135.55,132.96,145.1,152.5,154.32,152.03,155.45,158.66,159.64,157.33,157.18,160.45,161.94,161.53,152.67,156.1,158.53,160.58,163.28,162.9,160.14,155.86,155.86,150.16,159.45,158.5,160.32,157.23,161.52,165.21,165.77,165.77,167.32,164.97,168.28,169.02,168.95,173.64,168.54,160.57,155.32,153.45,145.34,147.37,136.13,136.13,150.28,145.69,153.86,153.37,142.92,138.42,146.41,154.37,154.55,156.01,158.98,160.04,154.11,158.73,159.48,160.06,139.3,139.3,137.76,132.54,134.34,136.89,136.59,137.08,142.3,141.49,143.88,144.2,148.09,146.19,141.72,140.93,144.17,143.7,142.02,139.99,141.89,141.89,140.85,139.44,134.21,135.82,137.69,137.27,145.05,147.42,135.85,131.51,127.44,127.31,127.47,130.95,134.07,130.59,133.17,133.63,126.93,124.19,123.26,126.09,126.28,121.91,120.01,123.4,126.66,128.4,128.97,133.27,131.75,134.48,123.41,126.72,125.9,125.49,127.22,123.7,123.37,122.76,125.98,125,125.93,125.93,121.09,121.62,119.2,114.12,108.36,111.28,110,107.84,112.49,117.53,117.67,113.86,112.83,111.52,110.38,104.62,107.06,106.89,105.23,97.25,94.64,94.51,88.82,90.09,87.85,87.85,86.96,87.5,86.74,85.33,82.48,89.22,90.6,94.91,94.24,98.11,100.05,96.44,98.58,99.05,103.71,103.57,104.35,101.21,102.24,103.06,101.28,101.05,102.7,102.98,104.69,103.48,108.25,108.25,107.42,106.15,106.02,110.11,109.96,112.95,116.83,116.31,117.45,116.84,118.98,117.83,119.9,122.07,105.45,105.09,108.65,111.65,111.35,107.77,108,105.22,106.34,107.57,109.82,108.3,105.54,108.3,101.21,99.38,101.36,104.53,104.09,101.77,102.38,97.42,99.08,98.66,99.35,102.18,103.97,103.97,103.7,101.7,105.8,104.82,106.82,108.55,113.88,113.31,113,111.9,112.81,112.21,113.65,110.89,111.17,102.87,105.4,111.78,111.59,111.01,112.77,112.05,107.39,106.65,109.55,110.63,112.69,112.79,114.24,118.42,118.85,119.71,120.73,118.42,116.83,117.78,117.37,138.11,151.22,151.03,145.73,145.17,145.13,144.39,146.31,146.19,150.5,154.63,155.37,159.03,161.27,159.51,161,162.3,161.29,165.69,162.32,163.52,153.48,155,151.58,152.68,152.68,152.05,154.33,154.94,153.48,152.25,154.8,156.47,160.76,162.54,165.76,165.16,175.81,174.66,181.18,186.2,186.92,193.2,195.98,195.98,198.6,198.34,191.11,192.79,198.29,204.16,208.09,216.17,226.8,221.83,220.36,241.88,247.9,238.95,236.64,235.26,235.26,252.18,262.48,263.7,260.3,257.16,261.26,267.75,295.32,299.82,359.46,408.8,338.59,345.16,344.75,355.44,356.87,353.61,370.52,368.69,368.69,395.59,422.79,414.49,415.23,384.25,368.64,358.91,312.92,307.84,342.7,343.57,345.41,333.9,324.2,280.2,297.4,292.29,258.33,251.91,205.11,198.26,166.47,197.08,197.03,200.14,232.73,248.51,243.4,237.04,231.41,241.49,221.93,209.44,221.21,237.91,251.37,252.93,264.07,264.07,299.99,327.15,336.34,343.43,347.43,343.96,316.48,337.39,325.19,334.19,368.1,354.45,368.92,360.33,323.2,350.79,354.03,360.65,359.48,377.63,373.88,373.02,364.51,370.22,368.3,374.96,372.37,375.85,381.4,376.46,376.46,377.38,378,371.36,384.81,413.89,406.27,406.91,398.35,408.16,437.77,433.51,472.4,448.33,431.02,456.66,452.62,457.07,462.68,461.27,458.23,461.67,442.81,454.39,442.3,465.16,497.63,515.98,557.01,557.01,632.09,640.52,629.47,642.55,711.85,689.92,699.02,712.48,691.57,691.66,757.18,722.78,733.83,697.3,653.03,709.53,680.44,690.87,685.51,659.37,684.36,685.29,684.37,686.47,669.48,653.75,633.39,716.51,747.04,760.73,845.96,869.67,865.72,922.54,944.73,928.25,932.46,992.29,1031.73,1020.05,1148.26,1094.64,1030.85,937.83,963.92,963.92,760.89,844,855.66,858.84,966.91,1036.36,1017.93,975.69,1018.83,1035.51,977.53,876.45,893.57,938.61,970.55,965.64,988.55,1032.67,956.47,980.87,953.91,980,981.43,1000.05,1019.17,1029.19,1062.95,1034.33,1013.11,992.74,972.26,973.87,981.13,969.24,968.43,978.57,935.57,946.66,894.14,922.88,976.77,970.04,1009.47,990.71,970.69,945.57,961.17,948.8,941.29,940.34,1017.58,1121.34,1150.44,1128.19,1202.47,1279.74,1322.64,1322.64,1349.74,1307.89,1347.44,1310.71,1367.3,1380.34,1478.78,1497.49,1392.88,1444.93,1405.57,1474.33,1459.17,1435.02,1511.36,1601.46,1497.44,1475.51,1488.5,1524.89,1524.89,1529.31,1534.61,1600.95,1626.04,1681.58,1693.88,1741.97,1880.36,2027.79,1869.19,1957.33,1968.78,1947.09,1903.68,1903.68,1946.06,1959.65,1947.07,1950.87,2029.59,2034.86,1991.24,1925.04,1828.49,1935.14,2011.13,1969.42,1958.59,1963.75,1989.54,1957.37,1854.51,1870.27,1880.55,1880.55,1834.69,1839.14,1814.32,1800.31,1646.39,1610.3,1709.8,1572.01,1556.52,1655.45,1581.73,1505.14,1431.96,1377.83,1297.29,1552.1,1539.38,1612.06,1598.53,1631.27,1559.7,1617.15,1505.05,1508.99,1543.85,1525.78,1452.3,1475.62,1425.66,1408.57,1464.63,1539.08,1524.84,1524.84,1592.35,1593.67,1546.09,1575.65,1560.03,1617.54,1756.58,1687.24,1702.5,1704.64,1646.69,1656.74,1714.64,1658.35,1680.72,1701,1623.9,1600.07,1559.98,1634.73,1578.18,1552.15,1546.02,1528.96,1549.31,1449.47,1422.19,1359.26,1317.32,1358.91,1329.16,1331.56,1298.35,1352.09,1338.49,1397.39,1393.36,1426.63,1453.64,1440.67,1440.67,1437.62,1394.35,1319.97,1380.36,1394.37,1390.82,1379.74,1405.87,1405.34,1423.31,1381.08,1393.77,1420.8,1436.26,1430.55,1437.19,1512.9,1566.48,1548.16,1586.99,1568.64,1566.2,1562.1,1564.36,1564.36,1519.84,1485.44,1504.24,1513.78,1580.03,1540.49,1505.55,1499.15,1484.45,1489.05,1521.96,1509.95,1496.06,1482.51,1515.32,1485.74,1490.81,1560.79,1583.48,1635.26,1635.42,1638.14,1646.69,1610.9,1644.68,1636,1631,1664.25,1652.54,1581.11,1533.96,1587.61,1551.85,1567.49,1627.49,1632.54,1638.79,1615.65,1640.44,1684.2,1695.29,1691.53,1687.61,1690.33,1690.33,1734.92,1737.11,1739.39,1696.55,1712.06,1715.49,1741.62,1744.3,1750.06,1682.5,1703.72,1732.66,1736.58,1784.39,1823.49,1791.7,1800.34,1786.9,1786.3,1800.84,1798.68,1803.65,1828.68,1809.97,1824.83,1856.58,1868.93,1885.62,1942.56,2004.95,1991.5,1995.02,2060,2096.13,2361.54,2346.72,2391.49,2481.77,2566.94,2784.9,2700.59,2797.04,2834.02,2816.01,2679.71,2358.4,2460.83,2450.6,2381.26,2335.11,2430.37,2509.36,2526.34,2620.07,2665.72,2555.49,2571.55,2571.55,2493.02,2619.91,2637.82,2523.16,2499.19,2338.75,2325.02,2423.5,2463.16,2313.01,2343.5,2226.85,2208.65,2248.93,2135.86,2148.88,2073.69,2162.61,2324.69,2458.64,2458.64,2520.72,2508.11,2502.86,2466.33,2435.09,2764.6,2648.95,2507.3,2453.34,2366.38,2438.18,2452.65,2549.01,2376.98,2418.57,2418.57,2374.56,2294.23,2295.66,2174.99,2142.96,2116.23,2160.03,1910.46,1950.21,2158.44,2145.84,2086.87,2053.41,2127.56,2090.74,2124.52,2147.56,2084.31,1981.66,2017.97,2125.51,2127.72,2019.33,1974.7,1974.7,1893.01,1760.54,1845.18,1866.15,2005.69,1991.73,2027.49,1933.94,1931.63,1853.96,1899.63,1979.28,1931.66,1832.69,1765.91,1847.76,1936.1,2008.39,2086.25,2122.59,2290.38,2302.2,2336.33,2328.77,2515.88,2533.69,2520.83,2483.06,2499.17,2639.41,2514.54,2409.7,2436.2,2362.99,2248.79,2274.18,2355.8,2269.69,2269.69,2314.14,2369.12,2251.72,2324.49,2315.89,2299.69,2019.49,2031.22,2022.01,2006.45,2080.6,2095.14,2195.08,2012.26,1994.68,1813.7,1843.5,1691.32,1677.5,1773.33,1669.13,1754.94,1635.58,1634.68,1529.79,1555.14,1447.44,1518.04,1630.79,1750.38,1750.38,1747.22,1706,1785.8,1621.16,1647.17,1651.37,1671.97,1657.03,1605.35,1491.34,1526.96,1610.67,1473.11,1498.41,1498.41,1638.58,1632.01,1624.98,1698.51,1693.07,1608.35,1579.5,1551.73,1571.02,1571.02,1611.13,1601.92,1690.47,1733.47,1619.96,1611.16,1638.6,1647.4,1659.52,1662.84,1697.29,1710.91,1878.24,1881.95,1855.62,1789.44,1899.77,1941.79,2054.13,2055,2077.88,2124.96,2133.51,1992.05,2007.63,1958.62,2034.82,1981.4,2074.04,2138.26,2119.2,2101.46,2093.67,2050.79,2004.1,2049.31,2053.76,2046.66,1991.5,1968.89,1919.67,1905.23,1915.94,1867.9,1867.9,1897,1961.15,1999.59,2071.62,2104.38,2019.42,2091.87,2099.75,2096.99,2136.53,2134.18,2079.36,1994.95,1903.29,1907.99,1955.9,1989.56,1854.07,1833.61,1675.65,1724.32,1664.66,1646.14,1542.03,1541.27,1496.61,1501.73,1532.7,1417.05,1516.31,1522.12,1534.91,1432.88,1482.37,1460.32,1537.54,1552.88,1555.99,1579.7,1572.93,1574.87,1486.11,1488.39,1434.19,1362.37,1322.41,1227.64,1318.4,1354.69,1319.99,1343.98,1292.13,1266.21,1245.61,1160.45,1174.55,1266.42,1266.42,1264.07,1264.48,1250.03,1345.91,1345.91,1347.02,1261.23,1243.05,1203.1,1198.95,1237.73,1160.1,1112.61,1083.92,1089.94,1038.5,1036.02,952.58,950.99,866.51,851.31,851.31,754.18,779.14,842.11,851.51,851.51,747.27,785.57,762.75,781.56,827.94,821.58,851.79,854.14,846.12,846.12,908.96,890.23,879.1,922.3,993.71,994.68,998.41,1107.91,1229.78,1152.08,1197.43,1254.04,1301.47,1313.29,1346.33,1360.5,1391.47,1433.15,1361.05,1345.5,1446.5,1480.99,1396.65,1440,1440,1364.37,1388.5,1396.86,1360.98,1435.3,1422.02,1401.7,1319.65,1367.27,1339.76,1297.59,1258.12,1195.35,1198.95,1206.14,1266.83,1247.41,1272.85,1245.2,1266.76,1365.82,1321.37,1328.77,1316.26,1325.94,1307.83,1340.25,1349.92,1434.12,1346.4,1331.26,1282.46,1279.28,1279.28,1275.47,1291.23,1248.03,1285.08,1278.86,1292.96,1274.09,1248.38,1126.71,1141.16,1123.67,1110.67,1062.84,1107.36,1135.84,1118.69,1108.18,1110.26,1114.34,1175.58,1187.54,1169.29,1165.08,1189.55,1161.21,1149.94,1151.11,1201.85,1222.8,1245.26,1305.61,1284.18,1264.34,1275.2,1335.34,1335.34,1390.57,1409.72,1434.54,1479.12,1504.29,1529.86,1552.4,1623.53,1689.48,1727.02,1788.4,1775.13,1768.98,1801.05,1801.05,1897.21,1793.58,1829.19,1773.81,1666.32,1729.64,1771.33,1780.04,1809.55,1934.33,1934.33,1952.72,1911.66,1897.07,1863.75,1864.99,1880.2,1921.06,1945.11,2007.33,2027.79,2013.41,1817.36,1797.46,1859.95,1833.82,1827.39,1767.66,1841.84,1848.68,1804.71,1756.6,1792.62,1754.87,1738.21,1726.12,1674.2,1695.98,1677.38,1657.4,1610.4,1559.52,1515.42,1489.63,1598.78,1611.99,1637.36,1590.21,1649.32,1650.91,1777.82,1775.89,1784.05,1693.7,1693.7,1773.05,1741.46,1738.49,1717.82,1891.19,1849.03,1875.43,1908.2,1896.79,1833.82,1842.25,1815.22,1767.59,1692.8,1707.38,1687.54,1662.52,1703.17,1729.71,1739.25,1704.2,1805.34,1797.66,1800.98,1795.04,1822.34,1817.99,1789.51,1735.93,1755.29,1761.72,1677.59,1521.57,1465.44,1466.06,1496.75,1468.41,1422.37,1433.02,1364.3,1388.36,1421.68,1510.51,1520.53,1515.76,1535.88,1535.39,1451.54,1483.82,1546.45,1641.16,1678.69,1614.75,1619.66,1628.65,1667.36,1619.04,1619.04,1627.61,1631.96,1705.52,1687.68,1659.62,1650.97,1628.51,1650.21,1654.71,1677.31,1685.61,1657.27,1638.39,1654.15,1735.45,1752.38,1742.57,1778.1,1708.42,1759.3,1745.75,1745.75,1773.88,1807.27,1750.17,1717.68,1717.27,1648.35,1644.75,1641.71,1662.17,1624.22,1617.17,1570.72,1513.13,1513.13,1520.19,1490.05,1464.68,1466.82,1443.38,1445.73,1436.68,1262.48,1266.76,1319.85,1324.42,1294.69,1305.54,1298.98,1251.62,1279.55,1296.7,1310.38,1338.1,1300.5,1272.09,1304.51,1385.66,1382.21,1382.21,1339.42,1346.4,1364.65,1327.04,1378.4,1380.69,1396.65,1395.55,1400.8,1300.57,1249.41,1220.38,1234.96,1212.08,1228.88,1227.29,1171.57,1123.32,1130.72,1201.44,1184.29,1214.3,1194.66,1180.91,1193.35,1228.19,1243.12,1215.19,1215.19,1211.25,1151.87,1163.97,1182.84,1139.91,1195.77,1222.73,1187.34,1206.97,1182.43,1116.27,1086.06,1074.59,1036.43,1016.52,981.96,1000.14,1120.77,1176.41,1163.35,1341.42,1266.97,1244.23,1244.37,1252.52,1277.2,1229.16,1207.8,1188.79,1164.59,1188.23,1227.36,1202.75,1208.63,1226.74,1209.39,1289.92,1245.06,1201.02,1239.04,1239.04,1221.83,1217.96,1235.93,1231.02,1218.65,1208.14,1209.73,1230.06,1226.88,1201.37,1179.73,1225.56,1261.37,1230.54,1295.73,1277.89,1277.89,1255.15,1265.1,1262.13,1295.11,1357.46,1364.72,1367.9,1450.71,1598.65,1703.24,1703.24,1738.7,1748.51,1813.42,1819.85,1666.18,1715.95,1746.44,1773.54,1717.82,1722.87,1653.53,1738.63,1703.17,1493.09,1522.54,1519.42,1604.45,1538.92,1604.24,1499.1,1435.57,1374.81,1386.98,1325.59,1374.53,1382.55,1365.2,1436.68,1392.09,1480.3,1493.99,1539.61,1528.41,1543.41,1456.24,1523.02,1473.87,1446.22,1422.3,1425.96,1480.09,1480.09,1455.83,1516.73,1591.11,1456.73,1495.02,1563.46,1577.01,1588.62,1591.94,1567.68,1575.21,1570.58,1686.16,1646.97,1728.19,1757.71,1776.72,1757.36,1800.5,1808.59,1783.63,1721.42,1663.63,1728.74,1664.8,1690.17,1666.32,1650.56,1505.6,1515,1517.84,1530,1526.96,1525.65,1512.86,1506.77,1476.91,1800.64,1860.85,1814.67,1794,1780.38,1727.15,1721.14,1678.69,1738.14,1994.54,2052.47,2220.52,2419.47,2270.77,2282.87,2151.11,2217.06,2341.63,2391.82,2364.37,2347.85,2437.16,2340.59,2338.1,2301.19,2301.19,2386.01,2468.48,2429.28,2474.28,2554.2,2690.58,2694.53,2771.95,2936.33,2890.23,3015.55,3200.75,3317.16,3042.51,3015.14,2910.69,2976.63,3195.63,3195.63,3139.29,2983.96,2885.46,2791.65,2621.87,2837.27,2841.49,2726.12,2730.13,2730.13,2728.74,2787.99,2739.94,2960.18,2860.64,2948.29,2948.29,2931.49,2869.56,2850.68,2810.59,2745.4,2751.9,2689.76,2767.04,2796.9,2652.29,2711.25,2614.2,2587.58,2499.79,2424.51,2270.84,2326.21,2460.53,2459.84,2459.84,2447.88,2492.47,2449.88,2335.13,2284.87,2093.18,2010.23,1949.05,2025.3,1967.72,1880.55,1929.35,1821.17,1815.78,1535.67,1593.94,1714.99,1663.76,1728.05,1645.31,1557.51,1630.44,1633.21,1719.27,1924.44,1991.84,1880.69,1888.08,1821.86,1791.51,1855.8,1954.65,1847.64,1655.12,1612.68,1533.67,1881.65,1744.78,1744.16,1744.44,1756.6,1669.78,1668.53,1668.53,1572.65,1645.03,1733.31,1793.93,1969.79,1976.22,2018.73,1950.5,1939.17,1985.41,1937.37,1903.43,1909.44,1968.89,2061.8,2200.88,2309.35,2403.43,2369.83,2419.33,2364.79,2376.75,2313.15,2357.53,2345.78,2345.78,2508.57,2467.16,2477.74,2395,2368.93,2379.86,2295.38,1968.06,2040.23,2133.14,2254.18,2256.53,2205.93,2248.79,2275.2,2186.85,2226.25,2226.25,2227.02,2410.34,2353.59,2264.27,2252.04,2237.18,2195.91,2078.74,2182.01,2179.94,2179.94,2031.94,2058.69,2045.35,2142.06,2167.22,2190.65,2148.35,2223.63,2208.01,2278.79,2270.77,2295.8,2298.91,2110.47,2184.85,2250.73,2220.38,2205.45,2131,2092.01,2137.84,2134.11,2211.46,2227.78,2278.79,2343.63,2356.15,2346.05,2319.78,2285.08,2316.88,2276.44,2239.04,2212.84,2350.41,2395.96,2431.01,2416.7,2391.68,2307.96,2307.96,2276.79,2309.48,2340.18,2425.27,2394.58,2398.52,2404.19,2549.5,2737.04,2834.51,2914.56,2943.87,2881.58,2945.32,3001.59,2943.8,3060.9,2926.79,3044.38,3063.8,3074.24,3176.14,3013.96,2971.31,3133.21,2993.85,3032.56,3010.78,2858.36,3013.27,2967.23,3008.09,2963.85,3036.85,3092.98,3059.59,3034.49,3103.69,2998.2,3127.47,3183.67,3190.31,3042.31,3156.09,3237.73,3071.06,3194.18,3082.47,2969.17,3077.77,3038.99,2976.63,2778.86,2795.18,2826.77,2773.75,2792.69,2732.13,2703.51,2888.01,2899.21,2948.85,2948.85,2973.66,2973.46,2967.23,3088.21,3142.06,3145.31,3038.71,3077.35,3120.77,3089.24,3172.68,3285.7,3386.42,3230.06,3341.42,3326.42,3378.47,3356.56,3355.45,3355.45,3284.87,3177.38,3141.37,3108.81,3028.27,3122.29,2992.95,2982.23,3012.58,3076.25,3103.55,3091.39,3036.08,3031.73,3024.33,3024.33,2898.18,2982.44,3106.32,3104.24,3008.43,2978.71,2982.58,2879.58,2975.32,2915.87,2916.91,2806.65,2745.82,2841.91,2884.83,2939.38,2960.53,2883.11,2885.66,2885.66,2838.59,2843.36,2846.05,2846.81,2763.93,2829.95,2885.39,2824.42,2782.46,2788.05,2712.77,2806.17,2803.47,2742.5,2755.98,2759.85,2819.16,2730.61,2704.27,2734.41,2760.06,2715.19,2628.92,2543.62,2632.73,2647.79,2667.98,2572.31,2501.24,2455.97,2569.82,2635.56,2492.67,2492.67,2438.96,2396.31,2372.81,2389.19,2412.21,2436.2,2517.63,2709.46,2688.37,2769.39,2713.26,2671.23,2678.76,2583.44,2601.27,2617.66,2599.34,2577.08,2638.12,2701.65,2713.33,2691.62,2756.33,2846.61,2961.08,3076.18,2996.34,3078.05,3064.43,2918.84,2834.16,2793.52,2884.42,2888.5,2944.91,2944.91,2997.3,3044.1,3056.13,3012.51,2874.88,2929.21,2928.94,2892.64,2702.89,2826.97,2742.15,2637.84,2759.23,2809.55,2842.18,2797.32,2740.08,2768.49,2768.49,2800.01,2637.98,2595.95,2593.11,2624.84,2846.95,2907.51,2940,2719.83,2719.83,2901.77,2785.15,2724.04,2810.38,2818.75,2728.88,2738.7,2726.81,2703.3,2632.66,2554.75,2619.45,2585.44,2209.94,2163.9,2137.56,2125.26,2062.21,2135.01,2151.32,2226.46,2262.89,2222.8,2208.83,2271.39,2287.29,2300.64,2264,2350.06,2366.03,2345.5,2328.7,2427.21,2385.8,2508.36,2412.21,2421.19,2390.57,2452.72,2410.83,2543.55,2461.57,2467.92,2601.76,2447.67,2447.67,2545,2542.58,2513.2,2526.2,2481.47,2464.95,2475.32,2531.45,2518.11,2594.36,2619.25,2627.68,2612.61,2572.31,2470.97,2439.1,2452.72,2447.88,2561.8,2618.07,2631.55,2611.71,2592.29,2645.51,2613.23,2593.88,2538.09,2505.46,2452.09,2544.31,2583.37,2671.57,2589.38,2573.07,2707.18,2816.67,2794.28,2787.92,2763.79,2791.51,2754.74,2662.73,2375.85,2476.29,2613.37,2625.33,2701.78,2747.48,2697.5,2625.05,2627.61,2652.56,2588.21,2390.57,2664.59,2659.2,2627.82,2627.82,2765.1,2860.02,2934.19,2935.09,2936.26,2838.73,2544.73,2521.08,2412.69,2404.74,2413.73,2506.36,2531.31,2513.2,2599.41,2719,2706.62,2710.91,2723.77,2720.31,2720.31,2667.15,2656.16,2678.97,2695.91],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26,1925.89,2050.53,2150.11,2179.37,2165.79,2187.68,2191.16,2191.16,2177.05,2195.05,2241.26,2216.21]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
