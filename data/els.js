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
  "updatedAt": "2026-12-08T11:49:38.240Z",
  "checkedAt": "2026-12-08T11:49:38.240Z",
  "checkedCount": 40,
  "source": "live",
  "sourceNote": "미래에셋증권 홈페이지 ELS/DLS 캘린더 (청약 진행중)",
  "sourceNoteEn": "Mirae Asset Securities ELS/DLS calendar — currently on offer",
  "products": [
    {
      "code": "KR6MD00096R5",
      "name": "미래에셋증권(ELS)38327e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 32.3,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096Q7",
      "name": "미래에셋증권(ELS)38326e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "테슬라"
      ],
      "couponRate": 29,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096P9",
      "name": "미래에셋증권(ELS)38325e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "AMD",
        "브로드컴"
      ],
      "couponRate": 24.8,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096M6",
      "name": "미래에셋증권(ELS)38323e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 22.2,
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
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-80-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096J2",
      "name": "미래에셋증권(ELS)38320",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 21,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85-80-80-80-75-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096N4",
      "name": "미래에셋증권(ELS)38324e",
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
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096H6",
      "name": "미래에셋증권(ELS)38319",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "SK하이닉스"
      ],
      "couponRate": 19.4,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096L8",
      "name": "미래에셋증권(ELS)38322e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 18.2,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096G8",
      "name": "미래에셋증권(ELS)38318",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 18,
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
      "knockIn": 30,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096F0",
      "name": "미래에셋증권(ELS)38317",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 14.2,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096E3",
      "name": "미래에셋증권(ELS)38316",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 12.6,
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
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-80-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096D5",
      "name": "미래에셋증권(ELS)38315",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 12.1,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096K0",
      "name": "미래에셋증권(ELS)38321e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "HSCEI",
        "S&P500"
      ],
      "couponRate": 11.3,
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
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096C7",
      "name": "미래에셋증권(ELS)38314",
      "type": "ELS",
      "shape": "스텝다운 노낙인",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "KOSPI200"
      ],
      "couponRate": 11.2,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-75-75-70-65-60, KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096B9",
      "name": "미래에셋증권(ELS)38313",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "HSCEI",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 11.1,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096A1",
      "name": "미래에셋증권(ELS)38312",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 10.8,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009695",
      "name": "미래에셋증권(ELS)38311",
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
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009687",
      "name": "미래에셋증권(ELS)38310",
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 85-85-85-80-75-70, KI 35",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096S3",
      "name": "미래에셋증권(ELB)4128",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 6.51,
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
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097F8",
      "name": "미래에셋증권(ELS)38346e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "어플라이드 머티어리얼즈",
        "AMD"
      ],
      "couponRate": 28.6,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097H4",
      "name": "미래에셋증권(ELS)38348e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "AMD"
      ],
      "couponRate": 25.12,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097E1",
      "name": "미래에셋증권(ELS)38345e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 24,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097G6",
      "name": "미래에셋증권(ELS)38347e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "팔란티어 테크",
        "테슬라"
      ],
      "couponRate": 22.5,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097D3",
      "name": "미래에셋증권(ELS)38344e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 21.2,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009794",
      "name": "미래에셋증권(ELS)38340",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 21,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85-80-80-80-75-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097C5",
      "name": "미래에셋증권(ELS)38343e",
      "type": "ELS",
      "shape": "리자드",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 15,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75(L50)-75-75-70-65, KI 35, 원화, 리자드 조건 충족 시 연 15%",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097B7",
      "name": "미래에셋증권(ELS)38342e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "HSCEI",
        "KOSPI200"
      ],
      "couponRate": 14.1,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009786",
      "name": "미래에셋증권(ELS)38339",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "삼성전자"
      ],
      "couponRate": 14,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009778",
      "name": "미래에셋증권(ELS)38338",
      "type": "ELS",
      "shape": "월지급식",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 13.02,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65(월지급배리어:60), KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009760",
      "name": "미래에셋증권(ELS)38337",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "HSCEI",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 13,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009752",
      "name": "미래에셋증권(ELS)38336",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 12.1,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097A9",
      "name": "미래에셋증권(ELS)38341e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 11.35,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009745",
      "name": "미래에셋증권(ELS)38335",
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-75-75-70-65-60, KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009737",
      "name": "미래에셋증권(ELS)38334",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 11.2,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 85-85-85-80-75-70, KI 40",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009729",
      "name": "미래에셋증권(ELS)38333",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 11.1,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009711",
      "name": "미래에셋증권(ELS)38332",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 10.7,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009703",
      "name": "미래에셋증권(ELS)38331",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "S&P500"
      ],
      "couponRate": 9.9,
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
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00096Z8",
      "name": "미래에셋증권(ELS)38330",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 8.3,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097K8",
      "name": "미래에셋증권(ELB)4137",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 7.5,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-80-80-80-80(월지급배리어:75), KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097J0",
      "name": "미래에셋증권(ELB)4136",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 6.51,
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
      "offerStart": "2026-12-07",
      "offerEnd": "2026-12-16",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    }
  ],
  "history": {"updatedAt":"2026-12-08T11:49:39.310Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100,103.29,101.93,102.03,105.03,103.09,105.9,111.32,110.93,112.19,111.99,111.99,116.73,111.7,112.09,109.67,109.67,110.54,110.54,108.7,109.48,111.12,110.64,108.32,104.06,102.32,102.32,94.97,95.55,94.49,94.29,95.84,100.97,100.1,101.74,103.19,102.61,100.29,116.63,118.76,118.38,131.82,128.53,131.14,129.79,131.33,130.46,128.24,128.63,125.44,126.98,126.98,135.4,138.1,138.49,136.56,147,139.85,144.68,134.43,126.02,126.11,126.21,127.85,128.92,134.53,138.1,136.36,135.2,132.01,130.46,139.26,133.66,136.36,133.37,132.5,132.5,132.4,132.59,135.88,140.72,141.59,136.94,137.04,128.34,130.75,126.69,126.69,123.4,119.05,119.05,123.69,125.24,124.18,126.79,125.73,126.98,130.46,129.69,131.72,128.63,131.72,99.81,100.48,97.68,98.55,97.1,98.45,104.35,107.06,108.9,110.44,123.31,108.32,109.09,110.35,106.77,105.32,105.32,106.19,106.38,106.38,107.54,108.22,105.71,105.42,108.7,116.34,119.73,124.76,118.76,116.92,115.67,113.83,111.22,110.64,115.38,122.24,135.2,139.07,137.04,136.17,129.59,127.95,121.86,120.7,117.5,117.5,127.56,125.92,129.21,133.56,134.33,138.2,130.85,134.62,133.46,130.37,131.04,133.46,134.24,136.94,136.46,142.75,136.56,134.91,131.62,132.59,129.3,128.05,126.89,129.88,126.79,124.08,117.21,118.28,123.4,125.92,122.15,119.34,119.63,116.54,117.7,120.7,120.89,120.21,118.28,117.5,122.53,125.73,127.56,127.56,124.95,124.37,122.15,118.47,121.37,118.96,118.18,118.57,121.08,126.5,126.89,132.88,129.69,128.63,121.95,120.41,123.21,123.21,123.31,122.92,129.79,128.72,129.01,127.95,130.27,132.5,134.24,137.33,137.52,137.91,136.94,136.07,134.91,133.56,136.36,137.81,119.25,116.15,114.51,105.32,106.29,104.45,104.93,107.54,115.38,116.54,113.25,107.54,108.9,107.25,107.54,107.06,108.8,110.06,109.67,110.25,109.96,109.96,110.06,111.7,108.03,104.74,105.32,103.77,97,95.84,96.71,97.1,96.13,98.26,95.74,97.78,97.97,99.52,106.19,105.9,106.19,105.32,101.93,101.93,101.16,101.84,102.03,99.42,106.19,111.7,117.21,114.89,118.76,114.31,115.67,117.41,116.25,116.25,115.18,117.79,120.6,121.76,122.34,125.15,122.92,120.02,125.24,128.82,124.47,132.88,128.14,120.41,111.9,112.67,112.19,108.51,109.38,112.96,113.93,117.99,117.89,114.31,114.31,116.25,113.35,114.51,116.73,120.12,121.18,117.12,115.09,114.22,115.18,113.73,118.38,115.76,113.15,111.41,112.57,109.86,110.83,110.93,110.54,107.45,108.9,105.51,102.8,100.97,96.71,94.87,97.2,97.2,92.17,92.36,94.49,96.91,92.94,92.17,96.52,94.97,97.49,96.03,97.58,101.74,100.19,97.78,96.62,97.1,97.58,93.91,106.77,107.45,105.22,107.64,106.09,105.71,109.09,112.09,112.28,115.57,117.31,115.57,118.28,120.41,123.98,123.98,125.73,125.63,125.53,126.69,129.69,130.95,130.95,129.21,133.66,132.79,139.26,143.62,143.62,151.55,144,147.49,152.13,153.29,157.83,157.16,158.03,165.47,161.41,159.77,151.35,152.8,146.13,149.9,144.78,148.07,144.97,146.62,145.07,145.07,149.9,158.22,160.64,160.06,157.35,160.15,157.35,160.35,163.15,162.96,161.61,159.57,161.12,156.58,155.22,177.47,183.17,187.81,177.27,178.72,181.72,178.82,187.91,189.17,189.36,184.72,184.33,190.81,193.62,190.52,186.94,191.2,193.23,197.29,202.13,215.57,231.91,244.29,242.26,243.71,240.72,243.42,243.42,271.37,275.73,269.25,264.8,289.07,291.1,311.51,294.78,316.44,313.64,308.8,301.84,301.55,300,315.38,314.99,311.32,315.18,298.74,303.87,280.66,274.95,268.67,264.51,255.9,263.44,241.78,244.68,254.74,253.97,272.53,264.02,257.45,228.82,242.07,242.65,220.41,186.36,170.5,162.96,166.34,176.11,195.55,195.65,192.46,200,211.22,205.03,203.38,184.04,189.65,201.26,207.83,199.81,184.82,185.78,181.14,181.14,187.43,194.2,203.58,206.38,207.25,206,229.3,204.26,204.26,206,188.2,193.33,193.23,198.07,192.07,192.46,182.11,188.59,175.63,173.5,163.73,161.03,161.03,173.11,169.15,172.34,178.53,182.11,164.89,183.75,198.94,200.68,195.26,190.91,196.03,195.65,197.1,190.81,195.84,200.87,200.87,191.1,191.49,201.64,212.09,195.16,186.17,223.31,236.07,237.04,233.37,225.44,224.95,219.25,222.92,222.05,220.7,220.99,223.69,229.01,229.01,231.62,231.62,231.33,235.59,238.97,234.14,227.08,227.56,229.01,226.02,227.27,216.73,213.54,212.86,222.05,227.18,226.11,220.7,225.24,224.85,251.45,248.55,269.73,255.03,251.16,248.45,240.72,242.36,246.81,254.93,258.7,280.66,281.33,280.27,275.92,263.44,269.15,268.76,269.34,264.31,270.12,265.86,267.7,267.7,272.53,270.5,275.24,267.5,269.63,267.79,267.21,259.28,273.6,272.92,265.18,257.83,261.99,263.15,270.41,253.77,264.22,266.73,270.89,265.96,258.03,264.51,265.09,254.93,255.71,255.71,280.95,271.66,271.08,265.09,266.73,285.98,285.3,307.74,313.44,321.37,313.44,311.22,303.58,293.62,282.4,294.49,294.97,290.23,281.43,282.98,279.11,289.36,297.29,293.71,301.74,302.13,301.64,301.64,304.64,309.86,320.6,326.79,319.73,321.18,332.59,327.37,324.95,319.15,314.41,317.7,323.89,329.88,325.63,329.01,323.79,327.56,294.49,288.78,284.72,270.7,279.11,282.3,328.05,330.66,313.64,310.54,292.46,286.94,301.55,304.45,297.1,306.58,308.51,285.69,292.84,292.07,297.68,304.16,304.16,304.16,298.84,299.32,304.64,295.55,294.97,292.36,287.81,292.17,296.81,298.16,299.71,294.2,292.94,290.62,296.32,285.49,285.69,285.01,277.76,280.37,278.14,273.79,277.37,280.56,279.79,273.02,275.24,274.47,287.72,295.26,297.1,297.97,301.16,299.52,309.77,304.74,303.29,306.77,316.34,325.82,319.44,320.41,328.14,337.43,350.97,349.61,347.49,350.87,350.97,351.16,355.03,362.86,370.89,372.92,385.69,399.32,396.32,382.21,378.63,384.82,377.08,381.14,381.14,378.63,374.56,376.21,383.85,383.17,383.27,376.5,381.43,381.72,411.9,397.97,409.57,413.64,409.09,414.22,426.98,439.65,450.1,450.1,450.97,446.62,440.23,443.52,474.85,470.02,467.99,466.63,462.57,473.6,465.86,471.47,466.25,469.54,481.33,492.55,492.55,493.71,497.39,500.1,486.94,476.4,488.68,459.48,471.76,454.55,464.41,478.24,482.01,476.98,480.95,505.42,520.31,521.18,527.37,534.91,534.91,550.19,569.63,553.87,515.28,475.05,460.06,459.28,425.63,439.85,458.99,452.13,484.62,465.28,469.92,418.47,438.88,441.97,377.27,424.56,374.37,405.03,378.34,385.11,383.08,402.71,447,431.62,459.38,450.48,462.86,439.85,422.24,430.27,411.9,459.57,459.96,471.86,467.89,467.89,492.65,531.24,531.82,550.77,547.39,550.97,511.8,540.81,540.62,543.33,546.32,536.85,518.96,506.67,482.4,508.32,504.74,504.45,502.42,514.41,539.07,519.92,504.64,527.18,524.18,527.95,536.46,545.36,528.53,533.56,533.56,514.41,510.06,500.39,520.31,518.67,517.79,509.96,508.99,513.54,512.28,545.36,555.51,510.93,517.41,528.82,526.69,527.56,522.63,524.47,529.59,522.15,506.67,502.22,484.53,486.27,508.8,508.51,506.19,506.19,516.44,511.9,516.73,553.77,540.43,518.28,529.21,535.2,531.14,532.3,555.71,551.26,597.58,576.11,671.18,667.02,653.87,735.88,756.29,748.84,751.16,822.44,825.05,838.59,820.6,795.36,743.52,798.94,791.49,786.27,797.1,789.75,784.24,800.48,810.54,803.48,835.11,831.91,810.44,827.37,878.34,891.49,872.53,798.26,793.13,793.13,761.03,792.17,763.83,738.3,753.38,763.35,741.39,740.33,724.66,753.77,751.45,722.73,733.27,754.93,768.67,790.81,792.94,820.7,791.1,833.17,817.02,838.39,836.65,803.68,815.18,824.76,814.41,803.97,804.35,793.04,788.78,765.96,768.09,792.65,795.26,762.86,738.88,754.55,728.14,722.44,740.62,786.75,802.71,830.56,803.87,754.26,786.07,791.49,787.52,809.77,806.19,798.26,827.27,818.57,825.05,822.73,838.59,838.59,843.23,896.13,895.84,906.58,892.75,909.48,909.77,898.65,868.76,886.46,886.36,916.63,939.27,936.65,936.56,927.66,901.64,900.97,885.4,887.91,887.91,885.88,876.4,892.55,886.94,892.65,897.2,873.6,920.31,914.7,940.52,922.24,887.62,878.05,853.09,853.09,865.09,858.32,885.2,897.39,910.35,915.96,859.19,846.42,828.24,847.78,859.38,850,849.52,850.1,884.62,879.21,893.13,896.13,906.87,906.87,884.53,869.83,857.25,866.34,825.63,819.54,840.81,797.1,817.31,835.49,813.64,782.01,751.93,759.38,715.28,759.48,749.71,785.59,783.85,797.87,800.29,799.13,755.51,764.6,776.6,758.03,739.65,737.14,748.65,746.03,735.01,759.19,784.24,784.24,787.52,787.62,794.97,806.09,800.39,759.96,775.53,759.67,802.8,794.49,784.43,766.63,789.26,764.6,800.39,826.02,824.08,812.57,811.51,789.36,759.67,760.25,752.71,753.29,762.19,734.91,743.04,721.86,706.87,721.37,721.95,719.92,737.23,754.93,746.32,748.94,753,757.64,758.41,774.47,774.47,781.53,792.75,776.4,788.97,786.75,782.3,773.31,788.78,786.36,788.68,778.24,774.76,817.79,818.67,798.74,808.32,810.64,832.69,828.05,842.17,865.76,908.41,902.42,915.86,915.86,913.64,875.63,867.89,879.11,878.24,872.92,861.22,840.72,830.66,837.33,842.46,864.7,882.11,891.2,888.01,880.37,947.1,995.65,1026.98,1050.58,1088.59,1148.65,1086.56,1064.89,1040.43,1029.79,1041.39,1029.98,1069.15,1039.46,1040.23,1000.39,1002.9,1012.09,1051.93,1041.1,1047.39,1037.43,1077.37,1076.6,1070.79,1063.73,1056.09,1063.06,1063.06,1055.61,1026.79,1026.6,1017.41,1013.54,1022.53,1021.28,1027.27,1004.64,982.11,994.39,1009.48,1026.6,1023.21,1046.03,981.82,970.5,995.16,990.81,970.41,984.62,1002.32,1029.5,1016.05,1012.38,1015.86,1055.71,1083.08,1084.33,1126.02,1125.05,1125.63,1154.06,1158.8,1183.37,1188.88,1182.59,1171.76,1162.77,1211.12,1234.33,1262.38,1329.79,1318.57,1452.22,1440.23,1352.71,1412.09,1430.27,1416.73,1474.37,1463.64,1499.23,1503,1475.05,1449.9,1526.11,1526.11,1497.2,1565.86,1531.62,1442.07,1457.25,1392.75,1344.87,1400.87,1404.64,1335.59,1339.94,1294,1311.41,1416.83,1340.81,1332.21,1313.35,1395.07,1391.49,1413.35,1413.35,1492.84,1481.14,1433.85,1403.77,1391.68,1453,1396.71,1316.73,1317.5,1276.6,1276.6,1327.95,1329.5,1283.75,1323.79,1323.79,1275.92,1240.52,1178.82,1149.03,1126.98,1074.76,1070.7,992.26,1017.79,1104.93,1129.4,1187.23,1161.32,1195.36,1196.03,1240.14,1284.82,1216.34,1094.58,1105.13,1174.76,1138.2,1086.75,1100.87,1100.87,1118.47,1061.51,1127.76,1170.79,1192.84,1100.87,1143.91,1082.98,1048.45,995.65,1020.6,1073.98,1029.59,1008.61,988.88,1057.35,1115.76,1080.17,1097.29,1121.08,1110.06,1101.74,1165.67,1157.35,1162.86,1191.78,1153,1057.45,1046.32,1068.96,1033.08,1002.61,1003.09,976.79,941.68,919.73,945.26,900,900,908.03,937.43,909.28,868.96,852.42,877.08,823.6,821.18,866.92,827.08,868.86,881.33,961.51,907.83,922.05,835.2,858.12,850.29,841.97,919.92,911.41,991.01,931.14,934.91,904.26,919.44,881.62,896.03,955.03,988.97,988.97,985.11,978.92,1050.19,1028.05,1021.76,1018.18,985.49,955.51,917.02,841.3,841.3,863.64,793.52,788.88,788.88,810.35,809.96,797.2,842.17,833.27,781.24,754.26,739.56,712.48,712.48,727.27,728.72,766.92,767.41,744.2,738.49,749.71,760.15,784.43,787.52,830.56,864.89,880.95,852.03,846.62,824.47,868.67,886.56,913.64,935.98,960.25,948.65,1004.93,989.46,967.79,923.98,957.93,948.94,975.15,976.89,969.05,950.39,971.37,927.95,897.87,894.49,896.81,939.85,881.82,855.8,840.81,820.79,796.23,776.02,776.02,761.32,769.92,800.58,826.4,818.57,744.97,749.03,741.39,739.94,742.46,727.76,720.31,672.15,657.25,641.2,649.61,661.12,620.31,612.77,639.36,656.67,657.06,656.19,565.18,559.09,557.35,559.48,570.02,541.01,560.54,560.15,553.48,558.7,568.86,567.7,594.49,577.66,566.73,599.71,580.85,576.98,567.02,581.33,601.45,610.06,617.5,579.5,662.19,699.9,711.12,738.59,703.09,714.7,711.51,700.77,727.76,738.88,738.88,726.69,707.83,709.77,750.77,749.32,725.15,711.99,679.59,678.34,681.53,663.35,683.46,692.94,666.63,643.42,632.59,624.66,629.11,654.55,617.6,623.98,623.98,611.9,605.13,626.89,626.4,626.4,619.15,625.34,602.8,618.57,650.29,658.12,667.89,684.72,686.65,686.65,692.36,682.11,654.84,677.66,740.14,722.44,724.47,726.89,729.21,700.68,726.79,818.57,854.06,832.59,809.28,830.85,819.05,804.74,788.01,803.97,831.24,823.79,774.47,759.19,759.19,742.46,740.91,771.28,755.22,761.8,759.96,757.16,777.95,788.39,784.91,794.1,825.63,812.67,799.52,793.13,845.74,867.31,934.24,946.23,936.27,927.76,943.71,969.83,947.29,934.33,914.51,929.3,946.62,947.87,933.85,927.18,895.16,894.29,894.29,923.4,909.38,892.94,890.62,887.33,869.15,868.28,869.83,871.47,855.22,846.91,810.44,831.14,845.65,864.31,867.41,869.54,789.36,837.62,868.86,919.15,919.34,938.3,939.07,921.28,941.97,981.43,1003.38,1043.81,1023.4,1044.49,1045.65,1047.1,1163.93,1228.53,1228.53,1211.51,1143.23,1155.42,1139.85,1140.52,1201.45,1139.56,1170.7,1208.12,1249.42,1204.35,1231.43,1201.55,1161.32,1161.32,1150.19,1084.24,1070.6,1063.93,1039.75,1067.6,1065.47,1075.82,1101.64,1120.12,1120.12,1102.03,1097.49,1094.49,1098.45,1076.6,1108.12,1121.08,1121.28,1144.29,1140.52,1126.02,1066.25,1073.02,1069.73,1092.84,1064.7,1074.47,1092.46,1106.38,1137.33,1057.54,1094.29,1120.12,1129.69,1095.07,1068.38,1066.05,1040.33,1082.98,1076.89,1036.65,1010.06,1019.83,1046.62,1021.86,1058.32,984.53,988.88,992.36,1024.37,1030.85,1022.44,1058.51,1058.51,1071.37,1056.87,1030.85,1026.02,1018.57,1018.47,1041.68,1031.24,981.53,990.04,982.69,970.41,929.5,930.37,941.78,928.05,948.45,993.81,994.39,998.74,967.89,1006.48,995.26,1037.14,1034.53,1054.26,1047.49,1052.13,1016.34,1029.59,1016.83,988.1,990.33,984.62,967.21,983.27,929.01,905.9,932.59,930.17,952.61,1044.87,1042.84,1085.59,1080.75,1097.2,1098.55,1097.58,1146.91,1129.5,1159.38,1141.2,1158.9,1166.54,1175.34,1152.42,1184.82,1184.82,1182.88,1186.17,1179.98,1197.78,1171.76,1173.98,1146.71,1144.87,1129.79,1241.49,1246.81,1299.9,1330.85,1336.46,1334.62,1345.74,1343.33,1355.42,1310.15,1353.09,1350.1,1350.1,1386.94,1412.67,1438.68,1425.63,1340.23,1308.7,1315.38,1340.23,1413.73,1443.52,1436.56,1431.53,1417.41,1417.41,1535.2,1549.03,1573.21,1685.01,1626.5,1628.82,1724.27,1744,1714.22,1719.83,1664.02,1621.76,1648.74,1718.18,1685.01,1623.6,1653.19,1637.81,1668.09,1662.57,1658.99,1728.24,1709.48,1681.53,1681.53,1602.42,1588.88,1758.8,1707.16,1702.22,1721.47,1707.35,1861.99,1959.77,1986.07,1983.85,2037.04,2044.29,2005.71,1918.67,1960.93,1883.85,1809.09,1847.78,1843.81,1754.55,1738.2,1728.05,1737.43,1727.56,1720.21,1736.85,1745.55,1745.55,1773.11,1728.24,1748.26,1603.77,1648.16,1643.13,1651.64,1616.44,1648.94,1579.11,1550.48,1580.85,1489.56,1499.81,1418.18,1437.52,1472.63,1467.5,1487.04,1522.24,1549.32,1531.72,1395.26,1413.54,1456.48,1506.58,1493.52,1485.69,1473.79,1469.25,1456.09,1481.24,1544.2,1572.73,1590.62,1608.61,1592.46,1600.77,1551.55,1608.9,1608.9,1659.67,1597.1,1612.67,1614.12,1581.72,1547.29,1607.06,1612.96,1623.5,1550.68,1537.33,1549.71,1546.42,1543.81,1531.91,1495.45,1495.45,1564.6,1559.28,1549.81,1549.81,1523.6,1542.26,1568.76,1525.05,1589.07,1585.11,1585.11,1662.48,1728.14,1712.77,1779.11,1759.57,1756.38,1739.17,1717.12,1541.88,1506.48,1465.96,1507.45,1489.36,1398.74,1337.72,1353.87,1351.55,1338.88,1397.29,1281.82,1281.43,1303.87,1258.99,1244.39,1318.38,1298.55,1322.73,1364.89,1361.22,1425.15,1436.75,1501.74,1512.57,1526.21,1467.12,1498.84,1450.58,1455.51,1415.47,1407.06,1436.75,1436.75,1324.37,1362.38,1348.55,1299.32,1336.07,1381.43,1449.32,1458.12,1473.02,1470.79,1458.61,1434.14,1515.86,1508.22,1515.96,1531.14,1566.92,1619.83,1589.46,1586.85,1544.97,1545.26,1574.95,1652.8,1653.48,1671.18,1653.97,1587.81,1623.69,1598.36,1514.89,1509.96,1511.12,1508.41,1527.08,1490.23,1478.82,1483.95,1510.93,1546.62,1607.83,1437.14,1393.33,1371.95,1360.83,1370.02,1403.29,1448.94,1430.85,1425.05,1389.07,1347.2,1342.75,1304.64,1343.62,1348.07,1330.75,1329.69,1338.01,1364.89,1331.91,1317.6,1317.6,1326.69,1373.89,1373.11,1392.55,1367.12,1340.33,1265.67,1235.4,1258.7,1263.06,1227.37,1225.24,1209.09,1174.18,1149.71,1152.9,1205.03,1221.37,1221.37,1209.48,1210.74,1184.14,1168.18,1166.63,1212.48,1252.9,1231.43,1178.34,1178.34,1122.24,1134.62,1122.73,1160.15,1145.45,1174.66,1174.66,1182.59,1196.81,1189.94,1188.01,1112.28,1104.16,1134.91,1149.52,1121.37,1105.13,1155.71,1083.27,1065.38,1040.23,1068.47,1074.47,1080.46,1081.33,1093.81,1093.81,1105.22,1109.19,1104.16,1071.95,1045.55,1005.42,1012.96,962.38,965.76,950,974.37,983.27,956,970.12,934.53,935.78,974.76,948.84,976.5,1011.51,1001.06,1027.37,1036.17,1029.4,1101.06,1110.35,1065.67,1031.43,998.26,993.62,994,995.74,907.16,829.4,808.9,756.38,936.56,857.83,903.29,913.93,921.57,853.87,846.23,846.23,827.47,834.24,874.18,913.64,934.72,932.21,929.01,941.49,934.72,955.51,972.82,953.77,970.6,983.56,994.58,1045.65,1087.62,1138.49,1112.09,1133.17,1109.67,1097.78,1083.75,1070.7,1066.83,1066.83,1107.93,1091.49,1093.13,1070.89,1108.61,1134.53,1146.81,1118.86,1123.69,1177.27,1191.88,1171.57,1146.03,1123.4,1222.34,1229.21,1226.21,1226.21,1240.23,1253.19,1338.78,1386.85,1389.56,1390.81,1372.34,1316.34,1339.65,1333.75,1333.75,1303.68,1332.88,1338.59,1394.2,1416.05,1414.31,1504.93,1548.16,1551.35,1518.28,1518.38,1496.32,1534.33,1567.89,1609.96,1679.5,1716.05,1736.07,1705.13,1660.54,1709.67,1685.78,1577.56,1667.31,1670.79,1666.15,1691.97,1783.56,1750,1716.73,1703.48,1610.74,1597.68,1583.27,1622.44,1579.88,1611.41,1616.34,1630.37,1572.82,1572.82,1569.83,1567.99,1564.7,1461.7,1464.31,1506.96,1542.94,1505.51,1533.56,1558.61,1551.84,1539.27,1527.27,1522.15,1545.36,1556.09,1555.9,1559.67,1542.17,1560.54,1564.7,1586.17,1641.49,1592.55,1970.12,2045.55,2278.14,2252.32,2078.34,2093.04,2109.19,2307.54,2268.47,2254.16,2326.5,2302.03,2226.6,2272.63,2446.03,2511.32,2495.26,2556.38,2464.6,2476.98,2511.12,2418.28,2479.01,2298.84,2258.61,2359.57,2297.1,2503.77,2398.07,2386.94,2326.11,2227.18,2161.99,1992.46,1970.79,2079.79,1993.52,2071.95,2071.95,2103.77,2125.34,2081.62,2104.45,2088.78,2108.03,2138.39,2143.33,2141.39,2141.49,2038.49,2007.54,2022.92,1915.96,1944.49,2064.12,2078.82,2078.34,2079.69,2079.69,2079.21,2085.2,2082.59,2071.18,2161.22,2138.1,2073.02,2031.14,1979.5,1964.89,2008.61,2137.04,2162.48,2204.26,2242.07,2242.07,2242.94,2415.86,2453.87,2511.41,2430.46,2437.43,2444.29,2438.88,2289.46,2381.72,2341.49,1936.07,1861.7,2015.86,2088.97,2065.47,2065.57,1991.68,2005.03,2005.03,1964.02,1935.4,1966.83,1935.69,1901.35,2068.09,2039.26,1969.83,1936.27,1920.89,1846.71,1954.26,1928.92,1861.03,1960.15,1965.47,1980.95,1912.38,1870.31,1901.16,1898.55,1929.01,1985.2,1947.1,1960.15,1986.17,2130.27,1970.7,1953.48,1895.94,1967.41,2032.98,2103.48,2103.48,2129.4,2142.46,2241.97,2288.59,2369.83,2387.14,2466.83,2496.32,2691.1,2692.36,2659.09,2751.35,2934.82,2952.9,3363.73,3236.27,3125.82,3260.25,3428.34,3486.85,3303.09,3435.78,4075.34,3950.29,4402.22,4437.04,4335.49,4308.51,4349.13,4101.55,4071.47,4004.35,4328.63,4348.07,4521.37,4521.37,4873.21,4792.46,5010.54,4991.3,4933.56,5043.91,5246.81,5059.96,4510.44,4742.07,4598.74,4375.24,4723.89,4947.49,5292.65,4906.09,4956.29,5197,5197,5334.91,5027.56,5026.5,5150.58,5044.29,5217.5,5618.08,5230.95,5007.93,5007.93,5338.97,4991.39,5003.96,5287.43,5395.45,5168.18,5301.06,5117.41,4844.68,4794.58,4870.12,5265.28,5341.68,5219.44,5047.87,4786.75,4396.71,4154.35,4694.29,4604.93,4687.04,5015.28,4661.99,4731.91,4674.66,4541.2,4587.23,4670.5,4671.28,4974.76,4893.62,4684.62,4510.83,4540.23,4576.89,4417.31,4634.24,4651.16,4609.96,4502.71,4552.42,4444.97,4420.31,4411.61,4618.67,4618.67,4891.1,5039.65,4870.41,4991.59,4771.86,4876.21,4956.48,5271.66,5414.12,5952.8,6032.59,5944,6085.69,6098.94,5878.82,5875.92,5916.44,5954.84,6130.66,6109.77,6280.66,6246.23,6002.71,5881.04,5747,5856.19,5520.5,5437.43,5113.64,5203.58,5171.57,5345.45,4912.28,4997.97,5138.1,5418.38,5594.2,5477.95,4882.01,4514.89,4679.88,4727.08,3911.03,4342.75,4918.57,4982.69,5347.2,5660.54,5164.99,4876.98,4868.57,5127.08,4731.04,4104.35,4385.49,3996.81,3926.79,3926.79,4105.8,4137.14,4484.53,4426.98,4743.04,4363.06,4145.94,4145.94],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.37,100.42,101.6,100.81,102.01,102.31,102.26,102.94,102.67,102.63,102.77,102.77,102.91,102.92,102.7,103.29,103.29,104.06,104.13,104.1,104.25,103.87,103.78,103.83,103.17,104.35,103.41,103.12,103.4,103.28,103.57,102.74,103.01,104.41,104.19,103.69,102.41,101.41,102.3,102.13,102.74,101.65,101.57,101.64,102.89,102.67,103.75,103.86,104.33,103.93,103.86,103.97,104.82,104.82,104.65,103.71,103.88,104.2,106.42,106.24,106.83,106.33,106.26,106.4,107.03,107.23,107.21,106.71,107.02,107.98,108.24,107.9,107.65,107.37,108.36,108.11,107.89,108.77,109.09,109.28,109.89,109.01,109.29,109,109.54,109.73,109.25,108.92,108.87,108.24,108.24,108.24,107.03,107.38,107.98,107.99,112.29,112.47,112.33,111.85,111.73,111.73,112.32,112.57,113.88,114.85,114.32,114.54,114.44,113.74,114.18,114.32,114.32,112.53,111.82,112.59,112.27,112.85,112.58,112.58,112.34,112.34,111.78,111.58,111.97,112.75,112.75,111.56,111.4,111.87,112.56,111.24,111.68,111.34,110.66,111.24,112.36,111.77,111.57,111.61,111.23,111.8,111.07,110.98,108.96,108.04,109.61,109.22,109.19,108.67,108.73,109.17,108.75,110.34,110.74,110.68,110.38,109.19,109.87,109.85,108.35,108.39,109.03,109.59,109.65,108.85,108.27,108.27,108.59,108.81,110.1,110.04,110.35,108.87,107.78,106.92,108.31,108.67,109.38,108.67,108.17,107.46,108.47,107.94,108.13,107.93,107.38,106.35,106.84,107.4,108.1,107.68,107.38,107.78,108.22,108.22,109.71,110.26,110.59,110.69,110.35,110.7,110.84,110.66,111.11,111.16,111.05,111,111.59,111.86,112.84,113.09,113.18,112.84,113.43,113.11,113.33,112.96,113.23,113.18,113.14,113.2,113.25,113.62,113.07,113.16,113.28,113.34,112.73,114.17,114.64,114.95,115.32,116.06,115.79,115.83,115.59,114.85,114.73,113.39,112.81,112.2,111.63,111.3,111.9,111.35,111.79,112.35,111.83,112.13,112.41,111.87,112.48,112.69,112.06,110.73,112.26,112.08,111.8,112.16,112.73,112.44,113.01,112.43,111.63,111.76,113.3,112.44,111.52,112.08,111.54,111.54,111.54,111.44,110.63,109.99,109.99,110.17,112.02,113.24,113.52,113.72,113.31,112.85,113.4,113.37,113.69,113.4,113.66,114.54,115.05,115.27,114.36,113.95,114.49,114.35,113.21,113.29,112.29,110.59,109.2,106.56,108.44,106.01,104.4,105.73,104.87,105.78,106.4,107.57,106.97,107.83,107.67,107.73,108.03,108.71,108.55,107.95,106.7,104.36,105.32,105.4,106.01,107.14,107.37,107.65,106.64,106.44,107.17,107.9,106.56,107.1,106.76,105.1,103.52,102.92,104.12,104.57,105.52,105.52,105.52,105.06,104.85,107.66,106.98,107.19,107.94,107.34,108.1,108.23,108.01,109.17,109.58,109.44,109.68,110.27,110.2,109.42,110.05,110.45,111.01,111.01,111.55,110.78,111.45,111.88,111.68,112.05,112.05,111.92,111.93,111.88,111.84,112.76,112.18,112.18,112.6,111.18,110.55,110.35,109.32,107.61,108.02,106.93,108.4,108.91,108.51,108.63,108.6,108.21,109.24,109.1,109.22,110.71,110.02,108.82,107.83,107.97,106.83,108.03,105.76,105.74,106.63,105.64,106.59,105.85,106.92,107.1,108.01,108.25,108.62,109.03,107.43,108.15,108.44,108.26,108.53,109.39,108.97,108.61,108.42,109.34,108.87,110.15,110.72,110.25,110.66,110.66,108.9,109.31,109.34,110,109.66,109.68,107.55,107.03,107.02,105.44,106.02,105.87,106.53,107.09,107.36,107.33,107.59,108.48,108.22,108.49,107.7,106.5,106.57,105.45,104.08,103.46,103.38,103.88,103.95,104.42,104.64,104.99,105.03,105.42,105.74,106.82,107.69,107.05,107.34,107.76,108.29,106.7,107.17,106.38,106.9,105.94,105.01,103.89,104.27,102.55,100.73,100.27,100.77,102.25,101.8,100.81,100.79,100.13,98.59,98.26,99.33,98.4,99.03,98.79,100.37,100.58,100.9,100.99,100.68,101.89,101.63,101.37,100.26,101.23,100.61,100.14,99.84,99.2,97.81,99,98.14,98.48,99.59,99.39,99.45,99.63,99.6,100.92,100.11,98.89,95.61,96.01,94.7,95.9,97.56,97.69,97.07,96.17,95.43,95.78,94.17,94.19,94.19,94.19,94.19,92.2,93.75,93.75,93.75,92.74,95.48,95.22,95.89,96.37,96.55,96.37,95.9,96.3,96.59,96.35,98.4,98.09,97.71,97.69,98.13,99.29,98.48,98.98,99.25,99.17,99.54,99.35,100.92,100.85,98.9,98.43,99.37,100.16,100.52,99.9,101.74,101.85,101.68,102.31,102.45,102.66,102.96,103.25,103.04,103.53,103.96,104.12,104.44,104.36,103.86,103.07,103.72,103.71,104.32,104.9,106.29,106.35,107.01,105.86,105.7,103.76,103.6,104.2,104.28,104.22,105.21,106.27,106.59,107.84,108.04,108.21,107.92,107.26,107.5,107.83,108.23,108.31,108.71,109.16,109.84,109.84,109.84,109.98,109.95,109.61,109.88,109.92,110.32,110.32,109.52,109.94,108.7,106.76,107.27,105.18,105.5,104.24,105.61,106.28,107.93,107.53,105.78,106.3,106.31,104.44,105.18,105.6,105.12,103.52,103.52,102.97,103.59,104.64,104.84,104.79,106.05,106.05,106.76,106.3,106.43,106.07,106.2,108.38,108.44,108.86,108.82,108.47,108.12,108.07,108.05,109.04,109.79,110.11,111.14,111.25,110.74,110.61,110.17,109.91,109.76,109.79,109.93,110.53,109.91,109.32,109.24,109.55,110.89,110.9,110.18,110.63,110.6,108.7,108.82,108.82,105.97,103.93,103.32,103.9,105.95,104.64,104.42,105.38,103.23,103.04,104.5,105.76,105.16,106.56,105.9,104.66,105.12,105.8,105.64,107.08,107.56,107.75,107.37,108.32,109.38,109.71,109.71,109.83,110.39,111.08,111.44,110.44,110.53,110.74,111.52,112.1,111.02,110.87,110.27,110.87,111.3,112.04,110.44,107.14,107.27,108.19,108.96,107.75,108.67,109.67,112.06,111.63,112.96,112.98,112.64,112.36,113,113.15,113.22,113.67,113.78,113.81,113.7,113.64,113.14,113.75,115.05,115.4,115.79,116.35,116.13,116.04,116.52,116.13,115.79,116.51,116.3,116.03,115.63,115.5,115.74,116.38,116.31,116.54,116.28,116.25,113.84,113.35,114.89,114.51,115.9,115.27,115.25,115.75,116.34,117.12,118.42,117.56,117.36,117.37,118.54,118.55,118.55,118.55,118.55,118.72,117.66,117.66,117.66,118.44,117.79,118,118.42,119.15,118.95,118.64,118.49,118.31,118.47,119.54,119.25,118.94,118.33,117.3,118.63,115.45,116.74,117.28,115.85,114.29,114.93,117.15,118.58,119.45,119.23,119.07,120.09,120.99,120.75,120.57,120.95,120.43,121.33,120,119.29,114.51,112.14,112.3,108.48,104.51,104.8,105.84,107.37,105.58,101.45,92.88,91.34,91.2,79.89,81.17,76.92,79.43,74.89,77.03,80,78.02,85.23,87.89,89.39,85.65,86.81,87.48,84.13,84.39,83.59,87.76,89.7,89.5,90.8,90.8,90.8,91.59,88.15,88.28,90.66,91.33,87.62,88.99,89.54,88.17,90.47,92.04,94.05,91.91,91.91,88.41,90.27,89.26,90.42,91.28,90.52,90.53,88.22,86.64,86.97,91.4,91.11,92.36,92.36,91.2,93.27,94.14,95.77,97.13,95.74,95.74,99.16,102.63,102.38,106.23,105.67,104.24,103.39,98.71,98.99,98.45,101.78,102.56,102.01,102.62,101.75,103.55,100.32,101.04,100.58,101.45,101.52,101.34,104.22,103.41,105.16,104.26,103.15,102.37,103.47,105.15,104.26,106.04,105.64,105.64,106.36,106.89,105.81,105.84,103.93,103.67,103.7,103.59,100.7,99.64,101.96,102.15,102.59,101.71,102.1,102.32,104.59,105.57,104.93,103.74,103.77,103.26,104.14,102.77,102.32,104.58,104.52,105.37,104.56,104.07,102.72,102.88,104.77,103.72,102.35,104.03,102.56,104.36,103.99,104.08,104.11,104.6,104.8,104.11,103.07,99.22,99.32,99.82,99.18,98.47,101.17,100.89,100.25,100.26,100.16,101.08,101.49,101.5,102.2,102.74,103.53,102.93,102.75,100.22,101.87,101.78,101.32,99.84,99.55,100.41,97.47,96.38,93.02,92.91,92.86,94.78,97.27,99.22,100.93,100.57,106.97,108.06,108.84,107.61,107.73,108.8,108.87,109.3,108.36,108.85,108.7,110.11,110.24,110.21,110.74,109.63,110.66,110.53,110.4,111.1,110.81,110.67,110.77,110.56,109.42,109.99,110.54,111.21,111.77,111.3,108.25,109.78,111.1,111.1,111.1,112.23,112.42,112.11,112.11,111.88,111.36,113.35,113.71,114.42,113.65,113.38,113.52,114.3,112.99,113.09,112.86,113.76,113.58,113.08,111.53,112.78,111,111.65,109.28,110.83,112.7,113.31,114.32,114.75,115.06,114.92,114.52,115.25,116,117.21,116.97,116.14,115.55,116.56,116.14,115.8,116.33,115.68,114.15,116.35,116.38,116.54,116.29,115.18,118.13,118.84,119.9,120.71,120.33,120.22,120.88,120.84,121.4,120.44,120.34,120.13,120.3,120.3,121.37,121.88,123.24,123.02,123.86,123.86,123.86,124.63,124.2,124.86,124.89,124.36,124.52,124.81,125.35,126.59,126.18,123.69,124.82,126.02,125.98,126.21,125.93,126.03,125.46,124.76,125.57,123.2,125.65,125.54,126.63,126.29,123.86,123.91,123.91,126.1,125.77,125.73,123.57,125.55,126.37,126.37,126.69,126.55,126.79,127.77,126.8,127.81,128.34,128.04,128.36,128.62,128.57,128.6,128.57,129.53,129.72,130.06,130.32,130.52,128.17,129.08,129.42,127.94,129.4,129.35,128.38,128.93,127.58,128.03,128.2,128.3,127.21,128.02,125.3,127.69,128.49,128.53,128.68,127.33,126.68,123.31,124.19,126.4,127.41,128.98,128.78,127.59,128.79,129.22,128.36,129.22,129.26,130.11,130.61,131.04,131.12,131.45,132.03,132.66,132.77,131.91,131.72,131.5,129.47,130.19,131.1,131.15,131.24,130.89,131.55,131.8,131.72,132.69,132.84,131.9,133.28,132.62,131.12,131.12,130.9,131.51,131.57,130.14,130.89,129.66,126.93,128.62,130.27,131.68,130.53,130.75,127.4,128.08,127.07,126.67,125.44,127.61,125.95,128.64,127.86,127.83,127.29,128.17,130.24,131.3,130.31,130.79,130.96,130.45,131.48,131.47,132.59,132.49,132.9,133.42,134.36,134.86,135.28,136.02,136.95,136.62,136.38,136.51,136.79,137.18,137.68,138.16,138.14,137.6,136.75,136.19,134.47,134.23,134.76,128.37,128.99,127.54,131.18,128.95,128.07,129.86,134.23,132.87,132.1,131.81,131.3,130.09,130.57,131.89,130.62,128.92,131.05,132.37,133.9,133.9,134.6,135.35,134.5,135.16,135.16,135.97,137.1,137.87,135.75,135.16,133.08,134.39,135.49,135.47,134.1,135.04,133.65,133.98,134.96,132.76,127.26,128.01,130.72,131.36,129.86,131.04,132.6,132.53,129.98,128.28,129.34,129.61,131.96,131.74,130.43,127.58,130.07,129.86,129.11,127.89,125.11,125.1,124.72,120.2,124.64,123.18,118.21,119.93,117.45,111.62,110.25,110.03,118.21,114.61,115.73,117.43,117.34,122.09,121.96,122.5,121.85,123.24,121.45,121.27,121.41,122.01,125.63,124.27,122.5,123,124.02,122.98,120.05,119.34,121.11,120.52,120.27,120.16,120.81,120.81,120.81,120.25,122.32,123.3,120.54,117.95,116.81,117.23,118.56,119.37,117.16,118.06,116.93,116.03,113.92,110.71,111.58,114.5,113.42,116.25,115.68,117.44,115.85,114.05,114.79,116.4,114.49,115.42,115.42,119.56,120.59,118.94,118.01,119.13,118.77,118.77,119.49,118.93,116.91,112.98,109.94,109.08,110.88,107.6,107.93,108.92,109.67,108.75,107.86,110.9,111.08,111.41,110.31,108.45,108.24,108.37,105.46,107.41,109.5,110.07,108.97,109.46,108.42,106.62,109.15,110.24,112.61,112.54,112.89,112.89,113.13,112.23,113.25,114.64,116.39,116.39,115.66,117.16,117.85,116.94,117.94,116.62,117.69,117.93,118.55,118.95,119.44,117.9,118.57,117.09,114.83,114.65,115.12,115.34,113.12,112.08,111.81,110.4,108.5,111.26,109.55,109.87,109.93,110.25,112.06,114.46,112.57,111.98,111.17,109.88,109.85,108.83,109.61,107.58,105.11,104.92,104.48,104.69,102.93,104.16,104.91,109.38,108.22,107.77,105.95,105.37,104.85,104.57,105.54,106.15,108.03,108.73,108.96,109.64,109.13,110.74,112.55,113.17,113.14,113.41,113.55,114.6,113.69,112.79,115.77,116.42,117.37,117.02,120.74,121.43,122.03,122.89,121.88,121.74,123.2,122.71,123.36,123.88,124.36,124.38,123.53,123.5,124.45,125.07,124.86,124.19,123.65,123.07,123.09,123.76,123.1,125.14,124.78,120.4,119.41,119.63,119.36,121.54,120.01,119.81,119.81,120.31,119.56,120.85,119.08,119.08,121.86,124.74,124.29,126.12,127.71,127.36,128.69,129.53,130.29,130.49,131.03,131.03,128.52,129.32,130.29,130.36,130.21,131.02,131.15,130.54,130.69,130.94,133.13,133.66,132.01,132.13,132.12,133.41,131.77,133.13,133.05,134.35,134.89,134.19,134.07,133.42,133.18,133.66,131.17,133.34,133.04,132.33,133.11,134.81,135.41,134.31,134.61,134.54,132.76,128.59,131.19,126.65,129.23,127.6,129.31,131.26,131.7,132.06,129.66,130.72,130.84,132.82,134.52,135.45,135.32,135.46,134.92,135.27,135.27,135.27,136.02,136.04,136.96,137.82,137.1,137.92,137.91,137.64,138.38,138.17,137.42,136.47,136.8,136.84,136.84,134.81,135.29,134.57,136.24,136.5,135.7,135.19,135.28,135.54,135.49,135.46,135.7,135.7,137.97,137.66,136.3,133.84,134.02,136.15,136.15,134.71,132.4,133.64,135.71,134.76,134.82,134.72,134.9,134.65,135.49,136.47,137.36,137.02,137.95,136.93,136.33,135.69,135.11,134.08,134.36,135.14,136.38,136.69,138.08,138.06,137.83,136.57,132.56,132.98,133.61,134.55,136.87,137.85,138.12,136.76,137.16,136.93,137.29,137.84,137.58,137.84,136.42,139.6,140.2,140.35,140.35,136.12,135.12,136.01,136.15,134.62,135.52,137.61,135.64,135.92,134.62,134.48,132.71,132.24,132.62,133.73,133.93,132.85,132.97,134.78,135.81,135.45,134.88,134.43,134.34,134.01,133.04,132.5,133,133.54,133.16,132.57,134.34,134.82,133.28,133.18,134.22,132.23,132.06,130.81,129.61,129.69,130.63,131.04,129.88,128.56,128.69,128.69,130.09,129.09,132,131.86,131.78,129.83,130.26,130.34,128.88,128.39,126.33,126.87,127.61,127.86,127.11,126.01,126.45,127.48,128.44,130.88,131.04,130.54,130.37,131.16,132.75,131.75,132.85,134.71,135.46,135.05,136.25,136.31,135.98,136.61,136.9,137.24,136.68,136.48,137.19,137.56,138.69,138.58,139.77,140.73,140.43,141.98,142.51,142.4,142.2,142.48,142.8,141.92,142.36,142.31,142.03,141.93,141.93,141.93,142.14,141.7,141.93,141.93,139.62,140.44,140.11,140.8,140.22,140.28,139.44,140.63,139.83,139.57,138.21,139.78,139.65,140.63,140.18,143.26,143.83,145.5,145.63,146.36,145.91,145.6,146.1,146.13,147.24,146.87,147.87,148.03,148.99,147.19,147.82,148.89,149.59,149.51,149.42,149.89,152.41,152.95,152.69,153.36,153.3,153.11,153.65,154.21,153.59,154.29,156.14,155.73,154.76,156.42,156.96,156.73,156.51,156.41,157.2,156.96,158.59,157.92,158.33,158.96,159.51,159.57,159.57,159.57,158.27,159.12,159.17,157.41,158.39,156.66,156.97,155.9,155.53,156.46,154.34,154.25,154.96,154.38,154.96,157.2,156.63,155.03,157.16,156.35,154.47,154.47,153.51,154.48,155.6,157.45,158.15,158.15,159.62,159.43,159.47,160.11,159.22,158.96,158.96,158.42,157.74,158.13,158.06,158.81,157.9,155.79,156.39,156.43,157.06,155.48,158.07,159.12,158.56,157.46,155.85,158.03,154.92,151.9,153.19,154.29,153.35,155.31,154.04,155.41,154.94,154.31,153.89,153.62,154.75,154.01,155.87,156.55,156.3,156,153.92,155.66,156.2,158.3,156.42,155.31,153.54,152.87,151.52,153.73,154.34,152.61,151.02,152.63,151.15,151.96,152.96,152.96,145.61,143.5,143.61,146.53,146.55,146.75,146.65,147.37,148.4,150.91,151.94,152.91,152.48,153.35,153.34,154.1,153.7,153.77,154.22,155.89,155.63,156.1,154.2,152.18,151.14,148.72,150,149.01,149.53,151.11,152.05,151.54,152.58,151.78,155.17,152.91,153.36,155.09,154.34,157.97,159.06,156.96,155.51,155.79,154.48,155.53,156,155.35,156.4,156.02,157.07,158.23,155.27,154.08,155.29,156.52,155.1,155.04,154.52,154.92,155.16,156,155.38,153.36,151.54,153.11,152.3,152.88,150.69,152.3,150.76,152.37,148.93,148.8,151.72,150.51,150.37,149.14,148.46,149.28,150.33,150.66,149.48,148.57,149.37,150.81,152.14,153.13,154.41,155.43,156.25,156.49,155.43,155.67,155.86,155.94,155.28,155.14,155.61,153.15,152.62,152.33,152.33,152.33,152.33,153.77,152.84,152.84,152.84,152.91,156.53,157.32,156.83,157.51,156.23,155.51,156.33,157.96,160.3,161.6,162.11,162.16,163.41,163.77,163.83,162.86,163.09,164.19,165.81,165.95,163.79,165.25,165.46,168.14,167.16,168.19,169.22,169.68,172.66,172.43,173.26,173.7,171.42,171.42,171.85,171.19,171.01,173.52,171.78,171.5,173.92,169.1,172.3,173.28,171.65,169.09,166.67,168.23,167.25,169.63,170.93,172.17,172.87,171.1,170.25,170,171.86,169.87,168.91,167.35,164.74,167,166.49,160.5,153.13,146.16,149.84,145.09,151.26,150.27,154.17,156.02,155.9,154.92,154.92,154.92,155.74,160.05,160.56,161.78,162.3,162.03,161.98,161.98,165.9,165.83,165.21,164.17,166.02,166.67,169.26,170.01,169.61,169.88,170.37,170.36,171.22,171.21,170.27,167.19,169.36,169.99,168.82,168.82,168.45,168.11,168.74,169.66,169.83,170.45,170.45,169.99,169.29,168.27,166.06,167.61,166.01,165.33,163.13,164.28,163.91,166.27,164.86,164.61,167.17,166.47,165.81,166.95,167.72,166.01,167.67,168.62,170.94,170.7,168.98,168.59,168.06,166.3,168.79,168.22,167.71,166.06,167.75,168.1,168,167.54,168.85,169.29,166.99,166.99,164.55,164.78,165.21,167.37,167.86,167.36,167.49,169.13,170.59,171.03,170.59,172.12,171.77,171.45,172.27,170.88,168.99,169.29,169.4,167.99,168.47,166.08,167.15,167.83,166.93,168.34,168.52,168.29,169.09,169.21,170.77,168.63,168.55,171.28,171.34,170.82,171.77,171.53,170.91,172.63,172.86,173.58,175.19,177.22,177.4,176.68,176.21,177.34,176.58,173.62,174.78,174.28,175.94,177.41,176.01,178.32,178.51,177.01,177.93,178.12,179.27,179.06,179.1,178.89,177.73,178.27,177.67,177.95,176.13,174.73,177.8,179.73,181.66,180.26,178.72,177.07,173.73,173.96,174.84,173.12,173.54,174.96,177.53,177.45,177.92,177.9,178.49,178.75,179.49,179.67,179.72,179.49,179.17,180.61,179.57,180.57,179.48,178.34,180.23,180.81,180.29,180.47,180.47,180.47,180.47,180.54,181.94,181.94,181.94,185.94,186.2,185.94,185.33,188.26,188.85,189.27,188.49,189.63,189.26,186.01,184.95,184.66,186.96,186.71,187.01,188.17,186.24,184.94,186.7,188.57,188.19,187.41,186,188.29,190.19,189.81,189.46,188.69,187.87,187.67,189.02,191.58,190.21,192.46,191.91,192,193.78,193.41,192.68,187.93,181.17,184.28,181.52,179.54,178.45,183.23,181.89,180.45,179.44,180.14,181.09,180.08,176.21,172.68,174.97,175.19,177.33,174.71,172.82,173.95,174.83,179.95,178.7,178.7,178.7,176.82,185.62,185.08,186.02,185.35,187.85,186.46,186.24,190.15,187.79,186.15,185.39,185.03,184.68,183.95,183.19,182.58,184.62,184.62,180.92,184.24,189.19,187.48,185.56,185.05,182.32,183.98,183.98,182.93,183.6,183.66,187.59,187.09,188.95,188.95,190.35,190.55,190.07,189.92,189.43,191.72,190.02,191.58,190.28,190.29,189.9,188.65,190.12,194.23,195.54,196.42,197.76,198.48,197.54,198.11,195.57,195.08,196.73,195.29,195.61,198.63,197.2,199.65,201.29,200.83,198.38,194.77,197.26,196.81,196.84,197.13,196.67,197.24,195.58,195.47,197.3,198.29,194.93,197.15,197.19,197.42,196.15,199.15,199.57,201.72,203.61,203.31,204.11,204.78,205.15,205.64,205.1,205.46,205.27,204.99,203.03,202.29,201.58,202.85,202.4,202.64,203.11,201.67,203.58,201.52,199.92,199.7,200.35,200.67,201.02,201.31,198.12,196.78,198.54,196.51,195.76,196.7,198.47,195.75,198.32,198.53,197.75,196.89,197.84,197.79,198.39,196.78,193.84,195.82,195.94,196.88,194,192.31,193.78,194.65,193.58,194.31,193.62,194.75,192.88,192.16,194.85,191.07,190.48,191.98,193.51,193.6,194.84,192.46,193.86,192.87,196.68,195.6,193.69,197.45,198.63,200.68,200.86,200.48,199.27,194.99,193.18,191.91,186.51,190.67,188.45,185.02,188.8,191.14,191.23,192.65,194.95,195.27,194.66,194.25,195.15],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.71,98,98.21,98.07,95.78,95.69,94.75,93.8,94.29,92.96,92.77,92.77,92.77,93.98,94.1,94.93,94.93,95.58,95.39,96.99,97.11,97.02,97.65,98.35,98.24,98.89,97.67,98.03,99.05,98.94,98.17,98.28,98.61,98.44,99.57,99.06,99.06,99.06,98.58,97.97,97.84,99.43,99.49,100.59,101.8,102.31,103.65,103.61,105.45,105.64,104.68,105.54,105.17,106.47,106.31,105.27,104.39,104.05,103.95,103.54,102.5,102.77,103.36,103.87,102.01,101.74,103.66,104.23,103.8,106.36,106.23,106.94,107.55,105.66,105.97,105.87,104.7,105.35,105.46,104.64,103.81,104.22,104.22,104.73,103.84,103.81,103.61,102.72,103.15,103.11,103.11,103.11,101.48,100.88,101.61,101.55,102.13,103.79,104.25,103.68,103.26,103.26,102.8,102.8,101.93,100.3,100.86,102.35,103.34,103.65,103.9,105.59,105.42,104.91,103.78,103.74,104.82,105.04,104.99,106.82,106.9,107.3,107.3,107.14,107.31,107.78,107.08,107.17,107.22,107.61,107.03,105.95,106.35,106.25,104.54,104.93,106.3,105.78,105.02,105.11,105.39,106.4,106.08,105.17,105.41,104.73,105.21,104.13,104.89,104.54,103.59,103.21,105.25,106.27,107.89,108.4,108.96,108.67,109.74,109.6,109,109.34,108.95,109.44,109.71,108.68,109.41,111.39,111.71,111.17,111.18,111.7,111.95,110.77,108.95,106.83,108.19,108.5,109.31,109.14,108.05,108.64,110.69,110.69,111.66,114.06,114.6,114.14,114.93,114.13,114.03,112.99,113.08,112.45,112.14,112.66,113.38,113.59,113.04,112.17,111.83,113.13,112.42,112.9,113.15,112.25,110.26,110.83,111.51,109.88,110.24,110.24,114.23,115.16,115.16,115.79,115.04,115.38,115.3,116.2,116.4,117.24,116.89,117.43,114.76,116.79,116.11,115.24,116.13,115.66,117.65,116.84,116.28,117.58,117.19,117.23,116.45,117.67,116.97,118.67,118.68,118.06,117.23,115.32,116.54,117.3,116.59,119.98,120.83,118.59,120.32,118.95,118.28,117.69,115.95,115.69,116.38,116.04,112.79,112.67,114.07,115.51,114.31,116.4,116.52,114.84,115.34,116.62,116.26,117.18,117.75,117.75,117.75,117.39,118.06,118.31,121.95,122.15,123.31,123.39,123.63,123.83,124.17,124.24,125.99,126,129.21,130.03,132.31,133.17,133.42,136.31,137.63,135.28,138.67,138.02,135.29,137.03,135.74,136.8,136.2,128.19,125.63,125.09,120.26,120.24,121.3,123.89,126.66,126.66,126.66,125.26,128.19,126.59,128.68,129.68,127.78,125.11,125.58,123.31,121.17,124.4,123.07,124.63,125.61,128.3,128.8,128.17,128.52,128.05,127.92,127.29,126.52,125.57,122.55,123.25,124.3,121.26,121.23,121.23,121.23,122.63,119.81,119.81,120.92,121.99,124.53,124.53,124.17,123.89,121.33,120.25,121.11,123.67,121.8,121.25,123.73,122.2,120.74,121.92,124.6,124.6,123.21,121.44,120.15,120.91,122.71,123.12,123.62,124.74,126.75,125.7,125.7,124.06,124.84,124.78,124.78,122.17,122.79,121.73,122.41,120.84,118.92,121.03,121.45,123.77,123.87,124.12,125.37,122.93,122.99,123.34,121.61,120.75,119.94,119.94,116.13,116.26,114.83,114.58,113.26,112.35,109.93,109.82,111.88,111.88,109.86,108.24,107.19,107.33,108.81,109.38,107.69,108.65,108.58,108.16,107.02,106.89,106.33,107.94,108.43,110.88,111.9,111.36,111.63,111.61,111.4,110.87,108.45,108.05,108.14,109.79,110.15,111.35,110.57,108.79,108.56,106.45,105.89,106.23,107.43,108.5,109.63,109.27,108.92,111.64,112.13,111.99,110.82,109.89,109.26,110.04,107.57,106.89,106.7,105.42,104.41,103.46,106.13,106.85,105.71,106.67,108.54,109.05,111.42,109.4,109.4,111,110.53,111.33,111.33,108.67,108.99,106.58,106.4,105.02,105.29,105.52,101.98,104.06,102.5,103.05,103.05,102.42,103.29,106,103.42,103.33,102.83,101.63,101.17,101.03,102.44,103.86,107.99,106.55,107.43,107.52,108.15,105.4,105.49,105.88,105.14,106.66,106.94,107.43,105.75,105.95,105.55,104.97,106.31,106.25,107.46,106.95,107.32,109.96,110.21,108.69,105.9,104.78,103.8,103.52,105.26,106.67,104.67,104.6,103.37,103.02,101.96,102.06,101.68,101.68,101.68,100.95,100.96,102.3,99.36,99.38,101.34,102.29,102.39,104.66,105.03,105.64,104,106.12,106.66,106.22,107.48,108.25,107.24,107.42,108.02,109.87,109.96,109.81,110.11,111.51,111.79,111.51,111.51,111.51,111.51,110.71,111.32,111.6,113.16,112.87,110.51,112.65,112.33,113.47,114.24,115.46,117.52,116.64,115.77,114.86,116.27,116.96,117.03,117.13,115.8,112.73,113.94,115.86,115.25,115.67,116.28,117.97,118.08,117.46,116.64,116.38,113.49,113.49,114.23,114.13,114.98,116.78,116.67,118.27,118.14,118.14,119.17,119.38,118.87,117.39,117.81,117.53,119.44,119.73,118.91,118.91,118.91,118.53,117.85,116.22,116.31,117.6,116.63,116.63,116.77,116.96,113.51,113.78,112.13,109.58,110.45,110.45,108.76,109.17,109.24,108,107.44,107.45,107.15,105.1,105.54,105.11,105.25,104.99,105.59,104.95,105.39,104.49,104.53,104.42,104.42,106.37,107.31,106.04,105.82,105.29,105.37,106.17,108.77,110.36,110.35,110.67,108.54,108.78,110.11,109.95,109.95,110.96,110.36,110.27,110.09,108.37,107.62,108.13,108.96,109.01,109.52,109.79,109.61,108.97,110.23,108.83,109.23,109.72,110.44,109.66,108.93,109.31,107.87,107.32,104.57,101.87,101.17,100.98,101.46,100.98,101.02,99.49,99.69,100.07,100.68,102.15,102.38,102.83,102.28,103.01,101.18,101,100.85,100.97,101.88,102.09,101.4,103.95,104.92,105.39,105.26,105.12,106.75,107.03,107.99,107.39,106.12,105.88,104.94,104.84,103.95,103.78,102.75,103.19,102.55,103.07,103.07,102.89,103.28,102.53,102.53,103.08,102.75,103.25,105.62,106.17,106.1,106.42,106.99,106.5,106.53,106.37,105.61,106.43,105.75,106.8,106.57,105.88,106.43,107.33,109.26,109.91,109.74,110.5,109.96,107.24,108.03,106.29,105.36,105.33,106.67,108.08,107.3,105.59,106.16,107.4,107.28,107.31,106.72,104.09,104.72,104.64,103.61,104.29,105.16,105.17,105.04,106.12,107.25,109.51,108.91,110.79,111.4,111,111.45,111.68,111.51,111.51,111.51,113.11,113.42,112.84,114.39,113.71,112.82,113.16,111.95,113.99,113.85,115.16,114.74,114.13,114.46,115.39,114.5,110.84,112.91,110.66,110.91,110.91,110.91,107.29,104.33,103.47,103.75,105.44,106.03,108.77,108.17,107.66,109.21,109.98,109.48,109.77,110.72,109.18,110.22,110.28,109.03,106.79,106.9,106.11,107.04,104.1,105.94,105.94,106.31,108.4,105.66,100.89,102.59,101.75,98.27,97.51,93.24,93.12,88.92,86.49,92.14,88.43,92.8,96.29,95.46,96.04,95,96.95,95.03,96.26,95.9,97.53,99.5,97.83,99.13,99.13,99.13,99.5,98.26,97.73,99.18,99.27,97.15,97.71,98.05,97.57,99.79,100.88,101.46,101.46,101.46,96.99,97.99,99.1,98.66,99.71,100.95,99.35,99.38,97.88,97.75,98.28,99.86,100.01,99.53,95.25,95.65,96.95,96.67,96.51,96.61,99.36,99.79,100.71,100.72,101.71,101.13,102.27,102.49,100.48,99.35,97.56,99.71,100.13,100.2,100.79,99.82,100.98,100.4,100.4,99.56,98.59,98.6,98.6,101.62,103.5,108.39,107.11,108.6,108.94,106.51,106.86,105.14,104.99,102.4,103.1,104.03,105.54,103.5,104.33,101.86,101.8,102.58,102.91,102.02,101.45,101.38,103.1,103.64,103.09,101.68,100.95,102.59,103.22,103.51,103.73,104.94,105.34,104.21,102.62,103.19,104.45,103.99,104.08,103.08,102.89,100.96,101.18,101.05,100.44,99.87,98.67,99.33,98.3,97.85,98.54,99.09,99.32,99.48,98.34,99.05,97.41,96.77,96.58,94.69,94,94.81,93.78,94.95,94.95,94.95,95.46,96.36,97.3,97.25,97.18,99.82,99.82,100.24,98.64,100.18,100.82,100.92,101.83,101.9,102.31,102.31,101.07,100.67,100.59,98.62,100.4,101.76,102.04,105.88,106.07,107.44,106.97,106.51,106.9,106.55,106.89,106.6,107.51,106.65,106.63,107.78,107.23,106.68,108.13,109.03,106.56,107.71,106.84,106.97,107.35,105.83,105.18,105.98,105.24,105.61,105.52,105.08,105.71,106.56,105.93,105.1,104.92,105.92,105.39,105.39,104.19,105.58,107.74,108.5,108.35,108.86,110.13,109.09,110.7,111.75,113.35,113.02,114.17,114.39,115.82,118.57,120.74,120.13,117.99,120.85,118.17,117.73,114.52,113.26,115.74,117.3,117.73,116.84,116.82,116.81,117.24,119.33,120.04,120.04,120.04,121.62,123.56,121.67,122.33,120.18,120.34,116.3,118.4,113.64,115.73,114.8,117.88,114.44,114.1,111.3,110.88,111.75,114.59,112.89,112.6,114.48,114.77,115.9,114.02,114.25,112.27,109.61,108.56,110.8,110.57,111.36,110.86,113.34,113.34,113.34,113.34,111.86,112.25,110.92,109.88,109.64,111.14,110.2,111.42,112.09,112.01,110.02,110.53,111.83,110.96,110.98,111.3,111.65,109.38,108.25,108.78,108.34,108.69,108.11,107.62,105.4,106.67,104.48,105.13,106.13,107.65,107.65,107.54,108.14,107.52,109.05,109.69,109.61,109.06,110.03,111.05,110.66,109.4,109.18,108.6,108.41,108.16,108.28,108.63,108.63,107.8,106.73,107,107.57,106.58,105.79,107.85,107.89,109.92,109.77,108.69,107.75,107.75,105.24,103.81,103.77,102.56,99.25,99.88,100.49,102.19,101.7,102.8,102.59,100.62,99.67,99.34,101.11,99.42,94.53,89.72,91.66,95.14,93.29,94.34,94.18,95.17,93.93,93.7,94.11,95.98,96.48,95.64,94.76,93.62,91.52,92.46,90.09,88.34,89.07,91.94,91.71,90.3,90.51,90.9,92.8,93.68,94.39,93.89,94.69,95.67,95.48,92.79,94.85,93.35,91.76,90.3,88.98,90.34,87.29,87.3,87.3,88.25,86.95,86.73,88.11,88.52,88.17,88.17,86.1,86.04,85,88.04,88.67,90.93,89.41,89.41,89.41,90.6,90.65,92.31,93.73,93.7,94.54,94.19,93.56,91.89,91.47,90.55,89.92,89.56,89.49,90.46,89.13,88.85,88.98,90.04,91.43,92.09,91.8,93.22,92.89,91.3,90.64,90.23,89.2,88.87,89.02,86.65,85.87,84.56,85.14,85.95,85.44,83.61,86.16,86.12,87.48,86.68,86.4,85.06,84.3,84.37,83.04,81.27,82.26,82.81,82.9,82.87,82.87,82.8,81.83,81.81,83.22,82.74,82.65,80.99,81.53,83.17,84.53,84.56,87.03,86.92,86.44,85.52,85.37,85.3,88.53,88.79,87.48,85.92,86.01,83.78,82.96,84.37,84.37,84.37,84.37,86.74,86.79,86.02,88.14,88.82,88.76,87.08,86.17,87.69,88.02,86.27,85.44,83.57,84.04,81.15,80.75,81.08,81.37,79.91,79.82,77.67,74.9,73.13,72.65,73.31,71.34,66.24,61.88,69.61,74.85,74.43,73.2,76.17,77.15,76.07,73.6,74.73,75.91,76.89,76.04,76.16,78.52,78.52,76.88,75.74,75.68,72.84,73.4,73.91,74.63,74.63,74.63,72.42,71.72,70.35,70.45,67.54,68.18,68.57,69.91,73.75,73.75,73.43,72.12,71.92,68.81,68.81,67.28,68.4,66.64,68.78,68.97,71.51,71.63,69.71,71.95,70.96,69.55,69.7,69.49,71.56,73.31,74.94,74.22,73.43,73.43,75.78,75.46,77.6,76.86,76.89,74.17,74.1,75.31,73.35,74.44,74.77,76.28,74.11,75.41,77.09,78.98,79.76,77.75,77.47,77.47,77.27,77.22,76.25,76.18,76.3,73.97,72.67,72.2,72,70.31,72.44,71.71,72.54,71.74,71.81,71.51,72.6,71.65,71.56,69.57,69.48,67.72,68.07,69.51,69.74,68.93,68.66,67.13,68.95,69.29,68.86,67.98,68.26,67.7,67.9,67.65,67.18,66.34,69.2,69.93,69.44,69.11,69.37,68.12,67.42,66.46,66.24,65.81,65.04,66.97,66.97,67.02,65.38,65.77,64.88,64.04,64.72,63.32,62.6,61.78,62.02,62.15,60.21,59.74,59.76,59.18,59.18,62.9,62.5,61.38,59.42,57.89,57.52,56.19,56.88,56.92,58.16,56.56,55.7,55.75,51.68,52.34,52.72,52.98,50.81,49.9,52.64,54.11,52.24,55.4,56.95,56.61,55.92,54.74,59.28,60.42,63.35,62.91,62.05,61.89,60.64,59.63,60.07,60.55,60.33,59.34,63.02,64.41,64.51,64.35,67.76,67.22,65,67.36,69.05,66.97,67.24,67.72,66.6,67.04,66.73,65.4,65.68,67.86,67.12,67.12,67.12,68.43,67.65,67.75,67.75,69.05,71.39,72.47,72.18,73.62,73.39,73.87,73.88,74.68,74.27,73.9,74.17,73.89,75.62,75.62,75.62,75.62,77.87,78.55,75.74,75.02,76.39,75.84,74.64,72.64,73.08,72.64,73.9,72,72.19,71.85,70.91,71.64,70.64,71.38,69.97,69.04,69.31,67.73,67.4,66.5,69.86,69.29,70.12,70.1,69.84,67.97,67.19,65.13,66.59,65.06,66.28,65.5,66.85,65.37,66.18,67.09,69.08,68.66,67.18,68,69.51,69.95,70.42,70.13,69.47,69.47,69.66,69.66,69.66,70.23,69.38,69.47,69.86,71.3,70.76,69.61,69.67,68.35,68.03,66.7,67.24,67.45,67.72,67.72,67.5,66.58,67.89,68.69,69.7,68.05,67.53,67.65,67.33,68.51,68.6,67.06,67.86,66.63,67.63,66.72,65.46,64,64,63.16,63.49,62.28,62.14,64.95,65.31,65.47,66.09,66.08,66.58,66.54,66.87,66.45,68.43,69.04,68.47,67.24,65.74,65.74,64.61,64.39,65.72,65.89,64.94,64.92,66.6,66.82,65.58,63.34,62.63,63,63.61,64.44,66.12,66.27,66.27,64.67,64.48,64.3,64.82,63.36,66.73,66.17,67.4,68.79,69.71,69.26,67.39,67.22,68.03,68.05,66.56,66.82,66.98,66.09,64.91,64.33,63.38,63.58,62.11,60.94,61.61,61.81,63.33,62.4,63.11,64.53,64.23,63.98,63.98,66.02,64.63,64.7,63.81,63.81,63.64,63.25,63.01,63.41,63.75,62.74,63.01,62.46,61.63,63.28,61.94,60.94,61.33,60.53,62.12,62.12,60.11,59.44,59.49,60.37,60.61,61.16,61.97,63.33,61.8,61.13,61.56,61.39,59.86,59.33,59.33,58.6,59.15,59.21,60.41,60.22,59.23,59.21,59.73,61.15,62.47,61.51,61.03,60.93,59.62,60.52,60.27,62.69,61.8,60.37,61.67,61.4,61.38,62.35,61.04,60.88,60.19,58.8,59.19,58.22,57.63,56.68,57.23,56.74,56.57,55.9,56.73,56.09,56.32,57.6,56.93,56.51,56.71,56.79,55.46,55.46,55.46,56.62,58.25,58.29,57.32,56.87,57.08,56.65,55.38,55.07,54.78,55.52,55.39,55.03,53.99,51.86,52.26,51.81,50.54,51.95,54.09,55.26,54.16,54.65,53.3,52.48,52.78,52.73,52.72,55.31,54.78,54.16,53.62,53.62,53.62,54.42,54.67,56.17,55.42,55.77,57.02,58.18,58.25,57.83,58.67,57.48,57.37,57.89,57.72,56.21,57.32,56.72,57.16,58.09,60.12,59.94,59.68,58.81,59.09,58.4,58.64,59.67,58.18,58.15,58.86,57.88,58.71,58.71,58.71,60.23,59.36,59.36,59.25,59.3,59.57,60.8,60.67,59.41,59.17,58.04,58.1,58.64,58.07,58.92,60.17,61.64,61.84,63.35,63.48,63.39,63.39,65.04,66.16,66.41,65.95,65.24,66.29,67.89,68.32,68.12,68.12,69.43,70.07,70.38,68.92,68.89,67.72,66.74,67.58,67.56,66.26,65.3,64.59,66,66.23,66.11,66.23,65.78,65.78,65.19,64.26,64.89,64.41,64.4,64.34,66.56,66.24,65.07,65.08,65.32,65.45,63.9,63.98,63.98,64.41,65.23,65.38,64.49,63.5,63.41,63.16,64.38,66.01,64.89,63.82,63.63,63.73,62.29,63.19,62.59,62.06,60.79,60.73,61.44,60.49,61.71,61.5,60.37,59.38,59.14,59.95,60.03,60.81,60.93,61.12,60.88,60.98,62.26,62.91,62.6,62.06,62.89,62.84,63.44,63.72,62.91,63.12,63.97,62.76,62.68,61.98,61.69,61.69,60.65,60.89,60.45,60.8,61.35,61.54,62.4,62.4,63.71,64.48,64.56,67.84,68.36,71.61,73.76,75.88,75.88,81.25,79.97,82.42,84.18,75.62,74.42,77,77,76.59,73.54,73.44,72.54,75.5,74.17,74.4,75.56,74.36,74.62,74.68,74.95,73.62,73.4,74.19,74.44,76.35,74.4,76.26,75.39,74.32,72.01,72.05,70.46,70.53,71.31,71.56,71.65,71.08,69.59,69.34,69.23,71.01,69.97,70.19,70.82,71.46,71.59,70.87,72.11,74.37,73.82,73.25,74.37,72.62,72.07,71.8,72.56,72.27,72.18,72.89,73.8,73.8,73.8,73.82,73.56,73.66,71.64,72.34,72.1,71.23,70.64,70.52,69.7,69.15,70.6,70.85,71.73,71.83,73.11,73.97,72.52,72.39,73.88,74.6,74.59,74.59,74.59,74.59,74.61,77.23,76.45,77.71,78.65,80.3,79.24,81.42,80.86,84.18,84.1,85.64,85.51,84.09,87.57,87.09,85.88,88.85,88.26,85.05,85.07,84.55,87.2,90.31,90.07,88.16,88.47,87.73,87.31,89.71,90.22,92.73,92.59,90.43,88.34,89.43,87.06,87.44,87.68,86.96,86.05,86.26,86.2,85.08,85.08,73.38,75.08,76.14,77.48,78.83,80.49,80.66,78.6,79.8,79.8,79.8,80.34,82.01,81.41,81.65,81.64,81.52,81.6,81.6,83.17,83.17,83.48,83.28,83.87,83.95,86.48,84.74,86.83,85.98,85.57,85.49,86.79,87.51,86.47,86.73,85.26,85.58,85.32,86.49,85.2,84.46,86.09,86.66,87.75,87.2,88.72,88.59,89.58,88.21,87.46,88.21,87.85,86.84,84.99,86.16,86.87,88.52,89.52,88.96,88.54,87.69,87.69,88.16,87.39,86.99,86.98,87.99,86.87,87.59,87.78,88.24,89.7,89.54,89.45,90.8,91.34,91.7,93.38,93.54,92.46,92.73,92.41,91.32,89.76,88.96,89.86,90.44,90.26,90.75,89.88,89.81,90.1,92.45,92.24,91.33,91.28,91,91.07,90.68,91.75,93.44,92.44,91.14,90.1,90.41,92.17,92.03,91.44,90.3,91.52,92.17,93.39,94.25,93.57,94.63,94.83,94.84,96.97,95.55,95.71,94.68,93.87,95.41,95.43,94,95.53,96.55,96.55,98.26,97.59,96.73,96.73,96.23,96.29,94.56,93.19,91.74,93.47,93.56,91.06,93.29,94,93.2,93.98,94.62,95.66,94.74,94.74,94.44,92.64,93.55,92.69,92.59,94.54,93.64,95.42,95.6,96.38,96.99,94.96,94.26,92.7,92.46,92.39,90.13,91.74,92.54,92.58,92.6,92.25,92.68,92.78,91.23,92.01,92.94,91.78,90.3,90.48,90.27,91.74,90.11,88.49,89.36,89.34,89.94,90.33,90.07,90.08,90.08,90.08,89.84,90.85,90.07,92.65,92.44,93.41,92.34,91.34,91.43,93.16,93.82,94.13,93.63,93.17,92.3,91.9,92.18,92.09,92.56,92.43,93.41,96.11,96.52,94.14,91.75,91.47,91.43,91.88,91.26,92.64,93.39,93.65,92.71,91.27,91.65,91.65,91.65,91.65,90.53,92.93,91.02,91.29,89.06,89.52,87.93,86.98,85.72,85.4,87.18,86.71,88.01,87.95,87.9,87.62,89.08,89.19,89.28,87.87,86.63,83.94,85.88,86.72,84.77,85.42,84.87,84.62,85.93,85.45,85.45,85.45,85.45,87.68,87.02,87.45,86.92,87.62,88.09,89.98,89.37,89.92,90.37,88.94,88.24,88.67,88.48,87.35,88.97,87.72,87.72,88.66,88.22,88.93,90.12,89.82,89.77,89.75,89.69,89.51,87.82,86.88,87.3,86.95,85.64,86.4,86.4,86.66,85.51,84.52,85.14,85.97,88.54,86.86,85.91,85.25,84.28,84.11,84.05,83.03,84.62,84.63,83.26,82.29,80.59,80.59,79.97,78.4,78.46,76.88,75.39,76.85,76.37,76.37,76.92,77.8,78.94,78.51,81.69,80.81,81.23,81.5,81.88,82.7,84.05,82.22,84.69,84.48,83.37,84.4,83.57,84.53,85.24,87.13,87.35,87.02,87.42,86.64,86.93,85.87,86.21,87.12,86.17,85.34,85.14,84.28,85.28,85.41,85.6,86.37,87.24,85.6,85.33,86.23,85.79,85.79,86.02,85.51,85.38,84.73,86.44,85.18,84.85,84.56,83.61,83.32,83.71,82.9,82.92,82.61,83.11,84.27,84.5,83.6,83.52,82.51,83.03,82.64,83.06,83.06,81.14,81.36,82.14,81.67,80.94,82.33,82.54,82.6,82.68,81.88,82.13,82.13,81.14,80.26,77.69,78.37,78.83,78.48,78.73,78.37,79.44,79.89,80.26,81.42,84.56,83.6,83.46,83.52,82.57,81.41,80.2,80.65,79.87,79.18,77.71,76.33,76.06,75.3,74.62,75.71,77.24,77.89,77.57,76.85,76.11,75.37,75.73,76.31],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.23,102.08,102.58,102.6,102.71,103.39,103.34,103.89,103.62,103.53,103.53,103.36,103.4,103.39,102.02,101.86,101.86,101.86,104.42,104.02,103.67,103.67,102.86,103.19,101.97,102.78,101.76,100.26,100.69,101.63,101.98,100.67,100.12,101.56,103.39,103.74,103.22,101.47,102.04,100.79,100.81,101.13,100.77,101.29,100.76,103.27,103.7,102.52,103.58,103.1,102.5,102.59,103.28,103.27,103.23,102.76,101.82,101.88,103.35,104.26,103.75,103.27,103.08,102.6,102.95,104.47,104.63,104.5,104.33,104.39,104.03,104.03,103.68,101.47,101.7,102.65,101.17,102.33,102.41,101.59,100.77,101.16,100.24,100.51,99.1,99.46,100.17,99.91,98.87,98.2,97.71,97.81,98.15,98.22,98.21,99.23,100.59,101.67,102.79,102.59,102.3,102.9,103.62,103.62,103.62,103.62,106.02,105.74,106.05,106.37,105.96,105.89,106.15,105.59,104.2,104.4,104.86,104.52,105.21,105.58,104.91,104.89,104.86,104.72,105.83,107.52,107.49,106.47,106.5,106.1,106.65,106.09,106.04,105.96,105.68,106.28,106.94,107.81,107.32,107.17,107.29,107.4,107.78,107.27,107.75,106.76,106.88,106.75,107.01,106.55,106.2,107.01,107.62,107.1,107.11,107.21,107.21,106.58,106.69,107.35,107.11,106.45,106.34,106.85,107,106.36,106.18,106.5,107.01,106.73,106.32,106.88,106.56,105.19,105.14,105.14,104.11,105.26,105.14,104.99,103.76,103.34,103.3,103.57,103.14,103.66,103.65,103.18,103.95,104.69,104.93,103.96,103.31,103.16,103.36,102.71,104.16,105.39,105.86,105.55,106.1,106.1,108.17,108.23,108.43,108.16,108.7,108.34,108,108.51,108.48,108.71,109.85,109.92,109.93,110.26,110.26,110.97,111.27,111.67,112.73,113.27,113.7,113.84,114.3,114.35,115.62,116.2,115.68,115.85,117.28,117.3,117.3,119.48,120.11,120.11,120.16,122.23,122.11,121.87,120.87,119.27,119.26,117.39,119.11,119.35,118.63,119.46,120.02,120.02,120.17,119.88,119.83,120.42,121.1,121.6,121.01,120.55,118.18,119.89,121.56,122.24,121.85,121.28,120.94,120.18,122.04,121.86,121.99,121.85,122.05,122.24,121.99,122.09,121.41,121.31,121.31,121.31,125.26,126.37,126.37,127.1,126.77,126.35,126.05,126.38,127.64,127.19,126.63,126.87,126.92,128.56,127.58,126.13,125.93,125.92,124.12,123.09,125.16,124.03,120.87,115.16,115.35,116.65,113.95,113.95,113.21,112.73,114.39,115.75,118.03,116.84,117.08,115.83,116.67,118.06,119.31,117.6,115.77,112.88,112.13,114.13,113.25,113.87,114.41,116.3,117.07,116.05,116.19,115.51,114.47,113.94,113.94,115.06,109.87,110.66,113.6,112.07,112.76,114.33,113.98,113.47,113.61,115.35,114.93,115.52,116.14,115.57,115.43,116.06,116.36,116.42,118.08,118.26,118.1,117.71,118.72,118.38,118.94,119.73,119.73,119.94,119.76,119.76,119.76,119.73,119.95,119.42,119.89,121.28,121.85,121.6,121.06,121.7,122.19,122.58,122.35,120.91,119.57,119.64,119.8,119.15,117.34,118.31,118.15,119.77,120.11,120.57,121.62,120.94,121.52,121.92,122.39,121.17,121.78,120.86,118.72,120.2,120.93,119.99,119.04,119.06,118.68,118.68,118.86,116.23,116.09,115.73,114.82,116.11,117.51,118.29,116.88,118.24,120.42,120.42,120.95,121.47,121.31,120.96,119.35,119.96,120.51,120.36,121.03,120.14,120.19,121.22,119.97,120.04,119.94,120.77,120.67,120.43,118.83,116.48,119.13,118.32,118.26,118.68,118.3,118.41,119.17,119.43,120.44,121.5,121.57,121.76,121.87,121.85,121.01,120.95,120.33,119.84,118.87,119.22,120.78,120.46,121.61,123.07,123.07,124.81,126.15,126.16,127.2,127.2,127.58,128.07,126.81,128.53,129.2,129.34,128.49,127.76,126.74,126.74,125.07,125.26,120.39,120.94,118.68,120.16,121.72,120.74,120.07,120.51,117.29,117.72,113.34,112.89,112.71,114.34,116.81,115.57,118.54,116.7,118.02,117.69,119.83,118.57,118.67,116.23,116.42,116.19,115.53,116.28,115.02,114.61,115.35,115.35,116.23,116.98,118.18,118.64,119.11,120.3,117.43,116.81,114.58,115.52,113.08,112.7,115.12,116.26,113.91,114.61,112.52,111.84,108.67,107.46,107.46,102.08,102.99,106.99,106.66,106.66,106.66,106.66,104.24,106.79,107.67,108.85,107.45,108.5,108.5,109.54,108.94,108.72,110.13,110.41,109.9,109.74,109.64,110.7,110.04,110.12,109.54,110.7,110.78,111.29,111.08,111.24,110.58,108.35,108.35,111.18,112.68,112.65,111.38,113.41,113.52,114.21,114.38,114.18,114.72,114.3,114.87,113.96,115.12,116.29,115.78,115.09,114.34,112.04,112.57,114.59,113.45,113.44,114.31,115.02,114.93,115.15,115.15,115.25,111.79,114.19,113.93,112.09,113,114.62,114.6,115.71,115.77,116.21,115.97,116.18,115.57,115.7,116.55,118.14,118.42,118.72,117.72,118.31,118.4,118.62,118.3,118.88,118.62,118.62,118.62,118.62,118.62,118.62,118.62,116.83,115.12,114.05,113.75,112.93,112.27,112.91,112.24,113.24,113.52,113.36,113.42,112.71,112.53,112.88,113.29,111.93,111.6,109.78,108.77,108.76,110.71,110.7,111.29,112.62,113,112.6,112.08,112.53,112.57,111.76,113.69,114.37,113.29,113.43,112.94,112.37,113.71,113.38,115.8,115.93,115.31,115.65,115.89,114.76,114.92,114.75,115.34,115.56,115.56,114.76,114.41,112.15,114.4,114.13,115.22,115.69,115.94,115.41,115.19,115.69,114.69,114.79,112.37,110.42,109.7,109.33,109.74,110.23,110.23,109.01,110.07,108.74,108.81,109.58,110.19,109.88,109.93,110.37,107.97,109.01,109.13,109.03,110.33,109.88,109.91,110.04,112.37,112.97,113.6,114,115.09,115.96,117.17,117.17,117.24,117.03,117.47,117.66,117.66,117.76,117.34,117.49,116.59,115.94,116.63,116.06,113.73,114.09,113.91,115.04,114.34,114.85,116.16,116.16,118.34,119.76,119.64,119.86,120.16,120.16,120.57,121.24,121.5,121.86,122.43,121.73,122.18,121.77,121.77,123.91,124.18,124.33,124.65,124.33,125.34,124.27,123.32,124.18,124.79,124.13,123.36,122.77,123.17,124.13,124.55,124.9,124.75,124.13,125.39,124.59,123.29,124.16,124.45,124.86,124.75,124.65,124.83,128.02,127.64,128.25,127.55,127.17,126.92,126.94,126.99,126.74,127.49,127.03,126.06,126.06,126.06,126.06,123.66,125.63,123.66,126.51,127.1,127.1,128.03,127.45,127.54,128.11,128.34,127.17,128.06,126.8,126.97,124.4,123.72,124.59,122.45,123.66,122.42,123.02,124.27,127.22,126.98,126.22,126.22,127.15,126.98,126.23,125.35,123.6,124.7,125.12,124.63,124.63,120.46,119.51,116.96,112.67,113.74,112.35,112.44,113.66,110.57,104.97,105.87,103.47,98.9,92.89,90.6,90.65,89.13,88.21,88.21,89.99,96.41,104.16,99.46,103.33,101.7,100.81,96.27,94.95,94.96,98.99,100.98,103.13,103.09,103.91,101.48,104.65,104.18,102.8,106.03,104.82,102.75,101.98,103.54,102.65,105.42,105.36,105.36,107.61,104.55,104.55,104.55,104.55,104.85,107.53,108.66,108.53,108,106.12,106.78,107.29,108.89,109.75,109.52,108.65,110.53,113.35,114.14,116.79,116.59,117.57,118.97,120.51,120.94,121.84,123.51,123.05,123.23,119.76,118.86,114.74,120.34,119.67,119.13,119.79,119.57,120.16,120.08,118.62,119.97,117.21,118.77,117.89,118.01,118.87,121.04,120.51,119.57,120.06,118.79,121.42,120.36,122.28,121.34,120.95,121.06,121.95,121.24,121.24,121.24,121.05,120.74,119.35,119.04,115.69,118.28,120.29,119.98,119.46,118.99,118.99,121.23,121.73,123.9,124.11,123.08,122.84,123.15,121.93,122.14,122.49,124.15,124.12,123.68,121.94,123.31,123.3,123.88,125.05,123.66,123.04,124.03,122.74,123.82,124.73,125.55,124.99,125.1,124.27,124.49,124.49,124.49,124.41,123.03,123.66,125.29,125.44,123.55,123.55,122.72,124.23,124.88,124.82,126.01,125.87,125.54,125.77,125.91,125.27,124.75,126.14,125.59,125.97,125.09,125.32,125.2,125.15,124.8,124.33,122.44,124.14,124.14,126.27,128.46,129.63,132.37,132.72,135.09,136,135.28,138.06,138.63,137.1,136.6,136.03,136.03,139.43,140.13,141.42,141.99,140.86,142.75,142.82,142.87,142.56,141.47,141.04,142.91,142.58,142.03,142.46,142.22,142.59,142.85,142.62,142.36,140.88,141.35,142.11,142.05,143.1,146.91,146.25,146.25,145.26,144.73,144.18,146.49,149.95,149.95,150.09,151.64,152.93,151.98,150.5,152.59,152,153.24,152.58,153.59,152.12,152.6,150.26,147.42,149.7,151.14,152.66,151.03,153.36,156.61,157.24,157.54,157.54,157.31,160.32,162.36,161.43,161.13,159.96,160.7,160.7,158.12,160.76,154.36,158.07,156.71,157.52,154.17,153.82,153.17,154.69,154.73,155.67,158.36,158.63,159.45,159.41,161.02,158.76,155.47,154.52,151.37,153.1,155.48,156.59,156.84,155.49,156.61,159.09,160.34,158.25,158.43,158.32,158.63,157.41,158.54,157.85,157.96,158.18,158.19,155.07,151.92,155.54,154.65,155.21,154.5,154.83,154.83,153.54,153.54,153.54,153.54,156.31,156.45,157.3,152.45,150,146.27,149.66,148.28,151.38,149.45,149.73,150.9,151.15,152.16,152.63,152.14,155.34,153.79,153.55,154.25,154.85,154.23,154.64,154.34,153.8,154.32,154.27,155.4,156.89,156.09,154.64,154.35,149.27,153.92,153.87,153.87,154.89,154.8,153.54,153.43,152.98,153.38,152.4,152.64,151.17,149.84,148.89,152.24,153.04,152.45,150.7,149.23,147.36,145.95,146.8,146.8,146.8,148.32,149.05,146.98,148.05,145.39,148.04,147.3,146.99,147.76,148.25,148.25,148.61,149.59,149.29,149.09,146.67,146.14,147,145.38,143.95,146.52,147.78,147.74,147.84,147.3,148.09,149.69,151.61,152.11,155.22,158.06,159.42,160.83,159.91,161.9,162.25,163.44,162.59,161.59,162.53,162.53,159.01,157.95,157.95,161.19,161.15,160.85,157.44,156.95,153.32,151.58,148.26,146.7,147.5,149.47,151.87,150.44,149.96,152.15,154.9,154.67,155.69,155.9,152.99,153.5,152.41,155.1,155.06,153.58,153.97,157.99,157.32,157.32,158.77,157.8,157.24,156.06,155.11,156.02,157.79,158.68,158.85,158.21,157.73,158.51,158.66,158.66,156.15,157.2,153.22,150.72,148.26,148.87,147.9,149.37,148.82,151.64,153.8,153.08,151.54,152.62,151.52,151.66,154.89,152.12,148.88,151.97,152.21,153.46,153.38,152.82,154.91,154.04,153.43,153.43,153.43,156.15,156.31,151.81,151.76,151.76,150.4,153.29,151.82,149.87,150.99,150.58,146.37,148,146.66,147.02,144.58,143.94,139.46,142.38,143.89,144.3,146.72,145.17,146.23,145.21,145.4,146.97,147.59,147.59,144.31,143.16,146.33,145.12,144.53,143.41,140.95,140.95,138.4,141.09,141.36,143.05,140.65,141.63,138.47,134.4,132.11,131.72,136.9,134.09,134.86,135.07,137.28,142.03,142.96,142.96,145.08,149.42,149.8,150.01,148.91,150.56,149.36,148.26,147.43,147.81,148.08,145.75,143.29,143.81,142.93,140.34,143.05,144.8,144.38,142.81,143.8,145.04,146.83,144.44,141.7,142.28,140.61,143.07,143.07,142.91,142.91,142.91,142.91,143.9,140.25,139.44,139.69,137.21,140.83,141.47,142.07,143.41,140.7,142.49,143.89,142.54,142.16,141.78,142.72,145.85,145.37,146.32,146.09,147.94,148.76,148.91,150.46,150.52,148.27,143.81,141.91,140.29,140.85,138.36,137.33,139.86,139.35,139.46,141.17,143.2,144.14,142.84,140.65,138.21,139.37,140.81,139.13,141.17,141.31,142.88,140.35,141.1,141.98,142.75,142.75,143.68,147.51,148.16,148.76,147.61,147.37,147.7,148.23,148.15,149.17,147.05,147.83,148.85,150.15,150.54,149.21,148.25,148.25,152.13,153.86,153.84,155.73,154.23,154.17,153.44,151.62,150.88,151.76,152.63,148.57,150.25,149.7,147.41,147.35,147.18,147.22,146.17,149.56,150.35,152.1,152.49,148.24,148.55,146.91,146.91,147.55,145.55,144.7,144.7,140.85,141.6,139.48,140.8,138.22,139.7,143.84,144.52,145.54,144.5,144.5,140.69,140.67,139.82,144.36,142.69,144.71,145.25,143.92,143.3,143.75,145.22,146.18,145.72,144.44,147.01,147.5,147.42,147.42,144.95,146.69,148.53,147.7,146.26,150.61,149.02,149.16,149.36,148.84,148.68,148.92,149.83,149.83,151.25,150.72,150.08,149.36,149.04,150.41,148.03,148.25,148.6,147.54,146.94,148.68,148.37,148.97,150.04,149.49,146.69,145.15,141.58,140.62,141.26,139.81,140.72,140.94,140.37,139.05,139.06,139.06,139.06,137.04,137.6,138.41,138.41,139.49,140.93,140.95,139.19,137.61,139.29,142.77,140.71,141.5,143.38,145.48,145.99,145.81,145.92,146.19,145.62,145.73,146.02,146.6,147.58,147.53,147.11,147,147.46,146.16,147.09,146.56,147.59,146.62,146.72,146.4,144.44,144.44,146.3,146.14,146.26,146.63,146.54,148.82,150.48,150.86,151.58,152.53,149.98,148.32,145.06,145.1,143.94,145.66,143.59,143.59,146.37,146.12,145.93,146.42,146.64,148.59,148.05,149.43,150.21,150.74,148.22,146.4,146.64,147.26,148.8,149.65,150.05,151.84,151.95,152.72,152.44,152.71,152.22,152.37,152.51,151.43,151.65,153.77,155.2,155.38,155.38,155.38,155.38,154.27,155.83,155.19,155.21,156.61,157.88,159.03,160.37,162.93,164.18,165.66,164.97,163.51,164.14,164.75,166.44,166.95,164.6,165.99,167.99,171.68,173.23,170.07,168.61,171.94,172.84,175.95,178.53,178.44,179.62,177.83,177.93,178.92,177.27,174.69,174.25,173.39,176.89,177.1,176.86,179.87,178.11,177.66,174.65,172.6,171.54,171.61,170.23,172.76,172.61,172.61,173.16,175.3,173.14,172.15,174.26,174.16,174.09,175.27,174.57,176.77,178.39,174.3,171.37,171.55,171.88,172.54,171.61,173.05,173.05,170.85,171.8,169.28,168.53,167.6,168.21,169.76,170.58,172.06,168.52,171.43,171.74,172.3,173.83,174.31,175.53,176.05,177.14,175.81,173.76,173.02,174.66,174.29,176.75,178.7,178.7,177.15,175.98,173.57,172.67,174.14,172.2,172.51,169.85,169.77,169.25,166.46,162.68,165.6,165.17,165.17,169.18,170.19,173.16,172.21,168.71,170.74,170.75,167.49,166.58,165.19,165.53,166.64,163.07,165.15,163.58,164.44,168.4,170.26,170.26,174.3,171.97,171.41,173.97,173.55,173.64,174.23,178.62,178.12,178.97,177.92,177.74,178.26,178.26,179.19,178.24,178.03,177.57,178.45,178.15,177.09,174.66,178.23,175.1,172.17,174.75,175.02,175.46,174.18,175.7,174.57,177.02,179.46,176.6,176.76,177.21,177.48,179.49,178.73,178.33,178.33,178.33,177.39,177.87,177.87,179.92,183.54,186.78,189.59,191.32,189.81,189.06,189,191.65,194.76,194.6,193.05,193.1,190.52,191.99,192.19,193.37,191.9,192.68,193.73,192.7,192.48,196.44,196.62,196.62,202.31,200.92,203.34,205.1,205.01,204.44,203.9,208.35,208.35,209.07,209.1,208.94,208.71,212.68,213.74,213.68,213.64,211.02,211.5,206.87,206.75,206.21,206.8,206.27,211.77,213.18,213.18,217.5,217.89,215.36,215.28,217.22,214.05,215.13,212.11,212.3,210.24,211.95,207.79,209.68,211.95,210.93,210.19,210.62,209.07,205.01,202.3,202.92,197.53,199.51,200.11,204.95,200.52,202.15,202.15,204.66,203.96,203.76,203.76,203.76,206.95,203.58,202.89,203.72,203.46,204.4,204.56,207.4,206.7,208.2,207.55,205.79,208.38,205.94,207.3,207.06,205.47,202.79,205.1,207.42,206.96,205.11,206.25,206.14,208.03,208.55,207.17,206.34,206.84,203.05,205.07,205.54,205.87,205.68,206.79,208.75,211.38,209.65,210.94,211.19,213.56,216.25,218.03,218.02,217.32,221.58,222.92,225.01,219.5,219.5,219.95,219.01,213.83,213.5,211.02,211,208.65,201.8,200.73,205,205.3,208.37,203.17,191.36,167.64,184.78,186.99,185.61,186.65,186.65,193.08,194.2,195.71,202.83,199.24,202.83,202.24,203.62,204.44,203.09,204.04,204.48,204.43,205.95,206.23,206.16,197.42,195.34,193.93,192.99,192.69,189.82,196.28,194.94,194.94,192.92,193.87,198,201.03,201.03,202.18,201.81,207.43,212.25,202.07,205.97,201.48,205.44,205.89,209.6,207.5,209.31,209.86,211.06,211.06,212.68,208.79,207.36,207.73,207.59,204.69,203.06,203.26,202.04,205.73,207.32,209.31,208.26,202.79,202.79,205.03,210.39,209.86,210.49,210.67,209.83,206.35,205.35,205.93,203.68,204.71,204.38,202.64,204.01,206.66,204.85,203.22,204.36,203.61,205.23,209.15,209.3,209.94,208.31,208.68,209.79,209.81,212.35,210.34,210.27,209.77,208.26,206.84,206.24,208.69,208.02,208.52,210.86,214.66,212.6,212.6,212.6,212.6,209.46,213.6,213.06,211.05,208.84,208.84,205.03,204.87,205.55,204.91,207.31,207.98,211.27,212.94,212.79,210.84,207.92,210.04,210.57,210.88,205.27,206.75,206.93,208.18,206.69,206.77,206.77,207.64,210.29,208.62,208.76,209.27,208.71,206.11,206.64,206.64,203.77,203.26,203.86,198,201.36,198.94,199.4,200.93,196.57,197.32,196.07,196.21,196.05,197.45,199.28,201.68,201.18,201.18,200.78,200.41,201.33,202.65,201.43,197.81,189.8,189.84,190.38,185.11,180.01,165.92,175.92,169,184.43,178.98,181.09,182.61,180.76,183.2,185.08,182.68,182.36,185.81,186.72,190.27,190.99,190.99,192.08,194.25,196.27,196.27,196.27,196,196.79,199.85,200.6,203.48,203.18,201.2,201.19,199.83,199.99,198.76,197.1,198.03,200,201.03,201.02,204.81,202.31,199.68,199.55,201.15,200.13,201.12,202.97,203.63,204.74,203.42,201.62,204.16,205.36,207.22,205.1,204.65,204.39,206.71,207.52,210.94,213.96,215.75,213.08,211.89,212.02,212.15,210.96,211.5,212.21,211.27,210.86,210.28,211.44,211.36,212.63,212.19,212.19,211.96,219.4,222.89,220.92,218.48,216.75,216.65,218.86,217.42,214.71,216.09,217.39,218.8,222.86,222.86,227.64,230.61,227.28,231.16,232.95,232.06,228.55,227.07,227.19,228.12,225.92,226.59,228.23,227.64,224.82,225.47,223.49,226.91,229.24,232.58,231.59,233.61,236.46,238.57,238.57,239.28,238.69,241.42,240.05,242.43,242.43,243.16,243.83,241.69,240.04,239.44,237.41,239.46,243.9,255.49,255.53,254.38,258.88,256.26,256.26,249.65,254.04,257.27,253.56,262.11,262.8,262.76,259.21,262.71,269.18,267.61,273.42,273.51,279.3,279.3,274.43,267.58,271.16,267.92,271.31,270.94,272.11,273.28,268.45,268.17,259.54,258.65,265.51,259.12,259.12,259.3,264.1,267.34,267.8,262.73,262.73,265.73,271.93,269.07,269.55,269.94,269.66,267.24,270.9,267.34,263.16,263.85,261.13,263.82,268.59,268.65,268.28,268.62,270.45,269.25,268.26,268.26,268.26,276.21,279.87,276.9,272.4,276.78,276.78,285.36,289.58,288.35,287.42,285.54,282.39,281.23,286.1,286.95,281.82,284.21,284.35,284.44,284.15,280.6,291.6,289.33,286.79,289.11,300.36,307.22,307.22,307.16,303.44,302.72,301.44,304.52,306.24,302.82,302.82,305.46,312.19,313.09,313.61,309.38,299.91,289.07,294.57,296.4,280.99,289.09,293.23,290.18,286.8,286.44,286.17,294.37,284.42,284.42,274.52,278.45,286.43,285.65,284.42,276.5,272.12,286.38,279.57,283.09,284.64,284.72,300.06,297.86,303.34,301.1,308.42,309.79,317.17,311.61,313.47,316.27,317.53,315.15,318.22,322.6,319.3,319.3,315.93,317.14,317.14,317.14,317.14,334.84,334.2,332.62,334.35,337.17,333.88,327.25,324.08,322.67,318.69,328.71,337.53,347.22,346.36,346.38,344.75,353.47,356.69,355.62,364.51,359.55,354.84,341.18,348.6,342.01,342.21,351.82,369.39,369.85,372.5,378.64,379.69,385.57,371.9,368.63,385.64,369.62,370.19,373.36,375.56,366.27,371.66,371.63,363.74,356.07,361,365.34,358.33,361,366.37,356.16,341.8,341.8,352.95,352.33,353.96,344.31,346.01,332.34,327.38,329.69,342.98,339.75,340.83,353.31,350.02,349.61,356.88,356.88,359.83,364.01,366.17,368.87,359.49,348.12,352.87,351.8,349.2,350.94,353.11,352.41,353.87,353.37,352.86,342.79,342.19,346.49,353.84,347.82,347.14,347.82,341.11,338.35,338.3,340.64,341.78,346.48,346.48,346.48,346.48,349.12,353.65,351.06,348.95,355.73,367.47,364.02,372.74,376.67,373.22,367.92,367.86,367.86,361.18,361.01,343.32,348.11,345.94,341.45,344.36,335.23,334.09,331.4,337.15,340.81,344.57,337.27,336.16,336.16,331.4,325.48,306.07,313.21,322.19,326.39,324.1,325.82,317.94,313.66,314.54,316.77,300.75,300.75,312.51,303.81,306.41,312.87,320.11,321.63,323.11,328.32,319.44,317.73,319.8],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.59,100.48,101.14,100.32,100.71,100.53,100.73,101.09,100.85,100.66,100.78,100.78,101.01,100.17,100.14,99.67,99.67,100.52,101.09,101.02,101.37,101.01,101.01,101.3,101.08,101.27,101.27,100.97,101.14,100.78,101.12,100.85,101.51,102.32,102.25,102.16,101.55,101.45,101.49,101.54,102.28,102.06,102.09,102.16,102.75,103.11,103.65,104.07,104.59,104.5,104.67,104.67,105.31,105.19,105.24,105.39,105.5,105.23,106.67,106.04,106.1,105.75,105.44,105.2,105.28,105.63,105.67,105.31,106.19,106.02,105.88,105.67,104.36,104.55,104.44,104.35,104.25,105,105.12,105.43,105.19,105.02,105.07,104.75,104.96,104.87,104.94,104.79,104.4,103.68,103.68,104.58,104.27,104.09,104.88,104.56,105.7,106.34,106.29,106.35,106.14,106.33,106.45,106.32,106.38,106.82,106.82,106.71,106.83,106.6,106.44,106.95,106.88,104.93,105.32,106.03,106.58,106.78,107.04,107.52,107.55,107.55,107.42,107.37,108.19,108.59,108.45,108.15,108.32,108.35,108.26,108.16,108.64,108.54,108.29,108.32,109.23,108.5,108.43,108.38,108.55,108.59,107.71,108.66,107.72,107.89,108.14,108.14,108.3,107.28,107.97,108.07,107.98,108.77,108.98,109.49,109.48,109.55,110.13,110.12,110.08,109.96,110.28,110.31,110.21,110.06,109.98,110.25,110.3,110.06,110.27,110.45,110.18,110.14,108.55,108.69,109.78,109.72,109.88,108.18,107.99,108.11,109.19,108.81,108.58,108.76,108.82,108.91,109.41,110.04,110.26,110.26,109.42,109.77,109.75,109.58,110.77,111.14,111.23,111.1,111.31,111.47,111.6,111.67,111.33,111.4,111.15,111.16,111.61,111.75,112.16,112.6,112.84,112.98,113.62,113.5,113.29,113.55,113.76,113.57,113.67,113.87,113.94,114.03,114.06,114.65,114.19,114.38,113.84,113.99,114.91,114.54,114.65,114.83,114.85,115.21,115.36,115.33,115.5,115.07,114.96,115.08,114.81,114.18,115.11,114.81,114.96,115.71,115.62,115.62,115.86,115.81,116.96,116.91,117.87,117.63,117.51,117.07,117.05,117.4,118.04,118.42,118.61,118.55,118.07,119.13,119.77,119.38,119.28,119.52,119.46,119.46,119.34,119.43,119.65,119.03,120.02,120.78,121.27,122.12,122.33,122.49,122.35,123.21,124.04,124.04,123.61,124.77,124.57,125.11,126.12,126.4,126.33,126.4,127.9,127.04,125.65,125.72,125.63,122.97,117.93,119.99,119.39,114.91,116.62,118.24,118.55,120.14,121.59,121.64,121.64,120.93,120.26,120.38,122.31,123.75,122.17,120.82,119.21,119.81,121.14,121.46,121.4,121.94,124.06,123.9,123.11,122.41,122.31,122.52,120.78,120.96,120.73,117.7,115.23,118.36,116.31,115.97,117.57,117.57,114.94,116.39,117.74,118.55,115.95,116.34,118.28,117.63,118.6,118.26,119.22,120.49,120.59,119.9,118.87,118.88,117.29,117.51,118.73,118.86,117.89,118.19,117.34,117.08,118.58,118.99,118.95,120.11,121.23,121.44,121.54,120.71,121.2,121.1,120.78,121.67,121.29,121.69,121.44,121.15,121.15,119.75,121.27,120.44,121.74,122.29,122.38,123.42,123.34,123.72,123.85,124.07,123.57,123.88,123.75,123.49,122.99,123.2,122.42,122.65,120.96,121.23,120.19,120.93,121.02,121.39,120.79,120.79,121.83,122.87,123.95,124.38,123.5,124.58,124.71,124.59,125.08,125.35,124.86,124.74,124.97,125.56,126.71,126.32,125.49,124.77,125.38,125.25,125.87,126.45,126.9,127.26,127.22,127.04,126.14,125.63,126.43,125.47,126.47,126.89,127.2,127.46,127.41,127.19,127.98,128.96,129,129.73,129.16,129.18,129.18,128.96,128.6,128.13,127.85,128.09,128.57,128.61,129.29,129.33,128.61,129.3,129.46,130.48,130.43,129.97,129.8,129.37,129.73,129.73,130.2,130.15,130.24,129.18,128.47,128.41,128.23,124.02,121.47,123.19,122.46,125.1,125.07,123.27,123.22,122.69,122.02,118.25,120.45,118.36,117.59,119.43,120.73,122,121.23,121.91,122.67,125.27,124.96,123.81,121.37,121.19,120.27,121.55,121.82,119.79,117.62,117.97,117.97,117.2,119.02,119.41,122.15,121.89,122.88,124.23,120.21,120.21,120.02,117.22,117.43,117.39,118.03,118,115.75,113.34,113.35,111.61,109.85,107.59,104.67,104.67,109.86,110.8,110.66,111.6,111.75,108.98,112.72,113.51,114.61,115.08,115.6,115.59,114.98,116.21,116.47,117.35,118.9,118.9,117.22,117.47,117.64,118.63,117.7,117.53,119.36,120.39,120.49,121.31,121.88,121.61,120.47,120.55,120.64,122.19,122.56,122.24,123.57,123.57,123.75,123.97,123.54,124.33,124.48,124.38,124.32,123.97,124.82,124.34,124.19,123.38,122.38,122.12,123.91,124.28,125.14,125.03,125.66,126.12,126.11,125.73,127.1,124.69,124.58,125.48,124.89,125.34,126.19,127.65,127.65,127.92,128.19,128.78,128.92,128.14,128.58,128.59,129.44,129.36,129.42,129.13,129.33,129.33,129.46,130.61,130.32,130.27,130.88,131.02,131.15,130.16,129.89,131.14,130.55,128.4,128.19,127.8,128.28,125.18,126.19,126.92,128.05,127.31,126.45,127.52,127.16,125.65,125.82,125.82,124.76,123.9,124.16,122.52,122.18,124.8,125.82,126.59,127.92,128.52,128.47,128.21,128.74,128.53,128.65,129.9,130.29,131.52,131.35,131.13,129.88,129.72,130.22,130.97,131.97,132.36,133.37,133.37,133.13,132.49,132.65,133.25,133.56,134.17,134.2,133.74,132.87,133.34,132.52,132.89,133.8,134.43,133.72,134.71,134.49,134.15,132.69,131.49,130.53,126.65,128.3,128.39,130.8,129.94,128.34,130.28,126.46,126.77,128.6,130.16,129.13,130.2,130.13,126.75,128.14,127.73,128.57,130.2,130.29,130.29,129.39,130.79,132.49,132.61,132.6,132.64,133.6,133.99,133.89,133.47,133.81,133.86,133.86,133.21,133.19,132.07,132.89,132.56,131.86,132.52,130.9,128.56,129.58,131.42,130.83,128.8,129.97,130.81,132.24,132.05,133.37,133.1,133.47,132.95,133.86,133.38,133.76,134.02,134.56,135.31,135.2,135.64,135.23,136.54,137.04,136.88,136.98,137.35,137.7,137.43,137.65,137.75,137.86,138.92,138.99,138.91,138.39,138.17,138.47,139.51,139.82,140.4,140.4,139.84,138.63,137.71,138.58,138.79,140.06,139.61,139.46,139.86,141.06,141.07,142.08,142.13,142.07,142.7,143.41,143.53,143.5,143.5,144.24,144.25,143.41,143.83,145.04,144.01,144.52,144.12,144.83,145.79,145.37,146.39,146.17,146.44,147.66,148.23,148.23,147.84,147.88,148.05,146.71,144.41,145.86,145.73,146.19,143.6,144.64,146.81,148.46,148.95,148.15,149.23,149.49,150.45,150.21,150.48,150.48,150.04,150.75,150.18,148.6,143.62,139.27,138.74,132.61,131.52,137.58,133.71,139.35,134.63,132.33,122.28,128.32,122.05,110.44,120.69,106.23,112.6,106.76,107.27,102.61,99.61,108.95,110.21,117.09,113.15,116.94,115.07,109.99,112.5,110.79,118.59,118.4,122.43,124.2,124.2,122.95,126.71,123.91,124.64,127.97,125.69,121.83,124.62,124.56,126.29,128.15,127.48,130.87,129.66,126.02,126.56,127.7,126.81,128.27,130.43,130.45,127.78,125.55,126.99,127.49,131.51,130.13,132.3,131.27,131.58,131.58,133.19,135.17,134.88,135.53,136.04,137.16,139.03,138.56,142.19,143.91,142.78,142.02,133.65,135.4,136.52,139.11,138.61,138.69,137.91,138.81,139.4,135.8,137.29,133.96,135.93,138.02,138.72,139.35,139.35,141.56,140.03,141.13,140.33,141.8,140.47,142.35,143.65,143.16,143.56,144.77,145.01,145.85,144.05,143.16,144.22,143.28,145.07,144.52,145.63,146.68,147.21,148.15,149.1,149.2,149.61,148.42,150.49,150.18,150.16,150.57,150.91,150.25,150.72,151.24,152.76,153.31,154.87,155.13,156.18,155.83,157.01,159.42,153.82,152.57,152.57,148.33,151.32,148.66,148.74,150.63,151.42,150.72,149.45,147.78,146.07,147.61,144.11,144.54,146.85,149.21,148.49,149.72,150.51,149.07,151.75,149.63,152.23,153.45,154.8,157.34,156.35,155.32,155.08,155.1,152.57,153.29,152.95,153.75,154.28,151.41,150.95,145.63,147.37,145.58,147.37,149.99,153.3,156.28,156.24,158.07,157.85,159.05,157.47,159.61,161.47,160.7,158.84,159.46,158.38,159.27,161.85,161.59,161.59,161.98,161.23,163.05,163.34,163.24,164.68,164.37,164.82,163.51,163.3,163.1,162.39,164.48,164.78,165.72,165.14,164.5,164.16,164.28,164.86,164.86,166.3,165.93,166.15,167.22,164.75,165.92,166.87,169.34,170.27,169.16,169.23,169.61,168.98,167.76,167.76,169.13,171.48,171.54,171.02,171.64,171.38,166.98,168.61,165.36,168.01,170.35,170.52,172.37,173.04,174.32,174.13,174.07,174.36,175.18,175.18,175.08,175.02,174.25,173.93,172.58,172.8,174.76,170.48,169.67,173.71,172.3,170.05,167.77,171.04,170.13,172.53,173.57,175.38,175.56,176.7,176.42,176.93,174.32,174.21,175.43,174.1,173.14,174.05,176.95,176.79,176.23,176.87,178.96,178.96,181.55,181.37,181.64,182.41,183.81,183.78,184.38,183.63,185.67,186.34,185.35,184.09,185.8,184.09,186.1,186.43,186.39,186.23,187.49,186.14,186.66,185.41,185.54,187.06,188.43,186.47,184.85,180.89,183.09,185.82,185.35,183.77,183.23,185.16,185.02,186.85,186.45,186.8,187.02,187.17,187.17,187.07,187.34,186.66,188.31,188.16,188.2,187.85,188.73,189.1,189.44,189.06,188.04,187.96,185.49,188.09,189.05,188.85,189.94,190.58,191.02,191.07,191.32,192.32,193.77,193.77,193.37,194.02,192.36,194.53,195.2,194.52,194.74,194.11,192.64,189.59,192.46,194.05,194.44,196.41,196.88,195.95,195.92,196.74,195.68,195.32,196.92,196.01,197.18,197.51,197.33,197.52,197.78,198.6,198.91,199.44,198.03,195.9,196.15,197.74,199.43,199.73,200.17,199,200.76,201.62,201.35,201.41,201.98,201.92,201.92,201.23,200.97,200.04,198.5,198.95,197.8,199.48,199.17,197.36,194.01,193.85,195.69,198.07,198.36,197.81,193.78,194.08,191.77,193.97,191.46,193.47,194.26,195.88,195.5,194.16,193.69,194.28,197.59,199.06,199.74,201.21,201.95,202.56,202.34,203.3,203.67,202.64,204.63,205.03,205.4,206.16,207.49,208.36,209.13,209.32,208.59,206.87,206.98,208.48,208.48,209.28,208.74,209.45,209.15,208.48,208.83,209.31,209.31,204.55,207.25,203.32,200.92,203.77,202.05,204.42,208.65,209.3,207.79,209.78,207.86,206.31,209.68,207.85,205.71,203.37,206.98,209.09,210.39,210.39,213.3,213.09,213.39,212.75,212.19,213.54,213.41,209.27,209.07,208.22,207.92,209.83,210.42,207.42,207.59,207.59,203.77,201.8,199.57,195.8,196.34,193.95,193.66,192.62,197.31,201.03,202.41,204.32,199.33,200.36,199.62,201.3,204.22,200.52,196.72,195.96,199.05,199.23,195.01,193.61,193.61,191.65,188.12,190.93,195.2,194.73,191.71,195.29,194.26,192.72,187.03,185.68,190.45,189.63,187.18,185.79,189.76,194.01,196.41,198.7,198.61,200.86,198.39,201.24,202.26,203.7,206.2,204.9,201.69,202.38,204.02,201.46,199.5,200.35,199.82,196.45,195.77,197.96,195.56,195.56,195.52,198.66,198.53,195.61,190.18,191.26,185.88,186.27,190.88,183.95,185,185.89,191.44,184.62,183.57,177.69,178.13,175.19,174.97,179.14,178.44,182.03,174.68,173.66,173.69,176.91,175.47,177.13,180.65,185.12,185.12,183.96,182.59,185.95,182.91,183.49,185.23,183.23,178.87,173.67,166.93,166.3,168.73,163.24,163.6,163.6,167.61,167.39,168.99,174.15,173.63,170.13,170.01,168.52,170.3,170.3,170.57,171.18,173.74,173.6,171.6,170.01,169.25,168.75,171.99,170.55,175.26,176.29,178.03,176.37,176.6,174.56,179.13,181.3,183.88,183.36,182.14,184.99,184.84,184.54,184.31,183.53,187.44,187.31,190.55,191.31,191.67,190.28,190.71,188.25,184.22,183.81,184.35,186.94,180.65,179.44,177.46,176.08,176.6,174.71,174.71,173.99,177.18,178.35,181.08,182.99,175.08,175.68,173.69,172.44,173.62,171.67,168.73,167.31,164.42,162.72,162.38,165.57,162.07,159.63,163.76,168.77,168.43,166.71,162.04,160.82,159.77,159.25,163.38,159.52,163.74,165.61,164.51,163.2,167.07,169.06,171.81,170.54,169.5,173.67,172.38,171.67,167.38,165.61,167.86,169.48,170.43,166.89,176.14,177.76,176.18,177.71,176.24,175.7,176.54,175.85,178.24,179.29,179.29,179.24,176.47,176.19,181.65,181.49,181.27,178.03,175.46,175.14,176.45,175.16,177.66,178.95,177.87,173.44,171.51,169.96,170.14,172.67,170.17,171.17,171.17,170.48,168.43,171.37,170.93,170.93,170.25,171.53,169.54,173.41,173.28,174.48,176.73,177.33,178.04,178.04,177.68,174.91,173.58,176.86,178.96,178.83,178.8,180.77,181.22,178.87,181.49,183.39,186.08,184.16,183.02,185.38,183.33,181.71,182.11,184.19,184.14,184.65,182.1,181.6,181.6,177.96,177.68,178.63,176.75,177.29,176.75,175.92,177.25,180.11,180.23,177.47,177.72,174.44,171.92,171.66,174.49,173.27,176.31,174.37,175.92,178.21,175.27,175.8,176.79,177.08,176.8,179.32,180.34,182.95,183.62,182.56,182.1,182.75,182.75,182.94,182.93,182.17,184.59,184.21,184.82,184.97,184.96,183.86,184.02,184.18,181.27,180.57,184.11,185.62,185.55,183.4,182.12,180.8,184.15,184.23,183.38,184.21,183.89,183.6,184.15,182.97,185.15,186.9,186.63,186.66,184.56,183.21,184.81,187.23,187.23,187.23,186.09,187.92,190.65,190.27,190.72,189.99,191.17,191.38,193.17,194.51,194.67,197.04,196.31,196.31,195.38,194.36,195.08,193.59,192.72,194.93,194.86,195.73,198.13,198.36,198.36,197.97,196.4,195.84,196.31,197.64,199.1,200.79,200.58,201.35,202.79,203.27,201.89,201.96,202.77,203.34,203.31,202,204,204.3,203.76,200.94,200.42,199.36,201.16,200.31,198.9,198.95,198.74,199.88,197.57,196.08,194.57,194.54,195.88,195.33,197.49,194.83,196.14,197.37,200.23,201,200.68,201.04,201.04,200.2,198.8,198.16,198.45,199.78,198.64,198.89,200.57,198.13,198.27,197.84,195.99,192.77,192.33,193.1,190.26,190.3,191.42,190.9,190.92,188.29,189.82,189.57,191.81,193.02,194.03,194.86,193.64,192.67,194.71,194.69,192.09,190.46,188.06,187.74,189.11,186.39,184.19,183.3,185.51,186.71,188.67,192.23,194.03,194.37,194.92,195.12,193.54,196.57,196.4,200.15,200.47,200.71,200.96,202.45,202.04,202.86,202.86,202.98,202.58,202.78,202.59,203.36,204.55,203.45,203.33,202.54,204.15,204.99,205.79,206.74,209.56,210.11,210.1,211.05,212.29,209.17,211.32,211.68,211.68,212.57,212.88,212.95,212.35,211.15,209.46,208.74,209.12,212.07,211.76,212.96,212.82,212.98,212.98,212.18,210.99,212.85,215.47,215.94,216.57,216.75,217.89,217.75,219.39,219.26,215.73,218.42,220.76,220.05,220.56,222.38,222.51,223.78,223.57,220.51,222.63,223.92,222.85,222.85,221.51,221.79,226.47,226.55,225.69,226.08,225.7,226.89,228.7,228.43,226.1,227.26,229.6,228.11,227.85,230.4,229.96,229.3,227.81,229.25,230.55,232.6,233.35,233.02,232.31,231.66,233.66,233.92,233.92,233.45,231.76,232.01,229.15,231.7,231.61,231.94,229.75,231.46,228.09,225.35,224.89,223.59,223.09,221.14,223.07,225.74,225.79,224.75,227.05,227.77,224.19,223.42,225.46,228.29,230.65,230.96,230.95,232.13,232.51,232.46,233.58,236.32,235.83,236.1,236.32,236.91,236.27,234.52,236.17,236.17,236.22,234.48,233.08,234.95,235.22,235.57,238.36,238.31,238.05,238.66,239.31,241.34,241.91,241.81,243.67,244.28,244.28,243.66,243.28,242.54,243.49,243.88,244.1,243.1,243.75,245.26,246.51,246.51,247.85,248.1,248.29,250.82,248.62,249.99,250.7,252.3,248.79,246.84,245.08,247.73,247.34,241.61,240.37,243.04,243.24,242.03,245.85,242.49,238.03,230.89,233.29,231.48,236.81,237.92,237.93,241.94,242.87,246.78,247.27,249.68,249.18,250.24,248,250.85,250.06,250.46,248.96,248.95,251.47,251.47,246.15,245.75,245.01,240.78,243.57,244.66,247.27,249.12,250.47,250.78,250.85,250.12,254.37,253.88,254.59,255.23,254.75,255.78,255.46,256.54,254.15,254.19,253.76,256.04,253.58,256.04,257.86,257.33,258.88,260.88,258.89,260.11,260.06,261.09,260.62,260.49,258.1,258.65,258.58,259.26,259.68,258.82,254.01,255.05,254.33,257.45,263.96,265.92,266.92,267.18,266.41,266.47,264.86,261.36,262.38,263.42,263.43,264.84,265.75,266.56,268.08,267.06,267.06,268.56,269.22,269.34,270.97,270.46,271.14,269.47,268.67,270.87,269.4,269.39,270.42,269.37,261.43,261.2,264.04,265.96,268.9,268.9,268.79,265.82,262.98,261.85,261.27,264.56,266.02,263.07,263.48,263.48,259.42,259.83,260.13,264.89,264.33,266.97,266.97,269.31,270.96,272.4,271.63,267.67,270.13,268.87,270.29,268.92,266.88,268.81,269.86,270.84,268.28,270.08,270.17,269.43,272.24,272.22,272.22,272.89,273.54,272.35,267.7,266.37,265.13,265.16,260.96,265.09,260.43,257.24,260.11,255.48,256.89,249.96,248.07,249.28,245.82,251.04,252.66,249.96,252.66,252.11,252.32,256.77,257.18,254.31,253.47,248.46,249.84,250.78,252.47,240.25,225.9,225.37,221.83,242.94,234.53,238.78,240.67,240.26,234.87,235.18,235.18,229.64,235.41,239.33,244.18,245.98,246.14,247.57,247.93,249.5,253.17,251.55,249.62,250.7,252.16,251.98,260.18,262.07,262.34,263.42,265.27,265.5,264.47,260.2,260.09,258.34,258.34,263.63,262.16,263.21,263.19,264.27,265.8,265.82,264.42,267.14,267.38,268.85,268.11,269.13,266.09,268.59,266.35,266.27,266.27,265.69,268.24,271.22,271.22,273.4,274.82,276.24,275.93,277.24,279.56,279.56,277.36,277.16,278.84,279.61,278.68,279.08,277.97,278.86,280.36,280.33,280.72,280.9,283.1,283.3,284.42,284.47,283.63,283.28,282.23,277.72,281.81,280.44,282.48,282.26,284.46,283.74,286.96,287.89,287.98,287.14,287.12,285.43,284.74,283.6,287.91,286.68,287.86,288.55,289.46,287.61,287.61,285.62,287.08,289.47,288.56,289.16,289.94,290.81,293.27,293.13,294.51,294.13,293.85,295.25,296.7,298,296.36,295.52,294.04,295.78,296.56,297.77,298.78,298.97,298.99,300.08,298.93,300.67,299.85,291.72,296.27,295.8,296.99,295.13,296.68,299.85,299.86,298.26,299.99,302.36,306.08,306.78,306.77,303.73,304.52,305.05,301.47,302.57,299.19,299.57,304.18,304.81,305,299.95,299.8,297.05,294.6,295.71,291.1,293.96,298.51,301.22,303.3,303.3,304.92,303.3,304.04,304.95,305.28,305.87,304.81,304.54,306.59,307.23,303.96,303.47,302.75,299.24,301.61,304.27,306.23,307.62,308.61,308.61,308.52,307.44,307.02,304.76,305.34,307.28,309.18,308.12,308.14,310.14,310.63,310.02,308.37,309.17,308.97,308.97,302.6,306.1,307.78,307.88,309.42,310.69,310.66,310.26,308.92,310.59,307.98,306.42,302.66,308.62,310.07,309.05,309.03,304.19,304.35,304.35,304.66,306.35,305.49,307.61,304.42,306.74,309.24,307.58,306.25,306.37,303.48,305.83,304.1,300.06,302.56,301.91,301.66,297.06,295.26,298.26,299,294.93,294.12,289.67,292.99,291.89,293.47,288.36,283.54,282.42,290.65,292.73,293.06,293.06,294.36,294.58,301.97,303.83,303.49,306.57,310.19,312.66,313.48,317.25,316.5,314.49,317.78,316.46,318.99,319.38,317.82,317.69,320.94,321.88,320.58,323.18,327.89,326.65,329.4,330.02,329.49,331.42,333.95,329.83,329.58,327.38,330.91,331.48,332.72,332.72,334.75,334.81,336.73,337.46,338.35,338.79,336.29,337.65,328.72,329.7,328.85,323.53,329.19,330.85,336.32,334.4,330.34,333.92,333.92,332.69,327.91,327.59,327.55,327.4,331.25,333.87,333.15,333.15,333.15,335.57,334.07,333.13,335.84,337.26,334.58,335.84,337.12,335.4,332.02,331.37,334.31,333.85,329.82,329.98,330.03,330.73,325.71,331.12,333.44,338.37,344.43,343.85,343.25,345.37,345.17,344.06,344.96,347.21,346.62,344.81,342.44,343.16,340.18,341.66,340.7,341.79,341.72,344.18,343.33,342.19,339.75,341.32,344.93,343.63,343.63,341.62,339.97,337.98,340.89,339.24,337.72,336.21,340.03,340.6,345.68,345.68,343.07,342.99,344.74,342.08,341.5,340.65,341.31,343.81,346.09,348.1,347.33,345.71,347.77,347.58,347.5,343.65,344.76,341,342.39,343.36,345.35,341.17,339.4,341.77,343.81,344.76,343.71,337.46,335.74,336.97,342.3,327.39,328.42,336.12,334.83,339.21,338.01,336.64,330.19,326.8,326.05,319.47,307.65,322.2,320.59,319.78,319.78,324.88,326.99,329.63,329.5,329.71,324.86,321.55,321.55],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.38,97.95,97.19,99.14,98.59,100.32,97.62,97.62,97.3,98.38,100.11,98.7,98.7,98.05,96.65,96.65,99.03,102.16,100.54,101.51,103.78,107.14,107.57,111.57,109.41,108.76,106.59,106.59,105.62,107.24,106.27,109.84,111.57,111.78,115.24,115.24,115.24,116.11,116.76,114.16,116.11,116.11,115.24,118.05,113.95,108.11,109.62,104.76,103.57,107.24,108.97,107.89,110.05,109.41,108.54,102.7,99.46,100.97,100.97,103.14,101.84,106.7,105.51,103.78,103.78,106.38,110.27,108.76,105.51,106.27,101.08,102.92,102.81,105.19,104.76,107.03,109.62,109.84,110.92,110.05,109.19,112,110.27,108.76,106.81,107.68,105.95,105.62,105.95,107.57,107.68,106.38,108.54,107.78,111.14,112.43,113.3,113.3,116.11,115.89,116.76,116.76,119.78,119.78,120.86,120.86,123.03,123.03,120.22,121.95,119.57,120.22,119.57,118.27,120.43,117.19,121.08,119.14,120.65,120.65,123.46,125.19,124.11,123.24,121.95,123.46,121.3,121.3,122.16,122.59,126.05,124.32,127.14,128.22,131.03,130.81,135.78,138.38,140.11,140.54,140.54,145.95,149.62,145.3,148.11,145.73,143.35,142.27,147.03,147.24,144,145.51,149.19,148.97,152.65,153.73,153.95,153.08,153.51,154.16,153.95,157.84,152.22,144.43,147.89,139.68,142.7,141.62,147.03,141.62,138.38,138.59,143.35,138.81,139.24,132.76,140.76,140.76,142.92,143.57,144.86,145.3,147.46,147.03,147.24,147.89,146.81,146.16,148.11,148.32,148.54,147.24,151.14,155.03,154.38,156.97,159.57,161.51,163.68,166.05,166.92,172.32,171.24,174.49,179.68,179.68,186.59,186.59,178.16,179.89,179.24,179.24,179.24,179.24,179.24,179.24,179.24,191.78,192.65,191.35,186.16,182.05,180.54,174.92,170.81,175.57,183.14,176.86,176.65,170.16,169.51,172.54,177.73,184.43,180.32,182.49,180.54,178.16,179.89,178.16,177.3,177.95,180.32,177.3,178.38,179.46,177.51,183.78,187.68,183.14,184,179.68,178.59,178.16,166.05,167.35,171.03,168.43,167.57,164.32,170.16,170.16,168.22,166.05,164.32,163.68,166.92,173.41,173.41,166.49,165.84,165.84,160,162.38,165.41,165.41,165.62,168,166.7,171.46,169.08,166.27,157.62,156.97,160.86,157.19,160.86,160.22,162.59,158.49,153.73,154.16,156.54,163.89,163.24,162.81,158.05,158.92,160.86,156.11,151.78,151.78,153.73,159.78,158.7,161.08,168,167.78,167.78,167.78,165.41,163.24,166.27,164.11,167.14,167.57,170.16,166.05,166.05,167.35,169.3,178.16,178.81,180.54,180.11,183.57,194.59,196.11,193.73,194.16,194.38,193.73,191.14,191.57,179.68,181.62,176,173.62,173.62,175.78,175.78,176.86,173.84,179.24,173.62,174.27,173.84,175.57,181.62,182.05,181.62,179.03,182.92,190.05,182.49,182.49,177.51,178.16,187.03,188.32,182.7,182.7,179.68,179.24,179.46,179.46,180.54,180.32,185.51,186.16,184.65,182.92,188.11,187.46,190.05,192.65,192.65,206.05,204.54,205.84,204.32,204.97,205.41,201.95,197.62,194.16,196.76,196.76,196.54,191.14,192.86,191.14,191.14,186.59,188.11,181.62,181.84,189.84,191.35,193.51,183.35,182.27,184.22,180.54,185.3,180.97,186.16,183.78,186.38,184.43,189.41,188.76,187.68,185.08,192,193.08,191.57,193.08,195.24,190.05,176.65,180.76,174.05,179.68,186.16,185.73,186.59,185.08,179.89,180.11,171.68,174.49,172.54,168.65,162.38,163.03,164.11,164.11,161.51,161.08,161.51,169.51,172.54,175.35,176.86,180.54,178.16,179.03,178.81,179.46,174.27,175.57,172.97,170.38,164.11,165.41,165.62,162.38,161.08,168,166.92,168.65,170.38,171.03,165.84,165.84,165.84,165.84,162.16,158.05,159.35,155.03,155.03,151.35,152,153.95,153.95,152,149.19,156.54,152,150.7,152.22,148.54,153.08,151.35,149.41,144.22,139.89,144.86,144.43,147.46,147.46,147.68,156.97,152.43,151.57,153.08,157.62,157.62,161.08,155.46,152.22,155.24,151.57,150.92,145.95,147.24,149.84,149.84,153.3,153.08,155.46,154.59,150.49,152.43,149.19,147.46,142.7,144.43,141.62,140.32,143.14,141.62,133.62,134.49,132.11,130.38,126.7,129.73,130.59,130.59,129.95,133.19,130.81,130.81,131.03,124.76,126.05,126.92,128,137.51,141.19,140.76,134.27,138.38,140.11,140.32,139.68,144.86,144,144.43,152.43,161.3,155.24,158.7,164.11,159.78,164.11,164.11,164.11,164.11,165.84,158.92,160.22,164.11,164.76,167.35,159.57,161.51,159.35,163.68,165.84,165.84,163.03,162.59,159.35,151.35,151.35,151.57,150.7,147.24,147.24,144.22,144,146.38,144.43,145.51,147.24,146.59,147.03,152.43,164.11,164.54,157.62,157.19,158.7,156.32,160.43,165.62,165.19,172.76,169.51,170.81,168.43,168.22,169.95,169.51,168.86,172.32,173.84,173.41,171.24,176.86,174.05,175.14,169.73,173.41,169.95,172.97,170.81,170.81,174.49,173.84,173.84,172.76,173.62,164.32,160.86,158.92,161.3,161.08,155.46,154.81,153.3,152,148.97,147.03,146.16,144.65,142.49,142.92,142.49,141.19,144,140.76,140.76,140.76,141.41,144.43,145.3,142.05,137.3,136.43,137.73,137.08,145.3,145.51,142.49,144.65,144.22,148.97,151.78,150.27,151.35,154.38,149.41,151.78,147.89,145.73,150.92,157.62,163.24,161.51,164.76,164.54,161.3,161.51,166.05,169.51,170.38,167.78,171.24,172.54,166.49,170.59,166.27,168,164.54,163.03,155.68,158.49,156.32,158.49,161.08,161.08,166.27,166.27,165.19,162.38,165.19,163.89,159.57,160.86,155.24,157.84,158.49,158.49,167.35,167.78,166.49,172.97,179.46,177.08,182.27,179.68,178.59,178.59,178.59,171.89,171.68,173.41,178.81,177.73,179.03,180.32,177.08,180.11,176,177.73,177.3,171.89,171.89,173.62,173.62,174.92,174.92,170.81,172.97,174.05,175.57,178.16,175.14,167.35,167.57,171.03,168,172.97,179.24,179.24,179.46,176.22,177.3,179.68,183.14,184,180.54,180.76,177.95,175.78,179.89,180.32,180.32,184.22,184.86,184.43,178.81,174.92,176.65,176.65,177.95,178.81,179.03,174.92,174.05,170.16,168,170.38,174.27,174.49,174.49,174.27,180.32,190.05,191.57,200.65,201.08,202.38,205.41,204.54,202.81,202.81,204.97,207.57,203.46,203.46,204.76,204.32,203.89,203.24,210.59,214.05,213.84,217.3,217.3,212.32,214.49,214.05,216,214.7,218.38,213.41,213.41,213.41,208.22,211.68,203.24,202.16,204.76,209.95,211.24,217.3,214.7,213.62,215.78,216.22,220.54,225.95,227.03,220.54,223.78,224.86,222.7,215.14,211.89,204.54,200.65,190.05,199.14,200.65,203.89,205.19,200.22,200.22,192.65,184.86,179.03,178.38,174.27,173.84,158.05,149.19,161.73,150.05,170.16,182.7,174.49,180.11,180.97,180.11,169.51,172.97,172.11,179.68,185.51,182.7,183.78,181.84,176,177.95,177.95,175.78,181.84,177.3,175.78,181.41,178.59,176,178.59,180.32,180.97,180.97,180.97,175.14,175.14,178.16,178.16,183.78,182.7,185.3,180.76,174.27,177.08,175.35,178.81,181.84,180.32,175.78,176,177.08,176,181.41,176.22,180.76,180.11,191.78,189.62,195.46,196.76,194.16,196.32,191.35,184.22,177.3,184.65,187.68,186.38,184.65,183.57,181.84,185.95,182.27,182.92,180.76,184,184.43,182.49,184.65,185.95,183.35,180.97,179.46,179.03,179.46,179.24,179.46,178.81,179.24,177.73,181.84,179.89,178.16,180.97,179.03,179.68,179.89,184.43,179.03,176.86,176.43,174.49,175.35,174.27,176,175.78,175.14,174.49,173.41,173.41,168.86,162.16,155.24,161.08,163.24,166.49,170.38,171.03,168.22,162.38,162.59,163.24,170.16,170.16,169.51,171.68,167.14,165.62,169.51,172.97,177.08,176.22,177.73,180.97,182.7,175.78,180.76,182.27,179.24,178.38,181.62,181.62,181.62,181.62,179.89,179.46,180.32,179.24,179.24,184.86,190.7,187.03,188.32,184.43,187.46,184.22,181.19,180.11,181.41,179.89,178.59,179.24,176.65,172.76,172.11,176,179.89,186.16,186.59,185.95,187.03,188.11,190.49,193.95,211.89,212.11,211.89,212.32,209.3,216.22,213.19,210.16,214.92,213.62,210.81,217.3,235.68,241.08,248.65,255.14,248.65,260.54,251.89,249.73,252.97,254.05,254.05,258.38,256.22,250.81,243.24,250.81,255.14,255.14,249.73,250.81,256.22,256.22,272.43,282.16,283.24,290.81,298.38,287.57,278.92,287.57,282.16,275.68,281.08,282.16,282.16,284.32,277.84,291.89,278.92,277.84,265.95,264.86,270.27,281.08,281.08,270.27,275.68,270.27,271.35,272.43,272.43,272.43,285.41,286.49,281.08,272.43,287.57,295.14,299.46,294.05,321.08,305.95,305.95,312.43,317.84,307.03,302.7,292.97,295.14,287.57,296.22,302.7,295.14,303.78,302.7,307.03,298.38,298.38,291.89,288.65,287.57,291.89,285.41,290.81,286.49,303.78,304.86,309.19,309.19,310.27,311.35,302.7,297.3,301.62,296.22,297.3,297.3,298.38,299.46,286.49,287.57,286.49,284.32,291.89,281.08,281.08,276.76,284.32,285.41,285.41,278.92,280,281.08,265.95,258.38,254.05,256.22,254.05,261.62,261.62,264.86,264.86,258.38,265.95,265.95,271.35,270.27,274.59,277.84,272.43,278.92,277.84,277.84,275.68,264.86,265.95,276.76,274.59,277.84,280,273.51,269.19,263.78,263.78,268.11,272.43,277.84,272.43,270.27,275.68,269.19,264.86,265.95,270.27,267.03,262.7,258.38,259.46,265.95,267.03,267.03,262.7,257.3,256.22,252.97,258.38,256.22,252.97,250.81,246.49,246.49,243.24,250.81,259.46,261.62,259.46,255.14,250.81,243.24,228.11,217.3,219.46,219.46,219.46,224.86,221.62,221.62,222.7,227.03,223.78,224.86,223.78,223.78,230.27,233.51,230.27,231.35,229.19,225.95,229.19,222.7,227.03,230.27,232.43,232.43,224.86,231.35,231.35,231.35,231.35,228.11,224.86,225.95,223.78,216.22,222.7,216.22,216.22,211.68,208.65,206.92,203.24,203.24,197.84,198.92,202.81,212.76,209.95,211.24,211.68,208.22,212.97,216.22,220.54,219.46,230.27,222.7,230.27,232.43,228.11,229.19,231.35,232.43,235.68,234.59,232.43,230.27,240,242.16,238.92,237.84,241.08,258.38,257.3,258.38,254.05,249.73,250.81,246.49,251.89,259.46,255.14,256.22,262.7,259.46,267.03,260.54,262.7,261.62,267.03,268.11,263.78,260.54,269.19,274.59,275.68,276.76,272.43,275.68,274.59,283.24,283.24,283.24,277.84,271.35,270.27,274.59,269.19,276.76,277.84,280,277.84,274.59,273.51,274.59,270.27,257.3,257.3,255.14,255.14,245.41,260.54,260.54,260.54,260.54,268.11,269.19,265.95,265.95,265.95,280,285.41,286.49,274.59,282.16,287.57,284.32,284.32,284.32,284.32,264.86,265.95,265.95,265.95,270.27,278.92,278.92,258.38,255.14,255.14,255.14,255.14,250.81,250.81,250.81,250.81,268.11,268.11,267.03,267.03,260.54,255.14,255.14,259.46,261.62,255.14,250.81,252.97,251.89,244.32,245.41,242.16,241.08,240,244.32,237.84,233.51,235.68,243.24,243.24,244.32,238.92,233.51,240,234.59,236.76,243.24,238.92,237.84,236.76,236.76,232.43,232.43,237.84,238.92,235.68,243.24,238.92,243.24,245.41,240,243.24,244.32,234.59,233.51,222.7,229.19,231.35,233.51,233.51,231.35,231.35,231.35,224.86,229.19,228.11,223.78,214.05,214.27,211.68,210.59,208.43,204.32,205.84,199.35,195.03,198.05,205.41,206.05,203.24,196.76,189.19,192.65,200,199.14,203.03,204.97,202.59,201.73,203.24,203.24,213.41,218.38,216.22,220.54,221.62,216.22,216.22,217.3,216.22,214.92,211.68,209.95,208.65,210.81,210.81,212.97,208.22,205.62,198.49,201.73,201.73,201.73,209.08,209.95,206.92,208.43,205.84,202.38,201.51,203.46,205.62,200,201.51,205.84,199.78,198.27,196.97,198.49,195.46,195.46,195.46,195.46,204.97,201.08,198.92,197.19,194.59,190.27,190.27,185.95,180.54,178.38,177.3,175.57,174.7,179.68,179.68,186.38,194.16,194.38,197.19,197.19,195.03,203.24,205.19,206.49,205.84,207.14,200.86,195.03,195.68,198.49,202.16,203.03,194.59,180.32,178.81,181.41,182.7,178.81,182.7,187.03,189.62,192.86,192.65,202.16,196.54,198.05,197.84,189.62,191.14,186.59,184.22,184.22,187.89,184,179.68,180.97,183.78,183.14,177.08,175.14,175.14,170.59,170.38,176.22,175.35,177.95,176.86,173.41,169.51,170.81,169.3,168.65,171.24,168.22,166.49,166.49,164.32,162.16,162.16,163.68,163.46,175.14,176,179.68,185.95,187.03,188.76,187.68,185.3,185.51,185.95,184,184.86,189.41,189.41,189.41,197.62,197.62,197.84,196.11,191.35,197.62,197.62,199.35,192.65,196.32,205.19,205.19,202.16,195.89,201.95,198.27,200.86,198.92,200,197.19,192.65,200.43,196.76,194.59,193.3,193.3,190.49,188.76,193.95,192.22,187.68,185.08,180.11,182.27,175.35,171.03,170.81,181.62,180.97,180.76,187.89,191.35,188.76,184.86,191.14,187.89,192,191.57,188.54,182.7,182.92,181.19,192.65,196.11,198.49,195.24,191.78,193.08,191.35,189.41,190.7,189.62,192.65,188.54,184.86,188.97,192,193.51,193.51,195.03,194.16,191.78,191.78,191.78,188.76,187.89,186.59,188.54,186.81,195.46,198.7,202.38,210.38,212.32,211.68,211.24,223.78,236.11,236.11,238.49,234.81,238.49,238.49,235.03,235.03,233.51,237.19,249.51,248.22,258.38,256.86,257.3,257.08,248.22,251.03,248.86,246.49,245.62,245.41,244.32,247.14,251.24,249.08,254.27,254.92,252.32,246.05,241.73,238.49,245.19,249.51,246.7,255.14,253.41,254.7,254.05,252.76,248.86,246.49,245.19,244.32,268.11,276.76,266.81,270.49,258.38,259.46,259.68,263.57,256.43,256.22,256.22,249.3,248.43,248.43,250.38,248.22,253.41,251.68,251.89,250.81,261.41,251.89,250.59,256.43,258.16,263.35,259.46,257.73,258.16,255.57,256.22,245.84,250.59,252.32,256.22,264.22,264.65,257.3,257.73,255.14,251.89,253.62,252.97,248.65,248,248,248,248,248,249.51,259.89,260.32,260.32,258.38,257.73,268.54,269.62,268.32,281.08,281.08,271.78,272.86,268.11,274.16,275.68,259.46,257.51,257.51,251.46,260.11,270.92,272,287.57,281.95,275.89,276.76,282.16,284.97,281.08,289.95,286.05,280.86,284.11,285.41,283.89,281.3,276.76,282.59,284.11,281.95,289.51,286.7,283.46,272.22,271.57,271.57,275.68,278.7,283.24,283.68,295.57,302.7,302.7,298.81,303.78,303.78,304,304,304.65,303.57,305.95,305.95,307.89,295.78,294.92,297.3,294.05,297.08,288.65,294.05,289.95,289.95,285.62,283.24,294.49,305.51,308.32,304.43,305.95,297.08,294.05,291.89,296,291.24,286.92,291.68,286.05,298.38,298.38,308.76,308.76,308.76,324.32,321.51,321.95,317.41,327.14,323.46,322.16,338.38,348.97,349.84,332.54,341.62,337.73,337.73,360,358.49,352.22,356.54,371.68,360.22,358.27,353.73,350.05,348.54,355.24,346.38,338.38,367.57,367.14,366.27,381.84,391.78,385.3,395.68,401.08,402.81,387.46,406.49,395.24,391.78,395.46,395.46,407.35,405.19,406.92,387.24,386.38,394.16,374.7,371.03,369.73,388.76,368.86,384.43,380.32,376.65,376.65,375.35,374.49,374.49,388.32,384.86,379.24,388.97,397.41,400.65,400.65,417.3,410.59,411.03,415.14,427.46,432.43,429.41,435.68,437.84,437.84,423.14,409.08,419.89,417.95,418.81,418.81,448.65,449.73,459.46,464.86,480,477.84,482.16,507.03,504.86,513.51,505.95,482.16,486.49,512.43,511.35,511.35,509.19,501.62,510.27,497.3,510.27,504.86,515.68,516.76,521.08,503.78,497.3,503.78,476.76,459.46,452.97,443.24,443.24,450.81,410.81,414.7,422.92,408.43,420.76,417.95,374.49,337.51,353.95,366.05,353.3,370.81,382.7,393.3,403.68,403.68,431.78,419.24,431.78,416.43,413.19,401.08,388.32,378.38,387.68,366.92,375.57,376.22,363.89,334.7,344.65,338.16,339.46,336.22,339.89,364.97,352,352,352,352,330.38,339.68,350.27,353.51,357.41,391.14,397.41,377.51,377.51,365.62,365.62,376.43,399.78,384.86,384.86,403.68,402.16,402.16,417.08,408,423.78,404.97,412.76,406.05,423.78,428.54,434.59,423.78,411.46,421.62,402.81,393.95,419.46,417.73,423.35,423.35,433.51,416.43,401.73,395.46,374.05,385.3,371.24,368.86,368.86,364.97,382.05,382.7,382.92,363.89,348.32,345.73,343.35,356.54,363.24,374.05,361.3,365.19,368.43,371.46,380.76,379.46,387.68,397.84,396.76,378.38,364.32,366.7,364.32,364.32,367.78,377.3,376,376,370.16,393.3,432,421.62,420.97,443.24,440,420.11,421.62,428.54,454.05,463.78,458.38,471.35,487.57,474.59,477.84,477.84,477.84,477.84,477.84,430.7,412.76,413.19,429.84,440,438.92,428.32,431.78,430.05,450.81,454.05,458.38,454.05,472.43,458.38,452.97,443.24,433.51,438.92,430.7,411.24,411.24,402.38,417.51,416,416,406.27,406.05,430.05,431.78,442.16,445.41,438.92,444.32,454.05,465.95,457.3,449.73,462.7,447.57,430.92,412.32,425.95,427.89,420.76,393.95,356.32,366.49,356.76,396.11,390.92,389.62,390.49,376.22,378.38,378.38,381.84,375.78,391.35,385.51,398.7,393.51,390.92,383.78,383.78,402.16,402.16,402.16,412.54,411.46,411.03,421.62,429.19,445.41,433.51,442.16,431.14,436.76,433.51,425.73,432.43,438.92,437.84,449.73,458.38,442.16,448.65,448.65,470.27,485.41,485.41,495.14,498.38,518.92,509.19,509.19,536.22,538.38,532.97,531.89,555.68,561.08,602.16,618.38,633.51,614.05,631.35,617.3,603.24,602.16,584.86,585.95,609.73,607.57,642.16,636.76,648.65,645.41,640,582.7,581.62,589.19,580.54,581.62,582.7,575.14,566.49,567.57,569.73,591.35,557.84,557.84,569.73,558.92,566.49,554.59,577.3,581.62,601.08,597.84,597.84,578.38,568.65,552.43,529.73,542.7,561.08,565.41,562.16,580.54,581.62,553.51,563.24,567.57,574.05,591.35,598.92,622.7,657.3,663.78,710.27,715.68,752.43,721.08,768.65,768.65,758.92,780.54,772.97,770.81,727.57,754.59,751.35,778.38,855.14,855.14,855.14,855.14,855.14,855.14,925.41,897.3,889.73,913.51,978.38,1006.49,1049.73,1035.68,1041.08,1034.59,1102.7,1156.76,1126.49,1206.49,1228.11,1208.65,1340.54,1267.03,1251.89,1282.16,1254.05,1310.27,1338.38,1334.05,1323.24,1210.81,1310.27,1232.43,1215.14,1234.59,1126.49,1124.32,1122.16,1132.97,1176.22,1145.95,1163.24,1206.49,1193.51,1171.89,1176.22,1247.57,1223.78,1269.19,1221.62,1234.59,1197.84,1145.95,1191.35,1193.51,1182.7,1254.05,1262.7,1271.35,1271.35,1295.14,1383.78,1407.57,1407.57,1463.78,1504.86,1569.73,1604.32,1634.59,1608.65,1619.46,1595.68,1604.32,1619.46,1634.59,1651.89,1606.49,1600,1632.43,1658.38,1591.35,1729.73,1818.38,1861.62,1965.41,1794.59,1961.08,1945.95,1820.54,1814.05,1917.84,1894.05,1859.46,1920,1902.7,1902.7,1902.7,1902.7,1932.97,2051.89,2056.22,2172.97,2201.08,2376.22,2294.05,2294.05,2030.27,1835.68,2034.59,1997.84,1807.57,2028.11,2064.86,2010.81,1967.57,2105.95,2097.3,2283.24,2190.27,2177.3,2017.3,2131.89,2151.35,2017.3,2017.3,1887.57,1744.86,1939.46,1794.59,1894.05,1915.68,1980.54,2233.51,2157.84,2220.54,2248.65,2384.86,2456.22,2497.3,2438.92,2521.08,2646.49,2644.32,2648.65,2642.16,2793.51,2810.81,2795.68,2780.54,2780.54,3128.65,3128.65,3461.62,3576.22,3645.41,4064.86,3967.57,4272.43,4259.46,3932.97,3978.38,3772.97,3772.97,4194.59,4196.76,4196.76,4436.76,4849.73,4949.19,5044.32,5109.19,5102.7,5102.7,4968.65,4475.68,4131.89,4789.19,4428.11,4542.7,4648.65,4947.03,5150.27,5450.81,5805.41,5976.22,6311.35,5524.32,5667.03,6307.03,5779.46,5682.16,5729.73,5535.14,4728.65,5243.24,5065.95,4758.92,4488.65,4726.49,4713.51,3989.19,4136.22,4501.62,3982.7,3982.7,3814.05,3969.73,3956.76,4149.19,3803.24,3926.49,3351.35,3029.19,2858.38,3714.59,3388.11,3409.73,3606.49,3232.43,3074.59,3070.27,3081.08,3251.89,3444.32,3556.76,3556.76,3593.51,3243.24,3656.22,3740.54,3612.97,3628.11,3649.73,3740.54,3574.05,3619.46,3660.54,3487.57,3450.81,3561.08,3855.14,3876.76,4012.97,4006.49,3917.84,3669.19,3654.05,3803.24,3772.97,4015.14,4038.92,3978.38,4025.95,4025.95,4025.95,3822.7,3816.22,3840,3963.24,3980.54,3980.54,3833.51,3725.41,3634.59,3634.59,3470.27,3120,3068.11,2728.65,2750.27,2761.08,2644.32,2797.84,2644.32,2761.08,2756.76,2899.46,3215.14,3299.46,3065.95,3182.7,3022.7,3018.38,2732.97,2447.57,2456.22,2620.54,2761.08,2711.35,2629.19,2421.62,2374.05,2473.51,2557.84,2406.49,2345.95,2503.78,2227.03,2276.76,2400,2674.59,2724.32,2791.35,2890.81,2709.19,2668.11,2745.95],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.23,96.9,97.43,96.9,98.21,98.11,98.5,99.95,99.61,112.25,112.58,112.58,112.78,110.26,107.79,106.1,106.1,109.15,108.23,107.02,106.68,108.13,108.81,110.31,107.99,107.36,107.36,105.23,108.03,105.08,106.29,105.95,110.6,114.04,113.84,116.02,117.04,116.7,119.8,119.99,119.07,117.81,119.07,117.18,118.34,116.41,115.68,111.91,111.42,111.23,113.02,113.02,115.05,114.96,113.65,112.49,115,113.46,118.83,119.55,123.77,124.44,124.1,122.85,121.73,121.88,124.39,123.81,126.43,126.04,124.88,126.86,123.52,126.14,128.12,137.61,139.21,138.87,137.95,140.22,139.88,138.63,138.38,136.79,138.53,138.04,133.79,131.56,129.19,129.43,129.43,131.32,131.36,131.95,135.33,132.24,128.61,130.64,129.67,133.74,133.93,136.93,134.41,135.53,134.51,136.5,135.82,139.45,141.92,140.51,140.03,139.55,140.46,130.69,133.01,134.66,135.82,136.93,140.32,142.45,144.05,144.05,148.6,148.94,148.89,151.06,151.06,152.81,157.31,157.07,148.11,151.02,152.66,150.34,147.92,144.53,151.02,149.23,154.94,154.36,153.58,157.31,153.24,156.05,152.32,144.53,141.05,141.05,147.68,145.69,146.18,147.63,151.84,152.23,150.68,153.87,153.53,154.4,154.02,154.89,154.94,153.29,144.72,144.29,146.37,141.72,136.11,137.17,138.58,134.7,135.14,138.38,139.59,138.33,133.06,135.58,141.53,143.66,148.55,143.37,147.05,143.08,147.39,147.39,146.27,146.61,150.44,152.37,153,154.74,157.79,157.79,155.23,156.1,158.71,157.07,161.86,165.97,167.42,167.38,167.72,171.49,174.01,174.1,173.81,174.59,168.78,165.44,179.53,183.74,190.37,193.66,195.4,191.48,190.56,192.01,198.26,203.19,201.4,196.42,195.55,200.82,195.5,201.6,199.95,200.87,201.16,201.36,198.74,196.51,197.73,201.6,214.47,214.81,214.62,211.57,209.34,212.73,213.41,210.55,216.75,220.72,221.68,219.55,223.52,223.43,230.59,239.11,237.85,237.85,240.46,232.58,231.99,211.71,205.18,203.24,193.13,199.47,201.26,209.1,209.15,208.18,202.61,203.53,204.45,205.23,211.57,212.88,221.44,215,213.55,213.55,204.5,205.61,202.37,199.03,211.37,217.72,226.91,221.68,220.47,207.99,209.63,207.26,207.21,207.21,207.74,214.23,212.92,206.92,207.55,212.73,208.52,208.18,211.37,209.54,201.69,211.62,205.66,197.58,190.71,212.39,203.34,193.61,195.6,204.21,206.34,210.31,210.55,213.99,213.99,217.33,215.59,214.18,225.22,232.24,235.14,236.25,230.49,237.71,251.84,260.12,261.23,267.28,264.23,287.37,287.66,289.35,284.8,293.22,291.09,295.98,295.6,285.19,262.39,268.93,253.63,249.23,252.37,252.37,242.3,249.52,258.42,241.24,234.56,232.14,244.34,244.34,254.55,252.81,250,252.95,261.42,248.89,245.01,237.27,228.03,230.4,242.69,230.01,222.56,226.48,222.12,225.65,230.3,234.66,235.09,246.9,254.89,250.82,256.53,261.42,273.48,264.76,258.42,268.54,285.72,290.27,297.63,296.95,296.95,303.1,302.86,278.75,284.32,286.06,287.56,287.61,288.63,297.14,297.14,293.08,290.66,286.45,281.85,282.91,286.79,285.33,287.71,276.38,257.31,264.23,252.95,257.21,253.82,263.7,249.18,249.18,255.76,257.65,262.88,269.8,262.25,268.39,272.75,271.78,275.7,278.07,272.12,266.31,262.78,257.36,258.42,260.21,261.18,256.58,255.52,253.1,258.47,255.61,254.94,256.73,258.42,252.95,248.64,248.5,245.01,229.86,227.98,228.03,232.67,241.72,243.18,240.56,245.4,252.03,253.34,250.87,255.37,254.21,254.21,251.36,239.79,216.12,217.13,217.33,211.04,202.03,211.13,214.42,210.94,219.41,218.1,222.94,216.55,218.59,216.07,214.67,217.76,218.93,218.54,221.49,218.54,213.75,210.94,208.47,204.6,201.4,203.15,205.57,204.94,209.15,204.99,199.9,195.79,192.45,187.22,171.49,178.03,171.35,167.76,174.3,182.58,194.19,195.16,193.22,192.64,198.11,195.74,189.3,181.22,183.2,184.08,193.18,190.9,178.27,174.83,176.09,176.09,176.19,177.01,179.09,187.37,183.49,186.64,193.76,178.51,178.51,182.33,170.91,168.44,170.43,174.39,169.51,165.54,163.99,165.1,152.03,151.4,146.76,140.46,140.46,149.52,154.55,152.81,153.58,158.52,150.05,158.28,164.57,163.31,171.54,173.81,174.3,167.81,164.52,162.54,163.99,173.09,173.09,163.94,165.73,177.11,188.58,184.32,180.98,185.09,185,191.67,191.05,190.56,200.97,190.61,186.74,186.74,195.55,201.74,204.4,203.24,203.24,203.1,204.31,201.02,206.05,206.92,207.94,200,197.87,201.26,198.74,193.56,183.59,183.11,187.08,188.92,189.98,187.95,185.91,191.38,191.72,195.4,194.24,212.92,201.45,196.27,195.16,189.88,190.42,200.05,204.5,205.42,212.49,207.6,209.68,207.65,201.94,204.11,204.65,203.34,202.42,206.97,208.86,210.07,210.07,210.07,207.02,208.28,206.92,203.78,203.82,203.58,202.81,206,209.73,203.92,194.87,192.4,190.08,188.48,180.93,186.4,185.91,180.59,174.54,167.57,172.51,168.1,163.7,164.57,164.57,159.44,161.13,161.28,157.84,158.23,166.94,161.37,162,164.52,169.12,168.64,159.54,161.57,158.08,156.97,165.97,164.28,165.3,160.94,160.65,158.18,179.28,184.27,186.79,194.14,191.67,191.63,191.63,190.8,195.6,200.15,207.65,210.45,215.44,214.91,208.42,209.92,216.21,220.33,228.41,227.25,232.28,231.22,229.86,226.62,229.72,217.28,211.04,213.36,203,206.29,202.08,206.34,200.97,203.92,213.79,203.49,204.45,210.79,217.86,214.09,213.79,216.75,207.94,210.21,205.42,208.86,216.21,219.12,219.12,217.76,226.57,237.32,237.03,237.8,239.06,244.34,244.14,244.43,242.74,246.08,244.34,241.14,237.95,240.08,234.8,239.45,235.24,209.15,207.41,204.74,203.19,210.36,215.63,213.75,206.39,207.55,209.49,218.3,217.13,224.88,218.59,220.23,210.41,218.88,216.17,216.17,227.98,232.48,235.67,232.87,231.75,230.15,234.17,240.03,235.62,230.78,234.27,228.41,223.91,227.01,224.1,226.52,230.93,231.46,225.46,220.57,220.47,222.02,230.01,226.14,233.11,233.11,229.96,224.54,218.93,224.1,225.65,231.99,224.83,229.72,238.43,246.71,247.82,256.24,256.53,256.73,263.94,266.51,268.15,268.25,268.25,266.75,261.52,257.55,260.31,268.1,263.94,259.29,282.04,278.41,277.4,274.3,278.07,278.41,271.88,279.19,279.09,279.09,285.43,286.4,286.54,279.57,268.2,273.33,267.67,266.36,256.97,260.31,268.64,274.78,284.03,275.31,277.49,277.11,286.88,287.17,283.16,283.16,279.53,290.37,285.58,275.85,266.26,252.18,253.48,244.82,254.4,264.23,250.73,267.62,260.02,249.13,222.51,231.66,211.62,187.85,208.08,166.84,180.93,167.91,175.65,174.78,185.14,209.44,205.71,216.8,210.45,215.49,203.58,193.08,198.89,199.52,224.44,225.27,233.74,223.28,223.28,223.48,230.49,224.73,220.38,221.2,210.07,200.44,212.54,211.86,213.75,219.17,219.31,241.19,231.8,218.1,215.2,219.8,223.04,225.51,233.54,233.3,221.15,210.7,221.35,214.96,222.27,218.39,225.75,218.88,217.52,217.52,221.68,239.35,224.93,231.9,224.3,226.62,236.79,247.92,260.02,259.92,257.26,253.97,234.85,235.67,238.33,246.95,246.66,244.34,246.03,247.58,241.24,233.74,238.09,234.7,237.9,249.37,240.56,241.19,241.19,246.47,237.61,240.61,241.92,245.4,239.4,240.61,244.48,242.5,239.45,247.87,249.37,250,254.79,242.11,249.71,242.45,243.9,245.6,242.3,243.9,248.31,247.1,235.72,235.96,237.9,231.17,234.66,223.33,220.72,218.88,214.91,213.21,208.08,206.49,211.81,218.3,217.62,215.97,221.15,220.28,221.49,231.51,224.25,224.98,224.98,217.96,218.54,217.18,223.09,237.32,237.42,243.03,246.76,245.6,237.9,240.56,241.29,239.45,237.85,240.66,245.45,227.3,231.95,225.31,230.4,229.04,234.32,241.53,241.48,245.3,250.97,249.9,251.4,249.81,254.74,259.1,258.03,263.21,255.81,252.37,251.5,242.01,244.34,243.66,240.61,247.24,251.5,264.18,266.99,270.86,268.2,272.8,272.27,280.4,299.42,300.05,294,299.27,297.19,310.65,309.54,307.02,307.02,310.89,310.21,324.69,334.51,338.33,354.99,351.45,354.26,345.64,345.01,341.38,346.27,354.07,353.29,349.76,345.89,345.93,340.95,338.58,341.63,341.63,342.01,339.84,348.11,363.89,358.42,373.96,373.23,382.91,374.73,380.78,384.61,386.79,393.51,390.71,390.71,413.84,404.16,411.47,398.26,393.42,384.85,363.46,379.43,378.85,389.3,395.06,382.91,393.27,392.55,406.63,403.29,398.6,418.59,425.99,425.99,424.69,416.51,428.56,440.27,417.62,427.06,447.82,426.52,443.03,458.66,440.9,431.32,408.18,430.45,411.67,432.24,413.41,432.28,424.83,430.06,442.55,458.66,434.75,438.09,441.82,413.36,401.74,407.02,425.9,419.12,418.88,426.96,447.29,447.29,453.78,452.52,454.79,461.23,461.28,462.68,446.03,438.87,436.93,438.82,427.93,423.43,433.16,410.02,416.41,425.17,433.01,416.41,426.23,416.6,411.52,408.57,412.15,410.46,416.17,391.34,390.51,371.73,373.62,385.77,389.11,381.8,386.88,392.69,390.71,401.26,393.18,398.06,406.24,407.26,407.26,407.31,408.23,397.05,405.42,406.78,389.79,380.74,383.74,384.03,389.59,397.77,389.59,390.32,372.46,373.04,375.9,382.48,390.03,397.05,403.58,401.4,411.33,387.75,388.82,388.82,392.45,378.61,373.23,381.12,385.09,379.72,379.91,372.31,363.07,360.99,364.91,373.62,365.59,367.57,369.31,359.24,365.68,373.09,375.51,375.8,391.38,396.81,394.43,396.9,388.24,367.42,363.17,340.03,343.27,343.32,342.59,341.82,340.17,339.93,347.24,348.4,358.37,352.23,358.18,354.11,356.73,356.82,358.13,357.26,357.26,356.44,349.81,352.71,355.76,359.87,355.71,357.31,361.23,359.63,350.29,349.18,358.03,358.37,358.42,363.89,353.82,346.76,343.56,343.61,341.82,341.24,338.53,341.43,339.4,335.04,322.94,321.3,328.17,327.59,325.56,327.06,330.45,332.24,326.77,332.82,333.69,330.3,336.79,334.46,342.21,342.5,344.87,349.66,352.95,360.89,365.88,355.32,360.84,374.15,371.64,371.78,365.25,372.8,401.89,405.91,413.41,417.28,417.28,403.78,416.94,406.58,412.15,401.16,395.06,399.08,415.44,416.36,411.08,414.04,408.28,403.15,414.62,400.24,401.74,397.05,438.92,437.27,457.02,457.02,457.07,449.85,465.49,454.45,450.87,463.46,466.31,456.92,462.97,457.16,454.45,455.95,460.36,462.83,471.25,471.25,449.52,435.62,411.76,396.56,401.5,390.71,396.76,381.03,383.69,398.21,394.24,409.05,396.76,392.88,391.43,407.16,426.52,440.56,434.46,434.95,464.67,464.96,453.68,439.5,439.5,438.38,422.6,429.96,436.11,430.11,417.52,451.6,431.66,396.47,366.41,373.48,384.51,366.51,352.47,335.91,353.87,385.62,389.74,384.37,379.24,382.96,366.17,378.56,378.03,386.54,397.14,383.16,377.01,368.73,375.94,361.13,357.12,354.7,349.18,348.64,348.31,350.34,339.45,339.45,344.39,352.03,354.31,343.27,335.96,339.4,324.69,321.73,339.69,330.06,341.72,344.92,356.34,345.06,340.51,328.8,333.54,324.1,327.73,348.11,341.09,360.5,343.9,335.91,333.49,336.83,322.46,328.51,341.72,354.89,354.89,357.41,356,364.81,338.53,341,342.5,332.04,319.55,303.1,284.8,284.12,286.16,266.26,269.85,269.85,274.93,272.7,272.12,282.87,284.51,280.06,271.15,267.57,259.68,259.68,274.59,277.69,284.85,286.25,279.82,286.45,284.9,287.27,297.82,292.59,302.03,306.39,308.03,296.66,291.14,288.77,299.56,300.44,299.42,302.71,302.37,310.99,313.89,302.32,297.43,286.3,297.19,301.65,314.81,313.17,309.1,298.26,304.84,292.88,282.24,280.06,282.24,296.22,278.94,275.94,272.51,273.62,277.4,272.65,272.65,267.33,266.21,268.1,278.03,280.45,259.54,257.07,255.03,255.81,252.18,245.89,242.5,240.37,242.5,236.59,244.82,246.85,242.06,242.5,250.34,261.18,264.91,264.38,256.1,248.69,259.97,255.32,265.54,255.18,258.95,254.36,256.68,259.92,271.3,272.22,270.43,268.39,252.71,261.57,261.86,265.54,258.71,258.86,271.83,273.77,278.27,270.91,291.72,302.61,299.03,305.42,284.95,284.32,283.54,276.67,283.74,285.24,285.24,282.72,269.85,266.8,279.04,268.59,264.67,261.57,259.83,260.5,267.18,265.59,267.91,267.38,264.23,251.89,252.03,250.34,245.3,247.77,239.25,242.98,242.98,242.11,237.75,245.16,241.92,241.92,243.8,262.34,264.81,274.78,272.8,276.91,281.03,277.2,275.56,275.56,275.17,273.52,272.8,282.96,299.23,296.51,297.87,303.97,309.15,298.69,291.87,303,305.76,302.08,290.32,300.73,291.63,291.29,289.55,291,300.44,299.32,290.66,285.62,285.62,278.8,275.8,284.37,281.61,280.25,279.86,277.54,273.14,274.83,275.07,268.93,275.36,269.12,265.88,260.89,262.68,262,273.81,274.25,278.99,283.79,281.56,296.9,296.03,289.4,286.93,307.55,305.37,292.06,288.53,277.2,275.99,283.45,283.45,306.24,307.7,299.9,304.94,303.15,302.71,299.76,293.56,297.48,295.89,288.04,281.41,295.35,299.61,311.52,301.79,299.61,294.82,292.88,296.37,294.63,294.92,290.37,298.21,294.87,312.88,308.47,314.23,327.06,329.96,320.57,319.51,322.02,336.93,357.84,357.84,347,330.11,334.41,334.8,328.03,326.91,324.59,316.17,316.7,326.48,328.51,334.56,333.11,327.49,327.49,323.81,318.49,320.67,315.97,316.8,323.28,324.64,311.37,305.47,309.29,309.29,300.39,296.37,293.56,302.42,307.84,308.76,312.34,310.16,315.39,314.33,314.42,313.12,317.76,316.94,317.91,326.14,344,344.63,345.55,342.5,329.96,334.85,338.38,335.82,327.44,322.85,316.75,311.57,330.49,316.21,310.84,307.65,307.79,309.58,306.92,315.54,308.28,308.42,316.12,322.75,329.57,338.53,340.71,340.71,340.22,340.8,338.19,339.69,338.96,340.32,342.93,347.48,338.24,341.24,342.26,337.27,328.65,333.4,331.95,328.85,330.15,315.59,329.28,328.94,328.32,329.67,334.22,338.63,336.3,334.32,339.84,337.61,335,334.37,333.98,334.66,326.86,325.36,323.72,329.48,321.88,312.34,317.76,319.8,323.67,335.91,340.95,351.31,352.95,352.37,349.85,356.1,364.76,361.96,373.52,373.38,371.1,375.41,380.54,371.3,373.18,373.18,372.07,375.17,368.44,371.2,368.44,367.52,359.58,356.68,353.97,356.49,362.83,376.52,378.32,386.21,397.82,394.05,394.77,397.73,380.88,413.75,418.64,418.64,421.39,419.46,416.26,413.07,398.55,398.16,400.34,403.92,411.18,403.34,398.74,403.63,398.79,398.79,409.54,403.1,410.55,423.57,431.95,423.67,426.33,431.75,426.19,431.12,417.04,415.05,414.38,418.59,421.01,409.49,412.25,410.84,414.13,414.81,394.63,396.08,395.11,384.8,384.8,390.66,394.43,415.83,416.26,433.01,444.58,434.22,438.58,460.55,463.55,457.26,462.54,479.09,472.51,457.45,471.54,455.76,442.55,451.36,453.92,454.99,465.88,531.7,533.45,566.94,575.02,577.2,570.62,570.62,601.65,594.14,619.6,600.63,598.16,595.11,593.56,591.48,617.18,593.03,587.46,589.4,563.07,541.77,516.8,528.17,544.34,541.05,540.08,555.86,553.53,546.76,530.98,543.71,555.18,581.46,577.01,577.54,570.23,586.83,595.35,604.11,618.64,619.02,606.44,624.39,617.13,611.23,611.18,626.77,626.77,642.16,636.88,611.28,605.03,620.38,612.97,647.19,629.57,633.79,652.57,653.78,681.27,692.84,684.22,715.54,742.74,742.74,697.92,675.41,672.85,683.06,689.06,640.03,636.64,636.59,641.77,662.25,662.25,636.98,632.58,634.75,660.16,630.35,646.42,633.45,617.09,578.41,568.49,553.05,557.99,553,533.79,520.09,529.57,522.02,496.42,531.56,491.34,448.69,437.66,430.78,420.14,445.64,450.53,458.08,471.64,486.01,517.67,522.7,525.8,522.7,524.35,504.65,497.82,478.75,473.67,459.15,462.58,465.83,465.83,428.75,432.19,432.67,418.1,417.57,420.38,438.77,422.12,441.53,421.97,429.48,422.8,431.99,439.98,452.9,454.99,463.55,531.85,520.33,501.98,485.53,483.3,492.84,494.92,498.11,496.32,492.26,511.57,517.52,524.39,504.94,528.75,542.35,538,527.98,521.88,508.47,517.18,522.31,514.96,523.62,503.78,482.33,482.72,492.4,510.6,541.29,548.94,541.63,525.9,503.87,483.64,480.06,466.31,471.97,473.04,476.14,497.39,496.81,505.71,492.74,475.31,475.31,474.1,477.01,483.25,499.52,488.24,489.69,497.68,474.83,494,475.51,496.13,524.01,525.65,502.9,421.54,436.21,434.27,432.14,432.14,434.75,428.99,412.92,407.36,422.7,435,480.45,493.27,481.17,481.17,480.83,460.12,471.25,499.47,496.61,511.86,511.86,529.43,528.7,507.45,499.47,441,427.15,430.83,447.73,441.63,435.24,438.82,453.05,457.6,446.76,464.33,455.37,443.76,463.02,481.7,481.7,516.89,505.13,499.42,478.41,461.81,451.21,472.94,444.43,453.19,438.24,441.43,456.63,432.09,449.95,421.49,431.03,462.92,459.24,487.85,499.08,492.35,494,498.55,458.47,469.22,455.86,445.93,441.24,428.07,420.57,429.38,428.85,359.83,313.26,330.93,317.23,376.91,339.06,336.64,343.76,343.85,335.58,333.01,333.01,323.04,339.84,353,374.73,386.16,380.25,372.12,372.46,376.43,390.71,389.25,389.69,399.9,412.15,415.59,446.71,469.17,461.37,462,474.35,477.49,474.83,463.89,459,451.94,451.94,466.51,465.54,468.54,457.21,475.22,494.92,499.76,514.47,525.46,537.03,552.47,561.62,562.34,559.54,580.06,582.48,589.64,589.64,598.26,590.9,619.12,615.92,609.87,603.87,596.56,585.14,589.25,591.92,591.92,580.45,602.23,591.67,595.89,602.76,574.1,581.36,563.55,548.21,553.68,548.06,528.65,531.61,540.8,538.53,538.48,541.92,555.37,528.27,507.65,521.64,527.88,526.52,541.48,575.46,598.84,618.34,601.5,606.44,585.04,598.02,590.76,567.33,560.45,569.6,563.5,563.89,569.94,590.51,576.04,576.04,573.48,574.64,601.21,635.87,636.3,654.6,677.64,728.8,761.04,763.65,768.73,774.39,817.47,787.66,796.81,805.47,782.72,759.1,761.23,793.32,809.87,881.66,889.4,909.15,924.3,898.79,951.31,930.93,878.99,933.06,905.42,929.04,980.3,979.57,1000.82,979.14,960.65,1000.53,1060.12,1065.34,1074.1,1096.95,1084.27,1083.11,1136.01,1055.32,1149.56,1153.58,1151.6,1226.04,1167.04,1185.38,1146.9,1194.72,1171.1,1106,1093.51,974.69,1003.73,1083.88,1086.79,1114.52,1114.52,1144.63,1163.89,1159.2,1133.4,1097.05,1148.21,1195.16,1221.78,1276.43,1251.02,1167.18,1149.56,1125.41,1091.58,1203.05,1287.12,1338.77,1337.22,1387.61,1387.61,1378.46,1424.83,1416.41,1381.46,1526.72,1510.89,1662.29,1643.51,1582.87,1670.33,1674.1,1636.64,1613.5,1629.38,1755.81,1755.81,1766.7,1883.4,1924.39,1934.41,1883.3,1985.67,2106.87,2109.34,2008.13,2119.07,2030.2,1836.4,1853.29,1910.41,1856.24,1806.63,1986.16,2003.73,1992.55,1992.55,1935.04,2037.51,2020.09,2072.46,2037.61,2023.28,2076.48,2011.42,1995.98,1997.43,1837.75,1939.84,1921.83,1792.35,1884.41,1951.16,2026.57,1962,2062.58,2138.43,2234.7,2234.9,2150.39,2046.95,1957.16,1914.47,1849.42,1720.52,1729.04,1557.6,1635.24,1780.49,1772.7,1772.7,1828.46,1827.59,1968.68,2040.22,2035.77,2064.67,2253.92,2208.28,2213.12,2202.66,2170.47,2175.12,2359.54,2331.66,2404.26,2539.01,2440.9,2509.49,2503.19,2624.44,2790.17,3098.74,3226.48,3129.86,3614.76,3849.61,3710.46,3889.79,3756.1,3507.55,3298.84,3382.09,3543.03,3688.77,3635.04,3635.04,4336.3,4493.76,4470.09,4699.9,5012.1,5150.53,5225.41,4820.91,4182.04,4594.77,4529.96,4316.94,4820.28,4751.26,5266.17,4940.76,5049.32,5488.82,5488.82,5863.41,5090.85,5075.07,5873.96,5480.78,5543.47,5587.08,4996.52,4721.97,4721.97,4766.46,4542.01,4592.45,4799.81,4740.08,4535.33,4758.57,4376.96,4129.72,4109.15,4189.06,4699.03,4644.14,4792.88,4457.65,4357.21,3971.59,3576.96,4233.59,3983.69,4015,4320.76,4323.28,4266.55,4247.68,4167.47,4203.87,4410.89,4597.43,4703.1,4897.14,4553.53,4535.87,4716.02,4679.48,4406.73,4515.83,4542.11,4527.54,4515.3,4640.51,4518.1,4627.69,4637.75,4920.57,4920.57,4841.53,4974.69,4730.93,4720.52,4472.56,4489.84,4484.75,4731.36,4916.75,5053.05,5305.71,5188.19,5230.06,5238.53,5101.55,5155.28,5155.42,5311.67,5202.76,5149.85,5060.79,5266.21,5013.75,4980.64,4787.22,4613.7,4424.64,4507.45,4253.82,4379.96,4337.22,4422.41,4145.64,4247.58,4374.15,4495.45,4759.1,4522.12,4282.38,4034.8,4138.92,3849.13,3177.11,3339.79,3548.64,3509.73,3926.91,3864.67,3767.23,3480.25,3448.31,3413.7,3341.92,2877.59,3425.46,3048.35,2910.21,2910.21,3131.41,3342.01,3541.05,3482.62,3683.93,3519.26,3282.28,3282.28],"브로드컴":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,104.91,104.36,105.11,104.05,105.45,104.52,105.71,106.65,106.78,105.79,106.58,106.58,106.8,105.55,105.37,103.55,103.55,104.47,103.73,102.09,103.44,103.67,105.78,105.1,104.77,105.71,105.71,104.92,108.38,108.7,111.93,111.89,115.84,118.61,119.6,120.5,119.04,116.86,119.32,119.53,120.77,121,120.62,121.19,120.29,120.39,121.09,120.28,120.67,121.95,123.26,123.26,124.63,125.45,123.36,123.23,124.94,123.56,126.03,127.29,127.89,127.67,128.43,128.66,130.05,132.59,132.65,131.42,132.35,130.26,129.56,129.6,126.54,127.36,127.03,128.27,128.32,129.43,129.64,128.9,128.26,128.17,128.26,127.19,127.41,127.85,127.71,127.44,122.55,123.79,123.79,125.28,124.83,125.14,127.82,127.5,129.6,130.75,129.86,130.68,129.35,129.65,132.07,131.74,130.87,132.65,131.85,133.83,135.51,135.37,138.22,140.02,140.99,135.42,139.22,137.13,139.64,138.56,140.35,141.09,141.3,141.3,140.48,140.28,137.42,149.1,147.74,148.71,148.95,149.35,142.55,142.15,142.31,140.91,139.41,138.39,141.26,140.58,143.59,142.96,143.67,142.2,137.85,141.2,137.1,136.52,134.59,134.59,135.67,137.68,140.37,141.63,141.11,144.35,144.87,146.62,145.87,146.96,149.02,148.46,148.27,148.22,148.97,150.55,147,146.66,144.49,145.5,148.42,146.62,145.96,147.88,147.24,145.96,141.01,143.03,146.98,148.61,148.45,144.66,146.08,146.22,149.49,150.5,149.41,143.86,142.49,141.6,144.12,147.66,148.05,148.05,145.89,146.08,144.43,143,145.12,144.77,144.24,144.66,146.77,146.34,146.31,142.29,140.81,140.14,137.96,138.99,140.93,142.31,142.08,140.86,140.3,141.76,142.74,143.95,144.35,144.1,146.68,145.71,145.25,144.5,142.12,142.93,143.1,143.07,143.09,145.09,144,142.79,148.15,153.03,154.6,151.89,152.01,160.29,162.57,158.94,159.57,155.61,155.21,155.24,154.21,155.59,159.4,159.25,161.02,162.02,161.31,161.31,165.42,166.73,162.5,159.04,162.81,159.08,154.42,153.27,154.58,154.58,152.25,152.28,151.54,153.49,151.92,155.66,154.88,154.47,155.61,153.2,153.68,153.68,151.19,151.79,152.55,150.49,156.41,158.12,158.17,159.11,159.49,157.28,153.96,154.36,154.82,154.82,154.21,155.71,158.05,156.05,153.54,154,150.47,144.86,146.91,143.79,141.16,145.29,139.88,137.94,133.62,140.81,139.05,134.48,137.95,143.17,144.02,145.08,147.52,145.8,145.8,146.22,145.64,146.07,148.62,148.18,147.51,144.37,142.53,146.96,144.68,147.01,144.72,144.66,148.66,153.97,153.02,152.65,156.85,149.3,143.49,141.97,144.1,142.68,142.04,145.12,143.15,138.64,138.04,138.04,133.37,138.7,138.83,138.43,134.07,137.51,140.44,140.78,140.26,144.65,146.08,147.47,146.21,142.26,138.9,136.75,133.79,134.15,134.98,136.36,134.39,134.95,133.99,131.95,135.04,138.23,139.92,139.45,142.65,142.57,143.38,141.51,140.89,140.27,138.24,140.03,139.7,140.92,142.66,146.46,146.46,146.27,146.1,147.66,150.16,151.35,151.87,154.37,155.05,151.12,152.79,153.14,154.4,157.26,158.3,154.94,152.86,153.02,152.1,152.14,147.86,147.35,144.75,143.46,142.14,141.79,140.17,140.17,143.75,145.09,144.94,146.78,142.6,123,118.6,119.06,122.03,122.3,123.23,123.21,126.95,127.32,132.37,130.74,129.49,131.91,129.91,127,126.74,127.59,127.09,129.06,128.56,126.87,124.32,123.65,121.43,121.01,122.25,122.59,121.09,123.31,121.57,120.43,122.43,124.76,125.61,125.94,126.91,128.31,128.31,128.54,129.71,126.51,136.24,140.95,136.23,134.67,137.91,138.45,137.56,140.43,141.64,143.48,145.33,146.13,145.07,143.77,144.37,144.53,146.16,145.33,146.11,145.38,143.07,141.39,143.34,135.8,134.09,136.46,136.18,139.61,138.93,133.57,133.72,133.92,134.17,128.12,130.19,124.86,123.89,129.47,130.92,134.66,129.32,128.93,133.71,137.31,140.74,140,131,131.7,132.51,138.45,139.19,134.22,133.39,134.73,134.73,134.67,137.84,138.15,137.79,138.12,139.07,141.8,135.93,135.93,133.11,133.89,140.15,144.6,149.36,151.31,149.28,148.87,146.25,142.87,141.7,143.47,136.96,136.96,145.36,146.95,148.55,148.95,148.5,135.29,136.62,139.41,138.29,144.27,146.17,146.78,146.96,150.25,147.44,149.57,152.79,152.79,151.3,150.85,154.38,156.96,156.77,156.01,158.64,157.14,156.29,159.4,158.16,161.8,157.63,160.54,161.51,163.66,164.79,164.9,165.15,165.15,164.99,166.02,164.57,161.97,163.2,161.09,159.04,161.3,159.77,161.03,162.27,158.95,155.53,154.76,157.61,157.95,158.87,157.11,170.05,172.13,175.33,170.48,173.86,171.43,171.14,174,173.38,175.19,176.15,179.13,177.52,178.2,176.91,178.24,178.36,177.76,180.14,181.25,185.71,185.34,186.57,187.76,186.64,186.64,184.52,184.9,184.13,182.66,181.83,183.19,186.52,186.81,185,184.94,182.51,180.01,177.72,178.11,178.06,171.86,176.91,178.3,174.15,169.81,159.68,161.29,157.71,152.36,149.93,149.93,149.07,148.86,150.33,147.41,148.31,155.64,155.66,159.8,161.02,164.14,166.06,163.86,164.96,155.78,155.8,162.88,162.55,163.46,160.5,163.55,161.98,164.86,167.37,168.63,175.94,173,166.89,166.89,165.58,161.07,161.4,160.8,161.71,167.18,168.91,166.44,167,169.75,169.88,173.48,176.19,177.95,175.97,176.28,176.76,175.48,169.87,167.15,163.16,156.79,156.08,158.19,158.74,161.52,161.47,166.19,159.08,157.37,160.38,163.31,164.24,168.41,168.48,159.41,162.39,161.43,161.71,165.99,165.57,165.57,160.54,165.79,170.48,171,171.41,172.48,174.57,176.08,170.07,169.09,169.19,168.55,170.25,166.52,167.22,165.37,161.54,162.21,160.59,161.72,161,158.2,160.76,164.86,161.72,158.36,160.01,160.77,164.55,164.99,170.07,168.99,169.54,167.96,169.63,168.39,164.21,165.37,169.77,170.79,168.8,170.02,171.55,173.74,178.67,183.96,183.45,182.61,183.59,183.21,184.83,183.74,180.99,183.3,182.22,186.11,182.57,184.67,184.48,187.23,185.27,186.54,186.54,185.23,182.02,179.56,181.43,182.29,185.14,184.16,184.56,187.29,192.02,184.77,189.29,189.68,191.81,189.85,186.87,187.18,187.75,187.75,186.27,185.42,183.62,185.12,188.85,184.05,183.77,183.14,180.86,179.4,175.28,176.43,180.53,177.58,179.87,180.89,180.89,180.46,183.33,187.25,189.8,181.03,186.46,185.99,184.64,178.76,178.8,182.53,185.92,187.27,184.66,184.05,187.55,190.21,189.78,186.15,186.15,182.03,184.93,181.15,178.37,170.82,165.59,167.47,160.48,159.7,166.93,160.65,167.21,160.53,157.84,145.11,154,144.09,128.16,137.2,109.88,116.87,98.34,113.91,112.6,113.33,124.63,127.44,142.45,135.14,140.65,138.89,131,138.87,137.23,147.88,148.36,152.95,148.97,148.97,152.26,156.77,150.81,151.3,155.75,151.3,145.07,152.29,151.68,155.12,157.25,155.08,161.69,159.11,152.13,153.63,155.16,154.75,156.84,161.11,161.33,157.25,154.15,156.17,152.55,160.23,159.31,163.25,160.97,162.06,162.06,165.2,168.47,165.86,170.62,169.87,174.6,181.32,180.94,185.74,186,184.71,184.55,172.08,175.88,178.13,182.02,183.61,186.7,177.36,183.67,182.36,179.82,180.92,180.08,181.47,184.88,183.19,184.8,184.8,186.74,183.42,187.2,188.33,187.12,182.36,184.57,183.81,182.38,183.18,185.77,184.14,183.82,181.4,179.13,183.16,180.04,180.92,182.82,185.55,188.17,192.37,193.04,192.82,190.93,191.76,189.81,195.44,192.97,192.03,193.5,192.51,192.85,192.62,193.32,195.65,196.91,198.97,198.66,201.99,203.36,210.61,219.68,206.25,212.61,212.61,205.34,210.9,209.17,210.71,212.17,214.93,215.01,214.35,210.73,206.07,211.82,205.96,206.5,209.01,215.16,213.38,213.41,215.92,209.03,214.46,213.22,214.83,218.69,220.67,224.02,223.47,222.78,222.56,221.81,220.12,220.84,217.94,218.72,218.34,212.66,210.65,203.39,207.96,204.81,205.76,207.23,213.6,223.11,222.96,219.99,212.72,220.21,216.86,218.79,223.07,222.95,222.96,225.14,224.55,226.7,229.76,228.94,228.94,231.36,235.24,236.99,236.5,234.2,241.16,246.55,248.03,243.82,240.2,237.72,241.23,244.89,248.9,249.6,254.56,251.23,253.71,249.23,252.74,252.74,252.99,251.33,254.72,256.49,249.09,250.78,249.23,259.73,261.05,261.12,263.25,264.31,264.82,261.17,261.17,269.04,270.56,273.46,272.4,272.27,271.73,260.5,264.62,263.9,273.41,279.35,272.5,275.69,272.98,276.9,278.03,275.35,280.24,284.88,284.88,286.53,282.63,283.09,287.01,279.05,276.43,281.69,267.8,275.24,286.79,281.48,271.26,259.85,263.69,246.76,259.86,256.34,265.77,264.29,275.77,280.11,283.28,271.89,277.93,278.41,271.84,267.86,270.46,282.37,276.86,267.21,271.61,278.81,278.81,286.15,283.45,282.62,284.39,284.16,283.33,284.08,279.6,281.18,280.47,270.63,267.86,269.34,266.6,273.05,276.4,273.18,268.99,273.15,267.24,263.69,260.41,259.99,262.77,265.12,255.46,257.79,247.43,252.24,258.7,257.71,254.08,258.75,266.53,264.33,268.99,269.19,269.75,273.96,276.69,276.69,274.33,277.51,272.27,278.25,271.68,271.53,271.77,274.54,275.73,278.74,275.75,272.83,276.01,271.51,272.16,272.07,273.36,275.36,270.75,276.96,279.51,279.33,275.11,274.25,274.25,277.24,275.05,275.61,281.28,284.55,283.53,282.11,279.62,274.19,272.78,274.49,280.6,279.03,283.02,282.49,278.46,279.8,283.59,284.34,283.92,285.16,285.75,285.67,284.36,283.92,282.5,283.26,283.67,284.79,285.95,280.41,274.72,277.39,278.35,282.61,282.02,283.18,284.54,290.52,292.24,291.26,288.89,288.15,291.54,291.54,290.9,289.6,289.08,291.81,292.29,293.99,298.6,297.2,296.41,289.86,287.62,293.24,295.41,295.78,295.74,287.63,286.73,284.07,285.48,278.81,284.35,286.32,289.33,288.71,288.41,284.27,284.11,291.49,294.8,294.86,298.98,298.39,301.18,301.92,305.82,312.74,306.43,310.22,311.45,309.33,314.61,317.71,321.38,327.41,327.43,326.75,321.46,325.35,329.93,331.42,333.18,333.69,336.72,333.15,324.11,325.18,327.3,327.3,320.19,330.58,324.34,324.97,323.62,326.94,330.96,345.85,344.77,341.76,370.03,364.16,360.21,374.82,363.59,371.95,377.85,378.56,383.81,389.43,389.43,394.99,391.89,394.01,389.6,389.79,388.57,393.02,376.66,373.17,362.69,363.87,364.39,364.36,349.83,349.35,349.35,338.46,330.37,320.85,312.36,317.25,312.89,326.35,317.68,328.1,343.2,347.21,353.48,340.26,345.71,344.23,351.6,358.12,346.41,335.9,338.93,353.1,349.84,339.17,339.75,339.75,338.27,331.08,339.76,344.45,344.12,333.97,343.14,338.94,349.12,334.31,337.39,349.73,344.29,338.5,332.61,347.23,355.64,353.04,357.57,352.23,358.12,351.11,366.96,368.39,370.73,375.77,369.69,368.86,367.28,371.89,359.74,352.64,353.26,343.86,340.11,342.73,347.1,336.15,336.15,343.57,350.08,350.14,347.21,343.83,344.37,328.08,327.77,339.14,324.76,337.62,340.44,353.62,339.75,339.82,329.75,340.57,332.21,334.82,344.58,341.32,356.25,334.23,319.96,318.19,308.34,307.07,311.42,322.57,341.68,341.68,339.83,336.02,337.85,329.99,328.76,335.65,331.18,325.83,317.07,303.22,304.71,308.54,291.24,292.1,292.1,295.1,290.61,290.89,298.22,296.24,291.99,287.28,284.58,279.91,279.91,279.01,282.71,292.04,292.13,282.85,281.98,282.19,283.9,289.65,287.66,298.17,299.79,303.25,300.23,300.57,299.39,309.17,312.58,313.68,314.2,311.18,320.27,323.82,323.03,319.57,312.11,322.42,319.51,327,327.43,323.15,315.5,327.13,321.26,309.74,310.34,310.96,322.26,305.11,301.2,296.64,292.37,288.21,293.02,293.02,291.84,295.9,299.88,306.02,309.92,295.03,299.19,292.98,294.36,293.97,288.83,282.43,279.78,274.55,270.79,272.25,272.95,263.68,260.1,267.58,281.1,283.99,280.89,269.74,256.4,252.33,252.22,256.56,250.19,255.03,254.72,254.99,252.06,263.45,267.42,269.5,270.15,266.77,277.02,275.39,274.09,267.14,260.16,272.57,278.38,282.41,275.01,296.74,303.49,300.64,307.2,299.77,299.99,301.77,303.11,310.5,312.6,312.6,310.42,305.9,305.42,322.79,322.62,316.79,310.84,308.02,303.73,311.1,319.09,326.07,334.51,336.5,326.87,325.65,321.97,318.68,328.76,323.99,323.61,323.61,324.26,319.19,326.76,327.53,327.53,324.22,328.18,325.12,344.7,337.94,336.79,338.67,340.89,339.17,339.17,339.31,336.41,329.93,334.36,340.71,342.7,343.08,350.64,346.2,340.61,342.69,353.08,354.85,350.08,352.23,359.94,352.47,351.13,347.52,352.13,352.83,355.98,351.79,348.89,348.89,340.66,337.51,341.98,338.44,342.95,348.13,347.71,350.68,370.66,370.76,366.21,370.37,364.67,360.16,361.12,370.49,366.73,372.85,369.62,377.08,373,369.59,374.45,372.66,367.2,365.94,366.41,371.24,375.81,376.35,371.63,368.47,364.74,364.74,367.52,364.11,361.26,365.67,362.92,367.5,370.41,371.68,370.82,370.75,371.71,364.37,360.96,362.26,367,373.7,358.7,359.21,357.42,369.12,368.5,362.32,366.86,367.68,369.72,374.79,375.75,385.14,397.11,399.65,397.38,402.14,398.06,426.92,476.09,476.09,470.59,473.29,462.74,475.66,469.98,462.77,464.31,471.09,471.34,501.06,498.58,519.11,517.5,508.53,508.53,508.48,496.55,493.49,481.61,481.3,496.98,496.71,505.28,508.13,513.41,513.41,504.87,496.75,496.02,514.16,516.7,521.32,521.56,520.52,533.27,529.22,528.01,520.38,525.31,528.14,537.75,523.16,523.42,527.09,526.42,538.93,522.7,518.41,516.46,525.49,517.35,498.35,493.76,486.06,500.32,493.54,487.96,484.51,483.77,506.79,501.31,513.49,500.53,498.99,504.41,521.31,522.69,540.62,511.11,511.11,510.91,510.97,502.04,502.34,503.27,494.71,499.64,510.6,498.9,497.92,497.45,486.54,473.53,485.67,488.48,478.11,478.48,487.38,486.54,489.1,477.32,482.58,482.61,495.14,501.36,502.85,512.31,530.49,517.36,528.72,518.07,519.61,508.37,500.05,505.08,516.14,497.7,484.3,491.1,492.79,492.87,499.64,510.4,517.06,515.98,525.93,533.73,533.88,560.9,554.7,569.95,571.38,562.09,572.74,583.28,574.78,569.39,569.39,573.41,556.64,554.36,551.13,542.28,544.78,541.25,534.9,529.34,540.25,553.16,602.92,628.13,638.33,648.17,661.79,671.9,667.55,650.45,660.35,657.24,657.24,663.05,659.7,657.5,653.89,635.8,620.1,614.5,614.66,629.64,634.11,632.99,644.36,648.87,648.87,653.13,646.52,670.09,709.51,714.96,718.36,734.5,720.52,705.81,713.36,707.73,691.23,702.95,717.2,728.19,716.21,736.37,746.74,751.82,741.02,733.2,739.39,741.06,729.59,729.59,718.5,719.03,764.4,759.4,766.87,759.32,755.33,761.81,819.62,821.43,786.57,790.81,824.21,766.63,757.5,756.77,736.85,739.42,723.74,724.76,725.21,747.47,789.64,792.85,791.74,779.97,772.5,776.41,776.41,790.97,784.23,798.55,771.78,784.62,782.67,781.49,774.63,809.83,787.34,767.79,778.55,751.35,737.5,705.71,717.27,731.76,736.23,758.26,787.34,784.15,761.68,728.05,725.54,748.7,767.56,763.35,776.39,764.85,780.74,783.5,808.41,841.29,827.21,817.35,828.32,819.64,815.56,816.17,824.7,824.7,827.4,814.64,799.06,778.25,774.35,779.58,827.77,820.85,823.99,843.81,855.85,876.05,983.53,1016.37,1071.33,1055.9,1055.9,1016.09,971.61,932.7,926.01,932.58,929.45,940.5,961.16,970.93,1012.96,1012.96,997.78,1022.71,1015.35,1022.02,999.33,996.23,1004.16,992.21,913.71,940.31,921.74,943.47,959.35,886.53,874.35,888.23,879.97,840.72,941.25,861.23,842.48,832.29,843.07,798.25,853.73,868.49,870.6,914.77,923.73,973.17,970.77,982.43,972.12,971.12,950.97,974.52,935.04,945.4,926.6,919.28,953.78,953.78,895.03,902.82,895.2,802.53,824.91,868.2,927.13,963.97,982.31,960.81,951.73,947.04,980.73,1002.28,1013.06,1024.19,1028.18,1043.23,1011.6,1010.49,981.02,999.71,1006.91,1034.74,1025.6,1058.7,1089.27,1087.75,1063.09,1067.95,1030.87,1035.79,1063.38,1053.78,1054.36,1050.79,1016.4,1003.75,1013.41,1007.67,1049.97,1034.74,994.49,989.51,987.35,1018.69,1051.78,1076.74,1075.74,1048.03,1032.28,1016.81,998.07,965.61,970.48,968.6,956.3,960.34,962.04,965.5,965.03,935.33,935.33,949.45,975.4,985,999.12,998.59,1051.67,1048.21,1006.44,1073.17,1058.29,1316.85,1464.47,1407.24,1309.94,1278.89,1293.36,1361.08,1404.02,1404.02,1437.29,1416.14,1380,1358.09,1358.91,1362.25,1384.86,1339.35,1343.27,1343.27,1313.98,1319.72,1316.27,1335.6,1343.86,1390.9,1390.9,1407.71,1411.22,1407.53,1433.43,1184.05,1214.69,1208.78,1263.31,1296.17,1275.44,1302.97,1359.03,1355.28,1317.26,1376.84,1376.84,1384.51,1381.29,1365.12,1365.12,1338.7,1339.87,1328.22,1280.89,1218.03,1186.46,1247.38,1158.69,1168.24,1097.59,1098.24,1122.25,1051.2,1142.05,1080.49,1113.53,1137.78,1120.97,1145.45,1139.36,1105.21,1145.63,1116.16,1122.72,1120.32,1102.81,1050.14,1007.5,990.69,980.79,987.17,1008.08,902.17,856.95,902.93,914.01,1084.59,1009.31,1065.78,1044.81,1048.27,1022.85,1001.64,1001.64,973.64,993.38,1036.32,1102.16,1126.53,1127.47,1119.85,1127.47,1155.94,1192.9,1175.8,1172.1,1199.75,1217.09,1219.61,1297.99,1361.49,1359.73,1362.78,1339.17,1351,1357.16,1345.73,1350.42,1339.82,1339.82,1380.41,1402.55,1417.43,1418.02,1456.92,1504.6,1529.38,1522.64,1446.49,1430.96,1433.02,1481.52,1500.03,1456.86,1476.77,1460.78,1471.85,1471.85,1464.41,1486.56,1545.14,1550.29,1582.63,1577.82,1614.73,1550.82,1581.04,1611.97,1611.97,1606.12,1592.17,1627.91,1613.26,1607.29,1614.43,1645.72,1644.95,1677.99,1659.77,1688.3,1631.95,1661.82,1691.23,1699.84,1723.98,1742.25,1772.71,1720.46,1690.82,1744.01,1715.95,1767.15,1779.39,1786.48,1780.21,1832.52,1810.61,1823.15,1794.51,1791.11,1727.55,1705.64,1696.44,1722.22,1723.57,1745.71,1758.83,1808.04,1742.08,1742.08,1747.06,1771.37,1793.1,1961.75,2024.78,1972.18,2164.9,2106.67,2108.08,2132.8,2108.84,2027.83,2023.02,2020.62,1984.59,1985.47,1987.64,1968.84,1959.64,1920.8,1932.58,1952.96,1981.02,1982.13,1965.26,1970.65,2023.9,2021.09,1901.65,2089.51,2015.88,2058.05,2074.57,2046.34,2045.81,2007.26,1993.44,2016.81,2074.45,2120.85,2184.82,2261.03,2205.32,2165.25,2123.78,2061.63,2102.86,2083.01,2046.92,2099.41,2061.74,2080.84,1991.56,2006.09,2007.21,1994.61,2076.15,2031.63,1992.85,2214.05,2255.46,2328.92,2328.92,2360.49,2261.61,2235.19,2229.57,2232.03,2285.98,2349.6,2380,2419.13,2380.47,2108.43,1990.57,1999.3,1909.79,1932.4,1993.79,2000.18,2046.28,2051.55,2051.55,2062.74,2046.69,2049.38,2027.42,2036.32,2011.72,2013.77,2012.18,1947.63,2020.8,2063.21,2077.27,1991.04,2009.37,2060.28,2060.28,1948.33,1926.07,1906.68,1874.82,1902.93,1949.45,1952.08,1937.38,1940.72,1939.61,1876.46,1804.52,1818.93,1950.21,2014.76,1994.26,2007.85,1939.96,1904.81,1904.81,1947.98,1953.66,1956.48,1948.63,1935.09,1906.68,1946.63,1884.48,1871.89,1867.61,1838.44,1860.06,1949.33,1935.91,2025.36,2006.8,2000.88,1968.07,1887.18,1903.35,1882.2,1850.68,1873.59,1818.93,1889.23,1864.51,1867.55,1812.55,1761.35,1718.76,1813.07,1836.39,1842.6,1842.6,1841.9,1956.36,2053.95,2079.02,2176.5,2224.53,2230.57,2323.94,2334.19,2381.47,2340.99,2355.87,2475.84,2459.96,2476.48,2449.77,2342.16,2375.08,2445.26,2467.81,2439.81,2503.43,2492.18,2416.73,2518.89,2509.69,2456.21,2441.51,2576.24,2490.72,2464.47,2408,2447.19,2428.5,2425.99,2425.99,2472.09,2471.21,2498.86,2617.13,2694.45,2820.98,2807.28,2453.93,2259.56,2323.24,2297.23,2179.72,2258.63,2238.12,2307.66,2206.72,2301.56,2409.64,2409.64,2297.05,2226.88,2238.12,2219.61,2138.25,2181.77,2212.82,2163.55,2111.48,2111.48,2190.26,2171.99,2276.9,2349.66,2342.98,2249.72,2279.36,2309.65,2193.49,2172.28,2215.22,2264.07,2324.47,2299.05,2237.24,2244.86,2231.33,2169.29,2271.92,2280.36,2297.64,2449.53,2450.24,2463.65,2505.77,2474.37,2437.35,2437.17,2447.54,2302.09,2298.81,2226,2123.37,2132.45,2158.34,2101.58,2089.74,2083.01,2176.44,2160.33,2169.41,2165.54,2151.25,2092.2,2096.54,2096.54,2158.98,2134.5,2113.7,2120.5,2019.33,1987.41,1988.81,2034.44,2094.84,2124.42,2135.43,2079.49,2052.37,2066.72,2047.74,2080.14,2057.23,2013,2080.37,2123.54,2201.45,2205.55,2109.66,2117.86,2077.97,2093.08,2028.29,2017.05,1925.78,1959.99,1958.7,1978.79,1893.5,1884.37,1928.24,2005.33,2060.86,2020.97,1910.14,1887.59,1945.58,1906.63,1707.75,1720.4,1871.48,1944.7,2022.26,2134.38,2032.75,1953.02,2001.05,2073.99,2030.64,1783.2,1836.74,1763.69,1762.4,1762.4,1829.65,1899.71,2002.58,1993.79,2015.58,1858,1817.23,1817.23],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.44,97.88,98.66,99.27,98.27,100.17,100.28,101.23,100.84,101.06,99.55,100.45,100.5,99.89,100.67,100.67,100.84,101.9,101.01,99.33,101.12,103.97,104.02,106.93,108.38,104.64,102.4,103.24,103.18,104.69,103.91,106.31,106.59,110.06,111.45,111.45,111.45,110.22,109.27,109.94,110.22,110.5,108.44,107.26,107.26,107.15,106.03,104.97,105.36,106.2,105.75,107.99,108.77,109.78,109.44,106.76,106.31,107.37,107.37,110.95,110.67,111.96,112.29,112.29,112.29,112.23,113.41,115.53,115.64,116.87,118.44,117.04,118.88,118.6,116.76,115.92,115.08,115.87,116.7,117.26,115.08,115.75,117.54,117.71,116.87,116.2,117.15,116.2,117.04,118.49,117.37,116.09,115.92,114.25,112.51,113.85,115.2,119.27,119.55,122.46,124.64,124.64,125.42,125.42,127.15,127.15,131.34,131.34,127.37,127.09,127.99,128.77,129.55,129.44,128.32,124.92,125.98,125.47,125.36,127.6,128.72,127.43,124.69,124.86,124.8,128.38,128.32,128.32,126.54,126.15,128.77,126.76,126.82,126.7,127.6,127.32,130.06,134.47,132.63,133.97,133.02,134.86,134.92,133.24,133.91,132.79,131.9,131.28,132.91,134.25,133.69,135.92,136.87,139.33,141.23,141.01,141.45,142.01,141.73,143.02,142.68,142.07,139.66,139.22,139.11,133.41,134.64,135.75,136.87,133.46,133.24,132.91,133.3,129.27,128.21,124.64,125.7,125.7,129.05,131.4,131.01,130.84,131.28,132.63,132.74,131.34,128.77,128.72,129.05,129.39,129.83,128.6,130.61,131.28,134.41,137.09,139.11,138.55,138.6,140.5,140.78,146.59,145.59,145.87,147.49,147.49,149.78,149.78,144.36,143.18,143.24,143.24,143.24,143.24,143.24,143.24,143.24,147.49,152.63,153.07,150.84,150.61,153.07,152.96,147.99,150.39,151.68,150.95,150.56,146.37,148.27,150.95,153.85,159.83,159.39,157.49,157.49,156.7,158.55,157.37,157.54,157.49,156.2,154.58,155.81,155.92,154.19,154.41,156.31,154.47,154.92,147.04,148.83,146.93,141.9,142.01,143.41,143.18,139.72,141.73,145.25,144.64,145.53,143.35,142.63,141.4,143.02,144.02,144.02,137.26,138.83,138.83,134.64,137.88,142.35,142.35,142.51,144.19,142.68,145.59,145.31,140.78,136.42,134.75,134.64,135.59,139.66,138.6,139.39,137.77,134.75,137.32,137.82,140.39,141.84,143.07,139.11,139.39,139.16,133.24,133.85,132.46,127.93,128.49,124.86,127.71,132.79,136.87,136.87,136.87,135.14,132.4,132.07,130.61,131.9,132.35,132.35,131.45,131.45,128.55,126.26,131.34,135.81,137.43,138.94,138.94,144.3,144.58,143.97,142.85,141.73,143.02,142.63,144.64,138.88,140.45,139.61,136.03,136.98,137.49,135.59,134.41,131.06,136.15,135.2,137.43,136.54,136.48,136.87,139.11,140.61,139.61,143.46,147.43,144.19,144.97,140.95,140.78,145.64,148.04,148.04,148.04,148.04,148.04,144.97,144.97,146.93,142.18,144.13,143.3,139.94,137.43,139.25,137.99,138.27,139.66,139.66,144.69,143.58,147.21,146.09,143.3,138.27,141.62,143.3,142.74,143.3,143.3,141.34,138.69,139.39,137.99,137.99,134.64,133.1,130.17,131.28,131.28,131.42,131.98,130.31,131.28,133.94,130.73,130.31,127.23,128.91,129.19,128.35,125.42,127.37,129.33,128.49,127.09,129.89,128.63,128.07,130.03,131.01,132.54,129.89,128.91,128.91,131.01,131.01,129.89,129.19,130.03,127.23,127.79,127.93,130.45,130.73,131.01,126.82,125.84,126.12,126.12,123.6,123.18,122.49,125.14,128.77,129.05,128.91,129.33,130.03,130.73,133.1,135.34,132.54,133.1,130.17,128.77,125.42,127.09,125.84,124.44,123.04,128.07,126.12,127.09,128.91,131.98,132.4,132.4,132.4,132.4,132.68,129.75,129.47,127.65,127.65,124.86,124.86,125.56,125.56,126.54,120.39,122.91,122.35,121.79,123.32,123.04,122.63,121.65,120.25,118.85,114.53,114.53,115.64,118.3,118.44,117.74,123.32,122.35,122.21,122.91,123.04,123.74,126.26,124.3,123.18,123.6,122.91,121.93,119.55,117.6,118.58,118.44,118.99,120.25,120.53,120.53,116.9,120.81,117.74,115.78,113.13,114.39,112.29,112.43,112.99,111.73,108.8,109.36,108.66,109.22,107.96,107.96,108.38,108.38,107.12,106.84,108.1,108.1,108.24,105.03,104.61,108.24,106.42,110.61,111.17,113.13,111.87,114.8,115.78,117.18,118.16,119.41,117.74,117.32,120.25,125,125.84,127.09,129.61,128.91,129.47,129.47,129.47,129.47,129.05,125.14,125.7,128.63,129.05,132.68,128.63,129.05,128.35,131.01,131.15,131.7,132.26,130.59,130.59,125.98,125.98,125.28,123.6,122.91,124.16,122.35,121.93,124.72,122.49,122.49,123.46,122.07,122.63,123.04,128.07,130.03,127.09,126.4,126.68,125.28,124.72,125.84,127.79,130.17,131.15,130.87,130.31,130.31,130.45,129.19,130.87,131.42,131.98,131.42,127.37,126.54,126.68,126.26,125,124.72,125.28,128.91,128.07,128.07,128.21,126.54,126.54,125.28,123.6,118.58,119.83,119.13,119.13,118.85,116.06,115.08,117.32,120.53,121.51,122.49,119.27,119.13,118.85,116.76,118.85,118.72,122.35,121.37,122.63,122.63,123.46,125.14,125.28,124.58,122.21,122.91,122.63,123.88,126.68,127.09,127.65,127.09,127.37,127.65,129.89,131.28,130.17,129.19,126.82,128.49,127.51,124.02,125.98,127.23,129.05,129.33,129.75,130.87,128.63,128.77,130.73,131.84,132.12,129.61,131.84,131.7,128.77,130.03,126.68,126.26,125.56,122.77,121.51,120.67,119.13,120.53,122.07,120.11,122.07,122.07,122.63,121.79,124.16,124.3,123.04,122.77,121.79,123.04,123.32,121.23,122.91,122.35,120.81,123.18,127.65,129.33,131.01,131.28,131.7,131.7,131.7,131.56,131.01,133.24,137.29,137.43,137.71,138.27,136.59,137.43,135.2,137.01,136.45,132.96,132.96,134.08,133.38,136.59,136.59,135.61,137.29,139.66,139.94,141.62,141.06,139.39,140.5,143.02,143.02,141.62,142.18,143.3,142.74,140.78,140.78,143.02,146.09,147.21,148.88,147.77,145.53,144.13,146.93,146.65,147.49,150,149.44,149.44,145.25,142.46,144.13,144.69,144.69,145.81,143.3,140.5,140.78,139.39,138.13,138.27,140.78,143.02,143.85,144.97,148.88,152.79,152.79,158.38,157.26,156.42,156.42,155.03,153.63,153.63,154.75,157.82,155.87,155.87,154.19,155.03,155.03,155.87,158.66,163.69,166.2,167.6,167.6,164.8,169.55,171.23,174.3,171.51,174.02,169.83,169.83,169.83,164.25,165.08,159.78,157.54,159.78,164.53,166.2,170.67,168.72,166.76,167.32,168.99,169.55,172.63,171.79,167.04,168.16,167.6,165.36,158.66,161.73,157.82,156.15,151.4,153.63,154.75,160.34,161.45,157.82,157.82,152.51,145.53,145.53,139.53,136.59,132.12,127.37,119.97,126.82,118.72,131.15,135.89,133.52,134.92,133.66,133.38,127.93,130.73,131.28,136.03,138.55,135.75,137.15,137.57,134.92,136.87,136.87,136.87,143.58,139.94,137.57,139.25,139.25,137.85,139.25,139.94,139.66,139.66,139.66,135.47,135.47,137.43,136.31,136.31,135.2,133.8,135.61,134.08,133.66,136.31,140.5,139.66,139.53,136.17,136.45,137.57,139.39,140.78,141.62,143.02,143.58,152.23,152.51,155.03,153.35,155.03,154.75,151.68,146.09,139.39,145.53,145.81,146.09,147.77,145.25,143.58,147.77,144.97,148.88,146.37,147.49,146.93,147.77,149.72,153.63,149.16,148.04,147.49,147.21,149.16,150.28,152.79,150.28,151.96,151.4,154.47,152.79,151.12,151.4,155.31,163.69,164.8,164.8,161.73,158.66,160.06,158.94,162.01,160.61,161.45,162.57,164.8,163.97,162.01,162.01,163.13,161.45,154.75,156.15,156.7,157.54,157.54,155.31,154.75,150.84,151.4,151.96,157.54,155.31,157.82,163.97,163.13,165.36,164.8,168.72,170.39,170.39,166.2,165.64,165.36,162.57,163.69,161.45,161.73,162.57,162.57,162.57,162.57,162.57,163.97,164.8,167.32,166.76,166.76,168.72,170.11,170.11,167.6,166.2,167.6,170.11,170.11,167.88,168.16,168.72,167.04,164.8,162.29,158.1,160.34,164.25,163.41,168.44,167.88,168.16,168.16,171.23,170.39,176.54,185.2,183.52,181.01,180.45,180.73,188.55,189.11,186.03,189.94,190.5,186.31,189.39,194.13,194.69,199.72,203.63,200.28,206.42,203.63,205.03,206.15,206.15,206.15,204.75,203.91,203.91,201.96,206.42,217.32,217.32,219.83,218.72,226.26,226.26,231.84,234.36,229.61,231.56,248.04,254.19,253.07,250.56,250.56,245.81,237.43,243.02,243.58,246.09,242.46,249.72,242.18,239.11,233.8,229.05,231.84,235.75,236.31,230.45,233.24,231.84,231.01,227.93,227.93,227.93,235.2,237.15,232.4,229.33,230.73,229.61,229.05,229.05,238.27,230.45,230.45,233.52,234.64,230.17,229.33,229.05,227.37,225.98,229.05,231.28,228.49,231.28,229.89,231.56,228.77,229.05,228.49,226.26,226.82,227.65,227.93,229.61,227.37,231.56,236.87,238.55,240.22,239.11,236.59,233.52,232.4,234.64,234.64,234.92,234.36,232.68,234.36,230.73,230.17,231.28,233.24,231.56,229.33,228.21,227.65,228.21,230.73,230.73,229.89,228.77,232.4,226.82,223.46,219.27,223.74,222.35,222.35,222.35,222.07,223.74,222.63,223.18,222.91,222.35,223.74,224.86,225.14,225.7,231.28,229.61,228.77,228.77,226.54,226.26,226.26,224.86,225.98,228.49,225.98,224.86,223.18,223.46,223.74,226.82,227.93,228.77,226.26,225.42,223.74,223.46,224.58,226.82,225.7,223.18,221.79,222.63,222.91,222.07,225.14,222.91,220.67,220.67,219.27,222.63,221.51,220.11,219.27,221.23,220.67,219.27,221.51,227.37,231.56,229.33,227.65,227.65,224.02,219.27,215.08,207.82,207.82,207.26,206.42,204.19,203.07,204.75,211.17,211.45,208.38,207.54,208.38,214.25,214.53,212.29,213.97,215.92,212.57,213.13,210.34,210.34,213.13,213.97,215.08,212.57,215.64,215.64,215.64,215.64,216.2,215.92,217.04,213.13,206.98,206.98,204.47,204.47,201.68,199.16,200,199.72,199.72,192.74,192.18,193.85,195.81,196.09,197.21,196.37,196.09,196.65,196.09,198.6,195.81,197.49,194.97,195.25,199.72,196.65,197.21,196.09,197.21,196.93,196.09,195.25,197.21,199.44,199.16,197.49,196.09,198.88,209.22,210.34,208.94,205.87,201.96,201.96,199.16,207.82,211.73,211.17,213.13,216.2,216.2,218.44,214.8,214.53,215.08,216.76,217.32,217.88,215.36,218.16,221.79,223.18,224.86,224.02,224.3,220.11,218.72,218.72,218.72,219.83,216.2,214.8,218.72,217.88,220.39,220.39,217.6,215.92,216.48,215.08,213.13,213.69,211.17,209.78,206.7,206.7,199.16,204.75,204.75,204.75,204.75,204.75,206.7,203.91,203.91,203.91,210.61,209.22,205.87,205.87,208.94,209.5,207.54,207.54,207.54,207.54,199.72,200.84,200.84,200.84,200.28,203.63,203.63,195.81,194.13,194.13,194.13,195.53,196.09,196.09,196.65,196.65,197.49,195.25,196.37,196.93,194.97,194.97,194.69,196.09,195.25,194.41,193.02,193.58,193.3,191.34,189.94,189.39,189.66,187.15,191.9,188.55,186.03,186.31,187.99,188.27,189.11,187.15,185.2,184.64,181.56,181.01,188.27,187.99,188.55,189.66,189.66,185.75,185.75,183.52,183.52,181.28,185.75,185.2,188.83,190.22,188.55,189.94,189.66,185.75,185.47,184.08,185.75,189.11,188.27,188.27,186.31,186.59,186.59,182.96,182.4,182.12,178.21,173.46,172.91,169.55,170.11,167.04,163.97,163.41,160.89,160.34,163.13,164.25,165.92,162.01,159.22,156.98,159.5,159.78,157.54,162.57,163.97,164.25,162.29,162.01,160.61,167.6,172.91,170.11,168.99,172.63,171.23,170.67,172.35,172.63,172.91,171.51,171.23,172.35,171.23,171.79,171.79,169.83,167.6,165.08,167.32,168.16,168.16,170.39,168.72,171.79,170.11,167.6,165.08,164.8,166.76,167.6,163.69,164.25,166.76,163.13,160.61,159.5,159.5,156.42,155.31,155.31,155.31,162.29,158.66,156.42,156.98,157.54,155.87,154.47,151.96,152.23,150.56,151.4,147.77,146.93,148.32,148.32,154.19,156.42,157.26,156.98,156.98,154.75,155.87,154.19,157.26,158.1,157.82,155.87,155.03,156.15,160.61,161.17,165.92,166.2,160.06,165.92,167.6,166.48,165.36,165.92,168.16,172.63,173.18,168.72,175.7,172.91,174.3,175.14,171.51,172.63,171.51,169.27,170.39,171.51,170.39,167.88,169.27,173.74,174.86,168.72,168.44,165.36,164.53,165.36,168.72,166.2,166.76,168.99,165.64,166.2,166.2,163.69,162.01,165.08,162.29,161.73,162.29,158.1,154.47,154.47,155.03,154.75,161.45,162.57,164.8,169.55,168.72,168.99,168.99,169.83,170.67,170.39,168.72,171.79,172.63,172.63,172.63,176.82,178.21,180.45,176.82,171.51,170.39,177.37,177.37,172.07,173.18,176.26,176.82,175.7,175.7,176.54,173.74,177.93,174.86,175.14,173.46,170.67,173.18,171.23,168.99,169.27,169.27,169.83,168.99,171.79,169.55,168.44,167.88,166.2,167.6,164.8,167.04,167.32,171.23,168.16,168.44,170.67,174.02,175.98,173.46,175.7,175.14,176.54,178.77,176.26,177.65,178.49,174.02,181.56,183.52,184.08,184.36,184.64,181.84,182.4,183.24,182.96,182.4,183.52,182.12,177.65,179.05,180.45,182.96,182.96,183.52,182.68,181.84,181.84,184.08,182.4,180.45,179.33,179.05,180.17,182.68,181.56,184.92,191.06,191.34,191.06,191.34,192.18,196.37,196.37,201.96,199.44,198.04,201.68,200.28,200.28,198.32,198.04,201.12,198.32,201.12,200.84,199.72,200.56,198.88,199.44,196.93,199.16,200,202.23,202.79,203.07,202.23,201.68,203.91,203.91,201.12,200,195.25,194.13,199.72,200.84,200.84,205.03,204.75,201.12,200.28,198.32,196.37,196.65,195.53,194.97,200.28,197.21,194.97,198.6,195.25,192.18,190.78,191.34,188.83,192.46,189.94,188.55,187.99,187.99,187.15,186.31,185.2,186.03,186.03,187.43,190.5,187.43,186.59,186.59,187.43,186.87,198.32,198.88,197.49,195.53,196.65,196.37,197.77,196.93,198.04,200.28,201.12,196.09,194.97,194.41,192.46,192.18,193.85,191.62,191.06,191.06,191.06,191.06,191.06,188.55,186.31,184.36,184.36,185.47,190.5,192.46,189.94,187.99,193.85,196.93,194.13,192.18,191.06,191.34,189.94,186.31,187.99,187.99,186.87,191.62,194.69,194.41,198.04,198.04,195.25,196.37,196.93,196.65,197.77,201.68,203.35,202.51,203.07,203.35,203.35,202.23,200.28,199.16,203.07,203.07,203.35,201.12,202.79,198.88,200.28,199.72,202.79,203.91,205.31,203.35,204.19,204.75,203.63,205.03,208.94,209.5,212.01,212.01,213.97,217.88,219.27,219.27,222.35,215.08,213.97,213.97,213.69,208.66,205.59,204.47,204.19,206.42,202.79,198.32,200.28,208.66,209.78,210.06,206.7,206.98,205.03,207.82,207.54,203.07,205.59,210.06,207.54,207.82,209.5,206.98,206.98,206.98,210.06,206.7,204.47,203.35,206.15,204.75,203.91,204.19,203.63,203.35,203.63,204.47,205.03,205.03,209.22,205.87,203.63,201.68,204.75,202.23,204.75,206.98,207.54,201.96,203.35,203.35,214.8,221.51,220.39,218.44,223.18,222.91,225.7,230.17,229.05,237.43,234.92,238.27,236.03,236.03,233.52,233.52,234.92,233.8,229.61,223.46,220.39,222.35,216.76,212.57,210.89,219.55,213.13,214.25,214.25,216.48,216.48,217.88,216.76,216.76,227.09,227.09,222.63,221.23,218.99,218.72,218.72,218.44,216.2,220.39,218.99,217.04,218.72,212.01,215.64,216.76,210.06,205.31,205.31,211.45,210.34,216.2,216.2,215.92,211.45,210.06,213.69,219.55,222.35,218.16,222.91,226.82,227.93,223.46,225.14,225.7,227.09,227.93,227.65,228.49,228.49,228.49,236.31,243.3,244.13,245.25,245.25,244.69,235.75,242.18,244.97,242.18,242.74,235.75,231.84,234.36,229.05,224.58,225.98,226.82,226.26,234.36,232.12,222.35,199.44,202.51,208.66,205.03,208.66,210.89,212.57,215.64,215.64,224.02,218.72,220.39,218.72,218.72,217.04,212.57,211.73,213.41,206.7,207.54,207.82,202.51,195.53,192.74,192.46,188.55,184.92,181.28,185.2,179.89,179.89,179.89,179.89,176.26,175.98,174.86,176.54,173.74,180.73,179.33,171.79,171.79,171.23,171.23,169.27,170.39,168.44,168.44,164.53,165.64,165.64,170.39,166.2,166.76,165.36,164.8,161.17,165.08,158.1,156.15,162.29,166.48,165.08,165.36,162.85,163.97,160.89,160.06,160.06,159.22,153.63,148.04,141.34,139.39,149.44,158.38,157.26,154.47,157.54,156.42,161.73,162.85,157.26,155.03,151.4,149.72,149.72,148.32,150,151.12,149.16,150.84,150.84,156.15,156.7,155.31,151.4,153.35,148.32,148.04,149.44,151.96,151.96,149.72,150,148.6,148.6,149.16,151.96,156.15,154.75,160.06,156.7,154.47,151.12,150.56,150,151.68,150,149.16,149.44,151.68,150,150,150,150,150,150,146.37,142.46,147.21,147.77,150.84,150,155.31,155.59,155.87,155.87,156.42,156.42,158.94,163.97,163.13,162.57,160.06,159.78,158.1,157.26,152.23,152.23,152.23,150.84,151.68,150,150,149.72,153.35,152.79,152.79,160.89,160.89,163.41,168.16,172.35,168.99,167.04,171.51,172.63,168.16,161.45,164.25,164.25,160.89,156.7,148.6,149.44,148.04,157.54,154.19,156.98,158.1,152.79,153.91,154.47,154.75,153.63,155.59,155.59,155.59,155.87,155.87,155.03,155.03,151.68,151.68,151.68,152.51,152.51,153.07,160.89,158.94,160.34,160.06,158.66,155.87,156.15,155.59,152.79,151.4,152.79,150.56,156.15,156.7,156.98,158.66,158.66,161.45,165.08,165.08,167.04,165.36,167.32,166.2,162.85,159.78,162.29,167.04,165.36,166.2,162.01,168.99,171.23,168.16,169.83,167.04,168.16,169.83,178.21,176.82,172.35,171.51,168.72,170.39,174.86,174.58,177.93,180.73,186.31,187.43,189.39,184.36,185.47,184.36,184.08,196.65,197.21,202.79,199.44,192.46,194.69,195.25,192.18,196.93,200.56,198.32,198.6,200.84,200,200,195.53,195.53,196.93,197.21,199.44,199.72,196.37,197.21,194.41,194.69,188.83,193.02,194.97,195.81,194.13,195.81,199.72,202.79,205.03,210.61,213.69,221.79,218.44,224.3,224.3,233.24,236.59,238.55,240.5,232.68,235.2,234.36,240.22,250.7,250.7,250.7,250.7,250.7,250.7,263.69,260.61,255.87,265.36,272.91,273.46,274.02,272.35,275.42,269.55,275.98,284.92,277.93,280.73,290.78,300.28,310.34,293.02,281.01,277.09,273.46,281.01,289.11,287.99,287.15,271.51,281.01,273.18,269.55,281.01,264.8,270.11,277.37,287.15,289.11,280.73,281.56,288.83,291.9,293.58,302.79,305.87,302.79,301.68,299.72,304.19,292.74,287.15,301.4,300.56,296.93,308.66,311.45,310.34,310.34,326.82,333.8,334.92,334.92,358.94,385.75,387.99,393.85,387.71,388.27,387.71,384.36,391.9,401.96,415.92,417.04,405.59,417.6,425.42,424.86,424.86,445.53,453.63,448.88,448.32,420.11,467.88,472.35,444.97,443.02,464.8,463.13,468.72,498.88,506.15,506.15,506.15,506.15,530.73,531.01,539.11,558.66,568.44,608.94,604.75,604.75,544.97,481.01,535.2,525.7,484.64,524.86,530.73,524.86,512.57,527.09,541.62,582.4,560.06,556.98,520.39,529.89,527.93,503.07,503.07,492.46,467.04,529.75,498.32,520.11,539.39,548.88,587.99,569.83,575.42,561.45,576.82,589.39,607.54,603.35,599.16,611.73,607.54,627.09,613.13,627.09,620.11,631.28,615.92,615.92,649.44,649.44,743.02,758.38,750,797.49,779.33,793.3,826.82,755.59,784.92,769.55,770.95,836.59,817.04,817.04,835.2,857.54,836.59,885.47,974.86,1006.98,1006.98,981.84,918.99,825.42,899.44,844.97,835.2,900.84,941.34,958.1,967.88,1012.57,988.83,987.43,865.92,951.12,1001.4,948.32,902.23,932.96,878.49,798.88,864.53,888.27,826.82,775.14,776.54,796.09,710.89,734.64,780.73,712.29,712.29,681.56,723.46,727.65,754.19,696.93,709.5,614.53,582.4,578.21,733.24,668.99,670.39,687.15,643.85,645.25,642.46,668.99,713.69,748.6,766.76,766.76,750,691.34,756.98,786.31,717.88,717.88,730.45,743.02,717.88,726.26,729.05,699.72,698.32,713.69,754.19,752.79,752.79,751.4,724.86,695.53,694.13,708.1,705.31,729.05,765.36,772.35,797.49,797.49,797.49,754.19,761.17,750,770.95,770.95,770.95,759.78,750,731.84,731.84,699.72,648.04,648.04,586.59,601.96,608.94,590.78,624.3,599.16,601.96,594.97,620.11,675.98,648.04,628.49,639.66,613.13,608.94,562.85,527.09,530.45,555.59,575.42,581.01,575.42,549.72,531.56,543.85,550,511.45,495.81,529.05,476.82,478.49,500.28,535.47,539.66,546.09,561.45,527.37,518.16,522.35],"어플라이드 머티어리얼즈":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.9,97.83,97.92,98.26,101.07,99.39,99.17,99.69,99.6,100.92,100.58,100.58,101.9,100.58,99.85,98.65,98.65,97.65,98.56,98.14,97.95,100.21,101.28,102.32,101.83,103.3,103.3,101.8,103,103.18,103.45,103.18,104.04,105.23,103.88,107.12,104.98,104.71,107.09,106.82,107.95,107.55,108.65,108.84,108.25,107.98,108.41,107.7,108.5,107.55,109.05,109.05,111.83,111.62,110.55,110.98,111.37,110.73,112.66,111.56,112.72,112.69,113.02,113.7,114.28,116.54,117.52,117,118.99,119.38,120.09,120.97,117.95,118.68,118.77,119.14,118.8,118.68,118.83,118.89,118.92,118.89,119.23,117.33,117.95,119.02,118.8,116.78,115.47,114.7,114.7,116.23,116.33,119.99,121.95,121.64,123.63,124.7,124.46,126.35,124.15,127.48,127.51,127.03,127.24,127.88,126.99,128.52,131.06,132.93,132.8,135.49,137.79,130.72,134.24,134.76,136.75,137.3,136.44,137.63,139.1,139.1,139.28,140.26,140.63,143.08,142.83,142.37,144.48,145,136.78,135.55,137.11,134.45,131.95,131.79,135.4,132.56,133.35,132.5,134.79,132.22,128.06,130.51,126.69,126.29,125.37,125.37,128.77,128.74,133.11,135.16,138.8,138.43,138.49,141,141.09,142.53,144.24,144.45,143.11,143.01,141.85,145.06,140.75,138.34,135.46,134.82,130.63,130.54,130.91,134.39,134.21,133.93,128.49,131.7,133.84,134.15,135.92,131.83,135.43,132.41,135.89,134.58,133.66,132.41,133.38,134.58,139.01,137.94,137.88,137.88,135.98,136.75,138.25,135.59,139.35,139.56,141,143.84,144.11,146.9,147.54,144.54,144.15,146.04,141.64,140.39,149.31,154.75,159.25,159.22,158.48,157.75,157.23,160.2,161.08,160.78,162.73,162.98,164.9,168.27,168.54,169.18,169.15,171.48,172.33,172.36,169.06,170.99,173.31,170.9,172.52,170.31,172,172.88,172.21,172.64,174.01,169.61,172.3,174.35,172.49,170.5,176.83,172.7,176.15,179.76,176.34,176.34,177.04,174.08,175.27,161.75,161.33,158.7,152.16,153.1,155.95,159.89,157.23,157.81,154.3,155.18,156.86,160.62,163.25,161.91,162.92,158.64,159.16,159.16,156.07,157.99,158.12,156.28,162.15,165.03,165.97,166.92,170.96,167.72,162.95,162.64,163.41,163.41,166.62,175.3,175.48,175.48,175.66,176.67,173.89,170.47,174.63,169.15,163.19,163.96,162.89,154.94,147.69,153.62,148.85,139.87,146.99,151.33,151.48,158.85,165.06,168.24,168.24,173.22,171.6,171.42,174.29,179.79,176.22,176.06,174.47,177.41,176.18,183.4,181.66,181.5,188.35,186.4,182.48,184.13,184.29,181.72,178.84,181.08,185.81,180.25,169.31,178.75,169.49,165.27,170.01,170.01,161.69,165.03,169.86,165.97,160.01,162.09,167.53,167.99,172.52,171.42,173.86,176.89,167.32,156.5,156.19,153.41,148.95,150.23,154.36,151.02,151.85,155.64,154.48,155.03,160.68,160.78,163.41,165.48,169.76,167.66,168.94,165.36,168.66,164.96,151.36,152.86,153.62,153.9,155.21,155.46,155.46,159.03,157.72,155.24,159.71,159.86,161.75,160.59,156.68,156.37,152.52,155.49,155.85,151.91,150.75,147.72,148.43,148.52,149.77,146.62,142.8,142.68,138.34,138.46,141.21,139.65,136.96,136.96,138.92,141.03,142.22,142.89,138.18,139.65,141.03,141.58,144.6,147.6,142.68,142.95,141.94,140.35,140.51,144.21,147.66,146.47,148.67,146.65,147.08,149.31,151.27,151.73,153.41,150.29,147.14,147.51,147.91,145.25,145,133.81,133.08,133.78,131.43,130.82,130.63,133.75,132.68,131.76,131.89,131.52,131.52,130.3,129.93,123.11,121.83,121.06,119.78,117.36,118.89,119.54,118.31,119.81,119.35,120.42,121.16,119.54,117.95,116.97,117.24,118.16,117.21,118.92,118.99,115.84,113.85,111.86,109.2,105.26,100.24,103,102.2,106.27,106.88,103.7,104.83,102.51,102.48,97.25,99.79,98.93,95.14,99.11,100.52,108.07,107.83,104.92,106.6,107.77,106.82,104.8,99.72,102.38,102.66,107.06,108.22,105.23,109.35,107.58,107.58,107.15,110.09,110.06,113.45,111.71,113.97,117.21,108.32,108.32,106.05,102.84,104.46,104,104.56,103.06,99.82,99.88,101.74,96.39,94.47,92.66,88.63,88.63,93.67,96.45,98.99,100.09,102.35,96.42,103.03,104.86,100.61,104.86,106.27,106.33,103.52,103.18,102.84,105.59,109.17,109.17,105.29,104.89,115.62,119.81,118.31,116.78,121.06,119.47,120.18,118.92,119.6,123.14,122.04,121.61,121.98,124.4,124.89,124.46,119.54,119.54,120.15,119.23,118.71,120.54,121.25,121,118.56,117.21,117.88,119.47,119.02,116.39,114.86,115.38,117.73,118.34,118.01,119.02,123.48,122.29,123.42,120.97,126.35,121.86,120.45,121.16,119.02,117.73,121.25,125.74,125.31,129.72,130.3,131.58,131.21,128.43,128.92,129.84,131.43,130.57,133.66,134.18,134.36,134.36,133.87,134,135.92,135.89,136.53,135.25,134.73,132.62,133.6,134.39,131.79,128.55,127.12,125.16,124.73,119.5,122.32,126.87,127.36,130.54,123.36,126.17,123.78,122.1,120.76,120.76,119.26,120.36,121.52,118.28,118.56,123.57,124.09,126.51,126.9,131.89,133.75,126.87,127.33,126.05,123.82,129.35,130.02,132.1,131.34,129.41,128.34,133.23,136.62,137.3,139.65,136.53,136.56,136.56,134.45,132.83,134.42,136.72,138.43,142.19,141.49,140.66,141.3,147.26,146.16,155.09,156.01,159.4,155.37,155.12,154.91,155.09,150.93,148.18,145.37,138.98,141.64,142.71,146.32,144.15,142.04,146.93,142.8,144.18,142.56,143.99,142.86,143.17,143.78,137.94,139.44,139.13,140.32,144.63,146.81,146.81,145.55,151.36,153.93,153.16,154.88,153.44,157.63,156.68,156.99,155.67,156.53,159.25,157.99,155.79,158.24,156.4,158.76,159.43,151.12,152.55,152.92,151.21,151.76,155.55,154.85,150.75,155.43,155.95,158.21,158.79,161.75,157.63,159.4,157.99,160.93,158.91,154.48,168.36,170.35,174.11,169.73,168.79,165.88,169.55,170.41,170.83,170.65,171.02,171.29,173.01,172.49,174.63,174.14,189.73,190.61,186.3,182.36,172.55,171.02,178.17,176,178.2,178.2,177.01,173.34,169.18,171.48,170.71,173.04,173.04,173.1,180.5,184.53,183.03,183.31,185.85,184.59,185.48,188.96,186.73,188.02,188.02,187.44,187.01,186.27,186.61,190.16,187.13,183.09,188.38,188.26,189.45,187.92,188.96,190.61,189.33,193.24,192.14,192.14,193.21,195.32,195.32,189.54,180.53,184.01,182.88,184.19,177.29,182.57,192.63,195.05,193.18,188.66,192.36,197.03,199.85,205.96,204.37,204.37,199.21,206.08,203,196.48,186.73,179.94,182.85,174.26,177.68,183.92,177.44,185.02,180.77,176.67,159.19,171.72,160.47,137.91,155.58,123.91,137.14,119.78,122.87,116.14,122.81,138,136.75,150.41,137.73,144.6,140.08,132.38,132.19,129.26,141.09,145.4,157.32,151.61,151.61,152.49,160.41,153.99,159.68,162.64,154.78,147.75,159.31,155.61,158.18,156.01,154.14,166.13,151.88,143.35,145.46,149.34,154.39,156.68,164.51,165.12,159.98,157.41,166.4,159.1,166.19,169.58,173.89,168.21,166.28,166.28,168.57,172.42,167.14,171.75,170.25,170.56,176.73,177.71,184.01,183.12,182.79,183,169.4,172.88,174.41,178.97,183.43,184.59,186.33,187.31,186,183.34,183.37,178.48,180.56,184.81,182.45,186.49,186.49,194.01,190.09,191.9,194.1,191.35,188.05,191.2,189.85,190.58,190.46,194.83,195.08,196.33,194.53,185.33,192.63,190.46,193.37,196.94,196.67,198.75,198.26,198.32,194.47,194.34,199.45,197.07,203.3,198.93,206.73,204.65,203.09,201.38,195.02,190.37,194.86,195.81,194.93,189.64,192.82,188.32,189.21,198.96,187.89,186.37,186.37,170.07,168.76,168.51,168.14,172.61,174.87,172.64,172.24,171.66,175.24,176.98,175.02,176.67,178.02,181.47,182.36,181.75,185.42,177.96,185.26,184.65,186.85,191.38,193.49,197.74,197.77,195.6,194.16,192.6,189.7,190.34,189.88,188.63,186.33,181.93,179.85,175.24,181.9,181.08,184.44,189.02,198.29,213.85,215.62,217.98,212.14,217.55,213.39,222.59,227.7,227.36,231.46,236.17,234.55,246.1,253.59,248.06,248.06,252.71,252.16,257.63,260.75,263.22,271.6,272.52,274.38,268.48,268.69,269.95,270.56,270.47,270.71,267.5,263.19,264.17,261.82,256.89,260.87,260.87,259.46,257.63,265.91,263.83,265.58,273.92,277.68,289.09,292.14,299.48,305.75,299.76,323.45,315.32,315.32,333.9,329.69,330.08,325.07,330.54,322.62,301.38,309.23,295.57,309.42,316.69,305.32,315.62,307.89,324.64,322.16,323.69,345.46,356.77,356.77,361.82,353.75,346.77,365.21,352.28,355.06,375.45,348.3,361.33,373.74,359.22,352.92,330.91,346.84,323.08,349.19,344.48,358.27,349.4,351.21,362.27,366.55,349.37,351.15,364.81,355.79,370.22,366,393.27,384.32,387.53,408.44,432.65,432.65,437.33,426.6,425.37,426.02,424.67,412.72,413.02,410.09,410.91,408.84,400.15,393.12,412.87,402.78,412.29,419.75,418.16,414.83,413.91,405.72,406.14,393.52,398.32,402.72,406.45,381.2,377.71,351.21,366.62,381.63,377.77,372.39,381.53,398.38,393.34,411.43,420.36,418.53,421.34,422.29,422.29,422.53,424.98,416.94,427.55,424.85,415.35,411.65,419.32,418.28,425.04,423.85,418.77,419.81,401.19,406.76,407.95,414.25,422.68,416.36,431.03,433.87,435.34,421.74,422.38,422.38,418.16,412.32,405.17,412.41,418.22,416.66,414.7,407.21,391.87,393.21,403.45,421.89,419.38,423.2,423.36,412.41,419.47,420.36,427.79,434.15,434.61,436.44,434.94,436.11,434.12,422.07,412.17,395.05,397.13,402.6,393.76,389.39,394.99,388.87,401.99,401.83,406.05,405.04,417.46,415.93,413.12,408.01,411.04,415.26,415.26,417.27,408.32,412.72,418.34,426.29,428.43,431.76,440.51,430.45,414.34,413.27,422.2,431.4,433.87,436.38,406.27,392.14,393.55,394.77,382.76,391.53,386.79,390.95,385.88,389.79,387.53,391.96,403.76,402.29,407.46,411.49,409.6,407.64,415.56,415.04,403.55,404.04,415.84,417.76,426.51,431.7,436.41,458.97,468.63,467.62,477.8,459.8,470.5,479.43,477.74,482.6,476.86,485.3,458.67,451.09,455.27,455.55,455.55,438.06,462.31,449.98,463.68,447.84,445.83,450.57,479.64,480.86,466.68,466.92,449.71,451.64,469.76,448.49,446.81,443.32,462.92,465.67,475.36,475.36,497.46,488.05,492.14,482.97,481.08,488.93,484.13,470.01,477.96,461.05,457.32,466.07,487.77,480.53,510.55,510.55,465.79,437.39,425.41,412.9,425.83,406.57,414.49,397.89,404.92,422.44,423.75,430.33,417.33,414.46,416.17,424.18,440.84,427.3,405.04,403.12,427.51,430.94,417.21,407.67,407.67,398.23,390.89,407.89,414.92,410.27,396.24,407.15,399.39,384.41,364.48,379.55,393.21,382.05,377.99,367.26,380.34,398.9,403.52,413.15,410.27,414.19,401.77,423.69,419.02,420.85,432.41,415.16,402.93,389.51,395.72,372.09,364.81,374.2,366.74,355.37,350.23,357.26,346.56,346.56,351.18,357.87,360.41,353.68,344.85,349.95,332.99,332.65,350.44,337.36,345.37,347.91,363.22,346.9,343.93,323.3,327.67,317.7,326.38,341.97,337.76,357.2,340.39,338.55,325.47,336.07,325.86,331.79,351.79,365.27,365.27,358.58,349.92,358.7,351.45,351.57,353.62,343.81,327.85,311.46,294.47,295.38,297.83,273.89,274.63,274.63,290.95,287.19,285.17,297.65,298.41,290.49,281.08,278.14,263.74,263.74,262.92,264.63,277.44,278.78,270.93,271.26,272.33,280.25,288.81,284.74,300.31,312.53,317.46,310.82,308.77,302.38,316.29,321.49,324,325.28,320.97,333.26,339.53,335.13,329.65,304.68,321.16,322.62,337.45,335.62,331.67,324.06,331,319.87,308.19,311.62,310.24,321,302.05,295.14,288.96,287.59,280.68,278.94,278.94,276.03,281.08,286.73,295.05,294.41,276.34,277.1,271.84,271.69,274.29,269.4,266.25,259.98,257.69,253.56,257.26,262.92,258.09,250.47,263.68,273.34,272.76,269.4,252.52,242.1,233.26,232.38,242.8,228.74,227.48,229.99,236.2,240.48,251.97,259.68,267.59,269.46,264.57,274.29,269.92,274.5,268.3,263.83,280.34,290.55,297.95,288.54,320.36,337.91,328.98,337.69,318.62,319.32,320.09,321.43,327.24,329.17,329.17,323.51,316.33,315.65,335.07,327.15,326.23,325.37,320.12,324.4,332.04,328.16,334.36,342.01,335.19,319.66,320.18,317.92,316.42,323.75,298.38,297.22,297.22,291.47,288.08,296.97,297.71,297.71,295.72,303.61,299.36,318.77,325.56,330.3,336.47,336.9,336.2,336.2,334.48,335.37,324.55,335.22,349.01,345.43,348.36,353.35,343.93,330.79,340.84,363.83,379.88,366.8,359.8,368.45,354.48,354.88,350.87,356.25,362.09,365.21,352.77,352.92,352.92,340.2,337.54,345.18,340.29,342.62,355.09,358.48,362.12,363.68,362.4,355.76,362.73,357.81,349.71,354.14,367.9,362.21,375.51,374.81,379.21,368.08,363.38,375.36,365.42,363.41,355.85,366.4,373.31,375.51,373.95,367.23,358.67,349.89,349.89,356.16,355.79,345.95,346.9,345.15,341.76,340.17,337.33,349.71,346.87,347.32,338.15,337.24,341.42,345.55,345.31,342.89,346.35,343.78,354.82,353.87,348.03,352.83,352.98,354.91,370.25,369.67,384.29,397.19,388.11,386.88,380.59,372.15,398.87,415.96,415.96,417.52,407.52,412.2,411.59,408.84,409.48,412.75,416.39,416.14,428.03,433.48,431.58,428.34,424.73,424.73,423.48,417.82,424.7,415.99,427.39,448.03,440.32,440.94,441.88,444.73,444.73,434.91,429.17,426.69,429.72,420.54,424.61,436.11,436.38,444.82,441.79,433.45,409.78,417,422.96,428.19,425.01,446.77,464.48,463.44,466.62,450.41,451.88,445.31,459.74,452.49,443.78,442.1,424.43,433.78,428.25,422.65,420.64,436.14,454.82,452,452.46,435.71,441.33,444.57,458.51,461.48,467.01,470.77,470.77,469.61,468.3,453.16,451.02,448.52,440.14,442.01,441.97,422.65,428.83,421,418.74,413.3,416.29,417.58,409.91,412.9,422.56,423.27,426.51,417.98,425.86,425.8,428.89,428.46,432.28,434.67,443.29,431.49,431.06,436.32,432.44,410.98,410.03,410.36,412.41,397.77,400,401.41,400.58,404.62,413.6,423.45,427.24,429.1,433.32,440.94,437.69,460.65,457.78,471.05,474.99,473.28,454.26,466.43,456.28,456.99,456.99,459.61,461.05,452.64,456.62,457.9,463.44,453.29,446.81,442.37,453.65,451.61,474.29,480.65,479.95,494.47,495.11,490.25,496.27,479.73,493.4,495.41,495.41,502.23,502.02,498.69,495.48,471.94,463.01,456.47,455.52,463.34,461.72,457.99,464.54,462.4,462.4,470.07,468.88,490.19,513.42,514.52,510.7,532.38,527.76,510.24,515.07,508.22,502.29,510.46,514.15,523.05,515.74,522.47,531.61,568.14,567.23,551.24,569.21,573.71,610.12,610.12,578.23,581.87,610.61,602.75,622.29,620.18,603.91,616.39,642.77,640.45,634.03,648.64,649.98,628.43,615.62,626.54,613.15,613.73,607.31,613.67,615.53,626.9,644.45,642.77,637.3,631.83,635.89,630.48,630.48,638,630.11,634,621.8,635.43,639.07,643.26,639.71,651.12,635.46,628.8,640.42,611.1,594.07,580.16,579.21,590.77,599.39,603.79,621.77,627.51,607.31,593.06,605.04,623.94,638.52,633.81,633.93,630.79,641.18,631.7,641.46,664.9,654.33,648.36,672.42,671.97,666.92,666.31,675.3,675.3,676.61,669.67,662,657.54,654.88,648.79,682.88,677.93,677.87,697.52,703.06,726.54,726.23,724.64,742.46,757.66,757.66,733.69,719.69,702.66,716.2,709.78,710.88,721.46,725.8,736.35,743.84,743.84,741.64,752.95,768.79,779.49,737.57,744.11,750.69,751.57,672.79,665.39,642.8,683.19,671.51,631.4,618.53,631.21,628.46,601.47,648.73,600.12,555.82,556.07,560.41,545.74,582.54,584.47,590.31,613.88,616.42,647.6,635.59,644.88,630.27,639.32,612.05,619.6,599.91,598.5,589.7,589.97,603.06,603.06,560.59,557.57,551.02,534.24,542.8,544.33,568.45,560.1,576.18,573.46,576.55,569.06,601.38,587.47,593.21,601.59,603.21,640.81,626.48,617.7,602.87,614.95,610.18,617.46,611.83,614.12,626.9,623.54,626.9,653.9,583.98,564.32,560.2,569.73,563.93,559.46,558.54,561.75,570.22,566.62,581.23,566.49,555.12,560.62,555.85,570.1,573.28,593.37,587.07,576.46,570.5,558.82,568.63,516.29,521.95,517.61,521.22,537.3,534.64,533.63,529.5,523.75,523.75,534.12,560.29,559.95,553.84,525.92,528.95,525.41,514.12,523.17,516.91,517.73,517.92,520.76,505.81,493.55,500.12,511.95,514.74,514.74,512.23,510.03,500.28,497.19,500.98,519.9,542.59,543.63,541.09,541.09,524.76,522.35,530.88,545.34,570.1,587.13,587.13,589.64,597.71,583,570.93,533.69,528.43,535.86,555.55,551.36,546.62,545.89,552.34,558.85,550.29,561.48,560.07,553.01,563.34,517.27,517.27,525.83,532.13,538.09,525.77,515.35,506.08,515.16,478.87,483.25,465.09,467.35,474.84,463.28,475.94,458.54,449.37,455.7,458.42,475.88,475.27,469.31,472.21,471.97,465.06,473.71,469.7,460.65,451.48,443.47,443.66,445.31,451.7,414.28,388.11,406.14,394.25,457.75,422.62,443.11,441.85,444.67,422.47,420.24,420.24,414.43,422.81,438.95,459.1,463.31,460.99,457.2,460.75,455.4,474.17,472.67,467.84,476.34,476.92,475.73,513.57,528.98,532.38,534.24,506.18,507.31,506.66,495.96,490.74,481.53,481.53,494.74,494.01,487.56,479.21,480.8,494.47,495.05,501.96,509.75,519.08,531.24,528.25,535,521.52,539.74,532.22,528.4,528.4,518.07,525.71,550.84,559.68,561.05,560.1,559.68,561.79,580.89,584.07,584.07,583.25,596.12,597.34,605.41,605.11,602.57,609.26,595.57,588.57,582.21,588.84,572.12,571.72,575.11,567.69,581.69,576,579,550.47,550.26,558.91,547.69,544.6,559.92,565.18,563.68,576.12,580.95,575.48,494.53,499.94,495.93,492.08,488.66,496.76,495.23,502.93,502.57,505.26,491.47,491.47,481.72,477.68,483.77,497.55,495.41,499.85,499.6,520.18,512.99,522.56,530.54,544.57,580.13,581.17,613.02,614.09,615.84,610.21,623.42,626.57,625.92,665.67,683.55,665.03,684.53,646.77,664.96,673.49,641.85,670.99,667.04,695.75,696.18,687.83,697.43,690.92,674.29,698.47,699.33,707.21,695.93,720.73,710.94,712.63,726.72,703.73,736.44,713.94,703.36,718.68,699.08,705.38,682.45,690.95,699.21,688.23,718.83,673.28,684.84,705.93,741.24,764.2,764.2,771.17,778.81,811.16,821.25,823.72,819.32,819.81,816.69,841.18,825.77,792.45,798.75,791.32,759,774.99,783.89,791.84,795.57,797.25,797.25,800.67,804.19,794.77,785.66,821.98,869.21,904.95,893.3,861.02,920.76,939.28,932.04,922.93,975.48,999.72,999.72,972.88,994.31,974.59,985.57,976.64,1017.15,1029.5,1043.53,985.39,1003.97,974.23,909.81,929.35,985.97,1010.61,1006.02,1039.07,1003.94,1085.02,1085.02,1097.92,1129.01,1130.63,1147.6,1142.01,1155.4,1207.43,1148.64,1138.18,1137.82,1074.04,1093.73,1059.4,992.79,1036.2,1057.41,1073.28,1031.09,1044.11,1058.33,1077.53,1068.39,1092.05,1091.59,1106.05,1143.35,1129.13,1035,1030.79,987.83,1044.91,1081.63,1065.33,1065.33,1078.02,1083.19,1179.21,1216.17,1221.31,1209.81,1209.54,1205.32,1191.99,1213.51,1197.25,1205.53,1233.51,1234.82,1274.96,1237.73,1165.12,1169.64,1206.02,1189.48,1196.51,1255.95,1310.36,1255.4,1331.21,1356.22,1318.25,1334.79,1346.87,1334.82,1264.35,1243.99,1304.95,1306.51,1321.19,1321.19,1390.68,1370.38,1374.75,1375.91,1400.7,1498.17,1530.94,1533.78,1384.93,1504.65,1526.17,1519.44,1689.51,1734.18,1790.83,1737.18,1812.66,1886.61,1886.61,1957.14,1791.13,1800.58,2042.19,1916.36,2123.63,2210.33,1989.94,1843.6,1843.6,1812.26,1695.2,1744.11,1799.63,1841.94,1759.06,1821.16,1771.42,1714.86,1619.26,1607.15,1725.92,1693.43,1720.57,1639.41,1580.22,1456.62,1334.3,1534,1552.03,1584.26,1671.11,1633.26,1612.6,1648.24,1596.21,1606.88,1675.79,1634.18,1550.54,1636.53,1572.39,1516.88,1517,1505.11,1480.25,1467.56,1466.71,1474.66,1411.4,1401.38,1350.81,1340.45,1332.65,1390.13,1390.13,1445.4,1433.35,1387.99,1395.57,1296.88,1287.59,1269.89,1276.06,1359.13,1419.26,1444.39,1450.26,1449.86,1482.73,1488.11,1565.3,1563.38,1618.16,1650.99,1657.84,1621.13,1591.72,1557.84,1550.08,1521.03,1419.26,1365.42,1314.61,1251.27,1262.95,1238.09,1250.2,1148.21,1153.29,1184.93,1210.42,1271.78,1289.09,1192.57,1145,1167.59,1129.32,976,1017.18,1132.83,1138.89,1207.83,1164.63,1132.68,1070.77,1067.66,1077.04,1036.17,925.19,1060.44,989.79,951.33,951.33,984.53,1013.85,1056.44,1012.63,1051.91,983.19,954.02,954.02],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.94,100.07,103.05,103.33,102.75,105.3,105.43,108.58,108.01,108.4,110.95,110.95,114.17,114.28,111.64,111.13,111.13,112.85,118.05,117.92,119.1,120.28,119.54,119.47,119.4,123.64,123.64,122.51,123.96,126.77,127.27,129.45,132.41,132.34,131.32,131.55,130.34,131.02,129.62,130.82,130.7,134.05,133.9,136.29,140,140.01,145.93,146.12,145.49,139.87,141.57,141.57,144.26,142.24,133.13,133.65,128.05,130.01,130.02,130.26,130.83,130.64,129.28,128.38,127.36,126.73,128.02,134.17,132.99,136.28,135.99,136.21,130.37,132.62,132.5,136.86,140.53,144.29,144.25,144.53,144.73,155.24,157.94,153.41,155.34,157.34,162.46,160.54,154.37,158.09,158.09,156.76,156.14,158.89,157.32,158.93,160.19,163.19,161.3,160.5,163.33,167.89,165.84,161.75,153.65,160.36,159.75,167.07,169.13,168.03,168.92,164.27,164.86,159.19,162.81,161.65,161.4,158.02,161.33,164.77,169.09,169.09,174.27,177.34,177.01,176.74,180.62,183.5,187.04,192.42,185.82,186.7,195.51,197.96,195.19,193.15,192.31,193.58,195.75,198.98,199.41,196.31,188.45,193.06,187.61,188.05,183.38,183.38,170.1,160.61,162.89,164.36,170.17,171.37,168.19,170.46,166.19,170.7,169.15,171.57,170.78,178.13,176.61,178.82,173.94,174.25,168.22,166.19,169.48,180.5,185.61,184.71,189.93,189.05,184.83,186.11,189.19,188.43,188.73,183.02,180.7,175.7,177.52,183.46,183.54,181,179.76,180.64,183.67,185.09,184.83,184.83,181.8,179.17,182.33,178.58,189.14,188.65,190.46,196.39,197.52,200.22,195.07,194.45,190.59,182.58,179.41,179.55,177.32,176.61,177.39,177.61,181.05,184.62,184.79,185.59,178.35,184.92,184.41,184.97,184.91,182.33,185.01,187.04,182.96,179.47,175.27,175.43,169.45,169.62,166.87,166.46,172.41,166.98,155.63,159.18,157.46,159.16,158.3,157.57,157.57,164.02,160.54,161.89,162.51,163.84,160.56,165.28,162.57,162.57,164.1,164.76,165.14,159.94,160.62,159.41,158.72,157.94,162.91,161.86,163.88,171.05,177.35,176.31,175.72,178.61,176.23,172.19,171.09,172.48,169.12,169.12,165.01,162.07,164,161.92,166.69,164.99,163.62,164.64,174.95,173.53,174.11,175.75,174.85,174.85,176.85,180.54,179.19,182.03,182.83,183.47,179.88,175.59,178.3,181.77,179.84,184.26,181.63,178.77,173.24,173.68,179.42,163.93,161.43,164.19,168.32,167.62,173.73,174.47,174.47,174.1,173.33,180.02,183.08,185.88,182.53,178.41,172.1,174.28,173.36,170.68,172.81,171.15,170.14,179.68,177.77,169.86,169.33,167.12,163.07,161.5,164.61,160.75,156.82,158.19,145.19,134.06,138.4,138.4,131.3,139.13,149.22,158.99,155.65,150.64,158.46,156.5,152.94,156.19,151.44,149.61,152.56,156.06,150.94,147.37,147.41,145.97,148.46,152.94,152.84,155.97,156.61,147.93,152.94,157.45,157.04,159.58,158.63,156.57,151.84,147.79,148.98,147.97,143.96,147.95,143.02,145.13,144.5,145.02,145.02,147.57,151.71,148.07,151.76,154.32,151.4,166.16,164.38,165.2,172.71,178.26,179.3,186.03,186.27,192.85,183.34,188.37,180.72,173.5,173.18,177.86,179.16,181.98,178.35,174.25,161.66,161.66,160.78,160.64,165.64,167.7,165.87,164.7,165.83,161.27,167.81,168.42,166.53,163.08,157.68,154.68,160.56,159.47,154.55,150.9,155.05,156.45,181.78,181.07,177.85,197.39,192.59,183.29,184.87,185.35,180.79,176.14,174.45,158.87,160.4,167.4,167.27,166.47,167.88,166.04,162.18,158.62,157.65,156.88,156.88,150.27,146,146.11,136.9,148.47,145.32,151.09,150.53,153.52,153.33,148.19,155.5,155.15,155.55,155.85,156.53,161,159.93,137.69,161.58,156.54,153.31,146.57,136.23,130.3,136.67,133.59,131.17,134.58,135,143.84,141.34,137.25,135.21,135.71,152.97,150.03,163.74,172.08,174.14,171.56,175.42,179.04,180.15,177.54,177.37,181.06,182.74,182.28,172.28,176.16,178.9,181.21,184.26,183.82,180.71,175.87,175.87,169.45,179.94,178.85,180.91,177.42,182.27,186.43,187.06,187.06,188.81,186.16,189.9,190.73,190.65,195.95,190.19,181.2,175.27,173.16,164.01,166.3,153.62,153.62,169.58,164.4,173.63,173.07,161.28,156.2,165.21,174.2,174.4,176.05,179.4,180.59,173.9,179.12,179.96,180.62,157.19,157.19,155.45,149.56,151.6,154.48,154.13,154.69,160.58,159.67,162.36,162.72,167.12,164.97,159.92,159.03,162.69,162.16,160.26,157.97,160.11,160.11,158.95,157.35,151.45,153.26,155.37,154.9,163.68,166.35,153.3,148.4,143.81,143.66,143.84,147.77,151.29,147.36,150.27,150.79,143.24,140.15,139.1,142.29,142.5,137.57,135.43,139.25,142.92,144.9,145.54,150.39,148.67,151.76,139.26,142.99,142.08,141.61,143.56,139.59,139.22,138.53,142.16,141.05,142.11,142.11,136.64,137.24,134.52,128.78,122.28,125.58,124.13,121.7,126.94,132.63,132.79,128.48,127.33,125.84,124.56,118.06,120.81,120.63,118.74,109.75,106.8,106.65,100.23,101.66,99.14,99.14,98.13,98.74,97.88,96.29,93.07,100.68,102.24,107.1,106.35,110.71,112.9,108.83,111.24,111.77,117.03,116.88,117.75,114.21,115.38,116.3,114.29,114.03,115.89,116.21,118.14,116.78,122.16,122.16,121.22,119.79,119.64,124.25,124.08,127.45,131.83,131.25,132.54,131.85,134.27,132.97,135.3,137.75,119,118.59,122.61,125.99,125.65,121.61,121.87,118.74,120,121.39,123.93,122.22,119.1,122.21,114.21,112.14,114.38,117.96,117.46,114.84,115.53,109.94,111.81,111.33,112.12,115.3,117.33,117.33,117.02,114.76,119.39,118.28,120.54,122.49,128.5,127.86,127.52,126.27,127.3,126.63,128.24,125.13,125.45,116.08,118.93,126.14,125.92,125.26,127.25,126.44,121.19,120.35,123.63,124.84,127.17,127.28,128.91,133.63,134.12,135.08,136.24,133.63,131.83,132.91,132.45,155.85,170.64,170.42,164.45,163.82,163.77,162.94,165.1,164.97,169.84,174.5,175.33,179.46,181.98,179.99,181.68,183.15,182.01,186.97,183.17,184.53,173.2,174.91,171.05,172.29,172.29,171.58,174.15,174.84,173.19,171.81,174.68,176.57,181.41,183.42,187.05,186.38,198.4,197.09,204.46,210.12,210.93,218.01,221.15,221.15,224.11,223.82,215.66,217.55,223.76,230.39,234.82,243.93,255.94,250.32,248.66,272.95,279.74,269.64,267.04,265.48,265.48,284.57,296.2,297.57,293.73,290.2,294.82,302.14,333.25,338.33,405.64,461.31,382.08,389.5,389.03,401.1,402.71,399.03,418.12,416.05,416.05,446.41,477.1,467.74,468.56,433.61,415.99,405.01,353.11,347.39,386.72,387.7,389.78,376.8,365.84,316.19,335.6,329.83,291.51,284.27,231.46,223.72,187.85,222.39,222.34,225.85,262.62,280.44,274.67,267.49,261.13,272.51,250.43,236.35,249.63,268.47,283.66,285.42,297.99,297.99,338.53,369.18,379.55,387.54,392.06,388.14,357.13,380.73,366.96,377.11,415.39,399.98,416.3,406.62,364.72,395.86,399.51,406.98,405.66,426.14,421.91,420.93,411.34,417.77,415.61,423.13,420.2,424.13,430.39,424.82,424.82,425.85,426.56,419.06,434.24,467.05,458.45,459.18,449.52,460.59,494,489.19,533.08,505.92,486.39,515.32,510.75,515.78,522.11,520.52,517.09,520.97,499.69,512.76,499.11,524.91,561.55,582.26,628.56,628.56,713.29,722.79,710.32,725.09,803.29,778.54,788.81,804,780.4,780.51,854.44,815.62,828.09,786.87,736.91,800.67,767.85,779.61,773.57,744.06,772.27,773.31,772.28,774.65,755.48,737.72,714.75,808.55,843,858.45,954.62,981.38,976.93,1041.05,1066.09,1047.48,1052.23,1119.75,1164.26,1151.07,1295.75,1235.24,1163.27,1058.3,1087.73,1087.73,858.63,952.42,965.57,969.16,1091.11,1169.48,1148.68,1101.02,1149.7,1168.52,1103.1,989.03,1008.35,1059.18,1095.22,1089.68,1115.53,1165.32,1079.33,1106.87,1076.45,1105.88,1107.49,1128.5,1150.09,1161.4,1199.49,1167.2,1143.25,1120.26,1097.14,1098.97,1107.16,1093.74,1092.83,1104.27,1055.75,1068.26,1009,1041.42,1102.24,1094.65,1139.14,1117.97,1095.38,1067.03,1084.64,1070.67,1062.2,1061.13,1148.29,1265.38,1298.22,1273.1,1356.93,1444.12,1492.54,1492.54,1523.12,1475.9,1520.52,1479.07,1542.93,1557.65,1668.73,1689.84,1571.79,1630.53,1586.12,1663.71,1646.6,1619.35,1705.5,1807.17,1689.79,1665.04,1679.7,1720.76,1720.76,1725.75,1731.73,1806.59,1834.91,1897.58,1911.46,1965.73,2121.9,2288.26,2109.29,2208.75,2221.67,2197.2,2148.21,2148.21,2196.03,2211.37,2197.18,2201.47,2290.29,2296.25,2247.02,2172.32,2063.37,2183.71,2269.46,2222.4,2210.18,2216,2245.1,2208.8,2092.72,2110.51,2122.11,2122.11,2070.36,2075.38,2047.38,2031.57,1857.87,1817.15,1929.43,1773.94,1756.46,1868.09,1784.91,1698.48,1615.89,1554.81,1463.93,1751.47,1737.12,1819.13,1803.86,1840.81,1760.05,1824.87,1698.37,1702.82,1742.16,1721.77,1638.85,1665.17,1608.79,1589.5,1652.76,1736.78,1720.71,1720.71,1796.9,1798.38,1744.68,1778.04,1760.41,1825.32,1982.21,1903.97,1921.19,1923.61,1858.21,1869.55,1934.89,1871.37,1896.61,1919.5,1832.49,1805.61,1760.36,1844.71,1780.9,1751.52,1744.6,1725.36,1748.32,1635.65,1604.87,1533.86,1486.53,1533.47,1499.9,1502.6,1465.13,1525.77,1510.43,1576.89,1572.34,1609.89,1640.36,1625.72,1625.72,1622.29,1573.46,1489.52,1557.67,1573.48,1569.48,1556.97,1586.46,1585.86,1606.14,1558.48,1572.81,1603.31,1620.76,1614.31,1621.8,1707.24,1767.69,1747.02,1790.84,1770.14,1767.38,1762.75,1765.3,1765.3,1715.07,1676.24,1697.46,1708.23,1782.98,1738.36,1698.94,1691.72,1675.13,1680.33,1717.46,1703.91,1688.23,1672.94,1709.97,1676.58,1682.3,1761.27,1786.88,1845.31,1845.49,1848.56,1858.21,1817.83,1855.95,1846.14,1840.5,1878.02,1864.81,1784.21,1731.01,1791.54,1751.18,1768.84,1836.55,1842.24,1849.29,1823.18,1851.16,1900.54,1913.05,1908.81,1904.39,1907.46,1907.46,1957.77,1960.24,1962.82,1914.48,1931.98,1935.85,1965.34,1968.36,1974.86,1898.62,1922.56,1955.22,1959.64,2013.6,2057.73,2021.84,2031.59,2016.43,2015.76,2032.17,2029.72,2035.34,2063.58,2042.46,2059.23,2095.06,2109,2127.83,2192.08,2262.49,2247.31,2251.29,2324.61,2365.39,2664.88,2648.16,2698.68,2800.56,2896.67,3142.62,3047.48,3156.33,3198.06,3177.73,3023.92,2661.34,2776.93,2765.38,2687.14,2635.06,2742.55,2831.69,2850.85,2956.63,3008.14,2883.74,2901.87,2901.87,2813.25,2956.45,2976.65,2847.26,2820.22,2639.16,2623.67,2734.8,2779.55,2610.12,2644.52,2512.9,2492.36,2537.81,2410.21,2424.91,2340.06,2440.4,2623.3,2774.46,2774.46,2844.51,2830.28,2824.35,2783.14,2747.88,3119.72,2989.21,2829.37,2768.47,2670.34,2751.37,2767.69,2876.44,2682.3,2729.24,2729.24,2679.57,2588.93,2590.54,2454.37,2418.22,2388.06,2437.49,2155.86,2200.71,2435.7,2421.47,2354.93,2317.18,2400.85,2359.3,2397.42,2423.42,2352.05,2236.21,2277.19,2398.54,2401.03,2278.72,2228.35,2228.35,2136.17,1986.69,2082.19,2105.86,2263.33,2247.57,2287.92,2182.35,2179.75,2092.1,2143.64,2233.53,2179.78,2068.1,1992.75,2085.11,2184.8,2266.37,2354.23,2395.24,2584.59,2597.93,2636.43,2627.91,2839.05,2859.15,2844.64,2802.02,2820.19,2978.44,2837.54,2719.23,2749.13,2666.52,2537.65,2566.31,2658.41,2561.24,2561.24,2611.39,2673.44,2540.95,2623.07,2613.37,2595.09,2278.9,2292.14,2281.74,2264.18,2347.86,2364.27,2477.04,2270.74,2250.9,2046.67,2080.3,1908.58,1892.97,2001.12,1883.54,1980.37,1845.68,1844.66,1726.3,1754.9,1633.37,1713.04,1840.27,1975.22,1975.22,1971.66,1925.14,2015.19,1829.4,1858.76,1863.49,1886.73,1869.88,1811.56,1682.9,1723.1,1817.57,1662.33,1690.88,1690.88,1849.06,1841.65,1833.71,1916.69,1910.55,1814.94,1782.39,1751.05,1772.82,1772.82,1818.09,1807.69,1907.61,1956.13,1828.05,1818.11,1849.08,1859.02,1872.69,1876.44,1915.31,1930.68,2119.51,2123.69,2093.97,2019.29,2143.79,2191.22,2317.98,2318.97,2344.79,2397.91,2407.56,2247.93,2265.51,2210.2,2296.19,2235.92,2340.45,2412.92,2391.41,2371.39,2362.6,2314.21,2261.53,2312.55,2317.57,2309.56,2247.31,2221.8,2166.26,2149.96,2162.05,2107.83,2107.83,2140.67,2213.06,2256.44,2337.72,2374.69,2278.82,2360.58,2369.47,2366.35,2410.97,2408.32,2346.46,2251.21,2147.77,2153.08,2207.14,2245.12,2092.23,2069.14,1890.89,1945.81,1878.49,1857.58,1740.11,1739.25,1688.86,1694.63,1729.58,1599.07,1711.09,1717.64,1732.07,1616.93,1672.79,1647.9,1735.04,1752.35,1755.86,1782.62,1774.98,1777.16,1677,1679.57,1618.41,1537.37,1492.28,1385.33,1487.75,1528.71,1489.55,1516.62,1458.11,1428.86,1405.61,1309.51,1325.42,1429.09,1429.09,1426.44,1426.91,1410.6,1518.8,1518.8,1520.05,1423.24,1402.73,1357.64,1352.96,1396.72,1309.12,1255.53,1223.15,1229.94,1171.9,1169.09,1074.94,1073.14,977.82,960.66,960.66,851.06,879.22,950.28,960.89,960.89,843.26,886.47,860.73,881.95,934.29,927.12,961.2,963.86,954.81,954.81,1025.72,1004.58,992.02,1040.77,1121.35,1122.45,1126.66,1250.22,1387.75,1300.07,1351.24,1415.13,1468.64,1481.98,1519.27,1535.26,1570.21,1617.24,1535.88,1518.33,1632.3,1671.23,1576.06,1624.97,1624.97,1539.63,1566.85,1576.29,1535.81,1619.66,1604.69,1581.75,1489.16,1542.9,1511.86,1464.27,1419.73,1348.9,1352.96,1361.07,1429.56,1407.64,1436.35,1405.14,1429.48,1541.27,1491.11,1499.45,1485.33,1496.26,1475.82,1512.4,1523.32,1618.34,1519.35,1502.26,1447.19,1443.6,1443.6,1439.31,1457.1,1408.34,1450.15,1443.13,1459.05,1437.75,1408.73,1271.44,1287.74,1268.01,1253.34,1199.36,1249.6,1281.74,1262.39,1250.53,1252.87,1257.48,1326.59,1340.09,1319.49,1314.73,1342.35,1310.36,1297.65,1298.98,1356.23,1379.87,1405.22,1473.32,1449.14,1426.75,1439,1506.86,1506.86,1569.19,1590.8,1618.8,1669.12,1697.51,1726.38,1751.81,1832.08,1906.5,1948.85,2018.12,2003.15,1996.2,2032.4,2032.4,2140.91,2023.97,2064.15,2001.66,1880.36,1951.82,1998.86,2008.68,2041.99,2182.8,2182.8,2203.55,2157.21,2140.75,2103.15,2104.56,2121.72,2167.82,2194.97,2265.17,2288.26,2272.04,2050.81,2028.34,2098.86,2069.37,2062.12,1994.72,2078.42,2086.15,2036.53,1982.24,2022.88,1980.29,1961.49,1947.84,1889.26,1913.83,1892.84,1870.3,1817.26,1759.84,1710.07,1680.98,1804.15,1819.05,1847.68,1794.48,1861.17,1862.97,2006.19,2004,2013.21,1911.25,1911.25,2000.81,1965.16,1961.8,1938.48,2134.12,2086.54,2116.33,2153.31,2140.44,2069.37,2078.89,2048.39,1994.64,1910.24,1926.7,1904.31,1876.07,1921.94,1951.9,1962.66,1923.11,2037.24,2028.58,2032.32,2025.61,2056.43,2051.51,2019.37,1958.92,1980.76,1988.01,1893.08,1717.02,1653.67,1654.38,1689.01,1657.03,1605.08,1617.09,1539.55,1566.7,1604.3,1704.53,1715.85,1710.46,1733.16,1732.62,1637.99,1674.42,1745.1,1851.97,1894.33,1822.17,1827.71,1837.85,1881.53,1827.01,1827.01,1836.68,1841.59,1924.59,1904.47,1872.8,1863.05,1837.69,1862.19,1867.26,1892.77,1902.13,1870.14,1848.85,1866.63,1958.37,1977.48,1966.4,2006.5,1927.87,1985.28,1969.99,1969.99,2001.74,2039.42,1974.99,1938.32,1937.85,1860.08,1856.02,1852.59,1875.68,1832.86,1824.9,1772.48,1707.5,1707.5,1715.46,1681.44,1652.82,1655.23,1628.79,1631.44,1621.22,1424.65,1429.48,1489.39,1494.54,1461,1473.24,1465.83,1412.4,1443.91,1463.26,1478.7,1509.99,1467.55,1435.49,1472.07,1563.65,1559.75,1559.75,1511.47,1519.35,1539.94,1497.5,1555.46,1558.04,1576.06,1574.81,1580.74,1467.63,1409.9,1377.14,1393.6,1367.78,1386.73,1384.94,1322.07,1267.62,1275.96,1355.76,1336.42,1370.27,1348.12,1332.6,1346.64,1385.95,1402.8,1371.29,1371.29,1366.84,1299.83,1313.48,1334.78,1286.34,1349.37,1379.79,1339.85,1362.01,1334.31,1259.66,1225.57,1212.62,1169.56,1147.1,1108.09,1128.61,1264.73,1327.53,1312.78,1513.73,1429.72,1404.05,1404.21,1413.41,1441.26,1387.05,1362.94,1341.49,1314.19,1340.87,1385.02,1357.25,1363.88,1384.32,1364.74,1455.61,1404.99,1355.3,1398.2,1398.2,1378.78,1374.41,1394.69,1389.15,1375.19,1363.33,1365.13,1388.06,1384.47,1355.69,1331.27,1382.99,1423.4,1388.61,1462.17,1442.04,1442.04,1416.38,1427.61,1424.26,1461.46,1531.83,1540.02,1543.61,1637.06,1803.99,1922.02,1922.02,1962.04,1973.11,2046.36,2053.62,1880.21,1936.37,1970.77,2001.35,1938.48,1944.17,1865.93,1961.96,1921.94,1684.88,1718.11,1714.6,1810.55,1736.6,1810.31,1691.66,1619.98,1551.41,1565.14,1495.87,1551.09,1560.14,1540.56,1621.22,1570.91,1670.45,1685.89,1737.38,1724.74,1741.67,1643.3,1718.65,1663.19,1631.99,1605,1609.13,1670.21,1670.21,1642.83,1711.56,1795.49,1643.85,1687.06,1764.29,1779.58,1792.68,1796.43,1769.05,1777.55,1772.32,1902.75,1858.52,1950.18,1983.49,2004.94,1983.1,2031.77,2040.9,2012.74,1942.53,1877.32,1950.8,1878.65,1907.28,1880.36,1862.58,1699,1709.61,1712.8,1726.53,1723.1,1721.62,1707.19,1700.32,1666.62,2031.93,2099.88,2047.77,2024.44,2009.07,1949.01,1942.22,1894.33,1961.41,2250.74,2316.11,2505.75,2730.25,2562.46,2576.11,2427.43,2501.85,2642.42,2699.05,2668.08,2649.44,2750.22,2641.25,2638.44,2596.78,2596.78,2692.5,2785.56,2741.33,2792.11,2882.29,3036.2,3040.64,3128.01,3313.51,3261.48,3402.91,3611.89,3743.25,3433.33,3402.44,3284.57,3358.99,3606.12,3606.12,3542.54,3367.26,3256.1,3150.24,2958.66,3201.73,3206.48,3076.29,3080.82,3080.82,3079.26,3146.11,3091.89,3340.42,3228.09,3327.01,3327.01,3308.05,3238.16,3216.86,3171.62,3098.06,3105.39,3035.26,3122.47,3156.17,2992.98,3059.52,2950,2919.96,2820.9,2735.95,2562.54,2625.02,2776.59,2775.81,2775.81,2762.31,2812.63,2764.57,2635.08,2578.37,2362.06,2268.45,2199.41,2285.45,2220.47,2122.11,2177.18,2055.1,2049.01,1732.93,1798.69,1935.28,1877.48,1950.02,1856.65,1757.58,1839.88,1843,1940.12,2171.64,2247.7,2122.26,2130.61,2055.88,2021.63,2094.18,2205.73,2084.98,1867.73,1819.83,1730.67,2123.36,1968.9,1968.2,1968.51,1982.24,1884.26,1882.86,1882.86,1774.66,1856.34,1955.95,2024.36,2222.81,2230.07,2278.04,2201.05,2188.26,2240.44,2186.23,2147.93,2154.71,2221.8,2326.64,2483.59,2605.99,2712.15,2674.24,2730.1,2668.55,2682.04,2610.28,2660.36,2647.1,2647.1,2830.8,2784.08,2796.01,2702.64,2673.23,2685.55,2590.23,2220.86,2302.3,2407.15,2543.74,2546.39,2489.29,2537.65,2567.45,2467.76,2512.22,2512.22,2513.08,2719.95,2655.91,2555.13,2541.32,2524.55,2477.98,2345.75,2462.3,2459.96,2459.96,2292.94,2323.13,2308.08,2417.21,2445.6,2472.05,2424.31,2509.26,2491.63,2571.51,2562.46,2590.7,2594.21,2381.56,2465.49,2539.84,2505.59,2488.74,2404.73,2360.73,2412.45,2408.24,2495.53,2513.94,2571.51,2644.68,2658.8,2647.41,2617.76,2578.61,2614.49,2568.85,2526.65,2497.09,2652.32,2703.73,2743.28,2727.13,2698.89,2604.43,2604.43,2569.24,2606.14,2640.78,2736.8,2702.17,2706.62,2713.01,2876.98,3088.62,3198.61,3288.94,3322.01,3251.73,3323.65,3387.15,3321.94,3454.08,3302.75,3435.44,3457.36,3469.14,3584.12,3401.11,3352.98,3535.68,3378.41,3422.1,3397.52,3225.52,3400.33,3348.38,3394.48,3344.56,3426.93,3490.28,3452.6,3424.28,3502.37,3383.33,3529.2,3592.62,3600.11,3433.1,3561.5,3653.62,3465.55,3604.48,3478.42,3350.56,3473.11,3429.35,3358.99,3135.81,3154.22,3189.87,3130.04,3151.41,3083.08,3050.78,3258.98,3271.62,3327.63,3327.63,3355.63,3355.4,3348.38,3484.89,3545.66,3549.33,3429.04,3472.65,3521.63,3486.06,3580.22,3707.76,3821.42,3644.96,3770.63,3753.71,3812.44,3787.72,3786.47,3786.47,3706.82,3585.52,3544.88,3508.14,3417.26,3523.35,3377.4,3365.31,3399.55,3471.4,3502.21,3488.48,3426.08,3421.16,3412.81,3412.81,3270.45,3365.54,3505.33,3502.99,3394.87,3361.33,3365.7,3249.47,3357.51,3290.42,3291.59,3167.17,3098.52,3206.95,3255.4,3316.94,3340.81,3253.45,3256.33,3256.33,3203.21,3208.59,3211.63,3212.49,3118.96,3193.46,3256.02,3187.22,3139.87,3146.19,3061.24,3166.62,3163.58,3094.78,3109.99,3114.36,3181.29,3081.36,3051.64,3085.65,3114.59,3063.97,2966.61,2870.35,2970.9,2987.91,3010.69,2902.72,2822.53,2771.44,2899.92,2974.1,2812.86,2812.86,2752.25,2704.12,2677.6,2696.08,2722.06,2749.13,2841.02,3057.49,3033.7,3125.12,3061.78,3014.35,3022.86,2915.28,2935.41,2953.9,2933.23,2908.11,2976.99,3048.68,3061.86,3037.37,3110.38,3212.26,3341.44,3471.32,3381.22,3473.43,3458.06,3293.78,3198.22,3152.35,3254.93,3259.53,3323.18,3323.18,3382.31,3435.12,3448.7,3399.47,3244.16,3305.48,3305.16,3264.21,3050.08,3190.1,3094.39,2976.68,3113.66,3170.45,3207.27,3156.64,3092.05,3124.11,3124.11,3159.68,2976.83,2929.4,2926.21,2962.01,3212.65,3280.98,3317.65,3069.19,3069.19,3274.51,3142.91,3073.95,3171.38,3180.82,3079.41,3090.49,3077.07,3050.55,2970.83,2882.91,2955.93,2917.55,2493.81,2441.86,2412.14,2398.25,2327.11,2409.25,2427.66,2512.46,2553.57,2508.32,2492.56,2563.16,2581.1,2596.16,2554.81,2651.93,2669.95,2646.78,2627.83,2738.99,2692.26,2830.57,2722.06,2732.2,2697.64,2767.77,2720.5,2870.27,2777.76,2784.93,2935.96,2762.08,2762.08,2871.91,2869.18,2836.03,2850.69,2800.22,2781.58,2793.28,2856.62,2841.57,2927.61,2955.69,2965.21,2948.2,2902.72,2788.37,2752.41,2767.77,2762.31,2890.87,2954.37,2969.58,2947.19,2925.27,2985.33,2948.91,2927.06,2864.11,2827.29,2767.07,2871.13,2915.21,3014.74,2921.99,2903.58,3054.92,3178.48,3153.21,3146.03,3118.8,3150.09,3108.59,3004.76,2681.03,2794.37,2949.06,2962.56,3048.83,3100.4,3044,2962.24,2965.13,2993.29,2920.67,2697.64,3006.86,3000.78,2965.36,2965.36,3120.29,3227.39,3311.09,3312.11,3313.43,3203.36,2871.6,2871.6],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1869.05]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
