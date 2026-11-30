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
  "updatedAt": "2026-11-30T23:41:15.721Z",
  "checkedAt": "2026-11-30T23:41:15.721Z",
  "checkedCount": 37,
  "source": "live",
  "sourceNote": "미래에셋증권 홈페이지 ELS/DLS 캘린더 (청약 진행중)",
  "sourceNoteEn": "Mirae Asset Securities ELS/DLS calendar — currently on offer",
  "products": [
    {
      "code": "KR6MD00095Y3",
      "name": "미래에셋증권(ELS)38306e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "AMD"
      ],
      "couponRate": 27,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095X5",
      "name": "미래에셋증권(ELS)38305e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "테슬라"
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095W7",
      "name": "미래에셋증권(ELS)38304e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "엔비디아",
        "AMD"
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-80-80-75-70 , KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095T3",
      "name": "미래에셋증권(ELS)38302e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 20.6,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-80-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095Q9",
      "name": "미래에셋증권(ELS)38299",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 20.4,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85-80-80-80-75-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095V9",
      "name": "미래에셋증권(ELS)38303e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 19.2,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095P1",
      "name": "미래에셋증권(ELS)38298",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "SK하이닉스"
      ],
      "couponRate": 18.5,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-80-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095N6",
      "name": "미래에셋증권(ELS)38297",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "S&P500",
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
      "knockIn": 30,
      "principalProtection": 0,
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095M8",
      "name": "미래에셋증권(ELS)38296",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 14,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095S5",
      "name": "미래에셋증권(ELS)38301e",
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095L0",
      "name": "미래에셋증권(ELS)38295",
      "type": "ELS",
      "shape": "월지급식",
      "underlyings": [
        "EuroStoxx50",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 12.81,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65(월지급배리어:60), KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095K2",
      "name": "미래에셋증권(ELS)38294",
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095J4",
      "name": "미래에셋증권(ELS)38293",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095R7",
      "name": "미래에셋증권(ELS)38300e",
      "type": "ELS",
      "shape": "스텝다운 노낙인",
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-75-75-70-65-60, KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095H8",
      "name": "미래에셋증권(ELS)38292",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 10.1,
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
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095G0",
      "name": "미래에셋증권(ELS)38291",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "S&P500"
      ],
      "couponRate": 9.2,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095F2",
      "name": "미래에셋증권(ELS)38290",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 8,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00095Z0",
      "name": "미래에셋증권(ELB)4124",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 7.11,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "15",
      "status": "진행중",
      "offerStart": "2026-11-25",
      "offerEnd": "2026-12-02",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-80-80-80-80(월지급배리어:75), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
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
      "riskGrade": null,
      "riskLabel": null,
      "riskCode": "15",
      "status": "진행중",
      "offerStart": "2026-11-30",
      "offerEnd": "2026-12-09",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), KI -, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    }
  ],
  "history": {"updatedAt":"2026-11-30T23:41:17.214Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130],"series":{"AMD":[null,100,101.67,103.46,112.63,113.95,123.24,123.24,127.29,125.63,125.74,129.44,127.06,130.51,137.19,136.71,138.26,138.02,138.02,143.86,137.66,138.14,135.16,135.16,136.23,136.23,133.97,134.92,136.95,136.35,133.49,128.25,126.1,126.1,117.04,117.76,116.45,116.21,118.12,124.43,123.36,125.39,127.18,126.46,123.6,143.74,146.36,145.89,162.46,158.4,161.62,159.95,161.86,160.79,158.05,158.52,154.59,156.5,156.5,166.87,170.2,170.68,168.3,181.17,172.35,178.31,165.67,155.3,155.42,155.54,157.57,158.88,165.79,170.2,168.06,166.63,162.69,160.79,171.63,164.72,168.06,164.36,163.29,163.29,163.17,163.41,167.46,173.42,174.49,168.77,168.89,158.16,161.14,156.14,156.14,152.09,146.72,146.72,152.44,154.35,153.04,156.26,154.95,156.5,160.79,159.83,162.34,158.52,162.34,123,123.84,120.38,121.45,119.67,121.33,128.61,131.94,134.21,136.11,151.97,133.49,134.45,136,131.59,129.8,129.8,130.87,131.11,131.11,132.54,133.37,130.27,129.92,133.97,143.38,147.56,153.75,146.36,144.1,142.55,140.29,137.07,136.35,142.19,150.66,166.63,171.39,168.89,167.82,159.71,157.69,150.18,148.75,144.82,144.82,157.21,155.18,159.24,164.6,165.55,170.32,161.26,165.91,164.48,160.67,161.5,164.48,165.44,168.77,168.18,175.92,168.3,166.27,162.22,163.41,159.36,157.81,156.38,160.07,156.26,152.92,144.46,145.77,152.09,155.18,150.54,147.08,147.44,143.62,145.05,148.75,148.99,148.15,145.77,144.82,151.01,154.95,157.21,157.21,153.99,153.28,150.54,146.01,149.58,146.6,145.65,146.13,149.23,155.9,156.38,163.77,159.83,158.52,150.3,148.39,151.85,151.85,151.97,151.49,159.95,158.64,159,157.69,160.55,163.29,165.44,169.25,169.49,169.96,168.77,167.7,166.27,164.6,168.06,169.85,146.96,143.15,141.12,129.8,130.99,128.72,129.32,132.54,142.19,143.62,139.57,132.54,134.21,132.18,132.54,131.94,134.09,135.64,135.16,135.88,135.52,135.52,135.64,137.66,133.13,129.08,129.8,127.89,119.55,118.12,119.19,119.67,118.47,121.1,118,120.5,120.74,122.65,130.87,130.51,130.87,129.8,125.63,125.63,124.67,125.51,125.74,122.53,130.87,137.66,144.46,141.6,146.36,140.88,142.55,144.7,143.27,143.27,141.95,145.17,148.63,150.06,150.77,154.23,151.49,147.91,154.35,158.76,153.4,163.77,157.93,148.39,137.9,138.86,138.26,133.73,134.8,139.21,140.41,145.41,145.29,140.88,140.88,143.27,139.69,141.12,143.86,148.03,149.34,144.34,141.84,140.76,141.95,140.17,145.89,142.67,139.45,137.31,138.74,135.4,136.59,136.71,136.23,132.42,134.21,130.04,126.7,124.43,119.19,116.92,119.79,119.79,113.59,113.83,116.45,119.43,114.54,113.59,118.95,117.04,120.14,118.36,120.26,125.39,123.48,120.5,119.07,119.67,120.26,115.73,131.59,132.42,129.68,132.66,130.75,130.27,134.45,138.14,138.38,142.43,144.58,142.43,145.77,148.39,152.8,152.8,154.95,154.83,154.71,156.14,159.83,161.38,161.38,159.24,164.72,163.65,171.63,177,177,186.77,177.47,181.76,187.49,188.92,194.52,193.68,194.76,203.93,198.93,196.9,186.53,188.32,180.1,184.74,178.43,182.48,178.67,180.69,178.78,178.78,184.74,194.99,197.97,197.26,193.92,197.38,193.92,197.62,201.07,200.83,199.17,196.66,198.57,192.97,191.3,218.71,225.74,231.47,218.47,220.26,223.96,220.38,231.59,233.13,233.37,227.65,227.18,235.16,238.62,234.8,230.39,235.64,238.14,243.15,249.11,265.67,285.82,301.07,298.57,300.36,296.66,300,300,334.45,339.81,331.82,326.34,356.26,358.76,383.91,363.29,389.99,386.53,380.57,371.99,371.63,369.73,388.68,388.2,383.67,388.44,368.18,374.49,345.89,338.86,331.11,325.98,315.38,324.67,297.97,301.55,313.95,312.99,335.88,325.39,317.28,282,298.33,299.05,271.63,229.68,210.13,200.83,205.01,217.04,241,241.12,237.19,246.48,260.31,252.68,250.66,226.82,233.73,248.03,256.14,246.25,227.77,228.96,223.24,223.24,230.99,239.33,250.89,254.35,255.42,253.87,282.6,251.73,251.73,253.87,231.94,238.26,238.14,244.1,236.71,237.19,224.43,232.42,216.45,213.83,201.79,198.45,198.45,213.35,208.46,212.4,220.02,224.43,203.22,226.46,245.17,247.32,240.64,235.28,241.6,241.12,242.91,235.16,241.36,247.56,247.56,235.52,236,248.51,261.38,240.52,229.44,275.21,290.94,292.13,287.6,277.83,277.23,270.2,274.73,273.66,271.99,272.35,275.69,282.24,282.24,285.46,285.46,285.1,290.35,294.52,288.56,279.86,280.45,282.24,278.55,280.1,267.1,263.17,262.34,273.66,279.98,278.67,271.99,277.59,277.12,309.89,306.32,332.42,314.3,309.54,306.2,296.66,298.69,304.17,314.18,318.83,345.89,346.72,345.41,340.05,324.67,331.7,331.23,331.94,325.74,332.9,327.65,329.92,329.92,335.88,333.37,339.21,329.68,332.3,330.04,329.32,319.55,337.19,336.35,326.82,317.76,322.88,324.31,333.25,312.75,325.63,328.72,333.85,327.77,318,325.98,326.7,314.18,315.14,315.14,346.25,334.8,334.09,326.7,328.72,352.44,351.61,379.26,386.29,396.07,386.29,383.55,374.14,361.86,348.03,362.93,363.53,357.69,346.84,348.75,343.98,356.62,366.39,361.98,371.87,372.35,371.75,371.75,375.45,381.88,395.11,402.74,394.04,395.83,409.89,403.46,400.48,393.33,387.49,391.54,399.17,406.56,401.31,405.48,399.05,403.69,362.93,355.9,350.89,333.61,343.98,347.91,404.29,407.51,386.53,382.72,360.43,353.64,371.63,375.21,366.15,377.83,380.21,352.09,360.91,359.95,366.87,374.85,374.85,374.85,368.3,368.89,375.45,364.24,363.53,360.31,354.71,360.07,365.79,367.46,369.37,362.57,361.03,358.16,365.2,351.85,352.09,351.25,342.31,345.53,342.79,337.43,341.84,345.77,344.82,336.47,339.21,338.26,354.59,363.89,366.15,367.22,371.16,369.13,381.76,375.57,373.78,378.07,389.87,401.55,393.68,394.87,404.41,415.85,432.54,430.87,428.25,432.42,432.54,432.78,437.54,447.2,457.09,459.59,475.33,492.13,488.44,471.04,466.63,474.26,464.72,469.73,469.73,466.63,461.62,463.65,473.06,472.23,472.35,464,470.08,470.44,507.63,490.46,504.77,509.77,504.17,510.49,526.22,541.84,554.71,554.71,555.78,550.42,542.55,546.6,585.22,579.26,576.76,575.09,570.08,583.67,574.14,581.05,574.61,578.67,593.21,607.03,607.03,608.46,612.99,616.33,600.12,587.13,602.26,566.27,581.41,560.19,572.35,589.39,594.04,587.84,592.73,622.88,641.24,642.31,649.94,659.24,659.24,678.07,702.03,682.6,635.04,585.46,566.98,566.03,524.55,542.07,565.67,557.21,597.26,573.42,579.14,515.73,540.88,544.7,464.96,523.24,461.38,499.17,466.27,474.61,472.11,496.31,550.89,531.94,566.15,555.18,570.44,542.07,520.38,530.27,507.63,566.39,566.87,581.53,576.64,576.64,607.15,654.71,655.42,678.78,674.61,679.02,630.75,666.51,666.27,669.61,673.3,661.62,639.57,624.43,594.52,626.46,622.05,621.69,619.19,633.97,664.36,640.76,621.93,649.7,646.01,650.66,661.14,672.11,651.37,657.57,657.57,633.97,628.61,616.69,641.24,639.21,638.14,628.49,627.29,632.9,631.35,672.11,684.62,629.68,637.66,651.73,649.11,650.18,644.1,646.36,652.68,643.5,624.43,618.95,597.14,599.28,627.06,626.7,623.84,623.84,636.47,630.87,636.83,682.48,666.03,638.74,652.2,659.59,654.59,656.02,684.86,679.38,736.47,710.01,827.18,822.05,805.84,906.91,932.06,922.88,925.74,1013.59,1016.81,1033.49,1011.32,980.21,916.33,984.62,975.45,969.01,982.36,973.3,966.51,986.53,998.93,990.23,1029.2,1025.27,998.81,1019.67,1082.48,1098.69,1075.33,983.79,977.47,977.47,937.9,976.28,941.36,909.89,928.49,940.76,913.71,912.4,893.09,928.96,926.1,890.7,903.69,930.39,947.32,974.61,977.23,1011.44,974.97,1026.82,1006.91,1033.25,1031.11,990.46,1004.65,1016.45,1003.69,990.82,991.3,977.35,972.11,943.98,946.6,976.88,980.1,940.17,910.61,929.92,897.38,890.35,912.75,969.61,989.27,1023.6,990.7,929.56,968.77,975.45,970.56,997.97,993.56,983.79,1019.55,1008.82,1016.81,1013.95,1033.49,1033.49,1039.21,1104.41,1104.05,1117.28,1100.24,1120.86,1121.22,1107.51,1070.68,1092.49,1092.37,1129.68,1157.57,1154.35,1154.23,1143.27,1111.2,1110.37,1091.18,1094.28,1094.28,1091.78,1080.1,1100,1093.09,1100.12,1105.72,1076.64,1134.21,1127.29,1159.12,1136.59,1093.92,1082.12,1051.37,1051.37,1066.15,1057.81,1090.94,1105.96,1121.93,1128.84,1058.88,1043.15,1020.74,1044.82,1059.12,1047.56,1046.96,1047.68,1090.23,1083.55,1100.72,1104.41,1117.64,1117.64,1090.11,1071.99,1056.5,1067.7,1017.52,1010.01,1036.23,982.36,1007.27,1029.68,1002.74,963.77,926.7,935.88,881.53,936,923.96,968.18,966.03,983.31,986.29,984.86,931.11,942.31,957.09,934.21,911.56,908.46,922.65,919.43,905.84,935.64,966.51,966.51,970.56,970.68,979.74,993.44,986.41,936.59,955.78,936.23,989.39,979.14,966.75,944.82,972.71,942.31,986.41,1018,1015.61,1001.43,1000.12,972.82,936.23,936.95,927.65,928.37,939.33,905.72,915.73,889.63,871.16,889.03,889.75,887.25,908.58,930.39,919.79,923,928.01,933.73,934.68,954.47,954.47,963.17,977,956.85,972.35,969.61,964.12,953.04,972.11,969.13,971.99,959.12,954.83,1007.87,1008.94,984.39,996.19,999.05,1026.22,1020.5,1037.9,1066.98,1119.55,1112.16,1128.72,1128.72,1125.98,1079.14,1069.61,1083.43,1082.36,1075.8,1061.38,1036.11,1023.72,1031.94,1038.26,1065.67,1087.13,1098.33,1094.4,1084.98,1167.22,1227.06,1265.67,1294.76,1341.6,1415.61,1339.09,1312.4,1282.24,1269.13,1283.43,1269.37,1317.64,1281.05,1282,1232.9,1236,1247.32,1296.42,1283.08,1290.82,1278.55,1327.77,1326.82,1319.67,1310.97,1301.55,1310.13,1310.13,1300.95,1265.43,1265.2,1253.87,1249.11,1260.19,1258.64,1266.03,1238.14,1210.37,1225.51,1244.1,1265.2,1261.03,1289.15,1210.01,1196.07,1226.46,1221.1,1195.95,1213.47,1235.28,1268.77,1252.2,1247.68,1251.97,1301.07,1334.8,1336.35,1387.72,1386.53,1387.25,1422.29,1428.13,1458.4,1465.2,1457.45,1444.1,1433.02,1492.61,1521.22,1555.78,1638.86,1625.03,1789.75,1774.97,1667.1,1740.29,1762.69,1746.01,1817.04,1803.81,1847.68,1852.32,1817.88,1786.89,1880.81,1880.81,1845.17,1929.8,1887.6,1777.23,1795.95,1716.45,1657.45,1726.46,1731.11,1646.01,1651.37,1594.76,1616.21,1746.13,1652.44,1641.84,1618.59,1719.31,1714.9,1741.84,1741.84,1839.81,1825.39,1767.1,1730.04,1715.14,1790.7,1721.33,1622.77,1623.72,1573.3,1573.3,1636.59,1638.5,1582.12,1631.47,1631.47,1572.47,1528.84,1452.8,1416.09,1388.92,1324.55,1319.55,1222.88,1254.35,1361.74,1391.9,1463.17,1431.23,1473.18,1474.02,1528.37,1583.43,1499.05,1348.99,1361.98,1447.79,1402.74,1339.33,1356.73,1356.73,1378.43,1308.22,1389.87,1442.91,1470.08,1356.73,1409.77,1334.68,1292.13,1227.06,1257.81,1323.6,1268.89,1243.03,1218.71,1303.1,1375.09,1331.23,1352.32,1381.64,1368.06,1357.81,1436.59,1426.34,1433.13,1468.77,1420.98,1303.22,1289.51,1317.4,1273.18,1235.64,1236.23,1203.81,1160.55,1133.49,1164.96,1109.18,1109.18,1119.07,1155.3,1120.62,1070.92,1050.54,1080.93,1015.02,1012.04,1068.41,1019.31,1070.8,1086.17,1184.98,1118.83,1136.35,1029.32,1057.57,1047.91,1037.66,1133.73,1123.24,1221.33,1147.56,1152.2,1114.42,1133.13,1086.53,1104.29,1177,1218.83,1218.83,1214.06,1206.44,1294.28,1266.98,1259.24,1254.83,1214.54,1177.59,1130.15,1036.83,1036.83,1064.36,977.95,972.23,972.23,998.69,998.21,982.48,1037.9,1026.94,962.81,929.56,911.44,878.07,878.07,896.31,898.09,945.17,945.77,917.16,910.13,923.96,936.83,966.75,970.56,1023.6,1065.91,1085.7,1050.06,1043.38,1016.09,1070.56,1092.61,1125.98,1153.52,1183.43,1169.13,1238.5,1219.43,1192.73,1138.74,1180.57,1169.49,1201.79,1203.93,1194.28,1171.28,1197.14,1143.62,1106.56,1102.38,1105.24,1158.28,1086.77,1054.71,1036.23,1011.56,981.29,956.38,956.38,938.26,948.87,986.65,1018.47,1008.82,918.12,923.12,913.71,911.92,915.02,896.9,887.72,828.37,810.01,790.23,800.6,814.78,764.48,755.18,787.96,809.3,809.77,808.7,696.54,689.03,686.89,689.51,702.5,666.75,690.82,690.35,682.12,688.56,701.07,699.64,732.66,711.92,698.45,739.09,715.85,711.08,698.81,716.45,741.24,751.85,761.02,714.18,816.09,862.57,876.4,910.25,866.51,880.81,876.88,863.65,896.9,910.61,910.61,895.59,872.35,874.73,925.27,923.48,893.68,877.47,837.54,836,839.93,817.52,842.31,853.99,821.57,792.97,779.62,769.84,775.33,806.67,761.14,769.01,769.01,754.11,745.77,772.59,771.99,771.99,763.05,770.68,742.91,762.34,801.43,811.08,823.12,843.86,846.25,846.25,853.28,840.64,807.03,835.16,912.16,890.35,892.85,895.83,898.69,863.53,895.71,1008.82,1052.56,1026.1,997.38,1023.96,1009.42,991.78,971.16,990.82,1024.43,1015.26,954.47,935.64,935.64,915.02,913.11,950.54,930.75,938.86,936.59,933.13,958.76,971.63,967.34,978.67,1017.52,1001.55,985.34,977.47,1042.31,1068.89,1151.37,1166.15,1153.87,1143.38,1163.05,1195.23,1167.46,1151.49,1127.06,1145.29,1166.63,1168.18,1150.89,1142.67,1103.22,1102.15,1102.15,1138.02,1120.74,1100.48,1097.62,1093.56,1071.16,1070.08,1071.99,1074.02,1053.99,1043.74,998.81,1024.31,1042.19,1065.2,1069.01,1071.63,972.82,1032.3,1070.8,1132.78,1133.02,1156.38,1157.33,1135.4,1160.91,1209.54,1236.59,1286.41,1261.26,1287.25,1288.68,1290.46,1434.45,1514.06,1514.06,1493.09,1408.94,1423.96,1404.77,1405.6,1480.69,1404.41,1442.79,1488.92,1539.81,1484.27,1517.64,1480.81,1431.23,1431.23,1417.52,1336.23,1319.43,1311.2,1281.41,1315.73,1313.11,1325.86,1357.69,1380.45,1380.45,1358.16,1352.56,1348.87,1353.75,1326.82,1365.67,1381.64,1381.88,1410.25,1405.6,1387.72,1314.06,1322.41,1318.36,1346.84,1312.16,1324.2,1346.36,1363.53,1401.67,1303.34,1348.63,1380.45,1392.25,1349.58,1316.69,1313.83,1282.12,1334.68,1327.18,1277.59,1244.82,1256.85,1289.87,1259.36,1304.29,1213.35,1218.71,1223,1262.46,1270.44,1260.07,1304.53,1304.53,1320.38,1302.5,1270.44,1264.48,1255.3,1255.18,1283.79,1270.92,1209.65,1220.14,1211.08,1195.95,1145.53,1146.6,1160.67,1143.74,1168.89,1224.79,1225.51,1230.87,1192.85,1240.41,1226.58,1278.19,1274.97,1299.28,1290.94,1296.66,1252.56,1268.89,1253.16,1217.76,1220.5,1213.47,1192.01,1211.8,1144.93,1116.45,1149.34,1146.36,1174.02,1287.72,1285.22,1337.9,1331.94,1352.2,1353.87,1352.68,1413.47,1392.01,1428.84,1406.44,1428.25,1437.66,1448.51,1420.26,1460.19,1460.19,1457.81,1461.86,1454.23,1476.16,1444.1,1446.84,1413.23,1410.97,1392.37,1530.04,1536.59,1602.03,1640.17,1647.08,1644.82,1658.52,1655.54,1670.44,1614.66,1667.58,1663.89,1663.89,1709.3,1741,1773.06,1756.97,1651.73,1612.87,1621.1,1651.73,1742.31,1779.02,1770.44,1764.24,1746.84,1746.84,1892.01,1909.06,1938.86,2076.64,2004.53,2007.39,2125.03,2149.34,2112.63,2119.55,2050.77,1998.69,2031.94,2117.52,2076.64,2000.95,2037.43,2018.47,2055.78,2048.99,2044.58,2129.92,2106.79,2072.35,2072.35,1974.85,1958.16,2167.58,2103.93,2097.85,2121.57,2104.17,2294.76,2415.26,2447.68,2444.93,2510.49,2519.43,2471.87,2364.6,2416.69,2321.69,2229.56,2277.23,2272.35,2162.34,2142.19,2129.68,2141.24,2129.08,2120.02,2140.52,2151.25,2151.25,2185.22,2129.92,2154.59,1976.52,2031.23,2025.03,2035.52,1992.13,2032.18,1946.13,1910.85,1948.27,1835.76,1848.39,1747.79,1771.63,1814.9,1808.58,1832.66,1876.04,1909.42,1887.72,1719.55,1742.07,1794.99,1856.73,1840.64,1830.99,1816.33,1810.73,1794.52,1825.51,1903.1,1938.26,1960.31,1982.48,1962.57,1972.82,1912.16,1982.84,1982.84,2045.41,1968.3,1987.49,1989.27,1949.34,1906.91,1980.57,1987.84,2000.83,1911.08,1894.64,1909.89,1905.84,1902.62,1887.96,1843.03,1843.03,1928.25,1921.69,1910.01,1910.01,1877.71,1900.72,1933.37,1879.5,1958.4,1953.52,1953.52,2048.87,2129.8,2110.85,2192.61,2168.53,2164.6,2143.38,2116.21,1900.24,1856.61,1806.67,1857.81,1835.52,1723.84,1648.63,1668.53,1665.67,1650.06,1722.05,1579.74,1579.26,1606.91,1551.61,1533.61,1624.79,1600.36,1630.15,1682.12,1677.59,1756.38,1770.68,1850.77,1864.12,1880.93,1808.1,1847.2,1787.72,1793.8,1744.46,1734.09,1770.68,1770.68,1632.18,1679.02,1661.98,1601.31,1646.6,1702.5,1786.17,1797.02,1815.38,1812.63,1797.62,1767.46,1868.18,1858.76,1868.3,1887.01,1931.11,1996.31,1958.88,1955.66,1904.05,1904.41,1941,2036.95,2037.78,2059.59,2038.38,1956.85,2001.07,1969.85,1866.98,1860.91,1862.34,1859,1882,1836.59,1822.53,1828.84,1862.1,1906.08,1981.53,1771.16,1717.16,1690.82,1677.12,1688.44,1729.44,1785.7,1763.41,1756.26,1711.92,1660.31,1654.83,1607.87,1655.9,1661.38,1640.05,1638.74,1648.99,1682.12,1641.48,1623.84,1623.84,1635.04,1693.21,1692.25,1716.21,1684.86,1651.85,1559.83,1522.53,1551.25,1556.62,1512.63,1510.01,1490.11,1447.08,1416.92,1420.86,1485.1,1505.24,1505.24,1490.58,1492.13,1459.36,1439.69,1437.78,1494.28,1544.1,1517.64,1452.2,1452.2,1383.08,1398.33,1383.67,1429.8,1411.68,1447.68,1447.68,1457.45,1474.97,1466.51,1464.12,1370.8,1360.79,1398.69,1416.69,1382,1361.98,1424.31,1335.04,1312.99,1282,1316.81,1324.2,1331.59,1332.66,1348.03,1348.03,1362.1,1366.98,1360.79,1321.1,1288.56,1239.09,1248.39,1186.05,1190.23,1170.8,1200.83,1211.8,1178.19,1195.59,1151.73,1153.28,1201.31,1169.37,1203.46,1246.6,1233.73,1266.15,1277,1268.65,1356.97,1368.41,1313.35,1271.16,1230.27,1224.55,1225.03,1227.18,1118,1022.17,996.9,932.18,1154.23,1057.21,1113.23,1126.34,1135.76,1052.32,1042.91,1042.91,1019.79,1028.13,1077.35,1125.98,1151.97,1148.87,1144.93,1160.31,1151.97,1177.59,1198.93,1175.45,1196.19,1212.16,1225.74,1288.68,1340.41,1403.1,1370.56,1396.54,1367.58,1352.92,1335.64,1319.55,1314.78,1314.78,1365.43,1345.17,1347.2,1319.79,1366.27,1398.21,1413.35,1378.9,1384.86,1450.89,1468.89,1443.86,1412.4,1384.51,1506.44,1514.9,1511.2,1511.2,1528.49,1544.46,1649.94,1709.18,1712.51,1714.06,1691.3,1622.29,1651.01,1643.74,1643.74,1606.67,1642.67,1649.7,1718.24,1745.17,1743.03,1854.71,1907.99,1911.92,1871.16,1871.28,1844.1,1890.94,1932.3,1984.15,2069.85,2114.9,2139.57,2101.43,2046.48,2107.03,2077.59,1944.22,2054.83,2059.12,2053.4,2085.22,2198.09,2156.73,2115.73,2099.4,1985.1,1969.01,1951.25,1999.52,1947.08,1985.94,1992.01,2009.3,1938.38,1938.38,1934.68,1932.42,1928.37,1801.43,1804.65,1857.21,1901.55,1855.42,1889.99,1920.86,1912.51,1897.02,1882.24,1875.92,1904.53,1917.76,1917.52,1922.17,1900.6,1923.24,1928.37,1954.83,2023,1962.69,2428.01,2520.98,2807.63,2775.8,2561.38,2579.5,2599.4,2843.86,2795.71,2778.07,2867.22,2837.07,2744.1,2800.83,3014.54,3094.99,3075.21,3150.54,3037.43,3052.68,3094.76,2980.33,3055.18,2833.13,2783.55,2907.99,2830.99,3085.7,2955.42,2941.72,2866.75,2744.82,2664.48,2455.54,2428.84,2563.17,2456.85,2553.52,2553.52,2592.73,2619.31,2565.44,2593.56,2574.25,2597.97,2635.4,2641.48,2639.09,2639.21,2512.28,2474.14,2493.09,2361.26,2396.42,2543.86,2561.98,2561.38,2563.05,2563.05,2562.46,2569.84,2566.63,2552.56,2663.53,2635.04,2554.83,2503.22,2439.57,2421.57,2475.45,2633.73,2665.08,2716.57,2763.17,2763.17,2764.24,2977.35,3024.2,3095.11,2995.35,3003.93,3012.4,3005.72,2821.57,2935.28,2885.7,2386.05,2294.4,2484.39,2574.49,2545.53,2545.65,2454.59,2471.04,2471.04,2420.5,2385.22,2423.96,2385.58,2343.27,2548.75,2513.23,2427.65,2386.29,2367.34,2275.92,2408.46,2377.23,2293.56,2415.73,2422.29,2441.36,2356.85,2305.01,2343.03,2339.81,2377.35,2446.6,2399.64,2415.73,2447.79,2625.39,2428.72,2407.51,2336.59,2424.67,2505.48,2592.37,2592.37,2624.31,2640.41,2763.05,2820.5,2920.62,2941.95,3040.17,3076.52,3316.57,3318.12,3277.12,3390.82,3616.92,3639.21,4145.53,3988.44,3852.32,4018,4225.15,4297.26,4070.8,4234.33,5022.53,4868.41,5425.39,5468.3,5343.15,5309.89,5359.95,5054.83,5017.76,4935.04,5334.68,5358.64,5572.23,5572.23,6005.84,5906.32,6175.09,6151.37,6080.21,6216.21,6466.27,6236,5558.76,5844.22,5667.58,5392.13,5821.81,6097.38,6522.77,6046.36,6108.22,6404.89,6404.89,6574.85,6196.07,6194.76,6347.68,6216.69,6430.15,6923.84,6446.72,6171.87,6171.87,6579.86,6151.49,6166.98,6516.33,6649.46,6369.37,6533.13,6306.79,5970.68,5908.94,6002.03,6489.03,6583.19,6432.54,6221.1,5899.28,5418.59,5119.9,5785.34,5675.21,5776.4,6180.93,5745.53,5831.7,5761.14,5596.66,5653.4,5756.02,5756.97,6130.99,6030.99,5773.42,5559.24,5595.47,5640.64,5443.98,5711.32,5732.18,5681.41,5549.22,5610.49,5478.07,5447.68,5436.95,5692.13,5692.13,6027.89,6210.96,6002.38,6151.73,5880.93,6009.54,6108.46,6496.9,6672.47,7336.35,7434.68,7325.51,7500.12,7516.45,7245.17,7241.6,7291.54,7338.86,7555.54,7529.8,7740.4,7697.97,7397.85,7247.91,7082.72,7217.28,6803.58,6701.19,6302.15,6412.99,6373.54,6587.84,6053.99,6159.59,6332.3,6677.71,6894.4,6751.13,6016.69,5564.24,5767.58,5825.74,4820.02,5352.09,6061.74,6140.76,6589.99,6976.16,6365.43,6010.49,6000.12,6318.71,5830.63,5058.28,5404.77,4925.74,4839.45,4839.45,5060.07,5098.69],"EuroStoxx50":[100,99.32,98.8,100.04,101.61,102.97,104.4,104.78,104.83,106.07,105.25,106.49,106.8,106.76,107.46,107.18,107.14,107.29,107.29,107.44,107.44,107.21,107.83,107.83,108.63,108.71,108.68,108.83,108.43,108.34,108.4,107.7,108.94,107.96,107.65,107.94,107.82,108.12,107.26,107.53,109,108.77,108.25,106.92,105.87,106.79,106.62,107.26,106.12,106.03,106.11,107.41,107.18,108.31,108.43,108.92,108.5,108.43,108.55,109.43,109.43,109.25,108.27,108.44,108.78,111.1,110.92,111.53,111.01,110.93,111.08,111.74,111.95,111.92,111.4,111.72,112.73,113,112.64,112.39,112.09,113.13,112.86,112.63,113.55,113.88,114.09,114.72,113.81,114.09,113.8,114.35,114.56,114.05,113.71,113.66,113,113,113,111.74,112.1,112.73,112.74,117.23,117.42,117.27,116.77,116.65,116.65,117.26,117.52,118.88,119.9,119.35,119.58,119.47,118.74,119.2,119.34,119.34,117.47,116.73,117.54,117.2,117.81,117.53,117.53,117.28,117.28,116.7,116.48,116.89,117.7,117.7,116.47,116.29,116.79,117.51,116.13,116.59,116.24,115.53,116.13,117.3,116.68,116.47,116.52,116.12,116.72,115.95,115.86,113.75,112.79,114.43,114.02,113.99,113.45,113.51,113.97,113.53,115.19,115.61,115.54,115.23,113.99,114.7,114.68,113.11,113.16,113.83,114.4,114.47,113.64,113.03,113.03,113.36,113.59,114.94,114.88,115.21,113.66,112.52,111.62,113.08,113.45,114.19,113.45,112.92,112.19,113.24,112.68,112.88,112.68,112.11,111.03,111.54,112.12,112.85,112.41,112.1,112.52,112.98,112.98,114.54,115.11,115.45,115.56,115.2,115.57,115.72,115.53,115.99,116.05,115.93,115.89,116.5,116.78,117.8,118.06,118.16,117.8,118.41,118.08,118.31,117.93,118.21,118.15,118.12,118.18,118.23,118.61,118.04,118.14,118.26,118.32,117.69,119.19,119.68,120.01,120.39,121.16,120.88,120.92,120.67,119.9,119.77,118.38,117.77,117.14,116.54,116.19,116.82,116.25,116.71,117.29,116.75,117.06,117.36,116.79,117.43,117.64,116.99,115.6,117.19,117.01,116.71,117.09,117.69,117.39,117.98,117.37,116.54,116.68,118.28,117.39,116.42,117.01,116.44,116.44,116.44,116.34,115.49,114.82,114.82,115.02,116.95,118.22,118.51,118.72,118.29,117.81,118.38,118.36,118.69,118.39,118.66,119.58,120.11,120.34,119.39,118.96,119.52,119.38,118.19,118.27,117.23,115.46,114,111.25,113.2,110.67,108.99,110.38,109.48,110.43,111.08,112.29,111.67,112.57,112.4,112.46,112.78,113.49,113.32,112.69,111.39,108.95,109.95,110.04,110.67,111.85,112.09,112.38,111.33,111.12,111.88,112.64,111.25,111.81,111.45,109.72,108.08,107.44,108.7,109.16,110.15,110.15,110.15,109.68,109.46,112.4,111.68,111.9,112.69,112.06,112.86,112.99,112.76,113.97,114.4,114.25,114.5,115.12,115.05,114.23,114.89,115.31,115.89,115.89,116.46,115.65,116.35,116.8,116.59,116.98,116.98,116.84,116.85,116.8,116.75,117.71,117.11,117.11,117.55,116.06,115.41,115.2,114.12,112.34,112.77,111.63,113.17,113.7,113.28,113.41,113.38,112.97,114.05,113.89,114.02,115.58,114.86,113.6,112.57,112.71,111.53,112.78,110.41,110.39,111.32,110.29,111.27,110.51,111.62,111.81,112.76,113.01,113.4,113.82,112.15,112.91,113.2,113.02,113.3,114.2,113.76,113.38,113.19,114.15,113.66,115,115.58,115.1,115.53,115.53,113.68,114.12,114.15,114.84,114.48,114.5,112.28,111.73,111.73,110.08,110.68,110.53,111.21,111.8,112.08,112.05,112.32,113.25,112.98,113.26,112.43,111.18,111.25,110.08,108.65,108.01,107.92,108.44,108.52,109.01,109.24,109.6,109.65,110.06,110.39,111.52,112.43,111.76,112.06,112.5,113.05,111.39,111.88,111.06,111.6,110.6,109.63,108.46,108.85,107.05,105.16,104.68,105.2,106.74,106.27,105.24,105.22,104.54,102.93,102.58,103.7,102.73,103.39,103.13,104.78,105,105.33,105.43,105.11,106.38,106.09,105.83,104.67,105.68,105.04,104.55,104.23,103.56,102.11,103.35,102.46,102.81,103.97,103.76,103.82,104.02,103.98,105.35,104.51,103.23,99.81,100.23,98.87,100.12,101.85,101.98,101.34,100.39,99.62,99.99,98.31,98.33,98.33,98.33,98.33,96.26,97.87,97.87,97.87,96.82,99.68,99.41,100.11,100.61,100.79,100.6,100.12,100.54,100.84,100.58,102.73,102.41,102.01,101.98,102.45,103.66,102.81,103.34,103.61,103.53,103.92,103.72,105.36,105.28,103.25,102.75,103.74,104.56,104.94,104.29,106.21,106.33,106.15,106.81,106.95,107.17,107.48,107.79,107.58,108.08,108.54,108.7,109.03,108.95,108.43,107.6,108.29,108.27,108.91,109.52,110.96,111.02,111.71,110.51,110.35,108.33,108.16,108.78,108.86,108.8,109.83,110.94,111.28,112.58,112.79,112.97,112.66,111.98,112.22,112.57,112.98,113.07,113.49,113.96,114.67,114.67,114.67,114.82,114.78,114.43,114.71,114.76,115.17,115.17,114.33,114.77,113.48,111.45,111.98,109.8,110.14,108.82,110.25,110.95,112.68,112.26,110.43,110.97,110.98,109.03,109.8,110.24,109.74,108.07,108.07,107.5,108.15,109.24,109.45,109.4,110.71,110.71,111.45,110.98,111.11,110.73,110.87,113.15,113.21,113.65,113.61,113.24,112.87,112.82,112.81,113.83,114.61,114.96,116.02,116.14,115.61,115.47,115.01,114.74,114.59,114.62,114.77,115.39,114.75,114.13,114.04,114.36,115.77,115.77,115.03,115.5,115.47,113.48,113.61,113.61,110.63,108.5,107.87,108.47,110.61,109.25,109.01,110.01,107.77,107.58,109.09,110.41,109.79,111.25,110.55,109.26,109.74,110.45,110.28,111.79,112.29,112.48,112.1,113.08,114.19,114.54,114.53,114.66,115.24,115.97,116.34,115.3,115.39,115.61,116.42,117.03,115.91,115.74,115.12,115.75,116.2,116.97,115.29,111.85,111.99,112.95,113.75,112.49,113.45,114.5,116.98,116.54,117.93,117.95,117.6,117.3,117.97,118.13,118.2,118.67,118.78,118.81,118.69,118.64,118.12,118.75,120.11,120.48,120.88,121.47,121.24,121.14,121.65,121.23,120.88,121.63,121.41,121.13,120.72,120.58,120.83,121.5,121.43,121.67,121.39,121.36,118.84,118.33,119.94,119.55,121,120.34,120.32,120.84,121.46,122.27,123.63,122.73,122.53,122.53,123.76,123.76,123.76,123.76,123.76,123.94,122.84,122.84,122.84,123.65,122.97,123.19,123.63,124.39,124.18,123.86,123.7,123.51,123.68,124.8,124.49,124.17,123.53,122.46,123.84,120.52,121.88,122.44,120.95,119.31,119.98,122.31,123.8,124.71,124.47,124.3,125.37,126.31,126.06,125.87,126.27,125.72,126.66,125.28,124.54,119.54,117.07,117.24,113.25,109.11,109.41,110.5,112.09,110.22,105.91,96.97,95.36,95.21,83.41,84.74,80.3,82.92,78.18,80.42,83.51,81.45,88.97,91.76,93.32,89.42,90.63,91.33,87.83,88.1,87.27,91.62,93.64,93.43,94.8,94.8,94.8,95.61,92.02,92.16,94.65,95.34,91.47,92.9,93.47,92.05,94.44,96.08,98.18,95.95,95.95,92.29,94.24,93.19,94.4,95.3,94.5,94.51,92.1,90.45,90.79,95.42,95.12,96.42,96.42,95.21,97.37,98.28,99.98,101.4,99.95,99.95,103.52,107.14,106.88,110.9,110.31,108.82,107.93,103.05,103.35,102.78,106.26,107.07,106.5,107.13,106.23,108.1,104.74,105.48,105,105.91,105.98,105.79,108.8,107.96,109.78,108.85,107.68,106.87,108.02,109.78,108.84,110.7,110.28,110.29,111.03,111.59,110.46,110.49,108.5,108.23,108.26,108.14,105.13,104.02,106.44,106.64,107.1,106.19,106.59,106.82,109.19,110.21,109.54,108.31,108.33,107.8,108.72,107.29,106.82,109.18,109.11,110,109.16,108.65,107.24,107.4,109.38,108.28,106.85,108.6,107.07,108.95,108.56,108.66,108.69,109.2,109.41,108.68,107.61,103.58,103.69,104.21,103.54,102.8,105.62,105.33,104.65,104.67,104.57,105.53,105.95,105.96,106.69,107.26,108.08,107.46,107.26,104.62,106.35,106.26,105.78,104.23,103.93,104.83,101.76,100.62,97.11,97,96.94,98.95,101.54,103.59,105.37,105,111.68,112.81,113.62,112.34,112.47,113.59,113.66,114.11,113.12,113.63,113.48,114.96,115.08,115.05,115.6,114.45,115.52,115.39,115.25,115.98,115.68,115.54,115.64,115.42,114.23,114.82,115.4,116.1,116.69,116.19,113.01,114.61,115.98,115.98,115.98,117.16,117.36,117.04,117.04,116.8,116.26,118.33,118.71,119.45,118.65,118.37,118.51,119.33,117.96,118.06,117.82,118.76,118.57,118.05,116.43,117.74,115.89,116.56,114.09,115.7,117.66,118.29,119.35,119.8,120.12,119.97,119.56,120.32,121.1,122.37,122.11,121.24,120.63,121.69,121.24,120.89,121.44,120.77,119.16,121.46,121.5,121.67,121.41,120.25,123.32,124.07,125.18,126.02,125.62,125.5,126.19,126.15,126.74,125.74,125.63,125.41,125.59,125.59,126.71,127.24,128.66,128.43,129.31,129.31,129.31,130.11,129.66,130.35,130.38,129.83,130,130.3,130.86,132.16,131.73,129.13,130.31,131.56,131.52,131.76,131.47,131.57,130.98,130.25,131.09,128.61,131.17,131.06,132.2,131.84,129.31,129.36,129.36,131.65,131.3,131.25,129.01,131.08,131.92,131.92,132.26,132.12,132.36,133.39,132.37,133.43,133.98,133.68,134.01,134.28,134.22,134.25,134.23,135.23,135.43,135.78,136.05,136.26,133.81,134.76,135.11,133.57,135.09,135.03,134.02,134.6,133.19,133.66,133.84,133.94,132.8,133.65,130.81,133.31,134.14,134.18,134.34,132.93,132.25,128.74,129.65,131.95,133.01,134.65,134.44,133.2,134.45,134.9,134,134.9,134.94,135.83,136.36,136.8,136.88,137.23,137.84,138.5,138.61,137.71,137.51,137.29,135.17,135.91,136.86,136.91,137.01,136.64,137.34,137.59,137.51,138.53,138.68,137.7,139.14,138.45,136.88,136.88,136.66,137.29,137.36,135.86,136.64,135.37,132.51,134.27,136,137.47,136.27,136.5,133.01,133.71,132.65,132.24,130.96,133.22,131.49,134.3,133.48,133.45,132.88,133.81,135.96,137.07,136.04,136.55,136.72,136.18,137.27,137.25,138.42,138.32,138.74,139.29,140.27,140.79,141.22,142,142.98,142.63,142.37,142.51,142.81,143.21,143.73,144.24,144.21,143.65,142.76,142.18,140.38,140.13,140.69,134.01,134.67,133.14,136.95,134.62,133.7,135.57,140.13,138.72,137.9,137.6,137.08,135.81,136.31,137.69,136.37,134.59,136.81,138.19,139.79,139.79,140.52,141.3,140.41,141.11,141.11,141.95,143.13,143.93,141.72,141.1,138.93,140.3,141.45,141.43,140,140.98,139.53,139.87,140.9,138.6,132.86,133.64,136.47,137.14,135.56,136.8,138.43,138.35,135.7,133.92,135.03,135.31,137.77,137.54,136.17,133.19,135.79,135.57,134.79,133.51,130.61,130.6,130.21,125.48,130.12,128.6,123.41,125.2,122.62,116.53,115.09,114.87,123.41,119.65,120.81,122.59,122.5,127.46,127.32,127.88,127.2,128.66,126.79,126.6,126.74,127.38,131.15,129.74,127.88,128.41,129.48,128.39,125.33,124.59,126.44,125.82,125.56,125.44,126.12,126.12,126.12,125.53,127.7,128.72,125.84,123.13,121.95,122.38,123.77,124.62,122.31,123.25,122.07,121.14,118.93,115.57,116.49,119.54,118.41,121.36,120.77,122.61,120.94,119.06,119.84,121.52,119.53,120.5,120.5,124.81,125.89,124.17,123.2,124.36,123.99,123.99,124.75,124.16,122.05,117.94,114.78,113.88,115.75,112.33,112.68,113.7,114.5,113.53,112.61,115.78,115.97,116.31,115.16,113.21,113,113.13,110.1,112.13,114.32,114.91,113.77,114.27,113.19,111.31,113.95,115.08,117.56,117.49,117.86,117.86,118.11,117.16,118.23,119.68,121.51,121.51,120.74,122.31,123.04,122.08,123.12,121.75,122.86,123.12,123.76,124.18,124.7,123.08,123.78,122.24,119.88,119.69,120.18,120.41,118.09,117,116.72,115.26,113.27,116.15,114.37,114.7,114.76,115.1,116.99,119.49,117.52,116.91,116.06,114.71,114.68,113.62,114.43,112.31,109.73,109.53,109.08,109.3,107.45,108.74,109.52,114.18,112.98,112.51,110.61,110,109.46,109.17,110.18,110.82,112.78,113.51,113.75,114.46,113.93,115.6,117.5,118.14,118.12,118.4,118.55,119.64,118.69,117.75,120.87,121.54,122.53,122.17,126.05,126.77,127.39,128.3,127.24,127.09,128.62,128.11,128.78,129.32,129.83,129.85,128.97,128.93,129.92,130.57,130.35,129.65,129.09,128.49,128.5,129.2,128.52,130.65,130.27,125.69,124.66,124.89,124.61,126.89,125.29,125.08,125.08,125.6,124.81,126.17,124.32,124.32,127.22,130.23,129.75,131.66,133.33,132.96,134.35,135.23,136.02,136.22,136.79,136.79,134.17,135.01,136.02,136.09,135.93,136.78,136.91,136.28,136.43,136.7,138.98,139.53,137.81,137.94,137.93,139.28,137.56,138.99,138.9,140.26,140.82,140.09,139.96,139.28,139.04,139.54,136.94,139.21,138.89,138.15,138.96,140.74,141.36,140.22,140.53,140.45,138.6,134.24,136.96,132.22,134.91,133.21,134.99,137.03,137.49,137.87,135.36,136.47,136.59,138.66,140.43,141.4,141.27,141.41,140.86,141.22,141.22,141.22,142,142.02,142.98,143.88,143.12,143.99,143.98,143.69,144.47,144.25,143.46,142.47,142.81,142.85,142.85,140.74,141.24,140.48,142.23,142.5,141.67,141.13,141.23,141.5,141.45,141.42,141.67,141.67,144.03,143.72,142.3,139.72,139.91,142.14,142.14,140.63,138.22,139.52,141.68,140.69,140.75,140.64,140.83,140.57,141.45,142.47,143.4,143.04,144.02,142.95,142.32,141.65,141.06,139.98,140.27,141.08,142.38,142.7,144.16,144.13,143.89,142.57,138.39,138.83,139.48,140.47,142.89,143.92,144.19,142.77,143.19,142.95,143.33,143.9,143.63,143.9,142.42,145.74,146.37,146.52,146.52,142.11,141.06,141.99,142.14,140.54,141.48,143.66,141.61,141.9,140.53,140.39,138.54,138.06,138.45,139.61,139.82,138.69,138.82,140.7,141.78,141.41,140.81,140.34,140.25,139.9,138.89,138.32,138.85,139.41,139.02,138.4,140.25,140.75,139.14,139.03,140.12,138.04,137.87,136.56,135.31,135.39,136.37,136.8,135.59,134.21,134.35,134.35,135.81,134.77,137.8,137.66,137.57,135.54,135.99,136.07,134.55,134.04,131.89,132.45,133.22,133.48,132.7,131.55,132.01,133.08,134.08,136.64,136.8,136.28,136.1,136.93,138.59,137.55,138.69,140.64,141.42,140.99,142.25,142.3,141.95,142.61,142.92,143.27,142.69,142.48,143.22,143.61,144.79,144.68,145.92,146.91,146.6,148.23,148.78,148.66,148.45,148.75,149.08,148.16,148.62,148.57,148.28,148.17,148.17,148.17,148.39,147.93,148.17,148.17,145.76,146.61,146.27,146.99,146.39,146.45,145.57,146.81,145.98,145.71,144.29,145.92,145.79,146.82,146.35,149.56,150.16,151.9,152.03,152.79,152.33,152.01,152.53,152.55,153.72,153.32,154.37,154.54,155.54,153.67,154.32,155.43,156.17,156.08,155.99,156.48,159.11,159.67,159.4,160.1,160.04,159.84,160.4,160.99,160.34,161.08,163,162.57,161.57,163.3,163.87,163.62,163.39,163.28,164.11,163.86,165.56,164.87,165.3,165.95,166.53,166.58,166.58,166.58,165.22,166.12,166.17,164.33,165.36,163.55,163.88,162.76,162.37,163.34,161.13,161.03,161.77,161.16,161.78,164.12,163.52,161.85,164.07,163.23,161.27,161.27,160.26,161.27,162.44,164.38,165.1,165.1,166.64,166.44,166.48,167.15,166.22,165.95,165.95,165.39,164.67,165.08,165.01,165.79,164.84,162.64,163.26,163.31,163.96,162.32,165.02,166.11,165.53,164.39,162.7,164.98,161.73,158.58,159.93,161.08,160.09,162.14,160.81,162.24,161.75,161.09,160.66,160.38,161.55,160.78,162.73,163.44,163.17,162.86,160.69,162.5,163.07,165.26,163.29,162.14,160.29,159.59,158.19,160.49,161.12,159.32,157.66,159.34,157.8,158.64,159.68,159.68,152.01,149.81,149.93,152.97,152.99,153.21,153.1,153.85,154.92,157.55,158.62,159.63,159.18,160.09,160.08,160.87,160.46,160.53,161,162.74,162.47,162.97,160.98,158.87,157.79,155.26,156.59,155.56,156.1,157.76,158.74,158.2,159.29,158.45,161.99,159.64,160.1,161.91,161.12,164.92,166.06,163.86,162.35,162.64,161.27,162.37,162.86,162.18,163.28,162.88,163.98,165.19,162.1,160.86,162.12,163.4,161.92,161.86,161.31,161.73,161.98,162.86,162.21,160.1,158.2,159.84,159,159.6,157.31,159,157.38,159.06,155.48,155.34,158.39,157.13,156.98,155.7,154.99,155.85,156.94,157.29,156.05,155.1,155.94,157.44,158.83,159.87,161.19,162.26,163.12,163.37,162.27,162.52,162.72,162.8,162.11,161.97,162.45,159.88,159.33,159.03,159.03,159.03,159.03,160.53,159.56,159.56,159.56,159.64,163.41,164.24,163.73,164.43,163.1,162.35,163.21,164.91,167.35,168.71,169.24,169.29,170.59,170.98,171.04,170.02,170.26,171.41,173.1,173.25,170.99,172.52,172.73,175.53,174.51,175.59,176.66,177.14,180.25,180.02,180.88,181.34,178.96,178.96,179.41,178.72,178.53,181.15,179.33,179.04,181.57,176.54,179.88,180.9,179.2,176.53,174,175.63,174.61,177.09,178.45,179.74,180.47,178.62,177.74,177.47,179.42,177.34,176.34,174.71,171.99,174.34,173.81,167.56,159.86,152.59,156.43,151.47,157.91,156.88,160.94,162.88,162.75,161.73,161.73,161.73,162.58,167.08,167.62,168.9,169.43,169.15,169.1,169.1,173.19,173.12,172.48,171.39,173.32,174,176.71,177.49,177.07,177.35,177.86,177.85,178.75,178.74,177.76,174.54,176.8,177.46,176.25,176.25,175.86,175.5,176.16,177.12,177.3,177.94,177.94,177.46,176.73,175.67,173.37,174.98,173.31,172.59,170.3,171.5,171.12,173.58,172.11,171.84,174.52,173.78,173.1,174.29,175.09,173.31,175.04,176.04,178.45,178.21,176.41,176,175.45,173.62,176.21,175.62,175.09,173.37,175.13,175.49,175.39,174.91,176.27,176.73,174.33,174.33,171.79,172.03,172.48,174.73,175.24,174.72,174.86,176.57,178.09,178.55,178.09,179.68,179.33,178.99,179.85,178.4,176.42,176.73,176.85,175.37,175.88,173.39,174.5,175.21,174.27,175.74,175.93,175.69,176.52,176.65,178.28,176.05,175.96,178.81,178.87,178.33,179.33,179.07,178.43,180.22,180.46,181.21,182.89,185.01,185.2,184.45,183.96,185.14,184.35,181.26,182.47,181.94,183.67,185.21,183.75,186.16,186.36,184.79,185.75,185.95,187.15,186.93,186.98,186.76,185.54,186.11,185.48,185.78,183.88,182.41,185.62,187.63,189.65,188.19,186.58,184.85,181.37,181.61,182.52,180.73,181.17,182.65,185.33,185.25,185.74,185.72,186.33,186.61,187.38,187.57,187.63,187.39,187.05,188.55,187.47,188.51,187.37,186.19,188.15,188.76,188.22,188.4,188.4,188.4,188.4,188.48,189.94,189.94,189.94,194.12,194.38,194.11,193.48,196.53,197.15,197.6,196.78,197.97,197.58,194.19,193.08,192.78,195.18,194.92,195.23,196.44,194.43,193.08,194.91,196.86,196.47,195.65,194.18,196.57,198.55,198.16,197.79,196.99,196.13,195.93,197.33,200,198.57,200.92,200.35,200.44,202.3,201.91,201.15,196.19,189.14,192.39,189.5,187.44,186.3,191.28,189.89,188.39,187.33,188.06,189.06,187.99,183.96,180.27,182.67,182.9,185.13,182.39,180.42,181.6,182.52,187.86,186.55,186.55,186.55,184.6,193.78,193.22,194.2,193.51,196.11,194.66,194.43,198.51,196.05,194.33,193.54,193.17,192.8,192.04,191.25,190.6,192.73,192.73,188.87,192.35,197.51,195.72,193.72,193.19,190.34,192.06,192.06,190.97,191.67,191.74,195.83,195.32,197.25,197.25,198.72,198.93,198.42,198.27,197.76,200.15,198.37,200,198.65,198.66,198.25,196.94,198.48,202.77,204.14,205.05,206.45,207.21,206.22,206.82,204.17,203.65,205.38,203.88,204.21,207.37,205.87,208.43,210.14,209.66,207.1,203.33,205.93,205.46,205.5,205.8,205.32,205.91,204.18,204.07,205.98,207.01,203.5,205.82,205.87,206.1,204.77,207.9,208.35,210.59,212.57,212.25,213.09,213.78,214.17,214.68,214.12,214.49,214.3,214,211.96,211.18,210.45,211.76,211.3,211.55,212.04,210.54,212.53,210.39,208.71,208.49,209.15,209.49,209.86,210.16,206.83,205.43,207.27,205.15,204.37,205.35,207.2,204.36,207.04,207.26,206.44,205.55,206.54,206.49,207.11,205.43,202.37,204.43,204.55,205.54,202.53,200.77,202.3,203.21,202.09,202.86,202.13,203.31,201.36,200.6,203.42,199.47,198.85,200.43,202.01,202.12,203.4,200.92,202.39,201.35,205.32,204.2,202.2,206.14,207.36,209.51,209.69,209.29,208.03,203.57,201.68,200.35,194.72,199.06,196.74,193.16,197.1,199.54,199.54],"HSCEI":[100,100.55,99.42,98.72,99.3,99.91,100.6,100.3,98.59,98.8,98.66,96.35,96.26,95.32,94.36,94.85,93.52,93.33,93.33,93.33,94.54,94.66,95.5,95.5,96.15,95.96,97.57,97.69,97.6,98.23,98.94,98.83,99.48,98.25,98.62,99.64,99.54,98.76,98.87,99.2,99.03,100.17,99.65,99.65,99.65,99.17,98.56,98.43,100.02,100.08,101.19,102.41,102.92,104.27,104.23,106.08,106.27,105.31,106.17,105.8,107.11,106.95,105.9,105.01,104.67,104.57,104.16,103.11,103.39,103.98,104.5,102.62,102.35,104.28,104.85,104.42,107,106.87,107.58,108.19,106.29,106.6,106.5,105.33,105.98,106.09,105.26,104.43,104.84,104.84,105.36,104.46,104.43,104.23,103.33,103.76,103.72,103.72,103.72,102.09,101.48,102.22,102.15,102.74,104.41,104.87,104.3,103.88,103.88,103.41,103.41,102.54,100.9,101.47,102.96,103.96,104.26,104.52,106.22,106.05,105.54,104.4,104.36,105.45,105.66,105.62,107.46,107.54,107.94,107.94,107.78,107.95,108.42,107.71,107.81,107.86,108.25,107.67,106.58,106.99,106.88,105.16,105.56,106.94,106.41,105.65,105.74,106.02,107.04,106.71,105.8,106.04,105.36,105.84,104.76,105.52,105.17,104.21,103.83,105.88,106.9,108.53,109.05,109.61,109.32,110.39,110.25,109.65,109.99,109.6,110.1,110.37,109.33,110.06,112.06,112.37,111.83,111.84,112.36,112.62,111.43,109.6,107.47,108.83,109.15,109.96,109.79,108.7,109.29,111.35,111.35,112.33,114.74,115.29,114.82,115.62,114.81,114.71,113.67,113.76,113.12,112.81,113.33,114.06,114.27,113.71,112.84,112.5,113.8,113.09,113.57,113.83,112.92,110.92,111.49,112.17,110.54,110.9,110.9,114.91,115.85,115.85,116.48,115.73,116.07,115.99,116.9,117.09,117.94,117.59,118.13,115.44,117.49,116.8,115.93,116.82,116.35,118.35,117.54,116.97,118.28,117.89,117.93,117.14,118.37,117.67,119.38,119.39,118.77,117.93,116.01,117.24,118,117.28,120.7,121.55,119.3,121.04,119.66,118.98,118.4,116.65,116.38,117.08,116.74,113.46,113.34,114.75,116.2,114.99,117.09,117.22,115.53,116.03,117.32,116.95,117.88,118.45,118.45,118.45,118.09,118.76,119.02,122.68,122.88,124.04,124.13,124.37,124.57,124.91,124.98,126.74,126.76,129.98,130.81,133.1,133.96,134.22,137.13,138.45,136.09,139.5,138.84,136.1,137.85,136.55,137.62,137.02,128.95,126.38,125.84,120.98,120.96,122.02,124.63,127.42,127.42,127.42,126.01,128.96,127.35,129.45,130.45,128.55,125.86,126.33,124.05,121.89,125.14,123.81,125.38,126.36,129.06,129.57,128.93,129.29,128.82,128.69,128.05,127.28,126.32,123.28,123.98,125.04,121.99,121.96,121.96,121.96,123.36,120.53,120.53,121.65,122.72,125.27,125.28,124.91,124.63,122.06,120.96,121.83,124.41,122.53,121.98,124.46,122.93,121.46,122.65,125.34,125.34,123.94,122.17,120.86,121.63,123.45,123.86,124.35,125.49,127.51,126.46,126.45,124.81,125.59,125.53,125.53,122.9,123.53,122.46,123.15,121.56,119.63,121.75,122.18,124.51,124.61,124.86,126.12,123.66,123.72,124.07,122.34,121.47,120.66,120.66,116.82,116.95,115.52,115.27,113.93,113.02,110.58,110.47,112.55,112.55,110.51,108.89,107.83,107.97,109.46,110.03,108.34,109.3,109.23,108.8,107.66,107.53,106.96,108.58,109.08,111.55,112.56,112.03,112.29,112.28,112.06,111.54,109.1,108.7,108.78,110.45,110.81,112.01,111.23,109.44,109.21,107.09,106.52,106.87,108.07,109.14,110.29,109.93,109.57,112.31,112.8,112.65,111.48,110.55,109.92,110.7,108.21,107.53,107.33,106.05,105.03,104.07,106.76,107.49,106.34,107.31,109.19,109.7,112.09,110.06,110.06,111.66,111.19,111.99,111.99,109.32,109.64,107.21,107.04,105.64,105.92,106.15,102.59,104.69,103.11,103.66,103.66,103.04,103.9,106.63,104.03,103.95,103.44,102.24,101.77,101.64,103.06,104.49,108.64,107.18,108.08,108.17,108.8,106.03,106.12,106.51,105.76,107.29,107.58,108.07,106.38,106.59,106.18,105.6,106.95,106.88,108.1,107.59,107.97,110.61,110.87,109.34,106.53,105.4,104.42,104.14,105.89,107.31,105.3,105.22,103.99,103.63,102.57,102.67,102.29,102.29,102.29,101.56,101.57,102.91,99.96,99.97,101.95,102.9,103.01,105.29,105.66,106.27,104.62,106.75,107.29,106.85,108.12,108.89,107.88,108.06,108.67,110.53,110.62,110.46,110.77,112.17,112.46,112.18,112.18,112.18,112.18,111.37,111.98,112.26,113.83,113.54,111.17,113.33,113,114.14,114.92,116.15,118.22,117.34,116.46,115.55,116.96,117.66,117.73,117.83,116.49,113.4,114.63,116.55,115.94,116.36,116.98,118.67,118.79,118.16,117.34,117.07,114.17,114.17,114.91,114.81,115.67,117.48,117.37,118.98,118.85,118.85,119.88,120.09,119.58,118.09,118.52,118.23,120.16,120.44,119.62,119.62,119.62,119.24,118.56,116.91,117,118.3,117.32,117.32,117.47,117.66,114.19,114.46,112.8,110.24,111.11,111.11,109.41,109.82,109.9,108.65,108.08,108.1,107.79,105.72,106.17,105.74,105.88,105.61,106.22,105.58,106.02,105.11,105.15,105.04,105.04,107,107.95,106.68,106.45,105.91,106,106.81,109.42,111.02,111.01,111.33,109.19,109.43,110.77,110.61,110.61,111.62,111.02,110.93,110.74,109.02,108.26,108.78,109.62,109.66,110.17,110.44,110.26,109.62,110.89,109.48,109.88,110.38,111.1,110.32,109.58,109.96,108.51,107.96,105.19,102.48,101.77,101.58,102.07,101.58,101.63,100.09,100.29,100.66,101.28,102.76,103,103.45,102.9,103.63,101.78,101.61,101.45,101.57,102.49,102.7,102.01,104.58,105.55,106.02,105.89,105.75,107.39,107.67,108.64,108.03,106.75,106.51,105.56,105.46,104.57,104.4,103.36,103.8,103.16,103.69,103.69,103.51,103.89,103.14,103.14,103.69,103.37,103.87,106.25,106.81,106.73,107.06,107.62,107.14,107.17,107,106.24,107.06,106.39,107.44,107.21,106.52,107.07,107.97,109.91,110.57,110.4,111.16,110.61,107.88,108.67,106.92,105.99,105.96,107.3,108.73,107.94,106.22,106.79,108.04,107.92,107.95,107.36,104.71,105.35,105.26,104.23,104.92,105.78,105.79,105.66,106.75,107.89,110.17,109.56,111.45,112.06,111.67,112.12,112.35,112.18,112.18,112.18,113.79,114.1,113.52,115.07,114.39,113.49,113.83,112.62,114.67,114.53,115.84,115.42,114.81,115.15,116.08,115.18,111.51,113.59,111.32,111.57,111.57,111.57,107.94,104.95,104.09,104.37,106.07,106.67,109.42,108.81,108.3,109.86,110.64,110.14,110.42,111.38,109.83,110.88,110.94,109.68,107.42,107.54,106.74,107.67,104.72,106.58,106.58,106.95,109.05,106.29,101.49,103.21,102.36,98.86,98.09,93.79,93.68,89.45,87.01,92.69,88.96,93.36,96.86,96.03,96.61,95.57,97.53,95.6,96.83,96.47,98.11,100.09,98.41,99.73,99.73,99.73,100.1,98.85,98.32,99.77,99.86,97.73,98.29,98.64,98.15,100.38,101.48,102.06,102.06,102.06,97.57,98.58,99.69,99.25,100.31,101.55,99.94,99.98,98.47,98.34,98.87,100.46,100.61,100.12,95.82,96.22,97.53,97.25,97.09,97.18,99.96,100.39,101.32,101.32,102.32,101.74,102.88,103.1,101.08,99.94,98.15,100.3,100.73,100.8,101.39,100.42,101.58,101,101,100.15,99.18,99.19,99.19,102.22,104.12,109.03,107.75,109.25,109.59,107.15,107.5,105.77,105.62,103.01,103.72,104.65,106.17,104.12,104.95,102.47,102.41,103.19,103.52,102.63,102.05,101.98,103.72,104.25,103.7,102.29,101.55,103.21,103.84,104.13,104.35,105.57,105.97,104.83,103.23,103.8,105.07,104.61,104.7,103.7,103.5,101.56,101.78,101.66,101.04,100.47,99.26,99.92,98.89,98.43,99.13,99.68,99.91,100.08,98.92,99.64,97.99,97.34,97.16,95.25,94.56,95.38,94.34,95.52,95.52,95.52,96.04,96.93,97.88,97.83,97.76,100.41,100.41,100.84,99.23,100.78,101.42,101.53,102.44,102.51,102.92,102.92,101.68,101.27,101.19,99.21,101,102.37,102.65,106.51,106.71,108.08,107.61,107.15,107.54,107.19,107.53,107.24,108.15,107.29,107.27,108.42,107.87,107.32,108.78,109.68,107.2,108.35,107.48,107.61,108,106.46,105.81,106.61,105.87,106.25,106.15,105.71,106.34,107.19,106.56,105.73,105.55,106.55,106.02,106.02,104.81,106.21,108.38,109.15,108.99,109.51,110.79,109.74,111.36,112.42,114.02,113.69,114.85,115.07,116.51,119.27,121.46,120.85,118.7,121.57,118.88,118.43,115.21,113.93,116.43,118,118.44,117.54,117.52,117.5,117.94,120.05,120.76,120.76,120.76,122.34,124.3,122.4,123.06,120.89,121.06,116.99,119.1,114.32,116.42,115.48,118.58,115.12,114.78,111.96,111.54,112.42,115.27,113.57,113.28,115.16,115.46,116.59,114.7,114.93,112.94,110.27,109.21,111.47,111.23,112.02,111.53,114.02,114.02,114.02,114.02,112.53,112.92,111.58,110.54,110.29,111.8,110.85,112.09,112.76,112.68,110.68,111.19,112.5,111.62,111.64,111.96,112.32,110.03,108.89,109.43,108.98,109.33,108.75,108.26,106.03,107.3,105.1,105.76,106.77,108.3,108.3,108.18,108.79,108.17,109.7,110.34,110.27,109.71,110.68,111.72,111.32,110.05,109.84,109.25,109.06,108.81,108.93,109.28,109.28,108.45,107.37,107.64,108.22,107.21,106.42,108.5,108.53,110.58,110.42,109.34,108.39,108.39,105.87,104.43,104.39,103.17,99.84,100.48,101.09,102.8,102.31,103.42,103.2,101.22,100.27,99.93,101.71,100.01,95.09,90.26,92.2,95.71,93.85,94.9,94.74,95.74,94.49,94.26,94.67,96.56,97.05,96.21,95.32,94.18,92.07,93.01,90.63,88.86,89.61,92.48,92.25,90.84,91.05,91.44,93.35,94.24,94.95,94.45,95.25,96.24,96.05,93.35,95.41,93.91,92.31,90.84,89.51,90.88,87.81,87.83,87.83,88.77,87.47,87.25,88.64,89.05,88.7,88.7,86.61,86.56,85.51,88.56,89.2,91.47,89.95,89.95,89.95,91.14,91.19,92.86,94.29,94.26,95.11,94.76,94.12,92.43,92.02,91.09,90.46,90.1,90.03,91,89.66,89.38,89.51,90.58,91.97,92.64,92.35,93.78,93.45,91.85,91.18,90.77,89.73,89.4,89.55,87.17,86.38,85.06,85.65,86.46,85.95,84.11,86.67,86.63,88,87.2,86.92,85.57,84.8,84.87,83.53,81.75,82.75,83.3,83.39,83.37,83.37,83.29,82.32,82.3,83.72,83.24,83.15,81.48,82.02,83.67,85.03,85.07,87.55,87.44,86.96,86.03,85.88,85.81,89.06,89.32,88.01,86.43,86.52,84.28,83.45,84.87,84.87,84.87,84.87,87.26,87.31,86.53,88.67,89.35,89.29,87.6,86.69,88.22,88.55,86.79,85.95,84.07,84.54,81.63,81.23,81.56,81.86,80.38,80.3,78.13,75.35,73.57,73.08,73.75,71.77,66.63,62.25,70.03,75.3,74.88,73.64,76.63,77.61,76.52,74.04,75.18,76.37,77.35,76.5,76.61,78.99,78.99,77.34,76.19,76.14,73.27,73.84,74.35,75.07,75.07,75.07,72.86,72.15,70.77,70.87,67.95,68.58,68.98,70.33,74.19,74.19,73.87,72.55,72.35,69.22,69.22,67.68,68.81,67.03,69.19,69.39,71.93,72.06,70.13,72.38,71.38,69.96,70.12,69.9,71.99,73.75,75.39,74.67,73.87,73.87,76.23,75.91,78.06,77.32,77.35,74.61,74.54,75.76,73.79,74.89,75.21,76.74,74.56,75.86,77.55,79.46,80.24,78.21,77.93,77.93,77.74,77.68,76.7,76.63,76.76,74.41,73.1,72.63,72.43,70.73,72.87,72.14,72.97,72.16,72.24,71.94,73.03,72.08,71.99,69.99,69.9,68.12,68.48,69.93,70.16,69.34,69.07,67.53,69.36,69.7,69.27,68.39,68.67,68.11,68.3,68.05,67.58,66.74,69.62,70.35,69.85,69.53,69.78,68.53,67.82,66.86,66.64,66.2,65.43,67.37,67.37,67.42,65.77,66.16,65.26,64.43,65.11,63.7,62.98,62.15,62.39,62.52,60.57,60.1,60.11,59.53,59.53,63.27,62.87,61.75,59.78,58.24,57.86,56.52,57.22,57.26,58.51,56.9,56.03,56.08,51.99,52.66,53.03,53.29,51.12,50.2,52.95,54.43,52.56,55.73,57.29,56.95,56.26,55.06,59.64,60.78,63.72,63.28,62.42,62.26,61.01,59.98,60.43,60.91,60.69,59.69,63.39,64.79,64.9,64.74,68.17,67.62,65.39,67.77,69.47,67.37,67.64,68.13,67,67.44,67.13,65.79,66.07,68.27,67.52,67.52,67.52,68.84,68.06,68.15,68.15,69.46,71.82,72.9,72.61,74.06,73.83,74.31,74.32,75.13,74.71,74.34,74.62,74.33,76.07,76.07,76.07,76.07,78.34,79.02,76.19,75.47,76.85,76.29,75.09,73.08,73.51,73.08,74.34,72.43,72.62,72.27,71.34,72.07,71.06,71.8,70.39,69.45,69.73,68.14,67.8,66.9,70.28,69.7,70.54,70.52,70.26,68.38,67.59,65.52,66.99,65.45,66.68,65.89,67.25,65.76,66.58,67.49,69.49,69.07,67.58,68.41,69.92,70.37,70.84,70.55,69.89,69.89,70.08,70.08,70.08,70.65,69.8,69.89,70.28,71.72,71.18,70.02,70.09,68.76,68.44,67.1,67.64,67.85,68.12,68.12,67.9,66.98,68.29,69.1,70.11,68.46,67.93,68.05,67.73,68.92,69.01,67.46,68.26,67.02,68.04,67.12,65.85,64.38,64.38,63.54,63.87,62.65,62.51,65.34,65.7,65.86,66.49,66.48,66.98,66.94,67.27,66.85,68.84,69.45,68.88,67.64,66.13,66.13,65,64.77,66.12,66.29,65.32,65.31,66.99,67.22,65.97,63.72,63.01,63.38,63.99,64.83,66.52,66.67,66.67,65.05,64.87,64.69,65.21,63.74,67.13,66.57,67.8,69.21,70.13,69.67,67.79,67.62,68.43,68.45,66.96,67.22,67.38,66.48,65.3,64.71,63.76,63.96,62.48,61.3,61.98,62.18,63.71,62.77,63.49,64.92,64.61,64.37,64.37,66.41,65.02,65.09,64.19,64.19,64.02,63.63,63.38,63.78,64.13,63.12,63.38,62.83,62,63.66,62.31,61.3,61.7,60.89,62.5,62.5,60.47,59.8,59.85,60.73,60.97,61.52,62.34,63.71,62.17,61.49,61.93,61.76,60.22,59.68,59.68,58.95,59.5,59.56,60.77,60.58,59.58,59.56,60.08,61.52,62.84,61.87,61.39,61.3,59.98,60.88,60.63,63.06,62.17,60.73,62.04,61.77,61.75,62.73,61.41,61.24,60.55,59.15,59.54,58.57,57.97,57.02,57.57,57.08,56.9,56.24,57.07,56.42,56.65,57.94,57.27,56.85,57.05,57.12,55.79,55.79,55.79,56.96,58.6,58.63,57.66,57.21,57.42,56.99,55.71,55.39,55.1,55.85,55.72,55.36,54.31,52.17,52.57,52.12,50.84,52.26,54.41,55.59,54.48,54.98,53.62,52.8,53.09,53.05,53.03,55.64,55.11,54.48,53.94,53.94,53.94,54.75,55,56.5,55.75,56.1,57.36,58.53,58.6,58.18,59.02,57.82,57.71,58.23,58.07,56.54,57.66,57.06,57.5,58.44,60.47,60.3,60.04,59.16,59.44,58.75,59,60.02,58.52,58.49,59.21,58.22,59.06,59.06,59.06,60.59,59.72,59.72,59.6,59.66,59.92,61.16,61.03,59.76,59.53,58.38,58.44,58.99,58.41,59.27,60.53,62.01,62.21,63.73,63.86,63.77,63.77,65.43,66.55,66.81,66.34,65.63,66.69,68.29,68.73,68.52,68.52,69.84,70.49,70.8,69.33,69.3,68.12,67.14,67.98,67.96,66.65,65.69,64.98,66.4,66.62,66.5,66.63,66.18,66.18,65.58,64.64,65.28,64.8,64.78,64.73,66.96,66.64,65.46,65.47,65.71,65.84,64.28,64.36,64.36,64.8,65.62,65.77,64.87,63.88,63.79,63.54,64.77,66.4,65.27,64.21,64.01,64.11,62.67,63.57,62.97,62.43,61.16,61.1,61.81,60.85,62.08,61.87,60.73,59.73,59.49,60.31,60.39,61.17,61.29,61.49,61.24,61.35,62.63,63.28,62.98,62.43,63.27,63.22,63.82,64.1,63.28,63.5,64.35,63.14,63.06,62.35,62.06,62.06,61.02,61.26,60.81,61.17,61.71,61.9,62.78,62.78,64.09,64.87,64.94,68.25,68.77,72.03,74.2,76.33,76.33,81.74,80.44,82.91,84.68,76.07,74.87,77.46,77.46,77.05,73.98,73.88,72.98,75.95,74.61,74.84,76.01,74.8,75.07,75.13,75.4,74.06,73.84,74.64,74.89,76.81,74.85,76.71,75.84,74.77,72.44,72.48,70.88,70.95,71.73,71.99,72.08,71.51,70,69.75,69.64,71.43,70.38,70.61,71.24,71.89,72.02,71.3,72.54,74.82,74.26,73.69,74.81,73.05,72.5,72.22,72.99,72.7,72.61,73.33,74.24,74.24,74.24,74.26,74,74.1,72.07,72.77,72.53,71.66,71.06,70.94,70.12,69.56,71.02,71.27,72.16,72.26,73.55,74.41,72.95,72.82,74.33,75.04,75.04,75.04,75.04,75.04,75.06,77.69,76.91,78.17,79.12,80.78,79.72,81.91,81.34,84.69,84.61,86.15,86.02,84.6,88.09,87.61,86.39,89.38,88.78,85.56,85.58,85.05,87.72,90.85,90.61,88.69,88.99,88.25,87.83,90.24,90.75,93.29,93.15,90.98,88.86,89.96,87.58,87.97,88.21,87.48,86.57,86.78,86.72,85.59,85.59,73.82,75.53,76.6,77.95,79.3,80.97,81.14,79.07,80.27,80.27,80.27,80.82,82.5,81.89,82.14,82.13,82.01,82.09,82.09,83.67,83.67,83.98,83.78,84.37,84.46,87,85.24,87.35,86.5,86.08,86,87.3,88.04,86.99,87.25,85.77,86.09,85.83,87.01,85.71,84.97,86.6,87.18,88.28,87.72,89.25,89.12,90.12,88.74,87.98,88.74,88.38,87.36,85.49,86.67,87.39,89.05,90.05,89.49,89.07,88.21,88.21,88.69,87.91,87.51,87.5,88.52,87.39,88.11,88.31,88.76,90.23,90.07,89.99,91.34,91.89,92.25,93.93,94.1,93.01,93.28,92.96,91.87,90.29,89.49,90.4,90.98,90.8,91.3,90.42,90.34,90.64,93.01,92.79,91.88,91.82,91.54,91.62,91.22,92.29,94,92.99,91.69,90.64,90.95,92.72,92.58,91.99,90.84,92.06,92.72,93.95,94.82,94.13,95.19,95.39,95.41,97.55,96.12,96.28,95.25,94.43,95.98,96,94.56,96.1,97.13,97.13,98.84,98.17,97.31,97.31,96.81,96.87,95.12,93.74,92.29,94.03,94.12,91.6,93.85,94.56,93.76,94.54,95.18,96.23,95.3,95.3,95.01,93.2,94.11,93.24,93.14,95.1,94.2,95.99,96.17,96.96,97.57,95.53,94.82,93.26,93.02,92.94,90.67,92.29,93.09,93.13,93.16,92.8,93.24,93.34,91.77,92.56,93.5,92.33,90.84,91.02,90.81,92.29,90.64,89.02,89.89,89.87,90.48,90.87,90.61,90.62,90.62,90.62,90.38,91.39,90.6,93.2,92.99,93.96,92.89,91.88,91.97,93.72,94.38,94.69,94.19,93.73,92.85,92.44,92.73,92.64,93.12,92.98,93.97,96.69,97.1,94.7,92.3,92.02,91.97,92.43,91.8,93.19,93.95,94.21,93.26,91.81,92.2,92.2,92.2,92.2,91.07,93.49,91.56,91.83,89.59,90.05,88.45,87.5,86.24,85.91,87.7,87.23,88.54,88.48,88.43,88.14,89.61,89.72,89.81,88.39,87.15,84.45,86.39,87.24,85.28,85.93,85.37,85.12,86.45,85.96,85.96,85.96,85.96,88.2,87.54,87.98,87.44,88.14,88.62,90.52,89.91,90.46,90.91,89.47,88.76,89.2,89,87.87,89.51,88.25,88.25,89.19,88.74,89.46,90.66,90.35,90.3,90.29,90.22,90.04,88.34,87.39,87.82,87.47,86.15,86.92,86.92,87.18,86.02,85.02,85.65,86.48,89.07,87.38,86.42,85.76,84.79,84.62,84.56,83.52,85.12,85.14,83.76,82.78,81.07,81.07,80.45,78.87,78.93,77.34,75.84,77.31,76.83,76.83,77.38,78.27,79.41,78.98,82.17,81.29,81.72,81.99,82.36,83.19,84.55,82.71,85.2,84.98,83.87,84.9,84.07,85.03,85.75,87.65,87.87,87.54,87.95,87.15,87.45,86.39,86.72,87.64,86.68,85.85,85.65,84.78,85.79,85.92,86.11,86.89,87.76,86.11,85.84,86.74,86.3,86.3,86.53,86.02,85.89,85.23,86.96,85.68,85.36,85.07,84.11,83.82,84.21,83.4,83.41,83.1,83.61,84.77,85,84.1,84.02,83,83.52,83.13,83.55,83.55,81.63,81.84,82.63,82.15,81.42,82.82,83.03,83.09,83.18,82.37,82.62,82.62,81.62,80.74,78.16,78.84,79.31,78.95,79.2,78.83,79.92,80.36,80.74,81.9,85.07,84.1,83.96,84.02,83.06,81.89,80.68,81.13,80.34,79.65,78.17,76.79,76.52,75.75,75.07,76.17,77.7,77.7],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,101.12,100.64,99.82,100.28,101.03,102.5,103.76,104.62,105.15,105.16,105.27,105.97,105.92,106.48,106.2,106.11,106.11,105.94,105.98,105.97,104.57,104.4,104.4,104.4,107.02,106.62,106.26,106.26,105.42,105.77,104.51,105.35,104.3,102.76,103.2,104.17,104.53,103.18,102.62,104.09,105.97,106.33,105.79,104,104.59,103.31,103.33,103.65,103.29,103.82,103.27,105.85,106.28,105.08,106.17,105.68,105.06,105.15,105.86,105.85,105.81,105.33,104.36,104.43,105.93,106.86,106.34,105.85,105.66,105.16,105.52,107.08,107.24,107.11,106.93,107,106.63,106.63,106.27,104,104.24,105.21,103.7,104.89,104.96,104.12,103.28,103.69,102.74,103.02,101.58,101.95,102.67,102.4,101.33,100.65,100.15,100.26,100.6,100.68,100.67,101.71,103.1,104.21,105.36,105.15,104.85,105.47,106.21,106.21,106.21,106.21,108.67,108.38,108.69,109.03,108.6,108.53,108.8,108.23,106.8,107,107.48,107.13,107.84,108.22,107.53,107.51,107.48,107.33,108.47,110.21,110.17,109.13,109.15,108.74,109.31,108.74,108.69,108.6,108.32,108.93,109.61,110.5,110,109.84,109.96,110.08,110.47,109.95,110.44,109.42,109.54,109.42,109.68,109.21,108.85,109.68,110.31,109.78,109.78,109.89,109.89,109.24,109.35,110.03,109.78,109.11,108.99,109.51,109.67,109.02,108.83,109.16,109.68,109.4,108.98,109.54,109.22,107.81,107.76,107.76,106.71,107.89,107.76,107.61,106.35,105.92,105.87,106.15,105.71,106.25,106.23,105.76,106.54,107.31,107.55,106.55,105.88,105.73,105.94,105.28,106.76,108.02,108.51,108.19,108.74,108.74,110.87,110.93,111.14,110.86,111.41,111.04,110.7,111.22,111.18,111.43,112.59,112.66,112.67,113.01,113.01,113.74,114.05,114.45,115.55,116.1,116.54,116.68,117.15,117.2,118.51,119.1,118.57,118.74,120.21,120.23,120.23,122.46,123.11,123.11,123.16,125.28,125.15,124.91,123.88,122.24,122.24,120.32,122.08,122.33,121.59,122.44,123.02,123.02,123.17,122.87,122.82,123.42,124.12,124.64,124.03,123.56,121.13,122.88,124.59,125.29,124.89,124.3,123.96,123.18,125.09,124.9,125.03,124.89,125.09,125.29,125.04,125.14,124.44,124.34,124.34,124.34,128.39,129.53,129.53,130.27,129.93,129.51,129.2,129.53,130.82,130.37,129.79,130.04,130.08,131.76,130.76,129.28,129.08,129.06,127.22,126.16,128.28,127.12,123.89,118.03,118.23,119.57,116.79,116.79,116.04,115.54,117.24,118.63,120.98,119.75,120,118.72,119.58,121,122.29,120.54,118.66,115.69,114.93,116.98,116.08,116.71,117.26,119.2,119.99,118.95,119.09,118.4,117.33,116.78,116.78,117.93,112.61,113.42,116.43,114.87,115.57,117.18,116.82,116.3,116.45,118.23,117.8,118.41,119.04,118.45,118.31,118.95,119.26,119.33,121.03,121.21,121.05,120.64,121.68,121.34,121.91,122.72,122.72,122.94,122.75,122.75,122.75,122.71,122.94,122.4,122.88,124.31,124.89,124.63,124.08,124.74,125.24,125.64,125.41,123.93,122.55,122.63,122.79,122.12,120.26,121.27,121.1,122.76,123.11,123.58,124.66,123.96,124.55,124.96,125.44,124.2,124.82,123.88,121.68,123.2,123.95,122.99,122.01,122.03,121.65,121.64,121.83,119.14,118.99,118.62,117.69,119.01,120.45,121.24,119.79,121.19,123.43,123.43,123.97,124.5,124.34,123.97,122.33,122.95,123.52,123.37,124.06,123.14,123.19,124.24,122.96,123.03,122.93,123.78,123.68,123.43,121.79,119.38,122.11,121.28,121.21,121.64,121.25,121.36,122.14,122.41,123.45,124.53,124.61,124.8,124.91,124.89,124.03,123.97,123.34,122.83,121.84,122.2,123.79,123.47,124.65,126.14,126.14,127.92,129.3,129.31,130.38,130.38,130.76,131.27,129.98,131.74,132.43,132.56,131.69,130.95,129.91,129.91,128.19,128.39,123.39,123.96,121.64,123.16,124.76,123.76,123.07,123.52,120.22,120.66,116.17,115.71,115.52,117.2,119.73,118.46,121.49,119.61,120.97,120.63,122.82,121.53,121.64,119.13,119.32,119.09,118.42,119.19,117.89,117.47,118.23,118.23,119.14,119.9,121.13,121.6,122.08,123.3,120.36,119.72,117.44,118.41,115.9,115.51,117.99,119.16,116.75,117.47,115.33,114.63,111.38,110.15,110.15,104.63,105.56,109.66,109.32,109.32,109.32,109.32,106.85,109.45,110.35,111.57,110.13,111.2,111.2,112.27,111.66,111.44,112.88,113.17,112.64,112.48,112.38,113.46,112.78,112.87,112.28,113.46,113.55,114.07,113.85,114.01,113.34,111.06,111.06,113.96,115.49,115.46,114.16,116.24,116.35,117.06,117.24,117.03,117.59,117.16,117.74,116.8,117.99,119.19,118.67,117.96,117.19,114.84,115.38,117.45,116.29,116.27,117.16,117.89,117.8,118.03,118.03,118.13,114.58,117.04,116.77,114.89,115.83,117.48,117.46,118.6,118.66,119.11,118.86,119.08,118.46,118.59,119.46,121.09,121.37,121.68,120.66,121.26,121.35,121.58,121.26,121.84,121.58,121.58,121.58,121.58,121.58,121.58,121.58,119.75,117.99,116.9,116.58,115.75,115.07,115.73,115.04,116.07,116.35,116.19,116.25,115.53,115.34,115.7,116.12,114.72,114.39,112.52,111.48,111.47,113.48,113.47,114.07,115.44,115.82,115.41,114.88,115.34,115.38,114.55,116.52,117.23,116.11,116.26,115.76,115.17,116.55,116.21,118.69,118.82,118.19,118.54,118.78,117.62,117.79,117.61,118.22,118.45,118.45,117.62,117.26,114.95,117.25,116.98,118.09,118.58,118.83,118.3,118.07,118.58,117.55,117.66,115.18,113.17,112.44,112.06,112.48,112.98,112.98,111.73,112.82,111.45,111.53,112.31,112.94,112.62,112.67,113.12,110.66,111.73,111.86,111.76,113.09,112.63,112.65,112.78,115.17,115.79,116.44,116.84,117.97,118.85,120.1,120.1,120.17,119.95,120.41,120.59,120.59,120.7,120.27,120.43,119.5,118.83,119.54,118.95,116.57,116.94,116.75,117.91,117.19,117.72,119.06,119.06,121.29,122.75,122.63,122.85,123.16,123.16,123.58,124.26,124.53,124.9,125.48,124.77,125.23,124.81,124.81,127,127.28,127.43,127.77,127.44,128.47,127.37,126.4,127.28,127.9,127.22,126.44,125.84,126.24,127.22,127.66,128.02,127.86,127.23,128.52,127.7,126.36,127.26,127.56,127.98,127.87,127.77,127.95,131.21,130.83,131.45,130.73,130.35,130.09,130.11,130.16,129.9,130.68,130.2,129.21,129.21,129.21,129.21,126.74,128.77,126.74,129.67,130.27,130.27,131.22,130.63,130.72,131.31,131.54,130.35,131.26,129.97,130.14,127.5,126.8,127.7,125.5,126.75,125.47,126.09,127.37,130.4,130.15,129.37,129.37,130.33,130.15,129.38,128.48,126.68,127.81,128.24,127.74,127.74,123.47,122.49,119.88,115.48,116.58,115.15,115.25,116.5,113.33,107.59,108.51,106.05,101.37,95.21,92.86,92.92,91.36,90.41,90.41,92.24,98.82,106.76,101.95,105.9,104.24,103.32,98.67,97.32,97.33,101.46,103.5,105.71,105.67,106.5,104.01,107.27,106.78,105.36,108.68,107.43,105.31,104.53,106.12,105.21,108.05,107.99,107.99,110.3,107.16,107.16,107.16,107.16,107.46,110.22,111.37,111.24,110.7,108.77,109.44,109.97,111.61,112.49,112.26,111.36,113.29,116.18,116.99,119.71,119.5,120.5,121.94,123.52,123.96,124.88,126.6,126.12,126.31,122.75,121.83,117.6,123.34,122.65,122.1,122.78,122.55,123.16,123.08,121.58,122.96,120.14,121.74,120.83,120.96,121.84,124.07,123.52,122.56,123.05,121.75,124.45,123.37,125.33,124.37,123.97,124.08,124.99,124.27,124.27,124.27,124.07,123.75,122.33,122.02,118.58,121.23,123.3,122.97,122.45,121.97,121.97,124.26,124.77,126.99,127.21,126.15,125.9,126.23,124.97,125.19,125.55,127.25,127.21,126.77,124.98,126.39,126.38,126.97,128.17,126.75,126.12,127.12,125.8,126.91,127.85,128.68,128.11,128.22,127.37,127.59,127.59,127.59,127.52,126.1,126.74,128.42,128.57,126.64,126.64,125.79,127.33,127.99,127.93,129.16,129.01,128.68,128.91,129.05,128.4,127.87,129.29,128.72,129.12,128.22,128.45,128.32,128.28,127.91,127.44,125.5,127.24,127.24,129.42,131.66,132.86,135.67,136.03,138.46,139.39,138.66,141.5,142.09,140.53,140.01,139.43,139.43,142.92,143.63,144.95,145.53,144.38,146.31,146.39,146.43,146.11,145,144.56,146.48,146.14,145.57,146.01,145.77,146.15,146.42,146.18,145.91,144.39,144.88,145.66,145.6,146.68,150.58,149.9,149.9,148.88,148.34,147.78,150.15,153.69,153.69,153.83,155.43,156.75,155.77,154.26,156.39,155.79,157.07,156.38,157.43,155.92,156.4,154.01,151.1,153.43,154.91,156.47,154.8,157.19,160.52,161.16,161.47,161.47,161.24,164.32,166.41,165.45,165.15,163.96,164.71,164.71,162.07,164.78,158.21,162.02,160.63,161.45,158.01,157.66,156.99,158.55,158.6,159.55,162.32,162.59,163.43,163.39,165.04,162.72,159.35,158.37,155.15,156.92,159.36,160.5,160.76,159.37,160.52,163.06,164.35,162.2,162.39,162.27,162.59,161.34,162.5,161.79,161.91,162.13,162.14,158.94,155.71,159.42,158.51,159.09,158.35,158.69,158.69,157.37,157.37,157.37,157.37,160.21,160.35,161.23,156.26,153.74,149.92,153.4,151.98,155.16,153.18,153.47,154.67,154.93,155.96,156.44,155.93,159.21,157.63,157.38,158.1,158.71,158.08,158.5,158.2,157.64,158.17,158.12,159.28,160.81,159.99,158.5,158.2,152.99,157.76,157.71,157.72,158.76,158.66,157.37,157.26,156.8,157.21,156.2,156.45,154.94,153.58,152.61,156.04,156.86,156.26,154.46,152.95,151.04,149.59,150.47,150.47,150.47,152.02,152.77,150.65,151.75,149.02,151.74,150.98,150.66,151.45,151.95,151.95,152.32,153.32,153.02,152.81,150.33,149.79,150.67,149.01,147.55,150.17,151.47,151.43,151.53,150.97,151.78,153.42,155.4,155.9,159.1,162,163.4,164.85,163.9,165.94,166.3,167.52,166.65,165.62,166.59,166.59,162.98,161.89,161.89,165.22,165.17,164.86,161.37,160.87,157.15,155.36,151.96,150.36,151.18,153.2,155.66,154.19,153.7,155.94,158.77,158.54,159.57,159.79,156.8,157.33,156.21,158.98,158.93,157.41,157.81,161.93,161.24,161.24,162.74,161.74,161.17,159.96,158.98,159.91,161.73,162.64,162.81,162.16,161.67,162.47,162.62,162.62,160.05,161.12,157.04,154.49,151.96,152.58,151.59,153.1,152.54,155.42,157.64,156.9,155.33,156.43,155.3,155.45,158.76,155.92,152.59,155.76,156.01,157.3,157.21,156.63,158.77,157.89,157.26,157.26,157.26,160.04,160.21,155.6,155.55,155.55,154.15,157.12,155.61,153.61,154.76,154.34,150.02,151.69,150.33,150.69,148.19,147.53,142.94,145.93,147.48,147.9,150.39,148.79,149.88,148.83,149.03,150.64,151.27,151.27,147.91,146.74,149.99,148.74,148.14,146.99,144.47,144.47,141.85,144.61,144.89,146.62,144.16,145.16,141.93,137.76,135.41,135.01,140.32,137.44,138.23,138.44,140.71,145.58,146.53,146.53,148.7,153.15,153.54,153.75,152.63,154.31,153.08,151.96,151.11,151.5,151.78,149.39,146.86,147.4,146.5,143.84,146.62,148.41,147.98,146.38,147.39,148.66,150.49,148.05,145.24,145.83,144.12,146.64,146.64,146.48,146.48,146.48,146.48,147.49,143.75,142.92,143.18,140.64,144.35,145,145.61,146.99,144.21,146.05,147.48,146.1,145.71,145.31,146.28,149.49,149,149.97,149.73,151.63,152.48,152.63,154.21,154.28,151.97,147.4,145.45,143.79,144.37,141.81,140.76,143.36,142.83,142.95,144.7,146.77,147.74,146.41,144.16,141.66,142.85,144.32,142.6,144.69,144.84,146.45,143.85,144.63,145.52,146.32,146.32,147.26,151.19,151.86,152.47,151.29,151.05,151.38,151.93,151.85,152.9,150.72,151.52,152.56,153.9,154.3,152.93,151.95,151.95,155.92,157.7,157.68,159.61,158.08,158.02,157.27,155.41,154.65,155.55,156.44,152.27,154,153.43,151.09,151.03,150.86,150.89,149.82,153.29,154.11,155.9,156.29,151.94,152.26,150.57,150.57,151.23,149.18,148.31,148.31,144.37,145.13,142.96,144.32,141.67,143.19,147.43,148.13,149.17,148.11,148.11,144.2,144.18,143.31,147.97,146.25,148.33,148.88,147.51,146.87,147.34,148.84,149.83,149.36,148.05,150.68,151.18,151.1,151.1,148.56,150.35,152.24,151.39,149.91,154.37,152.74,152.88,153.09,152.56,152.39,152.63,153.57,153.57,155.03,154.48,153.82,153.09,152.77,154.17,151.72,151.95,152.31,151.22,150.61,152.39,152.07,152.69,153.79,153.22,150.35,148.77,145.11,144.13,144.78,143.3,144.23,144.46,143.87,142.52,142.53,142.53,142.53,140.46,141.03,141.87,141.87,142.97,144.45,144.47,142.66,141.04,142.77,146.33,144.22,145.03,146.96,149.11,149.63,149.45,149.56,149.84,149.26,149.37,149.67,150.26,151.26,151.22,150.79,150.66,151.14,149.81,150.76,150.21,151.28,150.28,150.38,150.06,148.04,148.04,149.95,149.79,149.91,150.29,150.2,152.54,154.23,154.62,155.36,156.34,153.72,152.02,148.69,148.73,147.53,149.3,147.18,147.18,150.02,149.76,149.58,150.08,150.3,152.3,151.75,153.16,153.96,154.5,151.91,150.05,150.3,150.93,152.52,153.39,153.79,155.63,155.75,156.53,156.25,156.53,156.02,156.18,156.32,155.21,155.43,157.61,159.07,159.26,159.26,159.26,159.26,158.12,159.72,159.06,159.09,160.52,161.82,163,164.37,166.99,168.27,169.79,169.09,167.59,168.23,168.86,170.6,171.11,168.71,170.13,172.18,175.97,177.55,174.31,172.82,176.23,177.15,180.35,182.99,182.9,184.1,182.27,182.37,183.39,181.69,179.05,178.6,177.72,181.3,181.52,181.28,184.36,182.55,182.09,179,176.9,175.82,175.89,174.48,177.07,176.92,176.92,177.48,179.68,177.46,176.44,178.61,178.51,178.43,179.65,178.93,181.18,182.85,178.65,175.65,175.84,176.17,176.84,175.9,177.37,177.37,175.11,176.09,173.51,172.74,171.78,172.41,174,174.84,176.35,172.73,175.71,176.02,176.6,178.17,178.66,179.91,180.45,181.56,180.2,178.1,177.34,179.02,178.64,181.16,183.16,183.16,181.57,180.37,177.9,176.98,178.49,176.5,176.81,174.09,174,173.47,170.62,166.74,169.73,169.29,169.29,173.4,174.44,177.48,176.51,172.92,175,175.01,171.67,170.74,169.32,169.66,170.79,167.15,169.28,167.67,168.55,172.61,174.51,174.51,178.65,176.27,175.69,178.31,177.89,177.98,178.58,183.08,182.56,183.44,182.36,182.18,182.71,182.71,183.66,182.69,182.47,182,182.9,182.6,181.51,179.02,182.68,179.47,176.46,179.11,179.39,179.84,178.53,180.08,178.93,181.44,183.94,181.01,181.17,181.63,181.91,183.97,183.19,182.78,182.78,182.78,181.82,182.31,182.31,184.41,188.12,191.44,194.32,196.09,194.55,193.78,193.71,196.43,199.62,199.46,197.87,197.92,195.27,196.78,196.99,198.2,196.69,197.49,198.56,197.51,197.29,201.35,201.53,201.53,207.36,205.93,208.42,210.22,210.12,209.54,208.99,213.56,213.56,214.29,214.32,214.15,213.92,217.99,219.07,219.01,218.97,216.29,216.78,212.04,211.91,211.36,211.96,211.42,217.06,218.5,218.5,222.93,223.33,220.74,220.65,222.64,219.4,220.5,217.4,217.6,215.48,217.24,212.97,214.91,217.24,216.19,215.43,215.88,214.29,210.13,207.35,207.99,202.47,204.49,205.11,210.07,205.52,207.2,207.2,209.77,209.05,208.84,208.84,208.84,212.12,208.66,207.96,208.81,208.53,209.5,209.66,212.58,211.85,213.4,212.73,210.92,213.58,211.08,212.47,212.23,210.6,207.85,210.22,212.6,212.13,210.23,211.4,211.29,213.22,213.75,212.34,211.49,212,208.11,210.19,210.67,211.01,210.81,211.95,213.96,216.66,214.88,216.2,216.46,218.89,221.65,223.47,223.46,222.74,227.11,228.48,230.63,224.98,224.98,225.44,224.47,219.17,218.83,216.29,216.26,213.86,206.84,205.74,210.11,210.43,213.57,208.24,196.14,171.82,189.4,191.66,190.25,191.3,191.3,197.9,199.05,200.6,207.9,204.21,207.9,207.29,208.71,209.54,208.16,209.13,209.58,209.53,211.09,211.38,211.3,202.35,200.22,198.77,197.81,197.5,194.55,201.18,199.81,199.81,197.74,198.71,202.94,206.05,206.05,207.23,206.85,212.61,217.55,207.11,211.12,206.51,210.57,211.03,214.83,212.67,214.53,215.1,216.32,216.32,217.99,214,212.53,212.92,212.77,209.8,208.13,208.34,207.08,210.86,212.49,214.53,213.46,207.85,207.85,210.15,215.64,215.1,215.75,215.93,215.07,211.5,210.48,211.07,208.76,209.82,209.48,207.7,209.1,211.82,209.97,208.29,209.46,208.69,210.36,214.38,214.53,215.18,213.51,213.89,215.02,215.05,217.65,215.59,215.51,215.01,213.46,212,211.39,213.9,213.22,213.73,216.12,220.01,217.9,217.9,217.9,217.9,214.69,218.93,218.37,216.32,214.06,214.06,210.14,209.98,210.68,210.02,212.48,213.17,216.55,218.25,218.11,216.11,213.11,215.28,215.82,216.14,210.39,211.91,212.1,213.38,211.85,211.93,211.93,212.82,215.54,213.83,213.97,214.49,213.92,211.26,211.8,211.8,208.85,208.33,208.95,202.94,206.38,203.9,204.38,205.94,201.48,202.25,200.96,201.1,200.95,202.38,204.26,206.71,206.2,206.2,205.79,205.42,206.36,207.7,206.46,202.75,194.54,194.58,195.13,189.73,184.51,170.07,180.31,173.22,189.03,183.44,185.61,187.17,185.27,187.77,189.7,187.24,186.91,190.45,191.38,195.02,195.76,195.76,196.88,199.1,201.17,201.17,201.17,200.89,201.7,204.84,205.61,208.56,208.25,206.22,206.21,204.82,204.98,203.73,202.01,202.97,205,206.05,206.04,209.92,207.36,204.66,204.53,206.17,205.12,206.14,208.04,208.71,209.85,208.5,206.65,209.25,210.49,212.39,210.22,209.76,209.49,211.87,212.7,216.21,219.3,221.14,218.4,217.18,217.31,217.45,216.23,216.78,217.5,216.55,216.13,215.53,216.72,216.64,217.94,217.49,217.49,217.25,224.88,228.45,226.43,223.93,222.16,222.05,224.32,222.85,220.07,221.48,222.82,224.26,228.42,228.42,233.32,236.36,232.95,236.93,238.77,237.85,234.26,232.73,232.86,233.81,231.56,232.24,233.93,233.33,230.43,231.1,229.07,232.57,234.97,238.38,237.37,239.44,242.36,244.52,244.52,245.25,244.64,247.45,246.04,248.48,248.48,249.23,249.91,247.73,246.03,245.42,243.33,245.44,249.99,261.87,261.91,260.73,265.34,262.66,262.66,255.88,260.39,263.69,259.89,268.65,269.36,269.32,265.68,269.27,275.9,274.29,280.24,280.34,286.27,286.27,281.28,274.26,277.92,274.61,278.08,277.7,278.91,280.1,275.15,274.87,266.01,265.11,272.14,265.59,265.59,265.78,270.69,274.01,274.48,269.29,269.29,272.36,278.71,275.78,276.28,276.68,276.39,273.91,277.67,274.02,269.73,270.43,267.64,270.41,275.3,275.35,274.98,275.32,277.2,275.98,274.95,274.95,274.95,283.11,286.85,283.81,279.2,283.69,283.69,292.48,296.81,295.55,294.6,292.67,289.43,288.25,293.25,294.11,288.86,291.31,291.44,291.53,291.25,287.6,298.88,296.55,293.95,296.33,307.86,314.88,314.88,314.83,311.01,310.27,308.96,312.12,313.89,310.38,310.38,313.08,319.98,320.91,321.44,317.11,307.39,296.29,301.93,303.8,288,296.3,300.55,297.42,293.96,293.59,293.31,301.71,291.52,291.52,281.38,285.4,293.58,292.78,291.52,283.4,278.91,293.52,286.55,290.16,291.74,291.83,307.55,305.3,310.92,308.62,316.12,317.53,325.09,319.39,321.3,324.16,325.45,323.02,326.17,330.65,327.27,327.27,323.81,325.06,325.06,325.06,325.06,343.2,342.54,340.92,342.7,345.59,342.21,335.41,332.17,330.72,326.65,336.92,345.95,355.89,355.01,355.02,353.35,362.29,365.59,364.5,373.61,368.52,363.7,349.7,357.3,350.54,350.75,360.6,378.61,379.08,381.8,388.09,389.16,395.19,381.18,377.83,395.26,378.85,379.43,382.68,384.93,375.42,380.94,380.9,372.82,364.96,370.01,374.46,367.28,370.01,375.52,365.05,350.34,350.34,361.76,361.12,362.8,352.9,354.65,340.63,335.55,337.92,351.54,348.23,349.33,362.13,358.76,358.34,365.79,365.79,368.81,373.1,375.31,378.08,368.47,356.81,361.67,360.58,357.91,359.7,361.92,361.21,362.7,362.19,361.66,351.34,350.74,355.14,362.67,356.5,355.81,356.51,349.63,346.8,346.75,349.14,350.31,355.13,355.13,355.13,355.13,357.83,362.48,359.82,357.66,364.61,376.64,373.1,382.05,386.07,382.53,377.1,377.04,377.04,370.2,370.02,351.89,356.8,354.57,349.98,352.96,343.6,342.43,339.68,345.57,349.31,353.17,345.69,344.55,344.55,339.67,333.6,313.71,321.03,330.23,334.54,332.19,333.96,325.87,321.49,322.39,324.68,308.25,308.25,320.31,311.39,314.06,320.68,320.68],"S&P500":[null,100,100.04,100.62,100.97,102.29,102.52,103.12,103.01,103.68,102.84,103.24,103.06,103.26,103.64,103.38,103.19,103.32,103.32,103.55,102.69,102.66,102.18,102.18,103.05,103.64,103.56,103.92,103.55,103.55,103.84,103.62,103.81,103.81,103.51,103.69,103.31,103.66,103.38,104.06,104.9,104.82,104.73,104.1,104.01,104.04,104.1,104.85,104.63,104.66,104.73,105.33,105.71,106.26,106.69,107.22,107.13,107.31,107.31,107.95,107.84,107.88,108.04,108.15,107.88,109.35,108.71,108.76,108.41,108.09,107.85,107.93,108.28,108.32,107.96,108.86,108.69,108.54,108.32,106.98,107.18,107.07,106.98,106.87,107.64,107.76,108.08,107.83,107.66,107.72,107.39,107.59,107.51,107.58,107.43,107.02,106.29,106.29,107.21,106.9,106.71,107.52,107.19,108.36,109.02,108.96,109.02,108.81,109,109.13,108.99,109.06,109.5,109.51,109.39,109.52,109.28,109.12,109.64,109.57,107.57,107.97,108.7,109.26,109.46,109.74,110.22,110.26,110.26,110.12,110.07,110.91,111.32,111.18,110.87,111.05,111.08,110.98,110.88,111.38,111.27,111.02,111.05,111.97,111.23,111.16,111.11,111.28,111.32,110.42,111.39,110.43,110.6,110.86,110.86,111.02,109.98,110.68,110.79,110.7,111.51,111.72,112.24,112.23,112.3,112.9,112.89,112.85,112.73,113.06,113.09,112.98,112.83,112.74,113.02,113.08,112.83,113.04,113.23,112.95,112.91,111.28,111.42,112.54,112.48,112.64,110.9,110.7,110.83,111.93,111.54,111.31,111.5,111.55,111.65,112.16,112.81,113.03,113.03,112.18,112.53,112.51,112.34,113.56,113.94,114.02,113.9,114.11,114.28,114.4,114.48,114.13,114.2,113.95,113.95,114.42,114.56,114.98,115.43,115.68,115.82,116.48,116.35,116.14,116.41,116.62,116.42,116.53,116.73,116.81,116.89,116.93,117.53,117.06,117.25,116.71,116.86,117.8,117.42,117.53,117.72,117.74,118.11,118.26,118.24,118.41,117.96,117.86,117.97,117.7,117.05,118.01,117.7,117.85,118.62,118.53,118.53,118.77,118.73,119.9,119.85,120.83,120.59,120.46,120.01,120,120.35,121.01,121.4,121.59,121.53,121.04,122.12,122.78,122.38,122.28,122.52,122.47,122.47,122.34,122.43,122.66,122.02,123.04,123.82,124.32,125.2,125.4,125.57,125.43,126.31,127.16,127.16,126.71,127.91,127.7,128.26,129.3,129.58,129.5,129.58,131.12,130.23,128.81,128.88,128.79,126.06,120.9,123.01,122.39,117.8,119.56,121.22,121.54,123.16,124.65,124.7,124.7,123.97,123.29,123.41,125.39,126.86,125.25,123.86,122.21,122.83,124.18,124.51,124.45,125.01,127.18,127.02,126.21,125.49,125.39,125.6,123.82,124,123.77,120.66,118.13,121.34,119.24,118.89,120.53,120.53,117.84,119.32,120.7,121.53,118.87,119.26,121.26,120.59,121.58,121.23,122.22,123.52,123.62,122.91,121.86,121.87,120.24,120.46,121.72,121.85,120.86,121.16,120.29,120.02,121.56,121.98,121.95,123.13,124.28,124.49,124.6,123.75,124.25,124.15,123.82,124.73,124.34,124.75,124.49,124.2,124.2,122.76,124.32,123.47,124.81,125.37,125.45,126.53,126.44,126.83,126.97,127.19,126.68,126.99,126.86,126.59,126.08,126.3,125.5,125.73,124.01,124.28,123.21,123.97,124.07,124.45,123.83,123.83,124.9,125.96,127.07,127.51,126.61,127.71,127.85,127.72,128.23,128.5,128,127.87,128.11,128.72,129.89,129.5,128.65,127.91,128.53,128.4,129.03,129.63,130.09,130.46,130.42,130.24,129.31,128.79,129.61,128.63,129.65,130.08,130.39,130.66,130.61,130.39,131.2,132.21,132.24,133,132.41,132.42,132.42,132.21,131.83,131.35,131.06,131.31,131.8,131.85,132.55,132.58,131.84,132.55,132.72,133.76,133.71,133.24,133.06,132.63,132.99,132.99,133.48,133.42,133.52,132.43,131.7,131.64,131.46,127.14,124.52,126.29,125.54,128.24,128.21,126.37,126.32,125.78,125.08,121.22,123.48,121.34,120.55,122.43,123.76,125.07,124.28,124.98,125.76,128.42,128.1,126.92,124.42,124.24,123.3,124.61,124.88,122.8,120.57,120.94,120.94,120.15,122.02,122.41,125.23,124.95,125.97,127.35,123.23,123.23,123.04,120.17,120.38,120.34,120.99,120.97,118.66,116.2,116.21,114.42,112.61,110.29,107.3,107.3,112.62,113.59,113.45,114.41,114.56,111.72,115.56,116.37,117.5,117.98,118.51,118.49,117.87,119.13,119.4,120.3,121.89,121.89,120.16,120.43,120.59,121.62,120.66,120.49,122.36,123.41,123.52,124.36,124.95,124.67,123.5,123.59,123.67,125.27,125.65,125.31,126.68,126.68,126.87,127.09,126.64,127.46,127.61,127.51,127.44,127.08,127.96,127.46,127.32,126.49,125.46,125.19,127.03,127.4,128.29,128.18,128.82,129.29,129.28,128.9,130.3,127.82,127.72,128.63,128.04,128.5,129.36,130.86,130.86,131.14,131.41,132.02,132.16,131.36,131.82,131.82,132.69,132.61,132.68,132.38,132.58,132.58,132.72,133.89,133.6,133.55,134.17,134.32,134.45,133.44,133.15,134.44,133.84,131.63,131.42,131.02,131.51,128.33,129.36,130.12,131.27,130.51,129.63,130.73,130.36,128.81,128.98,128.98,127.9,127.02,127.28,125.6,125.26,127.94,128.98,129.78,131.14,131.75,131.7,131.43,131.97,131.76,131.88,133.16,133.56,134.83,134.66,134.42,133.15,132.98,133.49,134.26,135.29,135.69,136.73,136.73,136.48,135.82,135.99,136.6,136.91,137.55,137.57,137.1,136.21,136.7,135.85,136.24,137.17,137.81,137.09,138.1,137.88,137.52,136.02,134.8,133.82,129.83,131.52,131.62,134.09,133.21,131.57,133.56,129.64,129.96,131.84,133.43,132.38,133.47,133.4,129.94,131.37,130.95,131.8,133.48,133.56,133.56,132.64,134.08,135.82,135.95,135.93,135.98,136.96,137.36,137.26,136.83,137.18,137.23,137.23,136.56,136.54,135.39,136.23,135.9,135.17,135.86,134.19,131.79,132.84,134.73,134.13,132.04,133.24,134.1,135.56,135.37,136.72,136.45,136.83,136.29,137.23,136.74,137.13,137.39,137.95,138.72,138.6,139.05,138.63,139.97,140.49,140.32,140.42,140.81,141.17,140.89,141.11,141.21,141.33,142.42,142.49,142.4,141.87,141.64,141.95,143.02,143.33,143.93,143.93,143.35,142.12,141.17,142.07,142.28,143.58,143.12,142.97,143.38,144.61,144.62,145.66,145.71,145.64,146.29,147.02,147.14,147.11,147.11,147.87,147.87,147.02,147.45,148.69,147.64,148.16,147.74,148.47,149.46,149.03,150.07,149.84,150.12,151.38,151.96,151.96,151.56,151.6,151.78,150.4,148.04,149.53,149.4,149.86,147.21,148.28,150.5,152.19,152.7,151.88,152.99,153.25,154.24,153.99,154.27,154.27,153.82,154.54,153.95,152.33,147.23,142.77,142.23,135.95,134.83,141.04,137.07,142.86,138.01,135.66,125.35,131.54,125.12,113.22,123.73,108.9,115.43,109.45,109.96,105.2,102.11,111.7,112.98,120.04,115.99,119.88,117.96,112.75,115.33,113.58,121.57,121.37,125.51,127.33,127.33,126.04,129.89,127.03,127.77,131.19,128.85,124.9,127.76,127.69,129.47,131.37,130.68,134.16,132.92,129.19,129.74,130.91,130,131.5,133.71,133.73,130.99,128.7,130.19,130.7,134.82,133.4,135.62,134.57,134.89,134.89,136.54,138.57,138.28,138.94,139.46,140.61,142.53,142.05,145.77,147.52,146.37,145.6,137.01,138.8,139.96,142.61,142.1,142.18,141.38,142.3,142.91,139.22,140.74,137.33,139.35,141.5,142.21,142.85,142.85,145.12,143.55,144.67,143.86,145.36,144,145.93,147.26,146.76,147.18,148.41,148.66,149.52,147.67,146.76,147.85,146.89,148.71,148.16,149.29,150.36,150.91,151.88,152.85,152.95,153.37,152.15,154.28,153.96,153.94,154.35,154.71,154.03,154.51,155.04,156.6,157.17,158.77,159.03,160.1,159.75,160.95,163.43,157.69,156.41,156.41,152.06,155.13,152.4,152.48,154.42,155.23,154.51,153.21,151.5,149.75,151.32,147.73,148.17,150.54,152.97,152.23,153.49,154.3,152.82,155.57,153.39,156.06,157.31,158.7,161.3,160.28,159.22,158.98,159,156.4,157.14,156.8,157.62,158.16,155.22,154.75,149.29,151.07,149.24,151.08,153.77,157.16,160.22,160.17,162.04,161.82,163.05,161.43,163.62,165.53,164.74,162.83,163.48,162.36,163.28,165.92,165.66,165.66,166.05,165.29,167.15,167.45,167.35,168.83,168.5,168.97,167.63,167.41,167.2,166.47,168.62,168.92,169.89,169.3,168.63,168.29,168.41,169.01,169.01,170.48,170.1,170.33,171.43,168.9,170.09,171.06,173.6,174.56,173.41,173.48,173.88,173.23,171.98,171.98,173.38,175.8,175.85,175.32,175.96,175.7,171.18,172.85,169.52,172.24,174.63,174.81,176.7,177.39,178.71,178.51,178.45,178.74,179.58,179.58,179.48,179.42,178.63,178.3,176.92,177.14,179.16,174.77,173.94,178.08,176.64,174.33,171.99,175.34,174.4,176.87,177.94,179.79,179.97,181.14,180.86,181.38,178.7,178.59,179.85,178.47,177.5,178.43,181.4,181.24,180.67,181.32,183.47,183.47,186.11,185.93,186.21,186.99,188.44,188.4,189.02,188.25,190.34,191.02,190.01,188.72,190.47,188.72,190.78,191.12,191.08,190.92,192.21,190.83,191.35,190.07,190.21,191.76,193.17,191.16,189.5,185.44,187.69,190.49,190.01,188.39,187.84,189.82,189.67,191.55,191.14,191.5,191.73,191.87,191.87,191.78,192.06,191.36,193.05,192.9,192.93,192.58,193.47,193.85,194.2,193.81,192.77,192.68,190.16,192.82,193.81,193.6,194.72,195.37,195.82,195.88,196.14,197.16,198.64,198.64,198.24,198.9,197.2,199.42,200.11,199.41,199.64,198.99,197.49,194.36,197.3,198.93,199.33,201.35,201.83,200.88,200.84,201.69,200.6,200.23,201.87,200.94,202.14,202.48,202.29,202.49,202.75,203.59,203.92,204.45,203.01,200.83,201.08,202.72,204.44,204.75,205.2,204.01,205.81,206.69,206.41,206.48,207.06,207,207,206.29,206.02,205.07,203.49,203.95,202.78,204.5,204.18,202.32,198.89,198.72,200.62,203.05,203.35,202.78,198.65,198.96,196.59,198.85,196.27,198.34,199.15,200.8,200.42,199.04,198.56,199.16,202.56,204.07,204.76,206.27,207.03,207.65,207.43,208.41,208.79,207.74,209.78,210.19,210.57,211.34,212.71,213.6,214.39,214.58,213.83,212.07,212.19,213.72,213.72,214.55,213.99,214.71,214.41,213.73,214.08,214.57,214.57,209.7,212.46,208.44,205.97,208.9,207.13,209.56,213.9,214.56,213.02,215.05,213.09,211.5,214.96,213.08,210.88,208.48,212.19,214.35,215.68,215.68,218.67,218.45,218.75,218.1,217.53,218.91,218.78,214.53,214.33,213.46,213.15,215.1,215.71,212.64,212.81,212.81,208.9,206.87,204.59,200.72,201.28,198.83,198.53,197.46,202.27,206.09,207.5,209.46,204.35,205.4,204.64,206.36,209.36,205.56,201.66,200.89,204.06,204.24,199.91,198.48,198.48,196.47,192.85,195.73,200.11,199.62,196.54,200.2,199.15,197.57,191.74,190.35,195.24,194.4,191.88,190.46,194.54,198.89,201.35,203.69,203.61,205.91,203.38,206.3,207.34,208.82,211.38,210.05,206.77,207.47,209.15,206.52,204.52,205.39,204.84,201.39,200.7,202.94,200.48,200.48,200.43,203.65,203.53,200.52,194.96,196.07,190.55,190.95,195.68,188.58,189.65,190.57,196.26,189.26,188.19,182.16,182.61,179.6,179.37,183.65,182.92,186.61,179.08,178.03,178.06,181.36,179.89,181.59,185.2,189.78,189.78,188.59,187.18,190.63,187.51,188.1,189.89,187.84,183.37,178.03,171.13,170.49,172.97,167.35,167.72,167.72,171.82,171.6,173.24,178.53,178,174.41,174.29,172.76,174.59,174.59,174.86,175.49,178.11,177.97,175.91,174.29,173.51,172.99,176.31,174.84,179.67,180.73,182.51,180.81,181.04,178.96,183.64,185.86,188.5,187.97,186.72,189.64,189.49,189.18,188.95,188.15,192.15,192.02,195.34,196.12,196.49,195.07,195.51,192.99,188.86,188.43,188.98,191.65,185.19,183.96,181.93,180.5,181.05,179.1,179.1,178.37,181.64,182.84,185.63,187.6,179.49,180.09,178.06,176.78,177.99,175.98,172.97,171.51,168.56,166.81,166.46,169.74,166.15,163.65,167.88,173.02,172.67,170.9,166.11,164.87,163.79,163.25,167.49,163.53,167.86,169.78,168.65,167.3,171.27,173.31,176.13,174.83,173.76,178.04,176.72,175.99,171.59,169.77,172.09,173.74,174.71,171.08,180.57,182.24,180.61,182.18,180.68,180.12,180.98,180.27,182.72,183.8,183.8,183.75,180.91,180.62,186.21,186.05,185.83,182.51,179.88,179.54,180.89,179.56,182.13,183.46,182.34,177.8,175.82,174.24,174.42,177.01,174.45,175.48,175.48,174.77,172.66,175.68,175.23,175.23,174.53,175.85,173.8,177.77,177.63,178.87,181.17,181.79,182.52,182.52,182.15,179.31,177.94,181.31,183.46,183.33,183.3,185.32,185.78,183.37,186.05,188,190.76,188.79,187.63,190.04,187.94,186.28,186.69,188.82,188.77,189.29,186.68,186.17,186.17,182.44,182.15,183.12,181.19,181.75,181.2,180.34,181.71,184.64,184.77,181.94,182.19,178.83,176.24,175.98,178.87,177.63,180.75,178.75,180.35,182.69,179.68,180.22,181.23,181.53,181.25,183.83,184.88,187.55,188.24,187.15,186.68,187.35,187.35,187.54,187.53,186.75,189.23,188.84,189.46,189.63,189.61,188.48,188.65,188.81,185.83,185.11,188.74,190.29,190.22,188.02,186.7,185.35,188.78,188.86,188,188.84,188.52,188.22,188.78,187.57,189.8,191.6,191.32,191.35,189.2,187.82,189.46,191.94,191.94,191.94,190.77,192.65,195.45,195.05,195.51,194.77,195.97,196.2,198.03,199.4,199.56,201.99,201.25,201.25,200.3,199.25,199.99,198.46,197.57,199.83,199.76,200.65,203.11,203.35,203.35,202.95,201.34,200.77,201.25,202.61,204.11,205.84,205.63,206.42,207.89,208.38,206.97,207.04,207.87,208.46,208.42,207.09,209.13,209.44,208.88,205.99,205.46,204.38,206.22,205.35,203.9,203.96,203.74,204.91,202.54,201.01,199.46,199.43,200.8,200.25,202.46,199.73,201.07,202.33,205.27,206.06,205.73,206.1,206.1,205.23,203.8,203.15,203.44,204.81,203.64,203.89,205.61,203.11,203.26,202.82,200.91,197.62,197.17,197.96,195.04,195.09,196.24,195.7,195.72,193.03,194.6,194.34,196.64,197.88,198.91,199.76,198.51,197.52,199.61,199.59,196.92,195.25,192.79,192.46,193.86,191.08,188.82,187.92,190.17,191.4,193.41,197.06,198.91,199.26,199.83,200.03,198.41,201.51,201.34,205.18,205.51,205.75,206.02,207.54,207.12,207.96,207.96,208.09,207.68,207.88,207.69,208.47,209.7,208.56,208.44,207.63,209.28,210.14,210.97,211.94,214.83,215.4,215.38,216.36,217.63,214.43,216.64,217,217,217.92,218.23,218.31,217.69,216.46,214.73,213.99,214.38,217.41,217.08,218.31,218.17,218.33,218.33,217.52,216.3,218.2,220.89,221.37,222.02,222.2,223.37,223.22,224.91,224.77,221.15,223.92,226.31,225.59,226.11,227.97,228.1,229.41,229.19,226.06,228.23,229.55,228.45,228.45,227.08,227.37,232.17,232.25,231.37,231.77,231.38,232.59,234.45,234.17,231.79,232.98,235.38,233.84,233.58,236.2,235.74,235.07,233.54,235.02,236.35,238.45,239.22,238.89,238.16,237.49,239.54,239.81,239.81,239.32,237.59,237.85,234.92,237.52,237.43,237.78,235.53,237.28,233.83,231.02,230.54,229.21,228.71,226.7,228.68,231.42,231.47,230.41,232.76,233.5,229.83,229.04,231.13,234.03,236.45,236.76,236.76,237.97,238.36,238.3,239.46,242.26,241.76,242.04,242.26,242.87,242.21,240.42,242.11,242.11,242.17,240.38,238.95,240.86,241.13,241.49,244.36,244.31,244.03,244.66,245.33,247.41,247.99,247.9,249.8,250.43,250.43,249.79,249.4,248.64,249.62,250.01,250.24,249.21,249.88,251.43,252.71,252.71,254.08,254.34,254.53,257.13,254.88,256.28,257.01,258.65,255.05,253.05,251.25,253.96,253.56,247.69,246.42,249.15,249.35,248.12,252.04,248.58,244.01,236.7,239.15,237.3,242.77,243.91,243.92,248.03,248.97,252.99,253.49,255.96,255.45,256.53,254.24,257.16,256.35,256.76,255.22,255.21,257.79,257.79,252.34,251.93,251.17,246.84,249.7,250.81,253.49,255.39,256.77,257.09,257.16,256.42,260.77,260.26,260.99,261.65,261.16,262.22,261.89,263,260.55,260.58,260.14,262.48,259.96,262.48,264.35,263.8,265.4,267.44,265.41,266.65,266.6,267.66,267.17,267.05,264.59,265.16,265.08,265.78,266.21,265.33,260.39,261.46,260.72,263.92,270.6,272.61,273.63,273.9,273.11,273.17,271.52,267.93,268.98,270.05,270.05,271.5,272.44,273.26,274.82,273.78,273.78,275.32,275.99,276.11,277.78,277.27,277.96,276.25,275.43,277.68,276.18,276.17,277.22,276.15,268,267.77,270.68,272.65,275.66,275.66,275.55,272.51,269.59,268.44,267.84,271.21,272.71,269.69,270.11,270.11,265.94,266.36,266.67,271.55,270.98,273.69,273.69,276.08,277.78,279.26,278.46,274.4,276.93,275.63,277.09,275.69,273.59,275.57,276.64,277.65,275.02,276.87,276.96,276.21,279.09,279.07,279.07,279.75,280.42,279.2,274.44,273.07,271.8,271.83,267.52,271.76,266.98,263.71,266.66,261.9,263.35,256.25,254.31,255.55,252,257.36,259.01,256.25,259.02,258.45,258.67,263.23,263.64,260.7,259.84,254.71,256.12,257.09,258.82,246.29,231.58,231.04,227.41,249.05,240.43,244.78,246.73,246.3,240.78,241.1,241.1,235.42,241.33,245.35,250.32,252.17,252.33,253.79,254.17,255.77,259.54,257.88,255.9,257.01,258.5,258.32,266.73,268.66,268.93,270.05,271.94,272.18,271.12,266.75,266.63,264.84,264.84,270.26,268.75,269.83,269.81,270.91,272.49,272.51,271.07,273.85,274.11,275.61,274.85,275.9,272.79,275.35,273.05,272.96,272.96,272.37,274.99,278.04,278.04,280.27,281.74,283.19,282.87,284.22,286.59,286.59,284.33,284.13,285.85,286.64,285.69,286.09,284.96,285.87,287.41,287.38,287.79,287.97,290.22,290.42,291.57,291.63,290.76,290.4,289.33,284.7,288.9,287.49,289.59,289.36,291.61,290.88,294.18,295.13,295.22,294.37,294.34,292.61,291.9,290.73,295.15,293.89,295.1,295.81,296.74,294.84,294.84,292.8,294.3,296.75,295.81,296.44,297.23,298.12,300.65,300.5,301.92,301.53,301.24,302.68,304.16,305.5,303.82,302.95,301.44,303.22,304.01,305.26,306.3,306.49,306.51,307.62,306.45,308.24,307.39,299.05,303.72,303.24,304.46,302.55,304.14,307.39,307.4,305.76,307.54,309.97,313.78,314.5,314.48,311.37,312.18,312.72,309.05,310.18,306.71,307.1,311.83,312.48,312.67,307.5,307.34,304.53,302.01,303.15,298.43,301.36,306.02,308.79,310.92,310.92,312.59,310.93,311.69,312.62,312.96,313.56,312.47,312.2,314.31,314.96,311.6,311.1,310.36,306.76,309.2,311.92,313.93,315.36,316.38,316.38,316.28,315.18,314.74,312.43,313.02,315.01,316.96,315.87,315.89,317.94,318.44,317.82,316.13,316.94,316.74,316.74,310.21,313.8,315.52,315.63,317.21,318.5,318.47,318.06,316.69,318.4,315.73,314.12,310.28,316.39,317.87,316.82,316.81,311.84,312,312,312.32,314.06,313.17,315.35,312.07,314.46,317.02,315.32,313.95,314.07,311.11,313.52,311.75,307.61,310.17,309.5,309.24,304.54,302.69,305.76,306.52,302.35,301.52,296.95,300.35,299.23,300.85,295.61,290.67,289.52,297.96,300.09,300.43,300.43,301.76,301.99,309.56,311.47,311.12,314.29,317.99,320.52,321.36,325.23,324.46,322.4,325.77,324.42,327.01,327.41,325.81,325.68,329.02,329.98,328.64,331.31,336.14,334.86,337.68,338.32,337.78,339.75,342.35,338.12,337.87,335.62,339.24,339.82,341.09,341.09,343.17,343.23,345.2,345.95,346.86,347.31,344.75,346.14,336.99,337.99,337.12,331.66,337.47,339.17,344.77,342.81,338.65,342.32,342.32,341.06,336.16,335.83,335.79,335.63,339.58,342.27,341.53,341.53,341.53,344.01,342.47,341.51,344.29,345.74,343,344.29,345.6,343.84,340.37,339.71,342.72,342.25,338.11,338.28,338.33,339.05,333.91,339.45,341.83,346.88,353.09,352.5,351.88,354.06,353.85,352.71,353.64,355.94,355.34,353.48,351.05,351.79,348.74,350.26,349.27,350.39,350.32,352.84,351.96,350.79,348.3,349.9,353.6,352.27,352.27,350.22,348.52,346.48,349.46,347.77,346.21,344.66,348.58,349.17,354.38,354.38,351.7,351.61,353.41,350.68,350.09,349.21,349.89,352.46,354.8,356.85,356.07,354.41,356.52,356.32,356.24,352.29,353.44,349.57,351,352,354.03,349.76,347.94,350.36,352.46,353.43,352.36,345.95,344.19,345.44,350.91,335.62,336.68,344.58,343.25,347.75,346.51,345.11,338.49,335.02,334.25,327.5,315.39,330.3,328.65,327.82,327.82,333.05,335.21],"SK하이닉스":[100,103.03,103.5,103.5,105.36,105.48,107.81,106.06,105.59,104.78,106.88,106.29,108.16,105.24,105.24,104.9,106.06,107.93,106.41,106.41,105.71,104.2,104.2,106.76,110.14,108.39,109.44,111.89,115.5,115.97,120.28,117.95,117.25,114.92,114.92,113.87,115.62,114.57,118.41,120.28,120.51,124.24,124.24,124.24,125.17,125.87,123.08,125.17,125.17,124.24,127.27,122.84,116.55,118.18,112.94,111.66,115.62,117.48,116.32,118.65,117.95,117.02,110.72,107.23,108.86,108.86,111.19,109.79,115.03,113.75,111.89,111.89,114.69,118.88,117.25,113.75,114.57,108.97,110.96,110.84,113.4,112.94,115.38,118.18,118.41,119.58,118.65,117.72,120.75,118.88,117.25,115.15,116.08,114.22,113.87,114.22,115.97,116.08,114.69,117.02,116.2,119.81,121.21,122.14,122.14,125.17,124.94,125.87,125.87,129.14,129.14,130.3,130.3,132.63,132.63,129.6,131.47,128.9,129.6,128.9,127.51,129.84,126.34,130.54,128.44,130.07,130.07,133.1,134.97,133.8,132.87,131.47,133.1,130.77,130.77,131.7,132.17,135.9,134.03,137.06,138.23,141.26,141.03,146.39,149.18,151.05,151.52,151.52,157.34,161.31,156.64,159.67,157.11,154.55,153.38,158.51,158.74,155.24,156.88,160.84,160.61,164.57,165.73,165.97,165.03,165.5,166.2,165.97,170.16,164.1,155.71,159.44,150.58,153.85,152.68,158.51,152.68,149.18,149.42,154.55,149.65,150.12,143.12,151.75,151.75,154.08,154.78,156.18,156.64,158.97,158.51,158.74,159.44,158.28,157.58,159.67,159.91,160.14,158.74,162.94,167.13,166.43,169.23,172.03,174.13,176.46,179.02,179.95,185.78,184.62,188.11,193.71,193.71,201.17,201.17,192.07,193.94,193.24,193.24,193.24,193.24,193.24,193.24,193.24,206.76,207.69,206.29,200.7,196.27,194.64,188.58,184.15,189.28,197.44,190.68,190.44,183.45,182.75,186.01,191.61,198.83,194.41,196.74,194.64,192.07,193.94,192.07,191.14,191.84,194.41,191.14,192.31,193.47,191.38,198.14,202.33,197.44,198.37,193.71,192.54,192.07,179.02,180.42,184.38,181.59,180.65,177.16,183.45,183.45,181.35,179.02,177.16,176.46,179.95,186.95,186.95,179.49,178.79,178.79,172.49,175.06,178.32,178.32,178.55,181.12,179.72,184.85,182.28,179.25,169.93,169.23,173.43,169.46,173.43,172.73,175.29,170.86,165.73,166.2,168.76,176.69,175.99,175.52,170.4,171.33,173.43,168.3,163.64,163.64,165.73,172.26,171.1,173.66,181.12,180.89,180.89,180.89,178.32,175.99,179.25,176.92,180.19,180.65,183.45,179.02,179.02,180.42,182.52,192.07,192.77,194.64,194.17,197.9,209.79,211.42,208.86,209.32,209.56,208.86,206.06,206.53,193.71,195.8,189.74,187.18,187.18,189.51,189.51,190.68,187.41,193.24,187.18,187.88,187.41,189.28,195.8,196.27,195.8,193.01,197.2,204.9,196.74,196.74,191.38,192.07,201.63,203.03,196.97,196.97,193.71,193.24,193.47,193.47,194.64,194.41,200,200.7,199.07,197.2,202.8,202.1,204.9,207.69,207.69,222.14,220.51,221.91,220.28,220.98,221.45,217.72,213.05,209.32,212.12,212.12,211.89,206.06,207.93,206.06,206.06,201.17,202.8,195.8,196.04,204.66,206.29,208.62,197.67,196.5,198.6,194.64,199.77,195.1,200.7,198.14,200.93,198.83,204.2,203.5,202.33,199.53,206.99,208.16,206.53,208.16,210.49,204.9,190.44,194.87,187.65,193.71,200.7,200.23,201.17,199.53,193.94,194.17,185.08,188.11,186.01,181.82,175.06,175.76,176.92,176.92,174.13,173.66,174.13,182.75,186.01,189.04,190.68,194.64,192.07,193.01,192.77,193.47,187.88,189.28,186.48,183.68,176.92,178.32,178.55,175.06,173.66,181.12,179.95,181.82,183.68,184.38,178.79,178.79,178.79,178.79,174.83,170.4,171.79,167.13,167.13,163.17,163.87,165.97,165.97,163.87,160.84,168.76,163.87,162.47,164.1,160.14,165.03,163.17,161.07,155.48,150.82,156.18,155.71,158.97,158.97,159.21,169.23,164.34,163.4,165.03,169.93,169.93,173.66,167.6,164.1,167.37,163.4,162.7,157.34,158.74,161.54,161.54,165.27,165.03,167.6,166.67,162.24,164.34,160.84,158.97,153.85,155.71,152.68,151.28,154.31,152.68,144.06,144.99,142.42,140.56,136.6,139.86,140.79,140.79,140.09,143.59,141.03,141.03,141.26,134.5,135.9,136.83,138,148.25,152.21,151.75,144.76,149.18,151.05,151.28,150.58,156.18,155.24,155.71,164.34,173.89,167.37,171.1,176.92,172.26,176.92,176.92,176.92,176.92,178.79,171.33,172.73,176.92,177.62,180.42,172.03,174.13,171.79,176.46,178.79,178.79,175.76,175.29,171.79,163.17,163.17,163.4,162.47,158.74,158.74,155.48,155.24,157.81,155.71,156.88,158.74,158.04,158.51,164.34,176.92,177.39,169.93,169.46,171.1,168.53,172.96,178.55,178.09,186.25,182.75,184.15,181.59,181.35,183.22,182.75,182.05,185.78,187.41,186.95,184.62,190.68,187.65,188.81,182.98,186.95,183.22,186.48,184.15,184.15,188.11,187.41,187.41,186.25,187.18,177.16,173.43,171.33,173.89,173.66,167.6,166.9,165.27,163.87,160.61,158.51,157.58,155.94,153.61,154.08,153.61,152.21,155.24,151.75,151.75,151.75,152.45,155.71,156.64,153.15,148.02,147.09,148.48,147.79,156.64,156.88,153.61,155.94,155.48,160.61,163.64,162,163.17,166.43,161.07,163.64,159.44,157.11,162.7,169.93,175.99,174.13,177.62,177.39,173.89,174.13,179.02,182.75,183.68,180.89,184.62,186.01,179.49,183.92,179.25,181.12,177.39,175.76,167.83,170.86,168.53,170.86,173.66,173.66,179.25,179.25,178.09,175.06,178.09,176.69,172.03,173.43,167.37,170.16,170.86,170.86,180.42,180.89,179.49,186.48,193.47,190.91,196.5,193.71,192.54,192.54,192.54,185.31,185.08,186.95,192.77,191.61,193.01,194.41,190.91,194.17,189.74,191.61,191.14,185.31,185.31,187.18,187.18,188.58,188.58,184.15,186.48,187.65,189.28,192.07,188.81,180.42,180.65,184.38,181.12,186.48,193.24,193.24,193.47,189.98,191.14,193.71,197.44,198.37,194.64,194.87,191.84,189.51,193.94,194.41,194.41,198.6,199.3,198.83,192.77,188.58,190.44,190.44,191.84,192.77,193.01,188.58,187.65,183.45,181.12,183.68,187.88,188.11,188.11,187.88,194.41,204.9,206.53,216.32,216.78,218.18,221.45,220.51,218.65,218.65,220.98,223.78,219.35,219.35,220.75,220.28,219.81,219.11,227.04,230.77,230.54,234.27,234.27,228.9,231.24,230.77,232.87,231.47,235.43,230.07,230.07,230.07,224.48,228.21,219.11,217.95,220.75,226.34,227.74,234.27,231.47,230.3,232.63,233.1,237.76,243.59,244.76,237.76,241.26,242.42,240.09,231.93,228.44,220.51,216.32,204.9,214.69,216.32,219.81,221.21,215.85,215.85,207.69,199.3,193.01,192.31,187.88,187.41,170.4,160.84,174.36,161.77,183.45,196.97,188.11,194.17,195.1,194.17,182.75,186.48,185.55,193.71,200,196.97,198.14,196.04,189.74,191.84,191.84,189.51,196.04,191.14,189.51,195.57,192.54,189.74,192.54,194.41,195.1,195.1,195.1,188.81,188.81,192.07,192.07,198.14,196.97,199.77,194.87,187.88,190.91,189.04,192.77,196.04,194.41,189.51,189.74,190.91,189.74,195.57,189.98,194.87,194.17,206.76,204.43,210.72,212.12,209.32,211.66,206.29,198.6,191.14,199.07,202.33,200.93,199.07,197.9,196.04,200.47,196.5,197.2,194.87,198.37,198.83,196.74,199.07,200.47,197.67,195.1,193.47,193.01,193.47,193.24,193.47,192.77,193.24,191.61,196.04,193.94,192.07,195.1,193.01,193.71,193.94,198.83,193.01,190.68,190.21,188.11,189.04,187.88,189.74,189.51,188.81,188.11,186.95,186.95,182.05,174.83,167.37,173.66,175.99,179.49,183.68,184.38,181.35,175.06,175.29,175.99,183.45,183.45,182.75,185.08,180.19,178.55,182.75,186.48,190.91,189.98,191.61,195.1,196.97,189.51,194.87,196.5,193.24,192.31,195.8,195.8,195.8,195.8,193.94,193.47,194.41,193.24,193.24,199.3,205.59,201.63,203.03,198.83,202.1,198.6,195.34,194.17,195.57,193.94,192.54,193.24,190.44,186.25,185.55,189.74,193.94,200.7,201.17,200.47,201.63,202.8,205.36,209.09,228.44,228.67,228.44,228.9,225.64,233.1,229.84,226.57,231.7,230.3,227.27,234.27,254.08,259.91,268.07,275.06,268.07,280.89,271.56,269.23,272.73,273.89,273.89,278.55,276.22,270.4,262.24,270.4,275.06,275.06,269.23,270.4,276.22,276.22,293.71,304.2,305.36,313.52,321.68,310.02,300.7,310.02,304.2,297.2,303.03,304.2,304.2,306.53,299.53,314.69,300.7,299.53,286.71,285.55,291.38,303.03,303.03,291.38,297.2,291.38,292.54,293.71,293.71,293.71,307.69,308.86,303.03,293.71,310.02,318.18,322.84,317.02,346.15,329.84,329.84,336.83,342.66,331,326.34,315.85,318.18,310.02,319.35,326.34,318.18,327.51,326.34,331,321.68,321.68,314.69,311.19,310.02,314.69,307.69,313.52,308.86,327.51,328.67,333.33,333.33,334.5,335.66,326.34,320.51,325.17,319.35,320.51,320.51,321.68,322.84,308.86,310.02,308.86,306.53,314.69,303.03,303.03,298.37,306.53,307.69,307.69,300.7,301.86,303.03,286.71,278.55,273.89,276.22,273.89,282.05,282.05,285.55,285.55,278.55,286.71,286.71,292.54,291.38,296.04,299.53,293.71,300.7,299.53,299.53,297.2,285.55,286.71,298.37,296.04,299.53,301.86,294.87,290.21,284.38,284.38,289.04,293.71,299.53,293.71,291.38,297.2,290.21,285.55,286.71,291.38,287.88,283.22,278.55,279.72,286.71,287.88,287.88,283.22,277.39,276.22,272.73,278.55,276.22,272.73,270.4,265.73,265.73,262.24,270.4,279.72,282.05,279.72,275.06,270.4,262.24,245.92,234.27,236.6,236.6,236.6,242.42,238.93,238.93,240.09,244.76,241.26,242.42,241.26,241.26,248.25,251.75,248.25,249.42,247.09,243.59,247.09,240.09,244.76,248.25,250.58,250.58,242.42,249.42,249.42,249.42,249.42,245.92,242.42,243.59,241.26,233.1,240.09,233.1,233.1,228.21,224.94,223.08,219.11,219.11,213.29,214.45,218.65,229.37,226.34,227.74,228.21,224.48,229.6,233.1,237.76,236.6,248.25,240.09,248.25,250.58,245.92,247.09,249.42,250.58,254.08,252.91,250.58,248.25,258.74,261.07,257.58,256.41,259.91,278.55,277.39,278.55,273.89,269.23,270.4,265.73,271.56,279.72,275.06,276.22,283.22,279.72,287.88,280.89,283.22,282.05,287.88,289.04,284.38,280.89,290.21,296.04,297.2,298.37,293.71,297.2,296.04,305.36,305.36,305.36,299.53,292.54,291.38,296.04,290.21,298.37,299.53,301.86,299.53,296.04,294.87,296.04,291.38,277.39,277.39,275.06,275.06,264.57,280.89,280.89,280.89,280.89,289.04,290.21,286.71,286.71,286.71,301.86,307.69,308.86,296.04,304.2,310.02,306.53,306.53,306.53,306.53,285.55,286.71,286.71,286.71,291.38,300.7,300.7,278.55,275.06,275.06,275.06,275.06,270.4,270.4,270.4,270.4,289.04,289.04,287.88,287.88,280.89,275.06,275.06,279.72,282.05,275.06,270.4,272.73,271.56,263.4,264.57,261.07,259.91,258.74,263.4,256.41,251.75,254.08,262.24,262.24,263.4,257.58,251.75,258.74,252.91,255.24,262.24,257.58,256.41,255.24,255.24,250.58,250.58,256.41,257.58,254.08,262.24,257.58,262.24,264.57,258.74,262.24,263.4,252.91,251.75,240.09,247.09,249.42,251.75,251.75,249.42,249.42,249.42,242.42,247.09,245.92,241.26,230.77,231,228.21,227.04,224.71,220.28,221.91,214.92,210.26,213.52,221.45,222.14,219.11,212.12,203.96,207.69,215.62,214.69,218.88,220.98,218.41,217.48,219.11,219.11,230.07,235.43,233.1,237.76,238.93,233.1,233.1,234.27,233.1,231.7,228.21,226.34,224.94,227.27,227.27,229.6,224.48,221.68,213.99,217.48,217.48,217.48,225.41,226.34,223.08,224.71,221.91,218.18,217.25,219.35,221.68,215.62,217.25,221.91,215.38,213.75,212.35,213.99,210.72,210.72,210.72,210.72,220.98,216.78,214.45,212.59,209.79,205.13,205.13,200.47,194.64,192.31,191.14,189.28,188.34,193.71,193.71,200.93,209.32,209.56,212.59,212.59,210.26,219.11,221.21,222.61,221.91,223.31,216.55,210.26,210.96,213.99,217.95,218.88,209.79,194.41,192.77,195.57,196.97,192.77,196.97,201.63,204.43,207.93,207.69,217.95,211.89,213.52,213.29,204.43,206.06,201.17,198.6,198.6,202.56,198.37,193.71,195.1,198.14,197.44,190.91,188.81,188.81,183.92,183.68,189.98,189.04,191.84,190.68,186.95,182.75,184.15,182.52,181.82,184.62,181.35,179.49,179.49,177.16,174.83,174.83,176.46,176.22,188.81,189.74,193.71,200.47,201.63,203.5,202.33,199.77,200,200.47,198.37,199.3,204.2,204.2,204.2,213.05,213.05,213.29,211.42,206.29,213.05,213.05,214.92,207.69,211.66,221.21,221.21,217.95,211.19,217.72,213.75,216.55,214.45,215.62,212.59,207.69,216.08,212.12,209.79,208.39,208.39,205.36,203.5,209.09,207.23,202.33,199.53,194.17,196.5,189.04,184.38,184.15,195.8,195.1,194.87,202.56,206.29,203.5,199.3,206.06,202.56,206.99,206.53,203.26,196.97,197.2,195.34,207.69,211.42,213.99,210.49,206.76,208.16,206.29,204.2,205.59,204.43,207.69,203.26,199.3,203.73,206.99,208.62,208.62,210.26,209.32,206.76,206.76,206.76,203.5,202.56,201.17,203.26,201.4,210.72,214.22,218.18,226.81,228.9,228.21,227.74,241.26,254.55,254.55,257.11,253.15,257.11,257.11,253.38,253.38,251.75,255.71,269,267.6,278.55,276.92,277.39,277.16,267.6,270.63,268.3,265.73,264.8,264.57,263.4,266.43,270.86,268.53,274.13,274.83,272.03,265.27,260.61,257.11,264.34,269,265.97,275.06,273.19,274.59,273.89,272.49,268.3,265.73,264.34,263.4,289.04,298.37,287.65,291.61,278.55,279.72,279.95,284.15,276.46,276.22,276.22,268.76,267.83,267.83,269.93,267.6,273.19,271.33,271.56,270.4,281.82,271.56,270.16,276.46,278.32,283.92,279.72,277.86,278.32,275.52,276.22,265.03,270.16,272.03,276.22,284.85,285.31,277.39,277.86,275.06,271.56,273.43,272.73,268.07,267.37,267.37,267.37,267.37,267.37,269,280.19,280.65,280.65,278.55,277.86,289.51,290.68,289.28,303.03,303.03,293.01,294.17,289.04,295.57,297.2,279.72,277.62,277.62,271.1,280.42,292.07,293.24,310.02,303.96,297.44,298.37,304.2,307.23,303.03,312.59,308.39,302.8,306.29,307.69,306.06,303.26,298.37,304.66,306.29,303.96,312.12,309.09,305.59,293.47,292.77,292.77,297.2,300.47,305.36,305.83,318.65,326.34,326.34,322.14,327.51,327.51,327.74,327.74,328.44,327.27,329.84,329.84,331.93,318.88,317.95,320.51,317.02,320.28,311.19,317.02,312.59,312.59,307.93,305.36,317.48,329.37,332.4,328.21,329.84,320.28,317.02,314.69,319.11,313.99,309.32,314.45,308.39,321.68,321.68,332.87,332.87,332.87,349.65,346.62,347.09,342.19,352.68,348.72,347.32,364.8,376.22,377.16,358.51,368.3,364.1,364.1,388.11,386.48,379.72,384.38,400.7,388.34,386.25,381.35,377.39,375.76,382.98,373.43,364.8,396.27,395.8,394.87,411.66,422.38,415.38,426.57,432.4,434.27,417.72,438.23,426.11,422.38,426.34,426.34,439.16,436.83,438.69,417.48,416.55,424.94,403.96,400,398.6,419.11,397.67,414.45,410.02,406.06,406.06,404.66,403.73,403.73,418.65,414.92,408.86,419.35,428.44,431.93,431.93,449.88,442.66,443.12,447.55,460.84,466.2,462.94,469.7,472.03,472.03,456.18,441.03,452.68,450.58,451.52,451.52,483.68,484.85,495.34,501.17,517.48,515.15,519.81,546.62,544.29,553.61,545.45,519.81,524.48,552.45,551.28,551.28,548.95,540.79,550.12,536.13,550.12,544.29,555.94,557.11,561.77,543.12,536.13,543.12,513.99,495.34,488.34,477.86,477.86,486.01,442.89,447.09,455.94,440.33,453.61,450.58,403.73,363.87,381.59,394.64,380.89,399.77,412.59,424.01,435.2,435.2,465.5,451.98,465.5,448.95,445.45,432.4,418.65,407.93,417.95,395.57,404.9,405.59,392.31,360.84,371.56,364.57,365.97,362.47,366.43,393.47,379.49,379.49,379.49,379.49,356.18,366.2,377.62,381.12,385.31,421.68,428.44,406.99,406.99,394.17,394.17,405.83,431,414.92,414.92,435.2,433.57,433.57,449.65,439.86,456.88,436.6,444.99,437.76,456.88,462,468.53,456.88,443.59,454.55,434.27,424.71,452.21,450.35,456.41,456.41,467.37,448.95,433.1,426.34,403.26,415.38,400.23,397.67,397.67,393.47,411.89,412.59,412.82,392.31,375.52,372.73,370.16,384.38,391.61,403.26,389.51,393.71,397.2,400.47,410.49,409.09,417.95,428.9,427.74,407.93,392.77,395.34,392.77,392.77,396.5,406.76,405.36,405.36,399.07,424.01,465.73,454.55,453.85,477.86,474.36,452.91,454.55,462,489.51,500,494.17,508.16,525.64,511.66,515.15,515.15,515.15,515.15,515.15,464.34,444.99,445.45,463.4,474.36,473.19,461.77,465.5,463.64,486.01,489.51,494.17,489.51,509.32,494.17,488.34,477.86,467.37,473.19,464.34,443.36,443.36,433.8,450.12,448.48,448.48,438,437.76,463.64,465.5,476.69,480.19,473.19,479.02,489.51,502.33,493.01,484.85,498.83,482.52,464.57,444.52,459.21,461.31,453.61,424.71,384.15,395.1,384.62,427.04,421.45,420.05,420.98,405.59,407.93,407.93,411.66,405.13,421.91,415.62,429.84,424.24,421.45,413.75,413.75,433.57,433.57,433.57,444.76,443.59,443.12,454.55,462.7,480.19,467.37,476.69,464.8,470.86,467.37,458.97,466.2,473.19,472.03,484.85,494.17,476.69,483.68,483.68,506.99,523.31,523.31,533.8,537.3,559.44,548.95,548.95,578.09,580.42,574.59,573.43,599.07,604.9,649.18,666.67,682.98,662,680.65,665.5,650.35,649.18,630.54,631.7,657.34,655.01,692.31,686.48,699.3,695.8,689.98,628.21,627.04,635.2,625.87,627.04,628.21,620.05,610.72,611.89,614.22,637.53,601.4,601.4,614.22,602.56,610.72,597.9,622.38,627.04,648.02,644.52,644.52,623.54,613.05,595.57,571.1,585.08,604.9,609.56,606.06,625.87,627.04,596.74,607.23,611.89,618.88,637.53,645.69,671.33,708.62,715.62,765.73,771.56,811.19,777.39,828.67,828.67,818.18,841.49,833.33,831,784.38,813.52,810.02,839.16,921.91,921.91,921.91,921.91,921.91,921.91,997.67,967.37,959.21,984.85,1054.78,1085.08,1131.7,1116.55,1122.38,1115.38,1188.81,1247.09,1214.45,1300.7,1324.01,1303.03,1445.22,1365.97,1349.65,1382.28,1351.98,1412.59,1442.89,1438.23,1426.57,1305.36,1412.59,1328.67,1310.02,1331,1214.45,1212.12,1209.79,1221.45,1268.07,1235.43,1254.08,1300.7,1286.71,1263.4,1268.07,1344.99,1319.35,1368.3,1317.02,1331,1291.38,1235.43,1284.38,1286.71,1275.06,1351.98,1361.31,1370.63,1370.63,1396.27,1491.84,1517.48,1517.48,1578.09,1622.38,1692.31,1729.6,1762.24,1734.27,1745.92,1720.28,1729.6,1745.92,1762.24,1780.89,1731.93,1724.94,1759.91,1787.88,1715.62,1864.8,1960.37,2006.99,2118.88,1934.73,2114.22,2097.9,1962.7,1955.71,2067.6,2041.96,2004.66,2069.93,2051.28,2051.28,2051.28,2051.28,2083.92,2212.12,2216.78,2342.66,2372.96,2561.77,2473.19,2473.19,2188.81,1979.02,2193.47,2153.85,1948.72,2186.48,2226.11,2167.83,2121.21,2270.4,2261.07,2461.54,2361.31,2347.32,2174.83,2298.37,2319.35,2174.83,2174.83,2034.97,1881.12,2090.91,1934.73,2041.96,2065.27,2135.2,2407.93,2326.34,2393.94,2424.24,2571.1,2648.02,2692.31,2629.37,2717.95,2853.15,2850.82,2855.48,2848.48,3011.66,3030.3,3013.99,2997.67,2997.67,3372.96,3372.96,3731.93,3855.48,3930.07,4382.28,4277.39,4606.06,4592.07,4240.09,4289.04,4067.6,4067.6,4522.14,4524.48,4524.48,4783.22,5228.44,5335.66,5438.23,5508.16,5501.17,5501.17,5356.64,4825.17,4454.55,5163.17,4773.89,4897.44,5011.66,5333.33,5552.45,5876.46,6258.74,6442.89,6804.2,5955.71,6109.56,6799.53,6230.77,6125.87,6177.16,5967.37,5097.9,5652.68,5461.54,5130.54,4839.16,5095.57,5081.59,4300.7,4459.21,4853.15,4293.71,4293.71,4111.89,4279.72,4265.73,4473.19,4100.23,4233.1,3613.05,3265.73,3081.59,4004.66,3652.68,3675.99,3888.11,3484.85,3314.69,3310.02,3321.68,3505.83,3713.29,3834.5,3834.5,3874.13,3496.5,3941.72,4032.63,3895.1,3911.42,3934.73,4032.63,3853.15,3902.1,3946.39,3759.91,3720.28,3839.16,4156.18,4179.49,4326.34,4319.35,4223.78,3955.71,3939.39,4100.23,4067.6,4328.67,4354.31,4289.04,4340.33,4340.33,4340.33,4121.21,4114.22,4139.86,4272.73,4291.38,4291.38,4132.87,4016.32,3918.41,3918.41,3741.26,3363.64,3307.69,2941.72,2965.03,2976.69,2850.82,3016.32,2850.82,2976.69,2972.03,3125.87,3466.2,3557.11,3305.36,3431.24,3258.74,3254.08,2946.39,2638.69,2648.02,2825.17,2976.69,2923.08,2834.5,2610.72,2559.44,2666.67,2757.58,2594.41,2529.14,2699.3,2400.93,2454.55,2587.41,2883.45],"마이크론 테크놀로지":[null,100,101.68,100.7,103.14,110.61,111.8,110.93,108.33,108.93,108.33,109.79,109.69,110.12,111.74,111.36,125.49,125.87,125.87,126.08,123.27,120.51,118.61,118.61,122.02,121,119.64,119.26,120.89,121.65,123.32,120.73,120.02,120.02,117.64,120.78,117.48,118.83,118.45,123.65,127.49,127.27,129.71,130.84,130.47,133.93,134.15,133.12,131.71,133.12,131.01,132.31,130.14,129.33,125.11,124.57,124.35,126.35,126.35,128.63,128.52,127.06,125.76,128.57,126.84,132.85,133.66,138.37,139.12,138.74,137.34,136.09,136.26,139.07,138.42,141.34,140.91,139.61,141.83,138.1,141.02,143.24,153.84,155.63,155.25,154.22,156.76,156.39,154.98,154.71,152.92,154.87,154.33,149.57,147.08,144.43,144.7,144.7,146.81,146.86,147.51,151.3,147.84,143.78,146.05,144.97,149.51,149.73,153.08,150.27,151.52,150.38,152.6,151.84,155.9,158.66,157.09,156.55,156.01,157.03,146.1,148.7,150.54,151.84,153.08,156.87,159.25,161.04,161.04,166.13,166.5,166.45,168.89,168.89,170.83,175.87,175.6,165.58,168.83,170.67,168.07,165.37,161.58,168.83,166.83,173.21,172.56,171.7,175.87,171.32,174.46,170.29,161.58,157.68,157.68,165.1,162.88,163.42,165.04,169.75,170.18,168.45,172.02,171.65,172.62,172.19,173.16,173.21,171.37,161.8,161.31,163.64,158.44,152.16,153.35,154.92,150.6,151.08,154.71,156.06,154.65,148.76,151.57,158.23,160.61,166.07,160.28,164.39,159.96,164.77,164.77,163.53,163.91,168.18,170.35,171.05,173,176.41,176.41,173.54,174.51,177.44,175.6,180.95,185.55,187.18,187.12,187.5,191.72,194.53,194.64,194.32,195.18,188.69,184.96,200.7,205.41,212.82,216.5,218.45,214.07,213.04,214.66,221.65,227.16,225.16,219.59,218.61,224.51,218.56,225.38,223.54,224.57,224.89,225.11,222.19,219.7,221.05,225.38,239.77,240.15,239.94,236.53,234.04,237.82,238.58,235.39,242.32,246.75,247.84,245.45,249.89,249.78,257.79,267.32,265.91,265.91,268.83,260.01,259.36,236.69,229.38,227.22,215.91,223,225,233.77,233.82,232.74,226.52,227.54,228.57,229.44,236.53,237.99,247.56,240.37,238.74,238.74,228.63,229.87,226.24,222.51,236.31,243.4,253.68,247.84,246.48,232.52,234.36,231.71,231.66,231.66,232.25,239.5,238.04,231.33,232.03,237.82,233.12,232.74,236.31,234.25,225.49,236.58,229.92,220.89,213.2,237.45,227.33,216.45,218.67,228.3,230.68,235.12,235.39,239.23,239.23,242.97,241.02,239.45,251.79,259.63,262.88,264.12,257.68,265.75,281.55,290.8,292.05,298.81,295.4,321.27,321.59,323.48,318.4,327.81,325.43,330.9,330.47,318.83,293.34,300.65,283.55,278.63,282.14,282.14,270.89,278.95,288.91,269.7,262.23,259.52,273.16,273.16,284.58,282.63,279.49,282.79,292.26,278.25,273.92,265.26,254.92,257.58,271.32,257.14,248.81,253.19,248.32,252.27,257.47,262.34,262.82,276.03,284.96,280.41,286.8,292.26,305.74,296,288.91,300.22,319.43,324.51,332.74,331.98,331.98,338.85,338.58,311.63,317.86,319.81,321.48,321.54,322.67,332.2,332.2,327.65,324.95,320.24,315.1,316.29,320.62,318.99,321.65,308.98,287.66,295.4,282.79,287.55,283.77,294.81,278.57,278.57,285.93,288.04,293.89,301.62,293.18,300.05,304.92,303.84,308.23,310.88,304.22,297.73,293.78,287.72,288.91,290.91,291.99,286.85,285.66,282.95,288.96,285.77,285.01,287.01,288.91,282.79,277.98,277.81,273.92,256.98,254.87,254.92,260.12,270.24,271.86,268.94,274.35,281.76,283.23,280.47,285.5,284.2,284.2,281.01,268.07,241.61,242.75,242.97,235.93,225.87,236.04,239.72,235.82,245.29,243.83,249.24,242.1,244.37,241.56,239.99,243.45,244.75,244.32,247.62,244.32,238.96,235.82,233.06,228.73,225.16,227.11,229.82,229.11,233.82,229.17,223.48,218.89,215.15,209.31,191.72,199.03,191.56,187.55,194.86,204.11,217.1,218.18,216.02,215.37,221.48,218.83,211.63,202.6,204.82,205.79,215.96,213.42,199.3,195.45,196.86,196.86,196.97,197.89,200.22,209.47,205.14,208.66,216.61,199.57,199.57,203.84,191.07,188.31,190.53,194.97,189.5,185.06,183.33,184.58,169.97,169.26,164.07,157.03,157.03,167.15,172.78,170.83,171.7,177.22,167.75,176.95,183.98,182.58,191.77,194.32,194.86,187.61,183.93,181.71,183.33,193.51,193.51,183.28,185.28,198,210.82,206.06,202.33,206.93,206.82,214.29,213.58,213.04,224.68,213.1,208.77,208.77,218.61,225.54,228.52,227.22,227.22,227.06,228.41,224.73,230.36,231.33,232.47,223.59,221.21,225,222.19,216.4,205.25,204.71,209.15,211.2,212.39,210.12,207.85,213.96,214.34,218.45,217.15,238.04,225.22,219.43,218.18,212.28,212.88,223.65,228.63,229.65,237.55,232.09,234.42,232.14,225.76,228.19,228.79,227.33,226.3,231.39,233.5,234.85,234.85,234.85,231.44,232.85,231.33,227.81,227.87,227.6,226.73,230.3,234.47,227.98,217.86,215.1,212.5,210.71,202.27,208.39,207.85,201.89,195.13,187.34,192.86,187.93,183.01,183.98,183.98,178.25,180.14,180.3,176.46,176.89,186.63,180.41,181.11,183.93,189.07,188.53,178.35,180.63,176.73,175.49,185.55,183.66,184.79,179.92,179.6,176.84,200.43,206.01,208.82,217.05,214.29,214.23,214.23,213.31,218.67,223.76,232.14,235.28,240.85,240.26,233.01,234.69,241.72,246.32,255.36,254.06,259.69,258.5,256.98,253.35,256.82,242.91,235.93,238.53,226.95,230.63,225.92,230.68,224.68,227.98,239.02,227.49,228.57,235.66,243.56,239.34,239.02,242.32,232.47,235.01,229.65,233.5,241.72,244.97,244.97,243.45,253.3,265.31,264.99,265.85,267.26,273.16,272.94,273.27,271.37,275.11,273.16,269.59,266.02,268.4,262.5,267.69,262.99,233.82,231.87,228.9,227.16,235.17,241.07,238.96,230.74,232.03,234.2,244.05,242.75,251.41,244.37,246.21,235.23,244.7,241.67,241.67,254.87,259.9,263.47,260.34,259.09,257.31,261.8,268.34,263.42,258.01,261.9,255.36,250.32,253.79,250.54,253.25,258.17,258.77,252.06,246.59,246.48,248.21,257.14,252.81,260.61,260.61,257.09,251.03,244.75,250.54,252.27,259.36,251.35,256.82,266.56,275.81,277.06,286.47,286.8,287.01,295.08,297.94,299.78,299.89,299.89,298.21,292.37,287.93,291.02,299.73,295.08,289.88,315.31,311.26,310.12,306.66,310.88,311.26,303.95,312.12,312.01,312.01,319.1,320.18,320.35,312.55,299.84,305.57,299.24,297.78,287.28,291.02,300.32,307.2,317.53,307.79,310.23,309.79,320.73,321.05,316.56,316.56,312.5,324.62,319.26,308.39,297.67,281.93,283.39,273.7,284.42,295.4,280.3,299.19,290.69,278.52,248.76,258.98,236.58,210.01,232.63,186.53,202.27,187.72,196.37,195.4,206.98,234.15,229.98,242.37,235.28,240.91,227.6,215.85,222.35,223.05,250.92,251.84,261.31,249.62,249.62,249.84,257.68,251.24,246.37,247.29,234.85,224.08,237.61,236.85,238.96,245.02,245.18,269.64,259.15,243.83,240.58,245.73,249.35,252.11,261.09,260.82,247.24,235.55,247.46,240.31,248.48,244.16,252.38,244.7,243.18,243.18,247.84,267.59,251.46,259.25,250.76,253.35,264.72,277.16,290.69,290.58,287.61,283.93,262.55,263.47,266.45,276.08,275.76,273.16,275.05,276.79,269.7,261.31,266.18,262.39,265.96,278.79,268.94,269.64,269.64,275.54,265.64,268.99,270.45,274.35,267.64,268.99,273.32,271.1,267.69,277.11,278.79,279.49,284.85,270.67,279.17,271.05,272.67,274.57,270.89,272.67,277.6,276.24,263.53,263.8,265.96,258.44,262.34,249.68,246.75,244.7,240.26,238.37,232.63,230.84,236.8,244.05,243.29,241.45,247.24,246.27,247.62,258.82,250.7,251.52,251.52,243.67,244.32,242.8,249.4,265.31,265.42,271.7,275.87,274.57,265.96,268.94,269.75,267.69,265.91,269.05,274.4,254.11,259.31,251.89,257.58,256.06,261.96,270.02,269.97,274.24,280.57,279.38,281.06,279.27,284.79,289.66,288.47,294.26,285.98,282.14,281.17,270.56,273.16,272.4,268.99,276.41,281.17,295.35,298.48,302.81,299.84,304.98,304.38,313.47,334.74,335.44,328.68,334.58,332.25,347.29,346.05,343.24,343.24,347.56,346.81,362.99,373.97,378.25,396.86,392.91,396.05,386.42,385.71,381.66,387.12,395.83,394.97,391.02,386.69,386.74,381.17,378.52,381.93,381.93,382.36,379.92,389.18,406.82,400.7,418.07,417.26,428.08,418.94,425.7,429.98,432.41,439.94,436.8,436.8,462.66,451.84,460.01,445.24,439.83,430.25,406.33,424.19,423.54,435.23,441.67,428.08,439.66,438.85,454.6,450.87,445.62,467.97,476.24,476.24,474.78,465.64,479.11,492.21,466.88,477.44,500.65,476.84,495.29,512.77,492.91,482.2,456.33,481.22,460.23,483.23,462.18,483.28,474.95,480.79,494.75,512.77,486.04,489.77,493.94,462.12,449.13,455.03,476.14,468.56,468.29,477.33,500.05,500.05,507.31,505.9,508.44,515.64,515.69,517.26,498.65,490.64,488.47,490.58,478.41,473.38,484.25,458.39,465.53,475.32,484.09,465.53,476.52,465.75,460.06,456.76,460.77,458.87,465.26,437.5,436.58,415.58,417.69,431.28,435.01,426.84,432.52,439.02,436.8,448.59,439.56,445.02,454.17,455.3,455.3,455.36,456.39,443.89,453.25,454.76,435.77,425.65,429,429.33,435.55,444.7,435.55,436.36,416.4,417.05,420.24,427.6,436.04,443.89,451.19,448.76,459.85,433.5,434.69,434.69,438.74,423.27,417.26,426.08,430.52,424.51,424.73,416.23,405.9,403.57,407.95,417.69,408.71,410.93,412.88,401.62,408.82,417.1,419.81,420.13,437.55,443.61,440.96,443.72,434.04,410.77,406.01,380.14,383.77,383.82,383.01,382.14,380.3,380.03,388.2,389.5,400.65,393.78,400.43,395.89,398.81,398.92,400.38,399.4,399.4,398.48,391.07,394.32,397.73,402.33,397.67,399.46,403.84,402.06,391.61,390.37,400.27,400.65,400.7,406.82,395.56,387.66,384.09,384.15,382.14,381.49,378.46,381.71,379.44,374.57,361.04,359.2,366.88,366.23,363.96,365.64,369.43,371.43,365.31,372.08,373.05,369.26,376.52,373.92,382.58,382.9,385.55,390.91,394.59,403.46,409.04,397.24,403.41,418.29,415.48,415.64,408.33,416.77,449.3,453.79,462.18,466.5,466.5,451.41,466.13,454.55,460.77,448.48,441.67,446.16,464.45,465.48,459.58,462.88,456.44,450.7,463.53,447.46,449.13,443.89,490.69,488.85,510.93,510.93,510.98,502.92,520.4,508.06,504.06,518.13,521.32,510.82,517.59,511.09,508.06,509.74,514.66,517.42,526.84,526.84,502.54,487.01,460.34,443.34,448.86,436.8,443.56,425.97,428.95,445.18,440.75,457.31,443.56,439.23,437.61,455.19,476.84,492.53,485.71,486.26,519.48,519.81,507.2,491.34,491.34,490.1,472.46,480.68,487.55,480.84,466.77,504.87,482.58,443.24,409.63,417.53,429.87,409.74,394.05,375.54,395.62,431.11,435.71,429.71,423.97,428.14,409.36,423.21,422.62,432.14,443.99,428.36,421.48,412.23,420.29,403.73,399.24,396.54,390.37,389.77,389.39,391.67,379.49,379.49,385.01,393.56,396.1,383.77,375.6,379.44,362.99,359.69,379.76,368.99,382.03,385.61,398.38,385.77,380.68,367.59,372.89,362.34,366.4,389.18,381.33,403.03,384.47,375.54,372.84,376.57,360.5,367.26,382.03,396.75,396.75,399.57,398,407.85,378.46,381.22,382.9,371.21,357.25,338.85,318.4,317.64,319.91,297.67,301.68,301.68,307.36,304.87,304.22,316.23,318.07,313.1,303.14,299.13,290.31,290.31,306.98,310.44,318.45,320.02,312.82,320.24,318.51,321.16,332.95,327.11,337.66,342.53,344.37,331.66,325.49,322.84,334.9,335.88,334.74,338.42,338.04,347.67,350.92,337.99,332.52,320.08,332.25,337.23,351.95,350.11,345.56,333.44,340.8,327.44,315.53,313.1,315.53,331.17,311.85,308.5,304.65,305.9,310.12,304.82,304.82,298.86,297.62,299.73,310.82,313.53,290.15,287.39,285.12,285.98,281.93,274.89,271.1,268.72,271.1,264.5,273.7,275.97,270.62,271.1,279.87,291.99,296.16,295.56,286.31,278.03,290.64,285.44,296.86,285.28,289.5,284.36,286.96,290.58,303.3,304.33,302.33,300.05,282.52,292.42,292.75,296.86,289.23,289.39,303.9,306.06,311.09,302.87,326.14,338.31,334.31,341.45,318.56,317.86,316.99,309.31,317.21,318.89,318.89,316.07,301.68,298.27,311.96,300.27,295.89,292.42,290.48,291.23,298.7,296.92,299.51,298.92,295.4,281.6,281.76,279.87,274.24,277,267.48,271.65,271.65,270.67,265.8,274.08,270.45,270.45,272.56,293.29,296.05,307.2,304.98,309.58,314.18,309.9,308.06,308.06,307.63,305.79,304.98,316.34,334.52,331.49,333.01,339.83,345.62,333.93,326.3,338.74,341.83,337.72,324.57,336.2,326.03,325.65,323.7,325.32,335.88,334.63,324.95,319.32,319.32,311.69,308.33,317.91,314.83,313.31,312.88,310.28,305.36,307.25,307.52,300.65,307.85,300.87,297.24,291.67,293.67,292.91,306.11,306.6,311.9,317.26,314.77,331.93,330.95,323.54,320.78,343.83,341.4,326.52,322.56,309.9,308.55,316.88,316.88,342.37,343.99,335.28,340.91,338.91,338.42,335.12,328.19,332.58,330.79,322.02,314.61,330.19,334.96,348.27,337.39,334.96,329.6,327.44,331.33,329.38,329.71,324.62,333.39,329.65,349.78,344.86,351.3,365.64,368.89,358.39,357.2,360.01,376.68,400.05,400.05,387.93,369.05,373.86,374.3,366.72,365.48,362.88,353.46,354.06,364.99,367.26,374.03,372.4,366.13,366.13,362.01,356.06,358.5,353.25,354.17,361.42,362.93,348.11,341.5,345.78,345.78,335.82,331.33,328.19,338.1,344.16,345.18,349.19,346.75,352.6,351.41,351.52,350.05,355.25,354.33,355.41,364.61,384.58,385.28,386.31,382.9,368.89,374.35,378.3,375.43,366.07,360.93,354.11,348.32,369.48,353.52,347.51,343.94,344.1,346.1,343.13,352.76,344.64,344.81,353.41,360.82,368.45,378.46,380.9,380.9,380.36,381.01,378.08,379.76,378.95,380.47,383.39,388.47,378.14,381.49,382.63,377.06,367.42,372.73,371.1,367.64,369.1,352.81,368.13,367.75,367.05,368.56,373.65,378.57,375.97,373.76,379.92,377.44,374.51,373.81,373.38,374.13,365.42,363.74,361.9,368.34,359.85,349.19,355.25,357.52,361.85,375.54,381.17,392.75,394.59,393.94,391.13,398.11,407.79,404.65,417.59,417.42,414.88,419.7,425.43,415.1,417.21,417.21,415.96,419.43,411.9,414.99,411.9,410.88,402,398.76,395.73,398.54,405.63,420.94,422.94,431.76,444.75,440.53,441.34,444.64,425.81,462.55,468.02,468.02,471.1,468.94,465.37,461.8,445.56,445.13,447.56,451.57,459.69,450.92,445.78,451.24,445.83,445.83,457.85,450.65,458.98,473.54,482.9,473.65,476.62,482.68,476.46,481.98,466.23,464.02,463.26,467.97,470.67,457.79,460.88,459.31,462.99,463.74,441.18,442.8,441.72,430.19,430.19,436.74,440.96,464.88,465.37,484.09,497.02,485.44,490.31,514.88,518.24,511.2,517.1,535.61,528.25,511.42,527.16,509.52,494.75,504.6,507.47,508.66,520.83,594.43,596.37,633.82,642.86,645.29,637.93,637.93,672.62,664.23,692.69,671.48,668.72,665.31,663.58,661.26,689.99,662.99,656.76,658.93,629.49,605.68,577.76,590.48,608.55,604.87,603.79,621.43,618.83,611.26,593.61,607.85,620.67,650.05,645.08,645.67,637.5,656.06,665.58,675.38,691.61,692.05,677.98,698.05,689.94,683.33,683.28,700.7,700.7,717.91,712.01,683.39,676.41,693.56,685.28,723.54,703.84,708.55,729.55,730.9,761.63,774.57,764.94,799.95,830.36,830.36,780.25,755.09,752.22,763.64,770.35,715.53,711.74,711.69,717.48,740.37,740.37,712.12,707.2,709.63,738.04,704.71,722.67,708.17,689.88,646.65,635.55,618.29,623.81,618.24,596.75,581.44,592.05,583.6,554.98,594.26,549.3,501.62,489.29,481.6,469.7,498.21,503.68,512.12,527.27,543.34,578.73,584.36,587.82,584.36,586.2,564.18,556.55,535.23,529.55,513.31,517.15,520.78,520.78,479.33,483.17,483.71,467.42,466.83,469.97,490.53,471.92,493.61,471.75,480.14,472.67,482.95,491.88,506.33,508.66,518.24,594.59,581.71,561.2,542.8,540.31,550.97,553.3,556.87,554.87,550.32,571.92,578.57,586.26,564.5,591.13,606.33,601.46,590.26,583.44,568.45,578.19,583.93,575.7,585.39,563.2,539.23,539.66,550.49,570.83,605.14,613.69,605.52,587.93,563.31,540.69,536.69,521.32,527.65,528.84,532.31,556.06,555.41,565.37,550.87,531.39,531.39,530.03,533.28,540.26,558.44,545.83,547.46,556.39,530.84,552.27,531.6,554.65,585.82,587.66,562.23,471.27,487.66,485.5,483.12,483.12,486.04,479.6,461.63,455.41,472.56,486.31,537.12,551.46,537.93,537.93,537.55,514.39,526.84,558.39,555.19,572.24,572.24,591.88,591.07,567.32,558.39,493.02,477.54,481.66,500.54,493.72,486.58,490.58,506.49,511.58,499.46,519.1,509.09,496.1,517.64,538.53,538.53,577.87,564.72,558.33,534.85,516.29,504.44,528.73,496.86,506.66,489.94,493.51,510.5,483.06,503.03,471.21,481.87,517.53,513.42,545.4,557.95,550.43,552.27,557.36,512.55,524.57,509.63,498.54,493.29,478.57,470.18,480.03,479.44,402.27,350.22,369.97,354.65,421.37,379.06,376.35,384.31,384.42,375.16,372.29,372.29,361.15,379.92,394.64,418.94,431.71,425.11,416.02,416.4,420.83,436.8,435.17,435.66,447.08,460.77,464.61,499.4,524.51,515.8,516.5,530.3,533.82,530.84,518.61,513.15,505.25,505.25,521.54,520.45,523.81,511.15,531.28,553.3,558.71,575.16,587.45,600.38,617.64,627.87,628.68,625.54,648.48,651.19,659.2,659.2,668.83,660.61,692.15,688.58,681.82,675.11,666.94,654.17,658.77,661.74,661.74,648.92,673.27,661.47,666.18,673.86,641.83,649.95,630.03,612.88,618.99,612.72,591.02,594.32,604.6,602.06,602,605.84,620.89,590.58,567.53,583.17,590.15,588.64,605.36,643.34,669.48,691.29,672.46,677.98,654.06,668.56,660.44,634.25,626.57,636.8,629.98,630.41,637.18,660.17,643.99,643.99,641.13,642.42,672.13,710.88,711.36,731.82,757.58,814.77,850.81,853.73,859.42,865.75,913.91,880.57,890.8,900.49,875.05,848.65,851.03,886.9,905.41,985.66,994.32,1016.4,1033.33,1004.82,1063.53,1040.75,982.68,1043.13,1012.23,1038.64,1095.94,1095.13,1118.89,1094.64,1073.97,1118.56,1185.17,1191.02,1200.81,1226.35,1212.18,1210.88,1270.02,1179.82,1285.17,1289.66,1287.45,1370.67,1304.71,1325.22,1282.2,1335.66,1309.25,1236.47,1222.51,1089.66,1122.13,1211.74,1214.99,1246,1246,1279.65,1301.19,1295.94,1267.1,1226.46,1283.66,1336.15,1365.91,1427,1398.59,1304.87,1285.17,1258.17,1220.35,1344.97,1438.96,1496.7,1494.97,1551.3,1551.3,1541.07,1592.91,1583.5,1544.43,1706.82,1689.12,1858.39,1837.39,1769.59,1867.37,1871.59,1829.71,1803.84,1821.59,1962.93,1962.93,1975.11,2105.57,2151.41,2162.61,2105.47,2219.91,2355.41,2358.17,2245.02,2369.05,2269.7,2053.03,2071.92,2135.77,2075.22,2019.75,2220.45,2240.1,2227.6,2227.6,2163.31,2277.87,2258.39,2316.94,2277.98,2261.96,2321.43,2248.7,2231.44,2233.06,2054.55,2168.67,2148.54,2003.79,2106.71,2181.33,2265.64,2193.45,2305.9,2390.69,2498.32,2498.54,2404.06,2288.42,2188.04,2140.31,2067.59,1923.48,1933.01,1741.34,1828.14,1990.53,1981.82,1981.82,2044.16,2043.18,2200.92,2280.9,2275.92,2308.23,2519.81,2468.78,2474.19,2462.5,2426.52,2431.71,2637.88,2606.71,2687.88,2838.53,2728.84,2805.52,2798.48,2934.04,3119.32,3464.29,3607.09,3499.08,4041.18,4303.73,4148.16,4348.65,4199.19,3921.32,3687.99,3781.06,3960.98,4123.92,4063.85,4063.85,4847.84,5023.86,4997.4,5254.33,5603.36,5758.12,5841.83,5389.61,4675.38,5136.8,5064.34,4826.19,5388.91,5311.74,5887.39,5523.59,5644.97,6136.31,6136.31,6555.09,5691.4,5673.76,6566.88,6127.33,6197.4,6246.16,5585.93,5279,5279,5328.73,5077.81,5134.2,5366.02,5299.24,5070.35,5319.91,4893.29,4616.88,4593.89,4683.23,5253.36,5191.99,5358.28,4983.5,4871.21,4440.1,3998.92,4733.01,4453.63,4488.64,4830.47,4833.28,4769.86,4748.76,4659.09,4699.78,4931.22,5139.77,5257.9,5474.84,5090.69,5070.94,5272.35,5231.49,4926.57,5048.54,5077.92,5061.63,5047.94,5187.93,5051.08,5173.59,5184.85,5501.03,5501.03,5412.66,5561.53,5289.02,5277.38,5000.16,5019.48,5013.8,5289.5,5496.75,5649.13,5931.6,5800.22,5847.02,5856.49,5703.36,5763.42,5763.58,5938.26,5816.5,5757.36,5657.79,5887.45,5605.19,5568.18,5351.95,5157.95,4946.59,5039.18,4755.63,4896.65,4848.86,4944.1,4634.69,4748.65,4890.15,5025.76,5320.51,5055.57,4787.55,4510.77,4627.16,4303.19,3551.89,3733.77,3967.26,3923.76,4390.15,4320.56,4211.63,3890.8,3855.09,3816.4,3736.15,3217.05,3829.55,3407.95,3253.52,3253.52,3500.81,3736.26],"브로드컴":[null,100,100.88,102.05,101.21,103.54,104.87,110.01,109.44,110.23,109.11,110.58,109.6,110.85,111.84,111.98,110.94,111.76,111.76,111.99,110.69,110.49,108.59,108.59,109.55,108.77,107.06,108.48,108.71,110.92,110.22,109.87,110.85,110.85,110.03,113.66,113.99,117.38,117.33,121.48,124.38,125.42,126.37,124.84,122.55,125.12,125.35,126.64,126.89,126.49,127.09,126.14,126.25,126.98,126.13,126.54,127.88,129.25,129.25,130.69,131.56,129.36,129.23,131.02,129.57,132.16,133.48,134.11,133.88,134.68,134.92,136.38,139.04,139.11,137.82,138.79,136.59,135.87,135.91,132.7,133.56,133.21,134.51,134.56,135.73,135.95,135.17,134.5,134.41,134.5,133.38,133.61,134.07,133.93,133.64,128.51,129.81,129.81,131.38,130.9,131.23,134.04,133.71,135.91,137.11,136.18,137.04,135.64,135.95,138.49,138.15,137.23,139.11,138.26,140.34,142.1,141.96,144.95,146.83,147.85,142.01,145.99,143.8,146.43,145.3,147.18,147.96,148.17,148.17,147.32,147.11,144.11,156.35,154.93,155.94,156.2,156.61,149.48,149.07,149.24,147.76,146.19,145.13,148.14,147.42,150.57,149.91,150.66,149.12,144.56,148.07,143.77,143.16,141.14,141.14,142.28,144.38,147.2,148.52,147.98,151.37,151.92,153.75,152.97,154.11,156.27,155.68,155.48,155.43,156.21,157.88,154.16,153.8,151.52,152.58,155.64,153.75,153.06,155.07,154.41,153.06,147.87,149.99,154.13,155.84,155.67,151.7,153.19,153.34,156.76,157.82,156.67,150.86,149.43,148.49,151.13,154.84,155.25,155.25,152.99,153.19,151.45,149.95,152.18,151.82,151.26,151.7,153.91,153.46,153.42,149.22,147.66,146.96,144.67,145.75,147.79,149.24,148.99,147.72,147.12,148.66,149.68,150.96,151.37,151.11,153.82,152.8,152.32,151.53,149.04,149.89,150.06,150.03,150.05,152.15,151,149.74,155.35,160.47,162.12,159.28,159.41,168.09,170.48,166.67,167.33,163.18,162.76,162.79,161.72,163.15,167.15,167,168.86,169.91,169.16,169.16,173.46,174.84,170.4,166.78,170.74,166.82,161.93,160.73,162.1,162.1,159.66,159.68,158.92,160.96,159.31,163.23,162.41,161.99,163.18,160.65,161.16,161.16,158.55,159.17,159.97,157.81,164.02,165.81,165.87,166.85,167.25,164.94,161.45,161.86,162.35,162.35,161.71,163.28,165.74,163.64,161.01,161.5,157.79,151.91,154.06,150.79,148.03,152.36,146.69,144.65,140.12,147.66,145.82,141.02,144.66,150.13,151.03,152.13,154.7,152.89,152.89,153.34,152.72,153.17,155.85,155.38,154.68,151.4,149.46,154.11,151.72,154.16,151.76,151.7,155.89,161.46,160.46,160.08,164.48,156.56,150.47,148.88,151.11,149.62,148.95,152.18,150.11,145.39,144.76,144.76,139.86,145.45,145.58,145.16,140.59,144.2,147.28,147.63,147.08,151.69,153.19,154.64,153.32,149.19,145.66,143.41,140.3,140.67,141.54,142.99,140.93,141.52,140.51,138.37,141.61,144.95,146.72,146.23,149.59,149.51,150.35,148.4,147.74,147.09,144.97,146.85,146.5,147.77,149.6,153.59,153.59,153.38,153.2,154.84,157.47,158.71,159.26,161.88,162.59,158.47,160.22,160.59,161.91,164.91,166,162.48,160.3,160.46,159.5,159.54,155.06,154.52,151.8,150.44,149.05,148.69,146.99,146.99,150.75,152.15,151.99,153.92,149.54,128.99,124.37,124.85,127.96,128.25,129.23,129.2,133.13,133.51,138.81,137.1,135.79,138.33,136.23,133.18,132.9,133.8,133.27,135.33,134.81,133.04,130.37,129.66,127.34,126.9,128.2,128.55,126.99,129.31,127.49,126.29,128.39,130.83,131.72,132.07,133.09,134.55,134.55,134.79,136.02,132.67,142.87,147.8,142.85,141.22,144.62,145.18,144.25,147.26,148.53,150.46,152.4,153.23,152.13,150.76,151.39,151.56,153.27,152.4,153.22,152.45,150.03,148.27,150.32,142.41,140.61,143.1,142.8,146.4,145.69,140.07,140.23,140.44,140.7,134.35,136.52,130.94,129.92,135.76,137.29,141.21,135.62,135.2,140.21,143.99,147.58,146.81,137.37,138.11,138.95,145.18,145.96,140.75,139.88,141.29,141.29,141.22,144.55,144.87,144.49,144.84,145.84,148.7,142.54,142.54,139.59,140.4,146.97,151.63,156.63,158.67,156.54,156.11,153.37,149.82,148.59,150.45,143.62,143.62,152.43,154.09,155.78,156.2,155.73,141.88,143.27,146.19,145.02,151.29,153.28,153.92,154.11,157.56,154.62,156.85,160.22,160.22,158.66,158.19,161.9,164.59,164.4,163.6,166.36,164.78,163.9,167.16,165.86,169.67,165.3,168.35,169.37,171.63,172.81,172.92,173.19,173.19,173.02,174.1,172.58,169.85,171.14,168.93,166.77,169.15,167.55,168.86,170.16,166.69,163.1,162.29,165.28,165.63,166.6,164.75,178.32,180.5,183.86,178.78,182.32,179.77,179.47,182.46,181.81,183.72,184.72,187.84,186.16,186.87,185.52,186.92,187.04,186.41,188.9,190.07,194.75,194.36,195.65,196.9,195.72,195.72,193.5,193.89,193.09,191.55,190.68,192.1,195.59,195.9,194,193.94,191.39,188.76,186.37,186.78,186.72,180.22,185.52,186.97,182.62,178.08,167.45,169.13,165.38,159.77,157.22,157.22,156.32,156.1,157.64,154.58,155.53,163.22,163.23,167.57,168.85,172.13,174.14,171.83,172.99,163.36,163.38,170.8,170.46,171.42,168.31,171.51,169.86,172.89,175.51,176.83,184.5,181.42,175,175,173.63,168.9,169.25,168.62,169.58,175.31,177.12,174.54,175.12,178.01,178.14,181.92,184.77,186.6,184.53,184.85,185.36,184.02,178.14,175.28,171.1,164.42,163.67,165.89,166.46,169.38,169.32,174.27,166.82,165.02,168.18,171.25,172.23,176.61,176.68,167.17,170.29,169.28,169.58,174.07,173.62,173.62,168.35,173.86,178.77,179.32,179.75,180.87,183.06,184.64,178.34,177.32,177.42,176.76,178.54,174.62,175.35,173.42,169.4,170.1,168.4,169.59,168.84,165.9,168.58,172.88,169.59,166.06,167.79,168.59,172.56,173.02,178.34,177.21,177.79,176.13,177.88,176.58,172.2,173.42,178.03,179.1,177.01,178.29,179.89,182.19,187.36,192.91,192.37,191.5,192.52,192.12,193.83,192.68,189.8,192.22,191.09,195.16,191.46,193.65,193.45,196.34,194.28,195.61,195.61,194.24,190.87,188.29,190.26,191.16,194.15,193.12,193.54,196.4,201.36,193.76,198.5,198.91,201.14,199.09,195.96,196.28,196.88,196.88,195.33,194.44,192.55,194.13,198.04,193,192.71,192.05,189.66,188.13,183.81,185.01,189.31,186.22,188.62,189.69,189.69,189.24,192.25,196.36,199.03,189.83,195.53,195.04,193.62,187.46,187.5,191.41,194.96,196.38,193.64,193.01,196.67,199.46,199.01,195.2,195.2,190.89,193.92,189.96,187.05,179.13,173.65,175.61,168.28,167.47,175.05,168.47,175.35,168.34,165.52,152.17,161.5,151.1,134.39,143.88,115.23,122.56,103.12,119.45,118.08,118.85,130.7,133.64,149.38,141.71,147.5,145.65,137.37,145.62,143.9,155.07,155.58,160.39,156.21,156.21,159.67,164.4,158.14,158.66,163.33,158.66,152.13,159.7,159.06,162.67,164.91,162.62,169.56,166.85,159.53,161.1,162.71,162.28,164.48,168.95,169.18,164.91,161.65,163.77,159.97,168.03,167.06,171.19,168.81,169.94,169.94,173.24,176.66,173.93,178.92,178.14,183.09,190.14,189.75,194.78,195.05,193.7,193.53,180.45,184.44,186.8,190.87,192.54,195.78,185.99,192.6,191.23,188.57,189.72,188.84,190.29,193.88,192.11,193.79,193.79,195.83,192.35,196.31,197.49,196.23,191.23,193.55,192.75,191.25,192.09,194.81,193.1,192.76,190.23,187.84,192.08,188.8,189.72,191.72,194.58,197.33,201.73,202.43,202.2,200.21,201.09,199.05,204.95,202.36,201.38,202.91,201.88,202.23,202,202.73,205.17,206.49,208.66,208.33,211.82,213.25,220.86,230.36,216.28,222.96,222.96,215.33,221.16,219.35,220.96,222.5,225.39,225.47,224.78,220.98,216.1,222.12,215.98,216.55,219.18,225.63,223.76,223.8,226.43,219.2,224.89,223.59,225.28,229.33,231.4,234.92,234.34,233.61,233.39,232.6,230.83,231.58,228.55,229.36,228.96,223.01,220.9,213.29,218.08,214.77,215.77,217.31,223.99,233.96,233.81,230.69,223.07,230.92,227.41,229.44,233.93,233.8,233.81,236.09,235.48,237.73,240.94,240.08,240.08,242.61,246.69,248.52,248.01,245.59,252.89,258.55,260.1,255.68,251.88,249.29,252.96,256.81,261.01,261.75,266.95,263.46,266.05,261.36,265.04,265.04,265.3,263.55,267.11,268.97,261.21,262.98,261.36,272.37,273.75,273.83,276.06,277.17,277.7,273.88,273.88,282.12,283.73,286.76,285.66,285.52,284.95,273.17,277.5,276.74,286.71,292.94,285.76,289.1,286.26,290.37,291.56,288.75,293.87,298.74,298.74,300.47,296.38,296.86,300.98,292.62,289.88,295.4,280.83,288.64,300.74,295.17,284.45,272.49,276.52,258.77,272.5,268.81,278.7,277.15,289.19,293.74,297.06,285.12,291.46,291.96,285.07,280.9,283.62,296.11,290.32,280.21,284.82,292.37,292.37,300.07,297.24,296.37,298.22,297.99,297.11,297.91,293.2,294.86,294.12,283.8,280.89,282.44,279.57,286.34,289.85,286.47,282.08,286.44,280.24,276.52,273.08,272.64,275.56,278.01,267.89,270.33,259.46,264.51,271.28,270.25,266.44,271.34,279.5,277.19,282.08,282.29,282.87,287.29,290.15,290.15,287.68,291.01,285.52,291.79,284.89,284.74,284.99,287.9,289.15,292.3,289.17,286.1,289.43,284.72,285.4,285.31,286.66,288.75,283.92,290.44,293.11,292.92,288.49,287.59,287.59,290.73,288.43,289.02,294.97,298.39,297.32,295.84,293.22,287.53,286.06,287.85,294.26,292.6,296.79,296.23,292.01,293.41,297.38,298.18,297.73,299.03,299.65,299.57,298.19,297.73,296.25,297.04,297.48,298.64,299.86,294.05,288.08,290.88,291.89,296.36,295.74,296.95,298.38,304.65,306.46,305.43,302.94,302.17,305.72,305.72,305.05,303.69,303.15,306.01,306.51,308.29,313.13,311.66,310.83,303.96,301.61,307.51,309.79,310.17,310.12,301.63,300.68,297.89,299.37,292.37,298.19,300.25,303.41,302.75,302.44,298.1,297.94,305.67,309.14,309.21,313.53,312.91,315.84,316.61,320.7,327.95,321.34,325.31,326.6,324.37,329.92,333.17,337.01,343.34,343.36,342.65,337.1,341.18,345.98,347.55,349.39,349.92,353.1,349.36,339.87,341,343.22,343.22,335.76,346.67,340.12,340.78,339.36,342.85,347.06,362.68,361.55,358.39,388.03,381.88,377.73,393.06,381.28,390.05,396.23,396.98,402.48,408.38,408.38,414.2,410.96,413.18,408.55,408.75,407.47,412.14,394.99,391.32,380.34,381.57,382.12,382.09,366.85,366.34,366.34,354.93,346.44,336.46,327.56,332.69,328.12,342.23,333.13,344.06,359.9,364.1,370.68,356.81,362.53,360.97,368.71,375.54,363.27,352.25,355.41,370.27,366.86,355.67,356.28,356.28,354.73,347.19,356.29,361.21,360.86,350.22,359.84,355.43,366.11,350.57,353.8,366.74,361.04,354.97,348.79,364.13,372.95,370.21,374.97,369.37,375.54,368.19,384.81,386.31,388.77,394.05,387.67,386.81,385.15,389.98,377.25,369.8,370.45,360.59,356.66,359.4,363.99,352.51,352.51,360.28,367.11,367.17,364.11,360.56,361.13,344.04,343.72,355.64,340.56,354.05,357.01,370.82,356.28,356.35,345.8,357.14,348.37,351.11,361.35,357.93,373.58,350.49,335.53,333.68,323.34,322.01,326.57,338.26,358.3,358.3,356.37,352.37,354.28,346.04,344.76,351.98,347.29,341.68,332.5,317.97,319.53,323.55,305.41,306.31,306.31,309.46,304.75,305.04,312.73,310.65,306.19,301.25,298.43,293.53,293.53,292.59,296.46,306.25,306.34,296.62,295.7,295.92,297.71,303.74,301.65,312.67,314.37,318,314.84,315.2,313.96,324.22,327.79,328.94,329.49,326.32,335.86,339.58,338.74,335.11,327.29,338.11,335.05,342.91,343.36,338.87,330.85,343.05,336.89,324.8,325.44,326.09,337.94,319.96,315.85,311.07,306.6,302.24,307.28,307.28,306.04,310.3,314.47,320.9,325,309.39,313.75,307.23,308.68,308.27,302.88,296.17,293.39,287.9,283.96,285.49,286.23,276.51,272.75,280.59,294.77,297.81,294.55,282.87,268.87,264.61,264.49,269.04,262.36,267.44,267.11,267.4,264.33,276.26,280.43,282.62,283.3,279.75,290.5,288.79,287.43,280.13,272.82,285.83,291.92,296.15,288.39,311.18,318.26,315.27,322.15,314.35,314.58,316.46,317.86,325.6,327.81,327.81,325.52,320.79,320.28,338.49,338.32,332.21,325.97,323.01,318.51,326.24,334.62,341.93,350.78,352.87,342.77,341.49,337.63,334.19,344.76,339.76,339.35,339.35,340.03,334.72,342.66,343.47,343.47,340,344.15,340.94,361.47,354.38,353.17,355.14,357.48,355.67,355.67,355.82,352.78,345.98,350.62,357.29,359.38,359.78,367.7,363.04,357.18,359.36,370.26,372.12,367.11,369.37,377.45,369.62,368.21,364.43,369.26,369.99,373.3,368.9,365.86,365.86,357.23,353.93,358.62,354.91,359.64,365.07,364.62,367.74,388.7,388.8,384.02,388.39,382.41,377.68,378.69,388.51,384.57,390.99,387.6,395.42,391.15,387.57,392.67,390.79,385.06,383.75,384.24,389.31,394.09,394.66,389.71,386.39,382.48,382.48,385.4,381.82,378.83,383.46,380.58,385.38,388.43,389.77,388.86,388.78,389.79,382.1,378.52,379.88,384.85,391.89,376.15,376.68,374.81,387.08,386.42,379.94,384.71,385.57,387.71,393.02,394.03,403.88,416.43,419.1,416.71,421.71,417.43,447.69,499.25,499.25,493.48,496.32,485.26,498.8,492.84,485.29,486.9,494.01,494.27,525.44,522.83,544.37,542.68,533.27,533.27,533.22,520.71,517.49,505.04,504.72,521.16,520.88,529.87,532.85,538.39,538.39,529.43,520.92,520.15,539.18,541.83,546.69,546.94,545.84,559.22,554.97,553.7,545.7,550.86,553.84,563.91,548.61,548.89,552.73,552.03,565.15,548.13,543.63,541.59,551.05,542.51,522.59,517.78,509.71,524.66,517.55,511.7,508.08,507.3,531.45,525.7,538.47,524.88,523.26,528.95,546.67,548.12,566.92,535.98,535.98,535.76,535.83,526.46,526.78,527.76,518.78,523.94,535.44,523.18,522.15,521.65,510.21,496.57,509.29,512.25,501.38,501.76,511.09,510.22,512.9,500.54,506.06,506.09,519.23,525.76,527.31,537.23,556.3,542.53,554.44,543.28,544.89,533.1,524.37,529.65,541.26,521.92,507.86,514.99,516.77,516.84,523.95,535.23,542.22,541.08,551.52,559.7,559.85,588.19,581.69,597.68,599.18,589.44,600.61,611.65,602.74,597.09,597.09,601.31,583.72,581.33,577.94,568.67,571.29,567.58,560.92,555.1,566.53,580.07,632.25,658.69,669.38,679.7,693.99,704.59,700.03,682.09,692.48,689.22,689.22,695.31,691.79,689.48,685.7,666.74,650.27,644.39,644.56,660.27,664.96,663.78,675.7,680.43,680.43,684.91,677.97,702.69,744.03,749.74,753.31,770.24,755.57,740.14,748.06,742.16,724.86,737.15,752.1,763.62,751.06,772.2,783.07,788.4,777.07,768.87,775.37,777.12,765.08,765.08,753.46,754.01,801.58,796.34,804.18,796.26,792.08,798.88,859.49,861.39,824.84,829.29,864.31,803.93,794.35,793.59,772.69,775.4,758.95,760.02,760.5,783.83,828.06,831.42,830.26,817.92,810.08,814.18,814.18,829.45,822.38,837.4,809.32,822.8,820.75,819.51,812.32,849.23,825.65,805.14,816.43,787.9,773.38,740.04,752.17,767.36,772.05,795.15,825.65,822.3,798.74,763.47,760.84,785.13,804.91,800.49,814.16,802.06,818.72,821.62,847.74,882.22,867.46,857.11,868.62,859.51,855.24,855.88,864.82,864.82,867.65,854.27,837.94,816.11,812.03,817.51,868.04,860.78,864.08,884.86,897.49,918.67,1031.38,1065.81,1123.45,1107.27,1107.27,1065.52,1018.88,978.08,971.06,977.95,974.67,986.26,1007.92,1018.17,1062.24,1062.24,1046.32,1072.46,1064.75,1071.74,1047.95,1044.7,1053.01,1040.48,958.17,986.06,966.58,989.37,1006.02,929.66,916.89,931.45,922.78,881.63,987.04,903.13,883.47,872.78,884.08,837.09,895.26,910.74,912.96,959.27,968.67,1020.52,1018,1030.22,1019.41,1018.37,997.24,1021.93,980.53,991.4,971.68,964,1000.18,1000.18,938.57,946.74,938.76,841.58,865.04,910.44,972.23,1010.87,1030.1,1007.56,998.03,993.12,1028.44,1051.05,1062.35,1074.02,1078.2,1093.99,1060.81,1059.65,1028.75,1048.34,1055.9,1085.08,1075.5,1110.2,1142.27,1140.67,1114.81,1119.91,1081.02,1086.18,1115.12,1105.04,1105.66,1101.91,1065.85,1052.58,1062.72,1056.7,1101.05,1085.08,1042.88,1037.66,1035.38,1068.25,1102.95,1129.12,1128.08,1099.02,1082.5,1066.28,1046.62,1012.59,1017.69,1015.73,1002.83,1007.06,1008.85,1012.47,1011.98,980.83,980.83,995.64,1022.85,1032.93,1047.73,1047.18,1102.83,1099.21,1055.41,1125.38,1109.77,1380.92,1535.72,1475.7,1373.67,1341.11,1356.29,1427.3,1472.33,1472.33,1507.22,1485.04,1447.14,1424.17,1425.03,1428.53,1452.24,1404.51,1408.62,1408.62,1377.91,1383.93,1380.31,1400.58,1409.24,1458.57,1458.57,1476.2,1479.88,1476.01,1503.16,1241.66,1273.79,1267.58,1324.77,1359.24,1337.49,1366.36,1425.15,1421.22,1381.35,1443.82,1443.82,1451.87,1448.49,1431.54,1431.54,1403.83,1405.06,1392.84,1343.2,1277.29,1244.18,1308.07,1215.06,1225.08,1150.99,1151.67,1176.85,1102.34,1197.62,1133.05,1167.7,1193.13,1175.5,1201.18,1194.79,1158.98,1201.36,1170.47,1177.35,1174.83,1156.46,1101.23,1056.51,1038.88,1028.5,1035.2,1057.13,946.07,898.64,946.86,958.47,1137.35,1058.42,1117.64,1095.64,1099.27,1072.61,1050.37,1050.37,1021.01,1041.71,1086.74,1155.78,1181.34,1182.32,1174.34,1182.32,1212.18,1250.94,1233,1229.13,1258.12,1276.31,1278.95,1361.14,1427.73,1425.89,1429.08,1404.32,1416.73,1423.18,1411.2,1416.12,1405,1405,1447.57,1470.79,1486.39,1487.01,1527.8,1577.8,1603.78,1596.72,1516.86,1500.58,1502.73,1553.6,1573.01,1527.74,1548.62,1531.85,1543.46,1543.46,1535.66,1558.88,1620.31,1625.71,1659.62,1654.59,1693.29,1626.27,1657.96,1690.4,1690.4,1684.26,1669.64,1707.11,1691.75,1685.48,1692.98,1725.78,1724.98,1759.63,1740.52,1770.44,1711.35,1742.67,1773.51,1782.54,1807.85,1827.02,1858.96,1804.17,1773.08,1828.86,1799.43,1853.12,1865.96,1873.4,1866.82,1921.68,1898.7,1911.85,1881.81,1878.25,1811.6,1788.62,1778.98,1806.01,1807.42,1830.64,1844.4,1896,1826.83,1826.83,1832.05,1857.55,1880.34,2057.19,2123.29,2068.12,2270.23,2209.17,2210.64,2236.56,2211.44,2126.48,2121.44,2118.93,2081.15,2082.07,2084.34,2064.62,2054.98,2014.25,2026.6,2047.98,2077.4,2078.57,2060.88,2066.53,2122.37,2119.42,1994.16,2191.17,2113.95,2158.18,2175.5,2145.89,2145.34,2104.92,2090.42,2114.93,2175.38,2224.03,2291.11,2371.03,2312.61,2270.59,2227.1,2161.93,2205.17,2184.35,2146.51,2201.55,2162.05,2182.08,2088.46,2103.69,2104.86,2091.65,2177.16,2130.47,2089.81,2321.76,2365.19,2442.23,2442.23,2475.34,2371.64,2343.94,2338.04,2340.62,2397.2,2463.91,2495.79,2536.83,2496.28,2211.01,2087.41,2096.57,2002.7,2026.41,2090.79,2097.49,2145.83,2151.36,2151.36,2163.09,2146.26,2149.09,2126.05,2135.39,2109.59,2111.74,2110.08,2042.39,2119.11,2163.59,2178.33,2087.9,2107.13,2160.51,2160.51,2043.12,2019.78,1999.45,1966.03,1995.52,2044.29,2047.05,2031.64,2035.14,2033.97,1967.75,1892.32,1907.43,2045.09,2112.78,2091.28,2105.53,2034.34,1997.48,1997.48,2042.75,2048.71,2051.66,2043.43,2029.24,1999.45,2041.34,1976.17,1962.96,1958.47,1927.88,1950.55,2044.17,2030.1,2123.9,2104.43,2098.22,2063.82,1978.99,1995.95,1973.77,1940.72,1964.74,1907.43,1981.14,1955.22,1958.41,1900.73,1847.04,1802.38,1901.28,1925.73,1932.24,1932.24,1931.51,2051.54,2153.88,2180.17,2282.39,2332.76,2339.09,2437,2447.75,2497.33,2454.88,2470.48,2596.29,2579.64,2596.97,2568.95,2456.11,2490.63,2564.22,2587.87,2558.51,2625.22,2613.43,2534.31,2641.44,2631.8,2575.71,2560.29,2701.58,2611.89,2584.37,2525.16,2566.25,2546.66,2544.01,2544.01,2592.36,2591.44,2620.43,2744.46,2825.54,2958.23,2943.85,2573.32,2369.49,2436.27,2408.99,2285.77,2368.51,2347.01,2419.93,2314.09,2413.54,2526.88,2526.88,2408.81,2335.22,2347.01,2327.6,2242.28,2287.92,2320.47,2268.81,2214.2,2214.2,2296.82,2277.66,2387.68,2463.97,2456.97,2359.17,2390.26,2422.02,2300.2,2277.97,2322.99,2374.22,2437.56,2410.9,2346.09,2354.08,2339.89,2274.83,2382.46,2391.3,2409.42,2568.71,2569.45,2583.51,2627.68,2594.75,2555.93,2555.75,2566.62,2414.09,2410.65,2334.3,2226.67,2236.19,2263.35,2203.82,2191.41,2184.35,2282.33,2265.43,2274.96,2270.9,2255.91,2193.99,2198.54,2198.54,2264.02,2238.34,2216.54,2223.66,2117.57,2084.1,2085.57,2133.42,2196.76,2227.78,2239.33,2180.66,2152.22,2167.27,2147.37,2181.34,2157.32,2110.94,2181.58,2226.86,2308.56,2312.86,2212.3,2220.9,2179.07,2194.91,2126.97,2115.18,2019.47,2055.35,2054,2075.07,1985.63,1976.04,2022.05,2102.89,2161.13,2119.29,2003.07,1979.42,2040.24,1999.39,1790.83,1804.1,1962.53,2039.31,2120.65,2238.22,2131.64,2048.04,2098.41,2174.89,2129.43,1869.96,1926.1,1849.5,1848.15,1848.15,1918.67,1992.14],"삼성전자":[100,100.17,98.91,98.4,100.11,101.49,102.52,101.95,100.34,101.15,101.78,100.74,102.69,102.81,103.78,103.38,103.61,102.06,102.98,103.04,102.41,103.21,103.21,103.38,104.47,103.55,101.83,103.67,106.59,106.64,109.62,111.11,107.27,104.98,105.84,105.78,107.33,106.53,108.99,109.28,112.83,114.26,114.26,114.26,113,112.03,112.71,113,113.29,111.17,109.97,109.97,109.85,108.71,107.62,108.02,108.88,108.42,110.71,111.51,112.54,112.2,109.45,108.99,110.08,110.08,113.75,113.46,114.78,115.12,115.12,115.12,115.06,116.27,118.44,118.56,119.82,121.42,119.99,121.88,121.59,119.7,118.84,117.98,118.79,119.64,120.22,117.98,118.67,120.5,120.68,119.82,119.13,120.1,119.13,119.99,121.48,120.33,119.01,118.84,117.12,115.35,116.72,118.1,122.28,122.57,125.54,127.78,127.78,128.58,128.58,130.36,130.36,134.65,134.65,130.58,130.3,131.21,132.02,132.82,132.7,131.56,128.06,129.15,128.64,128.52,130.81,131.96,130.64,127.84,128.01,127.95,131.62,131.56,131.56,129.73,129.32,132.02,129.95,130.01,129.9,130.81,130.53,133.33,137.86,135.97,137.34,136.37,138.26,138.32,136.6,137.29,136.14,135.22,134.59,136.25,137.63,137.06,139.35,140.32,142.84,144.79,144.56,145.02,145.59,145.3,146.62,146.28,145.65,143.18,142.73,142.61,136.77,138.03,139.18,140.32,136.83,136.6,136.25,136.66,132.53,131.44,127.78,128.87,128.87,132.3,134.71,134.31,134.14,134.59,135.97,136.08,134.65,132.02,131.96,132.3,132.65,133.1,131.84,133.91,134.59,137.8,140.55,142.61,142.04,142.1,144.04,144.33,150.29,149.26,149.54,151.2,151.2,153.55,153.55,148,146.79,146.85,146.85,146.85,146.85,146.85,146.85,146.85,151.2,156.47,156.93,154.64,154.41,156.93,156.82,151.72,154.18,155.5,154.75,154.35,150.06,152,154.75,157.73,163.86,163.4,161.45,161.45,160.65,162.54,161.34,161.51,161.45,160.14,158.48,159.74,159.85,158.08,158.3,160.25,158.36,158.82,150.74,152.58,150.63,145.48,145.59,147.02,146.79,143.24,145.3,148.91,148.28,149.2,146.96,146.22,144.96,146.62,147.65,147.65,140.72,142.33,142.33,138.03,141.35,145.93,145.93,146.11,147.82,146.28,149.26,148.97,144.33,139.86,138.14,138.03,139,143.18,142.1,142.9,141.24,138.14,140.78,141.29,143.93,145.42,146.68,142.61,142.9,142.67,136.6,137.23,135.8,131.16,131.73,128.01,130.93,136.14,140.32,140.32,140.32,138.55,135.74,135.4,133.91,135.22,135.68,135.68,134.77,134.77,131.79,129.44,134.65,139.23,140.89,142.44,142.44,147.94,148.22,147.59,146.45,145.3,146.62,146.22,148.28,142.38,143.99,143.13,139.46,140.44,140.95,139,137.8,134.36,139.58,138.6,140.89,139.98,139.92,140.32,142.61,144.16,143.13,147.08,151.15,147.82,148.63,144.5,144.33,149.31,151.78,151.78,151.78,151.78,151.78,148.63,148.63,150.63,145.76,147.77,146.91,143.47,140.89,142.75,141.47,141.75,143.18,143.18,148.34,147.19,150.92,149.77,146.91,141.75,145.19,146.91,146.33,146.91,146.91,144.9,142.18,142.9,141.47,141.47,138.03,136.45,133.45,134.59,134.59,134.74,135.31,133.59,134.59,137.31,134.02,133.59,130.44,132.16,132.45,131.59,128.58,130.58,132.59,131.73,130.3,133.16,131.87,131.3,133.3,134.31,135.88,133.16,132.16,132.16,134.31,134.31,133.16,132.45,133.3,130.44,131.01,131.16,133.73,134.02,134.31,130.01,129.01,129.3,129.3,126.72,126.29,125.57,128.29,132.02,132.3,132.16,132.59,133.3,134.02,136.45,138.75,135.88,136.45,133.45,132.02,128.58,130.3,129.01,127.58,126.15,131.3,129.3,130.3,132.16,135.31,135.74,135.74,135.74,135.74,136.03,133.02,132.73,130.87,130.87,128.01,128.01,128.72,128.72,129.73,123.42,126,125.43,124.86,126.43,126.15,125.72,124.71,123.28,121.85,117.41,117.41,118.56,121.28,121.42,120.7,126.43,125.43,125.29,126,126.15,126.86,129.44,127.43,126.29,126.72,126,125,122.57,120.56,121.56,121.42,121.99,123.28,123.57,123.57,119.85,123.85,120.7,118.7,115.98,117.27,115.12,115.26,115.84,114.55,111.54,112.11,111.4,111.97,110.68,110.68,111.11,111.11,109.82,109.54,110.82,110.82,110.97,107.67,107.25,110.97,109.11,113.4,113.97,115.98,114.69,117.7,118.7,120.13,121.13,122.42,120.7,120.27,123.28,128.15,129.01,130.3,132.88,132.16,132.73,132.73,132.73,132.73,132.3,128.29,128.87,131.87,132.3,136.03,131.87,132.3,131.59,134.31,134.45,135.02,135.6,133.88,133.88,129.15,129.15,128.44,126.72,126,127.29,125.43,125,127.86,125.57,125.57,126.58,125.14,125.72,126.15,131.3,133.3,130.3,129.58,129.87,128.44,127.86,129.01,131.01,133.45,134.45,134.16,133.59,133.59,133.73,132.45,134.16,134.74,135.31,134.74,130.58,129.73,129.87,129.44,128.15,127.86,128.44,132.16,131.3,131.3,131.44,129.73,129.73,128.44,126.72,121.56,122.85,122.14,122.14,121.85,118.99,117.98,120.27,123.57,124.57,125.57,122.28,122.14,121.85,119.7,121.85,121.71,125.43,124.43,125.72,125.72,126.58,128.29,128.44,127.72,125.29,126,125.72,127,129.87,130.3,130.87,130.3,130.58,130.87,133.16,134.59,133.45,132.45,130.01,131.73,130.73,127.15,129.15,130.44,132.3,132.59,133.02,134.16,131.87,132.02,134.02,135.17,135.45,132.88,135.17,135.02,132.02,133.3,129.87,129.44,128.72,125.86,124.57,123.71,122.14,123.57,125.14,123.14,125.14,125.14,125.72,124.86,127.29,127.43,126.15,125.86,124.86,126.15,126.43,124.28,126,125.43,123.85,126.29,130.87,132.59,134.31,134.59,135.02,135.02,135.02,134.88,134.31,136.6,140.75,140.89,141.18,141.75,140.03,140.89,138.6,140.46,139.89,136.31,136.31,137.46,136.74,140.03,140.03,139.03,140.75,143.18,143.47,145.19,144.62,142.9,144.04,146.62,146.62,145.19,145.76,146.91,146.33,144.33,144.33,146.62,149.77,150.92,152.63,151.49,149.2,147.77,150.63,150.34,151.2,153.78,153.21,153.21,148.91,146.05,147.77,148.34,148.34,149.48,146.91,144.04,144.33,142.9,141.61,141.75,144.33,146.62,147.48,148.63,152.63,156.64,156.64,162.37,161.23,160.37,160.37,158.93,157.5,157.5,158.65,161.8,159.79,159.79,158.08,158.93,158.93,159.79,162.66,167.81,170.39,171.82,171.82,168.96,173.83,175.54,178.69,175.83,178.41,174.11,174.11,174.11,168.38,169.24,163.8,161.51,163.8,168.67,170.39,174.97,172.97,170.96,171.53,173.25,173.83,176.98,176.12,171.25,172.39,171.82,169.53,162.66,165.81,161.8,160.08,155.21,157.5,158.65,164.38,165.52,161.8,161.8,156.36,149.2,149.2,143.04,140.03,135.45,130.58,123,130.01,121.71,134.45,139.32,136.88,138.32,137.03,136.74,131.16,134.02,134.59,139.46,142.04,139.18,140.61,141.04,138.32,140.32,140.32,140.32,147.19,143.47,141.04,142.75,142.75,141.32,142.75,143.47,143.18,143.18,143.18,138.89,138.89,140.89,139.75,139.75,138.6,137.17,139.03,137.46,137.03,139.75,144.04,143.18,143.04,139.6,139.89,141.04,142.9,144.33,145.19,146.62,147.19,156.07,156.36,158.93,157.22,158.93,158.65,155.5,149.77,142.9,149.2,149.48,149.77,151.49,148.91,147.19,151.49,148.63,152.63,150.06,151.2,150.63,151.49,153.49,157.5,152.92,151.78,151.2,150.92,152.92,154.07,156.64,154.07,155.78,155.21,158.36,156.64,154.93,155.21,159.22,167.81,168.96,168.96,165.81,162.66,164.09,162.94,166.09,164.66,165.52,166.67,168.96,168.1,166.09,166.09,167.24,165.52,158.65,160.08,160.65,161.51,161.51,159.22,158.65,154.64,155.21,155.78,161.51,159.22,161.8,168.1,167.24,169.53,168.96,172.97,174.68,174.68,170.39,169.82,169.53,166.67,167.81,165.52,165.81,166.67,166.67,166.67,166.67,166.67,168.1,168.96,171.53,170.96,170.96,172.97,174.4,174.4,171.82,170.39,171.82,174.4,174.4,172.11,172.39,172.97,171.25,168.96,166.38,162.08,164.38,168.38,167.53,172.68,172.11,172.39,172.39,175.54,174.68,180.99,189.86,188.14,185.57,184.99,185.28,193.3,193.87,190.72,194.73,195.3,191.01,194.16,199.03,199.6,204.75,208.76,205.33,211.63,208.76,210.19,211.34,211.34,211.34,209.91,209.05,209.05,207.04,211.63,222.79,222.79,225.37,224.23,231.96,231.96,237.69,240.26,235.4,237.4,254.3,260.6,259.45,256.87,256.87,252,243.41,249.14,249.71,252.29,248.57,256.01,248.28,245.13,239.69,234.82,237.69,241.7,242.27,236.25,239.12,237.69,236.83,233.68,233.68,233.68,241.12,243.13,238.26,235.11,236.54,235.4,234.82,234.82,244.27,236.25,236.25,239.4,240.55,235.97,235.11,234.82,233.1,231.67,234.82,237.11,234.25,237.11,235.68,237.4,234.54,234.82,234.25,231.96,232.53,233.39,233.68,235.4,233.1,237.4,242.84,244.56,246.28,245.13,242.55,239.4,238.26,240.55,240.55,240.84,240.26,238.55,240.26,236.54,235.97,237.11,239.12,237.4,235.11,233.96,233.39,233.96,236.54,236.54,235.68,234.54,238.26,232.53,229.1,224.8,229.38,227.95,227.95,227.95,227.66,229.38,228.24,228.81,228.52,227.95,229.38,230.53,230.81,231.39,237.11,235.4,234.54,234.54,232.25,231.96,231.96,230.53,231.67,234.25,231.67,230.53,228.81,229.1,229.38,232.53,233.68,234.54,231.96,231.1,229.38,229.1,230.24,232.53,231.39,228.81,227.38,228.24,228.52,227.66,230.81,228.52,226.23,226.23,224.8,228.24,227.09,225.66,224.8,226.8,226.23,224.8,227.09,233.1,237.4,235.11,233.39,233.39,229.67,224.8,220.5,213.06,213.06,212.49,211.63,209.34,208.19,209.91,216.49,216.78,213.63,212.77,213.63,219.64,219.93,217.64,219.36,221.36,217.93,218.5,215.64,215.64,218.5,219.36,220.5,217.93,221.08,221.08,221.08,221.08,221.65,221.36,222.51,218.5,212.2,212.2,209.62,209.62,206.76,204.18,205.04,204.75,204.75,197.59,197.02,198.74,200.74,201.03,202.18,201.32,201.03,201.6,201.03,203.61,200.74,202.46,199.89,200.17,204.75,201.6,202.18,201.03,202.18,201.89,201.03,200.17,202.18,204.47,204.18,202.46,201.03,203.89,214.49,215.64,214.2,211.05,207.04,207.04,204.18,213.06,217.07,216.49,218.5,221.65,221.65,223.94,220.22,219.93,220.5,222.22,222.79,223.37,220.79,223.65,227.38,228.81,230.53,229.67,229.95,225.66,224.23,224.23,224.23,225.37,221.65,220.22,224.23,223.37,225.95,225.95,223.08,221.36,221.94,220.5,218.5,219.07,216.49,215.06,211.91,211.91,204.18,209.91,209.91,209.91,209.91,209.91,211.91,209.05,209.05,209.05,215.92,214.49,211.05,211.05,214.2,214.78,212.77,212.77,212.77,212.77,204.75,205.9,205.9,205.9,205.33,208.76,208.76,200.74,199.03,199.03,199.03,200.46,201.03,201.03,201.6,201.6,202.46,200.17,201.32,201.89,199.89,199.89,199.6,201.03,200.17,199.31,197.88,198.45,198.17,196.16,194.73,194.16,194.44,191.87,196.74,193.3,190.72,191.01,192.73,193.01,193.87,191.87,189.86,189.29,186.14,185.57,193.01,192.73,193.3,194.44,194.44,190.44,190.44,188.14,188.14,185.85,190.44,189.86,193.59,195.02,193.3,194.73,194.44,190.44,190.15,188.72,190.44,193.87,193.01,193.01,191.01,191.29,191.29,187.57,187,186.71,182.7,177.84,177.26,173.83,174.4,171.25,168.1,167.53,164.95,164.38,167.24,168.38,170.1,166.09,163.23,160.94,163.52,163.8,161.51,166.67,168.1,168.38,166.38,166.09,164.66,171.82,177.26,174.4,173.25,176.98,175.54,174.97,176.69,176.98,177.26,175.83,175.54,176.69,175.54,176.12,176.12,174.11,171.82,169.24,171.53,172.39,172.39,174.68,172.97,176.12,174.4,171.82,169.24,168.96,170.96,171.82,167.81,168.38,170.96,167.24,164.66,163.52,163.52,160.37,159.22,159.22,159.22,166.38,162.66,160.37,160.94,161.51,159.79,158.36,155.78,156.07,154.35,155.21,151.49,150.63,152.06,152.06,158.08,160.37,161.23,160.94,160.94,158.65,159.79,158.08,161.23,162.08,161.8,159.79,158.93,160.08,164.66,165.23,170.1,170.39,164.09,170.1,171.82,170.68,169.53,170.1,172.39,176.98,177.55,172.97,180.13,177.26,178.69,179.55,175.83,176.98,175.83,173.54,174.68,175.83,174.68,172.11,173.54,178.12,179.27,172.97,172.68,169.53,168.67,169.53,172.97,170.39,170.96,173.25,169.82,170.39,170.39,167.81,166.09,169.24,166.38,165.81,166.38,162.08,158.36,158.36,158.93,158.65,165.52,166.67,168.96,173.83,172.97,173.25,173.25,174.11,174.97,174.68,172.97,176.12,176.98,176.98,176.98,181.27,182.7,184.99,181.27,175.83,174.68,181.84,181.84,176.4,177.55,180.7,181.27,180.13,180.13,180.99,178.12,182.42,179.27,179.55,177.84,174.97,177.55,175.54,173.25,173.54,173.54,174.11,173.25,176.12,173.83,172.68,172.11,170.39,171.82,168.96,171.25,171.53,175.54,172.39,172.68,174.97,178.41,180.41,177.84,180.13,179.55,180.99,183.28,180.7,182.13,182.99,178.41,186.14,188.14,188.72,189,189.29,186.43,187,187.86,187.57,187,188.14,186.71,182.13,183.56,184.99,187.57,187.57,188.14,187.29,186.43,186.43,188.72,187,184.99,183.85,183.56,184.71,187.29,186.14,189.58,195.88,196.16,195.88,196.16,197.02,201.32,201.32,207.04,204.47,203.04,206.76,205.33,205.33,203.32,203.04,206.19,203.32,206.19,205.9,204.75,205.61,203.89,204.47,201.89,204.18,205.04,207.33,207.9,208.19,207.33,206.76,209.05,209.05,206.19,205.04,200.17,199.03,204.75,205.9,205.9,210.19,209.91,206.19,205.33,203.32,201.32,201.6,200.46,199.89,205.33,202.18,199.89,203.61,200.17,197.02,195.59,196.16,193.59,197.31,194.73,193.3,192.73,192.73,191.87,191.01,189.86,190.72,190.72,192.15,195.3,192.15,191.29,191.29,192.15,191.58,203.32,203.89,202.46,200.46,201.6,201.32,202.75,201.89,203.04,205.33,206.19,201.03,199.89,199.31,197.31,197.02,198.74,196.45,195.88,195.88,195.88,195.88,195.88,193.3,191.01,189,189,190.15,195.3,197.31,194.73,192.73,198.74,201.89,199.03,197.02,195.88,196.16,194.73,191.01,192.73,192.73,191.58,196.45,199.6,199.31,203.04,203.04,200.17,201.32,201.89,201.6,202.75,206.76,208.48,207.62,208.19,208.48,208.48,207.33,205.33,204.18,208.19,208.19,208.48,206.19,207.9,203.89,205.33,204.75,207.9,209.05,210.48,208.48,209.34,209.91,208.76,210.19,214.2,214.78,217.35,217.35,219.36,223.37,224.8,224.8,227.95,220.5,219.36,219.36,219.07,213.92,210.77,209.62,209.34,211.63,207.9,203.32,205.33,213.92,215.06,215.35,211.91,212.2,210.19,213.06,212.77,208.19,210.77,215.35,212.77,213.06,214.78,212.2,212.2,212.2,215.35,211.91,209.62,208.48,211.34,209.91,209.05,209.34,208.76,208.48,208.76,209.62,210.19,210.19,214.49,211.05,208.76,206.76,209.91,207.33,209.91,212.2,212.77,207.04,208.48,208.48,220.22,227.09,225.95,223.94,228.81,228.52,231.39,235.97,234.82,243.41,240.84,244.27,241.98,241.98,239.4,239.4,240.84,239.69,235.4,229.1,225.95,227.95,222.22,217.93,216.21,225.09,218.5,219.64,219.64,221.94,221.94,223.37,222.22,222.22,232.82,232.82,228.24,226.8,224.51,224.23,224.23,223.94,221.65,225.95,224.51,222.51,224.23,217.35,221.08,222.22,215.35,210.48,210.48,216.78,215.64,221.65,221.65,221.36,216.78,215.35,219.07,225.09,227.95,223.65,228.52,232.53,233.68,229.1,230.81,231.39,232.82,233.68,233.39,234.25,234.25,234.25,242.27,249.43,250.29,251.43,251.43,250.86,241.7,248.28,251.15,248.28,248.85,241.7,237.69,240.26,234.82,230.24,231.67,232.53,231.96,240.26,237.97,227.95,204.47,207.62,213.92,210.19,213.92,216.21,217.93,221.08,221.08,229.67,224.23,225.95,224.23,224.23,222.51,217.93,217.07,218.79,211.91,212.77,213.06,207.62,200.46,197.59,197.31,193.3,189.58,185.85,189.86,184.42,184.42,184.42,184.42,180.7,180.41,179.27,180.99,178.12,185.28,183.85,176.12,176.12,175.54,175.54,173.54,174.68,172.68,172.68,168.67,169.82,169.82,174.68,170.39,170.96,169.53,168.96,165.23,169.24,162.08,160.08,166.38,170.68,169.24,169.53,166.95,168.1,164.95,164.09,164.09,163.23,157.5,151.78,144.9,142.9,153.21,162.37,161.23,158.36,161.51,160.37,165.81,166.95,161.23,158.93,155.21,153.49,153.49,152.06,153.78,154.93,152.92,154.64,154.64,160.08,160.65,159.22,155.21,157.22,152.06,151.78,153.21,155.78,155.78,153.49,153.78,152.35,152.35,152.92,155.78,160.08,158.65,164.09,160.65,158.36,154.93,154.35,153.78,155.5,153.78,152.92,153.21,155.5,153.78,153.78,153.78,153.78,153.78,153.78,150.06,146.05,150.92,151.49,154.64,153.78,159.22,159.51,159.79,159.79,160.37,160.37,162.94,168.1,167.24,166.67,164.09,163.8,162.08,161.23,156.07,156.07,156.07,154.64,155.5,153.78,153.78,153.49,157.22,156.64,156.64,164.95,164.95,167.53,172.39,176.69,173.25,171.25,175.83,176.98,172.39,165.52,168.38,168.38,164.95,160.65,152.35,153.21,151.78,161.51,158.08,160.94,162.08,156.64,157.79,158.36,158.65,157.5,159.51,159.51,159.51,159.79,159.79,158.93,158.93,155.5,155.5,155.5,156.36,156.36,156.93,164.95,162.94,164.38,164.09,162.66,159.79,160.08,159.51,156.64,155.21,156.64,154.35,160.08,160.65,160.94,162.66,162.66,165.52,169.24,169.24,171.25,169.53,171.53,170.39,166.95,163.8,166.38,171.25,169.53,170.39,166.09,173.25,175.54,172.39,174.11,171.25,172.39,174.11,182.7,181.27,176.69,175.83,172.97,174.68,179.27,178.98,182.42,185.28,191.01,192.15,194.16,189,190.15,189,188.72,201.6,202.18,207.9,204.47,197.31,199.6,200.17,197.02,201.89,205.61,203.32,203.61,205.9,205.04,205.04,200.46,200.46,201.89,202.18,204.47,204.75,201.32,202.18,199.31,199.6,193.59,197.88,199.89,200.74,199.03,200.74,204.75,207.9,210.19,215.92,219.07,227.38,223.94,229.95,229.95,239.12,242.55,244.56,246.56,238.55,241.12,240.26,246.28,257.02,257.02,257.02,257.02,257.02,257.02,270.33,267.18,262.31,272.05,279.78,280.36,280.93,279.21,282.36,276.35,282.93,292.1,284.94,287.8,298.11,307.85,318.16,300.4,288.09,284.08,280.36,288.09,296.39,295.25,294.39,278.35,288.09,280.07,276.35,288.09,271.48,276.92,284.36,294.39,296.39,287.8,288.66,296.11,299.26,300.97,310.42,313.57,310.42,309.28,307.27,311.86,300.11,294.39,308.99,308.13,304.41,316.44,319.3,318.16,318.16,335.05,342.21,343.36,343.36,367.98,395.48,397.77,403.78,397.48,398.05,397.48,394.04,401.78,412.08,426.4,427.55,415.81,428.12,436.14,435.57,435.57,456.76,465.06,460.19,459.62,430.7,479.67,484.25,456.19,454.18,476.52,474.8,480.53,511.45,518.9,518.9,518.9,518.9,544.1,544.39,552.69,572.74,582.76,624.28,619.99,619.99,558.71,493.13,548.68,538.95,496.85,538.09,544.1,538.09,525.49,540.38,555.27,597.08,574.17,571.02,533.51,543.24,541.24,515.75,515.75,504.87,478.81,543.1,510.88,533.22,552.98,562.71,602.81,584.19,589.92,575.6,591.35,604.24,622.85,618.56,614.26,627.15,622.85,642.9,628.58,642.9,635.74,647.19,631.44,631.44,665.81,665.81,761.74,777.49,768.9,817.58,798.97,813.29,847.65,774.63,804.7,788.95,790.38,857.67,837.63,837.63,856.24,879.15,857.67,907.79,999.43,1032.36,1032.36,1006.59,942.15,846.22,922.11,866.27,856.24,923.54,965.06,982.25,992.27,1038.09,1013.75,1012.31,887.74,975.09,1026.63,972.22,924.97,956.47,900.63,819.01,886.31,910.65,847.65,794.67,796.11,816.15,728.81,753.15,800.4,730.24,730.24,698.74,741.7,745.99,773.2,714.49,727.38,630.01,597.08,592.78,751.72,685.85,687.29,704.47,660.08,661.51,658.65,685.85,731.67,767.47,786.08,786.08,768.9,708.76,776.06,806.13,735.97,735.97,748.85,761.74,735.97,744.56,747.42,717.35,715.92,731.67,773.2,771.76,771.76,770.33,743.13,713.06,711.63,725.95,723.08,747.42,784.65,791.81,817.58,817.58,817.58,773.2,780.36,768.9,790.38,790.38,790.38,778.92,768.9,750.29,750.29,717.35,664.38,664.38,601.37,617.12,624.28,605.67,640.03,614.26,617.12,609.97,635.74,693.01,664.38,644.33,655.78,628.58,624.28,577.03,540.38,543.81,569.59,589.92,595.65,589.92,563.57,544.96,557.56,563.86,524.34,508.3,542.38,488.83,490.55,512.89,548.97],"엔비디아":[null,100,100.92,104.84,106.56,108.48,106.66,104.77,102.23,104.03,110.05,112.63,114.57,115.96,120,120.76,122.22,125.26,125.26,133.87,124.66,127.15,121.79,121.79,116.4,119.11,116.09,117.64,122.41,121.49,119.99,118.03,118.02,118.02,115.37,117.47,119.99,118.68,119.91,122.47,122.99,125.11,127.53,125.54,124.58,130.02,131.66,130.51,133.85,135.93,135.34,132.79,129.64,123.66,124.12,124.37,122.38,122.35,122.35,126.73,126.38,114.66,115.77,119.14,115.79,117.29,112.96,112.31,111.44,112.67,112.46,112.44,113.1,116.21,116.13,117.01,118.45,121.03,124.89,120.85,123.31,122.19,122.63,123.52,122.88,122.48,124.83,124.29,123.66,114.99,114.14,114.97,114.48,111.56,111.96,111.03,108.96,108.96,113.22,113.29,113.74,115.54,116.02,117.47,119.51,118.69,120.54,119.01,121.68,118.07,118.95,118.5,118.51,117.26,117.46,138.4,144.34,145.93,153.25,156.1,145.73,151.84,155.18,158.49,156.36,158.11,157.76,161.84,161.84,165.3,164.71,164.72,163.9,168.88,168.12,170.15,182.5,170.7,171.12,172.75,173.12,173.86,173,179.51,179.24,181.96,180.71,175.52,173.61,167.25,173.15,167.37,164.95,158.98,158.98,163.22,163.72,167.46,175.38,177.86,185.43,183.28,188.21,187.41,189.37,188.38,191.12,191.81,189.58,188.67,190.85,184.55,187.57,185.43,187.69,187.57,189.96,190.79,196.66,194.32,196.38,187.97,177.96,192.15,190.53,188.44,184.24,184.28,181.6,185.47,189.18,188.49,186.91,188.24,187.93,189.05,193.34,194.5,194.5,189.31,189.19,190.07,186.78,192.83,193.53,194.4,193.29,205.51,214,213.77,212.05,206.25,204.24,195.12,196.21,200.51,200.46,203.98,204.24,204.67,206.38,206.26,206.87,211.54,215.58,217.87,217.97,222.03,225.84,225.64,225.44,225.7,224.67,224.35,226.7,220.97,223.29,230.33,232.59,235.98,236.42,234.98,238.12,239.19,241.93,238.66,234.28,246.62,242.62,244.39,239.59,241.45,241.17,244.27,246.52,245.24,245.24,247.56,244.34,240.43,224.12,229.02,225.56,212.98,214.22,215.95,219.07,218.5,222.11,217.75,212.44,212.77,218.58,225.81,223.77,224.56,223.52,222.81,222.81,225.29,224.98,225.24,220.79,227.46,242.43,243.71,245.78,253.31,253.24,255.23,255.68,254.43,254.43,251.15,256.41,256.09,262.56,266.65,272.6,269.06,269.68,277.65,281.66,276.95,280.47,274.42,266.45,243.84,257.39,261.07,248.2,264.81,260.19,265.44,275.47,281.26,278.23,278.23,284.21,275.57,276.3,280.61,281.36,280.76,276.13,264.96,269.9,268.88,276.31,275.95,275.19,279.93,284.98,282.64,283.82,284.5,285.81,274.99,284.78,283.61,275.96,265.83,278.96,257.33,252.57,264.25,264.25,252.23,257.13,258.15,252.6,244.47,245.79,260.05,258.15,267.69,264.15,264.14,271.04,269.71,261.34,260.97,255.45,252.4,247.22,256.98,258.25,256.62,259.17,258.23,265.85,272.77,283.75,285.71,291.85,296.82,290.43,291.37,280.19,280.71,282.64,280.63,278.69,276.93,282.45,282.62,284.44,284.44,283.65,288.67,287.76,293.95,302.2,302.45,302.54,299.98,299.27,297.38,299.61,299.41,304.55,302.67,302.48,296.86,299.3,293.37,286.34,272.84,276.12,268.96,274.83,270.31,276.4,270.24,270.24,276.96,282.21,284.4,288.97,282.44,286.66,284.48,283.2,289.47,287.2,287.57,286.27,284.58,283.79,287.39,290.78,287.56,278.56,279.39,281.23,285.97,287.65,289.86,293.19,294.87,292.63,290.72,292.24,298.3,295.62,293.75,279.35,282.79,289.05,299.89,304.47,310.61,314.81,313.08,317.77,316.99,320.26,320.26,323.71,317.69,311.18,310.2,313.48,311.27,306.02,309.61,315.42,312.56,309.24,310.34,303.83,300.6,303.17,306.26,304.56,305.11,320.65,330.17,326.88,327.17,318.68,307.92,303.25,302.99,280.34,268.29,281.31,268.58,280.5,277.34,273.31,261.49,263.83,252.24,227.53,237.15,226.26,211.8,231.63,240.56,248.87,245.23,241.64,240.83,243.94,235.04,234.68,216.27,227.42,225,230.93,187.62,165.11,170.1,165.12,165.12,165.45,174.63,175.41,182.64,179.55,186.48,194.02,179.27,179.27,180.61,168.43,173.28,169.09,169.9,169.89,167.1,163.83,167.66,158.04,154.15,147.84,145,145,151.87,149.67,152.5,152.33,155.43,146.04,155.4,163.62,159.55,162.69,165.71,169.82,171.66,171.01,169.83,173.12,179.06,179.06,169.75,170.34,180.1,182.74,157.47,150.16,156.77,164.02,165.14,170.22,171.1,174.58,168.21,169.07,167.1,172.49,174.44,176.32,179.53,179.53,178.73,180.91,177.74,181.64,181.07,179.26,177.33,176.02,178.51,178.89,178.59,173.49,170.31,171.88,183.87,185.44,192.4,188.91,193.76,192.78,200.49,199,209.88,202.53,198.29,201.81,201.39,202.25,204.88,207.99,208.81,215.22,214.81,217.88,218.84,215.95,219.19,218.55,216.81,210.75,214.75,213.7,212.57,212.57,215.05,217.56,218.13,213.27,203.21,204.62,206.53,205.92,209.03,208.82,205.21,197.52,198.45,194.19,192.63,180.8,184.89,182.09,182.78,178.61,173.15,176.93,173.66,168.1,165.62,165.62,163.54,160.13,158.73,154.56,152.65,163.17,161.2,164.06,166.02,169.36,172.01,166.82,169.17,165.04,165.48,174.44,174.71,175.83,173.16,174.19,172.84,181.72,186.25,187.39,189.61,185.11,185.7,185.7,182.83,179.38,179.5,182.63,189.73,191.25,190.86,190.64,193.64,194.18,192.2,195.48,200.43,203.86,197.83,199.76,199.48,200.19,192.51,188.18,183.92,172.06,173.84,175.59,180.58,175.92,172.81,178.06,171.23,169.75,182.06,194.87,191.54,195.38,195.66,185.35,188.78,184.62,183.96,190.55,191.13,191.13,187.32,192.56,205.09,203.85,205.96,209.01,210.33,210.26,207.6,205.63,206.61,205.36,201.89,197.04,199.5,196.86,203.37,202.35,195.98,198.62,198.54,197.44,206.88,207.63,210.33,202.23,206.2,208.84,212.22,212.84,224.06,221.6,221.69,217.36,223.65,223.2,222.6,224.62,233.39,235.95,231.54,231.63,229.37,231.16,240.19,239.17,236.91,237.72,237.08,237.54,239.17,237.98,239.38,232.99,242.22,237.32,240.96,239.82,240.63,252.41,247.6,249.02,249.02,247.31,238.76,236.95,238.95,238.18,242.09,242.09,244.16,247.99,255.67,255.58,256.9,260.49,261.88,268.67,273.13,272.5,272.27,272.27,272.92,270.28,265.08,268.48,273.74,269.36,270.49,273.77,274.28,277.29,278.78,287.52,282.15,280.2,284.04,284.44,284.44,282.91,285.38,288.52,285.81,274.08,282.94,280.17,280.48,269.77,274.22,281.98,286.13,290.11,287.07,300.06,305.67,310.98,308.97,330.66,330.66,338.4,359.08,352.24,335.54,311.82,299.01,305.4,288.22,308.16,315.42,303.39,324.63,311.83,303.56,280.05,297.9,281.23,246.82,274.81,224.1,247.91,231.42,243.01,234.77,242.69,284.32,280.26,293.52,288.37,303.05,300.78,277.35,291.5,278.31,306.25,295.56,304.6,300.03,300.03,307.91,324,320.45,336.26,333.55,327.53,307.52,326.51,324.06,330.43,338.98,332.45,340.55,333.5,322.66,332.37,335.17,339.79,347.87,356.57,368.12,356.12,355.09,366.52,387.53,399.37,401.89,409.4,400.51,411.97,411.97,397.89,389.1,387.36,405.09,401.93,402.8,400.25,400.11,407.12,401.87,412.87,427.51,401.47,407.69,418.7,413.9,421.54,420.72,422.7,434.81,431.31,421.52,433.14,417.85,419.9,433.49,434.96,438.72,438.72,449.08,450.56,466.27,479.64,478.29,458.8,473.62,466.78,462.56,465.61,479.72,471.41,476.44,462.33,465.29,475.65,466.25,477.66,484.44,484.47,502.52,512.45,515.14,517.37,511.16,509.58,495.21,522.15,522.27,527.8,563.08,559.6,554.02,554.13,578.89,580.57,581.93,582.98,576.37,600.08,610.43,630.81,654.79,594.04,576.11,576.11,543.72,580.33,561.92,555.2,587.51,592.93,571.18,568.85,556.33,571.3,576.8,553.34,563.58,587.57,594.93,603.64,617.55,621.38,596.18,622.66,626.95,637.33,631.62,628.15,649.29,650.31,643.32,637.61,630.37,616.05,622.8,617.29,609.81,620.28,599.78,611.44,576.31,594.43,572.07,574.2,594.23,629.59,646.28,664.63,622.12,582.84,612.41,614.18,606.89,616.85,612.61,612.91,613.43,597.34,599.73,591.41,604.05,604.05,605.26,611.66,611.14,618.19,611.41,618.82,621.03,609.31,590.18,592.07,593.94,607.43,609.79,604.4,608.91,605.75,608.5,606.04,593.76,593.05,593.05,588.77,590.75,599.99,595.85,598.52,611.81,575.74,609.04,605.97,621.7,615.46,617.61,602.48,586.92,586.92,594.49,610.03,632.93,625.86,623.15,613.2,589.58,595.66,592.87,604.15,618.75,617.55,623.65,620.31,659,650.99,673.86,696.06,682.85,682.85,699.69,680.33,676.81,681.26,655.21,645.46,661.75,607.37,625.95,631.75,611.88,584.42,564.59,568.76,529.13,571.44,569.07,593.04,586.76,602.07,606.63,608.91,580.67,586.3,601.84,596.57,577.04,572.12,586,590.97,587.48,609.23,630.39,630.39,638.41,632.66,645.53,653.45,657.23,694.16,715.63,697.26,736.52,726.27,701.13,692.43,701.07,677.78,696.73,706.44,702.04,697.25,699.44,685.05,677.17,655.01,659.9,662.85,676.05,651.11,652.96,627.96,623.7,650.07,646.53,639.7,641.98,666.93,684.24,712.55,714.18,716.57,706.89,741.42,741.42,742.33,765.78,774.52,802.29,804.15,796.76,792.25,795.3,813.57,822.4,811.89,812.88,851.54,850.7,841.04,862.02,869.8,876.56,868.6,912.14,914.05,912.94,922.5,935.05,935.05,944.71,929.79,908.39,915.12,936.22,924.24,905.59,865.64,828.89,857.13,849.48,885.9,894.29,892.65,880.6,876.68,890.14,897.4,889.96,901.41,904.38,925.33,941.9,929.53,926.29,909.9,899.09,908.49,921.41,910.54,888.09,869.01,903.61,950.07,1002.19,994.66,1013.83,1007.21,1033.14,1035.51,1021.68,1024.24,1022.18,1042.58,1042.58,1034.32,1019.58,1012.19,1025.92,1011.05,1015.15,1019.67,1015.15,999.54,963.62,969.69,1001.41,1026.11,1007.8,988.59,944.73,936.42,945.5,946.69,900.59,933.41,944.77,961.89,950.75,944.55,943.45,955.68,992.51,997.81,1014.24,1017.34,1008.81,1035.69,1037.24,1057.33,1128.11,1115.97,1138.34,1166.91,1178.78,1204.97,1213.97,1360.16,1357.92,1405.93,1399.22,1344.55,1387.04,1387.04,1370.38,1378.5,1335.51,1445.69,1505.48,1458.51,1448.93,1491.28,1491.28,1437.84,1523.32,1491.37,1434.73,1466.27,1400.87,1370.93,1480.01,1452.58,1391.6,1378.27,1285.3,1293.34,1390.19,1295.62,1268.87,1265.13,1327.02,1341.85,1352.81,1352.81,1412.37,1383.93,1369.28,1350.34,1342.36,1374.76,1336.83,1259.88,1286.08,1243.59,1250.57,1269.6,1277.91,1212.92,1229.67,1229.67,1182.25,1144.09,1102.24,1066.82,1066.73,1018.9,1039.34,1001.55,1042.45,1117.57,1124.51,1152.08,1093.02,1109.95,1128.62,1145.96,1218.85,1178.64,1093.06,1107.58,1209.27,1210,1118.53,1079.05,1079.05,1067.55,1021.77,1083.89,1102.56,1112.96,1071.52,1105.43,1082.34,1046.83,974.53,981.93,1050.39,1034.14,1008.67,973.53,1048.52,1118.03,1130.35,1207.35,1220.17,1210.59,1169.97,1284.8,1263.9,1287.95,1307.9,1263.81,1245.37,1219.17,1248.74,1183.52,1113.97,1104.88,1055.18,1000.32,981.47,1013.37,970.24,970.24,994.2,1013.14,980.47,921.18,890.69,908.35,857.51,840.48,902.88,846.51,891.51,894.66,928.07,860.06,852.35,773.62,803.06,759.01,738.25,808.12,787.95,829.62,773.07,781.56,761.94,771.25,737.29,774.76,814.74,858.56,858.56,852.21,836.15,894.2,854.4,857.42,863.81,851.12,823.73,774.71,714.15,722.78,754.31,712.05,724.78,724.78,756.09,746.69,740.53,781.65,769.92,729.44,709.36,691.88,662.85,662.85,682.98,690.55,723.78,722.87,691.56,688.36,692.1,701.6,719.4,734.87,775.54,812.73,823.82,790.46,777,754.59,811.96,820.81,828.98,841.67,845.55,862.3,877,866.68,812.09,779.83,825.97,818.9,853.9,868.64,861.66,836.83,856.82,814.65,777.45,784.16,786.03,817.57,742.13,721.18,705.98,688.91,636.1,622.87,622.87,614.56,625.92,638.52,656.64,662.03,599.32,599.18,590.1,602.37,610.77,601.37,605.25,573.3,571.25,558.1,566.54,581.29,557.74,554.04,571.06,600.96,602.88,599.27,551.16,532.63,528.8,524.87,545.87,512.41,542.58,546.19,550.02,556.55,568.96,575.03,605.25,588.59,601.37,631.4,616.02,618.12,603.33,612.55,646.1,652.72,666.45,628.75,718.85,745.18,743.72,760.66,726.15,715.52,703.29,699.09,731.99,753.95,753.95,742.58,722.36,713.78,772.39,782.06,770.24,758.1,729.67,735.74,783.61,775.95,800.32,824.83,806.66,773.71,756.32,741.85,734.14,753.13,700.09,694.02,694.02,644.5,640.62,666.5,667,667,653.35,673.16,651.07,678.18,713.28,726.11,730.31,753.58,771.29,771.29,807.94,793.11,765.18,814.19,875.99,879.28,881.93,903.79,929.48,874.58,891.69,955.86,990.83,963.03,962.53,1012,1013.46,1019.49,970.56,994.43,1048.43,1038.98,1004.2,976.18,976.18,942.72,947.24,1080.05,1062.8,1072.62,1059.61,1035.97,1064.08,1090.37,1075.03,1062.89,1103.65,1069.65,1048.15,1048.2,1098.27,1105.8,1165.72,1174.12,1182.11,1195.76,1208.03,1241.03,1222.23,1210.91,1205.39,1231.58,1249.79,1267.78,1276.36,1252.99,1226.88,1234,1234,1258.74,1240.03,1209.27,1207.8,1221.27,1232.41,1262.76,1274.81,1237.06,1237.75,1234.23,1197.67,1230.31,1242.63,1266.5,1319.49,1287.54,1268.92,1257.96,1308.99,1330.49,1304.02,1318.35,1304.34,1293.47,1321.45,1333.32,1377.36,1445.82,1426.93,1422.91,1400.64,1393.79,1733.46,1777.54,1777.54,1830.72,1726.79,1815.15,1794.93,1787.81,1764.22,1710.41,1757.64,1769.51,1802.01,1872.3,1962.44,1946.74,1948.52,1948.52,1999.45,1964.63,1963.72,1926.47,1854.5,1911.27,1876.63,1863.17,1930.72,1935.78,1935.78,1931.4,1921.63,1939.89,1925.15,1935.42,2003.74,2098.45,2075.26,2120.54,2167.69,2148.65,2077.59,2022.32,2036.15,2084.85,2074.49,2094.93,2133.73,2132.77,2122.64,2020.49,2031.72,2039.25,2072.89,2038.52,1942.22,1934.64,1864.67,1996.94,2005.48,1984.76,1978.27,1976.22,2143.63,2084.35,2150.43,2152.58,2100.32,2137.61,2226.56,2248.47,2252.62,2214.01,2214.01,2215.79,2147.92,2110.5,2079.96,2061.98,2047.92,2075.99,2080.37,2003.65,2006.66,1986.31,1927.84,1872.07,1899.13,1927.07,1912.87,1938.29,1966.64,1985.35,2043.91,1986.17,2010.09,2039.62,2088.64,2066.32,2090.28,2136.28,2142.63,2074.9,2103.83,2005.39,1925.88,1921.54,1888.95,1961.43,1992.83,1906.85,1840.53,1848.47,1878.64,1861.25,1931.77,1985.67,2054.08,2088.13,2097.44,2125.7,2142.86,2206.07,2219.08,2266.36,2231.31,2258.33,2250.02,2300.73,2279.51,2223.46,2223.46,2180.56,2201.83,2182.61,2197.17,2134.64,2134.41,2077.13,2125.33,2076.81,2126.7,2168.23,2128.11,2175.13,2194.8,2206.75,2231.4,2285.58,2263.99,2195.85,2235.97,2228.66,2228.66,2249.16,2255.45,2260.25,2260.25,2198.45,2171.11,2190.69,2240.85,2384.89,2425.38,2480.6,2502.15,2497.03,2497.03,2573.35,2558.33,2606.44,2715.24,2722.68,2732.68,2800.64,2812.28,2785.53,2850.98,2865.08,2808.17,2876.63,3019.63,3164.4,3113.78,3199.41,3178.5,3292.24,3297.49,3292.01,3372.89,3316.2,3314.15,3314.15,3169.88,3079.51,3584.57,3597.31,3609.86,3592.01,3544.64,3610.77,3755.32,3890.32,3923.51,4048.38,4229.53,3994.89,3914.83,4195.03,4148.24,4013.87,4008.99,4037.2,4080.24,4124.69,4173.21,4303.47,4336.01,4224.6,4119.12,4123.96,4123.96,4124.28,4082.7,4060.43,3920.81,4016.8,3976.86,3895.66,3972.57,4135.83,4024.92,3925.19,3989.73,3835.46,3864.49,3477.86,3629.3,3761.89,3636.56,3771.43,4004.34,4005.34,3943.5,3790.1,3916.8,4052.44,4205.39,4133,4126.52,4050.52,4102.15,4125.92,4169.6,4319.03,4306.66,4220.86,4325.88,4353.54,4333.64,4737.52,4859.38,4859.38,5198.59,5240.76,5043.36,5003.79,5248.74,5314.33,5588.32,5522.5,5517.48,5558.65,5518.48,5714.29,5915.56,6019.17,5978.09,6188.04,6188.04,5968.96,5776.81,5390.69,5754.91,5769.06,5659.06,5638.52,5673.21,5598.81,5854.86,5854.86,5743.04,5851.21,5996.35,6157.46,5814.7,5898.68,5862.16,5767.23,5385.21,5526.7,5382.47,5638.52,5595.16,5214.51,5124.6,5160.2,5093.11,4734.37,5340.94,4984.48,4895.94,4584.66,4758.1,4514.38,4790.96,4780.92,4975.81,5300.78,5389.32,5607.49,5685.99,5933.36,5807.85,5864.9,5647.65,5904.61,5771.79,5855.77,5733,5366.96,5448.2,5448.2,4929.26,4847.56,4893.2,4693.29,4859.43,4933.82,5335.92,5437.7,5435.87,5329.99,5275.67,5174.35,5379.74,5294.39,5306.25,5516.66,5637.15,5661.34,5540.85,5542.67,5340.03,5424.46,5607.03,5701.51,5829.3,6065.27,6054.31,6152.9,6152.44,6301.69,6006.39,6194.43,6249.66,6298.49,6559.11,6553.63,6369.69,6408.49,6460.06,6413.51,6446.83,6359.65,6059.33,6179.83,6209.49,6385.67,6645.82,6795.07,6738.02,6629.85,6768.14,6675.95,6698.31,6480.15,6396.62,6709.72,6658.6,6694.2,6478.78,6208.12,6249.2,6177.09,6177.09,6309.9,6327.25,6401.64,6624.37,6620.72,6501.14,6335.46,6164.77,6358.28,6268.37,6127.34,6024.65,5951.16,5883.61,5964.4,6147.88,6374.71,6399.82,6399.82,6386.58,6253.31,6275.22,6129.16,6312.64,6593.79,6820.17,6396.17,6394.8,6394.8,6203.1,6080.78,6013.69,6218.17,6096.3,6285.26,6285.26,6427.66,6712.46,6719.31,6509.36,5404.84,5887.27,5645.82,5689.18,5480.15,5324.51,5415.34,5697.4,5873.12,5926.06,6096.3,6061.16,5985.39,6174.81,6337.29,6337.29,6362.39,6354.63,6394.8,6135.55,5946.14,5779.55,5991.78,5483.8,5701.51,5205.84,5293.93,5353.72,5046.55,5143.31,4882.7,4963.94,5282.52,5275.22,5553.17,5455.5,5268.37,5363.76,5409.86,5371.98,5541.31,5508.44,5192.15,5085.81,5005.48,4946.6,5027.38,5039.71,4646.28,4304.43,4456.41,4395.25,5218.17,4909.63,5062.98,5052.94,5120.95,4769.06,4632.13,4632.13,4423.09,4513.46,4687.81,4857.6,5066.64,4962.57,4975.81,4971.25,5094.02,5225.92,5194.89,5182.11,5342.77,5356.91,5324.05,5613.87,5930.17,6177.09,6153.81,6179.83,6187.59,6133.27,6015.52,6062.53,5992.24,5992.24,6184.39,6152.9,6352.81,6167.5,6270.2,6445.46,6477.41,6389.32,6468.28,6509.81,6570.52,6518.94,6617.98,6479.69,6603.83,6577.82,6639.89,6639.89,6565.5,6580.1,6750.34,7042.9,7075.31,7199.91,7210.86,6996.81,7177.09,7272.48,7272.48,7222.27,7302.6,7434.05,7489.73,7527.16,7488.36,7790.96,7821.54,7895.94,7869.01,7822,7623.46,7794.61,7929.71,7918.76,8067.09,8010.5,8182.11,8118.21,7928.8,8215.43,8136.01,8188.95,8250.57,8338.66,8309.45,8359.65,8288,8307.62,8235.97,8307.17,8016.43,8005.48,7986.31,8123.69,8206.75,8296.21,8288.45,8223.19,7949.79,7949.79,7794.61,7787.31,7834.78,7623,7681.88,7793.7,8093.56,8086.26,8115.93,8112.73,7981.74,7772.25,8043.82,8063.44,8380.19,8143.77,8077.13,8110,8132.82,8299.86,8515.75,8545.87,8621.18,8563.21,8468.28,8445.46,8631.22,8789.14,8359.65,8595.16,8216.8,8207.67,8298.04,8362.39,8335.92,8268.37,8228.21,8314.01,8501.14,8739.85,9175.26,9449.57,9260.16,9241.9,9442.26,9068.46,8909.63,8584.21,8587.4,9084.89,8816.07,8845.28,8528.53,8679.6,8516.66,8277.5,8513.01,8244.64,8164.31,8331.81,8115.93,8227.29,8227.29,8078.5,8211.78,8282.06,8196.71,8369.69,8325.42,8468.74,8442.26,8387.95,8257.87,7988.13,8046.1,8111.36,7801.92,7947.97,8260.61,8383.84,8635.78,8608.4,8608.4,8696.03,8590.6,8559.56,8512.09,8619.35,8586.03,8545.87,8631.22,8445.46,8437.24,8440.89,8480.6,8358.74,8537.2,8499.77,8499.77,8127.34,8366.96,8436.33,8565.5,8510.73,8604.29,8741.21,8786.4,8723.41,8471.47,8230.94,7950.25,7844.82,8462.35,8673.66,8605.2,8674.12,8532.18,8343.68,8343.68,8442.26,8579.64,8575.99,8663.62,8742.58,8801.92,8925.6,8438.61,8087.17,8328.62,8217.71,8354.18,8367.87,8115.93,8336.38,8433.14,8490.64,8358.74,8226.84,8362.39,8303.51,8233.68,8149.7,7882.25,8016.43,7996.35,8155.18,7815.61,7645.82,7538.57,7959.84,8021.45,8096.3,8096.3,8107.71,8128.71,8310.36,8393.88,8609.31,8640.35,8968.96,9076.68,9052.94,9204.93,9222.27,9122.78,9242.36,9111.82,9505.71,9886.35,9729.35,9550.43,9108.63,9057.51,9058.88,8968.51,9485.62,9653.13,9822,10015.52,10076.68,10307.17,10759.47,10283.89,10146.97,10068.92,10199.45,10018.71,9827.93,9827.93,9806.48,9703.33,9778.64,9636.7,10240.07,10169.79,9801.46,9979.92,9361.02,9522.59,9502.05,9147.42,9350.52,9365.13,9696.49,9466.45,9340.48,9616.16,9616.16,9523.05,9130.08,9082.61,8933.82,8787.31,8898.68,9132.36,9017.8,8892.29,8892.29,8925.15,8988.13,9316.29,9255.13,9628.48,9289.37,9666.82,9698.77,9466,9256.5,9277.96,9460.98,9678.69,9528.07,9440.44,8968.96,8991.78,8672.3,8901.87,9162.48,9431.31,9673.21,10005.48,9994.98,10221.82,9929.26,9926.97,10227.75,10282.98,10276.59,10269.74,10029.21,9929.71,9897.31,9800.09,9515.29,9723.87,9569.15,10405.29,9929.26,10076.68,9924.24,10242.36,10426.75,10513.92,10513.92,10302.6,10208.58,9966.23,9963.03,9628.48,9683.71,9762.67,10010.95,10144.68,10377.91,10445.91,10292.56,10250.11,10272.48,10445.46,10370.15,10423.55,10536.74,10677.77,10903.7,10919.22,10838.43,10519.4,10464.63,10329.53,10429.94,10100.41,9914.65,9773.16,9908.26,9879.96,10130.99,9685.53,9628.48,9858.51,9947.06,9830.21,9751.71,9340.03,9222.27,9433.59,9134.19,8288.45,8518.48,8154.72,7708.35,7929.26,7585.12,7432.68,7126.43,7095.39,6890,6662.71,5729.35,7533.09,7091.74,6814.24,6814.24,6868.55,6962.57],"테슬라":[null,100,99.77,102.71,102.18,106.2,105.72,105.66,105.8,108.95,109.24,108.63,111.33,111.46,114.8,114.2,114.61,117.3,117.3,120.7,120.82,118.03,117.49,117.49,119.3,124.8,124.67,125.91,127.16,126.39,126.31,126.23,130.72,130.72,129.52,131.05,134.02,134.56,136.86,139.99,139.91,138.83,139.08,137.8,138.51,137.04,138.31,138.18,141.73,141.57,144.1,148.01,148.03,154.28,154.49,153.82,147.87,149.68,149.68,152.51,150.38,140.75,141.3,135.38,137.45,137.46,137.72,138.32,138.12,136.68,135.73,134.65,133.98,135.35,141.85,140.6,144.08,143.78,144.01,137.83,140.21,140.08,144.69,148.57,152.55,152.51,152.8,153.01,164.13,166.98,162.19,164.23,166.34,171.76,169.73,163.21,167.14,167.14,165.74,165.08,167.98,166.32,168.02,169.36,172.53,170.54,169.69,172.68,177.5,175.33,171,162.45,169.53,168.9,176.63,178.81,177.64,178.58,173.67,174.3,168.3,172.12,170.9,170.63,167.07,170.56,174.2,178.77,178.77,184.24,187.49,187.14,186.85,190.96,194,197.74,203.43,196.46,197.39,206.7,209.29,206.37,204.2,203.32,204.66,206.95,210.36,210.83,207.55,199.24,204.11,198.35,198.82,193.88,193.88,179.84,169.8,172.21,173.77,179.91,181.17,177.82,180.22,175.7,180.47,178.83,181.39,180.56,188.32,186.72,189.05,183.89,184.23,177.85,175.7,179.18,190.83,196.23,195.28,200.8,199.87,195.4,196.76,200.02,199.21,199.53,193.49,191.04,185.76,187.68,193.96,194.05,191.36,190.05,190.98,194.18,195.68,195.4,195.4,192.21,189.43,192.77,188.81,199.96,199.44,201.36,207.63,208.82,211.68,206.23,205.58,201.5,193.03,189.68,189.82,187.47,186.72,187.54,187.78,191.41,195.19,195.37,196.22,188.55,195.51,194.96,195.56,195.5,192.76,195.6,197.74,193.43,189.74,185.3,185.47,179.15,179.33,176.42,175.98,182.28,176.53,164.54,168.29,166.47,168.27,167.36,166.59,166.59,173.41,169.73,171.16,171.82,173.22,169.75,174.74,171.87,171.87,173.49,174.19,174.59,169.09,169.81,168.53,167.8,166.98,172.23,171.12,173.26,180.84,187.5,186.4,185.78,188.83,186.32,182.04,180.88,182.35,178.8,178.8,174.45,171.34,173.39,171.18,176.23,174.43,172.98,174.06,184.96,183.47,184.08,185.81,184.86,184.86,186.97,190.87,189.45,192.45,193.29,193.97,190.17,185.64,188.5,192.18,190.14,194.8,192.02,189,183.16,183.62,189.69,173.32,170.67,173.59,177.95,177.21,183.68,184.46,184.46,184.06,183.25,190.33,193.56,196.51,192.98,188.62,181.95,184.25,183.28,180.45,182.7,180.94,179.88,189.97,187.95,179.59,179.02,176.68,172.4,170.74,174.03,169.95,165.79,167.24,153.5,141.73,146.32,146.32,138.82,147.09,157.76,168.09,164.56,159.26,167.53,165.46,161.69,165.13,160.11,158.18,161.29,164.99,159.58,155.8,155.85,154.33,156.96,161.69,161.59,164.9,165.58,156.39,161.69,166.47,166.03,168.71,167.7,165.53,160.53,156.25,157.51,156.44,152.2,156.42,151.2,153.44,152.77,153.32,153.32,156.01,160.39,156.55,160.45,163.15,160.07,175.67,173.79,174.65,182.59,188.46,189.56,196.68,196.93,203.89,193.84,199.15,191.07,183.43,183.09,188.04,189.41,192.4,188.56,184.23,170.91,170.91,169.98,169.84,175.12,177.3,175.37,174.13,175.32,170.5,177.42,178.06,176.07,172.41,166.7,163.53,169.75,168.6,163.39,159.54,163.92,165.41,192.18,191.43,188.03,208.69,203.62,193.78,195.45,195.96,191.14,186.22,184.43,167.97,169.58,176.98,176.84,176,177.49,175.54,171.46,167.7,166.68,165.86,165.86,158.87,154.35,154.47,144.73,156.97,153.64,159.74,159.15,162.3,162.11,156.67,164.41,164.03,164.45,164.77,165.49,170.21,169.08,145.57,170.83,165.5,162.08,154.95,144.02,137.76,144.49,141.24,138.68,142.28,142.73,152.07,149.43,145.1,142.95,143.47,161.72,158.62,173.11,181.93,184.1,181.38,185.46,189.29,190.46,187.71,187.52,191.42,193.2,192.71,182.14,186.24,189.14,191.58,194.8,194.34,191.05,185.94,185.94,179.15,190.24,189.09,191.26,187.58,192.7,197.1,197.77,197.77,199.62,196.82,200.76,201.65,201.56,207.16,201.07,191.57,185.3,183.07,173.4,175.81,162.41,162.41,179.29,173.81,183.57,182.98,170.51,165.14,174.67,184.17,184.38,186.13,189.67,190.93,183.86,189.37,190.26,190.96,166.19,166.19,164.35,158.12,160.28,163.32,162.95,163.55,169.77,168.8,171.66,172.03,176.68,174.41,169.07,168.13,172,171.44,169.44,167.02,169.28,169.28,168.04,166.35,160.12,162.04,164.27,163.77,173.05,175.87,162.08,156.89,152.05,151.88,152.07,156.22,159.95,155.8,158.87,159.42,151.44,148.17,147.06,150.43,150.66,145.44,143.18,147.22,151.11,153.19,153.87,158.99,157.18,160.44,147.23,151.18,150.21,149.72,151.78,147.58,147.18,146.46,150.3,149.13,150.24,150.24,144.46,145.1,142.21,136.15,129.28,132.76,131.23,128.66,134.21,140.22,140.39,135.84,134.62,133.04,131.69,124.81,127.73,127.53,125.54,116.03,112.91,112.76,105.97,107.48,104.81,104.81,103.75,104.39,103.49,101.8,98.4,106.44,108.09,113.23,112.44,117.04,119.36,115.05,117.61,118.17,123.72,123.56,124.49,120.75,121.98,122.96,120.83,120.56,122.52,122.86,124.9,123.46,129.15,129.15,128.16,126.64,126.49,131.36,131.19,134.75,139.38,138.76,140.13,139.4,141.95,140.58,143.04,145.63,125.81,125.38,129.63,133.2,132.84,128.57,128.84,125.53,126.87,128.34,131.02,129.21,125.91,129.21,120.75,118.56,120.93,124.71,124.18,121.42,122.14,116.23,118.21,117.7,118.53,121.9,124.04,124.04,123.71,121.33,126.23,125.05,127.44,129.5,135.86,135.18,134.81,133.5,134.59,133.87,135.58,132.3,132.63,122.72,125.74,133.36,133.13,132.43,134.53,133.68,128.12,127.24,130.7,131.98,134.45,134.56,136.29,141.28,141.79,142.81,144.03,141.27,139.38,140.52,140.03,164.77,180.41,180.18,173.86,173.2,173.15,172.26,174.55,174.41,179.56,184.48,185.36,189.74,192.4,190.3,192.08,193.63,192.43,197.67,193.66,195.09,183.11,184.92,180.84,182.15,182.15,181.41,184.12,184.85,183.1,181.64,184.68,186.68,191.8,193.92,197.76,197.05,209.75,208.37,216.16,222.15,223,230.49,233.81,233.81,236.94,236.63,228.01,230,236.56,243.57,248.26,257.9,270.59,264.65,262.89,288.57,295.76,285.08,282.32,280.68,280.68,300.86,313.15,314.6,310.55,306.81,311.69,319.44,352.33,357.69,428.85,487.72,403.95,411.79,411.3,424.06,425.76,421.87,442.05,439.87,439.87,471.96,504.41,494.51,495.38,458.43,439.8,428.19,373.32,367.27,408.85,409.89,412.08,398.36,386.78,334.29,354.81,348.71,308.2,300.54,244.71,236.53,198.6,235.12,235.06,238.78,277.66,296.49,290.39,282.8,276.08,288.1,264.77,249.87,263.92,283.84,299.9,301.76,315.04,315.04,357.9,390.31,401.27,409.73,414.5,410.36,377.57,402.52,387.96,398.7,439.16,422.87,440.13,429.89,385.59,418.51,422.37,430.27,428.88,450.53,446.06,445.02,434.88,441.68,439.39,447.34,444.25,448.41,455.03,449.13,449.13,450.23,450.97,443.04,459.09,493.79,484.69,485.46,475.25,486.95,522.28,517.19,563.59,534.88,514.23,544.81,539.99,545.3,551.99,550.31,546.69,550.79,528.29,542.1,527.68,554.95,593.69,615.59,664.54,664.54,754.11,764.16,750.98,766.59,849.27,823.1,833.96,850.02,825.07,825.18,903.34,862.3,875.48,831.91,779.09,846.49,811.79,824.23,817.84,786.65,816.47,817.57,816.48,818.99,798.72,779.95,755.66,854.83,891.25,907.58,1009.26,1037.55,1032.84,1100.63,1127.11,1107.43,1112.46,1183.84,1230.89,1216.96,1369.91,1305.94,1229.85,1118.87,1149.99,1149.99,907.77,1006.93,1020.84,1024.63,1153.56,1236.42,1214.43,1164.04,1215.5,1235.4,1166.24,1045.63,1066.06,1119.8,1157.91,1152.05,1179.38,1232.02,1141.11,1170.22,1138.06,1169.18,1170.88,1193.09,1215.91,1227.87,1268.14,1234,1208.68,1184.38,1159.94,1161.87,1170.52,1156.34,1155.38,1167.47,1116.18,1129.4,1066.75,1101.03,1165.33,1157.3,1204.34,1181.96,1158.07,1128.11,1146.72,1131.96,1122.99,1121.87,1214.01,1337.81,1372.53,1345.97,1434.6,1526.78,1577.96,1577.96,1610.29,1560.37,1607.54,1563.72,1631.24,1646.8,1764.24,1786.56,1661.76,1723.86,1676.9,1758.93,1740.85,1712.04,1803.11,1910.6,1786.51,1760.34,1775.84,1819.25,1819.25,1824.53,1830.85,1910,1939.93,2006.19,2020.87,2078.24,2243.35,2419.23,2230.01,2335.17,2348.83,2322.96,2271.17,2271.17,2321.72,2337.94,2322.93,2327.47,2421.38,2427.67,2375.63,2296.65,2181.47,2308.69,2399.36,2349.6,2336.68,2342.84,2373.6,2335.22,2212.5,2231.31,2243.57,2243.57,2188.86,2194.17,2164.56,2147.84,1964.21,1921.16,2039.86,1875.47,1856.99,1975.01,1887.07,1795.69,1708.38,1643.8,1547.72,1851.72,1836.54,1923.25,1907.11,1946.17,1860.79,1929.32,1795.58,1800.28,1841.87,1820.32,1732.65,1760.47,1700.87,1680.48,1747.36,1836.18,1819.19,1819.19,1899.74,1901.31,1844.54,1879.81,1861.17,1929.79,2095.67,2012.95,2031.15,2033.7,1964.56,1976.55,2045.63,1978.47,2005.17,2029.36,1937.38,1908.95,1861.12,1950.3,1882.83,1851.77,1844.46,1824.11,1848.39,1729.27,1696.72,1621.65,1571.61,1621.23,1585.74,1588.6,1548.99,1613.1,1596.88,1667.14,1662.33,1702.03,1734.25,1718.77,1718.77,1715.14,1663.51,1574.77,1646.83,1663.54,1659.31,1646.09,1677.26,1676.63,1698.07,1647.68,1662.83,1695.07,1713.52,1706.7,1714.62,1804.95,1868.87,1847.01,1893.34,1871.45,1868.54,1863.65,1866.34,1866.34,1813.23,1772.19,1794.62,1806,1885.03,1837.86,1796.18,1788.54,1771,1776.5,1815.76,1801.44,1784.86,1768.69,1807.84,1772.54,1778.59,1862.08,1889.16,1950.93,1951.12,1954.37,1964.56,1921.87,1962.17,1951.81,1945.84,1985.51,1971.55,1886.33,1830.08,1894.08,1851.41,1870.08,1941.66,1947.69,1955.14,1927.53,1957.11,2009.32,2022.54,2018.06,2013.39,2016.63,2016.63,2069.83,2072.44,2075.16,2024.05,2042.56,2046.65,2077.83,2081.02,2087.89,2007.29,2032.6,2067.13,2071.81,2128.85,2175.5,2137.56,2147.87,2131.85,2131.13,2148.48,2145.89,2151.83,2181.69,2159.36,2177.09,2214.98,2229.71,2249.62,2317.54,2391.99,2375.93,2380.14,2457.66,2500.77,2817.41,2799.73,2853.15,2960.85,3062.46,3322.49,3221.9,3336.98,3381.1,3359.61,3197,2813.67,2935.86,2923.66,2840.94,2785.88,2899.52,2993.76,3014.02,3125.85,3180.31,3048.8,3067.96,3067.96,2974.27,3125.66,3147.02,3010.23,2981.64,2790.22,2773.83,2891.33,2938.64,2759.51,2795.88,2656.72,2635.01,2683.06,2548.16,2563.7,2473.99,2580.08,2773.45,2933.25,2933.25,3007.31,2992.28,2986.01,2942.43,2905.16,3298.27,3160.3,2991.31,2926.93,2823.18,2908.84,2926.11,3041.07,2835.83,2885.45,2885.45,2832.94,2737.11,2738.81,2594.84,2556.63,2524.74,2577,2279.25,2326.67,2575.1,2560.07,2489.72,2449.8,2538.27,2494.34,2534.64,2562.13,2486.67,2364.2,2407.52,2535.82,2538.46,2409.14,2355.89,2355.89,2258.44,2100.4,2201.37,2226.39,2392.87,2376.21,2418.88,2307.26,2304.51,2211.84,2266.33,2361.36,2304.54,2186.47,2106.8,2204.45,2309.85,2396.09,2488.98,2532.33,2732.52,2746.62,2787.33,2778.32,3001.54,3022.79,3007.45,2962.39,2981.61,3148.92,2999.95,2874.86,2906.48,2819.14,2682.9,2713.19,2810.56,2707.83,2707.83,2760.86,2826.45,2686.39,2773.2,2762.95,2743.62,2409.34,2423.33,2412.33,2393.78,2482.24,2499.59,2618.81,2400.7,2379.73,2163.82,2199.36,2017.81,2001.32,2115.65,1991.34,2093.72,1951.31,1950.24,1825.1,1855.34,1726.85,1811.08,1945.6,2088.27,2088.27,2084.51,2035.33,2130.53,1934.1,1965.14,1970.15,1994.72,1976.91,1915.25,1779.22,1821.72,1921.6,1757.48,1787.66,1787.66,1954.89,1947.05,1938.67,2026.39,2019.9,1918.82,1884.4,1851.28,1874.29,1874.29,1922.15,1911.15,2016.8,2068.09,1932.68,1922.17,1954.92,1965.42,1979.88,1983.84,2024.93,2041.18,2240.82,2245.24,2213.82,2134.87,2266.49,2316.64,2450.65,2451.7,2479,2535.16,2545.36,2376.59,2395.18,2336.71,2427.62,2363.89,2474.41,2551.02,2528.29,2507.12,2497.83,2446.67,2390.97,2444.91,2450.21,2441.75,2375.93,2348.97,2290.25,2273.01,2285.79,2228.47,2228.47,2263.2,2339.73,2385.58,2471.52,2510.61,2409.25,2495.68,2505.09,2501.79,2548.96,2546.16,2480.76,2380.06,2270.7,2276.31,2333.46,2373.63,2211.98,2187.57,1999.12,2057.18,1986.01,1963.9,1839.7,1838.79,1785.52,1791.62,1828.57,1690.59,1809.02,1815.95,1831.21,1709.48,1768.53,1742.22,1834.34,1852.65,1856.36,1884.65,1876.57,1878.88,1772.98,1775.7,1711.05,1625.36,1577.69,1464.62,1572.91,1616.2,1574.8,1603.42,1541.57,1510.64,1486.06,1384.46,1401.28,1510.89,1510.89,1508.08,1508.58,1491.34,1605.73,1605.73,1607.05,1504.7,1483.01,1435.34,1430.39,1476.66,1384.04,1327.39,1293.16,1300.34,1238.98,1236.01,1136.46,1134.57,1033.79,1015.64,1015.64,899.77,929.54,1004.67,1015.89,1015.89,891.52,937.21,910,932.43,987.77,980.18,1016.22,1019.02,1009.46,1009.46,1084.42,1062.07,1048.8,1100.34,1185.53,1186.69,1191.14,1321.78,1467.18,1374.48,1428.58,1496.12,1552.7,1566.8,1606.22,1623.13,1660.08,1709.81,1623.79,1605.23,1725.73,1766.88,1666.26,1717.97,1717.97,1627.75,1656.53,1666.51,1623.71,1712.37,1696.53,1672.28,1574.39,1631.21,1598.39,1548.08,1500.99,1426.11,1430.39,1438.97,1511.38,1488.21,1518.56,1485.57,1511.3,1629.48,1576.45,1585.28,1570.35,1581.89,1560.29,1598.97,1610.51,1710.96,1606.31,1588.25,1530.02,1526.23,1526.23,1521.69,1540.49,1488.95,1533.15,1525.73,1542.56,1520.04,1489.36,1344.21,1361.45,1340.58,1325.08,1268.01,1321.12,1355.1,1334.64,1322.11,1324.58,1329.45,1402.52,1416.79,1395.01,1389.98,1419.18,1385.36,1371.92,1373.32,1433.86,1458.85,1485.65,1557.65,1532.08,1508.41,1521.36,1593.11,1593.11,1659.01,1681.85,1711.46,1764.65,1794.67,1825.19,1852.07,1936.94,2015.61,2060.4,2133.63,2117.8,2110.46,2148.72,2148.72,2263.44,2139.82,2182.29,2116.23,1987.99,2063.53,2113.26,2123.65,2158.87,2307.73,2307.73,2329.67,2280.68,2263.28,2223.53,2225.01,2243.15,2291.9,2320.6,2394.82,2419.23,2402.08,2168.19,2144.44,2218.99,2187.82,2180.15,2108.89,2197.38,2205.55,2153.1,2095.7,2138.66,2093.63,2073.76,2059.32,1997.39,2023.37,2001.18,1977.35,1921.27,1860.57,1807.95,1777.19,1907.41,1923.16,1953.43,1897.18,1967.7,1969.6,2121.01,2118.7,2128.44,2020.65,2020.65,2115.32,2077.63,2074.09,2049.43,2256.27,2205.96,2237.46,2276.56,2262.95,2187.82,2197.88,2165.63,2108.81,2019.57,2036.98,2013.31,1983.45,2031.94,2063.61,2074.99,2033.18,2153.84,2144.68,2148.64,2141.55,2174.13,2168.93,2134.95,2071.04,2094.13,2101.8,2001.43,1815.29,1748.32,1749.07,1785.68,1751.87,1696.94,1709.64,1627.67,1656.37,1696.12,1802.09,1814.05,1808.36,1832.36,1831.78,1731.75,1770.26,1844.98,1957.97,2002.75,1926.46,1932.32,1943.04,1989.22,1931.58,1931.58,1941.8,1947,2034.75,2013.47,1979.99,1969.68,1942.87,1968.77,1974.13,2001.1,2011,1977.18,1954.67,1973.47,2070.46,2090.66,2078.95,2121.34,2038.21,2098.91,2082.75,2082.75,2116.31,2156.15,2088.03,2049.26,2048.77,1966.54,1962.26,1958.63,1983.04,1937.76,1929.35,1873.93,1805.23,1805.23,1813.64,1777.68,1747.42,1749.97,1722.01,1724.82,1714.01,1506.19,1511.3,1574.64,1580.08,1544.62,1557.57,1549.73,1493.24,1526.56,1547.01,1563.34,1596.41,1551.55,1517.65,1556.33,1653.15,1649.03,1649.03,1597.98,1606.31,1628.08,1583.21,1644.49,1647.21,1666.26,1664.94,1671.21,1551.63,1490.6,1455.96,1473.36,1446.06,1466.1,1464.21,1397.73,1340.17,1348.99,1433.36,1412.91,1448.7,1425.28,1408.87,1423.71,1465.28,1483.09,1449.77,1449.77,1445.07,1374.23,1388.66,1411.18,1359.96,1426.6,1458.76,1416.54,1439.96,1410.68,1331.76,1295.72,1282.03,1236.5,1212.75,1171.51,1193.2,1337.12,1403.51,1387.92,1600.37,1511.55,1484.41,1484.58,1494.31,1523.75,1466.43,1440.95,1418.27,1389.41,1417.61,1464.29,1434.93,1441.94,1463.55,1442.85,1538.93,1485.4,1432.87,1478.23,1478.23,1457.69,1453.07,1474.52,1468.66,1453.9,1441.36,1443.26,1467.51,1463.71,1433.28,1407.47,1462.15,1504.87,1468.08,1545.85,1524.58,1524.58,1497.44,1509.32,1505.77,1545.11,1619.5,1628.16,1631.96,1730.76,1907.25,2032.03,2032.03,2074.33,2086.05,2163.49,2171.16,1987.82,2047.2,2083.57,2115.9,2049.43,2055.45,1972.73,2074.25,2031.94,1781.31,1816.44,1812.73,1914.17,1835.99,1913.93,1788.49,1712.7,1640.2,1654.72,1581.48,1639.87,1649.44,1628.74,1714.01,1660.82,1766.05,1782.38,1836.82,1823.46,1841.35,1737.35,1817.02,1758.38,1725.4,1696.86,1701.23,1765.81,1765.81,1736.86,1809.52,1898.26,1737.93,1783.62,1865.27,1881.43,1895.29,1899.25,1870.3,1879.29,1873.76,2011.66,1964.89,2061.8,2097.01,2119.69,2096.6,2148.06,2157.71,2127.94,2053.72,1984.77,2062.46,1986.17,2016.44,1987.99,1969.18,1796.24,1807.46,1810.84,1825.35,1821.72,1820.16,1804.9,1797.64,1762.01,2148.23,2220.06,2164.97,2140.31,2124.07,2060.56,2053.39,2002.75,2073.68,2379.56,2448.68,2649.16,2886.52,2709.12,2723.55,2566.36,2645.04,2793.66,2853.53,2820.79,2801.08,2907.63,2792.42,2789.45,2745.41,2745.41,2846.6,2944.99,2898.23,2951.92,3047.26,3209.97,3214.67,3307.04,3503.16,3448.15,3597.67,3818.62,3957.5,3629.84,3597.18,3472.56,3551.24,3812.51,3812.51,3745.3,3559.98,3442.46,3330.55,3128,3384.98,3390.01,3252.36,3257.15,3257.15,3255.5,3326.18,3268.86,3531.61,3412.85,3517.43,3517.43,3497.39,3423.49,3400.98,3353.14,3275.37,3283.13,3208.98,3301.19,3336.82,3164.28,3234.63,3118.84,3087.09,2982.35,2892.54,2709.2,2775.26,2935.51,2934.68,2934.68,2920.41,2973.61,2922.81,2785.9,2725.95,2497.25,2398.28,2325.3,2416.26,2347.56,2243.57,2301.79,2172.72,2166.29,1832.11,1901.64,2046.05,1984.94,2061.63,1962.92,1858.18,1945.18,1948.48,2051.16,2295.94,2376.35,2243.73,2252.56,2173.55,2137.34,2214.04,2331.98,2204.31,1974.63,1923.99,1829.72,2244.89,2081.59,2080.85,2081.18,2095.7,1992.11,1990.63,1990.63,1876.24,1962.59,2067.9,2140.23,2350.04,2357.71,2408.43,2327.03,2313.5,2368.68,2311.36,2270.87,2278.04,2348.97,2459.81,2625.74,2755.14,2867.39,2827.3,2886.35,2821.28,2835.55,2759.68,2812.62,2798.6,2798.6,2992.83,2943.42,2956.04,2857.32,2826.23,2839.26,2738.48,2347.98,2434.08,2544.92,2689.33,2692.13,2631.76,2682.9,2714.4,2609,2656.01,2656.01,2656.92,2875.63,2807.92,2701.37,2686.77,2669.04,2619.8,2480.01,2603.23,2600.75,2600.75,2424.18,2456.1,2440.18,2555.56,2585.58,2613.54,2563.06,2652.88,2634.24,2718.69,2709.12,2738.98,2742.69,2517.87,2606.61,2685.2,2649,2631.19,2542.36,2495.85,2550.53,2546.07,2638.36,2657.82,2718.69,2796.05,2810.97,2798.93,2767.59,2726.19,2764.13,2715.88,2671.27,2640.01,2804.13,2858.48,2900.29,2883.22,2853.37,2753.49,2753.49,2716.3,2755.31,2791.92,2893.45,2856.83,2861.53,2868.29,3041.65,3265.39,3381.68,3477.18,3512.15,3437.84,3513.88,3581.02,3512.07,3651.78,3491.78,3632.07,3655.24,3667.69,3789.26,3595.78,3544.89,3738.04,3571.78,3617.96,3591.98,3410.13,3594.95,3540.03,3588.77,3535.99,3623.08,3690.04,3650.21,3620.27,3702.83,3576.97,3731.2,3798.25,3806.16,3629.59,3765.34,3862.74,3663.9,3810.78,3677.51,3542.34,3671.9,3625.63,3551.24,3315.29,3334.75,3372.44,3309.19,3331.78,3259.54,3225.4,3445.51,3458.87,3518.09,3518.09,3547.7,3547.45,3540.03,3684.35,3748.6,3752.47,3625.3,3671.4,3723.2,3685.59,3785.13,3919.97,4040.14,3853.59,3986.45,3968.55,4030.65,4004.51,4003.19,4003.19,3918.99,3790.74,3747.77,3708.93,3612.85,3725.01,3570.71,3557.92,3594.13,3670.08,3702.66,3688.15,3622.17,3616.97,3608.15,3608.15,3457.64,3558.17,3705.96,3703.49,3589.18,3553.72,3558.34,3435.45,3549.68,3478.75,3479.99,3348.44,3275.87,3390.5,3441.72,3506.79,3532.03,3439.66,3442.71,3442.71,3386.55,3392.24,3395.45,3396.36,3297.48,3376.24,3442.38,3369.64,3319.58,3326.26,3236.45,3347.87,3344.65,3271.91,3287.99,3292.61,3363.37,3257.73,3226.3,3262.26,3292.86,3239.33,3136.41,3034.64,3140.94,3158.92,3183.01,3068.86,2984.08,2930.06,3065.9,3144.33,2973.86,2973.86,2909.78,2858.89,2830.85,2850.4,2877.86,2906.48,3003.63,3232.49,3207.33,3303.99,3237.02,3186.88,3195.87,3082.14,3103.42,3122.97,3101.11,3074.55,3147.38,3223.17,3237.11,3211.21,3288.4,3396.11,3532.69,3670,3574.75,3672.23,3655.98,3482.3,3381.27,3332.77,3441.23,3446.09,3513.39,3513.39,3575.9,3631.74,3646.09,3594.05,3429.84,3494.67,3494.34,3451.04,3224.65,3372.69,3271.5,3147.05,3291.87,3351.91,3390.83,3337.31,3269.02,3302.92,3302.92,3340.53,3147.21,3097.07,3093.69,3131.54,3396.53,3468.77,3507.53,3244.86,3244.86,3461.93,3322.8,3249.89,3352.9,3362.88,3255.66,3267.37,3253.19,3225.15,3140.86,3047.92,3125.11,3084.53,2636.55,2581.62,2550.2,2535.52,2460.3,2547.15,2566.61,2656.26,2699.72,2651.89,2635.23,2709.86,2728.83,2744.75,2701.04,2803.72,2822.77,2798.27,2778.23,2895.76,2846.35,2992.58,2877.86,2888.58,2852.05,2926.19,2876.21,3034.56,2936.74,2944.33,3104,2920.17,2920.17,3036.29,3033.4,2998.35,3013.86,2960.5,2940.79,2953.16,3020.12,3004.21,3095.17,3124.86,3134.92,3116.95,3068.86,2947.96,2909.94,2926.19,2920.41,3056.33,3123.46,3139.54,3115.87,3092.7,3156.2,3117.69,3094.6,3028.04,2989.11,2925.45,3035.46,3082.06,3187.29,3089.23,3069.77,3229.77,3360.4,3333.68,3326.09,3297.31,3330.38,3286.51,3176.74,2834.48,2954.31,3117.85,3132.12,3223.33,3277.85,3218.22,3131.79,3134.84,3164.61,3087.83,2852.05,3178.96,3172.53,3135.09,3135.09,3298.88,3412.11],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","엔비디아":"NVDA","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
