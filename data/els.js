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
  "updatedAt": "2026-12-07T09:44:52.478Z",
  "checkedAt": "2026-12-07T09:44:52.478Z",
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
  "history": {"updatedAt":"2026-12-07T09:44:53.541Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,108.87,110.14,119.12,119.12,123.04,121.43,121.54,125.12,122.81,126.15,132.6,132.14,133.64,133.41,133.41,139.06,133.06,133.53,130.65,130.65,131.68,131.68,129.49,130.41,132.37,131.8,129.03,123.96,121.89,121.89,113.13,113.82,112.56,112.33,114.17,120.28,119.24,121.2,122.93,122.24,119.47,138.94,141.47,141.01,157.03,153.11,156.22,154.61,156.45,155.41,152.76,153.23,149.42,151.27,151.27,161.29,164.52,164.98,162.67,175.12,166.59,172.35,160.14,150.12,150.23,150.35,152.3,153.57,160.25,164.52,162.44,161.06,157.26,155.41,165.9,159.22,162.44,158.87,157.83,157.83,157.72,157.95,161.87,167.63,168.66,163.13,163.25,152.88,155.76,150.92,150.92,147,141.82,141.82,147.35,149.19,147.93,151.04,149.77,151.27,155.41,154.49,156.91,153.23,156.91,118.89,119.7,116.36,117.4,115.67,117.28,124.31,127.53,129.72,131.57,146.89,129.03,129.95,131.45,127.19,125.46,125.46,126.5,126.73,126.73,128.11,128.92,125.92,125.58,129.49,138.59,142.63,148.62,141.47,139.29,137.79,135.6,132.49,131.8,137.44,145.62,161.06,165.67,163.25,162.21,154.38,152.42,145.16,143.78,139.98,139.98,151.96,150,153.92,159.1,160.02,164.63,155.88,160.37,158.99,155.3,156.11,158.99,159.91,163.13,162.56,170.05,162.67,160.71,156.8,157.95,154.03,152.53,151.15,154.72,151.04,147.81,139.63,140.9,147,150,145.51,142.17,142.51,138.82,140.21,143.78,144.01,143.2,140.9,139.98,145.97,149.77,151.96,151.96,148.85,148.16,145.51,141.13,144.59,141.71,140.78,141.24,144.24,150.69,151.15,158.29,154.49,153.23,145.28,143.43,146.77,146.77,146.89,146.43,154.61,153.34,153.69,152.42,155.18,157.83,159.91,163.59,163.82,164.29,163.13,162.1,160.71,159.1,162.44,164.17,142.05,138.36,136.41,125.46,126.61,124.42,125,128.11,137.44,138.82,134.91,128.11,129.72,127.76,128.11,127.53,129.61,131.11,130.65,131.34,130.99,130.99,131.11,133.06,128.69,124.77,125.46,123.62,115.55,114.17,115.21,115.67,114.52,117.05,114.06,116.47,116.71,118.55,126.5,126.15,126.5,125.46,121.43,121.43,120.51,121.31,121.54,118.43,126.5,133.06,139.63,136.87,141.47,136.18,137.79,139.86,138.48,138.48,137.21,140.32,143.66,145.05,145.74,149.08,146.43,142.97,149.19,153.46,148.27,158.29,152.65,143.43,133.29,134.22,133.64,129.26,130.3,134.56,135.71,140.55,140.44,136.18,136.18,138.48,135.02,136.41,139.06,143.09,144.35,139.52,137.1,136.06,137.21,135.48,141.01,137.9,134.79,132.72,134.1,130.88,132.03,132.14,131.68,128,129.72,125.69,122.47,120.28,115.21,113.02,115.78,115.78,109.79,110.02,112.56,115.44,110.71,109.79,114.98,113.13,116.13,114.4,116.24,121.2,119.35,116.47,115.09,115.67,116.24,111.87,127.19,128,125.35,128.23,126.38,125.92,129.95,133.53,133.76,137.67,139.75,137.67,140.9,143.43,147.7,147.7,149.77,149.65,149.54,150.92,154.49,155.99,155.99,153.92,159.22,158.18,165.9,171.08,171.08,180.53,171.54,175.69,181.22,182.6,188.02,187.21,188.25,197.12,192.28,190.32,180.3,182.03,174.08,178.57,172.47,176.38,172.7,174.65,172.81,172.81,178.57,188.48,191.36,190.67,187.44,190.78,187.44,191.01,194.35,194.12,192.51,190.09,191.94,186.52,184.91,211.41,218.2,223.73,211.18,212.9,216.47,213.02,223.85,225.35,225.58,220.05,219.59,227.3,230.65,226.96,222.7,227.76,230.18,235.02,240.78,256.8,276.27,291.01,288.59,290.32,286.75,289.98,289.98,323.27,328.46,320.74,315.44,344.35,346.77,371.08,351.15,376.96,373.62,367.86,359.56,359.22,357.37,375.69,375.23,370.85,375.46,355.88,361.98,334.33,327.53,320.05,315.09,304.84,313.82,288.02,291.47,303.46,302.53,324.65,314.52,306.68,272.58,288.36,289.06,262.56,222,203.11,194.12,198.16,209.79,232.95,233.06,229.26,238.25,251.61,244.24,242.28,219.24,225.92,239.75,247.58,238.02,220.16,221.31,215.78,215.78,223.27,231.34,242.51,245.85,246.89,245.39,273.16,243.32,243.32,245.39,224.19,230.3,230.18,235.94,228.8,229.26,216.94,224.65,209.22,206.68,195.05,191.82,191.82,206.22,201.5,205.3,212.67,216.94,196.43,218.89,236.98,239.06,232.6,227.42,233.53,233.06,234.79,227.3,233.29,239.29,239.29,227.65,228.11,240.21,252.65,232.49,221.77,266.01,281.22,282.37,278,268.55,267.97,261.18,265.55,264.52,262.9,263.25,266.47,272.81,272.81,275.92,275.92,275.58,280.65,284.68,278.92,270.51,271.08,272.81,269.24,270.74,258.18,254.38,253.57,264.52,270.62,269.35,262.9,268.32,267.86,299.54,296.08,321.31,303.8,299.19,295.97,286.75,288.71,294.01,303.69,308.18,334.33,335.14,333.87,328.69,313.82,320.62,320.16,320.85,314.86,321.77,316.71,318.89,318.89,324.65,322.24,327.88,318.66,321.2,319.01,318.32,308.87,325.92,325.12,315.9,307.14,312.1,313.48,322.12,302.3,314.75,317.74,322.7,316.82,307.37,315.09,315.78,303.69,304.61,304.61,334.68,323.62,322.93,315.78,317.74,340.67,339.86,366.59,373.39,382.83,373.39,370.74,361.64,349.77,336.41,350.81,351.38,345.74,335.25,337.1,332.49,344.7,354.15,349.88,359.45,359.91,359.33,359.33,362.9,369.12,381.91,389.29,380.88,382.6,396.2,389.98,387.1,380.18,374.54,378.46,385.83,392.97,387.9,391.94,385.71,390.21,350.81,344.01,339.17,322.47,332.49,336.29,390.78,393.89,373.62,369.93,348.39,341.82,359.22,362.67,353.92,365.21,367.51,340.32,348.85,347.93,354.61,362.33,362.33,362.33,355.99,356.57,362.9,352.07,351.38,348.27,342.86,348.04,353.57,355.18,357.03,350.46,348.96,346.2,353,340.09,340.32,339.52,330.88,333.99,331.34,326.15,330.41,334.22,333.29,325.23,327.88,326.96,342.74,351.73,353.92,354.95,358.76,356.8,369.01,363.02,361.29,365.44,376.84,388.13,380.53,381.68,390.9,401.96,418.09,416.47,413.94,417.97,418.09,418.32,422.93,432.26,441.82,444.24,459.45,475.69,472.12,455.3,451.04,458.41,449.19,454.03,454.03,451.04,446.2,448.16,457.26,456.45,456.57,448.5,454.38,454.72,490.67,474.08,487.9,492.74,487.33,493.43,508.64,523.73,536.18,536.18,537.21,532.03,524.42,528.34,565.67,559.91,557.49,555.88,551.04,564.17,554.95,561.64,555.41,559.33,573.39,586.75,586.75,588.13,592.51,595.74,580.07,567.51,582.14,547.35,561.98,541.47,553.23,569.7,574.19,568.2,572.93,602.07,619.82,620.85,628.23,637.21,637.21,655.41,678.57,659.79,613.82,565.9,548.04,547.12,507.03,523.96,546.77,538.59,577.3,554.26,559.79,498.5,522.81,526.5,449.42,505.76,445.97,482.49,450.69,458.76,456.34,479.72,532.49,514.17,547.24,536.64,551.38,523.96,503,512.56,490.67,547.47,547.93,562.1,557.37,557.37,586.87,632.83,633.53,656.11,652.07,656.34,609.68,644.24,644.01,647.24,650.81,639.52,618.2,603.57,574.65,605.53,601.27,600.92,598.5,612.79,642.17,619.35,601.15,628,624.42,628.92,639.06,649.65,629.61,635.6,635.6,612.79,607.6,596.08,619.82,617.86,616.82,607.49,606.34,611.75,610.25,649.65,661.75,608.64,616.36,629.95,627.42,628.46,622.58,624.77,630.88,622,603.57,598.27,577.19,579.26,606.11,605.76,603,603,615.21,609.79,615.55,659.68,643.78,617.4,630.41,637.56,632.72,634.1,661.98,656.68,711.87,686.29,799.54,794.59,778.92,876.61,900.92,892.05,894.82,979.72,982.83,998.96,977.53,947.47,885.71,951.73,942.86,936.64,949.54,940.78,934.22,953.57,965.55,957.14,994.82,991.01,965.44,985.6,1046.31,1061.98,1039.4,950.92,944.82,944.82,906.57,943.66,909.91,879.49,897.47,909.33,883.18,881.91,863.25,897.93,895.16,860.94,873.5,899.31,915.67,942.05,944.59,977.65,942.4,992.51,973.27,998.73,996.66,957.37,971.08,982.49,970.16,957.72,958.18,944.7,939.63,912.44,914.98,944.24,947.35,908.76,880.18,898.85,867.4,860.6,882.26,937.21,956.22,989.4,957.6,898.5,936.41,942.86,938.13,964.63,960.37,950.92,985.48,975.12,982.83,980.07,998.96,998.96,1004.49,1067.51,1067.17,1079.95,1063.48,1083.41,1083.76,1070.51,1034.91,1055.99,1055.88,1091.94,1118.89,1115.78,1115.67,1105.07,1074.08,1073.27,1054.72,1057.72,1057.72,1055.3,1044.01,1063.25,1056.57,1063.36,1068.78,1040.67,1096.31,1089.63,1120.39,1098.62,1057.37,1045.97,1016.24,1016.24,1030.53,1022.47,1054.49,1069.01,1084.45,1091.13,1023.5,1008.29,986.64,1009.91,1023.73,1012.56,1011.98,1012.67,1053.8,1047.35,1063.94,1067.51,1080.3,1080.3,1053.69,1036.18,1021.2,1032.03,983.53,976.27,1001.61,949.54,973.62,995.28,969.24,931.57,895.74,904.61,852.07,904.72,893.09,935.83,933.76,950.46,953.34,951.96,900,910.83,925.12,903,881.11,878.11,891.82,888.71,875.58,904.38,934.22,934.22,938.13,938.25,947,960.25,953.46,905.3,923.85,904.95,956.34,946.43,934.45,913.25,940.21,910.83,953.46,983.99,981.68,967.97,966.71,940.32,904.95,905.65,896.66,897.35,907.95,875.46,885.14,859.91,842.05,859.33,860.02,857.6,878.23,899.31,889.06,892.17,897,902.53,903.46,922.58,922.58,930.99,944.35,924.88,939.86,937.21,931.91,921.2,939.63,936.75,939.52,927.07,922.93,974.19,975.23,951.5,962.9,965.67,991.94,986.41,1003.23,1031.34,1082.14,1075,1091.01,1091.01,1088.36,1043.09,1033.87,1047.24,1046.2,1039.86,1025.92,1001.5,989.52,997.47,1003.57,1030.07,1050.81,1061.64,1057.83,1048.73,1128.23,1186.06,1223.39,1251.5,1296.77,1368.32,1294.35,1268.55,1239.4,1226.73,1240.55,1226.96,1273.62,1238.25,1239.17,1191.71,1194.7,1205.65,1253.11,1240.21,1247.7,1235.83,1283.41,1282.49,1275.58,1267.17,1258.06,1266.36,1266.36,1257.49,1223.16,1222.93,1211.98,1207.37,1218.09,1216.59,1223.73,1196.77,1169.93,1184.56,1202.53,1222.93,1218.89,1246.08,1169.59,1156.11,1185.48,1180.3,1155.99,1172.93,1194.01,1226.38,1210.37,1205.99,1210.14,1257.6,1290.21,1291.71,1341.36,1340.21,1340.9,1374.77,1380.41,1409.68,1416.24,1408.76,1395.85,1385.14,1442.74,1470.39,1503.8,1584.1,1570.74,1729.95,1715.67,1611.41,1682.14,1703.8,1687.67,1756.34,1743.55,1785.94,1790.44,1757.14,1727.19,1817.97,1817.97,1783.53,1865.32,1824.54,1717.86,1735.94,1659.1,1602.07,1668.78,1673.27,1591.01,1596.2,1541.47,1562.21,1687.79,1597.23,1586.98,1564.52,1661.87,1657.6,1683.64,1683.64,1778.34,1764.4,1708.06,1672.23,1657.83,1730.88,1663.82,1568.55,1569.47,1520.74,1520.74,1581.91,1583.76,1529.26,1576.96,1576.96,1519.93,1477.76,1404.26,1368.78,1342.51,1280.3,1275.46,1182.03,1212.44,1316.24,1345.39,1414.29,1383.41,1423.96,1424.77,1477.3,1530.53,1448.96,1303.92,1316.47,1399.42,1355.88,1294.59,1311.41,1311.41,1332.37,1264.52,1343.43,1394.7,1420.97,1311.41,1362.67,1290.09,1248.96,1186.06,1215.78,1279.38,1226.5,1201.5,1178,1259.56,1329.15,1286.75,1307.14,1335.48,1322.35,1312.44,1388.59,1378.69,1385.25,1419.7,1373.5,1259.68,1246.43,1273.39,1230.65,1194.35,1194.93,1163.59,1121.77,1095.62,1126.04,1072.12,1072.12,1081.68,1116.71,1083.18,1035.14,1015.44,1044.82,981.11,978.23,1032.72,985.25,1035.02,1049.88,1145.39,1081.45,1098.39,994.93,1022.24,1012.9,1003,1095.85,1085.71,1180.53,1109.22,1113.71,1077.19,1095.28,1050.23,1067.4,1137.67,1178.11,1178.11,1173.5,1166.13,1251.04,1224.65,1217.17,1212.9,1173.96,1138.25,1092.4,1002.19,1002.19,1028.8,945.28,939.75,939.75,965.32,964.86,949.65,1003.23,992.63,930.65,898.5,880.99,848.73,848.73,866.36,868.09,913.59,914.17,886.52,879.72,893.09,905.53,934.45,938.13,989.4,1030.3,1049.42,1014.98,1008.53,982.14,1034.79,1056.11,1088.36,1114.98,1143.89,1130.07,1197.12,1178.69,1152.88,1100.69,1141.13,1130.41,1161.64,1163.71,1154.38,1132.14,1157.14,1105.41,1069.59,1065.55,1068.32,1119.59,1050.46,1019.47,1001.61,977.76,948.5,924.42,924.42,906.91,917.17,953.69,984.45,975.12,887.44,892.28,883.18,881.45,884.45,866.94,858.06,800.69,782.95,763.82,773.85,787.56,738.94,729.95,761.64,782.26,782.72,781.68,673.27,666.01,663.94,666.47,679.03,644.47,667.74,667.28,659.33,665.55,677.65,676.27,708.18,688.13,675.12,714.4,691.94,687.33,675.46,692.51,716.47,726.73,735.6,690.32,788.82,833.76,847.12,879.84,837.56,851.38,847.58,834.79,866.94,880.18,880.18,865.67,843.2,845.51,894.35,892.63,863.82,848.16,809.56,808.06,811.87,790.21,814.17,825.46,794.12,766.47,753.57,744.12,749.42,779.72,735.71,743.32,743.32,728.92,720.85,746.77,746.2,746.2,737.56,744.93,718.09,736.87,774.65,783.99,795.62,815.67,817.97,817.97,824.77,812.56,780.07,807.26,881.68,860.6,863.02,865.9,868.66,834.68,865.78,975.12,1017.4,991.82,964.06,989.75,975.69,958.64,938.71,957.72,990.21,981.34,922.58,904.38,904.38,884.45,882.6,918.78,899.65,907.49,905.3,901.96,926.73,939.17,935.02,945.97,983.53,968.09,952.42,944.82,1007.49,1033.18,1112.9,1127.19,1115.32,1105.18,1124.19,1155.3,1128.46,1113.02,1089.4,1107.03,1127.65,1129.15,1112.44,1104.49,1066.36,1065.32,1065.32,1100,1083.29,1063.71,1060.94,1057.03,1035.37,1034.33,1036.18,1038.13,1018.78,1008.87,965.44,990.09,1007.37,1029.61,1033.29,1035.83,940.32,997.81,1035.02,1094.93,1095.16,1117.74,1118.66,1097.47,1122.12,1169.12,1195.28,1243.43,1219.12,1244.24,1245.62,1247.35,1386.52,1463.48,1463.48,1443.2,1361.87,1376.38,1357.83,1358.64,1431.22,1357.49,1394.59,1439.17,1488.36,1434.68,1466.94,1431.34,1383.41,1383.41,1370.16,1291.59,1275.35,1267.4,1238.59,1271.77,1269.24,1281.57,1312.33,1334.33,1334.33,1312.79,1307.37,1303.8,1308.53,1282.49,1320.05,1335.48,1335.71,1363.13,1358.64,1341.36,1270.16,1278.23,1274.31,1301.84,1268.32,1279.95,1301.38,1317.97,1354.84,1259.79,1303.57,1334.33,1345.74,1304.49,1272.7,1269.93,1239.29,1290.09,1282.83,1234.91,1203.23,1214.86,1246.77,1217.28,1260.71,1172.81,1178,1182.14,1220.28,1228,1217.97,1260.94,1260.94,1276.27,1258.99,1228,1222.23,1213.36,1213.25,1240.9,1228.46,1169.24,1179.38,1170.62,1155.99,1107.26,1108.29,1121.89,1105.53,1129.84,1183.87,1184.56,1189.75,1153,1198.96,1185.6,1235.48,1232.37,1255.88,1247.81,1253.34,1210.71,1226.5,1211.29,1177.07,1179.72,1172.93,1152.19,1171.31,1106.68,1079.15,1110.94,1108.06,1134.79,1244.7,1242.28,1293.2,1287.44,1307.03,1308.64,1307.49,1366.24,1345.51,1381.11,1359.45,1380.53,1389.63,1400.12,1372.81,1411.41,1411.41,1409.1,1413.02,1405.65,1426.84,1395.85,1398.5,1366.01,1363.82,1345.85,1478.92,1485.25,1548.5,1585.37,1592.05,1589.86,1603.11,1600.23,1614.63,1560.71,1611.87,1608.29,1608.29,1652.19,1682.83,1713.82,1698.27,1596.54,1558.99,1566.94,1596.54,1684.1,1719.59,1711.29,1705.3,1688.48,1688.48,1828.8,1845.28,1874.08,2007.26,1937.56,1940.32,2054.03,2077.53,2042.05,2048.73,1982.26,1931.91,1964.06,2046.77,2007.26,1934.1,1969.35,1951.04,1987.1,1980.53,1976.27,2058.76,2036.41,2003.11,2003.11,1908.87,1892.74,2095.16,2033.64,2027.76,2050.69,2033.87,2218.09,2334.56,2365.9,2363.25,2426.61,2435.25,2389.29,2285.6,2335.94,2244.12,2155.07,2201.15,2196.43,2090.09,2070.62,2058.53,2069.7,2057.95,2049.19,2069.01,2079.38,2079.38,2112.21,2058.76,2082.6,1910.48,1963.36,1957.37,1967.51,1925.58,1964.29,1881.11,1847,1883.18,1774.42,1786.64,1689.4,1712.44,1754.26,1748.16,1771.43,1813.36,1845.62,1824.65,1662.1,1683.87,1735.02,1794.7,1779.15,1769.82,1755.65,1750.23,1734.56,1764.52,1839.52,1873.5,1894.82,1916.24,1897,1906.91,1848.27,1916.59,1916.59,1977.07,1902.53,1921.08,1922.81,1884.22,1843.2,1914.4,1921.43,1933.99,1847.23,1831.34,1846.08,1842.17,1839.06,1824.88,1781.45,1781.45,1863.82,1857.49,1846.2,1846.2,1814.98,1837.21,1868.78,1816.71,1892.97,1888.25,1888.25,1980.41,2058.64,2040.32,2119.35,2096.08,2092.28,2071.77,2045.51,1836.75,1794.59,1746.31,1795.74,1774.19,1666.24,1593.55,1612.79,1610.02,1594.93,1664.52,1526.96,1526.5,1553.23,1499.77,1482.37,1570.51,1546.89,1575.69,1625.92,1621.54,1697.7,1711.52,1788.94,1801.84,1818.09,1747.7,1785.48,1728,1733.87,1686.18,1676.15,1711.52,1711.52,1577.65,1622.93,1606.45,1547.81,1591.59,1645.62,1726.5,1736.98,1754.72,1752.07,1737.56,1708.41,1805.76,1796.66,1805.88,1823.96,1866.59,1929.61,1893.43,1890.32,1840.44,1840.78,1876.15,1968.89,1969.7,1990.78,1970.28,1891.47,1934.22,1904.03,1804.61,1798.73,1800.12,1796.89,1819.12,1775.23,1761.64,1767.74,1799.88,1842.4,1915.32,1711.98,1659.79,1634.33,1621.08,1632.03,1671.66,1726.04,1704.49,1697.58,1654.72,1604.84,1599.54,1554.15,1600.58,1605.88,1585.25,1583.99,1593.89,1625.92,1586.64,1569.59,1569.59,1580.41,1636.64,1635.71,1658.87,1628.57,1596.66,1507.72,1471.66,1499.42,1504.61,1462.1,1459.56,1440.32,1398.73,1369.59,1373.39,1435.48,1454.95,1454.95,1440.78,1442.28,1410.6,1391.59,1389.75,1444.35,1492.51,1466.94,1403.69,1403.69,1336.87,1351.61,1337.44,1382.03,1364.52,1399.31,1399.31,1408.76,1425.69,1417.51,1415.21,1325,1315.32,1351.96,1369.35,1335.83,1316.47,1376.73,1290.44,1269.12,1239.17,1272.81,1279.95,1287.1,1288.13,1303,1303,1316.59,1321.31,1315.32,1276.96,1245.51,1197.7,1206.68,1146.43,1150.46,1131.68,1160.71,1171.31,1138.82,1155.65,1113.25,1114.75,1161.18,1130.3,1163.25,1204.95,1192.51,1223.85,1234.33,1226.27,1311.64,1322.7,1269.47,1228.69,1189.17,1183.64,1184.1,1186.18,1080.65,988.02,963.59,901.04,1115.67,1021.89,1076.04,1088.71,1097.81,1017.17,1008.06,1008.06,985.71,993.78,1041.36,1088.36,1113.48,1110.48,1106.68,1121.54,1113.48,1138.25,1158.87,1136.18,1156.22,1171.66,1184.79,1245.62,1295.62,1356.22,1324.77,1349.88,1321.89,1307.72,1291.01,1275.46,1270.85,1270.85,1319.82,1300.23,1302.19,1275.69,1320.62,1351.5,1366.13,1332.83,1338.59,1402.42,1419.82,1395.62,1365.21,1338.25,1456.11,1464.29,1460.71,1460.71,1477.42,1492.86,1594.82,1652.07,1655.3,1656.8,1634.79,1568.09,1595.85,1588.82,1588.82,1553,1587.79,1594.59,1660.83,1686.87,1684.79,1792.74,1844.24,1848.04,1808.64,1808.76,1782.49,1827.76,1867.74,1917.86,2000.69,2044.24,2068.09,2031.22,1978.11,2036.64,2008.18,1879.26,1986.17,1990.32,1984.79,2015.55,2124.65,2084.68,2045.05,2029.26,1918.78,1903.23,1886.06,1932.72,1882.03,1919.59,1925.46,1942.17,1873.62,1873.62,1870.05,1867.86,1863.94,1741.24,1744.35,1795.16,1838.02,1793.43,1826.84,1856.68,1848.62,1833.64,1819.35,1813.25,1840.9,1853.69,1853.46,1857.95,1837.1,1858.99,1863.94,1889.52,1955.41,1897.12,2346.89,2436.75,2713.82,2683.06,2475.81,2493.32,2512.56,2748.85,2702.3,2685.25,2771.43,2742.28,2652.42,2707.26,2913.82,2991.59,2972.47,3045.28,2935.94,2950.69,2991.36,2880.76,2953.11,2738.48,2690.55,2810.83,2736.41,2982.6,2856.68,2843.43,2770.97,2653.11,2575.46,2373.5,2347.7,2477.53,2374.77,2468.2,2468.2,2506.11,2531.8,2479.72,2506.91,2488.25,2511.18,2547.35,2553.23,2550.92,2551.04,2428.34,2391.47,2409.79,2282.37,2316.36,2458.87,2476.38,2475.81,2477.42,2477.42,2476.84,2483.99,2480.88,2467.28,2574.54,2547,2469.47,2419.59,2358.06,2340.67,2392.74,2545.74,2576.04,2625.81,2670.85,2670.85,2671.89,2877.88,2923.16,2991.7,2895.28,2903.57,2911.75,2905.3,2727.3,2837.21,2789.29,2306.34,2217.74,2401.38,2488.48,2460.48,2460.6,2372.58,2388.48,2388.48,2339.63,2305.53,2342.97,2305.88,2264.98,2463.59,2429.26,2346.54,2306.57,2288.25,2199.88,2328,2297.81,2216.94,2335.02,2341.36,2359.79,2278.11,2228,2264.75,2261.64,2297.93,2364.86,2319.47,2335.02,2366.01,2537.67,2347.58,2327.07,2258.53,2343.66,2421.77,2505.76,2505.76,2536.64,2552.19,2670.74,2726.27,2823.04,2843.66,2938.59,2973.73,3205.76,3207.26,3167.63,3277.53,3496.08,3517.63,4007.03,3855.18,3723.62,3883.76,4083.99,4153.69,3934.79,4092.86,4854.72,4705.76,5244.12,5285.6,5164.63,5132.49,5180.88,4885.94,4850.11,4770.16,5156.45,5179.61,5386.06,5386.06,5805.18,5708.99,5968.78,5945.85,5877.07,6008.52,6250.23,6027.65,5373.04,5648.96,5478.23,5211.98,5627.3,5893.66,6304.84,5844.35,5904.15,6190.9,6190.9,6355.18,5989.05,5987.79,6135.6,6008.99,6215.32,6692.51,6231.34,5965.67,5965.67,6360.02,5945.97,5960.94,6298.62,6427.3,6156.57,6314.86,6096.08,5771.2,5711.52,5801.5,6272.23,6363.25,6217.63,6013.25,5702.19,5237.56,4948.85,5592.05,5485.6,5583.41,5974.42,5553.57,5636.87,5568.66,5409.68,5464.52,5563.71,5564.63,5926.15,5829.49,5580.53,5373.5,5408.53,5452.19,5262.1,5520.51,5540.67,5491.59,5363.82,5423.04,5295.05,5265.67,5255.3,5501.96,5501.96,5826.5,6003.46,5801.84,5946.2,5684.45,5808.76,5904.38,6279.84,6449.54,7091.24,7186.29,7080.76,7249.54,7265.32,7003.11,6999.65,7047.93,7093.66,7303.11,7278.23,7481.8,7440.78,7150.69,7005.76,6846.08,6976.15,6576.27,6477.3,6091.59,6198.73,6160.6,6367.74,5851.73,5953.8,6120.74,6454.61,6664.06,6525.58,5815.67,5378.34,5574.88,5631.11,4658.99,5173.27,5859.22,5935.6,6369.82,6743.09,6152.76,5809.68,5799.65,6107.6,5635.83,4889.29,5224.19,4761.17,4677.76,4677.76,4891.01,4928.34,5342.17,5273.62,5650.11,5197.47,5197.47],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.39,101.76,101.81,103.01,102.21,103.42,103.72,103.68,104.37,104.09,104.05,104.19,104.19,104.34,104.34,104.12,104.72,104.72,105.5,105.58,105.54,105.69,105.31,105.22,105.27,104.6,105.8,104.85,104.54,104.83,104.71,105,104.16,104.43,105.85,105.63,105.13,103.83,102.81,103.71,103.54,104.16,103.06,102.97,103.05,104.31,104.09,105.19,105.3,105.78,105.37,105.3,105.41,106.27,106.27,106.1,105.15,105.32,105.64,107.89,107.72,108.31,107.8,107.73,107.87,108.52,108.72,108.7,108.18,108.5,109.47,109.74,109.4,109.15,108.86,109.86,109.61,109.39,110.27,110.6,110.8,111.42,110.52,110.8,110.51,111.05,111.25,110.76,110.43,110.38,109.74,109.74,109.74,108.51,108.87,109.48,109.48,113.85,114.03,113.89,113.4,113.28,113.28,113.87,114.13,115.46,116.44,115.91,116.13,116.02,115.32,115.76,115.9,115.9,114.09,113.37,114.15,113.82,114.41,114.14,114.14,113.9,113.9,113.33,113.12,113.52,114.31,114.31,113.11,112.94,113.42,114.12,112.78,113.23,112.89,112.2,112.78,113.92,113.32,113.12,113.16,112.78,113.35,112.61,112.52,110.47,109.54,111.12,110.73,110.7,110.18,110.23,110.69,110.26,111.87,112.27,112.21,111.91,110.71,111.39,111.37,109.85,109.9,110.54,111.11,111.17,110.36,109.77,109.77,110.09,110.32,111.62,111.57,111.88,110.38,109.27,108.4,109.82,110.17,110.89,110.18,109.67,108.95,109.97,109.43,109.63,109.43,108.87,107.83,108.32,108.89,109.6,109.17,108.87,109.28,109.72,109.72,111.23,111.79,112.12,112.23,111.88,112.24,112.38,112.2,112.65,112.7,112.59,112.54,113.14,113.41,114.4,114.65,114.75,114.41,115,114.67,114.9,114.53,114.8,114.74,114.71,114.77,114.82,115.19,114.63,114.73,114.85,114.91,114.3,115.75,116.23,116.55,116.92,117.67,117.39,117.43,117.19,116.44,116.32,114.97,114.37,113.76,113.18,112.84,113.45,112.9,113.34,113.91,113.38,113.68,113.97,113.42,114.04,114.25,113.61,112.26,113.81,113.63,113.34,113.71,114.3,114,114.58,113.99,113.17,113.31,114.87,114,113.06,113.64,113.08,113.08,113.08,112.98,112.16,111.51,111.51,111.7,113.58,114.81,115.09,115.3,114.88,114.42,114.97,114.94,115.27,114.97,115.23,116.13,116.65,116.87,115.94,115.53,116.08,115.94,114.78,114.86,113.85,112.13,110.71,108.04,109.94,107.48,105.85,107.19,106.32,107.24,107.87,109.06,108.45,109.32,109.16,109.22,109.52,110.21,110.05,109.44,108.18,105.81,106.78,106.86,107.48,108.63,108.86,109.14,108.12,107.92,108.65,109.39,108.04,108.59,108.24,106.55,104.96,104.34,105.56,106.02,106.98,106.98,106.98,106.51,106.3,109.16,108.46,108.68,109.44,108.83,109.6,109.73,109.51,110.68,111.1,110.96,111.2,111.8,111.73,110.93,111.58,111.98,112.55,112.55,113.1,112.31,113,113.43,113.23,113.6,113.6,113.47,113.48,113.43,113.39,114.32,113.73,113.73,114.16,112.72,112.08,111.87,110.83,109.1,109.51,108.41,109.91,110.42,110.01,110.14,110.11,109.71,110.76,110.61,110.74,112.25,111.55,110.32,109.33,109.46,108.31,109.53,107.22,107.21,108.11,107.11,108.06,107.32,108.4,108.59,109.51,109.75,110.13,110.54,108.91,109.65,109.94,109.77,110.03,110.91,110.48,110.11,109.92,110.85,110.38,111.68,112.25,111.78,112.2,112.2,110.41,110.83,110.85,111.52,111.18,111.2,109.04,108.51,108.5,106.9,107.49,107.34,108,108.57,108.85,108.82,109.08,109.99,109.72,109.99,109.19,107.98,108.04,106.91,105.52,104.89,104.81,105.32,105.39,105.87,106.09,106.44,106.49,106.88,107.2,108.3,109.18,108.54,108.83,109.26,109.79,108.18,108.65,107.85,108.38,107.41,106.47,105.33,105.71,103.97,102.13,101.66,102.17,103.66,103.21,102.21,102.18,101.52,99.96,99.62,100.71,99.77,100.4,100.16,101.76,101.97,102.3,102.39,102.07,103.31,103.03,102.78,101.65,102.63,102.01,101.53,101.23,100.58,99.17,100.37,99.5,99.84,100.97,100.77,100.83,101.02,100.98,102.32,101.5,100.26,96.94,97.34,96.01,97.23,98.91,99.04,98.42,97.5,96.75,97.11,95.48,95.49,95.49,95.49,95.49,93.48,95.04,95.04,95.04,94.03,96.81,96.54,97.22,97.71,97.88,97.7,97.23,97.64,97.93,97.68,99.77,99.45,99.06,99.04,99.49,100.67,99.84,100.36,100.62,100.55,100.92,100.73,102.32,102.24,100.27,99.79,100.74,101.54,101.91,101.29,103.15,103.26,103.09,103.73,103.87,104.08,104.38,104.68,104.47,104.97,105.41,105.57,105.89,105.81,105.3,104.5,105.16,105.15,105.77,106.36,107.76,107.82,108.49,107.32,107.17,105.2,105.04,105.64,105.72,105.67,106.67,107.74,108.07,109.33,109.54,109.71,109.41,108.75,108.99,109.33,109.73,109.81,110.22,110.68,111.36,111.36,111.36,111.51,111.47,111.13,111.4,111.45,111.85,111.85,111.03,111.46,110.21,108.24,108.75,106.63,106.96,105.68,107.07,107.75,109.43,109.02,107.24,107.77,107.78,105.89,106.63,107.06,106.58,104.95,104.95,104.4,105.03,106.09,106.29,106.24,107.52,107.52,108.24,107.78,107.9,107.54,107.67,109.89,109.94,110.37,110.33,109.97,109.61,109.57,109.55,110.55,111.31,111.64,112.68,112.79,112.28,112.14,111.7,111.43,111.28,111.31,111.46,112.07,111.44,110.84,110.75,111.06,112.43,112.43,111.71,112.16,112.14,110.2,110.33,110.33,107.44,105.37,104.76,105.34,107.42,106.09,105.87,106.84,104.66,104.47,105.95,107.22,106.62,108.04,107.37,106.11,106.57,107.26,107.1,108.56,109.05,109.24,108.86,109.82,110.9,111.23,111.23,111.35,111.92,112.62,112.98,111.97,112.06,112.28,113.06,113.66,112.56,112.41,111.8,112.41,112.85,113.6,111.97,108.63,108.76,109.69,110.47,109.25,110.18,111.19,113.61,113.18,114.52,114.54,114.21,113.91,114.57,114.72,114.79,115.25,115.35,115.39,115.27,115.21,114.71,115.32,116.64,117,117.39,117.96,117.74,117.65,118.14,117.73,117.39,118.12,117.91,117.64,117.24,117.1,117.35,117.99,117.93,118.16,117.89,117.86,115.42,114.92,116.48,116.1,117.51,116.87,116.85,117.35,117.95,118.74,120.07,119.19,118.99,119,120.19,120.19,120.19,120.19,120.19,120.37,119.29,119.29,119.29,120.09,119.42,119.64,120.06,120.8,120.6,120.29,120.13,119.95,120.11,121.2,120.9,120.59,119.97,118.92,120.27,117.05,118.36,118.91,117.46,115.87,116.52,118.78,120.23,121.11,120.88,120.72,121.76,122.67,122.42,122.24,122.63,122.1,123.01,121.66,120.94,116.09,113.69,113.86,109.98,105.96,106.26,107.31,108.86,107.04,102.86,94.17,92.61,92.47,81,82.3,77.98,80.53,75.93,78.1,81.1,79.1,86.41,89.11,90.63,86.84,88.01,88.69,85.3,85.56,84.75,88.98,90.94,90.74,92.06,92.06,92.06,92.86,89.37,89.5,91.92,92.59,88.83,90.22,90.78,89.4,91.72,93.31,95.35,93.18,93.18,89.63,91.52,90.5,91.67,92.55,91.77,91.79,89.44,87.84,88.18,92.67,92.37,93.64,93.64,92.46,94.56,95.45,97.1,98.48,97.07,97.07,100.53,104.05,103.8,107.7,107.13,105.68,104.82,100.07,100.37,99.81,103.2,103.98,103.43,104.04,103.16,104.98,101.71,102.44,101.97,102.86,102.92,102.74,105.66,104.84,106.61,105.71,104.58,103.78,104.9,106.61,105.7,107.51,107.1,107.11,107.83,108.37,107.27,107.3,105.37,105.11,105.13,105.03,102.1,101.02,103.37,103.57,104.01,103.12,103.51,103.74,106.04,107.03,106.38,105.18,105.21,104.69,105.58,104.19,103.74,106.03,105.97,106.83,106.01,105.52,104.15,104.31,106.22,105.15,103.77,105.47,103.98,105.81,105.43,105.52,105.55,106.05,106.26,105.55,104.5,100.6,100.7,101.21,100.55,99.84,102.58,102.29,101.63,101.65,101.55,102.48,102.9,102.9,103.61,104.17,104.96,104.36,104.17,101.61,103.29,103.19,102.73,101.22,100.93,101.8,98.82,97.72,94.31,94.2,94.14,96.1,98.62,100.6,102.33,101.97,108.45,109.56,110.34,109.1,109.22,110.31,110.38,110.82,109.86,110.35,110.21,111.64,111.76,111.73,112.27,111.15,112.19,112.06,111.93,112.64,112.34,112.21,112.31,112.1,110.93,111.51,112.07,112.75,113.32,112.84,109.75,111.31,112.63,112.63,112.63,113.79,113.98,113.66,113.66,113.43,112.91,114.92,115.28,116,115.22,114.95,115.09,115.88,114.55,114.65,114.42,115.33,115.15,114.64,113.08,114.34,112.54,113.2,110.79,112.37,114.26,114.88,115.91,116.34,116.65,116.51,116.11,116.85,117.61,118.84,118.59,117.75,117.15,118.18,117.75,117.4,117.94,117.28,115.73,117.96,118,118.16,117.9,116.78,119.76,120.49,121.57,122.39,121.99,121.88,122.55,122.52,123.08,122.11,122.01,121.79,121.97,121.97,123.05,123.57,124.95,124.73,125.58,125.58,125.58,126.36,125.92,126.59,126.62,126.09,126.25,126.54,127.09,128.35,127.93,125.4,126.55,127.77,127.72,127.96,127.68,127.78,127.2,126.49,127.31,124.9,127.39,127.28,128.39,128.04,125.58,125.62,125.62,127.85,127.52,127.47,125.28,127.29,128.12,128.12,128.44,128.31,128.55,129.54,128.55,129.58,130.11,129.82,130.14,130.41,130.35,130.38,130.36,131.33,131.52,131.87,132.13,132.33,129.95,130.87,131.22,129.71,131.19,131.14,130.16,130.72,129.34,129.81,129.98,130.08,128.97,129.8,127.03,129.46,130.27,130.31,130.46,129.09,128.44,125.02,125.91,128.15,129.18,130.77,130.56,129.36,130.58,131.01,130.14,131.01,131.05,131.91,132.42,132.85,132.94,133.27,133.86,134.5,134.61,133.74,133.55,133.33,131.27,131.99,132.91,132.97,133.06,132.7,133.38,133.62,133.55,134.53,134.68,133.73,135.13,134.46,132.94,132.93,132.72,133.33,133.4,131.94,132.7,131.46,128.69,130.4,132.08,133.5,132.34,132.56,129.17,129.85,128.83,128.42,127.18,129.38,127.7,130.43,129.63,129.61,129.05,129.95,132.04,133.12,132.12,132.61,132.78,132.25,133.31,133.29,134.43,134.33,134.74,135.27,136.22,136.72,137.15,137.91,138.85,138.52,138.27,138.4,138.69,139.08,139.59,140.07,140.05,139.51,138.64,138.08,136.33,136.09,136.63,130.15,130.78,129.3,133,130.74,129.85,131.66,136.09,134.72,133.93,133.64,133.12,131.9,132.38,133.72,132.43,130.71,132.87,134.21,135.76,135.76,136.46,137.22,136.36,137.04,137.04,137.86,139,139.78,137.63,137.03,134.92,136.26,137.37,137.35,135.96,136.91,135.5,135.84,136.83,134.6,129.03,129.79,132.54,133.18,131.65,132.85,134.44,134.36,131.79,130.05,131.13,131.41,133.79,133.57,132.24,129.35,131.87,131.66,130.9,129.66,126.84,126.84,126.45,121.86,126.36,124.89,119.85,121.59,119.08,113.17,111.77,111.55,119.85,116.2,117.33,119.06,118.96,123.79,123.65,124.19,123.54,124.95,123.14,122.95,123.09,123.7,127.37,126,124.2,124.71,125.74,124.68,121.72,121,122.79,122.19,121.93,121.82,122.48,122.48,122.48,121.91,124.01,125.01,122.21,119.58,118.43,118.85,120.2,121.02,118.78,119.7,118.55,117.64,115.5,112.24,113.13,116.09,115,117.86,117.28,119.07,117.46,115.63,116.38,118.02,116.08,117.02,117.02,121.21,122.26,120.59,119.65,120.78,120.41,120.41,121.15,120.58,118.53,114.54,111.47,110.6,112.41,109.09,109.43,110.43,111.19,110.26,109.36,112.44,112.62,112.95,111.84,109.95,109.74,109.87,106.92,108.9,111.02,111.59,110.48,110.97,109.92,108.1,110.66,111.76,114.17,114.1,114.46,114.46,114.7,113.78,114.82,116.23,118.01,118.01,117.26,118.79,119.49,118.56,119.57,118.24,119.32,119.57,120.19,120.6,121.1,119.53,120.21,118.72,116.42,116.24,116.71,116.94,114.69,113.63,113.36,111.93,110.01,112.8,111.07,111.39,111.45,111.78,113.61,116.05,114.13,113.54,112.72,111.4,111.37,110.34,111.13,109.07,106.57,106.38,105.93,106.14,104.35,105.6,106.36,110.89,109.72,109.27,107.42,106.83,106.3,106.02,107.01,107.62,109.53,110.23,110.47,111.16,110.64,112.27,114.11,114.74,114.71,114.98,115.13,116.19,115.27,114.35,117.38,118.03,119,118.64,122.41,123.11,123.72,124.6,123.57,123.43,124.91,124.41,125.07,125.59,126.09,126.1,125.25,125.21,126.17,126.8,126.59,125.91,125.36,124.78,124.79,125.47,124.81,126.88,126.51,122.07,121.06,121.29,121.01,123.23,121.67,121.47,121.47,121.98,121.21,122.53,120.73,120.73,123.55,126.47,126.01,127.87,129.48,129.13,130.47,131.33,132.1,132.29,132.85,132.85,130.3,131.11,132.1,132.17,132.01,132.83,132.96,132.35,132.5,132.75,134.97,135.51,133.84,133.96,133.95,135.26,133.6,134.98,134.9,136.21,136.76,136.05,135.93,135.27,135.03,135.51,132.99,135.19,134.88,134.16,134.95,136.68,137.28,136.18,136.48,136.4,134.6,130.37,133.01,128.41,131.02,129.37,131.1,133.08,133.53,133.89,131.45,132.54,132.65,134.66,136.38,137.32,137.2,137.33,136.79,137.15,137.15,137.15,137.9,137.93,138.86,139.73,139,139.83,139.82,139.55,140.3,140.08,139.32,138.36,138.69,138.73,138.73,136.68,137.17,136.43,138.13,138.39,137.58,137.06,137.16,137.41,137.37,137.34,137.58,137.58,139.88,139.57,138.19,135.69,135.88,138.04,138.04,136.58,134.24,135.5,137.59,136.63,136.69,136.59,136.77,136.52,137.37,138.36,139.26,138.92,139.86,138.83,138.22,137.57,136.99,135.94,136.23,137.01,138.27,138.59,140,139.97,139.74,138.46,134.4,134.83,135.46,136.42,138.77,139.77,140.03,138.65,139.06,138.83,139.19,139.75,139.49,139.75,138.31,141.54,142.14,142.3,142.3,138.01,136.99,137.89,138.04,136.49,137.4,139.52,137.52,137.81,136.48,136.34,134.55,134.07,134.45,135.58,135.78,134.69,134.82,136.64,137.69,137.33,136.75,136.29,136.2,135.86,134.88,134.33,134.85,135.39,135.01,134.41,136.2,136.69,135.12,135.02,136.08,134.06,133.89,132.62,131.41,131.49,132.44,132.86,131.68,130.34,130.48,130.47,131.89,130.88,133.83,133.69,133.61,131.63,132.07,132.15,130.67,130.17,128.08,128.63,129.38,129.63,128.87,127.75,128.2,129.24,130.22,132.7,132.86,132.35,132.18,132.98,134.59,133.58,134.69,136.58,137.34,136.92,138.14,138.19,137.86,138.5,138.8,139.14,138.58,138.37,139.09,139.47,140.62,140.5,141.71,142.68,142.38,143.95,144.49,144.38,144.17,144.46,144.78,143.88,144.34,144.29,144,143.89,143.89,143.89,144.11,143.67,143.9,143.9,141.56,142.38,142.05,142.75,142.17,142.22,141.37,142.57,141.77,141.51,140.13,141.72,141.58,142.58,142.13,145.25,145.83,147.52,147.64,148.39,147.93,147.62,148.13,148.15,149.28,148.9,149.92,150.08,151.05,149.23,149.87,150.95,151.66,151.58,151.49,151.97,154.52,155.07,154.8,155.49,155.42,155.23,155.78,156.35,155.72,156.43,158.3,157.88,156.91,158.59,159.14,158.9,158.68,158.57,159.37,159.13,160.79,160.11,160.53,161.16,161.72,161.78,161.78,161.78,160.46,161.33,161.37,159.59,160.59,158.83,159.15,158.06,157.69,158.63,156.48,156.39,157.1,156.52,157.11,159.38,158.8,157.18,159.34,158.52,156.62,156.62,155.64,156.62,157.75,159.63,160.34,160.34,161.83,161.64,161.68,162.33,161.43,161.16,161.16,160.62,159.92,160.32,160.25,161.01,160.09,157.95,158.56,158.6,159.23,157.64,160.26,161.32,160.76,159.65,158.01,160.22,157.07,154,155.32,156.43,155.48,157.46,156.17,157.56,157.08,156.45,156.02,155.75,156.89,156.14,158.03,158.72,158.47,158.16,156.05,157.81,158.36,160.49,158.58,157.46,155.67,154.99,153.62,155.86,156.47,154.73,153.12,154.75,153.25,154.06,155.08,155.08,147.62,145.49,145.6,148.56,148.58,148.79,148.68,149.41,150.45,153,154.05,155.03,154.59,155.47,155.46,156.23,155.83,155.9,156.35,158.05,157.78,158.27,156.34,154.29,153.24,150.79,152.08,151.08,151.6,153.21,154.16,153.64,154.69,153.88,157.32,155.03,155.48,157.24,156.48,160.16,161.27,159.14,157.66,157.95,156.62,157.69,158.16,157.5,158.57,158.18,159.25,160.43,157.43,156.22,157.45,158.69,157.25,157.19,156.66,157.07,157.31,158.16,157.53,155.49,153.64,155.23,154.42,155,152.78,154.41,152.85,154.48,151,150.86,153.82,152.59,152.45,151.21,150.52,151.35,152.41,152.75,151.55,150.63,151.44,152.9,154.24,155.26,156.55,157.58,158.42,158.66,157.59,157.83,158.03,158.1,157.44,157.29,157.76,155.27,154.74,154.44,154.44,154.44,154.44,155.9,154.96,154.96,154.96,155.03,158.7,159.5,159.01,159.69,158.4,157.66,158.5,160.15,162.53,163.84,164.36,164.4,165.67,166.04,166.1,165.12,165.35,166.46,168.1,168.25,166.06,167.54,167.75,170.47,169.48,170.52,171.56,172.03,175.05,174.82,175.67,176.11,173.8,173.79,174.23,173.56,173.38,175.93,174.16,173.87,176.33,171.45,174.69,175.69,174.03,171.44,168.98,170.56,169.57,171.98,173.3,174.56,175.27,173.47,172.61,172.35,174.24,172.22,171.25,169.67,167.03,169.32,168.8,162.73,155.25,148.19,151.92,147.1,153.36,152.35,156.3,158.18,158.06,157.06,157.06,157.06,157.9,162.26,162.78,164.03,164.55,164.27,164.22,164.22,168.2,168.13,167.5,166.45,168.32,168.98,171.61,172.37,171.96,172.24,172.73,172.72,173.59,173.59,172.63,169.51,171.7,172.34,171.16,171.16,170.79,170.44,171.08,172.02,172.19,172.81,172.81,172.34,171.63,170.61,168.37,169.93,168.31,167.62,165.39,166.56,166.18,168.58,167.14,166.89,169.49,168.77,168.11,169.27,170.04,168.31,169.99,170.96,173.3,173.07,171.33,170.92,170.39,168.61,171.12,170.55,170.04,168.37,170.08,170.43,170.33,169.87,171.19,171.63,169.3,169.3,166.83,167.07,167.5,169.69,170.19,169.68,169.81,171.48,172.96,173.4,172.95,174.5,174.15,173.83,174.66,173.25,171.33,171.63,171.75,170.32,170.8,168.38,169.47,170.16,169.25,170.67,170.86,170.63,171.43,171.56,173.14,170.97,170.89,173.66,173.71,173.19,174.16,173.91,173.28,175.02,175.25,175.99,177.62,179.67,179.86,179.13,178.65,179.8,179.03,176.03,177.2,176.69,178.38,179.87,178.45,180.79,180.98,179.46,180.39,180.59,181.75,181.54,181.58,181.37,180.19,180.74,180.13,180.42,178.57,177.15,180.27,182.22,184.18,182.76,181.2,179.52,176.14,176.37,177.26,175.51,175.95,177.39,179.99,179.91,180.39,180.36,180.96,181.23,181.97,182.16,182.21,181.98,181.66,183.12,182.06,183.07,181.97,180.82,182.73,183.32,182.79,182.97,182.97,182.97,182.97,183.04,184.46,184.46,184.46,188.52,188.78,188.51,187.9,190.87,191.47,191.9,191.11,192.26,191.88,188.59,187.51,187.22,189.55,189.3,189.6,190.77,188.82,187.51,189.29,191.19,190.8,190.01,188.58,190.9,192.82,192.44,192.08,191.31,190.48,190.27,191.64,194.24,192.84,195.13,194.57,194.66,196.46,196.09,195.35,190.53,183.68,186.84,184.04,182.03,180.93,185.76,184.41,182.96,181.93,182.64,183.6,182.57,178.66,175.08,177.4,177.62,179.79,177.13,175.22,176.36,177.25,182.44,181.17,181.17,181.17,179.27,188.19,187.65,188.6,187.92,190.45,189.05,188.82,192.78,190.39,188.73,187.96,187.6,187.24,186.5,185.73,185.11,187.18,187.18,183.42,186.8,191.81,190.08,188.13,187.62,184.85,186.53,186.53,185.47,186.14,186.21,190.19,189.68,191.57,191.57,192.99,193.19,192.7,192.55,192.06,194.38,192.65,194.24,192.92,192.93,192.53,191.26,192.76,196.92,198.25,199.14,200.5,201.23,200.28,200.85,198.28,197.78,199.46,198,198.32,201.39,199.94,202.42,204.08,203.61,201.13,197.47,199.99,199.54,199.57,199.86,199.4,199.97,198.29,198.18,200.04,201.03,197.64,199.89,199.93,200.16,198.87,201.91,202.34,204.52,206.44,206.13,206.94,207.62,207.99,208.49,207.94,208.31,208.12,207.83,205.85,205.09,204.38,205.66,205.2,205.45,205.93,204.46,206.4,204.32,202.69,202.47,203.12,203.45,203.8,204.1,200.86,199.51,201.29,199.23,198.47,199.43,201.22,198.46,201.07,201.28,200.49,199.62,200.58,200.53,201.14,199.51,196.53,198.54,198.65,199.61,196.68,194.98,196.46,197.35,196.26,197.01,196.3,197.45,195.56,194.82,197.55,193.72,193.12,194.65,196.19,196.29,197.54,195.13,196.55,195.55,199.4,198.32,196.37,200.19,201.38,203.47,203.64,203.26,202.03,197.7,195.86,194.57,189.1,193.32,191.07,187.59,191.42,193.79,193.88,195.32,197.65,197.98,197.36,197.52],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.68,100.39,98.67,98.88,98.74,96.44,96.35,95.4,94.44,94.93,93.6,93.41,93.41,93.41,94.62,94.74,95.58,95.58,96.24,96.05,97.65,97.78,97.69,98.32,99.03,98.92,99.57,98.34,98.7,99.73,99.62,98.84,98.95,99.28,99.11,100.25,99.74,99.74,99.74,99.26,98.64,98.51,100.11,100.17,101.28,102.5,103.01,104.36,104.32,106.17,106.36,105.4,106.27,105.89,107.2,107.04,105.99,105.1,104.77,104.66,104.25,103.2,103.47,104.07,104.59,102.71,102.44,104.37,104.94,104.51,107.09,106.96,107.67,108.29,106.38,106.69,106.59,105.42,106.07,106.18,105.35,104.52,104.93,104.93,105.45,104.55,104.52,104.32,103.42,103.85,103.81,103.81,103.81,102.18,101.57,102.31,102.24,102.83,104.5,104.97,104.39,103.97,103.97,103.5,103.5,102.63,100.98,101.55,103.05,104.05,104.35,104.61,106.32,106.15,105.63,104.49,104.45,105.54,105.76,105.71,107.55,107.63,108.03,108.03,107.87,108.04,108.51,107.81,107.9,107.95,108.35,107.76,106.68,107.08,106.97,105.26,105.65,107.03,106.5,105.74,105.83,106.11,107.13,106.8,105.89,106.13,105.45,105.93,104.85,105.61,105.26,104.3,103.92,105.97,107,108.63,109.14,109.7,109.42,110.49,110.35,109.74,110.09,109.7,110.19,110.46,109.43,110.16,112.15,112.47,111.93,111.94,112.46,112.72,111.53,109.69,107.56,108.93,109.24,110.05,109.89,108.79,109.38,111.45,111.45,112.43,114.84,115.39,114.92,115.72,114.91,114.81,113.77,113.86,113.22,112.91,113.43,114.16,114.37,113.81,112.94,112.59,113.9,113.19,113.67,113.92,113.02,111.02,111.59,112.27,110.63,110.99,110.99,115.01,115.95,115.95,116.58,115.83,116.17,116.09,117,117.2,118.04,117.69,118.23,115.54,117.59,116.9,116.03,116.93,116.45,118.45,117.64,117.07,118.38,117.99,118.04,117.24,118.47,117.77,119.48,119.49,118.87,118.03,116.11,117.34,118.1,117.38,120.8,121.66,119.41,121.15,119.76,119.09,118.5,116.75,116.48,117.18,116.84,113.56,113.44,114.85,116.3,115.09,117.2,117.32,115.63,116.13,117.42,117.05,117.98,118.55,118.55,118.55,118.19,118.87,119.12,122.78,122.99,124.15,124.23,124.47,124.68,125.02,125.09,126.85,126.87,130.09,130.92,133.22,134.08,134.34,137.24,138.57,136.2,139.62,138.96,136.22,137.97,136.67,137.73,137.14,129.07,126.49,125.95,121.08,121.07,122.13,124.74,127.53,127.53,127.53,126.12,129.07,127.46,129.56,130.57,128.66,125.97,126.44,124.15,122,125.25,123.91,125.49,126.47,129.17,129.68,129.04,129.4,128.93,128.8,128.16,127.39,126.43,123.39,124.09,125.15,122.09,122.06,122.06,122.06,123.47,120.63,120.63,121.75,122.82,125.38,125.38,125.02,124.74,122.16,121.07,121.94,124.52,122.63,122.08,124.57,123.04,121.57,122.76,125.45,125.45,124.05,122.27,120.97,121.74,123.55,123.97,124.46,125.59,127.62,126.56,126.56,124.91,125.69,125.64,125.64,123,123.63,122.57,123.25,121.66,119.73,121.86,122.28,124.62,124.72,124.97,126.23,123.77,123.83,124.18,122.44,121.58,120.76,120.76,116.92,117.05,115.62,115.36,114.03,113.12,110.68,110.57,112.65,112.65,110.61,108.98,107.92,108.07,109.55,110.13,108.43,109.39,109.33,108.9,107.75,107.62,107.06,108.68,109.17,111.64,112.66,112.12,112.39,112.38,112.16,111.63,109.19,108.79,108.88,110.54,110.9,112.11,111.33,109.53,109.31,107.18,106.61,106.96,108.17,109.24,110.38,110.02,109.67,112.41,112.9,112.75,111.58,110.64,110.01,110.79,108.3,107.62,107.43,106.15,105.12,104.16,106.85,107.59,106.43,107.4,109.28,109.8,112.18,110.15,110.15,111.76,111.29,112.09,112.09,109.41,109.73,107.31,107.13,105.73,106.01,106.24,102.67,104.78,103.2,103.75,103.75,103.13,103.99,106.73,104.12,104.04,103.53,102.33,101.86,101.72,103.14,104.58,108.73,107.28,108.17,108.26,108.89,106.12,106.21,106.6,105.86,107.38,107.67,108.16,106.48,106.68,106.28,105.69,107.04,106.98,108.19,107.68,108.06,110.71,110.97,109.43,106.62,105.49,104.51,104.23,105.98,107.4,105.39,105.31,104.08,103.72,102.66,102.76,102.37,102.37,102.37,101.64,101.65,103,100.04,100.06,102.04,102.99,103.09,105.38,105.75,106.36,104.71,106.85,107.39,106.94,108.21,108.99,107.97,108.15,108.76,110.62,110.71,110.56,110.86,112.27,112.56,112.28,112.28,112.28,112.28,111.47,112.08,112.36,113.93,113.64,111.27,113.42,113.1,114.24,115.02,116.25,118.33,117.44,116.56,115.65,117.06,117.76,117.83,117.93,116.59,113.5,114.72,116.65,116.04,116.46,117.08,118.77,118.89,118.27,117.44,117.17,114.27,114.26,115.01,114.91,115.77,117.58,117.47,119.08,118.95,118.95,119.98,120.2,119.68,118.19,118.62,118.34,120.26,120.54,119.73,119.73,119.73,119.34,118.66,117.01,117.1,118.4,117.42,117.42,117.57,117.76,114.28,114.56,112.9,110.33,111.21,111.21,109.51,109.91,109.99,108.74,108.18,108.19,107.88,105.81,106.27,105.83,105.97,105.71,106.31,105.67,106.11,105.2,105.24,105.13,105.13,107.09,108.04,106.77,106.54,106.01,106.09,106.9,109.51,111.12,111.11,111.43,109.29,109.53,110.86,110.71,110.71,111.72,111.12,111.03,110.84,109.11,108.35,108.87,109.71,109.75,110.27,110.54,110.36,109.72,110.99,109.57,109.97,110.47,111.2,110.41,109.67,110.06,108.6,108.06,105.28,102.56,101.86,101.67,102.16,101.67,101.71,100.17,100.37,100.75,101.37,102.84,103.08,103.54,102.98,103.71,101.87,101.69,101.54,101.66,102.58,102.79,102.1,104.67,105.64,106.12,105.98,105.84,107.48,107.76,108.73,108.13,106.84,106.6,105.65,105.56,104.66,104.49,103.45,103.89,103.25,103.78,103.78,103.6,103.98,103.23,103.23,103.78,103.46,103.96,106.34,106.9,106.82,107.15,107.72,107.23,107.26,107.09,106.33,107.15,106.48,107.53,107.3,106.61,107.16,108.07,110.01,110.66,110.49,111.25,110.71,107.98,108.76,107.01,106.08,106.06,107.4,108.82,108.04,106.31,106.88,108.13,108.01,108.04,107.45,104.8,105.44,105.35,104.32,105.01,105.88,105.88,105.75,106.85,107.99,110.26,109.66,111.55,112.16,111.76,112.21,112.44,112.27,112.27,112.27,113.89,114.2,113.62,115.17,114.49,113.59,113.93,112.72,114.77,114.63,115.94,115.52,114.91,115.25,116.18,115.28,111.6,113.68,111.42,111.66,111.66,111.66,108.03,105.04,104.18,104.46,106.16,106.76,109.51,108.91,108.39,109.96,110.73,110.23,110.52,111.48,109.92,110.98,111.03,109.78,107.52,107.63,106.84,107.77,104.81,106.67,106.67,107.04,109.14,106.38,101.58,103.29,102.45,98.94,98.17,93.88,93.76,89.53,87.08,92.77,89.03,93.44,96.95,96.11,96.7,95.65,97.61,95.68,96.92,96.56,98.2,100.18,98.5,99.81,99.81,99.81,100.18,98.93,98.4,99.85,99.95,97.82,98.38,98.72,98.24,100.47,101.57,102.15,102.15,102.15,97.65,98.66,99.78,99.34,100.39,101.64,100.03,100.06,98.55,98.42,98.95,100.55,100.7,100.21,95.9,96.3,97.62,97.33,97.17,97.27,100.04,100.47,101.4,101.41,102.41,101.82,102.97,103.19,101.17,100.03,98.23,100.39,100.81,100.88,101.48,100.5,101.67,101.09,101.09,100.24,99.27,99.28,99.28,102.31,104.21,109.13,107.84,109.34,109.69,107.24,107.59,105.86,105.71,103.1,103.8,104.74,106.27,104.21,105.04,102.56,102.5,103.28,103.61,102.72,102.14,102.07,103.81,104.34,103.79,102.38,101.64,103.29,103.93,104.22,104.44,105.66,106.06,104.92,103.32,103.89,105.16,104.7,104.79,103.79,103.59,101.65,101.87,101.74,101.12,100.55,99.34,100.01,98.97,98.52,99.22,99.77,99.99,100.16,99.01,99.73,98.08,97.43,97.25,95.34,94.64,95.46,94.42,95.6,95.6,95.6,96.12,97.02,97.96,97.91,97.85,100.5,100.5,100.93,99.32,100.87,101.51,101.62,102.53,102.6,103.01,103.01,101.77,101.36,101.28,99.29,101.09,102.46,102.74,106.61,106.8,108.17,107.7,107.24,107.63,107.28,107.62,107.33,108.25,107.38,107.36,108.51,107.97,107.41,108.87,109.77,107.29,108.44,107.57,107.7,108.09,106.55,105.9,106.7,105.96,106.34,106.24,105.8,106.43,107.29,106.65,105.82,105.64,106.64,106.11,106.11,104.9,106.3,108.48,109.25,109.09,109.61,110.89,109.84,111.45,112.51,114.12,113.79,114.95,115.17,116.61,119.38,121.57,120.96,118.8,121.68,118.98,118.53,115.31,114.03,116.53,118.1,118.54,117.64,117.62,117.6,118.04,120.15,120.86,120.86,120.86,122.45,124.41,122.5,123.17,121,121.16,117.09,119.21,114.42,116.52,115.58,118.69,115.22,114.88,112.06,111.63,112.51,115.37,113.67,113.37,115.26,115.56,116.69,114.8,115.03,113.04,110.36,109.31,111.56,111.33,112.12,111.62,114.12,114.12,114.12,114.12,112.63,113.02,111.68,110.63,110.39,111.9,110.95,112.19,112.85,112.78,110.77,111.29,112.6,111.72,111.74,112.06,112.41,110.13,108.99,109.52,109.08,109.43,108.84,108.36,106.12,107.4,105.19,105.85,106.86,108.39,108.39,108.27,108.88,108.26,109.8,110.44,110.36,109.81,110.78,111.81,111.42,110.14,109.93,109.35,109.16,108.9,109.02,109.37,109.37,108.54,107.46,107.73,108.31,107.31,106.51,108.59,108.62,110.67,110.52,109.44,108.48,108.48,105.96,104.52,104.48,103.26,99.93,100.57,101.18,102.89,102.4,103.51,103.29,101.31,100.36,100.01,101.8,100.1,95.17,90.34,92.28,95.79,93.93,94.98,94.82,95.83,94.58,94.34,94.75,96.64,97.14,96.3,95.4,94.26,92.15,93.09,90.71,88.94,89.68,92.56,92.33,90.92,91.13,91.52,93.43,94.32,95.03,94.53,95.34,96.32,96.13,93.43,95.5,93.99,92.39,90.91,89.58,90.95,87.88,87.9,87.9,88.85,87.54,87.33,88.71,89.12,88.78,88.78,86.69,86.63,85.59,88.64,89.28,91.55,90.03,90.03,90.03,91.22,91.27,92.94,94.38,94.34,95.19,94.84,94.2,92.51,92.1,91.17,90.54,90.18,90.11,91.08,89.74,89.46,89.59,90.65,92.05,92.72,92.43,93.86,93.53,91.93,91.26,90.85,89.81,89.47,89.62,87.25,86.46,85.14,85.72,86.54,86.02,84.18,86.75,86.71,88.08,87.27,86.99,85.65,84.88,84.94,83.6,81.82,82.83,83.37,83.47,83.44,83.44,83.37,82.39,82.37,83.79,83.31,83.22,81.55,82.09,83.74,85.1,85.14,87.62,87.52,87.03,86.11,85.95,85.88,89.13,89.4,88.08,86.51,86.6,84.35,83.53,84.95,84.95,84.95,84.95,87.33,87.38,86.61,88.75,89.42,89.37,87.68,86.76,88.29,88.62,86.86,86.03,84.14,84.61,81.7,81.3,81.63,81.93,80.45,80.37,78.2,75.41,73.63,73.14,73.82,71.83,66.69,62.3,70.09,75.36,74.94,73.7,76.69,77.68,76.59,74.1,75.24,76.43,77.41,76.56,76.68,79.06,79.06,77.41,76.25,76.2,73.33,73.9,74.42,75.14,75.14,75.14,72.92,72.21,70.83,70.93,68.01,68.64,69.04,70.39,74.25,74.25,73.93,72.61,72.41,69.28,69.28,67.74,68.87,67.09,69.25,69.45,71.99,72.12,70.19,72.45,71.44,70.02,70.18,69.96,72.05,73.81,75.45,74.73,73.94,73.94,76.3,75.97,78.13,77.38,77.41,74.68,74.61,75.82,73.85,74.95,75.28,76.8,74.62,75.92,77.61,79.52,80.31,78.28,78,78,77.8,77.75,76.77,76.7,76.83,74.48,73.16,72.7,72.49,70.79,72.93,72.2,73.04,72.23,72.3,72,73.1,72.14,72.05,70.05,69.96,68.18,68.54,69.99,70.22,69.4,69.13,67.59,69.42,69.76,69.33,68.45,68.72,68.17,68.36,68.11,67.64,66.8,69.68,70.41,69.91,69.59,69.84,68.59,67.88,66.92,66.69,66.26,65.48,67.43,67.43,67.48,65.83,66.22,65.32,64.48,65.16,63.76,63.03,62.2,62.44,62.57,60.62,60.15,60.17,59.58,59.58,63.33,62.93,61.8,59.83,58.29,57.91,56.57,57.27,57.31,58.56,56.95,56.08,56.13,52.03,52.7,53.08,53.34,51.16,50.24,53,54.48,52.6,55.78,57.34,57,56.31,55.11,59.69,60.83,63.78,63.34,62.47,62.32,61.06,60.04,60.48,60.96,60.75,59.74,63.45,64.85,64.96,64.79,68.23,67.68,65.44,67.82,69.53,67.43,67.7,68.19,67.06,67.5,67.19,65.85,66.13,68.33,67.58,67.58,67.58,68.9,68.12,68.21,68.21,69.52,71.88,72.97,72.67,74.12,73.9,74.38,74.39,75.19,74.78,74.41,74.68,74.4,76.13,76.13,76.13,76.13,78.4,79.08,76.26,75.54,76.91,76.36,75.15,73.14,73.58,73.14,74.41,72.5,72.68,72.34,71.4,72.13,71.12,71.86,70.45,69.51,69.79,68.2,67.86,66.96,70.34,69.76,70.6,70.58,70.32,68.44,67.65,65.58,67.04,65.51,66.74,65.95,67.3,65.82,66.63,67.55,69.55,69.13,67.64,68.46,69.98,70.43,70.9,70.61,69.95,69.95,70.14,70.14,70.14,70.71,69.86,69.95,70.34,71.78,71.24,70.08,70.15,68.81,68.5,67.16,67.7,67.91,68.18,68.18,67.96,67.04,68.35,69.16,70.17,68.52,67.99,68.11,67.79,68.98,69.07,67.52,68.32,67.08,68.1,67.18,65.9,64.43,64.43,63.59,63.93,62.7,62.56,65.4,65.76,65.92,66.55,66.53,67.04,67,67.33,66.91,68.9,69.51,68.94,67.7,66.19,66.19,65.05,64.83,66.17,66.34,65.38,65.36,67.05,67.28,66.02,63.77,63.06,63.43,64.05,64.89,66.57,66.73,66.73,65.11,64.93,64.74,65.26,63.8,67.19,66.63,67.86,69.27,70.19,69.73,67.85,67.67,68.49,68.51,67.02,67.28,67.43,66.54,65.35,64.77,63.82,64.01,62.54,61.35,62.03,62.23,63.77,62.82,63.55,64.98,64.67,64.42,64.42,66.47,65.08,65.15,64.24,64.24,64.08,63.69,63.44,63.84,64.19,63.17,63.44,62.89,62.05,63.71,62.37,61.35,61.75,60.94,62.55,62.55,60.52,59.85,59.9,60.78,61.02,61.57,62.39,63.76,62.22,61.55,61.98,61.81,60.27,59.74,59.74,59,59.55,59.61,60.83,60.64,59.63,59.61,60.14,61.57,62.89,61.93,61.45,61.35,60.03,60.93,60.68,63.12,62.23,60.78,62.09,61.82,61.8,62.78,61.46,61.3,60.6,59.2,59.59,58.62,58.02,57.07,57.62,57.13,56.95,56.28,57.12,56.47,56.7,57.99,57.32,56.9,57.1,57.17,55.84,55.84,55.84,57.01,58.65,58.69,57.71,57.26,57.47,57.04,55.76,55.44,55.15,55.9,55.77,55.41,54.36,52.22,52.62,52.16,50.89,52.3,54.46,55.64,54.53,55.03,53.67,52.84,53.14,53.09,53.08,55.69,55.16,54.53,53.99,53.99,53.99,54.8,55.05,56.55,55.8,56.15,57.41,58.58,58.65,58.23,59.08,57.87,57.76,58.28,58.12,56.59,57.71,57.11,57.55,58.49,60.53,60.35,60.09,59.21,59.5,58.8,59.05,60.08,58.57,58.54,59.26,58.27,59.12,59.12,59.12,60.64,59.77,59.77,59.65,59.71,59.98,61.21,61.08,59.82,59.58,58.43,58.49,59.04,58.46,59.32,60.58,62.06,62.26,63.78,63.92,63.83,63.83,65.49,66.61,66.86,66.4,65.69,66.74,68.35,68.79,68.58,68.58,69.91,70.55,70.86,69.39,69.36,68.18,67.2,68.04,68.02,66.71,65.75,65.03,66.45,66.68,66.56,66.69,66.23,66.23,65.64,64.7,65.33,64.85,64.84,64.79,67.02,66.7,65.51,65.53,65.77,65.9,64.34,64.42,64.42,64.85,65.68,65.83,64.93,63.94,63.84,63.6,64.82,66.46,65.33,64.26,64.07,64.16,62.72,63.62,63.02,62.49,61.21,61.15,61.86,60.9,62.13,61.92,60.78,59.79,59.54,60.36,60.44,61.22,61.34,61.54,61.3,61.4,62.69,63.34,63.03,62.48,63.32,63.27,63.87,64.16,63.34,63.55,64.41,63.19,63.11,62.4,62.11,62.11,61.07,61.31,60.86,61.22,61.77,61.96,62.83,62.83,64.15,64.92,65,68.31,68.83,72.1,74.26,76.4,76.4,81.81,80.51,82.98,84.75,76.13,74.93,77.53,77.53,77.11,74.04,73.94,73.04,76.01,74.68,74.91,76.08,74.87,75.13,75.19,75.46,74.13,73.9,74.7,74.95,76.88,74.91,76.78,75.91,74.83,72.51,72.55,70.94,71.01,71.79,72.05,72.14,71.57,70.06,69.81,69.7,71.49,70.45,70.67,71.31,71.95,72.08,71.36,72.6,74.88,74.33,73.75,74.88,73.11,72.56,72.29,73.05,72.76,72.68,73.39,74.31,74.31,74.31,74.32,74.07,74.16,72.13,72.83,72.59,71.72,71.12,71,70.18,69.62,71.09,71.33,72.22,72.32,73.61,74.48,73.02,72.88,74.39,75.11,75.1,75.1,75.1,75.1,75.12,77.76,76.97,78.24,79.19,80.85,79.79,81.98,81.41,84.76,84.68,86.22,86.1,84.67,88.17,87.68,86.47,89.45,88.86,85.63,85.66,85.13,87.8,90.93,90.69,88.76,89.07,88.33,87.9,90.32,90.83,93.37,93.23,91.05,88.94,90.04,87.65,88.04,88.28,87.56,86.64,86.85,86.79,85.66,85.66,73.89,75.59,76.66,78.01,79.37,81.04,81.21,79.14,80.34,80.34,80.34,80.89,82.57,81.97,82.21,82.2,82.08,82.16,82.16,83.74,83.74,84.05,83.85,84.44,84.53,87.08,85.32,87.42,86.57,86.15,86.07,87.38,88.11,87.06,87.33,85.84,86.17,85.9,87.08,85.78,85.04,86.68,87.25,88.35,87.79,89.32,89.19,90.19,88.81,88.05,88.81,88.45,87.43,85.57,86.75,87.46,89.12,90.13,89.56,89.14,88.29,88.29,88.76,87.98,87.59,87.58,88.6,87.46,88.19,88.38,88.84,90.31,90.15,90.07,91.42,91.97,92.33,94.01,94.18,93.09,93.36,93.04,91.95,90.37,89.57,90.48,91.06,90.88,91.37,90.5,90.42,90.71,93.09,92.87,91.96,91.9,91.62,91.7,91.3,92.37,94.08,93.07,91.77,90.72,91.03,92.8,92.66,92.07,90.92,92.14,92.8,94.03,94.9,94.21,95.27,95.47,95.49,97.63,96.2,96.37,95.33,94.51,96.07,96.08,94.64,96.18,97.21,97.21,98.93,98.26,97.39,97.39,96.89,96.95,95.21,93.82,92.37,94.11,94.2,91.68,93.93,94.64,93.84,94.62,95.26,96.31,95.38,95.38,95.09,93.28,94.19,93.32,93.22,95.18,94.28,96.07,96.26,97.04,97.65,95.61,94.9,93.34,93.1,93.02,90.74,92.37,93.17,93.21,93.24,92.88,93.32,93.42,91.85,92.64,93.58,92.41,90.91,91.1,90.89,92.37,90.72,89.1,89.97,89.95,90.56,90.95,90.68,90.7,90.7,90.7,90.46,91.47,90.68,93.28,93.07,94.05,92.97,91.96,92.05,93.8,94.46,94.77,94.28,93.81,92.93,92.52,92.81,92.72,93.2,93.06,94.05,96.77,97.18,94.79,92.38,92.1,92.05,92.51,91.88,93.27,94.03,94.29,93.34,91.89,92.28,92.28,92.28,92.28,91.15,93.57,91.64,91.91,89.67,90.13,88.53,87.58,86.31,85.98,87.78,87.3,88.61,88.55,88.5,88.22,89.69,89.8,89.89,88.47,87.23,84.52,86.47,87.32,85.35,86,85.45,85.19,86.52,86.04,86.04,86.04,86.04,88.28,87.61,88.05,87.51,88.22,88.69,90.6,89.98,90.53,90.99,89.54,88.84,89.28,89.08,87.95,89.58,88.32,88.32,89.27,88.82,89.53,90.74,90.43,90.38,90.36,90.3,90.12,88.42,87.47,87.9,87.54,86.22,86.99,86.99,87.26,86.1,85.09,85.72,86.55,89.15,87.46,86.49,85.83,84.86,84.69,84.63,83.6,85.2,85.21,83.83,82.85,81.14,81.14,80.52,78.94,79,77.4,75.9,77.37,76.89,76.89,77.44,78.33,79.48,79.05,82.24,81.36,81.79,82.06,82.44,83.26,84.62,82.78,85.27,85.06,83.94,84.97,84.14,85.1,85.83,87.73,87.95,87.61,88.02,87.23,87.53,86.46,86.79,87.71,86.76,85.93,85.73,84.85,85.86,86,86.18,86.96,87.84,86.18,85.92,86.82,86.38,86.38,86.61,86.09,85.97,85.31,87.03,85.76,85.43,85.14,84.18,83.89,84.28,83.47,83.49,83.17,83.68,84.84,85.08,84.17,84.09,83.07,83.59,83.21,83.63,83.63,81.7,81.91,82.7,82.23,81.49,82.89,83.1,83.16,83.25,82.44,82.69,82.69,81.69,80.81,78.23,78.91,79.37,79.02,79.27,78.9,79.99,80.43,80.81,81.97,85.14,84.18,84.03,84.09,83.13,81.96,80.75,81.2,80.41,79.72,78.24,76.85,76.58,75.82,75.13,76.23,77.77,78.42,78.1,77.38,76.63,75.88,76.25],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.45,102.7,103.56,104.08,104.09,104.2,104.89,104.84,105.39,105.12,105.03,105.03,104.87,104.9,104.89,103.51,103.34,103.34,103.34,105.93,105.54,105.18,105.18,104.35,104.69,103.45,104.27,103.24,101.71,102.15,103.11,103.47,102.13,101.57,103.03,104.9,105.25,104.72,102.94,103.52,102.26,102.28,102.6,102.24,102.76,102.22,104.77,105.2,104.01,105.09,104.6,103.99,104.08,104.78,104.77,104.73,104.25,103.3,103.36,104.85,105.77,105.26,104.77,104.58,104.09,104.44,105.99,106.15,106.02,105.84,105.91,105.54,105.54,105.19,102.94,103.18,104.14,102.64,103.82,103.9,103.06,102.23,102.63,101.7,101.97,100.54,100.91,101.63,101.36,100.3,99.62,99.13,99.24,99.58,99.65,99.64,100.67,102.05,103.15,104.29,104.08,103.78,104.4,105.13,105.13,105.13,105.13,107.56,107.28,107.59,107.92,107.5,107.42,107.69,107.13,105.72,105.91,106.39,106.04,106.74,107.12,106.43,106.41,106.39,106.24,107.37,109.09,109.05,108.02,108.04,107.64,108.2,107.63,107.58,107.5,107.22,107.82,108.49,109.37,108.88,108.72,108.84,108.96,109.34,108.83,109.32,108.31,108.43,108.3,108.57,108.1,107.74,108.57,109.18,108.66,108.67,108.77,108.77,108.13,108.24,108.91,108.67,108,107.89,108.4,108.56,107.91,107.72,108.05,108.56,108.29,107.87,108.43,108.11,106.71,106.67,106.67,105.62,106.79,106.66,106.52,105.26,104.85,104.8,105.07,104.63,105.17,105.15,104.68,105.46,106.21,106.46,105.47,104.81,104.66,104.86,104.21,105.67,106.92,107.4,107.09,107.64,107.64,109.75,109.81,110.01,109.73,110.28,109.91,109.57,110.09,110.05,110.29,111.45,111.52,111.53,111.86,111.86,112.58,112.89,113.29,114.37,114.92,115.35,115.5,115.96,116.01,117.3,117.89,117.36,117.53,118.99,119,119,121.21,121.85,121.85,121.9,124.01,123.88,123.64,122.62,121,120.99,119.09,120.84,121.09,120.36,121.19,121.77,121.77,121.92,121.62,121.57,122.17,122.86,123.37,122.76,122.31,119.9,121.63,123.33,124.02,123.62,123.04,122.69,121.93,123.82,123.63,123.76,123.62,123.82,124.02,123.77,123.87,123.18,123.08,123.08,123.08,127.08,128.21,128.21,128.94,128.61,128.19,127.88,128.21,129.49,129.04,128.47,128.72,128.76,130.42,129.43,127.97,127.76,127.75,125.93,124.88,126.97,125.83,122.63,116.83,117.02,118.35,115.6,115.6,114.86,114.37,116.05,117.43,119.75,118.54,118.78,117.52,118.36,119.77,121.05,119.31,117.45,114.52,113.76,115.79,114.9,115.52,116.07,117.99,118.77,117.74,117.88,117.19,116.13,115.59,115.59,116.73,111.47,112.27,115.25,113.7,114.39,115.99,115.63,115.11,115.26,117.02,116.6,117.2,117.83,117.25,117.1,117.74,118.05,118.12,119.8,119.97,119.82,119.42,120.44,120.1,120.67,121.47,121.47,121.69,121.5,121.5,121.5,121.47,121.69,121.15,121.63,123.04,123.62,123.36,122.82,123.47,123.97,124.36,124.13,122.67,121.3,121.38,121.54,120.88,119.04,120.03,119.87,121.51,121.86,122.32,123.39,122.69,123.29,123.69,124.16,122.93,123.55,122.62,120.45,121.94,122.69,121.73,120.77,120.79,120.41,120.4,120.59,117.92,117.78,117.41,116.49,117.79,119.22,120,118.57,119.96,122.17,122.17,122.71,123.23,123.07,122.71,121.09,121.7,122.26,122.11,122.79,121.89,121.93,122.98,121.71,121.78,121.68,122.52,122.42,122.18,120.55,118.17,120.87,120.04,119.98,120.4,120.02,120.13,120.9,121.16,122.19,123.26,123.34,123.53,123.64,123.62,122.76,122.71,122.08,121.58,120.6,120.96,122.53,122.21,123.38,124.86,124.86,126.62,127.98,128,129.05,129.05,129.43,129.94,128.65,130.4,131.08,131.22,130.35,129.62,128.58,128.58,126.88,127.08,122.13,122.7,120.41,121.91,123.49,122.5,121.82,122.26,119,119.43,114.99,114.53,114.34,116.01,118.51,117.25,120.26,118.39,119.74,119.4,121.57,120.29,120.4,117.92,118.11,117.88,117.21,117.97,116.69,116.28,117.03,117.03,117.92,118.68,119.9,120.36,120.84,122.05,119.14,118.5,116.25,117.2,114.72,114.33,116.79,117.95,115.56,116.27,114.16,113.47,110.25,109.03,109.03,103.56,104.49,108.55,108.21,108.21,108.21,108.21,105.76,108.34,109.23,110.44,109.01,110.07,110.07,111.13,110.52,110.3,111.73,112.02,111.5,111.34,111.23,112.31,111.64,111.72,111.14,112.31,112.39,112.91,112.69,112.85,112.19,109.93,109.93,112.8,114.31,114.29,113,115.06,115.17,115.87,116.04,115.83,116.39,115.96,116.54,115.62,116.79,117.98,117.46,116.76,116,113.67,114.21,116.26,115.1,115.09,115.97,116.69,116.6,116.83,116.83,116.93,113.41,115.85,115.58,113.72,114.65,116.29,116.27,117.39,117.45,117.9,117.65,117.87,117.25,117.38,118.24,119.85,120.14,120.44,119.43,120.02,120.12,120.34,120.02,120.6,120.34,120.34,120.34,120.34,120.34,120.34,120.34,118.53,116.79,115.71,115.4,114.57,113.9,114.55,113.87,114.89,115.17,115.01,115.07,114.35,114.17,114.52,114.94,113.55,113.22,111.38,110.35,110.34,112.32,112.31,112.91,114.26,114.64,114.24,113.71,114.17,114.2,113.39,115.34,116.04,114.93,115.08,114.58,114,115.36,115.03,117.48,117.61,116.98,117.33,117.57,116.42,116.59,116.42,117.01,117.24,117.24,116.43,116.07,113.78,116.06,115.79,116.89,117.37,117.62,117.09,116.87,117.37,116.35,116.46,114.01,112.02,111.29,110.92,111.34,111.83,111.83,110.59,111.67,110.32,110.39,111.17,111.79,111.47,111.52,111.97,109.54,110.59,110.72,110.62,111.94,111.48,111.51,111.64,114,114.61,115.26,115.65,116.77,117.64,118.88,118.88,118.95,118.73,119.18,119.37,119.37,119.47,119.05,119.2,118.29,117.62,118.32,117.74,115.38,115.75,115.56,116.71,116,116.52,117.85,117.85,120.06,121.5,121.38,121.6,121.91,121.91,122.32,123,123.26,123.63,124.21,123.5,123.95,123.54,123.54,125.71,125.99,126.13,126.47,126.14,127.16,126.08,125.11,125.99,126.6,125.93,125.15,124.56,124.96,125.93,126.36,126.71,126.56,125.94,127.21,126.4,125.08,125.97,126.26,126.68,126.56,126.47,126.64,129.88,129.5,130.11,129.4,129.02,128.76,128.79,128.84,128.58,129.35,128.88,127.9,127.9,127.9,127.9,125.45,127.46,125.45,128.35,128.95,128.95,129.89,129.3,129.39,129.98,130.2,129.02,129.92,128.65,128.82,126.2,125.51,126.4,124.23,125.46,124.19,124.8,126.07,129.07,128.82,128.06,128.06,129,128.82,128.06,127.18,125.39,126.51,126.94,126.44,126.44,122.21,121.24,118.66,114.31,115.39,113.98,114.07,115.31,112.18,106.5,107.41,104.97,100.34,94.24,91.92,91.97,90.43,89.49,89.49,91.3,97.81,105.68,100.91,104.83,103.18,102.27,97.67,96.33,96.34,100.43,102.45,104.63,104.59,105.42,102.96,106.17,105.7,104.29,107.57,106.34,104.24,103.47,105.04,104.14,106.96,106.89,106.89,109.17,106.07,106.07,106.07,106.07,106.37,109.1,110.24,110.11,109.57,107.67,108.33,108.85,110.47,111.35,111.11,110.23,112.14,115,115.8,118.49,118.28,119.28,120.7,122.26,122.7,123.61,125.31,124.84,125.02,121.5,120.59,116.4,122.09,121.4,120.86,121.53,121.3,121.91,121.83,120.34,121.71,118.91,120.5,119.6,119.73,120.6,122.8,122.26,121.31,121.8,120.51,123.18,122.11,124.05,123.11,122.71,122.82,123.72,123,123,123,122.81,122.49,121.09,120.77,117.37,120,122.04,121.72,121.2,120.72,120.72,123,123.5,125.7,125.91,124.87,124.62,124.94,123.7,123.92,124.27,125.95,125.92,125.48,123.71,125.1,125.09,125.68,126.86,125.46,124.83,125.83,124.52,125.62,126.54,127.37,126.81,126.92,126.07,126.29,126.29,126.29,126.22,124.82,125.45,127.11,127.26,125.35,125.35,124.51,126.03,126.69,126.63,127.84,127.7,127.37,127.6,127.73,127.09,126.57,127.97,127.41,127.8,126.91,127.14,127.02,126.97,126.61,126.14,124.22,125.94,125.94,128.11,130.32,131.51,134.29,134.65,137.05,137.98,137.25,140.06,140.64,139.1,138.59,138.01,138.01,141.46,142.17,143.47,144.05,142.91,144.82,144.9,144.94,144.63,143.53,143.09,144.99,144.65,144.09,144.53,144.28,144.66,144.93,144.69,144.43,142.92,143.4,144.18,144.12,145.18,149.04,148.37,148.37,147.37,146.83,146.27,148.62,152.13,152.13,152.27,153.85,155.15,154.19,152.69,154.8,154.21,155.47,154.79,155.82,154.33,154.81,152.45,149.56,151.87,153.34,154.87,153.23,155.59,158.89,159.52,159.83,159.83,159.6,162.65,164.72,163.77,163.47,162.29,163.03,163.03,160.42,163.1,156.6,160.37,158.99,159.81,156.41,156.05,155.4,156.94,156.98,157.93,160.67,160.93,161.76,161.73,163.36,161.07,157.73,156.76,153.57,155.32,157.74,158.86,159.12,157.75,158.89,161.4,162.67,160.55,160.74,160.62,160.94,159.7,160.85,160.14,160.26,160.48,160.49,157.33,154.13,157.8,156.9,157.47,156.74,157.08,157.08,155.77,155.77,155.77,155.77,158.58,158.72,159.59,154.67,152.18,148.39,151.84,150.43,153.58,151.62,151.91,153.1,153.35,154.37,154.85,154.35,157.59,156.03,155.78,156.49,157.1,156.47,156.89,156.59,156.03,156.56,156.51,157.66,159.17,158.36,156.88,156.59,151.44,156.16,156.11,156.11,157.14,157.04,155.77,155.66,155.2,155.61,154.61,154.86,153.36,152.02,151.06,154.45,155.26,154.67,152.89,151.4,149.5,148.07,148.93,148.93,148.93,150.48,151.22,149.12,150.2,147.51,150.19,149.44,149.13,149.91,150.41,150.41,150.77,151.76,151.46,151.25,148.8,148.27,149.14,147.49,146.04,148.64,149.93,149.89,149.99,149.44,150.24,151.86,153.82,154.32,157.48,160.35,161.74,163.17,162.24,164.26,164.61,165.81,164.96,163.94,164.89,164.89,161.32,160.24,160.24,163.54,163.49,163.19,159.73,159.23,155.55,153.78,150.42,148.83,149.64,151.64,154.07,152.63,152.14,154.36,157.16,156.92,157.95,158.17,155.21,155.73,154.62,157.36,157.32,155.81,156.2,160.28,159.6,159.6,161.08,160.09,159.53,158.33,157.36,158.29,160.08,160.98,161.15,160.51,160.02,160.82,160.97,160.97,158.42,159.48,155.44,152.91,150.41,151.03,150.05,151.54,150.99,153.84,156.03,155.3,153.75,154.84,153.72,153.86,157.14,154.33,151.04,154.18,154.42,155.69,155.61,155.04,157.16,156.28,155.66,155.66,155.66,158.42,158.58,154.02,153.97,153.97,152.58,155.52,154.02,152.05,153.18,152.77,148.5,150.15,148.8,149.15,146.68,146.03,141.49,144.44,145.98,146.4,148.86,147.28,148.35,147.32,147.51,149.11,149.74,149.74,146.4,145.24,148.46,147.23,146.63,145.49,143,143,140.41,143.14,143.41,145.13,142.69,143.69,140.49,136.36,134.03,133.63,138.89,136.04,136.82,137.03,139.28,144.1,145.04,145.04,147.18,151.6,151.98,152.19,151.08,152.74,151.53,150.41,149.57,149.95,150.23,147.87,145.37,145.9,145.01,142.38,145.13,146.9,146.48,144.89,145.89,147.15,148.96,146.54,143.76,144.35,142.66,145.15,145.15,144.99,144.99,144.99,144.99,145.99,142.29,141.47,141.72,139.21,142.88,143.52,144.13,145.49,142.74,144.56,145.98,144.61,144.23,143.84,144.79,147.97,147.48,148.45,148.21,150.09,150.92,151.08,152.65,152.71,150.43,145.9,143.97,142.33,142.9,140.37,139.33,141.9,141.37,141.49,143.23,145.28,146.24,144.92,142.69,140.22,141.4,142.86,141.15,143.22,143.36,144.96,142.39,143.15,144.04,144.83,144.83,145.76,149.65,150.31,150.92,149.75,149.51,149.84,150.38,150.31,151.34,149.19,149.98,151.01,152.33,152.73,151.38,150.4,150.4,154.34,156.09,156.08,157.99,156.47,156.41,155.67,153.83,153.07,153.97,154.85,150.72,152.44,151.87,149.55,149.49,149.32,149.36,148.3,151.73,152.54,154.31,154.7,150.4,150.71,149.04,149.04,149.69,147.66,146.8,146.8,142.9,143.66,141.51,142.85,140.23,141.73,145.93,146.62,147.66,146.6,146.6,142.74,142.71,141.85,146.46,144.76,146.82,147.36,146.01,145.38,145.84,147.33,148.31,147.84,146.54,149.15,149.64,149.56,149.56,147.05,148.82,150.69,149.85,148.38,152.8,151.18,151.33,151.53,151,150.84,151.08,152,152,153.45,152.91,152.26,151.53,151.21,152.6,150.18,150.41,150.76,149.68,149.08,150.84,150.53,151.13,152.22,151.66,148.82,147.26,143.64,142.66,143.31,141.84,142.76,142.99,142.41,141.07,141.08,141.08,141.08,139.03,139.6,140.42,140.42,141.51,142.98,143,141.21,139.61,141.32,144.84,142.76,143.56,145.46,147.59,148.11,147.93,148.04,148.32,147.74,147.85,148.15,148.73,149.72,149.68,149.25,149.13,149.6,148.28,149.23,148.69,149.74,148.75,148.85,148.53,146.54,146.54,148.42,148.26,148.38,148.76,148.67,150.99,152.66,153.05,153.78,154.75,152.16,150.48,147.17,147.21,146.03,147.78,145.68,145.68,148.49,148.24,148.05,148.55,148.77,150.75,150.2,151.6,152.4,152.93,150.37,148.53,148.77,149.4,150.96,151.83,152.23,154.05,154.16,154.94,154.66,154.93,154.43,154.59,154.73,153.63,153.85,156.01,157.45,157.64,157.64,157.64,157.64,156.51,158.1,157.45,157.47,158.88,160.17,161.34,162.7,165.29,166.56,168.07,167.37,165.88,166.52,167.15,168.86,169.37,166.99,168.4,170.43,174.18,175.74,172.54,171.06,174.44,175.35,178.51,181.13,181.04,182.23,180.41,180.51,181.52,179.84,177.23,176.78,175.91,179.46,179.68,179.43,182.48,180.69,180.24,177.18,175.1,174.03,174.1,172.7,175.27,175.12,175.12,175.67,177.85,175.66,174.65,176.79,176.69,176.62,177.82,177.11,179.34,180.99,176.83,173.87,174.05,174.38,175.04,174.11,175.56,175.56,173.33,174.3,171.74,170.98,170.03,170.66,172.23,173.06,174.56,170.97,173.92,174.23,174.81,176.35,176.85,178.08,178.61,179.71,178.36,176.28,175.53,177.2,176.82,179.32,181.29,181.29,179.72,178.54,176.09,175.18,176.67,174.71,175.01,172.31,172.23,171.71,168.88,165.04,168,167.57,167.57,171.63,172.66,175.68,174.71,171.16,173.22,173.23,169.93,169,167.6,167.93,169.06,165.44,167.55,165.96,166.83,170.85,172.73,172.73,176.83,174.47,173.9,176.5,176.08,176.17,176.77,181.22,180.7,181.57,180.51,180.32,180.85,180.85,181.79,180.83,180.62,180.15,181.04,180.74,179.66,177.2,180.82,177.64,174.67,177.28,177.57,178.01,176.71,178.25,177.11,179.6,182.06,179.17,179.32,179.78,180.06,182.09,181.33,180.92,180.92,180.92,179.97,180.45,180.45,182.54,186.2,189.49,192.34,194.1,192.57,191.81,191.74,194.43,197.59,197.43,195.85,195.91,193.28,194.78,194.99,196.18,194.69,195.48,196.54,195.5,195.28,199.3,199.48,199.48,205.25,203.84,206.3,208.08,207.99,207.41,206.86,211.38,211.38,212.11,212.14,211.97,211.75,215.77,216.85,216.78,216.75,214.09,214.57,209.88,209.75,209.2,209.81,209.27,214.85,216.27,216.27,220.66,221.06,218.49,218.41,220.38,217.16,218.25,215.19,215.38,213.29,215.03,210.81,212.72,215.03,213.99,213.24,213.68,212.11,207.99,205.24,205.87,200.41,202.41,203.02,207.93,203.43,205.09,205.09,207.64,206.92,206.72,206.72,206.72,209.96,206.54,205.84,206.68,206.41,207.37,207.53,210.42,209.7,211.23,210.56,208.78,211.41,208.94,210.31,210.07,208.45,205.73,208.08,210.43,209.97,208.09,209.25,209.14,211.05,211.58,210.18,209.34,209.85,206,208.05,208.53,208.86,208.67,209.79,211.78,214.45,212.7,214,214.26,216.66,219.39,221.19,221.19,220.48,224.8,226.16,228.28,222.69,222.69,223.15,222.19,216.94,216.6,214.09,214.06,211.69,204.74,203.64,207.98,208.29,211.4,206.13,194.14,170.08,187.47,189.71,188.31,189.36,189.36,195.89,197.02,198.56,205.78,202.14,205.78,205.18,206.58,207.41,206.04,207,207.45,207.4,208.94,209.23,209.15,200.29,198.18,196.75,195.8,195.49,192.57,199.13,197.77,197.77,195.73,196.68,200.88,203.95,203.95,205.12,204.74,210.45,215.33,205.01,208.97,204.41,208.43,208.88,212.65,210.51,212.35,212.91,214.12,214.12,215.77,211.82,210.37,210.75,210.6,207.67,206.01,206.22,204.98,208.72,210.33,212.35,211.29,205.73,205.73,208.01,213.45,212.91,213.55,213.73,212.88,209.34,208.34,208.92,206.64,207.68,207.35,205.58,206.98,209.66,207.83,206.17,207.33,206.57,208.22,212.19,212.34,212.99,211.34,211.72,212.84,212.86,215.44,213.39,213.32,212.82,211.29,209.84,209.24,211.72,211.05,211.55,213.92,217.77,215.68,215.68,215.68,215.68,212.51,216.71,216.15,214.12,211.88,211.88,208.01,207.85,208.54,207.88,210.32,211,214.34,216.03,215.89,213.91,210.94,213.09,213.63,213.94,208.25,209.76,209.94,211.21,209.7,209.77,209.77,210.65,213.34,211.66,211.79,212.31,211.74,209.11,209.64,209.64,206.73,206.21,206.83,200.88,204.28,201.83,202.3,203.85,199.43,200.19,198.92,199.06,198.9,200.32,202.18,204.61,204.1,204.1,203.7,203.33,204.26,205.59,204.36,200.69,192.56,192.6,193.15,187.8,182.63,168.34,178.48,171.46,187.11,181.58,183.72,185.26,183.39,185.86,187.76,185.33,185.01,188.51,189.43,193.04,193.76,193.76,194.87,197.07,199.12,199.12,199.12,198.84,199.65,202.76,203.52,206.43,206.13,204.12,204.11,202.73,202.9,201.65,199.96,200.9,202.91,203.95,203.94,207.78,205.25,202.58,202.45,204.08,203.03,204.05,205.92,206.59,207.72,206.38,204.55,207.13,208.34,210.23,208.08,207.62,207.36,209.72,210.54,214.01,217.07,218.89,216.18,214.97,215.1,215.23,214.03,214.57,215.29,214.34,213.93,213.33,214.51,214.44,215.72,215.28,215.28,215.04,222.59,226.13,224.13,221.65,219.9,219.79,222.04,220.58,217.83,219.23,220.55,221.98,226.1,226.1,230.95,233.96,230.58,234.52,236.34,235.43,231.87,230.37,230.49,231.44,229.2,229.88,231.55,230.95,228.09,228.75,226.74,230.2,232.58,235.95,234.96,237,239.89,242.03,242.03,242.76,242.15,244.93,243.53,245.96,245.96,246.69,247.37,245.21,243.52,242.92,240.86,242.94,247.45,259.21,259.24,258.07,262.64,259.99,259.99,253.27,257.74,261.01,257.25,265.92,266.62,266.58,262.97,266.53,273.09,271.5,277.39,277.49,283.36,283.36,278.41,271.47,275.1,271.81,275.25,274.88,276.07,277.25,272.35,272.07,263.31,262.41,269.37,262.89,262.89,263.07,267.93,271.22,271.69,266.55,266.55,269.59,275.88,272.98,273.46,273.86,273.58,271.12,274.84,271.23,266.98,267.68,264.92,267.65,272.49,272.55,272.18,272.52,274.38,273.17,272.15,272.15,272.15,280.23,283.93,280.93,276.36,280.81,280.81,289.51,293.79,292.54,291.6,289.69,286.49,285.32,290.26,291.12,285.92,288.34,288.48,288.57,288.28,284.67,295.84,293.53,290.96,293.32,304.72,311.68,311.68,311.62,307.85,307.12,305.82,308.94,310.69,307.22,307.22,309.9,316.72,317.64,318.17,313.88,304.27,293.27,298.85,300.71,285.07,293.29,297.49,294.39,290.97,290.6,290.32,298.64,288.55,288.55,278.51,282.5,290.59,289.8,288.55,280.51,276.07,290.54,283.64,287.21,288.77,288.86,304.42,302.19,307.75,305.48,312.91,314.3,321.78,316.14,318.03,320.86,322.14,319.73,322.85,327.29,323.94,323.94,320.52,321.75,321.75,321.75,321.75,339.7,339.05,337.45,339.21,342.07,338.73,332,328.79,327.36,323.32,333.49,342.43,352.27,351.39,351.41,349.76,358.6,361.87,360.79,369.81,364.77,360,346.14,353.67,346.98,347.18,356.93,374.76,375.23,377.92,384.14,385.2,391.17,377.3,373.99,391.24,374.99,375.57,378.78,381.01,371.6,377.06,377.03,369.02,361.25,366.25,370.65,363.54,366.25,371.7,361.34,346.77,346.77,358.08,357.45,359.11,349.31,351.04,337.17,332.14,334.48,347.97,344.68,345.78,358.44,355.11,354.69,362.07,362.07,365.06,369.3,371.49,374.23,364.72,353.18,357.99,356.91,354.27,356.04,358.24,357.53,359.01,358.51,357.98,347.77,347.17,351.53,358.98,352.87,352.19,352.88,346.07,343.27,343.22,345.59,346.74,351.52,351.52,351.52,351.52,354.19,358.79,356.16,354.02,360.9,372.81,369.31,378.16,382.14,378.64,373.27,373.21,373.21,366.43,366.25,348.31,353.17,350.96,346.42,349.37,340.1,338.94,336.22,342.05,345.76,349.57,342.17,341.04,341.04,336.21,330.21,310.51,317.76,326.87,331.13,328.81,330.56,322.56,318.22,319.11,321.38,305.12,305.12,317.05,308.23,310.86,317.41,324.76,326.31,327.8,333.09,324.08,322.35],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.34,101.66,101.88,102.49,102.37,103.04,102.2,102.6,102.42,102.62,103,102.74,102.55,102.68,102.68,102.91,102.05,102.02,101.55,101.55,102.41,103,102.92,103.28,102.91,102.91,103.2,102.98,103.17,103.17,102.87,103.05,102.68,103.02,102.74,103.42,104.25,104.17,104.08,103.46,103.36,103.39,103.45,104.21,103.98,104.01,104.08,104.68,105.05,105.6,106.03,106.56,106.46,106.64,106.64,107.29,107.17,107.22,107.38,107.49,107.21,108.67,108.04,108.09,107.74,107.42,107.18,107.26,107.62,107.65,107.29,108.19,108.01,107.87,107.65,106.32,106.52,106.41,106.32,106.21,106.98,107.09,107.41,107.17,106.99,107.05,106.72,106.93,106.84,106.91,106.76,106.36,105.64,105.64,106.55,106.24,106.05,106.85,106.53,107.69,108.34,108.29,108.35,108.14,108.33,108.46,108.32,108.38,108.83,108.83,108.72,108.84,108.61,108.45,108.96,108.89,106.91,107.3,108.03,108.59,108.79,109.06,109.54,109.58,109.58,109.44,109.39,110.22,110.63,110.5,110.19,110.36,110.39,110.3,110.19,110.69,110.58,110.33,110.36,111.28,110.54,110.47,110.42,110.6,110.63,109.74,110.7,109.75,109.92,110.17,110.17,110.33,109.3,110,110.1,110.02,110.82,111.03,111.55,111.54,111.61,112.21,112.19,112.15,112.03,112.36,112.39,112.28,112.13,112.05,112.32,112.38,112.13,112.34,112.53,112.26,112.22,110.59,110.73,111.84,111.79,111.95,110.22,110.02,110.14,111.24,110.86,110.63,110.81,110.86,110.96,111.47,112.11,112.33,112.33,111.48,111.83,111.81,111.64,112.85,113.23,113.32,113.19,113.4,113.57,113.7,113.77,113.42,113.49,113.24,113.25,113.71,113.85,114.27,114.71,114.96,115.11,115.76,115.63,115.42,115.69,115.9,115.7,115.81,116.01,116.09,116.17,116.21,116.8,116.34,116.53,115.99,116.13,117.07,116.7,116.81,116.99,117.02,117.38,117.53,117.5,117.67,117.23,117.13,117.24,116.97,116.32,117.28,116.97,117.12,117.89,117.8,117.8,118.04,117.99,119.16,119.11,120.09,119.84,119.72,119.27,119.26,119.61,120.27,120.65,120.84,120.78,120.29,121.37,122.02,121.62,121.52,121.77,121.71,121.71,121.58,121.68,121.9,121.27,122.28,123.06,123.55,124.42,124.63,124.79,124.65,125.53,126.38,126.38,125.93,127.12,126.91,127.47,128.5,128.78,128.7,128.78,130.31,129.43,128.02,128.08,128,125.28,120.15,122.24,121.63,117.07,118.82,120.47,120.78,122.4,123.88,123.93,123.93,123.2,122.53,122.64,124.61,126.08,124.47,123.09,121.45,122.07,123.41,123.74,123.68,124.23,126.39,126.23,125.43,124.71,124.61,124.82,123.05,123.23,123.01,119.91,117.4,120.59,118.5,118.16,119.78,119.78,117.11,118.58,119.96,120.78,118.13,118.53,120.51,119.84,120.83,120.48,121.46,122.75,122.86,122.15,121.11,121.12,119.5,119.72,120.97,121.1,120.11,120.41,119.55,119.28,120.81,121.22,121.19,122.36,123.51,123.72,123.83,122.98,123.48,123.38,123.05,123.96,123.57,123.98,123.72,123.43,123.43,122.01,123.55,122.7,124.04,124.59,124.68,125.75,125.66,126.05,126.18,126.4,125.9,126.21,126.08,125.81,125.3,125.52,124.72,124.95,123.24,123.51,122.45,123.2,123.3,123.68,123.06,123.06,124.13,125.18,126.28,126.72,125.82,126.92,127.06,126.93,127.43,127.71,127.2,127.08,127.32,127.93,129.09,128.7,127.85,127.12,127.74,127.61,128.24,128.83,129.29,129.65,129.62,129.43,128.51,128,128.81,127.83,128.85,129.27,129.59,129.86,129.8,129.59,130.39,131.39,131.42,132.17,131.59,131.61,131.61,131.39,131.02,130.54,130.25,130.5,130.99,131.03,131.73,131.76,131.03,131.73,131.9,132.93,132.88,132.42,132.24,131.81,132.17,132.17,132.65,132.6,132.69,131.61,130.88,130.83,130.64,126.35,123.75,125.51,124.77,127.45,127.42,125.58,125.54,125,124.31,120.47,122.72,120.59,119.8,121.68,123,124.3,123.51,124.2,124.98,127.63,127.31,126.14,123.65,123.47,122.54,123.83,124.11,122.04,119.83,120.19,120.19,119.41,121.26,121.66,124.45,124.18,125.19,126.56,122.47,122.47,122.28,119.43,119.64,119.6,120.25,120.22,117.93,115.48,115.49,113.71,111.92,109.61,106.64,106.64,111.93,112.89,112.75,113.7,113.85,111.03,114.84,115.65,116.77,117.25,117.78,117.76,117.14,118.4,118.66,119.56,121.14,121.14,119.42,119.68,119.85,120.87,119.92,119.74,121.61,122.65,122.76,123.59,124.18,123.9,122.74,122.82,122.91,124.49,124.87,124.54,125.89,125.89,126.08,126.31,125.86,126.67,126.82,126.72,126.66,126.3,127.17,126.67,126.53,125.71,124.68,124.42,126.24,126.62,127.5,127.39,128.02,128.49,128.48,128.1,129.49,127.03,126.93,127.84,127.24,127.7,128.56,130.05,130.05,130.33,130.6,131.21,131.34,130.55,131,131.01,131.87,131.79,131.86,131.56,131.76,131.76,131.9,133.06,132.77,132.72,133.35,133.49,133.62,132.61,132.33,133.61,133.01,130.81,130.6,130.21,130.69,127.54,128.56,129.31,130.46,129.7,128.83,129.92,129.55,128.01,128.18,128.18,127.11,126.23,126.5,124.83,124.48,127.15,128.19,128.97,130.33,130.93,130.89,130.62,131.16,130.95,131.07,132.34,132.74,133.99,133.83,133.59,132.32,132.16,132.67,133.43,134.45,134.85,135.88,135.88,135.64,134.98,135.15,135.76,136.07,136.7,136.72,136.26,135.37,135.85,135.01,135.39,136.32,136.96,136.24,137.25,137.02,136.67,135.18,133.97,132.99,129.03,130.71,130.81,133.26,132.38,130.75,132.73,128.84,129.16,131.02,132.61,131.56,132.64,132.58,129.14,130.56,130.14,130.99,132.65,132.74,132.74,131.82,133.25,134.98,135.11,135.09,135.14,136.11,136.51,136.41,135.98,136.33,136.38,136.38,135.71,135.7,134.56,135.39,135.06,134.34,135.02,133.36,130.97,132.02,133.9,133.3,131.22,132.42,133.27,134.72,134.54,135.88,135.6,135.98,135.45,136.38,135.89,136.28,136.54,137.1,137.86,137.75,138.19,137.78,139.11,139.62,139.46,139.55,139.94,140.29,140.02,140.24,140.34,140.46,141.54,141.61,141.52,140.99,140.77,141.07,142.13,142.45,143.04,143.04,142.47,141.24,140.3,141.19,141.4,142.69,142.24,142.08,142.5,143.72,143.73,144.76,144.8,144.74,145.39,146.11,146.23,146.2,146.2,146.95,146.96,146.11,146.54,147.77,146.72,147.24,146.83,147.55,148.53,148.11,149.14,148.92,149.19,150.44,151.02,151.02,150.62,150.67,150.84,149.47,147.12,148.6,148.47,148.94,146.3,147.36,149.57,151.25,151.76,150.94,152.04,152.3,153.28,153.03,153.32,153.32,152.87,153.59,153,151.39,146.32,141.89,141.35,135.11,134,140.16,136.23,141.97,137.16,134.82,124.58,130.73,124.34,112.52,122.96,108.23,114.72,108.77,109.28,104.55,101.48,111,112.29,119.29,115.27,119.14,117.23,112.06,114.61,112.88,120.82,120.62,124.73,126.54,126.54,125.26,129.09,126.25,126.98,130.38,128.05,124.12,126.97,126.9,128.67,130.56,129.88,133.33,132.1,128.39,128.94,130.11,129.2,130.68,132.89,132.91,130.18,127.91,129.38,129.89,133.98,132.58,134.78,133.74,134.05,134.05,135.7,137.71,137.42,138.08,138.6,139.74,141.65,141.17,144.87,146.61,145.47,144.7,136.17,137.95,139.09,141.73,141.22,141.3,140.51,141.42,142.03,138.36,139.87,136.48,138.49,140.62,141.33,141.97,141.97,144.22,142.66,143.78,142.97,144.47,143.11,145.03,146.35,145.85,146.27,147.5,147.74,148.59,146.76,145.85,146.93,145.98,147.79,147.24,148.37,149.44,149.97,150.94,151.91,152.01,152.42,151.21,153.32,153.01,152.98,153.4,153.75,153.07,153.56,154.09,155.63,156.19,157.79,158.05,159.11,158.77,159.96,162.42,156.71,155.44,155.44,151.12,154.17,151.46,151.54,153.47,154.27,153.56,152.27,150.56,148.82,150.39,146.82,147.26,149.61,152.02,151.29,152.54,153.34,151.88,154.61,152.44,155.1,156.34,157.71,160.3,159.29,158.24,158,158.02,155.44,156.17,155.83,156.64,157.18,154.26,153.79,148.37,150.14,148.32,150.14,152.82,156.19,159.23,159.18,161.04,160.82,162.05,160.43,162.61,164.51,163.72,161.83,162.46,161.36,162.27,164.89,164.63,164.63,165.03,164.27,166.12,166.42,166.31,167.78,167.46,167.92,166.59,166.38,166.17,165.44,167.58,167.88,168.84,168.25,167.59,167.24,167.37,167.96,167.96,169.43,169.05,169.28,170.37,167.85,169.04,170.01,172.53,173.48,172.34,172.41,172.8,172.16,170.92,170.92,172.31,174.71,174.77,174.24,174.87,174.61,170.13,171.79,168.47,171.17,173.55,173.73,175.61,176.3,177.6,177.4,177.34,177.64,178.47,178.47,178.37,178.32,177.53,177.2,175.83,176.05,178.05,173.69,172.86,176.98,175.55,173.25,170.93,174.26,173.33,175.78,176.84,178.68,178.86,180.02,179.74,180.26,177.6,177.49,178.74,177.37,176.4,177.33,180.27,180.12,179.55,180.2,182.33,182.33,184.96,184.78,185.06,185.84,187.27,187.24,187.85,187.08,189.16,189.84,188.83,187.55,189.3,187.55,189.6,189.94,189.9,189.74,191.02,189.65,190.17,188.9,189.03,190.57,191.98,189.98,188.33,184.29,186.53,189.32,188.84,187.23,186.68,188.65,188.5,190.37,189.96,190.32,190.54,190.69,190.69,190.59,190.87,190.18,191.86,191.7,191.74,191.39,192.28,192.65,193,192.61,191.58,191.49,188.98,191.63,192.61,192.4,193.52,194.16,194.61,194.67,194.92,195.94,197.41,197.41,197.01,197.67,195.98,198.19,198.88,198.18,198.41,197.76,196.27,193.15,196.08,197.7,198.1,200.11,200.58,199.64,199.6,200.44,199.36,198.99,200.62,199.69,200.89,201.23,201.04,201.24,201.5,202.33,202.66,203.19,201.75,199.58,199.84,201.46,203.18,203.48,203.94,202.75,204.53,205.41,205.14,205.2,205.78,205.72,205.72,205.02,204.75,203.8,202.23,202.69,201.53,203.23,202.92,201.07,197.66,197.49,199.37,201.79,202.09,201.53,197.42,197.73,195.38,197.62,195.06,197.11,197.92,199.56,199.18,197.81,197.33,197.93,201.31,202.81,203.49,205,205.75,206.37,206.15,207.12,207.5,206.45,208.48,208.89,209.26,210.03,211.39,212.28,213.07,213.26,212.51,210.76,210.88,212.4,212.4,213.22,212.67,213.39,213.09,212.41,212.76,213.25,213.25,208.4,211.15,207.15,204.7,207.61,205.85,208.27,212.58,213.23,211.7,213.73,211.77,210.19,213.63,211.76,209.58,207.19,210.88,213.02,214.35,214.35,217.32,217.1,217.4,216.75,216.18,217.56,217.42,213.21,213,212.14,211.83,213.77,214.38,211.32,211.49,211.49,207.61,205.59,203.33,199.48,200.03,197.6,197.3,196.24,201.02,204.81,206.22,208.16,203.09,204.13,203.38,205.09,208.06,204.29,200.42,199.65,202.8,202.97,198.68,197.25,197.25,195.25,191.66,194.52,198.88,198.39,195.32,198.96,197.92,196.35,190.55,189.17,194.03,193.2,190.7,189.28,193.33,197.66,200.1,202.44,202.35,204.64,202.12,205.02,206.06,207.53,210.08,208.76,205.49,206.19,207.86,205.25,203.25,204.12,203.58,200.14,199.46,201.69,199.24,199.24,199.2,202.39,202.27,199.29,193.76,194.86,189.38,189.77,194.47,187.41,188.48,189.39,195.04,188.09,187.02,181.03,181.48,178.49,178.26,182.51,181.79,185.46,177.97,176.93,176.96,180.24,178.78,180.47,184.05,188.61,188.61,187.42,186.02,189.45,186.35,186.94,188.72,186.68,182.24,176.93,170.07,169.43,171.9,166.32,166.68,166.68,170.76,170.54,172.16,177.43,176.9,173.34,173.21,171.7,173.51,173.51,173.78,174.4,177.01,176.87,174.83,173.21,172.44,171.92,175.22,173.76,178.56,179.61,181.38,179.69,179.93,177.85,182.5,184.71,187.34,186.81,185.57,188.47,188.32,188.02,187.78,186.98,190.97,190.83,194.14,194.91,195.27,193.86,194.3,191.79,187.69,187.27,187.81,190.46,184.05,182.82,180.8,179.39,179.93,177.99,177.99,177.27,180.52,181.71,184.49,186.44,178.38,178.98,176.96,175.68,176.89,174.9,171.9,170.45,167.52,165.78,165.43,168.69,165.12,162.63,166.84,171.95,171.6,169.84,165.09,163.85,162.78,162.24,166.46,162.52,166.82,168.73,167.6,166.27,170.22,172.24,175.04,173.75,172.69,176.94,175.62,174.9,170.53,168.72,171.02,172.67,173.63,170.03,179.45,181.11,179.49,181.05,179.56,179.01,179.86,179.16,181.59,182.67,182.67,182.61,179.79,179.51,185.06,184.9,184.68,181.38,178.77,178.43,179.77,178.45,181,182.32,181.22,176.7,174.73,173.16,173.34,175.92,173.37,174.39,174.39,173.68,171.6,174.59,174.15,174.15,173.45,174.76,172.73,176.67,176.54,177.77,180.05,180.67,181.39,181.39,181.02,178.2,176.84,180.19,182.33,182.2,182.17,184.17,184.63,182.24,184.9,186.84,189.58,187.62,186.47,188.87,186.78,185.13,185.53,187.66,187.6,188.12,185.53,185.02,185.02,181.31,181.02,181.99,180.07,180.62,180.08,179.22,180.58,183.5,183.63,180.81,181.07,177.72,175.15,174.89,177.77,176.53,179.63,177.65,179.23,181.56,178.57,179.1,180.11,180.41,180.13,182.69,183.74,186.39,187.08,185.99,185.53,186.19,186.19,186.38,186.37,185.6,188.06,187.67,188.29,188.45,188.44,187.32,187.49,187.65,184.68,183.97,187.57,189.12,189.04,186.85,185.55,184.21,187.61,187.69,186.84,187.67,187.35,187.06,187.61,186.41,188.63,190.41,190.14,190.17,188.03,186.66,188.29,190.75,190.75,190.75,189.59,191.45,194.24,193.85,194.3,193.56,194.76,194.99,196.8,198.17,198.33,200.74,200.01,200.01,199.06,198.02,198.75,197.23,196.34,198.59,198.52,199.41,201.86,202.09,202.09,201.7,200.1,199.53,200,201.35,202.85,204.56,204.35,205.14,206.6,207.09,205.69,205.76,206.59,207.17,207.14,205.81,207.84,208.14,207.59,204.72,204.19,203.11,204.94,204.08,202.64,202.69,202.48,203.64,201.29,199.77,198.23,198.2,199.56,199.01,201.21,198.5,199.83,201.08,204,204.78,204.46,204.82,204.82,203.96,202.54,201.89,202.18,203.54,202.38,202.63,204.34,201.86,202,201.57,199.67,196.4,195.95,196.74,193.84,193.88,195.02,194.49,194.51,191.84,193.39,193.14,195.42,196.65,197.68,198.53,197.29,196.3,198.38,198.36,195.7,194.04,191.6,191.27,192.66,189.9,187.65,186.75,189,190.22,192.22,195.84,197.68,198.03,198.59,198.79,197.18,200.26,200.1,203.91,204.24,204.48,204.74,206.26,205.84,206.68,206.68,206.8,206.4,206.6,206.4,207.18,208.4,207.27,207.16,206.35,207.99,208.84,209.66,210.63,213.5,214.07,214.05,215.02,216.28,213.11,215.3,215.66,215.66,216.57,216.88,216.96,216.35,215.12,213.4,212.67,213.05,216.06,215.74,216.97,216.82,216.98,216.98,216.17,214.96,216.85,219.52,220,220.65,220.82,221.99,221.84,223.52,223.38,219.79,222.53,224.91,224.19,224.71,226.56,226.69,227.99,227.78,224.66,226.82,228.14,227.04,227.04,225.68,225.96,230.73,230.81,229.94,230.33,229.95,231.15,233,232.73,230.35,231.54,233.92,232.4,232.14,234.74,234.29,233.61,232.1,233.56,234.88,236.98,237.74,237.41,236.68,236.02,238.06,238.32,238.32,237.84,236.12,236.38,233.46,236.06,235.97,236.31,234.07,235.82,232.38,229.59,229.12,227.79,227.29,225.3,227.27,229.99,230.04,228.98,231.32,232.06,228.41,227.62,229.7,232.58,234.99,235.3,235.3,236.5,236.89,236.83,237.98,240.76,240.26,240.54,240.76,241.37,240.71,238.94,240.61,240.61,240.67,238.9,237.47,239.37,239.64,240,242.85,242.8,242.53,243.15,243.81,245.88,246.46,246.36,248.25,248.88,248.88,248.25,247.86,247.1,248.07,248.46,248.69,247.67,248.34,249.87,251.15,251.15,252.51,252.77,252.96,255.54,253.3,254.7,255.42,257.05,253.47,251.49,249.69,252.39,251.99,246.16,244.89,247.61,247.81,246.58,250.48,247.05,242.51,235.24,237.67,235.84,241.27,242.4,242.41,246.49,247.43,251.43,251.93,254.38,253.87,254.95,252.67,255.57,254.77,255.17,253.65,253.64,256.2,256.2,250.78,250.38,249.62,245.31,248.15,249.26,251.92,253.81,255.18,255.5,255.57,254.83,259.16,258.65,259.38,260.03,259.55,260.6,260.27,261.37,258.93,258.97,258.53,260.85,258.35,260.86,262.71,262.17,263.75,265.79,263.77,265,264.95,266.01,265.52,265.4,262.96,263.52,263.44,264.14,264.57,263.69,258.78,259.84,259.11,262.29,268.93,270.92,271.94,272.21,271.42,271.48,269.84,266.28,267.32,268.38,268.38,269.82,270.75,271.57,273.13,272.09,272.09,273.61,274.28,274.41,276.07,275.55,276.24,274.54,273.73,275.96,274.47,274.46,275.5,274.44,266.35,266.12,269.01,270.97,273.96,273.96,273.85,270.82,267.92,266.78,266.18,269.54,271.03,268.02,268.44,268.44,264.3,264.72,265.02,269.87,269.3,271.99,271.99,274.38,276.06,277.53,276.74,272.7,275.22,273.93,275.37,273.98,271.9,273.86,274.93,275.94,273.32,275.16,275.25,274.5,277.36,277.34,277.34,278.02,278.68,277.48,272.74,271.38,270.11,270.15,265.87,270.08,265.33,262.08,265.01,260.28,261.72,254.66,252.73,253.97,250.44,255.77,257.41,254.67,257.42,256.85,257.07,261.6,262.01,259.09,258.23,253.14,254.54,255.5,257.22,244.77,230.15,229.61,226.01,247.51,238.95,243.27,245.2,244.78,239.29,239.61,239.61,233.96,239.84,243.84,248.78,250.61,250.77,252.23,252.6,254.19,257.93,256.29,254.32,255.42,256.9,256.72,265.08,267,267.27,268.38,270.26,270.49,269.44,265.1,264.98,263.2,263.2,268.59,267.09,268.16,268.14,269.24,270.8,270.82,269.39,272.16,272.41,273.9,273.15,274.2,271.1,273.65,271.36,271.28,271.28,270.69,273.29,276.33,276.32,278.54,279.99,281.44,281.13,282.46,284.82,284.82,282.58,282.37,284.09,284.87,283.93,284.33,283.2,284.11,285.63,285.61,286.01,286.19,288.42,288.63,289.77,289.82,288.97,288.6,287.54,282.94,287.11,285.72,287.8,287.57,289.81,289.08,292.36,293.31,293.4,292.55,292.52,290.8,290.1,288.93,293.32,292.07,293.28,293.98,294.91,293.02,293.02,290.99,292.48,294.92,293.98,294.6,295.4,296.28,298.79,298.65,300.05,299.67,299.37,300.81,302.28,303.61,301.94,301.08,299.57,301.34,302.14,303.37,304.4,304.59,304.61,305.72,304.56,306.33,305.49,297.21,301.84,301.37,302.58,300.68,302.26,305.49,305.5,303.87,305.64,308.05,311.84,312.55,312.54,309.44,310.25,310.79,307.14,308.26,304.82,305.2,309.9,310.54,310.74,305.6,305.44,302.64,300.14,301.27,296.58,299.49,304.13,306.88,309,309,310.66,309,309.76,310.69,311.02,311.62,310.54,310.27,312.36,313.01,309.67,309.18,308.44,304.87,307.29,310,311.99,313.41,314.42,314.42,314.32,313.23,312.8,310.49,311.08,313.06,315,313.92,313.94,315.97,316.47,315.86,314.17,314.98,314.78,314.78,308.29,311.86,313.57,313.67,315.24,316.53,316.51,316.1,314.74,316.43,313.77,312.18,308.36,314.43,315.91,314.86,314.85,309.92,310.07,310.07,310.39,312.12,311.24,313.4,310.14,312.52,315.06,313.37,312.01,312.13,309.18,311.58,309.82,305.71,308.25,307.59,307.33,302.65,300.82,303.87,304.62,300.48,299.65,295.12,298.5,297.38,298.99,293.79,288.87,287.73,296.12,298.24,298.57,298.57,299.9,300.12,307.65,309.55,309.2,312.34,316.02,318.54,319.37,323.22,322.45,320.41,323.76,322.42,324.99,325.39,323.8,323.67,326.98,327.94,326.61,329.26,334.06,332.79,335.6,336.23,335.69,337.65,340.24,336.03,335.78,333.54,337.14,337.72,338.98,338.98,341.05,341.1,343.07,343.81,344.71,345.16,342.62,344,334.91,335.9,335.04,329.61,335.39,337.07,342.64,340.7,336.56,340.21,340.21,338.95,334.08,333.75,333.72,333.56,337.48,340.15,339.42,339.42,339.42,341.88,340.36,339.4,342.16,343.6,340.88,342.16,343.46,341.71,338.26,337.61,340.6,340.13,336.02,336.19,336.24,336.95,331.84,337.35,339.71,344.74,350.91,350.32,349.7,351.87,351.66,350.53,351.45,353.74,353.14,351.3,348.88,349.61,346.58,348.09,347.11,348.22,348.15,350.66,349.79,348.62,346.14,347.74,351.42,350.1,350.1,348.05,346.37,344.34,347.3,345.62,344.07,342.53,346.43,347.01,352.19,352.18,349.53,349.44,351.22,348.51,347.93,347.05,347.73,350.28,352.61,354.65,353.87,352.22,354.31,354.12,354.04,350.11,351.25,347.41,348.83,349.82,351.85,347.59,345.79,348.2,350.28,351.25,350.18,343.81,342.06,343.31,348.74,333.55,334.6,342.45,341.13,345.6,344.37,342.98,336.4,332.95,332.18,325.48,313.44,328.26,326.62,325.79,325.79,331,333.14,335.84,335.7,335.92,330.98,330.98],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,102.21,100.55,100.11,99.34,101.33,100.77,102.54,99.78,99.78,99.45,100.55,102.32,100.88,100.88,100.22,98.78,98.78,101.22,104.42,102.76,103.76,106.08,109.5,109.94,114.03,111.82,111.16,108.95,108.95,107.96,109.61,108.62,112.27,114.03,114.25,117.79,117.79,117.79,118.67,119.34,116.69,118.67,118.67,117.79,120.66,116.46,110.5,112.04,107.07,105.86,109.61,111.38,110.28,112.49,111.82,110.94,104.97,101.66,103.2,103.2,105.41,104.09,109.06,107.85,106.08,106.08,108.73,112.71,111.16,107.85,108.62,103.31,105.19,105.08,107.51,107.07,109.39,112.04,112.27,113.37,112.49,111.6,114.48,112.71,111.16,109.17,110.06,108.29,107.96,108.29,109.94,110.06,108.73,110.94,110.17,113.59,114.92,115.8,115.8,118.67,118.45,119.34,119.34,122.43,122.43,123.54,123.54,125.75,125.75,122.87,124.64,122.21,122.87,122.21,120.88,123.09,119.78,123.76,121.77,123.31,123.31,126.19,127.96,126.85,125.97,124.64,126.19,123.98,123.98,124.86,125.3,128.84,127.07,129.94,131.05,133.92,133.7,138.78,141.44,143.2,143.65,143.65,149.17,152.93,148.51,151.38,148.95,146.52,145.41,150.28,150.5,147.18,148.73,152.49,152.27,156.02,157.13,157.35,156.46,156.91,157.57,157.35,161.33,155.58,147.62,151.16,142.76,145.86,144.75,150.28,144.75,141.44,141.66,146.52,141.88,142.32,135.69,143.87,143.87,146.08,146.74,148.07,148.51,150.72,150.28,150.5,151.16,150.06,149.39,151.38,151.6,151.82,150.5,154.48,158.45,157.79,160.44,163.09,165.08,167.29,169.72,170.61,176.13,175.03,178.34,183.65,183.65,190.72,190.72,182.1,183.87,183.2,183.2,183.2,183.2,183.2,183.2,183.2,196.02,196.91,195.58,190.28,186.08,184.53,178.78,174.59,179.45,187.18,180.77,180.55,173.92,173.26,176.35,181.66,188.51,184.31,186.52,184.53,182.1,183.87,182.1,181.22,181.88,184.31,181.22,182.32,183.43,181.44,187.85,191.82,187.18,188.07,183.65,182.54,182.1,169.72,171.05,174.81,172.15,171.27,167.96,173.92,173.92,171.93,169.72,167.96,167.29,170.61,177.24,177.24,170.17,169.5,169.5,163.54,165.97,169.06,169.06,169.28,171.71,170.39,175.25,172.82,169.94,161.1,160.44,164.42,160.66,164.42,163.76,166.19,161.99,157.13,157.57,160,167.51,166.85,166.41,161.55,162.43,164.42,159.56,155.14,155.14,157.13,163.31,162.21,164.64,171.71,171.49,171.49,171.49,169.06,166.85,169.94,167.73,170.83,171.27,173.92,169.72,169.72,171.05,173.04,182.1,182.76,184.53,184.09,187.62,198.9,200.44,198.01,198.45,198.67,198.01,195.36,195.8,183.65,185.64,179.89,177.46,177.46,179.67,179.67,180.77,177.68,183.2,177.46,178.12,177.68,179.45,185.64,186.08,185.64,182.98,186.96,194.25,186.52,186.52,181.44,182.1,191.16,192.49,186.74,186.74,183.65,183.2,183.43,183.43,184.53,184.31,189.61,190.28,188.73,186.96,192.27,191.6,194.25,196.91,196.91,210.61,209.06,210.39,208.84,209.5,209.94,206.41,201.99,198.45,201.1,201.1,200.88,195.36,197.13,195.36,195.36,190.72,192.27,185.64,185.86,194.03,195.58,197.79,187.4,186.3,188.29,184.53,189.39,184.97,190.28,187.85,190.5,188.51,193.59,192.93,191.82,189.17,196.24,197.35,195.8,197.35,199.56,194.25,180.55,184.75,177.9,183.65,190.28,189.83,190.72,189.17,183.87,184.09,175.47,178.34,176.35,172.38,165.97,166.63,167.73,167.73,165.08,164.64,165.08,173.26,176.35,179.23,180.77,184.53,182.1,182.98,182.76,183.43,178.12,179.45,176.8,174.14,167.73,169.06,169.28,165.97,164.64,171.71,170.61,172.38,174.14,174.81,169.5,169.5,169.5,169.5,165.75,161.55,162.87,158.45,158.45,154.7,155.36,157.35,157.35,155.36,152.49,160,155.36,154.03,155.58,151.82,156.46,154.7,152.71,147.4,142.98,148.07,147.62,150.72,150.72,150.94,160.44,155.8,154.92,156.46,161.1,161.1,164.64,158.9,155.58,158.67,154.92,154.25,149.17,150.5,153.15,153.15,156.69,156.46,158.9,158.01,153.81,155.8,152.49,150.72,145.86,147.62,144.75,143.43,146.3,144.75,136.57,137.46,135.03,133.26,129.5,132.6,133.48,133.48,132.82,136.13,133.7,133.7,133.92,127.51,128.84,129.72,130.83,140.55,144.31,143.87,137.24,141.44,143.2,143.43,142.76,148.07,147.18,147.62,155.8,164.86,158.67,162.21,167.73,163.31,167.73,167.73,167.73,167.73,169.5,162.43,163.76,167.73,168.4,171.05,163.09,165.08,162.87,167.29,169.5,169.5,166.63,166.19,162.87,154.7,154.7,154.92,154.03,150.5,150.5,147.4,147.18,149.61,147.62,148.73,150.5,149.83,150.28,155.8,167.73,168.18,161.1,160.66,162.21,159.78,163.98,169.28,168.84,176.57,173.26,174.59,172.15,171.93,173.7,173.26,172.6,176.13,177.68,177.24,175.03,180.77,177.9,179.01,173.48,177.24,173.7,176.8,174.59,174.59,178.34,177.68,177.68,176.57,177.46,167.96,164.42,162.43,164.86,164.64,158.9,158.23,156.69,155.36,152.27,150.28,149.39,147.85,145.64,146.08,145.64,144.31,147.18,143.87,143.87,143.87,144.53,147.62,148.51,145.19,140.33,139.45,140.77,140.11,148.51,148.73,145.64,147.85,147.4,152.27,155.14,153.59,154.7,157.79,152.71,155.14,151.16,148.95,154.25,161.1,166.85,165.08,168.4,168.18,164.86,165.08,169.72,173.26,174.14,171.49,175.03,176.35,170.17,174.36,169.94,171.71,168.18,166.63,159.12,161.99,159.78,161.99,164.64,164.64,169.94,169.94,168.84,165.97,168.84,167.51,163.09,164.42,158.67,161.33,161.99,161.99,171.05,171.49,170.17,176.8,183.43,180.99,186.3,183.65,182.54,182.54,182.54,175.69,175.47,177.24,182.76,181.66,182.98,184.31,180.99,184.09,179.89,181.66,181.22,175.69,175.69,177.46,177.46,178.78,178.78,174.59,176.8,177.9,179.45,182.1,179.01,171.05,171.27,174.81,171.71,176.8,183.2,183.2,183.43,180.11,181.22,183.65,187.18,188.07,184.53,184.75,181.88,179.67,183.87,184.31,184.31,188.29,188.95,188.51,182.76,178.78,180.55,180.55,181.88,182.76,182.98,178.78,177.9,173.92,171.71,174.14,178.12,178.34,178.34,178.12,184.31,194.25,195.8,205.08,205.52,206.85,209.94,209.06,207.29,207.29,209.5,212.15,207.96,207.96,209.28,208.84,208.4,207.73,215.25,218.78,218.56,222.1,222.1,217.02,219.23,218.78,220.77,219.45,223.2,218.12,218.12,218.12,212.82,216.35,207.73,206.63,209.28,214.59,215.91,222.1,219.45,218.34,220.55,220.99,225.41,230.94,232.04,225.41,228.73,229.83,227.62,219.89,216.57,209.06,205.08,194.25,203.54,205.08,208.4,209.72,204.64,204.64,196.91,188.95,182.98,182.32,178.12,177.68,161.55,152.49,165.3,153.37,173.92,186.74,178.34,184.09,184.97,184.09,173.26,176.8,175.91,183.65,189.61,186.74,187.85,185.86,179.89,181.88,181.88,179.67,185.86,181.22,179.67,185.41,182.54,179.89,182.54,184.31,184.97,184.97,184.97,179.01,179.01,182.1,182.1,187.85,186.74,189.39,184.75,178.12,180.99,179.23,182.76,185.86,184.31,179.67,179.89,180.99,179.89,185.41,180.11,184.75,184.09,196.02,193.81,199.78,201.1,198.45,200.66,195.58,188.29,181.22,188.73,191.82,190.5,188.73,187.62,185.86,190.06,186.3,186.96,184.75,188.07,188.51,186.52,188.73,190.06,187.4,184.97,183.43,182.98,183.43,183.2,183.43,182.76,183.2,181.66,185.86,183.87,182.1,184.97,182.98,183.65,183.87,188.51,182.98,180.77,180.33,178.34,179.23,178.12,179.89,179.67,179.01,178.34,177.24,177.24,172.6,165.75,158.67,164.64,166.85,170.17,174.14,174.81,171.93,165.97,166.19,166.85,173.92,173.92,173.26,175.47,170.83,169.28,173.26,176.8,180.99,180.11,181.66,184.97,186.74,179.67,184.75,186.3,183.2,182.32,185.64,185.64,185.64,185.64,183.87,183.43,184.31,183.2,183.2,188.95,194.92,191.16,192.49,188.51,191.6,188.29,185.19,184.09,185.41,183.87,182.54,183.2,180.55,176.57,175.91,179.89,183.87,190.28,190.72,190.06,191.16,192.27,194.7,198.23,216.57,216.8,216.57,217.02,213.92,220.99,217.9,214.81,219.67,218.34,215.47,222.1,240.88,246.41,254.14,260.77,254.14,266.3,257.46,255.25,258.56,259.67,259.67,264.09,261.88,256.35,248.62,256.35,260.77,260.77,255.25,256.35,261.88,261.88,278.45,288.4,289.5,297.24,304.97,293.92,285.08,293.92,288.4,281.77,287.29,288.4,288.4,290.61,283.98,298.34,285.08,283.98,271.82,270.72,276.24,287.29,287.29,276.24,281.77,276.24,277.35,278.45,278.45,278.45,291.71,292.82,287.29,278.45,293.92,301.66,306.08,300.55,328.18,312.71,312.71,319.34,324.86,313.81,309.39,299.45,301.66,293.92,302.76,309.39,301.66,310.5,309.39,313.81,304.97,304.97,298.34,295.03,293.92,298.34,291.71,297.24,292.82,310.5,311.6,316.02,316.02,317.13,318.23,309.39,303.87,308.29,302.76,303.87,303.87,304.97,306.08,292.82,293.92,292.82,290.61,298.34,287.29,287.29,282.87,290.61,291.71,291.71,285.08,286.19,287.29,271.82,264.09,259.67,261.88,259.67,267.4,267.4,270.72,270.72,264.09,271.82,271.82,277.35,276.24,280.66,283.98,278.45,285.08,283.98,283.98,281.77,270.72,271.82,282.87,280.66,283.98,286.19,279.56,275.14,269.61,269.61,274.03,278.45,283.98,278.45,276.24,281.77,275.14,270.72,271.82,276.24,272.93,268.51,264.09,265.19,271.82,272.93,272.93,268.51,262.98,261.88,258.56,264.09,261.88,258.56,256.35,251.93,251.93,248.62,256.35,265.19,267.4,265.19,260.77,256.35,248.62,233.15,222.1,224.31,224.31,224.31,229.83,226.52,226.52,227.62,232.04,228.73,229.83,228.73,228.73,235.36,238.67,235.36,236.46,234.25,230.94,234.25,227.62,232.04,235.36,237.57,237.57,229.83,236.46,236.46,236.46,236.46,233.15,229.83,230.94,228.73,220.99,227.62,220.99,220.99,216.35,213.26,211.49,207.73,207.73,202.21,203.31,207.29,217.46,214.59,215.91,216.35,212.82,217.68,220.99,225.41,224.31,235.36,227.62,235.36,237.57,233.15,234.25,236.46,237.57,240.88,239.78,237.57,235.36,245.3,247.51,244.2,243.09,246.41,264.09,262.98,264.09,259.67,255.25,256.35,251.93,257.46,265.19,260.77,261.88,268.51,265.19,272.93,266.3,268.51,267.4,272.93,274.03,269.61,266.3,275.14,280.66,281.77,282.87,278.45,281.77,280.66,289.5,289.5,289.5,283.98,277.35,276.24,280.66,275.14,282.87,283.98,286.19,283.98,280.66,279.56,280.66,276.24,262.98,262.98,260.77,260.77,250.83,266.3,266.3,266.3,266.3,274.03,275.14,271.82,271.82,271.82,286.19,291.71,292.82,280.66,288.4,293.92,290.61,290.61,290.61,290.61,270.72,271.82,271.82,271.82,276.24,285.08,285.08,264.09,260.77,260.77,260.77,260.77,256.35,256.35,256.35,256.35,274.03,274.03,272.93,272.93,266.3,260.77,260.77,265.19,267.4,260.77,256.35,258.56,257.46,249.72,250.83,247.51,246.41,245.3,249.72,243.09,238.67,240.88,248.62,248.62,249.72,244.2,238.67,245.3,239.78,241.99,248.62,244.2,243.09,241.99,241.99,237.57,237.57,243.09,244.2,240.88,248.62,244.2,248.62,250.83,245.3,248.62,249.72,239.78,238.67,227.62,234.25,236.46,238.67,238.67,236.46,236.46,236.46,229.83,234.25,233.15,228.73,218.78,219.01,216.35,215.25,213.04,208.84,210.39,203.76,199.34,202.43,209.94,210.61,207.73,201.1,193.37,196.91,204.42,203.54,207.51,209.5,207.07,206.19,207.73,207.73,218.12,223.2,220.99,225.41,226.52,220.99,220.99,222.1,220.99,219.67,216.35,214.59,213.26,215.47,215.47,217.68,212.82,210.17,202.87,206.19,206.19,206.19,213.7,214.59,211.49,213.04,210.39,206.85,205.97,207.96,210.17,204.42,205.97,210.39,204.2,202.65,201.33,202.87,199.78,199.78,199.78,199.78,209.5,205.52,203.31,201.55,198.9,194.48,194.48,190.06,184.53,182.32,181.22,179.45,178.56,183.65,183.65,190.5,198.45,198.67,201.55,201.55,199.34,207.73,209.72,211.05,210.39,211.71,205.3,199.34,200,202.87,206.63,207.51,198.9,184.31,182.76,185.41,186.74,182.76,186.74,191.16,193.81,197.13,196.91,206.63,200.88,202.43,202.21,193.81,195.36,190.72,188.29,188.29,192.04,188.07,183.65,184.97,187.85,187.18,180.99,179.01,179.01,174.36,174.14,180.11,179.23,181.88,180.77,177.24,173.26,174.59,173.04,172.38,175.03,171.93,170.17,170.17,167.96,165.75,165.75,167.29,167.07,179.01,179.89,183.65,190.06,191.16,192.93,191.82,189.39,189.61,190.06,188.07,188.95,193.59,193.59,193.59,201.99,201.99,202.21,200.44,195.58,201.99,201.99,203.76,196.91,200.66,209.72,209.72,206.63,200.22,206.41,202.65,205.3,203.31,204.42,201.55,196.91,204.86,201.1,198.9,197.57,197.57,194.7,192.93,198.23,196.46,191.82,189.17,184.09,186.3,179.23,174.81,174.59,185.64,184.97,184.75,192.04,195.58,192.93,188.95,195.36,192.04,196.24,195.8,192.71,186.74,186.96,185.19,196.91,200.44,202.87,199.56,196.02,197.35,195.58,193.59,194.92,193.81,196.91,192.71,188.95,193.15,196.24,197.79,197.79,199.34,198.45,196.02,196.02,196.02,192.93,192.04,190.72,192.71,190.94,199.78,203.09,206.85,215.03,217.02,216.35,215.91,228.73,241.33,241.33,243.76,240,243.76,243.76,240.22,240.22,238.67,242.43,255.03,253.7,264.09,262.54,262.98,262.76,253.7,256.57,254.36,251.93,251.05,250.83,249.72,252.6,256.8,254.59,259.89,260.55,257.9,251.49,247.07,243.76,250.61,255.03,252.15,260.77,259.01,260.33,259.67,258.34,254.36,251.93,250.61,249.72,274.03,282.87,272.71,276.46,264.09,265.19,265.41,269.39,262.1,261.88,261.88,254.81,253.92,253.92,255.91,253.7,259.01,257.24,257.46,256.35,267.18,257.46,256.13,262.1,263.87,269.17,265.19,263.43,263.87,261.22,261.88,251.27,256.13,257.9,261.88,270.06,270.5,262.98,263.43,260.77,257.46,259.23,258.56,254.14,253.48,253.48,253.48,253.48,253.48,255.03,265.64,266.08,266.08,264.09,263.43,274.48,275.58,274.25,287.29,287.29,277.79,278.9,274.03,280.22,281.77,265.19,263.2,263.2,257.02,265.86,276.91,278.01,293.92,288.18,281.99,282.87,288.4,291.27,287.29,296.35,292.38,287.07,290.39,291.71,290.17,287.51,282.87,288.84,290.39,288.18,295.91,293.04,289.72,278.23,277.57,277.57,281.77,284.86,289.5,289.94,302.1,309.39,309.39,305.41,310.5,310.5,310.72,310.72,311.38,310.28,312.71,312.71,314.7,302.32,301.44,303.87,300.55,303.65,295.03,300.55,296.35,296.35,291.93,289.5,300.99,312.27,315.14,311.16,312.71,303.65,300.55,298.34,302.54,297.68,293.26,298.12,292.38,304.97,304.97,315.58,315.58,315.58,331.49,328.62,329.06,324.42,334.36,330.61,329.28,345.86,356.69,357.57,339.89,349.17,345.19,345.19,367.96,366.41,360,364.42,379.89,368.18,366.19,361.55,357.79,356.24,363.09,354.03,345.86,375.69,375.25,374.36,390.28,400.44,393.81,404.42,409.94,411.71,396.02,415.47,403.98,400.44,404.2,404.2,416.35,414.14,415.91,395.8,394.92,402.87,382.98,379.23,377.9,397.35,377.02,392.93,388.73,384.97,384.97,383.65,382.76,382.76,396.91,393.37,387.62,397.57,406.19,409.5,409.5,426.52,419.67,420.11,424.31,436.91,441.99,438.9,445.3,447.51,447.51,432.49,418.12,429.17,427.18,428.07,428.07,458.56,459.67,469.61,475.14,490.61,488.4,492.82,518.23,516.02,524.86,517.13,492.82,497.24,523.76,522.65,522.65,520.44,512.71,521.55,508.29,521.55,516.02,527.07,528.18,532.6,514.92,508.29,514.92,487.29,469.61,462.98,453.04,453.04,460.77,419.89,423.87,432.27,417.46,430.06,427.18,382.76,344.97,361.77,374.14,361.1,379.01,391.16,401.99,412.6,412.6,441.33,428.51,441.33,425.64,422.32,409.94,396.91,386.74,396.24,375.03,383.87,384.53,371.93,342.1,352.27,345.64,346.96,343.65,347.4,373.04,359.78,359.78,359.78,359.78,337.68,347.18,358.01,361.33,365.3,399.78,406.19,385.86,385.86,373.7,373.7,384.75,408.62,393.37,393.37,412.6,411.05,411.05,426.3,417.02,433.15,413.92,421.88,415.03,433.15,438.01,444.2,433.15,420.55,430.94,411.71,402.65,428.73,426.96,432.71,432.71,443.09,425.64,410.61,404.2,382.32,393.81,379.45,377.02,377.02,373.04,390.5,391.16,391.38,371.93,356.02,353.37,350.94,364.42,371.27,382.32,369.28,373.26,376.57,379.67,389.17,387.85,396.24,406.63,405.52,386.74,372.38,374.81,372.38,372.38,375.91,385.64,384.31,384.31,378.34,401.99,441.55,430.94,430.28,453.04,449.72,429.39,430.94,438.01,464.09,474.03,468.51,481.77,498.34,485.08,488.4,488.4,488.4,488.4,488.4,440.22,421.88,422.32,439.34,449.72,448.62,437.79,441.33,439.56,460.77,464.09,468.51,464.09,482.87,468.51,462.98,453.04,443.09,448.62,440.22,420.33,420.33,411.27,426.74,425.19,425.19,415.25,415.03,439.56,441.33,451.93,455.25,448.62,454.14,464.09,476.24,467.4,459.67,472.93,457.46,440.44,421.44,435.36,437.35,430.06,402.65,364.2,374.59,364.64,404.86,399.56,398.23,399.12,384.53,386.74,386.74,390.28,384.09,400,394.03,407.51,402.21,399.56,392.27,392.27,411.05,411.05,411.05,421.66,420.55,420.11,430.94,438.67,455.25,443.09,451.93,440.66,446.41,443.09,435.14,441.99,448.62,447.51,459.67,468.51,451.93,458.56,458.56,480.66,496.13,496.13,506.08,509.39,530.39,520.44,520.44,548.07,550.28,544.75,543.65,567.96,573.48,615.47,632.04,647.51,627.62,645.3,630.94,616.57,615.47,597.79,598.9,623.2,620.99,656.35,650.83,662.98,659.67,654.14,595.58,594.48,602.21,593.37,594.48,595.58,587.85,579.01,580.11,582.32,604.42,570.17,570.17,582.32,571.27,579.01,566.85,590.06,594.48,614.36,611.05,611.05,591.16,581.22,564.64,541.44,554.7,573.48,577.9,574.59,593.37,594.48,565.75,575.69,580.11,586.74,604.42,612.15,636.46,671.82,678.45,725.97,731.49,769.06,737.02,785.64,785.64,775.69,797.79,790.06,787.85,743.65,771.27,767.96,795.58,874.03,874.03,874.03,874.03,874.03,874.03,945.86,917.13,909.39,933.7,1000,1028.73,1072.93,1058.56,1064.09,1057.46,1127.07,1182.32,1151.38,1233.15,1255.25,1235.36,1370.17,1295.03,1279.56,1310.5,1281.77,1339.23,1367.96,1363.54,1352.49,1237.57,1339.23,1259.67,1241.99,1261.88,1151.38,1149.17,1146.96,1158.01,1202.21,1171.27,1188.95,1233.15,1219.89,1197.79,1202.21,1275.14,1250.83,1297.24,1248.62,1261.88,1224.31,1171.27,1217.68,1219.89,1208.84,1281.77,1290.61,1299.45,1299.45,1323.76,1414.36,1438.67,1438.67,1496.13,1538.12,1604.42,1639.78,1670.72,1644.2,1655.25,1630.94,1639.78,1655.25,1670.72,1688.4,1641.99,1635.36,1668.51,1695.03,1626.52,1767.96,1858.56,1902.76,2008.84,1834.25,2004.42,1988.95,1860.77,1854.14,1960.22,1935.91,1900.55,1962.43,1944.75,1944.75,1944.75,1944.75,1975.69,2097.24,2101.66,2220.99,2249.72,2428.73,2344.75,2344.75,2075.14,1876.24,2079.56,2041.99,1847.51,2072.93,2110.5,2055.25,2011.05,2152.49,2143.65,2333.7,2238.67,2225.41,2061.88,2179.01,2198.9,2061.88,2061.88,1929.28,1783.43,1982.32,1834.25,1935.91,1958.01,2024.31,2282.87,2205.52,2269.61,2298.34,2437.57,2510.5,2552.49,2492.82,2576.8,2704.97,2702.76,2707.18,2700.55,2855.25,2872.93,2857.46,2841.99,2841.99,3197.79,3197.79,3538.12,3655.25,3725.97,4154.7,4055.25,4366.85,4353.59,4019.89,4066.3,3856.35,3856.35,4287.29,4289.5,4289.5,4534.81,4956.91,5058.56,5155.8,5222.1,5215.47,5215.47,5078.45,4574.59,4223.2,4895.03,4525.97,4643.09,4751.38,5056.35,5264.09,5571.27,5933.7,6108.29,6450.83,5646.41,5792.27,6446.41,5907.18,5807.73,5856.35,5657.46,4833.15,5359.12,5177.9,4864.09,4587.85,4830.94,4817.68,4077.35,4227.62,4601.1,4070.72,4070.72,3898.34,4057.46,4044.2,4240.88,3887.29,4013.26,3425.41,3096.13,2921.55,3796.69,3462.98,3485.08,3686.19,3303.87,3142.54,3138.12,3149.17,3323.76,3520.44,3635.36,3635.36,3672.93,3314.92,3737.02,3823.2,3692.82,3708.29,3730.39,3823.2,3653.04,3699.45,3741.44,3564.64,3527.07,3639.78,3940.33,3962.43,4101.66,4095.03,4004.42,3750.28,3734.81,3887.29,3856.35,4103.87,4128.18,4066.3,4114.92,4114.92,4114.92,3907.18,3900.55,3924.86,4050.83,4068.51,4068.51,3918.23,3807.73,3714.92,3714.92,3546.96,3188.95,3135.91,2788.95,2811.05,2822.1,2702.76,2859.67,2702.76,2822.1,2817.68,2963.54,3286.19,3372.38,3133.7,3253.04,3089.5,3085.08,2793.37,2501.66,2510.5,2678.45,2822.1,2771.27,2687.29,2475.14,2426.52,2528.18,2614.36,2459.67,2397.79,2559.12,2276.24,2327.07,2453.04,2733.7,2784.53,2853.04,2954.7,2769.06,2727.07],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,102.42,109.83,111.02,110.16,107.58,108.17,107.58,109.03,108.92,109.35,110.96,110.59,124.61,124.99,124.99,125.2,122.41,119.67,117.79,117.79,121.17,120.15,118.81,118.43,120.04,120.8,122.46,119.88,119.18,119.18,116.82,119.94,116.66,118,117.62,122.78,126.6,126.38,128.8,129.93,129.55,132.99,133.21,132.19,130.79,132.19,130.09,131.38,129.23,128.43,124.23,123.7,123.48,125.47,125.47,127.73,127.62,126.17,124.88,127.67,125.95,131.92,132.72,137.4,138.15,137.78,136.38,135.14,135.3,138.1,137.45,140.35,139.92,138.64,140.84,137.13,140.03,142.24,152.77,154.54,154.16,153.14,155.67,155.29,153.9,153.63,151.85,153.79,153.25,148.52,146.05,143.42,143.69,143.69,145.78,145.84,146.48,150.24,146.8,142.77,145.03,143.95,148.47,148.68,152.02,149.22,150.46,149.33,151.53,150.78,154.81,157.55,155.99,155.45,154.92,155.94,145.08,147.66,149.49,150.78,152.02,155.78,158.14,159.91,159.91,164.97,165.34,165.29,167.71,167.71,169.64,174.64,174.37,164.43,167.65,169.48,166.9,164.21,160.45,167.65,165.66,172,171.36,170.5,174.64,170.12,173.24,169.1,160.45,156.58,156.58,163.94,161.74,162.28,163.89,168.57,169,167.28,170.82,170.45,171.41,170.98,171.95,172,170.18,160.67,160.18,162.49,157.33,151.1,152.28,153.84,149.54,150.03,153.63,154.97,153.57,147.72,150.51,157.12,159.48,164.91,159.16,163.25,158.84,163.62,163.62,162.39,162.76,167.01,169.16,169.85,171.79,175.17,175.17,172.33,173.29,176.2,174.37,179.69,184.26,185.87,185.81,186.19,190.38,193.18,193.28,192.96,193.82,187.37,183.66,199.3,203.98,211.34,214.99,216.93,212.57,211.55,213.16,220.1,225.58,223.59,218.05,217.09,222.94,217.03,223.8,221.98,223,223.32,223.54,220.63,218.16,219.51,223.8,238.1,238.47,238.26,234.87,232.4,236.16,236.92,233.75,240.62,245.03,246.1,243.74,248.15,248.04,255.99,265.45,264.05,264.05,266.95,258.19,257.55,235.03,227.78,225.63,214.4,221.44,223.43,232.13,232.19,231.11,224.93,225.95,226.97,227.83,234.87,236.32,245.84,238.69,237.08,237.08,227.03,228.26,224.66,220.96,234.66,241.7,251.91,246.1,244.76,230.9,232.72,230.09,230.04,230.04,230.63,237.83,236.38,229.72,230.41,236.16,231.49,231.11,234.66,232.62,223.91,234.93,228.32,219.34,211.71,235.79,225.74,214.94,217.14,226.71,229.07,233.48,233.75,237.56,237.56,241.27,239.33,237.78,250.03,257.82,261.04,262.28,255.88,263.89,279.58,288.77,290.01,296.72,293.34,319.02,319.34,321.23,316.17,325.52,323.16,328.59,328.16,316.6,291.29,298.55,281.57,276.68,280.17,280.17,269,277,286.89,267.81,260.4,257.71,271.25,271.25,282.59,280.66,277.54,280.82,290.22,276.3,272,263.41,253.14,255.78,269.43,255.35,247.07,251.42,246.59,250.51,255.67,260.51,260.99,274.1,282.97,278.45,284.79,290.22,303.6,293.93,286.89,298.12,317.2,322.25,330.41,329.66,329.66,336.49,336.22,309.46,315.64,317.57,319.24,319.29,320.42,329.88,329.88,325.36,322.68,318,312.9,314.08,318.38,316.77,319.4,306.82,285.65,293.34,280.82,285.55,281.78,292.75,276.63,276.63,283.93,286.03,291.83,299.52,291.13,297.96,302.79,301.72,306.07,308.7,302.1,295.65,291.72,285.71,286.89,288.88,289.95,284.85,283.66,280.98,286.94,283.77,283.02,285.01,286.89,280.82,276.03,275.87,272,255.19,253.09,253.14,258.3,268.35,269.96,267.06,272.43,279.8,281.25,278.51,283.5,282.21,282.21,279.04,266.2,239.92,241.05,241.27,234.28,224.29,234.39,238.04,234.18,243.58,242.13,247.5,240.41,242.67,239.87,238.31,241.75,243.04,242.61,245.89,242.61,237.29,234.18,231.43,227.14,223.59,225.52,228.21,227.51,232.19,227.57,221.92,217.36,213.65,207.85,190.38,197.64,190.22,186.24,193.5,202.69,215.58,216.66,214.51,213.86,219.94,217.3,210.16,201.18,203.39,204.35,214.45,211.93,197.9,194.09,195.49,195.49,195.59,196.51,198.82,208.01,203.71,207.2,215.1,198.17,198.17,202.42,189.74,187,189.2,193.61,188.18,183.77,182.05,183.29,168.78,168.08,162.92,155.94,155.94,165.99,171.57,169.64,170.5,175.98,166.58,175.71,182.7,181.3,190.44,192.96,193.5,186.3,182.64,180.44,182.05,192.15,192.15,182,183.99,196.61,209.35,204.62,200.91,205.48,205.37,212.79,212.09,211.55,223.11,211.61,207.31,207.31,217.09,223.97,226.92,225.63,225.63,225.47,226.81,223.16,228.75,229.72,230.84,222.03,219.67,223.43,220.63,214.88,203.82,203.28,207.68,209.73,210.91,208.65,206.39,212.47,212.84,216.93,215.64,236.38,223.64,217.89,216.66,210.8,211.39,222.08,227.03,228.05,235.89,230.47,232.78,230.52,224.18,226.6,227.19,225.74,224.72,229.77,231.86,233.21,233.21,233.21,229.82,231.22,229.72,226.22,226.28,226.01,225.15,228.69,232.83,226.38,216.34,213.59,211.02,209.24,200.86,206.93,206.39,200.48,193.77,186.03,191.51,186.62,181.73,182.7,182.7,177,178.88,179.04,175.23,175.66,185.33,179.15,179.85,182.64,187.75,187.21,177.11,179.37,175.5,174.26,184.26,182.38,183.5,178.67,178.34,175.6,199.03,204.57,207.36,215.53,212.79,212.74,212.74,211.82,217.14,222.19,230.52,233.64,239.17,238.58,231.38,233.05,240.03,244.6,253.57,252.28,257.87,256.69,255.19,251.59,255.02,241.21,234.28,236.86,225.36,229.02,224.34,229.07,223.11,226.38,237.35,225.9,226.97,234.01,241.86,237.67,237.35,240.62,230.84,233.37,228.05,231.86,240.03,243.26,243.26,241.75,251.53,263.46,263.14,264,265.39,271.25,271.04,271.36,269.48,273.19,271.25,267.71,264.16,266.52,260.67,265.82,261.15,232.19,230.25,227.3,225.58,233.53,239.39,237.29,229.12,230.41,232.56,242.34,241.05,249.65,242.67,244.49,233.58,242.99,239.98,239.98,253.09,258.09,261.63,258.52,257.28,255.51,259.97,266.47,261.58,256.21,260.08,253.57,248.58,252.02,248.79,251.48,256.37,256.96,250.3,244.87,244.76,246.48,255.35,251.05,258.79,258.79,255.29,249.27,243.04,248.79,250.51,257.55,249.6,255.02,264.7,273.89,275.12,284.47,284.79,285.01,293.01,295.86,297.69,297.8,297.8,296.13,290.33,285.92,288.98,297.64,293.01,287.86,313.11,309.08,307.95,304.51,308.7,309.08,301.83,309.94,309.83,309.83,316.87,317.95,318.11,310.37,297.74,303.44,297.15,295.7,285.28,288.98,298.23,305.05,315.31,305.64,308.06,307.63,318.48,318.81,314.35,314.35,310.32,322.35,317.03,306.23,295.59,279.96,281.41,271.79,282.43,293.34,278.34,297.1,288.66,276.57,247.02,257.17,234.93,208.54,231,185.22,200.86,186.41,195,194.04,205.53,232.51,228.37,240.68,233.64,239.23,226.01,214.35,220.8,221.49,249.17,250.08,259.48,247.88,247.88,248.09,255.88,249.49,244.65,245.57,233.21,222.51,235.95,235.2,237.29,243.31,243.47,267.76,257.33,242.13,238.9,244.01,247.61,250.35,259.27,259,245.51,233.91,245.73,238.64,246.75,242.45,250.62,242.99,241.48,241.48,246.1,265.72,249.7,257.44,249.01,251.59,262.87,275.23,288.66,288.55,285.6,281.95,260.72,261.63,264.59,274.15,273.83,271.25,273.13,274.85,267.81,259.48,264.32,260.56,264.11,276.84,267.06,267.76,267.76,273.62,263.78,267.11,268.57,272.43,265.77,267.11,271.41,269.21,265.82,275.17,276.84,277.54,282.86,268.78,277.22,269.16,270.77,272.65,269,270.77,275.66,274.31,261.69,261.96,264.11,256.64,260.51,247.93,245.03,242.99,238.58,236.7,231,229.23,235.14,242.34,241.59,239.76,245.51,244.55,245.89,257.01,248.95,249.76,249.76,241.97,242.61,241.11,247.66,263.46,263.57,269.8,273.94,272.65,264.11,267.06,267.87,265.82,264.05,267.17,272.49,252.34,257.5,250.13,255.78,254.27,260.13,268.14,268.08,272.33,278.61,277.43,279.1,277.32,282.8,287.64,286.46,292.21,283.99,280.17,279.2,268.67,271.25,270.5,267.11,274.48,279.2,293.28,296.4,300.7,297.74,302.85,302.26,311.28,332.4,333.1,326.38,332.24,329.93,344.87,343.63,340.84,340.84,345.14,344.38,360.45,371.36,375.6,394.09,390.17,393.28,383.72,383.02,378.99,384.42,393.07,392.21,388.29,383.99,384.04,378.51,375.87,379.26,379.26,379.69,377.27,386.46,403.98,397.9,415.15,414.35,425.09,416.01,422.73,426.97,429.39,436.86,433.75,433.75,459.43,448.68,456.8,442.13,436.75,427.24,403.49,421.23,420.58,432.19,438.58,425.09,436.59,435.79,451.42,447.72,442.5,464.7,472.92,472.92,471.47,462.39,475.77,488.77,463.62,474.1,497.15,473.51,491.83,509.19,489.47,478.83,453.14,477.86,457.01,479.85,458.95,479.9,471.63,477.43,491.29,509.19,482.64,486.35,490.49,458.89,446,451.85,472.81,465.29,465.02,473.99,496.56,496.56,503.76,502.36,504.89,512.04,512.09,513.65,495.16,487.21,485.06,487.16,475.07,470.07,480.87,455.19,462.28,472,480.71,462.28,473.19,462.49,456.85,453.57,457.55,455.67,462.01,434.44,433.53,412.68,414.78,428.26,431.97,423.86,429.5,435.95,433.75,445.46,436.49,441.91,450.99,452.12,452.12,452.18,453.2,440.78,450.08,451.59,432.72,422.68,426.01,426.33,432.51,441.59,432.51,433.32,413.49,414.13,417.3,424.61,432.99,440.78,448.04,445.62,456.64,430.47,431.65,431.65,435.68,420.31,414.35,423.11,427.51,421.55,421.76,413.33,403.06,400.75,405.1,414.78,405.86,408.06,409.99,398.82,405.96,414.19,416.87,417.2,434.5,440.52,437.88,440.62,431,407.9,403.17,377.49,381.09,381.14,380.33,379.47,377.65,377.38,385.49,386.78,397.85,391.03,397.64,393.12,396.02,396.13,397.58,396.61,396.61,395.7,388.34,391.56,394.95,399.52,394.9,396.67,401.02,399.25,388.88,387.64,397.47,397.85,397.9,403.98,392.8,384.95,381.41,381.46,379.47,378.83,375.82,379.04,376.79,371.95,358.52,356.69,364.32,363.68,361.42,363.08,366.85,368.83,362.76,369.48,370.45,366.68,373.89,371.31,379.9,380.23,382.86,388.18,391.83,400.64,406.18,394.47,400.59,415.37,412.57,412.74,405.48,413.86,446.16,450.62,458.95,463.25,463.25,448.25,462.87,451.37,457.55,445.35,438.58,443.04,461.2,462.22,456.37,459.65,453.25,447.56,460.29,444.33,446,440.78,487.26,485.44,507.36,507.36,507.42,499.41,516.77,504.51,500.54,514.51,517.68,507.25,513.97,507.52,504.51,506.18,511.07,513.81,523.16,523.16,499.03,483.61,457.12,440.25,445.73,433.75,440.46,423,425.95,442.07,437.67,454.11,440.46,436.16,434.55,452.02,473.51,489.09,482.32,482.86,515.85,516.17,503.65,487.91,487.91,486.67,469.16,477.32,484.15,477.49,463.51,501.34,479.2,440.14,406.77,414.62,426.87,406.88,391.29,372.92,392.85,428.1,432.67,426.71,421.01,425.15,406.5,420.26,419.67,429.12,440.89,425.36,418.54,409.35,417.36,400.91,396.45,393.77,387.64,387.05,386.67,388.93,376.84,376.84,382.32,390.81,393.34,381.09,372.97,376.79,360.45,357.17,377.11,366.42,379.37,382.91,395.59,383.07,378.02,365.02,370.28,359.81,363.84,386.46,378.67,400.21,381.78,372.92,370.23,373.94,357.98,364.7,379.37,393.98,393.98,396.78,395.22,405,375.82,378.56,380.23,368.62,354.76,336.49,316.17,315.42,317.68,295.59,299.57,299.57,305.21,302.74,302.1,314.02,315.85,310.91,301.02,297.04,288.29,288.29,304.84,308.28,316.23,317.79,310.64,318,316.28,318.91,330.63,324.83,335.3,340.14,341.97,329.34,323.21,320.58,332.56,333.53,332.4,336.06,335.68,345.24,348.47,335.63,330.2,317.84,329.93,334.87,349.49,347.66,343.15,331.11,338.42,325.15,313.33,310.91,313.33,328.86,309.67,306.34,302.53,303.76,307.95,302.69,302.69,296.78,295.54,297.64,308.65,311.34,288.12,285.38,283.13,283.99,279.96,272.97,269.21,266.85,269.21,262.65,271.79,274.05,268.73,269.21,277.92,289.95,294.09,293.5,284.31,276.09,288.61,283.45,294.79,283.29,287.48,282.38,284.95,288.55,301.18,302.2,300.21,297.96,280.55,290.38,290.7,294.79,287.21,287.37,301.77,303.92,308.92,300.75,323.86,335.95,331.97,339.06,316.34,315.64,314.78,307.15,314.99,316.66,316.66,313.86,299.57,296.18,309.78,298.17,293.82,290.38,288.45,289.2,296.61,294.84,297.42,296.83,293.34,279.63,279.8,277.92,272.33,275.07,265.61,269.75,269.75,268.78,263.94,272.17,268.57,268.57,270.66,291.24,293.98,305.05,302.85,307.42,311.98,307.74,305.91,305.91,305.48,303.65,302.85,314.13,332.19,329.18,330.68,337.45,343.2,331.6,324.02,336.38,339.44,335.36,322.3,333.85,323.75,323.37,321.44,323.05,333.53,332.29,322.68,317.09,317.09,309.51,306.18,315.69,312.63,311.12,310.69,308.11,303.22,305.1,305.37,298.55,305.7,298.76,295.16,289.63,291.62,290.87,303.98,304.46,309.73,315.05,312.57,329.61,328.64,321.28,318.54,341.43,339.01,324.23,320.31,307.74,306.39,314.67,314.67,339.98,341.59,332.94,338.53,336.54,336.06,332.78,325.9,330.25,328.48,319.77,312.41,327.89,332.62,345.84,335.03,332.62,327.3,325.15,329.02,327.08,327.4,322.35,331.06,327.35,347.34,342.45,348.84,363.08,366.31,355.88,354.7,357.5,374.05,397.26,397.26,385.22,366.47,371.25,371.68,364.16,362.92,360.34,350.99,351.59,362.44,364.7,371.41,369.8,363.57,363.57,359.48,353.57,355.99,350.78,351.69,358.89,360.4,345.67,339.12,343.36,343.36,333.48,329.02,325.9,335.73,341.75,342.77,346.75,344.33,350.13,348.95,349.06,347.61,352.77,351.85,352.93,362.06,381.89,382.59,383.61,380.23,366.31,371.74,375.66,372.81,363.51,358.41,351.64,345.89,366.9,351.05,345.08,341.54,341.7,343.69,340.73,350.3,342.24,342.4,350.94,358.3,365.88,375.82,378.24,378.24,377.7,378.34,375.44,377.11,376.3,377.81,380.71,385.76,375.5,378.83,379.96,374.42,364.86,370.12,368.51,365.07,366.52,350.35,365.56,365.18,364.48,365.99,371.04,375.93,373.35,371.14,377.27,374.8,371.9,371.2,370.77,371.52,362.87,361.2,359.38,365.77,357.33,346.75,352.77,355.02,359.32,372.92,378.51,390.01,391.83,391.19,388.39,395.33,404.94,401.83,414.67,414.51,411.98,416.77,422.46,412.2,414.29,414.29,413.06,416.5,409.03,412.09,409.03,408.01,399.19,395.97,392.96,395.75,402.79,418,419.99,428.75,441.64,437.45,438.26,441.54,422.84,459.32,464.75,464.75,467.81,465.66,462.12,458.57,442.45,442.02,444.44,448.41,456.47,447.77,442.67,448.09,442.72,442.72,454.65,447.5,455.78,470.23,479.53,470.34,473.29,479.31,473.13,478.61,462.98,460.77,460.02,464.7,467.38,454.59,457.66,456.1,459.75,460.51,438.1,439.71,438.64,427.19,427.19,433.69,437.88,461.63,462.12,480.71,493.55,482.05,486.89,511.28,514.62,507.63,513.49,531.86,524.56,507.85,523.48,505.96,491.29,501.07,503.92,505.1,517.2,590.27,592.21,629.39,638.37,640.78,633.48,633.48,667.92,659.59,687.86,666.79,664.05,660.67,658.95,656.64,685.17,658.36,652.18,654.33,625.09,601.45,573.72,586.35,604.3,600.64,599.57,617.09,614.51,606.99,589.47,603.6,616.34,645.51,640.57,641.16,633.05,651.48,660.93,670.66,686.78,687.21,673.24,693.18,685.12,678.56,678.51,695.81,695.81,712.9,707.04,678.61,671.68,688.72,680.49,718.48,698.93,703.6,724.45,725.79,756.31,769.16,759.59,794.36,824.56,824.56,774.8,749.81,746.96,758.3,764.97,710.53,706.77,706.72,712.47,735.2,735.2,707.15,702.26,704.67,732.89,699.79,717.62,703.22,685.06,642.13,631.11,613.97,619.45,613.92,592.58,577.38,587.91,579.53,551.1,590.11,545.46,498.12,485.87,478.24,466.42,494.73,500.16,508.54,523.59,539.55,574.69,580.28,583.72,580.28,582.11,560.24,552.66,531.49,525.85,509.73,513.54,517.14,517.14,475.98,479.8,480.33,464.16,463.57,466.68,487.1,468.62,490.17,468.46,476.79,469.37,479.58,488.45,502.79,505.1,514.62,590.44,577.65,557.28,539.01,536.54,547.13,549.44,552.98,550.99,546.48,567.92,574.53,582.16,560.56,587,602.1,597.26,586.14,579.37,564.48,574.15,579.85,571.68,581.3,559.27,535.46,535.89,546.64,566.85,600.91,609.4,601.29,583.83,559.38,536.92,532.94,517.68,523.97,525.15,528.59,552.18,551.53,561.42,547.02,527.67,527.67,526.33,529.55,536.49,554.54,542.02,543.63,552.5,527.14,548.41,527.89,550.78,581.73,583.56,558.3,467.97,484.26,482.11,479.74,479.74,482.64,476.25,458.41,452.23,469.26,482.91,533.37,547.61,534.18,534.18,533.8,510.8,523.16,554.49,551.32,568.24,568.24,587.75,586.94,563.35,554.49,489.58,474.21,478.29,497.04,490.27,483.18,487.16,502.96,508.01,495.97,515.48,505.53,492.64,514.02,534.77,534.77,573.83,560.77,554.43,531.11,512.68,500.91,525.04,493.39,503.12,486.51,490.06,506.93,479.69,499.52,467.92,478.51,513.92,509.83,541.59,554.06,546.59,548.41,553.47,508.97,520.9,506.07,495.06,489.84,475.23,466.9,476.68,476.09,399.46,347.77,367.38,352.18,418.43,376.41,373.72,381.62,381.73,372.54,369.69,369.69,358.62,377.27,391.89,416.01,428.69,422.14,413.11,413.49,417.89,433.75,432.13,432.62,443.95,457.55,461.36,495.92,520.85,512.2,512.9,526.6,530.09,527.14,514.99,509.56,501.72,501.72,517.89,516.82,520.15,507.58,527.57,549.44,554.81,571.14,583.34,596.18,613.33,623.48,624.29,621.17,643.95,646.64,654.59,654.59,664.16,655.99,687.32,683.77,677.06,670.39,662.28,649.6,654.16,657.12,657.12,644.38,668.57,656.85,661.53,669.16,637.35,645.41,625.63,608.6,614.67,608.44,586.89,590.17,600.38,597.85,597.8,601.61,616.55,586.46,563.57,579.1,586.03,584.52,601.13,638.85,664.8,686.46,667.76,673.24,649.49,663.89,655.83,629.82,622.19,632.35,625.58,626.01,632.72,655.56,639.49,639.49,636.65,637.94,667.44,705.91,706.39,726.71,752.28,809.08,844.87,847.77,853.41,859.7,907.52,874.42,884.58,894.2,868.94,842.72,845.08,880.71,899.09,978.77,987.37,1009.3,1026.11,997.8,1056.1,1033.48,975.82,1035.84,1005.16,1031.38,1088.29,1087.48,1111.07,1087,1066.47,1110.75,1176.89,1182.7,1192.42,1217.79,1203.71,1202.42,1261.15,1171.57,1276.2,1280.66,1278.45,1361.1,1295.59,1315.96,1273.24,1326.33,1300.11,1227.83,1213.97,1082.05,1114.29,1203.28,1206.5,1237.29,1237.29,1270.71,1292.1,1286.89,1258.25,1217.89,1274.69,1326.81,1356.37,1417.03,1388.82,1295.75,1276.2,1249.38,1211.82,1335.57,1428.91,1486.24,1484.52,1540.46,1540.46,1530.31,1581.78,1572.43,1533.64,1694.9,1677.32,1845.41,1824.56,1757.23,1854.33,1858.52,1816.93,1791.24,1808.87,1949.22,1949.22,1961.31,2090.86,2136.38,2147.5,2090.76,2204.41,2338.96,2341.7,2229.34,2352.5,2253.84,2038.69,2057.44,2120.85,2060.72,2005.64,2204.94,2224.45,2212.04,2212.04,2148.2,2261.96,2242.61,2300.75,2262.06,2246.16,2305.21,2232.99,2215.85,2217.46,2040.19,2153.52,2133.53,1989.79,2091.99,2166.09,2249.81,2178.13,2289.79,2373.99,2480.87,2481.09,2387.26,2272.43,2172.76,2125.36,2053.14,1910.05,1919.51,1729.18,1815.37,1976.63,1967.97,1967.97,2029.88,2028.91,2185.55,2264.97,2260.02,2292.1,2502.2,2451.53,2456.9,2445.3,2409.56,2414.72,2619.45,2588.5,2669.1,2818.7,2709.78,2785.92,2778.94,2913.54,3097.53,3440.09,3581.89,3474.64,4012.95,4273.67,4119.18,4318.27,4169.85,3893.93,3662.22,3754.65,3933.32,4095.11,4035.46,4035.46,4813.97,4988.77,4962.49,5217.62,5564.21,5717.89,5801.02,5351.96,4642.72,5100.91,5028.96,4792.48,5351.26,5274.64,5846.27,5485.01,5605.53,6093.44,6093.44,6509.3,5651.64,5634.12,6521.01,6084.52,6154.11,6202.53,5546.91,5242.13,5242.13,5291.51,5042.34,5098.33,5328.53,5262.22,5034.93,5282.75,4859.11,4584.63,4561.79,4650.51,5216.66,5155.72,5320.85,4948.68,4837.18,4409.08,3970.98,4699.95,4422.51,4457.28,4796.72,4799.52,4736.54,4715.58,4626.54,4666.95,4896.78,5103.87,5221.17,5436.59,5055.13,5035.52,5235.52,5194.95,4892.15,5013.27,5042.45,5026.28,5012.68,5151.69,5015.8,5137.45,5148.63,5462.6,5462.6,5374.85,5522.68,5252.07,5240.52,4965.23,4984.42,4978.77,5252.55,5458.36,5609.67,5890.17,5759.7,5806.18,5815.58,5663.51,5723.16,5723.32,5896.78,5775.87,5717.14,5618.27,5846.32,5566.04,5529.29,5314.56,5121.92,4912.04,5003.98,4722.41,4862.44,4814.99,4909.56,4602.31,4715.48,4855.99,4990.65,5283.34,5020.26,4754.11,4479.26,4594.84,4273.13,3527.08,3707.68,3939.55,3896.35,4359.48,4290.38,4182.21,3863.62,3828.16,3789.74,3710.05,3194.57,3802.79,3384.15,3230.79,3230.79,3476.36,3710.16,3931.11,3866.25,4089.74,3906.93,3906.93],"브로드컴":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.18,101.46,102.76,107.8,107.24,108.01,106.92,108.35,107.4,108.63,109.59,109.73,108.71,109.52,109.52,109.74,108.46,108.27,106.4,106.4,107.35,106.59,104.91,106.3,106.53,108.69,108,107.66,108.62,108.62,107.81,111.37,111.7,115.02,114.97,119.03,121.88,122.9,123.82,122.33,120.09,122.61,122.83,124.1,124.34,123.95,124.53,123.6,123.71,124.43,123.6,123.99,125.31,126.65,126.65,128.06,128.91,126.76,126.63,128.38,126.97,129.5,130.8,131.42,131.19,131.97,132.2,133.64,136.25,136.31,135.04,136,133.85,133.14,133.17,130.03,130.87,130.54,131.81,131.85,133,133.21,132.45,131.8,131.7,131.8,130.7,130.92,131.37,131.23,130.95,125.93,127.2,127.2,128.74,128.27,128.59,131.35,131.02,133.17,134.35,133.44,134.29,132.91,133.22,135.71,135.38,134.47,136.31,135.48,137.52,139.25,139.1,142.03,143.88,144.87,139.16,143.06,140.91,143.49,142.38,144.22,144.98,145.19,145.19,144.36,144.15,141.21,153.21,151.81,152.81,153.06,153.46,146.48,146.07,146.23,144.79,143.26,142.21,145.16,144.46,147.55,146.9,147.63,146.12,141.65,145.1,140.88,140.28,138.3,138.3,139.41,141.48,144.24,145.53,145,148.33,148.87,150.66,149.89,151.01,153.13,152.55,152.36,152.31,153.07,154.7,151.06,150.71,148.47,149.52,152.51,150.66,149.98,151.95,151.3,149.98,144.89,146.98,151.03,152.71,152.54,148.65,150.11,150.26,153.61,154.65,153.52,147.83,146.42,145.51,148.09,151.73,152.13,152.13,149.91,150.11,148.41,146.94,149.12,148.76,148.22,148.65,150.82,150.38,150.34,146.22,144.69,144.01,141.76,142.82,144.81,146.23,145.99,144.75,144.16,145.67,146.67,147.92,148.33,148.07,150.73,149.73,149.26,148.48,146.04,146.87,147.05,147.02,147.04,149.09,147.97,146.73,152.23,157.24,158.86,156.08,156.2,164.71,167.05,163.32,163.97,159.9,159.49,159.52,158.47,159.87,163.79,163.64,165.46,166.49,165.76,165.76,169.98,171.32,166.98,163.43,167.3,163.46,158.68,157.5,158.85,158.85,156.45,156.47,155.72,157.73,156.11,159.95,159.15,158.73,159.9,157.42,157.92,157.92,155.36,155.97,156.76,154.64,160.72,162.48,162.54,163.5,163.89,161.62,158.21,158.61,159.09,159.09,158.46,160,162.4,160.35,157.77,158.25,154.61,148.85,150.96,147.76,145.06,149.3,143.74,141.74,137.3,144.69,142.89,138.19,141.76,147.11,147.99,149.08,151.59,149.82,149.82,150.26,149.65,150.09,152.72,152.26,151.57,148.35,146.46,151.01,148.67,151.06,148.71,148.65,152.76,158.21,157.24,156.86,161.17,153.42,147.44,145.89,148.08,146.61,145.96,149.12,147.1,142.47,141.85,141.85,137.05,142.53,142.65,142.24,137.77,141.3,144.31,144.66,144.12,148.64,150.11,151.53,150.24,146.19,142.73,140.52,137.48,137.84,138.7,140.12,138.1,138.67,137.69,135.59,138.76,142.04,143.77,143.29,146.58,146.5,147.33,145.42,144.77,144.13,142.05,143.89,143.56,144.8,146.59,150.5,150.5,150.3,150.12,151.73,154.3,155.52,156.06,158.62,159.32,155.28,157,157.36,158.66,161.6,162.66,159.21,157.08,157.24,156.29,156.33,151.94,151.41,148.74,147.41,146.05,145.7,144.04,144.04,147.72,149.09,148.94,150.82,146.54,126.39,121.87,122.34,125.39,125.67,126.63,126.61,130.45,130.83,136.02,134.34,133.06,135.55,133.49,130.5,130.23,131.11,130.59,132.61,132.1,130.37,127.75,127.06,124.78,124.35,125.62,125.97,124.43,126.71,124.93,123.75,125.81,128.19,129.07,129.41,130.41,131.84,131.84,132.08,133.28,130,140,144.83,139.98,138.38,141.71,142.26,141.35,144.3,145.54,147.43,149.34,150.15,149.07,147.73,148.35,148.52,150.19,149.34,150.14,149.38,147.01,145.29,147.29,139.55,137.78,140.22,139.93,143.45,142.76,137.25,137.41,137.62,137.87,131.65,133.77,128.3,127.31,133.03,134.53,138.37,132.89,132.48,137.39,141.09,144.62,143.86,134.61,135.33,136.16,142.26,143.03,137.92,137.07,138.45,138.45,138.39,141.64,141.96,141.59,141.92,142.91,145.71,139.67,139.67,136.78,137.58,144.01,148.58,153.48,155.48,153.39,152.97,150.29,146.81,145.6,147.42,140.73,140.73,149.36,151,152.65,153.06,152.6,139.02,140.39,143.25,142.1,148.25,150.2,150.83,151.01,154.39,151.51,153.69,157,157,155.47,155.01,158.64,161.28,161.09,160.31,163.02,161.47,160.6,163.8,162.52,166.26,161.98,164.97,165.97,168.18,169.34,169.45,169.7,169.7,169.54,170.6,169.11,166.44,167.7,165.53,163.42,165.75,164.18,165.47,166.74,163.34,159.82,159.03,161.96,162.3,163.25,161.44,174.74,176.87,180.17,175.18,178.66,176.16,175.86,178.79,178.16,180.02,181.01,184.07,182.42,183.11,181.79,183.16,183.28,182.66,185.1,186.25,190.83,190.45,191.72,192.94,191.79,191.79,189.61,190,189.21,187.7,186.85,188.24,191.66,191.96,190.1,190.04,187.55,184.97,182.62,183.03,182.97,176.6,181.79,183.21,178.95,174.5,164.08,165.73,162.05,156.56,154.06,154.06,153.18,152.96,154.47,151.47,152.4,159.93,159.95,164.2,165.45,168.67,170.64,168.38,169.51,160.07,160.1,167.37,167.03,167.97,164.93,168.06,166.44,169.41,171.98,173.27,180.79,177.77,171.49,171.49,170.14,165.51,165.85,165.23,166.17,171.79,173.56,171.03,171.6,174.43,174.56,178.26,181.05,182.85,180.82,181.14,181.63,180.32,174.56,171.76,167.66,161.11,160.38,162.55,163.11,165.97,165.92,170.77,163.46,161.7,164.8,167.81,168.77,173.06,173.13,163.81,166.87,165.88,166.17,170.57,170.13,170.13,164.96,170.36,175.18,175.71,176.13,177.23,179.38,180.93,174.75,173.76,173.86,173.2,174.95,171.11,171.83,169.93,166,166.68,165.02,166.18,165.44,162.57,165.19,169.4,166.18,162.72,164.42,165.2,169.09,169.54,174.75,173.65,174.22,172.59,174.3,173.03,168.74,169.93,174.45,175.5,173.45,174.71,176.28,178.53,183.59,189.03,188.5,187.65,188.65,188.26,189.93,188.81,185.98,188.35,187.24,191.24,187.61,189.76,189.56,192.39,190.38,191.68,191.68,190.34,187.03,184.51,186.43,187.32,190.24,189.24,189.65,192.45,197.32,189.86,194.5,194.91,197.1,195.09,192.02,192.34,192.92,192.92,191.4,190.53,188.68,190.22,194.06,189.12,188.84,188.19,185.84,184.35,180.11,181.29,185.51,182.47,184.83,185.87,185.87,185.44,188.39,192.41,195.03,186.02,191.6,191.12,189.73,183.69,183.73,187.56,191.04,192.43,189.75,189.13,192.72,195.45,195.01,191.28,191.28,187.05,190.03,186.14,183.29,175.53,170.16,172.08,164.9,164.1,171.53,165.08,171.82,164.96,162.19,149.11,158.25,148.06,131.69,140.99,112.91,120.09,101.05,117.05,115.7,116.46,128.07,130.95,146.37,138.86,144.53,142.72,134.61,142.7,141.01,151.95,152.45,157.17,153.07,153.07,156.46,161.1,154.96,155.47,160.04,155.47,149.07,156.49,155.86,159.4,161.59,159.35,166.15,163.5,156.32,157.86,159.44,159.02,161.17,165.55,165.77,161.59,158.4,160.48,156.75,164.65,163.7,167.75,165.41,166.53,166.53,169.76,173.11,170.43,175.33,174.56,179.41,186.32,185.93,190.86,191.13,189.8,189.63,176.82,180.73,183.04,187.03,188.67,191.84,182.25,188.73,187.38,184.78,185.91,185.04,186.47,189.98,188.24,189.89,189.89,191.89,188.48,192.36,193.52,192.28,187.39,189.66,188.88,187.41,188.23,190.89,189.21,188.89,186.4,184.07,188.21,185.01,185.91,187.86,190.66,193.36,197.67,198.36,198.13,196.19,197.05,195.05,200.83,198.29,197.33,198.83,197.82,198.16,197.94,198.65,201.05,202.34,204.46,204.14,207.56,208.96,216.42,225.73,211.94,218.47,218.47,211,216.72,214.94,216.52,218.02,220.86,220.94,220.26,216.54,211.76,217.65,211.64,212.2,214.77,221.09,219.26,219.3,221.87,214.79,220.37,219.09,220.75,224.72,226.75,230.2,229.63,228.92,228.69,227.92,226.19,226.92,223.95,224.75,224.35,218.53,216.46,209,213.69,210.46,211.43,212.94,219.48,229.26,229.11,226.05,218.58,226.28,222.84,224.82,229.22,229.1,229.11,231.34,230.74,232.95,236.1,235.26,235.26,237.74,241.73,243.53,243.02,240.65,247.81,253.35,254.87,250.54,246.82,244.28,247.88,251.65,255.76,256.49,261.58,258.16,260.7,256.1,259.71,259.71,259.97,258.26,261.74,263.56,255.96,257.69,256.1,266.89,268.25,268.32,270.51,271.6,272.12,268.37,268.37,276.45,278.02,281,279.91,279.77,279.22,267.68,271.92,271.17,280.95,287.05,280.02,283.29,280.51,284.54,285.7,282.94,287.96,292.73,292.73,294.43,290.42,290.89,294.93,286.74,284.05,289.46,275.18,282.83,294.7,289.24,278.73,267.01,270.96,253.57,267.02,263.4,273.09,271.58,283.37,287.83,291.09,279.39,285.6,286.09,279.34,275.25,277.91,290.16,284.49,274.58,279.09,286.49,286.49,294.03,291.26,290.41,292.23,291.99,291.14,291.92,287.31,288.93,288.2,278.1,275.24,276.77,273.95,280.58,284.02,280.71,276.41,280.68,274.6,270.96,267.59,267.16,270.02,272.43,262.51,264.89,254.25,259.19,265.83,264.82,261.08,265.89,273.88,271.62,276.4,276.61,277.19,281.51,284.31,284.31,281.89,285.16,279.78,285.92,279.17,279.02,279.26,282.11,283.33,286.42,283.36,280.35,283.62,279,279.67,279.57,280.9,282.95,278.22,284.6,287.21,287.03,282.69,281.81,281.81,284.89,282.63,283.21,289.04,292.39,291.34,289.89,287.33,281.75,280.3,282.06,288.34,286.72,290.83,290.28,286.14,287.52,291.4,292.18,291.75,293.02,293.63,293.55,292.2,291.75,290.29,291.07,291.49,292.64,293.83,288.14,282.29,285.04,286.02,290.41,289.79,290.98,292.39,298.53,300.3,299.29,296.85,296.09,299.57,299.57,298.92,297.59,297.05,299.86,300.34,302.09,306.83,305.39,304.58,297.85,295.55,301.32,303.56,303.93,303.89,295.56,294.64,291.9,293.35,286.49,292.19,294.22,297.31,296.67,296.36,292.11,291.95,299.52,302.93,302.99,307.22,306.62,309.49,310.24,314.25,321.36,314.88,318.77,320.03,317.85,323.28,326.47,330.24,336.44,336.45,335.76,330.33,334.32,339.02,340.56,342.36,342.89,346,342.33,333.04,334.15,336.32,336.32,329.01,339.7,333.28,333.93,332.54,335.95,340.08,355.38,354.28,351.18,380.23,374.2,370.14,385.16,373.61,382.21,388.27,389,394.39,400.17,400.17,405.87,402.7,404.87,400.34,400.54,399.28,403.85,387.05,383.45,372.69,373.9,374.44,374.41,359.47,358.98,358.98,347.79,339.48,329.69,320.97,326,321.52,335.35,326.44,337.15,352.66,356.78,363.23,349.64,355.24,353.72,361.3,367.99,355.96,345.16,348.27,362.83,359.48,348.52,349.12,349.12,347.6,340.21,349.12,353.95,353.6,343.18,352.6,348.28,358.75,343.53,346.69,359.37,353.78,347.83,341.78,356.8,365.45,362.77,367.43,361.94,367.99,360.79,377.07,378.54,380.95,386.13,379.88,379.03,377.4,382.14,369.66,362.37,363,353.34,349.49,352.18,356.67,345.42,345.42,353.04,359.73,359.79,356.79,353.31,353.87,337.13,336.81,348.49,333.71,346.93,349.83,363.37,349.12,349.18,338.84,349.96,341.37,344.05,354.08,350.73,366.07,343.45,328.78,326.97,316.84,315.54,320.01,331.46,351.1,351.1,349.2,345.28,347.16,339.08,337.83,344.9,340.31,334.81,325.81,311.58,313.11,317.05,299.27,300.16,300.16,303.24,298.62,298.91,306.44,304.41,300.04,295.2,292.43,287.63,287.63,286.7,290.5,300.09,300.18,290.65,289.76,289.97,291.72,297.63,295.59,306.39,308.05,311.61,308.51,308.86,307.64,317.7,321.2,322.33,322.86,319.76,329.1,332.75,331.93,328.38,320.71,331.31,328.32,336.02,336.46,332.06,324.2,336.15,330.12,318.27,318.89,319.53,331.14,313.53,309.5,304.82,300.43,296.16,301.1,301.1,299.89,304.06,308.15,314.45,318.46,303.17,307.44,301.05,302.47,302.08,296.79,290.22,287.49,282.12,278.25,279.75,280.48,270.95,267.27,274.95,288.85,291.82,288.63,277.18,263.47,259.29,259.18,263.63,257.09,262.07,261.74,262.02,259.01,270.71,274.8,276.93,277.6,274.12,284.66,282.98,281.65,274.5,267.33,280.08,286.05,290.2,282.59,304.92,311.86,308.93,315.67,308.03,308.26,310.09,311.47,319.06,321.22,321.22,318.97,314.34,313.84,331.69,331.52,325.53,319.41,316.51,312.1,319.68,327.89,335.06,343.73,345.78,335.88,334.62,330.84,327.47,337.83,332.93,332.53,332.53,333.2,327.99,335.77,336.56,336.56,333.16,337.23,334.09,354.2,347.25,346.07,348,350.29,348.52,348.52,348.67,345.69,339.02,343.57,350.11,352.15,352.54,360.31,355.74,350,352.14,362.82,364.64,359.73,361.95,369.86,362.19,360.81,357.1,361.84,362.55,365.79,361.49,358.51,358.51,350.05,346.82,351.41,347.77,352.4,357.73,357.29,360.35,380.88,380.98,376.3,380.58,374.72,370.09,371.08,380.7,376.84,383.13,379.8,387.47,383.28,379.77,384.78,382.94,377.32,376.03,376.51,381.48,386.17,386.73,381.88,378.63,374.79,374.79,377.65,374.15,371.22,375.75,372.92,377.63,380.62,381.93,381.04,380.97,381.95,374.42,370.91,372.24,377.11,384.01,368.59,369.11,367.28,379.29,378.66,372.3,376.98,377.82,379.91,385.12,386.11,395.76,408.05,410.67,408.34,413.23,409.04,438.69,489.21,489.21,483.56,486.34,475.5,488.77,482.94,475.53,477.11,484.08,484.33,514.87,512.32,533.43,531.77,522.55,522.55,522.5,510.24,507.09,494.88,494.57,510.68,510.41,519.21,522.14,527.56,527.56,518.79,510.44,509.69,528.34,530.94,535.69,535.94,534.87,547.97,543.81,542.57,534.73,539.79,542.7,552.57,537.58,537.85,541.62,540.93,553.78,537.11,532.7,530.7,539.97,531.61,512.09,507.37,499.46,514.12,507.14,501.41,497.86,497.1,520.76,515.13,527.65,514.33,512.74,518.32,535.68,537.1,555.52,525.2,525.2,524.99,525.05,515.88,516.19,517.15,508.35,513.41,524.67,512.66,511.65,511.17,499.95,486.58,499.05,501.95,491.3,491.67,500.81,499.96,502.59,490.48,495.88,495.91,508.79,515.19,516.71,526.43,545.12,531.62,543.29,532.35,533.94,522.38,513.83,519,530.37,511.42,497.65,504.64,506.38,506.45,513.42,524.47,531.32,530.21,540.43,548.44,548.59,576.37,569.99,585.66,587.13,577.59,588.53,599.36,590.62,585.08,585.08,589.22,571.99,569.64,566.32,557.23,559.8,556.17,549.64,543.94,555.14,568.41,619.54,645.45,655.93,666.04,680.03,690.42,685.96,668.38,678.56,675.36,675.36,681.33,677.88,675.62,671.91,653.33,637.2,631.44,631.6,646.99,651.59,650.44,662.12,666.75,666.75,671.14,664.34,688.56,729.07,734.67,738.16,754.75,740.38,725.26,733.02,727.24,710.29,722.33,736.98,748.27,735.96,756.67,767.33,772.55,761.45,753.42,759.78,761.49,749.7,749.7,738.31,738.85,785.47,780.33,788.02,780.25,776.15,782.81,842.21,844.07,808.25,812.62,846.93,787.77,778.38,777.63,757.16,759.81,743.69,744.74,745.21,768.07,811.41,814.71,813.57,801.47,793.79,797.81,797.81,812.77,805.85,820.57,793.05,806.25,804.25,803.03,795.99,832.16,809.05,788.95,800.01,772.06,757.83,725.16,737.05,751.94,756.53,779.16,809.05,805.77,782.68,748.12,745.54,769.34,788.73,784.39,797.79,785.93,802.26,805.1,830.69,864.49,850.01,839.88,851.16,842.23,838.04,838.67,847.43,847.43,850.21,837.1,821.09,799.7,795.7,801.07,850.59,843.48,846.71,867.07,879.45,900.2,1010.65,1044.39,1100.87,1085.01,1085.01,1044.1,998.39,958.41,951.54,958.29,955.07,966.43,987.66,997.7,1040.88,1040.88,1025.29,1050.9,1043.35,1050.2,1026.88,1023.7,1031.84,1019.56,938.9,966.23,947.15,969.48,985.79,910.97,898.45,912.72,904.23,863.9,967.19,884.97,865.71,855.23,866.31,820.26,877.26,892.43,894.6,939.99,949.2,1000,997.53,1009.51,998.92,997.89,977.19,1001.38,960.81,971.47,952.15,944.62,980.08,980.08,919.7,927.71,919.88,824.66,847.65,892.13,952.69,990.55,1009.39,987.3,977.97,973.15,1007.76,1029.92,1040.99,1052.43,1056.52,1071.99,1039.49,1038.34,1008.07,1027.27,1034.67,1063.26,1053.87,1087.88,1119.3,1117.74,1092.4,1097.39,1059.29,1064.35,1092.7,1082.83,1083.43,1079.76,1044.42,1031.42,1041.35,1035.45,1078.91,1063.26,1021.91,1016.79,1014.57,1046.77,1080.78,1106.42,1105.4,1076.93,1060.74,1044.84,1025.58,992.23,997.23,995.3,982.66,986.82,988.56,992.11,991.63,961.11,961.11,975.62,1002.29,1012.16,1026.67,1026.12,1080.66,1077.11,1034.19,1102.75,1087.46,1353.16,1504.85,1446.04,1346.05,1314.15,1329.02,1398.6,1442.73,1442.73,1476.92,1455.19,1418.05,1395.53,1396.38,1399.81,1423.04,1376.27,1380.3,1380.3,1350.21,1356.11,1352.56,1372.42,1380.91,1429.24,1429.24,1446.52,1450.13,1446.34,1472.94,1216.7,1248.18,1242.1,1298.14,1331.91,1310.6,1338.89,1396.5,1392.64,1353.58,1414.8,1414.8,1422.68,1419.37,1402.76,1402.76,1375.61,1376.81,1364.83,1316.2,1251.61,1219.17,1281.77,1190.63,1200.45,1127.85,1128.51,1153.19,1080.18,1173.54,1110.28,1144.22,1169.14,1151.87,1177.03,1170.77,1135.68,1177.21,1146.93,1153.67,1151.21,1133.21,1079.09,1035.27,1018,1007.83,1014.39,1035.88,927.05,880.58,927.83,939.2,1114.49,1037.14,1095.17,1073.62,1077.17,1051.04,1029.25,1029.25,1000.48,1020.77,1064.89,1132.55,1157.59,1158.55,1150.73,1158.55,1187.8,1225.79,1208.21,1204.42,1232.83,1250.65,1253.24,1333.77,1399.02,1397.22,1400.35,1376.09,1388.25,1394.57,1382.83,1387.65,1376.75,1376.75,1418.47,1441.22,1456.51,1457.11,1497.08,1546.08,1571.54,1564.62,1486.37,1470.41,1472.52,1522.36,1541.38,1497.02,1517.49,1501.05,1512.43,1512.43,1504.79,1527.54,1587.73,1593.03,1626.26,1621.32,1659.24,1593.57,1624.63,1656.41,1656.41,1650.39,1636.07,1672.79,1657.74,1651.6,1658.94,1691.09,1690.3,1724.25,1705.53,1734.85,1676.94,1707.64,1737.86,1746.7,1771.5,1790.28,1821.59,1767.89,1737.43,1792.09,1763.26,1815.87,1828.45,1835.73,1829.29,1883.04,1860.53,1873.41,1843.98,1840.49,1775.18,1752.66,1743.21,1769.7,1771.08,1793.84,1807.32,1857.88,1790.1,1790.1,1795.22,1820.2,1842.53,2015.83,2080.6,2026.55,2224.58,2164.75,2166.2,2191.6,2166.98,2083.73,2078.79,2076.33,2039.31,2040.21,2042.44,2023.11,2013.66,1973.76,1985.85,2006.8,2035.63,2036.78,2019.44,2024.98,2079.7,2076.81,1954.07,2147.11,2071.45,2114.79,2131.76,2102.75,2102.21,2062.6,2048.4,2072.41,2131.64,2179.32,2245.05,2323.36,2266.12,2224.94,2182.33,2118.46,2160.84,2140.43,2103.35,2157.29,2118.58,2138.2,2046.47,2061.4,2062.54,2049.6,2133.39,2087.64,2047.79,2275.09,2317.64,2393.13,2393.13,2425.57,2323.96,2296.82,2291.04,2293.57,2349,2414.37,2445.61,2485.82,2446.1,2166.56,2045.45,2054.42,1962.44,1985.67,2048.76,2055.32,2102.69,2108.11,2108.11,2119.61,2103.11,2105.88,2083.31,2092.46,2067.18,2069.28,2067.66,2001.32,2076.51,2120.09,2134.53,2045.93,2064.77,2117.08,2117.08,2002.05,1979.17,1959.25,1926.5,1955.4,2003.19,2005.9,1990.79,1994.22,1993.08,1928.19,1854.27,1869.08,2003.97,2070.31,2049.24,2063.2,1993.44,1957.32,1957.32,2001.69,2007.52,2010.41,2002.35,1988.44,1959.25,2000.3,1936.44,1923.49,1919.1,1889.12,1911.33,2003.07,1989.29,2081.2,2062.12,2056.04,2022.33,1939.2,1955.82,1934.09,1901.7,1925.24,1869.08,1941.31,1915.91,1919.04,1862.52,1809.91,1766.15,1863.06,1887.02,1893.4,1893.4,1892.67,2010.29,2110.58,2136.34,2236.5,2285.86,2292.06,2388.01,2398.54,2447.12,2405.53,2420.81,2544.09,2527.78,2544.75,2517.31,2406.73,2440.56,2512.67,2535.85,2507.07,2572.44,2560.89,2483.36,2588.33,2578.88,2523.93,2508.82,2647.26,2559.38,2532.41,2474.39,2514.66,2495.46,2492.87,2492.87,2540.24,2539.34,2567.75,2689.28,2768.74,2898.75,2884.67,2521.58,2321.86,2387.29,2360.56,2239.81,2320.89,2299.83,2371.28,2267.56,2365.02,2476.07,2476.07,2360.38,2288.27,2299.83,2280.8,2197.19,2241.92,2273.82,2223.2,2169.69,2169.69,2250.65,2231.87,2339.67,2414.43,2407.57,2311.74,2342.2,2373.32,2253.96,2232.17,2276.29,2326.49,2388.55,2362.43,2298.92,2306.75,2292.84,2229.1,2334.56,2343.23,2360.98,2517.06,2517.79,2531.57,2574.85,2542.59,2504.54,2504.36,2515.02,2365.56,2362.19,2287.37,2181.91,2191.24,2217.84,2159.51,2147.35,2140.43,2236.44,2219.89,2229.22,2225.25,2210.56,2149.88,2154.34,2154.34,2218.5,2193.34,2171.97,2178.96,2075,2042.2,2043.64,2090.53,2152.59,2182.99,2194.31,2136.82,2108.95,2123.7,2104.2,2137.48,2113.95,2068.5,2137.72,2182.09,2262.14,2266.36,2167.82,2176.25,2135.26,2150.79,2084.21,2072.65,1978.87,2014.03,2012.7,2033.35,1945.71,1936.31,1981.4,2060.61,2117.68,2076.69,1962.8,1939.63,1999.22,1959.19,1754.83,1767.83,1923.07,1998.31,2078.01,2193.22,2088.79,2006.86,2056.22,2131.16,2086.62,1832.36,1887.38,1812.32,1810.99,1810.99,1880.09,1952.09,2057.79,2048.76,2071.15,1909.23,1909.23],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.02,100.45,98.87,99.66,100.28,99.27,101.19,101.3,102.26,101.86,102.09,100.56,101.47,101.52,100.9,101.69,101.69,101.86,102.93,102.03,100.34,102.14,105.02,105.08,108.01,109.48,105.7,103.44,104.29,104.23,105.76,104.97,107.39,107.67,111.17,112.58,112.58,112.58,111.34,110.38,111.06,111.34,111.63,109.54,108.35,108.35,108.24,107.11,106.04,106.43,107.28,106.83,109.09,109.88,110.89,110.55,107.84,107.39,108.47,108.47,112.08,111.79,113.09,113.43,113.43,113.43,113.37,114.56,116.7,116.82,118.06,119.64,118.23,120.09,119.81,117.95,117.1,116.25,117.04,117.89,118.45,116.25,116.93,118.74,118.91,118.06,117.38,118.34,117.38,118.23,119.7,118.57,117.27,117.1,115.41,113.66,115.01,116.37,120.49,120.77,123.7,125.9,125.9,126.69,126.69,128.44,128.44,132.67,132.67,128.67,128.39,129.29,130.08,130.87,130.76,129.63,126.19,127.26,126.75,126.64,128.89,130.02,128.72,125.96,126.13,126.07,129.68,129.63,129.63,127.82,127.43,130.08,128.05,128.1,127.99,128.89,128.61,131.38,135.84,133.97,135.33,134.37,136.23,136.29,134.59,135.27,134.14,133.24,132.62,134.26,135.61,135.05,137.3,138.26,140.74,142.66,142.44,142.89,143.45,143.17,144.47,144.13,143.51,141.08,140.63,140.52,134.76,136,137.13,138.26,134.82,134.59,134.26,134.65,130.59,129.51,125.9,126.98,126.98,130.36,132.73,132.34,132.17,132.62,133.97,134.09,132.67,130.08,130.02,130.36,130.7,131.15,129.91,131.94,132.62,135.78,138.49,140.52,139.95,140.01,141.93,142.21,148.08,147.07,147.35,148.98,148.98,151.3,151.3,145.82,144.64,144.7,144.7,144.7,144.7,144.7,144.7,144.7,148.98,154.18,154.63,152.37,152.14,154.63,154.51,149.49,151.92,153.22,152.48,152.09,147.86,149.77,152.48,155.42,161.46,161,159.09,159.09,158.3,160.16,158.97,159.14,159.09,157.79,156.15,157.39,157.51,155.76,155.98,157.9,156.04,156.49,148.53,150.34,148.42,143.34,143.45,144.86,144.64,141.14,143.17,146.73,146.11,147.01,144.81,144.07,142.83,144.47,145.49,145.49,138.66,140.24,140.24,136,139.28,143.79,143.79,143.96,145.65,144.13,147.07,146.78,142.21,137.81,136.12,136,136.96,141.08,140.01,140.8,139.16,136.12,138.71,139.22,141.82,143.28,144.53,140.52,140.8,140.58,134.59,135.21,133.8,129.23,129.8,126.13,129.01,134.14,138.26,138.26,138.26,136.51,133.75,133.41,131.94,133.24,133.69,133.69,132.79,132.79,129.85,127.54,132.67,137.19,138.83,140.35,140.35,145.77,146.05,145.43,144.3,143.17,144.47,144.07,146.11,140.29,141.87,141.03,137.42,138.37,138.88,136.96,135.78,132.39,137.53,136.57,138.83,137.92,137.87,138.26,140.52,142.04,141.03,144.92,148.93,145.65,146.44,142.38,142.21,147.12,149.55,149.55,149.55,149.55,149.55,146.44,146.44,148.42,143.62,145.6,144.75,141.37,138.83,140.66,139.39,139.67,141.08,141.08,146.16,145.03,148.7,147.57,144.75,139.67,143.06,144.75,144.19,144.75,144.75,142.78,140.1,140.8,139.39,139.39,136,134.45,131.49,132.62,132.62,132.76,133.32,131.63,132.62,135.3,132.05,131.63,128.53,130.22,130.5,129.66,126.69,128.67,130.64,129.8,128.39,131.21,129.94,129.37,131.35,132.34,133.89,131.21,130.22,130.22,132.34,132.34,131.21,130.5,131.35,128.53,129.09,129.23,131.77,132.05,132.34,128.1,127.12,127.4,127.4,124.86,124.44,123.73,126.41,130.08,130.36,130.22,130.64,131.35,132.05,134.45,136.71,133.89,134.45,131.49,130.08,126.69,128.39,127.12,125.71,124.29,129.37,127.4,128.39,130.22,133.32,133.75,133.75,133.75,133.75,134.03,131.07,130.78,128.95,128.95,126.13,126.13,126.83,126.83,127.82,121.61,124.15,123.59,123.02,124.58,124.29,123.87,122.88,121.47,120.06,115.69,115.69,116.82,119.5,119.64,118.93,124.58,123.59,123.45,124.15,124.29,125,127.54,125.56,124.44,124.86,124.15,123.17,120.77,118.79,119.78,119.64,120.2,121.47,121.76,121.76,118.09,122.04,118.93,116.96,114.28,115.55,113.43,113.57,114.14,112.87,109.9,110.47,109.76,110.33,109.06,109.06,109.48,109.48,108.21,107.93,109.2,109.2,109.34,106.09,105.67,109.34,107.51,111.74,112.3,114.28,113.01,115.97,116.96,118.37,119.36,120.63,118.93,118.51,121.47,126.27,127.12,128.39,130.93,130.22,130.78,130.78,130.78,130.78,130.36,126.41,126.98,129.94,130.36,134.03,129.94,130.36,129.66,132.34,132.48,133.04,133.61,131.91,131.91,127.26,127.26,126.55,124.86,124.15,125.42,123.59,123.17,125.99,123.73,123.73,124.72,123.31,123.87,124.29,129.37,131.35,128.39,127.68,127.96,126.55,125.99,127.12,129.09,131.49,132.48,132.2,131.63,131.63,131.77,130.5,132.2,132.76,133.32,132.76,128.67,127.82,127.96,127.54,126.27,125.99,126.55,130.22,129.37,129.37,129.51,127.82,127.82,126.55,124.86,119.78,121.05,120.34,120.34,120.06,117.24,116.25,118.51,121.76,122.74,123.73,120.49,120.34,120.06,117.95,120.06,119.92,123.59,122.6,123.87,123.87,124.72,126.41,126.55,125.85,123.45,124.15,123.87,125.14,127.96,128.39,128.95,128.39,128.67,128.95,131.21,132.62,131.49,130.5,128.1,129.8,128.81,125.28,127.26,128.53,130.36,130.64,131.07,132.2,129.94,130.08,132.05,133.18,133.47,130.93,133.18,133.04,130.08,131.35,127.96,127.54,126.83,124.01,122.74,121.9,120.34,121.76,123.31,121.33,123.31,123.31,123.87,123.02,125.42,125.56,124.29,124.01,123.02,124.29,124.58,122.46,124.15,123.59,122.04,124.44,128.95,130.64,132.34,132.62,133.04,133.04,133.04,132.9,132.34,134.59,138.69,138.83,139.11,139.67,137.98,138.83,136.57,138.4,137.84,134.31,134.31,135.44,134.73,137.98,137.98,136.99,138.69,141.08,141.37,143.06,142.49,140.8,141.93,144.47,144.47,143.06,143.62,144.75,144.19,142.21,142.21,144.47,147.57,148.7,150.4,149.27,147.01,145.6,148.42,148.14,148.98,151.52,150.96,150.96,146.73,143.91,145.6,146.16,146.16,147.29,144.75,141.93,142.21,140.8,139.53,139.67,142.21,144.47,145.32,146.44,150.4,154.35,154.35,159.99,158.86,158.01,158.01,156.6,155.19,155.19,156.32,159.42,157.45,157.45,155.76,156.6,156.6,157.45,160.27,165.35,167.89,169.3,169.3,166.48,171.28,172.97,176.07,173.25,175.79,171.56,171.56,171.56,165.91,166.76,161.4,159.14,161.4,166.2,167.89,172.4,170.43,168.45,169.02,170.71,171.28,174.38,173.53,168.74,169.86,169.3,167.04,160.27,163.37,159.42,157.73,152.93,155.19,156.32,161.96,163.09,159.42,159.42,154.06,147.01,147.01,140.94,137.98,133.47,128.67,121.19,128.1,119.92,132.48,137.27,134.88,136.29,135.02,134.73,129.23,132.05,132.62,137.42,139.95,137.13,138.54,138.97,136.29,138.26,138.26,138.26,145.03,141.37,138.97,140.66,140.66,139.25,140.66,141.37,141.08,141.08,141.08,136.85,136.85,138.83,137.7,137.7,136.57,135.16,136.99,135.44,135.02,137.7,141.93,141.08,140.94,137.56,137.84,138.97,140.8,142.21,143.06,144.47,145.03,153.78,154.06,156.6,154.91,156.6,156.32,153.22,147.57,140.8,147.01,147.29,147.57,149.27,146.73,145.03,149.27,146.44,150.4,147.86,148.98,148.42,149.27,151.24,155.19,150.68,149.55,148.98,148.7,150.68,151.81,154.35,151.81,153.5,152.93,156.04,154.35,152.65,152.93,156.88,165.35,166.48,166.48,163.37,160.27,161.68,160.55,163.66,162.25,163.09,164.22,166.48,165.63,163.66,163.66,164.79,163.09,156.32,157.73,158.3,159.14,159.14,156.88,156.32,152.37,152.93,153.5,159.14,156.88,159.42,165.63,164.79,167.04,166.48,170.43,172.12,172.12,167.89,167.33,167.04,164.22,165.35,163.09,163.37,164.22,164.22,164.22,164.22,164.22,165.63,166.48,169.02,168.45,168.45,170.43,171.84,171.84,169.3,167.89,169.3,171.84,171.84,169.58,169.86,170.43,168.74,166.48,163.94,159.71,161.96,165.91,165.07,170.15,169.58,169.86,169.86,172.97,172.12,178.33,187.08,185.38,182.84,182.28,182.56,190.46,191.03,187.92,191.87,192.44,188.21,191.31,196.11,196.67,201.75,205.7,202.31,208.52,205.7,207.11,208.24,208.24,208.24,206.83,205.98,205.98,204.01,208.52,219.53,219.53,222.07,220.94,228.56,228.56,234.2,236.74,231.94,233.92,250.56,256.77,255.64,253.1,253.1,248.31,239.84,245.49,246.05,248.59,244.92,252.26,244.64,241.53,236.17,231.38,234.2,238.15,238.71,232.79,235.61,234.2,233.35,230.25,230.25,230.25,237.58,239.56,234.76,231.66,233.07,231.94,231.38,231.38,240.69,232.79,232.79,235.89,237.02,232.51,231.66,231.38,229.68,228.27,231.38,233.63,230.81,233.63,232.22,233.92,231.09,231.38,230.81,228.56,229.12,229.97,230.25,231.94,229.68,233.92,239.28,240.97,242.66,241.53,239,235.89,234.76,237.02,237.02,237.3,236.74,235.05,236.74,233.07,232.51,233.63,235.61,233.92,231.66,230.53,229.97,230.53,233.07,233.07,232.22,231.09,234.76,229.12,225.73,221.5,226.02,224.6,224.6,224.6,224.32,226.02,224.89,225.45,225.17,224.6,226.02,227.14,227.43,227.99,233.63,231.94,231.09,231.09,228.84,228.56,228.56,227.14,228.27,230.81,228.27,227.14,225.45,225.73,226.02,229.12,230.25,231.09,228.56,227.71,226.02,225.73,226.86,229.12,227.99,225.45,224.04,224.89,225.17,224.32,227.43,225.17,222.91,222.91,221.5,224.89,223.76,222.35,221.5,223.48,222.91,221.5,223.76,229.68,233.92,231.66,229.97,229.97,226.3,221.5,217.27,209.93,209.93,209.37,208.52,206.26,205.14,206.83,213.32,213.6,210.5,209.65,210.5,216.42,216.7,214.45,216.14,218.12,214.73,215.29,212.47,212.47,215.29,216.14,217.27,214.73,217.83,217.83,217.83,217.83,218.4,218.12,219.24,215.29,209.09,209.09,206.55,206.55,203.72,201.19,202.03,201.75,201.75,194.7,194.13,195.82,197.8,198.08,199.21,198.36,198.08,198.65,198.08,200.62,197.8,199.49,196.95,197.23,201.75,198.65,199.21,198.08,199.21,198.93,198.08,197.23,199.21,201.47,201.19,199.49,198.08,200.9,211.34,212.47,211.06,207.96,204.01,204.01,201.19,209.93,213.88,213.32,215.29,218.4,218.4,220.65,216.99,216.7,217.27,218.96,219.53,220.09,217.55,220.37,224.04,225.45,227.14,226.3,226.58,222.35,220.94,220.94,220.94,222.07,218.4,216.99,220.94,220.09,222.63,222.63,219.81,218.12,218.68,217.27,215.29,215.86,213.32,211.91,208.8,208.8,201.19,206.83,206.83,206.83,206.83,206.83,208.8,205.98,205.98,205.98,212.75,211.34,207.96,207.96,211.06,211.63,209.65,209.65,209.65,209.65,201.75,202.88,202.88,202.88,202.31,205.7,205.7,197.8,196.11,196.11,196.11,197.52,198.08,198.08,198.65,198.65,199.49,197.23,198.36,198.93,196.95,196.95,196.67,198.08,197.23,196.39,194.98,195.54,195.26,193.28,191.87,191.31,191.59,189.05,193.85,190.46,187.92,188.21,189.9,190.18,191.03,189.05,187.08,186.51,183.41,182.84,190.18,189.9,190.46,191.59,191.59,187.64,187.64,185.38,185.38,183.13,187.64,187.08,190.74,192.16,190.46,191.87,191.59,187.64,187.36,185.95,187.64,191.03,190.18,190.18,188.21,188.49,188.49,184.82,184.26,183.97,180.02,175.23,174.66,171.28,171.84,168.74,165.63,165.07,162.53,161.96,164.79,165.91,167.61,163.66,160.84,158.58,161.12,161.4,159.14,164.22,165.63,165.91,163.94,163.66,162.25,169.3,174.66,171.84,170.71,174.38,172.97,172.4,174.1,174.38,174.66,173.25,172.97,174.1,172.97,173.53,173.53,171.56,169.3,166.76,169.02,169.86,169.86,172.12,170.43,173.53,171.84,169.3,166.76,166.48,168.45,169.3,165.35,165.91,168.45,164.79,162.25,161.12,161.12,158.01,156.88,156.88,156.88,163.94,160.27,158.01,158.58,159.14,157.45,156.04,153.5,153.78,152.09,152.93,149.27,148.42,149.83,149.83,155.76,158.01,158.86,158.58,158.58,156.32,157.45,155.76,158.86,159.71,159.42,157.45,156.6,157.73,162.25,162.81,167.61,167.89,161.68,167.61,169.3,168.17,167.04,167.61,169.86,174.38,174.94,170.43,177.48,174.66,176.07,176.92,173.25,174.38,173.25,170.99,172.12,173.25,172.12,169.58,170.99,175.51,176.64,170.43,170.15,167.04,166.2,167.04,170.43,167.89,168.45,170.71,167.33,167.89,167.89,165.35,163.66,166.76,163.94,163.37,163.94,159.71,156.04,156.04,156.6,156.32,163.09,164.22,166.48,171.28,170.43,170.71,170.71,171.56,172.4,172.12,170.43,173.53,174.38,174.38,174.38,178.61,180.02,182.28,178.61,173.25,172.12,179.18,179.18,173.81,174.94,178.05,178.61,177.48,177.48,178.33,175.51,179.74,176.64,176.92,175.23,172.4,174.94,172.97,170.71,170.99,170.99,171.56,170.71,173.53,171.28,170.15,169.58,167.89,169.3,166.48,168.74,169.02,172.97,169.86,170.15,172.4,175.79,177.77,175.23,177.48,176.92,178.33,180.59,178.05,179.46,180.3,175.79,183.41,185.38,185.95,186.23,186.51,183.69,184.26,185.1,184.82,184.26,185.38,183.97,179.46,180.87,182.28,184.82,184.82,185.38,184.54,183.69,183.69,185.95,184.26,182.28,181.15,180.87,182,184.54,183.41,186.79,193,193.28,193,193.28,194.13,198.36,198.36,204.01,201.47,200.06,203.72,202.31,202.31,200.34,200.06,203.16,200.34,203.16,202.88,201.75,202.6,200.9,201.47,198.93,201.19,202.03,204.29,204.85,205.14,204.29,203.72,205.98,205.98,203.16,202.03,197.23,196.11,201.75,202.88,202.88,207.11,206.83,203.16,202.31,200.34,198.36,198.65,197.52,196.95,202.31,199.21,196.95,200.62,197.23,194.13,192.72,193.28,190.74,194.41,191.87,190.46,189.9,189.9,189.05,188.21,187.08,187.92,187.92,189.33,192.44,189.33,188.49,188.49,189.33,188.77,200.34,200.9,199.49,197.52,198.65,198.36,199.77,198.93,200.06,202.31,203.16,198.08,196.95,196.39,194.41,194.13,195.82,193.57,193,193,193,193,193,190.46,188.21,186.23,186.23,187.36,192.44,194.41,191.87,189.9,195.82,198.93,196.11,194.13,193,193.28,191.87,188.21,189.9,189.9,188.77,193.57,196.67,196.39,200.06,200.06,197.23,198.36,198.93,198.65,199.77,203.72,205.42,204.57,205.14,205.42,205.42,204.29,202.31,201.19,205.14,205.14,205.42,203.16,204.85,200.9,202.31,201.75,204.85,205.98,207.39,205.42,206.26,206.83,205.7,207.11,211.06,211.63,214.16,214.16,216.14,220.09,221.5,221.5,224.6,217.27,216.14,216.14,215.86,210.78,207.67,206.55,206.26,208.52,204.85,200.34,202.31,210.78,211.91,212.19,208.8,209.09,207.11,209.93,209.65,205.14,207.67,212.19,209.65,209.93,211.63,209.09,209.09,209.09,212.19,208.8,206.55,205.42,208.24,206.83,205.98,206.26,205.7,205.42,205.7,206.55,207.11,207.11,211.34,207.96,205.7,203.72,206.83,204.29,206.83,209.09,209.65,204.01,205.42,205.42,216.99,223.76,222.63,220.65,225.45,225.17,227.99,232.51,231.38,239.84,237.3,240.69,238.43,238.43,235.89,235.89,237.3,236.17,231.94,225.73,222.63,224.6,218.96,214.73,213.04,221.78,215.29,216.42,216.42,218.68,218.68,220.09,218.96,218.96,229.4,229.4,224.89,223.48,221.22,220.94,220.94,220.65,218.4,222.63,221.22,219.24,220.94,214.16,217.83,218.96,212.19,207.39,207.39,213.6,212.47,218.4,218.4,218.12,213.6,212.19,215.86,221.78,224.6,220.37,225.17,229.12,230.25,225.73,227.43,227.99,229.4,230.25,229.97,230.81,230.81,230.81,238.71,245.77,246.61,247.74,247.74,247.18,238.15,244.64,247.46,244.64,245.2,238.15,234.2,236.74,231.38,226.86,228.27,229.12,228.56,236.74,234.48,224.6,201.47,204.57,210.78,207.11,210.78,213.04,214.73,217.83,217.83,226.3,220.94,222.63,220.94,220.94,219.24,214.73,213.88,215.58,208.8,209.65,209.93,204.57,197.52,194.7,194.41,190.46,186.79,183.13,187.08,181.72,181.72,181.72,181.72,178.05,177.77,176.64,178.33,175.51,182.56,181.15,173.53,173.53,172.97,172.97,170.99,172.12,170.15,170.15,166.2,167.33,167.33,172.12,167.89,168.45,167.04,166.48,162.81,166.76,159.71,157.73,163.94,168.17,166.76,167.04,164.5,165.63,162.53,161.68,161.68,160.84,155.19,149.55,142.78,140.8,150.96,159.99,158.86,156.04,159.14,158.01,163.37,164.5,158.86,156.6,152.93,151.24,151.24,149.83,151.52,152.65,150.68,152.37,152.37,157.73,158.3,156.88,152.93,154.91,149.83,149.55,150.96,153.5,153.5,151.24,151.52,150.11,150.11,150.68,153.5,157.73,156.32,161.68,158.3,156.04,152.65,152.09,151.52,153.22,151.52,150.68,150.96,153.22,151.52,151.52,151.52,151.52,151.52,151.52,147.86,143.91,148.7,149.27,152.37,151.52,156.88,157.17,157.45,157.45,158.01,158.01,160.55,165.63,164.79,164.22,161.68,161.4,159.71,158.86,153.78,153.78,153.78,152.37,153.22,151.52,151.52,151.24,154.91,154.35,154.35,162.53,162.53,165.07,169.86,174.1,170.71,168.74,173.25,174.38,169.86,163.09,165.91,165.91,162.53,158.3,150.11,150.96,149.55,159.14,155.76,158.58,159.71,154.35,155.47,156.04,156.32,155.19,157.17,157.17,157.17,157.45,157.45,156.6,156.6,153.22,153.22,153.22,154.06,154.06,154.63,162.53,160.55,161.96,161.68,160.27,157.45,157.73,157.17,154.35,152.93,154.35,152.09,157.73,158.3,158.58,160.27,160.27,163.09,166.76,166.76,168.74,167.04,169.02,167.89,164.5,161.4,163.94,168.74,167.04,167.89,163.66,170.71,172.97,169.86,171.56,168.74,169.86,171.56,180.02,178.61,174.1,173.25,170.43,172.12,176.64,176.35,179.74,182.56,188.21,189.33,191.31,186.23,187.36,186.23,185.95,198.65,199.21,204.85,201.47,194.41,196.67,197.23,194.13,198.93,202.6,200.34,200.62,202.88,202.03,202.03,197.52,197.52,198.93,199.21,201.47,201.75,198.36,199.21,196.39,196.67,190.74,194.98,196.95,197.8,196.11,197.8,201.75,204.85,207.11,212.75,215.86,224.04,220.65,226.58,226.58,235.61,239,240.97,242.95,235.05,237.58,236.74,242.66,253.24,253.24,253.24,253.24,253.24,253.24,266.37,263.26,258.47,268.06,275.68,276.24,276.81,275.11,278.22,272.29,278.78,287.81,280.76,283.58,293.74,303.33,313.49,295.99,283.86,279.91,276.24,283.86,292.04,290.91,290.07,274.27,283.86,275.96,272.29,283.86,267.49,272.86,280.19,290.07,292.04,283.58,284.42,291.76,294.86,296.56,305.87,308.97,305.87,304.74,302.77,307.28,295.71,290.07,304.46,303.61,299.94,311.79,314.62,313.49,313.49,330.14,337.19,338.32,338.32,362.58,389.67,391.93,397.86,391.65,392.21,391.65,388.26,395.88,406.04,420.15,421.28,409.71,421.84,429.74,429.18,429.18,450.06,458.24,453.44,452.88,424.38,472.63,477.14,449.49,447.52,469.53,467.83,473.48,503.95,511.29,511.29,511.29,511.29,536.12,536.4,544.58,564.33,574.21,615.12,610.89,610.89,550.51,485.89,540.63,531.04,489.56,530.19,536.12,530.19,517.78,532.45,547.12,588.32,565.74,562.64,525.68,535.27,533.3,508.18,508.18,497.46,471.78,535.13,503.39,525.4,544.86,554.46,593.96,575.62,581.26,567.16,582.67,595.37,613.71,609.48,605.25,617.95,613.71,633.47,619.36,633.47,626.41,637.7,622.18,622.18,656.04,656.04,750.56,766.08,757.62,805.59,787.25,801.35,835.21,763.26,792.89,777.37,778.78,845.09,825.34,825.34,843.68,866.25,845.09,894.47,984.76,1017.21,1017.21,991.82,928.33,833.8,908.58,853.56,843.68,909.99,950.9,967.83,977.71,1022.86,998.87,997.46,874.72,960.78,1011.57,957.96,911.4,942.44,887.42,807,873.31,897.29,835.21,783.01,784.42,804.18,718.12,742.1,788.66,719.53,719.53,688.49,730.81,735.05,761.85,704.01,716.7,620.77,588.32,584.09,740.69,675.79,677.2,694.13,650.4,651.81,648.98,675.79,720.94,756.21,774.55,774.55,757.62,698.36,764.67,794.3,725.17,725.17,737.87,750.56,725.17,733.63,736.46,706.83,705.42,720.94,761.85,760.44,760.44,759.03,732.22,702.6,701.19,715.29,712.47,736.46,773.14,780.19,805.59,805.59,805.59,761.85,768.91,757.62,778.78,778.78,778.78,767.49,757.62,739.28,739.28,706.83,654.63,654.63,592.55,608.07,615.12,596.78,630.64,605.25,608.07,601.02,626.41,682.84,654.63,634.88,646.16,619.36,615.12,568.57,532.45,535.84,561.23,581.26,586.91,581.26,555.3,536.96,549.38,555.59,516.65,500.85,534.42,481.66,483.35,505.36,540.91,545.15,551.64,567.16,532.73,523.42],"어플라이드 머티어리얼즈":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.25,103.11,103.74,102.6,101.49,101.59,101.93,104.85,103.11,102.89,103.43,103.33,104.69,104.35,104.35,105.71,104.35,103.58,102.35,102.35,101.3,102.25,101.81,101.62,103.96,105.07,106.15,105.65,107.17,107.17,105.61,106.85,107.04,107.33,107.04,107.93,109.17,107.77,111.13,108.91,108.63,111.1,110.82,111.99,111.58,112.72,112.91,112.31,112.02,112.46,111.73,112.56,111.58,113.13,113.13,116.02,115.79,114.68,115.13,115.54,114.87,116.87,115.73,116.94,116.9,117.25,117.95,118.55,120.9,121.92,121.38,123.44,123.85,124.58,125.5,122.36,123.12,123.22,123.6,123.25,123.12,123.28,123.34,123.37,123.34,123.69,121.73,122.36,123.47,123.25,121.15,119.79,119,119,120.58,120.68,124.48,126.51,126.2,128.26,129.37,129.12,131.08,128.8,132.25,132.29,131.78,132,132.67,131.75,133.33,135.97,137.9,137.77,140.56,142.94,135.62,139.26,139.8,141.86,142.44,141.55,142.78,144.31,144.31,144.5,145.51,145.89,148.43,148.18,147.7,149.89,150.43,141.9,140.63,142.25,139.49,136.89,136.73,140.47,137.52,138.34,137.46,139.84,137.17,132.86,135.39,131.43,131.02,130.07,130.07,133.59,133.56,138.09,140.22,143.99,143.61,143.67,146.27,146.37,147.86,149.64,149.86,148.46,148.37,147.16,150.49,146.02,143.51,140.53,139.87,135.52,135.43,135.81,139.42,139.23,138.95,133.3,136.63,138.85,139.17,141.01,136.76,140.5,137.36,140.98,139.61,138.66,137.36,138.38,139.61,144.21,143.1,143.04,143.04,141.07,141.86,143.42,140.66,144.56,144.78,146.27,149.22,149.51,152.39,153.06,149.95,149.54,151.51,146.94,145.64,154.9,160.55,165.21,165.18,164.41,163.65,163.11,166.19,167.11,166.79,168.82,169.08,171.08,174.56,174.85,175.52,175.48,177.89,178.78,178.81,175.39,177.39,179.8,177.29,178.97,176.69,178.43,179.35,178.66,179.1,180.53,175.96,178.75,180.88,178.94,176.88,183.44,179.16,182.75,186.49,182.94,182.94,183.67,180.59,181.83,167.81,167.36,164.64,157.85,158.83,161.78,165.87,163.11,163.72,160.07,160.99,162.73,166.63,169.36,167.97,169.01,164.57,165.11,165.11,161.91,163.91,164.03,162.13,168.22,171.2,172.19,173.17,177.35,173.99,169.05,168.73,169.52,169.52,172.85,181.86,182.05,182.05,182.24,183.29,180.4,176.85,181.16,175.48,169.3,170.09,168.98,160.74,153.22,159.37,154.42,145.1,152.49,156.99,157.15,164.8,171.23,174.53,174.53,179.7,178.02,177.83,180.81,186.52,182.81,182.65,181,184.05,182.78,190.26,188.46,188.3,195.4,193.37,189.31,191.02,191.18,188.52,185.54,187.85,192.77,187,175.64,185.44,175.83,171.46,176.37,176.37,167.74,171.2,176.21,172.19,166,168.16,173.8,174.28,178.97,177.83,180.37,183.51,173.58,162.35,162.04,159.15,154.52,155.85,160.13,156.68,157.53,161.47,160.26,160.83,166.7,166.79,169.52,171.68,176.12,173.93,175.26,171.55,174.98,171.14,157.03,158.58,159.37,159.66,161.02,161.27,161.27,164.99,163.62,161.05,165.68,165.84,167.81,166.6,162.54,162.23,158.23,161.31,161.69,157.6,156.39,153.25,153.98,154.08,155.38,152.11,148.14,148.02,143.51,143.64,146.5,144.88,142.09,142.09,144.12,146.31,147.54,148.24,143.36,144.88,146.31,146.88,150.02,153.12,148.02,148.3,147.26,145.61,145.77,149.6,153.19,151.95,154.23,152.14,152.58,154.9,156.93,157.41,159.15,155.91,152.65,153.03,153.44,150.68,150.43,138.82,138.06,138.79,136.35,135.71,135.52,138.76,137.65,136.7,136.82,136.44,136.44,135.17,134.79,127.72,126.39,125.59,124.26,121.76,123.34,124.01,122.74,124.29,123.82,124.93,125.69,124.01,122.36,121.34,121.63,122.58,121.6,123.37,123.44,120.17,118.11,116.05,113.29,109.2,104,106.85,106.03,110.24,110.88,107.58,108.75,106.34,106.31,100.89,103.52,102.63,98.7,102.82,104.28,112.12,111.86,108.85,110.59,111.8,110.82,108.72,103.46,106.22,106.5,111.07,112.27,109.17,113.45,111.61,111.61,111.16,114.21,114.18,117.7,115.89,118.24,121.6,112.37,112.37,110.02,106.69,108.37,107.9,108.47,106.91,103.55,103.62,105.55,100,98,96.13,91.94,91.94,97.18,100.06,102.7,103.84,106.18,100.03,106.88,108.79,104.38,108.79,110.24,110.31,107.39,107.04,106.69,109.55,113.26,113.26,109.23,108.82,119.95,124.29,122.74,121.15,125.59,123.95,124.67,123.37,124.07,127.75,126.61,126.17,126.55,129.05,129.56,129.12,124.01,124.01,124.64,123.69,123.15,125.06,125.78,125.53,122.99,121.6,122.3,123.95,123.47,120.74,119.16,119.7,122.14,122.77,122.42,123.47,128.1,126.86,128.04,125.5,131.08,126.42,124.96,125.69,123.47,122.14,125.78,130.45,130,134.57,135.17,136.5,136.12,133.24,133.75,134.7,136.35,135.46,138.66,139.2,139.39,139.39,138.88,139.01,141.01,140.98,141.64,140.31,139.77,137.58,138.6,139.42,136.73,133.37,131.87,129.84,129.4,123.98,126.9,131.62,132.13,135.43,127.97,130.89,128.42,126.67,125.28,125.28,123.72,124.87,126.07,122.71,122.99,128.2,128.73,131.24,131.65,136.82,138.76,131.62,132.1,130.76,128.45,134.19,134.89,137.04,136.25,134.25,133.14,138.22,141.74,142.44,144.88,141.64,141.67,141.67,139.49,137.81,139.45,141.83,143.61,147.51,146.78,145.92,146.59,152.78,151.63,160.89,161.85,165.37,161.18,160.93,160.7,160.89,156.58,153.73,150.81,144.18,146.94,148.05,151.79,149.54,147.35,152.43,148.14,149.57,147.89,149.38,148.21,148.53,149.16,143.1,144.66,144.34,145.58,150.05,152.3,152.3,151,157.03,159.69,158.9,160.67,159.18,163.53,162.54,162.86,161.5,162.39,165.21,163.91,161.62,164.16,162.26,164.7,165.4,156.77,158.26,158.64,156.87,157.44,161.37,160.64,156.39,161.24,161.78,164.13,164.73,167.81,163.53,165.37,163.91,166.95,164.86,160.26,174.66,176.72,180.62,176.09,175.1,172.09,175.9,176.78,177.23,177.04,177.42,177.7,179.48,178.94,181.16,180.65,196.83,197.75,193.28,189.18,179,177.42,184.84,182.59,184.87,184.87,183.63,179.83,175.52,177.89,177.1,179.51,179.51,179.58,187.25,191.44,189.88,190.17,192.8,191.5,192.42,196.04,193.72,195.05,195.05,194.45,194.01,193.24,193.59,197.27,194.13,189.95,195.43,195.31,196.54,194.96,196.04,197.75,196.42,200.48,199.33,199.33,200.44,202.63,202.63,196.64,187.28,190.9,189.72,191.09,183.92,189.41,199.84,202.35,200.41,195.72,199.56,204.41,207.33,213.67,212.02,212.02,206.66,213.8,210.59,203.84,193.72,186.68,189.69,180.78,184.33,190.8,184.08,191.94,187.54,183.29,165.14,178.15,166.48,143.07,161.4,128.54,142.28,124.26,127.47,120.49,127.4,143.17,141.86,156.04,142.88,150.02,145.32,137.33,137.14,134.09,146.37,150.84,163.21,157.28,157.28,158.2,166.41,159.75,165.65,168.73,160.58,153.28,165.27,161.43,164.1,161.85,159.91,172.34,157.56,148.72,150.9,154.93,160.16,162.54,170.66,171.3,165.97,163.3,172.63,165.05,172.41,175.93,180.4,174.5,172.5,172.5,174.88,178.88,173.39,178.18,176.63,176.94,183.35,184.36,190.9,189.98,189.63,189.85,175.74,179.35,180.94,185.66,190.29,191.5,193.31,194.32,192.96,190.2,190.23,185.16,187.31,191.72,189.28,193.47,193.47,201.27,197.21,199.08,201.36,198.51,195.08,198.35,196.96,197.72,197.59,202.12,202.38,203.68,201.81,192.26,199.84,197.59,200.6,204.31,204.03,206.18,205.68,205.74,201.74,201.62,206.91,204.44,210.91,206.37,214.46,212.31,210.69,208.91,202.32,197.49,202.16,203.14,202.22,196.73,200.03,195.37,196.29,206.41,194.93,193.34,193.34,176.44,175.07,174.82,174.44,179.07,181.41,179.1,178.69,178.08,181.8,183.6,181.57,183.29,184.68,188.27,189.18,188.55,192.36,184.62,192.2,191.56,193.85,198.54,200.73,205.14,205.17,202.92,201.43,199.81,196.8,197.46,196.99,195.69,193.31,188.74,186.58,181.8,188.71,187.85,191.34,196.1,205.71,221.85,223.69,226.13,220.08,225.69,221.38,230.92,236.22,235.87,240.12,245,243.32,255.31,263.08,257.34,257.34,262.16,261.59,267.27,270.5,273.07,281.76,282.71,284.65,278.53,278.75,280.05,280.69,280.59,280.84,277.51,273.04,274.06,271.61,266.51,270.63,270.63,269.17,267.27,275.86,273.71,275.52,284.17,288.07,299.9,303.08,310.69,317.19,310.97,335.55,327.12,327.12,346.4,342.02,342.44,337.23,342.91,334.7,312.65,320.81,306.63,321,328.54,316.75,327.43,319.41,336.79,334.22,335.81,358.39,370.12,370.12,375.36,366.98,359.75,378.88,365.46,368.35,389.5,361.34,374.85,387.73,372.66,366.13,343.29,359.82,335.17,362.26,357.37,371.68,362.48,364.35,375.83,380.27,362.45,364.29,378.46,369.11,384.08,379.7,407.99,398.7,402.03,423.72,448.84,448.84,453.69,442.56,441.29,441.96,440.56,428.16,428.48,425.44,426.29,424.14,415.13,407.83,428.32,417.86,427.72,435.46,433.81,430.35,429.4,420.9,421.34,408.25,413.23,417.79,421.66,395.46,391.85,364.35,380.34,395.91,391.91,386.33,395.81,413.29,408.06,426.83,436.09,434.19,437.11,438.09,438.09,438.34,440.88,432.54,443.55,440.75,430.89,427.05,435.01,433.94,440.95,439.71,434.44,435.52,416.21,421.98,423.22,429.75,438.5,431.94,447.16,450.11,451.63,437.52,438.19,438.19,433.81,427.75,420.33,427.85,433.87,432.25,430.23,422.45,406.53,407.93,418.55,437.68,435.08,439.04,439.2,427.85,435.17,436.09,443.8,450.4,450.87,452.78,451.22,452.43,450.36,437.87,427.59,409.83,411.99,417.67,408.5,403.96,409.77,403.43,417.03,416.87,421.25,420.2,433.08,431.49,428.58,423.28,426.42,430.8,430.8,432.89,423.6,428.16,434,442.25,444.47,447.92,456.99,446.56,429.84,428.73,438,447.54,450.11,452.71,421.47,406.82,408.28,409.55,397.08,406.18,401.27,405.58,400.32,404.38,402.03,406.63,418.87,417.35,422.71,426.9,424.93,422.9,431.11,430.57,418.65,419.16,431.4,433.4,442.47,447.86,452.74,476.15,486.17,485.13,495.69,477.01,488.11,497.37,495.62,500.67,494.7,503.46,475.83,467.97,472.31,472.6,472.6,454.46,479.61,466.83,481.03,464.61,462.51,467.43,497.59,498.86,484.14,484.4,466.54,468.54,487.35,465.27,463.53,459.91,480.24,483.1,493.15,493.15,516.08,506.31,510.56,501.05,499.08,507.23,502.25,487.6,495.85,478.31,474.44,483.51,506.03,498.51,529.65,529.65,483.22,453.76,441.33,428.35,441.77,421.79,430,412.78,420.08,438.25,439.61,446.43,432.95,429.97,431.75,440.06,457.34,443.29,420.2,418.2,443.51,447.07,432.83,422.93,422.93,413.13,405.52,423.15,430.45,425.63,411.07,422.39,414.34,398.79,378.12,393.75,407.93,396.35,392.13,381,394.58,413.83,418.62,428.61,425.63,429.69,416.81,439.55,434.7,436.6,448.59,430.7,418.01,404.09,410.53,386.01,378.46,388.2,380.46,368.66,363.34,370.63,359.53,359.53,364.32,371.27,373.9,366.92,357.75,363.05,345.45,345.1,363.56,349.98,358.29,360.93,376.82,359.88,356.8,335.39,339.93,329.59,338.6,354.77,350.4,370.57,353.12,351.22,337.65,348.65,338.06,344.21,364.95,378.94,378.94,371.99,363.02,372.12,364.61,364.73,366.86,356.68,340.12,323.12,305.49,306.44,308.98,284.14,284.9,284.9,301.84,297.94,295.85,308.79,309.58,301.36,291.6,288.55,273.61,273.61,272.76,274.53,287.82,289.22,281.07,281.41,282.52,290.74,299.62,295.4,311.54,324.23,329.34,322.45,320.33,313.7,328.13,333.52,336.12,337.46,332.98,345.73,352.24,347.67,341.99,316.08,333.17,334.7,350.08,348.18,344.08,336.19,343.39,331.84,319.73,323.28,321.85,333.02,313.35,306.18,299.78,298.35,291.18,289.38,289.38,286.36,291.6,297.46,306.09,305.42,286.68,287.47,282.02,281.86,284.55,279.48,276.21,269.71,267.33,263.05,266.89,272.76,267.74,259.85,273.55,283.57,282.97,279.48,261.97,251.16,241.99,241.07,251.89,237.3,236,238.6,245.04,249.48,261.4,269.39,277.61,279.54,274.47,284.55,280.02,284.78,278.34,273.71,290.83,301.43,309.1,299.33,332.35,350.56,341.29,350.33,330.54,331.27,332.06,333.46,339.49,341.48,341.48,335.62,328.16,327.47,347.61,339.39,338.44,337.55,332.1,336.54,344.47,340.44,346.88,354.8,347.73,331.62,332.16,329.81,328.26,335.87,309.55,308.34,308.34,302.38,298.86,308.09,308.85,308.85,306.79,314.97,310.56,330.7,337.74,342.66,349.06,349.51,348.78,348.78,347,347.92,336.7,347.76,362.07,358.36,361.4,366.57,356.8,343.17,353.6,377.45,394.1,380.53,373.26,382.24,367.74,368.16,364,369.58,375.64,378.88,365.97,366.13,366.13,352.93,350.17,358.1,353.03,355.44,368.38,371.9,375.67,377.29,375.96,369.08,376.31,371.2,362.8,367.4,381.67,375.77,389.57,388.84,393.4,381.86,376.97,389.41,379.1,377.01,369.17,380.11,387.28,389.57,387.95,380.97,372.09,362.99,362.99,369.49,369.11,358.9,359.88,358.07,354.55,352.9,349.95,362.8,359.85,360.32,350.81,349.86,354.2,358.48,358.23,355.72,359.31,356.64,368.09,367.11,361.05,366.03,366.19,368.19,384.11,383.51,398.67,412.05,402.63,401.36,394.83,386.08,413.8,431.53,431.53,433.14,422.77,427.62,426.99,424.14,424.8,428.2,431.97,431.72,444.05,449.7,447.73,444.37,440.63,440.63,439.33,433.46,440.6,431.56,443.39,464.8,456.8,457.44,458.42,461.37,461.37,451.19,445.23,442.66,445.8,436.28,440.5,452.43,452.71,461.47,458.33,449.67,425.12,432.6,438.79,444.21,440.91,463.5,481.86,480.78,484.08,467.27,468.79,461.97,476.94,469.43,460.39,458.64,440.31,450.02,444.28,438.47,436.38,452.46,471.84,468.92,469.39,452.01,457.85,461.21,475.67,478.75,484.49,488.39,488.39,487.19,485.82,470.12,467.9,465.3,456.61,458.55,458.52,438.47,444.88,436.76,434.41,428.77,431.87,433.21,425.25,428.35,438.38,439.11,442.47,433.62,441.8,441.74,444.94,444.5,448.46,450.94,459.88,447.64,447.19,452.65,448.62,426.36,425.37,425.72,427.85,412.65,414.97,416.43,415.57,419.76,429.08,439.3,443.23,445.16,449.54,457.44,454.08,477.89,474.91,488.68,492.77,490.99,471.27,483.89,473.36,474.09,474.09,476.82,478.31,469.58,473.71,475.04,480.78,470.25,463.53,458.93,470.63,468.51,492.04,498.64,497.91,512.97,513.64,508.59,514.84,497.68,511.86,513.95,513.95,521.03,520.81,517.35,514.02,489.6,480.34,473.55,472.57,480.69,479,475.13,481.92,479.7,479.7,487.66,486.43,508.53,532.64,533.78,529.81,552.3,547.51,529.34,534.35,527.24,521.09,529.56,533.4,542.63,535.05,542.02,551.51,589.41,588.46,571.87,590.52,595.18,632.95,632.95,599.87,603.65,633.46,625.31,645.58,643.39,626.51,639.45,666.83,664.41,657.75,672.91,674.31,651.95,638.66,649.98,636.09,636.7,630.03,636.63,638.57,650.36,668.57,666.83,661.15,655.47,659.69,654.08,654.08,661.88,653.69,657.72,645.07,659.21,662.99,667.33,663.65,675.48,659.25,652.33,664.38,633.97,616.3,601.87,600.89,612.88,621.82,626.39,645.04,651,630.03,615.26,627.69,647.29,662.42,657.53,657.66,654.39,665.18,655.34,665.46,689.79,678.81,672.63,697.59,697.11,691.88,691.25,700.57,700.57,701.93,694.74,686.77,682.14,679.38,673.07,708.44,703.3,703.23,723.63,729.37,753.73,753.41,751.76,770.25,786.01,786.01,761.15,746.62,728.96,743.01,736.35,737.49,748.46,752.97,763.91,771.68,771.68,769.39,781.13,797.56,808.66,765.18,771.96,778.78,779.7,697.97,690.29,666.86,708.75,696.64,655.03,641.67,654.84,651.98,623.98,673.01,622.58,576.63,576.88,581.38,566.16,604.35,606.34,612.4,636.85,639.49,671.84,659.37,669.01,653.85,663.24,634.95,642.78,622.36,620.9,611.77,612.05,625.63,625.63,581.57,578.43,571.65,554.23,563.11,564.7,589.72,581.07,597.75,594.93,598.13,590.36,623.88,609.45,615.41,624.1,625.78,664.8,649.92,640.82,625.44,637.96,633.02,640.56,634.73,637.11,650.36,646.88,650.36,678.37,605.84,585.44,581.16,591.06,585.03,580.4,579.45,582.78,591.56,587.82,602.98,587.69,575.9,581.6,576.66,591.44,594.74,615.57,609.04,598.03,591.85,579.73,589.91,535.62,541.48,536.98,540.72,557.41,554.65,553.6,549.32,543.36,543.36,554.11,581.26,580.91,574.56,545.61,548.75,545.07,533.37,542.75,536.25,537.11,537.3,540.25,524.74,512.02,518.84,531.11,534,534,531.4,529.12,519,515.79,519.73,539.36,562.89,563.97,561.34,561.34,544.4,541.9,550.75,565.75,591.44,609.1,609.1,611.7,620.08,604.82,592.29,553.66,548.21,555.91,576.34,571.99,567.08,566.32,573.01,579.77,570.88,582.49,581.03,573.71,584.43,536.63,536.63,545.51,552.05,558.23,545.45,534.63,525.02,534.44,496.8,501.33,482.49,484.84,492.61,480.62,493.75,475.71,466.19,472.76,475.58,493.69,493.05,486.87,489.88,489.63,482.46,491.44,487.28,477.89,468.38,460.07,460.26,461.97,468.6,429.78,402.63,421.34,409.01,474.88,438.44,459.69,458.39,461.31,438.28,435.97,435.97,429.94,438.63,455.38,476.28,480.65,478.24,474.31,477.99,472.44,491.91,490.36,485.35,494.16,494.77,493.53,532.79,548.78,552.3,554.23,525.12,526.29,525.63,514.53,509.1,499.56,499.56,513.26,512.5,505.8,497.15,498.79,512.97,513.57,520.74,528.83,538.5,551.13,548.02,555.03,541.04,559.94,552.14,548.18,548.18,537.46,545.39,571.46,580.62,582.05,581.07,580.62,582.81,602.63,605.93,605.93,605.07,618.43,619.7,628.07,627.75,625.12,632.06,617.86,610.59,604,610.88,593.53,593.12,596.64,588.93,603.46,597.56,600.67,571.08,570.85,579.83,568.19,564.99,580.88,586.33,584.78,597.68,602.7,597.02,513.04,518.65,514.49,510.5,506.95,515.35,513.76,521.76,521.38,524.17,509.86,509.86,499.75,495.56,501.87,516.18,513.95,518.55,518.3,539.64,532.19,542.12,550.4,564.95,601.84,602.92,635.97,637.08,638.88,633.05,646.75,650.02,649.35,690.58,709.13,689.91,710.15,670.98,689.85,698.7,665.87,696.1,692.01,721.79,722.23,713.57,723.53,716.78,699.52,724.61,725.5,733.68,721.98,747.7,737.55,739.3,753.92,730.07,764,740.66,729.69,745.58,725.25,731.78,707.99,716.81,725.37,713.99,745.73,698.48,710.47,732.35,768.98,792.8,792.8,800.03,807.96,841.52,851.98,854.55,849.98,850.49,847.26,872.66,856.68,822.11,828.64,820.93,787.41,804,813.23,821.47,825.34,827.09,827.09,830.64,834.28,824.52,815.06,852.74,901.74,938.82,926.74,893.24,955.22,974.44,966.92,957.47,1011.99,1037.14,1037.14,1009.29,1031.53,1011.07,1022.45,1013.19,1055.22,1068.03,1082.59,1022.26,1041.55,1010.69,943.86,964.13,1022.87,1048.43,1043.67,1077.96,1041.52,1125.63,1125.63,1139.01,1171.27,1172.95,1190.55,1184.74,1198.64,1252.62,1191.63,1180.78,1180.4,1114.24,1134.67,1099.05,1029.94,1074.98,1096.99,1113.45,1069.68,1083.19,1097.94,1117.86,1108.37,1132.92,1132.45,1147.45,1186.14,1171.39,1073.74,1069.36,1024.8,1084.02,1122.11,1105.2,1105.2,1118.36,1123.72,1223.34,1261.69,1267.02,1255.09,1254.8,1250.43,1236.6,1258.93,1242.06,1250.65,1279.67,1281.03,1322.68,1284.05,1208.72,1213.42,1251.16,1234,1241.29,1302.95,1359.4,1302.38,1381.03,1406.98,1367.59,1384.74,1397.27,1384.78,1311.67,1290.55,1353.79,1355.41,1370.63,1370.63,1442.72,1421.66,1426.2,1427.4,1453.12,1554.23,1588.23,1591.18,1436.76,1560.96,1583.29,1576.31,1752.74,1799.08,1857.85,1802.19,1880.49,1957.22,1957.22,2030.38,1858.17,1867.97,2118.62,1988.07,2203.11,2293.05,2064.41,1912.59,1912.59,1880.08,1758.64,1809.39,1866.98,1910.88,1824.9,1889.31,1837.71,1779.04,1679.86,1667.3,1790.52,1756.8,1784.97,1700.76,1639.36,1511.13,1384.24,1591.4,1610.12,1643.55,1733.65,1694.39,1672.95,1709.93,1655.95,1667.02,1738.5,1695.34,1608.56,1697.78,1631.24,1573.64,1573.77,1561.43,1535.65,1522.49,1521.6,1529.84,1464.22,1453.82,1401.36,1390.61,1382.52,1442.15,1442.15,1499.49,1487,1439.93,1447.8,1345.42,1335.78,1317.41,1323.82,1409.99,1472.38,1498.45,1504.54,1504.12,1538.22,1543.8,1623.88,1621.88,1678.72,1712.78,1719.89,1681.8,1651.28,1616.14,1608.09,1577.96,1472.38,1416.52,1363.81,1298.1,1310.21,1284.43,1296.99,1191.18,1196.45,1229.27,1255.72,1319.38,1337.33,1237.2,1187.85,1211.29,1171.58,1012.53,1055.25,1175.23,1181.51,1253.03,1208.21,1175.07,1110.85,1107.61,1117.35,1074.94,959.82,1100.13,1026.83,986.93,986.93,1021.38,1051.79,1095.97,1050.52,1091.28,1019.98,1019.98],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.49,103.4,102.94,102.88,103.01,106.08,106.37,105.77,108.4,108.53,111.77,111.19,111.59,114.21,114.21,117.52,117.63,114.93,114.4,114.4,116.16,121.51,121.39,122.6,123.81,123.06,122.98,122.91,127.28,127.28,126.11,127.6,130.49,131.01,133.25,136.3,136.23,135.18,135.41,134.17,134.87,133.43,134.66,134.54,137.99,137.84,140.3,144.11,144.13,150.21,150.42,149.76,143.98,145.73,145.73,148.5,146.42,137.04,137.58,131.81,133.83,133.84,134.09,134.67,134.48,133.08,132.16,131.1,130.46,131.78,138.12,136.9,140.28,139.99,140.21,134.2,136.52,136.39,140.88,144.66,148.53,148.49,148.78,148.98,159.81,162.58,157.92,159.9,161.96,167.23,165.26,158.91,162.74,162.74,161.37,160.73,163.55,161.94,163.6,164.9,167.98,166.04,165.22,168.13,172.82,170.71,166.5,158.17,165.07,164.45,171.98,174.1,172.97,173.88,169.1,169.71,163.87,167.59,166.4,166.14,162.67,166.07,169.61,174.06,174.06,179.39,182.55,182.21,181.93,185.93,188.89,192.53,198.07,191.28,192.19,201.26,203.78,200.93,198.82,197.97,199.27,201.5,204.82,205.27,202.08,193.99,198.74,193.12,193.58,188.77,188.77,175.1,165.33,167.68,169.19,175.17,176.4,173.13,175.47,171.08,175.72,174.12,176.62,175.8,183.36,181.8,184.07,179.05,179.37,173.16,171.08,174.46,185.81,191.07,190.13,195.51,194.61,190.26,191.58,194.75,193.97,194.28,188.39,186.01,180.87,182.74,188.85,188.93,186.32,185.04,185.95,189.07,190.52,190.26,190.26,187.15,184.44,187.69,183.83,194.69,194.19,196.05,202.16,203.32,206.1,200.8,200.17,196.19,187.95,184.68,184.82,182.53,181.8,182.6,182.83,186.37,190.05,190.22,191.05,183.59,190.36,189.83,190.41,190.35,187.69,190.44,192.53,188.34,184.74,180.42,180.59,174.43,174.61,171.77,171.35,177.48,171.88,160.2,163.86,162.09,163.84,162.95,162.2,162.2,168.84,165.26,166.65,167.29,168.66,165.28,170.13,167.34,167.34,168.92,169.6,169.99,164.64,165.34,164.1,163.38,162.58,167.7,166.62,168.7,176.08,182.56,181.49,180.88,183.86,181.41,177.25,176.11,177.55,174.09,174.09,169.86,166.83,168.82,166.68,171.59,169.83,168.43,169.48,180.09,178.63,179.23,180.92,179.99,179.99,182.04,185.85,184.46,187.38,188.2,188.86,185.17,180.75,183.54,187.11,185.13,189.67,186.96,184.02,178.34,178.78,184.69,168.75,166.18,169.02,173.27,172.54,178.84,179.6,179.6,179.21,178.43,185.32,188.46,191.34,187.9,183.65,177.16,179.4,178.45,175.7,177.89,176.18,175.14,184.96,183,174.86,174.3,172.03,167.86,166.25,169.45,165.47,161.42,162.84,149.45,138,142.47,142.47,135.16,143.22,153.61,163.66,160.22,155.06,163.12,161.1,157.43,160.78,155.89,154.01,157.04,160.64,155.37,151.7,151.75,150.26,152.83,157.43,157.33,160.56,161.22,152.28,157.44,162.08,161.65,164.27,163.29,161.17,156.3,152.13,153.36,152.32,148.19,152.3,147.22,149.4,148.74,149.28,149.28,151.91,156.17,152.43,156.22,158.85,155.85,171.04,169.21,170.05,177.78,183.5,184.57,191.5,191.74,198.52,188.73,193.91,186.03,178.6,178.27,183.08,184.42,187.33,183.59,179.37,166.41,166.41,165.5,165.36,170.51,172.63,170.75,169.54,170.7,166.01,172.75,173.37,171.43,167.87,162.31,159.22,165.28,164.16,159.09,155.34,159.6,161.05,187.12,186.39,183.08,203.2,198.25,188.68,190.31,190.8,186.1,181.31,179.58,163.54,165.12,172.32,172.18,171.36,172.82,170.92,166.95,163.28,162.29,161.49,161.49,154.68,150.29,150.4,140.92,152.84,149.59,155.54,154.96,158.03,157.84,152.55,160.07,159.71,160.12,160.43,161.13,165.73,164.63,141.74,166.33,161.15,157.82,150.87,140.23,134.13,140.69,137.52,135.03,138.53,138.97,148.07,145.49,141.28,139.19,139.69,157.46,154.44,168.55,177.14,179.26,176.61,180.58,184.3,185.44,182.76,182.58,186.38,188.12,187.64,177.34,181.33,184.15,186.53,189.67,189.22,186.02,181.04,181.04,174.43,185.22,184.11,186.23,182.64,187.62,191.91,192.56,192.56,194.36,191.63,195.48,196.34,196.25,201.71,195.78,186.52,180.42,178.25,168.83,171.18,158.13,158.13,174.57,169.23,178.73,178.16,166.02,160.79,170.07,179.31,179.52,181.23,184.67,185.9,179.01,184.38,185.25,185.93,161.81,161.81,160.02,153.96,156.05,159.02,158.66,159.24,165.29,164.36,167.14,167.5,172.03,169.82,164.62,163.7,167.47,166.92,164.97,162.62,164.82,164.82,163.62,161.97,155.9,157.77,159.94,159.45,168.49,171.24,157.81,152.76,148.04,147.88,148.07,152.11,155.74,151.69,154.69,155.22,147.45,144.27,143.19,146.47,146.69,141.61,139.41,143.35,147.13,149.15,149.82,154.81,153.04,156.22,143.35,147.19,146.25,145.78,147.78,143.69,143.31,142.6,146.34,145.2,146.28,146.28,140.66,141.27,138.47,132.56,125.88,129.27,127.78,125.27,130.67,136.53,136.69,132.26,131.07,129.54,128.22,121.53,124.36,124.17,122.23,112.97,109.94,109.79,103.17,104.65,102.05,102.05,101.02,101.64,100.76,99.12,95.81,103.64,105.24,110.25,109.48,113.96,116.22,112.02,114.51,115.05,120.47,120.31,121.22,117.57,118.77,119.72,117.64,117.38,119.29,119.63,121.61,120.21,125.75,125.75,124.79,123.31,123.16,127.9,127.73,131.2,135.71,135.11,136.43,135.73,138.21,136.87,139.28,141.8,122.49,122.08,126.22,129.69,129.34,125.19,125.45,122.23,123.53,124.96,127.57,125.81,122.6,125.8,117.57,115.44,117.74,121.43,120.91,118.22,118.92,113.17,115.1,114.6,115.41,118.69,120.78,120.78,120.46,118.14,122.9,121.76,124.08,126.09,132.28,131.62,131.26,129.98,131.04,130.35,132.01,128.81,129.14,119.49,122.43,129.85,129.62,128.95,130.99,130.16,124.75,123.89,127.26,128.51,130.9,131.02,132.7,137.56,138.06,139.05,140.24,137.55,135.71,136.82,136.34,160.43,175.66,175.43,169.28,168.63,168.59,167.72,169.95,169.82,174.83,179.63,180.48,184.74,187.33,185.28,187.02,188.53,187.36,192.46,188.55,189.95,178.29,180.05,176.08,177.35,177.35,176.63,179.27,179.98,178.28,176.86,179.81,181.76,186.75,188.81,192.55,191.86,204.23,202.89,210.47,216.3,217.13,224.42,227.65,227.65,230.7,230.4,222,223.95,230.33,237.16,241.72,251.1,263.46,257.68,255.97,280.97,287.97,277.57,274.89,273.29,273.29,292.93,304.9,306.32,302.37,298.73,303.48,311.02,343.05,348.27,417.56,474.87,393.31,400.94,400.47,412.89,414.55,410.75,430.41,428.28,428.28,459.53,491.12,481.48,482.33,446.35,428.22,416.92,363.49,357.6,398.08,399.1,401.23,387.87,376.6,325.48,345.47,339.52,300.08,292.62,238.26,230.3,193.37,228.93,228.87,232.49,270.34,288.68,282.74,275.35,268.81,280.51,257.79,243.29,256.96,276.36,292,293.81,306.75,306.75,348.47,380.03,390.7,398.93,403.58,399.55,367.62,391.92,377.75,388.2,427.6,411.73,428.54,418.57,375.44,407.49,411.25,418.94,417.58,438.66,434.31,433.3,423.43,430.05,427.82,435.56,432.55,436.6,443.04,437.3,437.3,438.37,439.1,431.38,447,480.78,471.93,472.68,462.73,474.12,508.52,503.57,548.74,520.79,500.69,530.46,525.77,530.94,537.45,535.81,532.29,536.28,514.37,527.83,513.78,540.34,578.06,599.37,647.03,647.03,734.25,744.04,731.2,746.4,826.9,801.42,811.99,827.63,803.34,803.45,879.55,839.59,852.43,809.99,758.57,824.2,790.41,802.52,796.3,765.93,794.97,796.04,794.98,797.42,777.68,759.41,735.75,832.31,867.77,883.68,982.68,1010.22,1005.64,1071.64,1097.42,1078.27,1083.16,1152.66,1198.47,1184.9,1333.83,1271.55,1197.46,1089.4,1119.7,1119.7,883.86,980.41,993.95,997.64,1123.18,1203.85,1182.44,1133.38,1183.49,1202.86,1135.52,1018.09,1037.98,1090.31,1127.41,1121.71,1148.31,1199.57,1111.05,1139.4,1108.08,1138.38,1140.04,1161.67,1183.89,1195.53,1234.74,1201.5,1176.85,1153.19,1129.39,1131.26,1139.69,1125.88,1124.95,1136.72,1086.78,1099.65,1038.65,1072.03,1134.64,1126.82,1172.62,1150.83,1127.57,1098.39,1116.52,1102.14,1093.42,1092.32,1182.04,1302.57,1336.38,1310.52,1396.81,1486.56,1536.4,1536.4,1567.88,1519.27,1565.2,1522.54,1588.28,1603.43,1717.77,1739.51,1617.99,1678.45,1632.74,1712.61,1694.99,1666.94,1755.62,1860.28,1739.45,1713.97,1729.07,1771.33,1771.33,1776.47,1782.63,1859.69,1888.84,1953.35,1967.64,2023.5,2184.26,2355.51,2171.28,2273.66,2286.96,2261.78,2211.35,2211.35,2260.57,2276.37,2261.75,2266.17,2357.6,2363.73,2313.06,2236.16,2124.01,2247.89,2336.16,2287.71,2275.13,2281.13,2311.08,2273.72,2154.23,2172.54,2184.48,2184.48,2131.21,2136.38,2107.55,2091.27,1912.47,1870.56,1986.13,1826.07,1808.08,1922.99,1837.37,1748.39,1663.38,1600.51,1506.96,1802.94,1788.17,1872.59,1856.88,1894.91,1811.78,1878.51,1748.29,1752.86,1793.36,1772.38,1687.02,1714.11,1656.08,1636.22,1701.34,1787.82,1771.28,1771.28,1849.71,1851.23,1795.96,1830.3,1812.15,1878.96,2040.47,1959.93,1977.65,1980.14,1912.82,1924.49,1991.76,1926.37,1952.36,1975.91,1886.35,1858.67,1812.1,1898.93,1833.24,1803,1795.88,1776.07,1799.71,1683.73,1652.03,1578.93,1530.22,1578.53,1543.98,1546.76,1508.19,1570.61,1554.82,1623.23,1618.55,1657.2,1688.57,1673.5,1673.5,1669.97,1619.7,1533.3,1603.45,1619.73,1615.61,1602.73,1633.08,1632.47,1653.35,1604.28,1619.03,1650.43,1668.39,1661.75,1669.46,1757.41,1819.65,1798.37,1843.47,1822.16,1819.33,1814.56,1817.18,1817.18,1765.47,1725.51,1747.35,1758.43,1835.39,1789.45,1748.88,1741.43,1724.36,1729.71,1767.93,1753.99,1737.85,1722.11,1760.22,1725.86,1731.75,1813.04,1839.4,1899.55,1899.73,1902.89,1912.82,1871.25,1910.49,1900.4,1894.59,1933.22,1919.62,1836.64,1781.88,1844.19,1802.65,1820.82,1890.52,1896.39,1903.64,1876.77,1905.57,1956.4,1969.27,1964.91,1960.36,1963.52,1963.52,2015.31,2017.85,2020.5,1970.74,1988.76,1992.75,2023.1,2026.2,2032.9,1954.42,1979.07,2012.69,2017.24,2072.78,2118.2,2081.26,2091.3,2075.7,2075,2091.89,2089.37,2095.16,2124.22,2102.49,2119.75,2156.64,2170.98,2190.36,2256.5,2328.99,2313.36,2317.45,2392.93,2434.9,2743.2,2725.99,2778,2882.87,2981.8,3234.98,3137.04,3249.09,3292.05,3271.12,3112.79,2739.56,2858.54,2846.65,2766.11,2712.5,2823.15,2914.91,2934.64,3043.52,3096.55,2968.5,2987.15,2987.15,2895.93,3043.34,3064.13,2930.94,2903.1,2716.73,2700.78,2815.18,2861.24,2686.83,2722.24,2586.75,2565.6,2612.39,2481.05,2496.17,2408.83,2512.13,2700.4,2856,2856,2928.11,2913.46,2907.36,2864.94,2828.64,3211.4,3077.06,2912.53,2849.84,2748.82,2832.23,2849.04,2960.97,2761.13,2809.45,2809.45,2758.32,2665.02,2666.68,2526.5,2489.29,2458.24,2509.13,2219.22,2265.39,2507.28,2492.64,2424.14,2385.28,2471.41,2428.64,2467.88,2494.65,2421.17,2301.93,2344.11,2469.03,2471.6,2345.69,2293.84,2293.84,2198.96,2045.07,2143.39,2167.75,2329.84,2313.62,2355.17,2246.49,2243.82,2153.59,2206.64,2299.17,2243.84,2128.88,2051.31,2146.39,2249.01,2332.98,2423.42,2465.63,2660.55,2674.28,2713.92,2705.14,2922.48,2943.17,2928.24,2884.37,2903.08,3065.98,2920.93,2799.14,2829.93,2744.89,2612.23,2641.73,2736.54,2636.51,2636.51,2688.14,2752.01,2615.63,2700.16,2690.18,2671.36,2345.88,2359.5,2348.8,2330.73,2416.86,2433.75,2549.84,2337.47,2317.05,2106.83,2141.43,1964.67,1948.61,2059.93,1938.89,2038.57,1899.92,1898.88,1777.03,1806.48,1681.37,1763.38,1894.35,2033.27,2033.27,2029.6,1981.72,2074.41,1883.16,1913.38,1918.25,1942.18,1924.84,1864.8,1732.36,1773.74,1870.99,1711.19,1740.58,1740.58,1903.4,1895.77,1887.61,1973.02,1966.7,1868.28,1834.77,1802.52,1824.92,1824.92,1871.52,1860.81,1963.68,2013.62,1881.77,1871.55,1903.43,1913.65,1927.73,1931.58,1971.6,1987.42,2181.8,2186.11,2155.51,2078.64,2206.8,2255.62,2386.11,2387.13,2413.7,2468.39,2478.32,2314,2332.09,2275.16,2363.68,2301.63,2409.23,2483.83,2461.7,2441.09,2432.04,2382.23,2328,2380.51,2385.68,2377.44,2313.36,2287.1,2229.93,2213.14,2225.59,2169.78,2169.78,2203.59,2278.11,2322.75,2406.42,2444.49,2345.8,2429.95,2439.11,2435.89,2481.83,2479.1,2415.42,2317.37,2210.89,2216.35,2272,2311.11,2153.72,2129.95,1946.47,2003,1933.7,1912.18,1791.25,1790.36,1738.49,1744.43,1780.41,1646.07,1761.38,1768.12,1782.98,1664.45,1721.95,1696.33,1786.03,1803.85,1807.47,1835.01,1827.14,1829.39,1726.28,1728.93,1665.98,1582.55,1536.13,1426.04,1531.48,1573.63,1533.32,1561.19,1500.96,1470.85,1446.92,1347.99,1364.37,1471.09,1471.09,1468.36,1468.84,1452.06,1563.44,1563.44,1564.72,1465.07,1443.95,1397.54,1392.72,1437.77,1347.59,1292.43,1259.1,1266.09,1206.34,1203.45,1106.53,1104.68,1006.56,988.89,988.89,876.07,905.06,978.21,989.13,989.13,868.04,912.53,886.03,907.87,961.75,954.36,989.45,992.18,982.87,982.87,1055.86,1034.1,1021.17,1071.36,1154.31,1155.43,1159.77,1286.96,1428.53,1338.28,1390.95,1456.72,1511.8,1525.54,1563.92,1580.38,1616.35,1664.78,1581.02,1562.96,1680.27,1720.34,1622.38,1672.72,1672.72,1584.88,1612.9,1622.62,1580.94,1667.26,1651.85,1628.24,1532.92,1588.25,1556.29,1507.31,1461.46,1388.54,1392.72,1401.07,1471.57,1449.01,1478.56,1446.44,1471.49,1586.56,1534.93,1543.52,1528.99,1540.23,1519.19,1556.85,1568.09,1665.9,1564,1546.41,1489.72,1486.03,1486.03,1481.61,1499.92,1449.73,1492.77,1485.55,1501.93,1480.01,1450.13,1308.81,1325.59,1305.27,1290.18,1234.61,1286.32,1319.41,1299.49,1287.29,1289.69,1294.43,1365.58,1379.47,1358.27,1353.37,1381.8,1348.88,1335.79,1337.15,1396.09,1420.42,1446.52,1516.62,1491.73,1468.68,1481.29,1551.15,1551.15,1615.31,1637.55,1666.38,1718.17,1747.4,1777.11,1803.29,1885.92,1962.53,2006.13,2077.44,2062.02,2054.87,2092.13,2092.13,2203.83,2083.46,2124.81,2060.49,1935.63,2009.18,2057.6,2067.72,2102.01,2246.95,2246.95,2268.31,2220.61,2203.67,2164.96,2166.41,2184.07,2231.53,2259.48,2331.75,2355.51,2338.81,2111.08,2087.96,2160.55,2130.19,2122.72,2053.35,2139.51,2147.46,2096.39,2040.5,2082.33,2038.49,2019.14,2005.09,1944.78,1970.07,1948.47,1925.27,1870.66,1811.56,1760.33,1730.38,1857.17,1872.51,1901.98,1847.22,1915.87,1917.72,2065.15,2062.9,2072.38,1967.43,1967.43,2059.61,2022.91,2019.46,1995.45,2196.84,2147.86,2178.53,2216.6,2203.35,2130.19,2139.99,2108.59,2053.27,1966.38,1983.32,1960.28,1931.21,1978.43,2009.26,2020.34,1979.63,2097.11,2088.2,2092.05,2085.14,2116.86,2111.8,2078.72,2016.49,2038.97,2046.44,1948.72,1767.48,1702.28,1703,1738.65,1705.73,1652.25,1664.61,1584.8,1612.74,1651.45,1754.63,1766.27,1760.73,1784.1,1783.54,1686.13,1723.63,1796.39,1906.4,1950,1875.72,1881.42,1891.86,1936.83,1880.7,1880.7,1890.66,1895.72,1981.16,1960.44,1927.84,1917.8,1891.7,1916.92,1922.14,1948.39,1958.03,1925.11,1903.19,1921.49,2015.93,2035.6,2024.2,2065.47,1984.53,2043.63,2027.89,2027.89,2060.57,2099.36,2033.03,1995.29,1994.81,1914.75,1910.57,1907.04,1930.81,1886.72,1878.53,1824.57,1757.68,1757.68,1765.87,1730.86,1701.39,1703.88,1676.66,1679.39,1668.87,1466.52,1471.49,1533.16,1538.46,1503.93,1516.54,1508.91,1453.91,1486.35,1506.26,1522.16,1554.36,1510.68,1477.68,1515.34,1609.61,1605.59,1605.59,1555.89,1564,1585.2,1541.52,1601.18,1603.83,1622.38,1621.09,1627.19,1510.76,1451.34,1417.61,1434.56,1407.98,1427.49,1425.64,1360.92,1304.87,1313.46,1395.61,1375.7,1410.55,1387.74,1371.76,1386.22,1426.69,1444.03,1411.59,1411.59,1407.01,1338.04,1352.09,1374.01,1324.14,1389.03,1420.34,1379.23,1402.03,1373.53,1296.68,1261.59,1248.26,1203.93,1180.81,1140.66,1161.78,1301.9,1366.54,1351.37,1558.22,1471.73,1445.32,1445.48,1454.95,1483.62,1427.81,1403,1380.92,1352.81,1380.27,1425.72,1397.14,1403.96,1425,1404.84,1498.39,1446.28,1395.13,1439.29,1439.29,1419.3,1414.8,1435.68,1429.98,1415.6,1403.4,1405.25,1428.85,1425.16,1395.53,1370.4,1423.63,1465.23,1429.42,1505.14,1484.42,1484.42,1458,1469.57,1466.11,1504.42,1576.85,1585.28,1588.97,1685.17,1857.01,1978.51,1978.51,2019.7,2031.1,2106.5,2113.97,1935.47,1993.28,2028.69,2060.17,1995.45,2001.31,1920.77,2019.62,1978.43,1734.4,1768.6,1764.99,1863.76,1787.63,1863.52,1741.38,1667.59,1597,1611.13,1539.83,1596.68,1606,1585.84,1668.87,1617.08,1719.54,1735.44,1788.44,1775.43,1792.85,1691.6,1769.17,1712.07,1679.95,1652.17,1656.42,1719.3,1719.3,1691.11,1761.86,1848.26,1692.16,1736.64,1816.14,1831.88,1845.37,1849.22,1821.04,1829.79,1824.41,1958.67,1913.14,2007.49,2041.78,2063.87,2041.38,2091.49,2100.88,2071.9,1999.63,1932.49,2008.14,1933.86,1963.33,1935.63,1917.32,1748.93,1759.85,1763.14,1777.28,1773.74,1772.22,1757.36,1750.29,1715.6,2091.65,2161.59,2107.95,2083.94,2068.12,2006.29,1999.3,1950,2019.06,2316.89,2384.18,2579.39,2810.49,2637.77,2651.82,2498.77,2575.37,2720.07,2778.37,2746.49,2727.3,2831.05,2718.87,2715.98,2673.1,2673.1,2771.63,2867.43,2821.9,2874.17,2967,3125.43,3130.01,3219.94,3410.89,3357.33,3502.92,3718.04,3853.27,3534.23,3502.44,3381.1,3457.71,3712.1,3712.1,3646.65,3466.22,3351.79,3242.83,3045.61,3295.82,3300.72,3166.7,3171.36,3171.36,3169.75,3238.57,3182.76,3438.6,3322.97,3424.79,3424.79,3405.27,3333.32,3311.4,3264.83,3189.11,3196.65,3124.46,3214.24,3248.93,3080.94,3149.44,3036.7,3005.78,2903.8,2816.35,2637.85,2702.17,2858.19,2857.39,2857.39,2843.5,2895.29,2845.82,2712.53,2654.15,2431.48,2335.12,2264.05,2352.62,2285.73,2184.48,2241.17,2115.5,2109.23,1783.86,1851.55,1992.16,1932.66,2007.33,1911.22,1809.23,1893.95,1897.16,1997.14,2235.47,2313.76,2184.64,2193.23,2116.3,2081.05,2155.73,2270.56,2146.25,1922.62,1873.31,1781.53,2185.76,2026.77,2026.04,2026.37,2040.5,1939.64,1938.2,1938.2,1826.82,1910.89,2013.44,2083.86,2288.14,2295.61,2344.99,2265.74,2252.57,2306.29,2250.48,2211.05,2218.04,2287.1,2395.02,2556.58,2682.58,2791.86,2752.84,2810.33,2746.98,2760.87,2686.99,2738.54,2724.89,2724.89,2914,2865.9,2878.19,2782.07,2751.79,2764.48,2666.35,2286.14,2369.97,2477.89,2618.5,2621.23,2562.45,2612.23,2642.91,2540.28,2586.05,2586.05,2586.94,2799.89,2733.97,2630.22,2616.01,2598.74,2550.8,2414.69,2534.66,2532.25,2532.25,2360.33,2391.41,2375.91,2488.25,2517.48,2544.7,2495.56,2583,2564.86,2647.08,2637.77,2666.84,2670.45,2451.55,2537.96,2614.48,2579.23,2561.88,2475.4,2430.11,2483.35,2479.02,2568.87,2587.82,2647.08,2722.4,2736.94,2725.21,2694.7,2654.39,2691.33,2644.35,2600.91,2570.48,2730.27,2783.19,2823.9,2807.28,2778.21,2680.97,2680.97,2644.75,2682.74,2718.39,2817.24,2781.58,2786.16,2792.75,2961.54,3179.39,3292.61,3385.6,3419.65,3347.3,3421.33,3486.7,3419.57,3555.59,3399.81,3536.4,3558.97,3571.09,3689.45,3501.07,3451.53,3639.59,3477.7,3522.67,3497.38,3320.32,3500.27,3446.79,3494.25,3442.85,3527.65,3592.85,3554.07,3524.92,3605.3,3482.76,3632.92,3698.21,3705.92,3533.99,3666.17,3761,3567.4,3710.41,3580.65,3449.04,3575.19,3530.14,3457.71,3227.97,3246.92,3283.62,3222.03,3244.03,3173.69,3140.44,3354.76,3367.77,3425.43,3425.43,3454.26,3454.02,3446.79,3587.31,3649.87,3653.64,3529.82,3574.71,3625.13,3588.52,3685.44,3816.73,3933.73,3752.09,3881.45,3864.03,3924.49,3899.04,3897.75,3897.75,3815.77,3690.9,3649.06,3611.24,3517.69,3626.9,3476.66,3464.21,3499.46,3573.42,3605.14,3591.01,3526.77,3521.71,3513.12,3513.12,3366.57,3464.45,3608.35,3605.94,3494.65,3460.12,3464.61,3344.97,3456.18,3387.13,3388.33,3260.25,3189.59,3301.2,3351.07,3414.43,3439,3349.06,3352.03,3352.03,3297.35,3302.89,3306.02,3306.91,3210.63,3287.31,3351.71,3280.89,3232.15,3238.65,3151.2,3259.69,3256.56,3185.73,3201.39,3205.89,3274.79,3171.92,3141.33,3176.34,3206.13,3154.02,3053.8,2954.71,3058.22,3075.72,3099.17,2988.04,2905.49,2852.89,2985.14,3061.51,2895.53,2895.53,2833.14,2783.59,2756.29,2775.32,2802.06,2829.93,2924.52,3147.35,3122.86,3216.97,3151.77,3102.94,3111.7,3000.96,3021.68,3040.71,3019.43,2993.58,3064.48,3138.28,3151.85,3126.63,3201.79,3306.67,3439.64,3573.34,3480.59,3575.51,3559.69,3390.58,3292.21,3244.99,3350.59,3355.33,3420.85,3420.85,3481.72,3536.08,3550.05,3499.38,3339.51,3402.62,3402.3,3360.14,3139.72,3283.86,3185.33,3064.16,3205.17,3263.62,3301.53,3249.41,3182.92,3215.93,3215.93,3252.54,3064.32,3015.5,3012.21,3049.06,3307.07,3377.41,3415.15,3159.4,3159.4,3370.74,3235.28,3164.29,3264.59,3274.3,3169.91,3181.32,3167.51,3140.2,3058.14,2967.64,3042.8,3003.29,2567.1,2513.62,2483.03,2468.74,2395.5,2480.06,2499.01,2586.3,2628.61,2582.04,2565.82,2638.49,2656.96,2672.46,2629.9,2729.87,2748.42,2724.57,2705.06,2819.49,2771.39,2913.76,2802.06,2812.5,2776.93,2849.12,2800.46,2954.63,2859.4,2866.78,3022.24,2843.25,2843.25,2956.32,2953.51,2919.38,2934.48,2882.52,2863.33,2875.37,2940.58,2925.08,3013.65,3042.56,3052.36,3034.85,2988.04,2870.32,2833.3,2849.12,2843.5,2975.83,3041.19,3056.85,3033.81,3011.24,3073.07,3035.57,3013.09,2948.29,2910.39,2848.39,2955.51,3000.88,3103.35,3007.87,2988.92,3144.7,3271.9,3245.88,3238.49,3210.47,3242.67,3199.95,3093.07,2759.82,2876.5,3035.73,3049.63,3138.44,3191.52,3133.46,3049.3,3052.28,3081.26,3006.5,2776.93,3095.24,3088.97,3052.52,3052.52,3211.99,3322.24,3408.4,3409.45,3410.81,3297.51,3297.51],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1872.84]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
