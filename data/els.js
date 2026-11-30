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
  "updatedAt": "2026-11-30T08:16:25.543Z",
  "checkedAt": "2026-11-30T08:16:25.544Z",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 2,
      "riskLabel": "높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 5,
      "riskLabel": "낮은위험",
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
    }
  ],
  "history": {"updatedAt":"2026-11-30T08:16:27.802Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.13,100.91,95.02,96.6,98.3,107.02,108.27,117.1,117.1,120.95,119.37,119.48,122.99,120.72,124.01,130.35,129.9,131.37,131.14,131.14,136.69,130.8,131.26,128.43,128.43,129.45,129.45,127.29,128.2,130.12,129.56,126.84,121.86,119.82,119.82,111.21,111.89,110.65,110.42,112.23,118.23,117.21,119.14,120.84,120.16,117.44,136.58,139.07,138.62,154.36,150.51,153.57,151.98,153.79,152.77,150.17,150.62,146.89,148.7,148.7,158.55,161.72,162.17,159.91,172.14,163.76,169.42,157.42,147.57,147.68,147.79,149.72,150.96,157.53,161.72,159.68,158.32,154.59,152.77,163.08,156.51,159.68,156.17,155.15,155.15,155.04,155.27,159.12,164.78,165.8,160.36,160.48,150.28,153.11,148.36,148.36,144.51,139.41,139.41,144.85,146.66,145.41,148.47,147.23,148.7,152.77,151.87,154.25,150.62,154.25,116.87,117.67,114.38,115.4,113.7,115.29,122.2,125.37,127.52,129.33,144.39,126.84,127.75,129.22,125.03,123.33,123.33,124.35,124.58,124.58,125.93,126.73,123.78,123.44,127.29,136.24,140.2,146.09,139.07,136.92,135.45,133.3,130.24,129.56,135.11,143.15,158.32,162.85,160.48,159.46,151.76,149.83,142.7,141.34,137.6,137.6,149.38,147.45,151.3,156.4,157.3,161.83,153.23,157.64,156.29,152.66,153.45,156.29,157.19,160.36,159.8,167.16,159.91,157.98,154.13,155.27,151.42,149.94,148.58,152.1,148.47,145.3,137.26,138.51,144.51,147.45,143.04,139.75,140.09,136.47,137.83,141.34,141.56,140.77,138.51,137.6,143.49,147.23,149.38,149.38,146.32,145.64,143.04,138.73,142.13,139.3,138.39,138.84,141.79,148.13,148.58,155.61,151.87,150.62,142.81,141,144.28,144.28,144.39,143.94,151.98,150.74,151.08,149.83,152.55,155.15,157.19,160.82,161.04,161.49,160.36,159.34,157.98,156.4,159.68,161.38,139.64,136.01,134.09,123.33,124.46,122.31,122.88,125.93,135.11,136.47,132.62,125.93,127.52,125.59,125.93,125.37,127.41,128.88,128.43,129.11,128.77,128.77,128.88,130.8,126.5,122.65,123.33,121.52,113.59,112.23,113.25,113.7,112.57,115.06,112.12,114.5,114.72,116.53,124.35,124.01,124.35,123.33,119.37,119.37,118.46,119.25,119.48,116.42,124.35,130.8,137.26,134.54,139.07,133.86,135.45,137.49,136.13,136.13,134.88,137.94,141.22,142.58,143.26,146.55,143.94,140.54,146.66,150.85,145.75,155.61,150.06,141,131.03,131.94,131.37,127.07,128.09,132.28,133.41,138.17,138.05,133.86,133.86,136.13,132.73,134.09,136.69,140.66,141.9,137.15,134.77,133.75,134.88,133.18,138.62,135.56,132.5,130.46,131.82,128.65,129.78,129.9,129.45,125.82,127.52,123.56,120.39,118.23,113.25,111.1,113.82,113.82,107.93,108.15,110.65,113.48,108.83,107.93,113.02,111.21,114.16,112.46,114.27,119.14,117.33,114.5,113.14,113.7,114.27,109.97,125.03,125.82,123.22,126.05,124.24,123.78,127.75,131.26,131.48,135.33,137.37,135.33,138.51,141,145.19,145.19,147.23,147.11,147,148.36,151.87,153.34,153.34,151.3,156.51,155.49,163.08,168.18,168.18,177.46,168.63,172.71,178.14,179.5,184.82,184.03,185.05,193.77,189.01,187.09,177.24,178.94,171.12,175.54,169.54,173.39,169.76,171.69,169.88,169.88,175.54,185.28,188.11,187.43,184.26,187.54,184.26,187.77,191.05,190.83,189.24,186.86,188.67,183.35,181.77,207.81,214.5,219.93,207.59,209.29,212.8,209.4,220.05,221.52,221.74,216.31,215.86,223.44,226.73,223.1,218.91,223.9,226.27,231.03,236.69,252.43,271.57,286.07,283.69,285.39,281.88,285.05,285.05,317.78,322.88,315.29,310.08,338.51,340.88,364.78,345.19,370.55,367.27,361.61,353.45,353.11,351.3,369.31,368.86,364.55,369.08,349.83,355.83,328.65,321.97,314.61,309.74,299.66,308.49,283.13,286.52,298.3,297.4,319.14,309.17,301.47,267.95,283.47,284.14,258.1,218.23,199.66,190.83,194.79,206.23,228.99,229.11,225.37,234.2,247.34,240.09,238.17,215.52,222.08,235.67,243.37,233.98,216.42,217.55,212.12,212.12,219.48,227.41,238.39,241.68,242.7,241.22,268.52,239.18,239.18,241.22,220.39,226.39,226.27,231.94,224.92,225.37,213.25,220.84,205.66,203.17,191.73,188.56,188.56,202.72,198.07,201.81,209.06,213.25,193.09,215.18,232.96,234.99,228.65,223.56,229.56,229.11,230.8,223.44,229.33,235.22,235.22,223.78,224.24,236.13,248.36,228.54,218.01,261.49,276.44,277.58,273.27,263.99,263.42,256.74,261.04,260.02,258.44,258.78,261.95,268.18,268.18,271.23,271.23,270.89,275.88,279.84,274.18,265.91,266.48,268.18,264.67,266.14,253.79,250.06,249.26,260.02,266.02,264.78,258.44,263.76,263.31,294.45,291.05,315.86,298.64,294.11,290.94,281.88,283.81,289.01,298.53,302.94,328.65,329.45,328.2,323.1,308.49,315.18,314.72,315.4,309.51,316.31,311.33,313.48,313.48,319.14,316.76,322.31,313.25,315.74,313.59,312.91,303.62,320.39,319.59,310.53,301.93,306.8,308.15,316.65,297.17,309.4,312.34,317.21,311.44,302.15,309.74,310.42,298.53,299.43,299.43,328.99,318.12,317.44,310.42,312.34,334.88,334.09,360.36,367.04,376.33,367.04,364.44,355.49,343.83,330.69,344.85,345.41,339.86,329.56,331.37,326.84,338.84,348.13,343.94,353.34,353.79,353.23,353.23,356.74,362.85,375.42,382.67,374.41,376.1,389.47,383.35,380.52,373.73,368.18,372.03,379.28,386.3,381.31,385.28,379.16,383.58,344.85,338.17,333.41,316.99,326.84,330.58,384.14,387.2,367.27,363.65,342.47,336.01,353.11,356.51,347.9,359,361.27,334.54,342.92,342.02,348.58,356.17,356.17,356.17,349.94,350.51,356.74,346.09,345.41,342.36,337.03,342.13,347.57,349.15,350.96,344.51,343.04,340.32,347,334.31,334.54,333.75,325.25,328.31,325.71,320.61,324.8,328.54,327.63,319.71,322.31,321.4,336.92,345.75,347.9,348.92,352.66,350.74,362.74,356.85,355.15,359.23,370.44,381.54,374.07,375.2,384.26,395.13,410.99,409.4,406.91,410.87,410.99,411.21,415.74,424.92,434.31,436.69,451.64,467.61,464.1,447.57,443.37,450.62,441.56,446.32,446.32,443.37,438.62,440.54,449.49,448.7,448.81,440.88,446.66,447,482.33,466.02,479.61,484.37,479.05,485.05,500,514.84,527.07,527.07,528.09,522.99,515.52,519.37,556.06,550.4,548.02,546.43,541.68,554.59,545.53,552.1,545.98,549.83,563.65,576.78,576.78,578.14,582.45,585.62,570.22,557.87,572.25,538.05,552.43,532.28,543.83,560.02,564.44,558.55,563.19,591.85,609.29,610.31,617.55,626.39,626.39,644.28,667.04,648.58,603.4,556.29,538.73,537.83,498.41,515.06,537.49,529.45,567.5,544.85,550.28,490.03,513.93,517.55,441.79,497.17,438.39,474.29,443.04,450.96,448.58,471.57,523.44,505.44,537.94,527.52,542.02,515.06,494.45,503.85,482.33,538.17,538.62,552.55,547.9,547.9,576.9,622.08,622.76,644.96,641,645.19,599.32,633.3,633.07,636.24,639.75,628.65,607.7,593.32,564.89,595.24,591.05,590.71,588.34,602.38,631.26,608.83,590.94,617.33,613.82,618.23,628.2,638.62,618.91,624.8,624.8,602.38,597.28,585.96,609.29,607.36,606.34,597.17,596.04,601.36,599.89,638.62,650.51,598.3,605.89,619.25,616.76,617.78,612,614.16,620.16,611.44,593.32,588.11,567.38,569.42,595.81,595.47,592.75,592.75,604.76,599.43,605.1,648.47,632.84,606.91,619.71,626.73,621.97,623.33,650.74,645.53,699.77,674.63,785.96,781.09,765.69,861.72,885.62,876.9,879.61,963.08,966.14,981.99,960.93,931.37,870.67,935.56,926.84,920.72,933.41,924.8,918.35,937.37,949.15,940.88,977.92,974.18,949.04,968.86,1028.54,1043.94,1021.74,934.77,928.77,928.77,891.17,927.63,894.45,864.55,882.22,893.88,868.18,866.93,848.58,882.67,879.95,846.32,858.66,884.03,900.11,926.05,928.54,961.04,926.39,975.65,956.74,981.77,979.73,941.11,954.59,965.8,953.68,941.45,941.9,928.65,923.67,896.94,899.43,928.2,931.26,893.32,865.23,883.58,852.66,845.98,867.27,921.29,939.98,972.59,941.34,883.24,920.5,926.84,922.2,948.24,944.05,934.77,968.74,958.55,966.14,963.42,981.99,981.99,987.43,1049.38,1049.04,1061.61,1045.41,1065.01,1065.35,1052.32,1017.33,1038.05,1037.94,1073.39,1099.89,1096.83,1096.72,1086.3,1055.83,1055.04,1036.81,1039.75,1039.75,1037.37,1026.27,1045.19,1038.62,1045.3,1050.62,1022.99,1077.69,1071.12,1101.36,1079.95,1039.41,1028.2,998.98,998.98,1013.02,1005.1,1036.58,1050.85,1066.02,1072.59,1006.12,991.17,969.88,992.75,1006.34,995.36,994.79,995.47,1035.9,1029.56,1045.87,1049.38,1061.95,1061.95,1035.79,1018.57,1003.85,1014.5,966.82,959.68,984.6,933.41,957.08,978.37,952.77,915.74,880.52,889.24,837.6,889.35,877.92,919.93,917.89,934.31,937.15,935.79,884.71,895.36,909.4,887.66,866.14,863.19,876.67,873.61,860.7,889.01,918.35,918.35,922.2,922.31,930.92,943.94,937.26,889.92,908.15,889.58,940.09,930.35,918.57,897.73,924.24,895.36,937.26,967.27,965.01,951.53,950.28,924.35,889.58,890.26,881.43,882.11,892.53,860.59,870.1,845.3,827.75,844.73,845.41,843.04,863.31,884.03,873.95,877.01,881.77,887.2,888.11,906.91,906.91,915.18,928.31,909.17,923.9,921.29,916.08,905.55,923.67,920.84,923.56,911.33,907.25,957.64,958.66,935.33,946.55,949.26,975.08,969.65,986.18,1013.82,1063.76,1056.74,1072.48,1072.48,1069.88,1025.37,1016.31,1029.45,1028.43,1022.2,1008.49,984.48,972.71,980.52,986.52,1012.57,1032.96,1043.6,1039.86,1030.92,1109.06,1165.91,1202.6,1230.24,1274.75,1345.07,1272.37,1247,1218.35,1205.89,1219.48,1206.12,1251.98,1217.21,1218.12,1171.46,1174.41,1185.16,1231.82,1219.14,1226.5,1214.84,1261.61,1260.7,1253.91,1245.64,1236.69,1244.85,1244.85,1236.13,1202.38,1202.15,1191.39,1186.86,1197.4,1195.92,1202.94,1176.44,1150.06,1164.44,1182.11,1202.15,1198.19,1224.92,1149.72,1136.47,1165.35,1160.25,1136.35,1153,1173.73,1205.55,1189.81,1185.5,1189.58,1236.24,1268.29,1269.76,1318.57,1317.44,1318.12,1351.42,1356.96,1385.73,1392.19,1384.82,1372.14,1361.61,1418.23,1445.41,1478.26,1557.19,1544.05,1700.57,1686.52,1584.03,1653.57,1674.86,1659,1726.5,1713.93,1755.61,1760.02,1727.29,1697.85,1787.09,1787.09,1753.23,1833.64,1793.54,1688.67,1706.46,1630.92,1574.86,1640.43,1644.85,1563.99,1569.08,1515.29,1535.67,1659.12,1570.1,1560.02,1537.94,1633.64,1629.45,1655.04,1655.04,1748.13,1734.43,1679.05,1643.83,1629.67,1701.47,1635.56,1541.9,1542.81,1494.9,1494.9,1555.04,1556.85,1503.28,1550.17,1550.17,1494.11,1452.66,1380.41,1345.53,1319.71,1258.55,1253.79,1161.95,1191.85,1293.88,1322.54,1390.26,1359.91,1399.77,1400.57,1452.21,1504.53,1424.35,1281.77,1294.11,1375.65,1332.84,1272.59,1289.13,1289.13,1309.74,1243.04,1320.61,1371.01,1396.83,1289.13,1339.52,1268.18,1227.75,1165.91,1195.13,1257.64,1205.66,1181.09,1157.98,1238.17,1306.57,1264.89,1284.94,1312.8,1299.89,1290.15,1365.01,1355.27,1361.72,1395.58,1350.17,1238.28,1225.25,1251.76,1209.74,1174.07,1174.63,1143.83,1102.72,1077.01,1106.91,1053.91,1053.91,1063.31,1097.74,1064.78,1017.55,998.19,1027.07,964.44,961.61,1015.18,968.52,1017.44,1032.05,1125.93,1063.08,1079.73,978.03,1004.87,995.7,985.96,1077.24,1067.27,1160.48,1090.37,1094.79,1058.89,1076.67,1032.39,1049.26,1118.35,1158.1,1158.1,1153.57,1146.32,1229.78,1203.85,1196.49,1192.3,1154.02,1118.91,1073.84,985.16,985.16,1011.33,929.22,923.78,923.78,948.92,948.47,933.52,986.18,975.76,914.84,883.24,866.02,834.31,834.31,851.64,853.34,898.07,898.64,871.46,864.78,877.92,890.15,918.57,922.2,972.59,1012.8,1031.6,997.73,991.39,965.46,1017.21,1038.17,1069.88,1096.04,1124.46,1110.87,1176.78,1158.66,1133.3,1081.99,1121.74,1111.21,1141.9,1143.94,1134.77,1112.91,1137.49,1086.64,1051.42,1047.45,1050.17,1100.57,1032.62,1002.15,984.6,961.16,932.39,908.72,908.72,891.51,901.59,937.49,967.72,958.55,872.37,877.12,868.18,866.48,869.42,852.21,843.49,787.09,769.65,750.85,760.7,774.18,726.39,717.55,748.7,768.97,769.42,768.4,661.83,654.7,652.66,655.15,667.5,633.52,656.4,655.95,648.13,654.25,666.14,664.78,696.15,676.44,663.65,702.26,680.18,675.65,663.99,680.75,704.3,714.38,723.1,678.6,775.42,819.59,832.73,864.89,823.33,836.92,833.18,820.61,852.21,865.23,865.23,850.96,828.88,831.14,879.16,877.46,849.15,833.75,795.81,794.34,798.07,776.78,800.34,811.44,780.63,753.45,740.77,731.48,736.69,766.48,723.22,730.69,730.69,716.53,708.61,734.09,733.52,733.52,725.03,732.28,705.89,724.35,761.49,770.67,782.11,801.81,804.08,804.08,810.76,798.75,766.82,793.54,866.7,845.98,848.36,851.19,853.91,820.5,851.08,958.55,1000.11,974.97,947.68,972.93,959.12,942.36,922.76,941.45,973.39,964.67,906.91,889.01,889.01,869.42,867.61,903.17,884.37,892.07,889.92,886.64,910.99,923.22,919.14,929.9,966.82,951.64,936.24,928.77,990.37,1015.63,1094,1108.04,1096.38,1086.41,1105.1,1135.67,1109.29,1094.11,1070.89,1088.22,1108.49,1109.97,1093.54,1085.73,1048.24,1047.23,1047.23,1081.31,1064.89,1045.64,1042.92,1039.07,1017.78,1016.76,1018.57,1020.5,1001.47,991.73,949.04,973.27,990.26,1012.12,1015.74,1018.23,924.35,980.86,1017.44,1076.33,1076.56,1098.75,1099.66,1078.82,1103.06,1149.26,1174.97,1222.31,1198.41,1223.1,1224.46,1226.16,1362.97,1438.62,1438.62,1418.69,1338.73,1353,1334.77,1335.56,1406.91,1334.43,1370.89,1414.72,1463.08,1410.31,1442.02,1407.02,1359.91,1359.91,1346.89,1269.65,1253.68,1245.87,1217.55,1250.17,1247.68,1259.8,1290.03,1311.66,1311.66,1290.49,1285.16,1281.65,1286.3,1260.7,1297.62,1312.8,1313.02,1339.98,1335.56,1318.57,1248.58,1256.51,1252.66,1279.73,1246.77,1258.21,1279.28,1295.58,1331.82,1238.39,1281.43,1311.66,1322.88,1282.33,1251.08,1248.36,1218.23,1268.18,1261.04,1213.93,1182.79,1194.22,1225.59,1196.6,1239.3,1152.89,1157.98,1162.06,1199.55,1207.13,1197.28,1239.52,1239.52,1254.59,1237.6,1207.13,1201.47,1192.75,1192.64,1219.82,1207.59,1149.38,1159.34,1150.74,1136.35,1088.45,1089.47,1102.83,1086.75,1110.65,1163.76,1164.44,1169.54,1133.41,1178.6,1165.46,1214.5,1211.44,1234.54,1226.61,1232.05,1190.15,1205.66,1190.71,1157.08,1159.68,1153,1132.62,1151.42,1087.88,1060.82,1092.07,1089.24,1115.52,1223.56,1221.18,1271.23,1265.57,1284.82,1286.41,1285.28,1343.04,1322.65,1357.64,1336.35,1357.08,1366.02,1376.33,1349.49,1387.43,1387.43,1385.16,1389.01,1381.77,1402.6,1372.14,1374.75,1342.81,1340.66,1322.99,1453.79,1460.02,1522.2,1558.44,1565.01,1562.85,1575.88,1573.05,1587.2,1534.2,1584.48,1580.97,1580.97,1624.12,1654.25,1684.71,1669.42,1569.42,1532.5,1540.32,1569.42,1655.49,1690.37,1682.22,1676.33,1659.8,1659.8,1797.74,1813.93,1842.24,1973.16,1904.64,1907.36,2019.14,2042.24,2007.36,2013.93,1948.58,1899.09,1930.69,2012,1973.16,1901.25,1935.9,1917.89,1953.34,1946.89,1942.7,2023.78,2001.81,1969.08,1969.08,1876.44,1860.59,2059.57,1999.09,1993.32,2015.86,1999.32,2180.41,2294.9,2325.71,2323.1,2385.39,2393.88,2348.7,2246.77,2296.26,2206,2118.46,2163.76,2159.12,2054.59,2035.45,2023.56,2034.54,2022.99,2014.38,2033.86,2044.05,2044.05,2076.33,2023.78,2047.23,1878.03,1930.01,1924.12,1934.09,1892.87,1930.92,1849.15,1815.63,1851.19,1744.28,1756.29,1660.7,1683.35,1724.46,1718.46,1741.34,1782.56,1814.27,1793.66,1633.86,1655.27,1705.55,1764.21,1748.92,1739.75,1725.82,1720.5,1705.1,1734.54,1808.27,1841.68,1862.63,1883.69,1864.78,1874.52,1816.87,1884.03,1884.03,1943.49,1870.22,1888.45,1890.15,1852.21,1811.89,1881.88,1888.79,1901.13,1815.86,1800.23,1814.72,1810.87,1807.81,1793.88,1751.19,1751.19,1832.16,1825.93,1814.84,1814.84,1784.14,1806,1837.03,1785.84,1860.82,1856.17,1856.17,1946.77,2023.67,2005.66,2083.35,2060.48,2056.74,2036.58,2010.76,1805.55,1764.1,1716.65,1765.23,1744.05,1637.94,1566.48,1585.39,1582.67,1567.84,1636.24,1501.02,1500.57,1526.84,1474.29,1457.19,1543.83,1520.61,1548.92,1598.3,1594,1668.86,1682.45,1758.55,1771.23,1787.2,1718.01,1755.15,1698.64,1704.42,1657.53,1647.68,1682.45,1682.45,1550.85,1595.36,1579.16,1521.52,1564.55,1617.67,1697.17,1707.47,1724.92,1722.31,1708.04,1679.39,1775.09,1766.14,1775.2,1792.98,1834.88,1896.83,1861.27,1858.21,1809.17,1809.51,1844.28,1935.45,1936.24,1956.96,1936.81,1859.34,1901.36,1871.69,1773.95,1768.18,1769.54,1766.36,1788.22,1745.07,1731.71,1737.71,1769.31,1811.1,1882.79,1682.9,1631.6,1606.57,1593.54,1604.3,1643.26,1696.72,1675.54,1668.74,1626.61,1577.58,1572.37,1527.75,1573.39,1578.6,1558.32,1557.08,1566.82,1598.3,1559.68,1542.92,1542.92,1553.57,1608.83,1607.93,1630.69,1600.91,1569.54,1482.11,1446.66,1473.95,1479.05,1437.26,1434.77,1415.86,1374.97,1346.32,1350.06,1411.1,1430.24,1430.24,1416.31,1417.78,1386.64,1367.95,1366.14,1419.82,1467.16,1442.02,1379.84,1379.84,1314.16,1328.65,1314.72,1358.55,1341.34,1375.54,1375.54,1384.82,1401.47,1393.43,1391.17,1302.49,1292.98,1328.99,1346.09,1313.14,1294.11,1353.34,1268.52,1247.57,1218.12,1251.19,1258.21,1265.23,1266.25,1280.86,1280.86,1294.22,1298.87,1292.98,1255.27,1224.35,1177.35,1186.18,1126.95,1130.92,1112.46,1141,1151.42,1119.48,1136.01,1094.34,1095.81,1141.45,1111.1,1143.49,1184.48,1172.25,1203.06,1213.36,1205.44,1289.35,1300.23,1247.9,1207.81,1168.97,1163.53,1163.99,1166.02,1062.29,971.23,947.23,885.73,1096.72,1004.53,1057.76,1070.22,1079.16,999.89,990.94,990.94,968.97,976.9,1023.67,1069.88,1094.56,1091.62,1087.88,1102.49,1094.56,1118.91,1139.18,1116.87,1136.58,1151.76,1164.67,1224.46,1273.61,1333.18,1302.26,1326.95,1299.43,1285.5,1269.08,1253.79,1249.26,1249.26,1297.4,1278.14,1280.07,1254.02,1298.19,1328.54,1342.92,1310.19,1315.86,1378.6,1395.7,1371.91,1342.02,1315.52,1431.37,1439.41,1435.9,1435.9,1452.32,1467.5,1567.72,1624.01,1627.18,1628.65,1607.02,1541.45,1568.74,1561.83,1561.83,1526.61,1560.82,1567.5,1632.62,1658.21,1656.17,1762.29,1812.91,1816.65,1777.92,1778.03,1752.21,1796.72,1836.01,1885.28,1966.7,2009.51,2032.96,1996.72,1944.51,2002.04,1974.07,1847.34,1952.43,1956.51,1951.08,1981.31,2088.56,2049.26,2010.31,1994.79,1886.18,1870.89,1854.02,1899.89,1850.06,1886.98,1892.75,1909.17,1841.79,1841.79,1838.28,1836.13,1832.28,1711.66,1714.72,1764.67,1806.79,1762.97,1795.81,1825.14,1817.21,1802.49,1788.45,1782.45,1809.63,1822.2,1821.97,1826.39,1805.89,1827.41,1832.28,1857.42,1922.2,1864.89,2307.02,2395.36,2667.72,2637.49,2433.75,2450.96,2469.88,2702.15,2656.4,2639.64,2724.35,2695.7,2607.36,2661.27,2864.33,2940.77,2921.97,2993.54,2886.07,2900.57,2940.54,2831.82,2902.94,2691.96,2644.85,2763.08,2689.92,2931.94,2808.15,2795.13,2723.9,2608.04,2531.71,2333.18,2307.81,2435.45,2334.43,2426.27,2426.27,2463.53,2488.79,2437.6,2464.33,2445.98,2468.52,2504.08,2509.85,2507.59,2507.7,2387.09,2350.85,2368.86,2243.6,2277.01,2417.1,2434.31,2433.75,2435.33,2435.33,2434.77,2441.79,2438.73,2425.37,2530.8,2503.74,2427.52,2378.48,2318.01,2300.91,2352.1,2502.49,2532.28,2581.2,2625.48,2625.48,2626.5,2828.99,2873.5,2940.88,2846.09,2854.25,2862.29,2855.95,2680.97,2789.01,2741.9,2267.16,2180.07,2360.59,2446.21,2418.69,2418.8,2332.28,2347.9,2347.9,2299.89,2266.36,2303.17,2266.7,2226.5,2421.74,2388,2306.68,2267.38,2249.38,2162.51,2288.45,2258.78,2179.28,2295.36,2301.59,2319.71,2239.41,2190.15,2226.27,2223.22,2258.89,2324.69,2280.07,2295.36,2325.82,2494.56,2307.7,2287.54,2220.16,2303.85,2380.63,2463.19,2463.19,2493.54,2508.83,2625.37,2679.95,2775.08,2795.36,2888.68,2923.22,3151.3,3152.77,3113.82,3221.86,3436.69,3457.87,3938.96,3789.69,3660.36,3817.78,4014.61,4083.13,3867.95,4023.33,4772.25,4625.82,5155.04,5195.81,5076.9,5045.3,5092.87,4802.94,4767.72,4689.13,5068.86,5091.62,5294.56,5294.56,5706.57,5612,5867.38,5844.85,5777.24,5906.46,6144.05,5925.26,5281.77,5553,5385.16,5123.44,5531.71,5793.54,6197.74,5745.07,5803.85,6085.73,6085.73,6247.23,5887.32,5886.07,6031.37,5906.91,6109.74,6578.82,6125.48,5864.33,5864.33,6251.98,5844.96,5859.68,6191.62,6318.12,6051.98,6207.59,5992.53,5673.16,5614.5,5702.94,6165.69,6255.15,6112,5911.1,5605.32,5148.58,4864.78,5497.06,5392.41,5488.56,5872.93,5459.23,5541.11,5474.07,5317.78,5371.69,5469.2,5470.1,5825.48,5730.46,5485.73,5282.22,5316.65,5359.57,5172.71,5426.73,5446.55,5398.3,5272.71,5330.92,5205.1,5176.22,5166.03,5408.49,5408.49,5727.52,5901.47,5703.28,5845.19,5587.88,5710.08,5804.08,6173.16,6339.98,6970.78,7064.21,6960.48,7126.39,7141.9,6884.14,6880.75,6928.2,6973.16,7179.05,7154.59,7354.7,7314.38,7029.22,6886.75,6729.78,6857.64,6464.55,6367.27,5988.11,6093.43,6055.95,6259.57,5752.32,5852.66,6016.76,6344.96,6550.85,6414.72,5716.87,5286.98,5480.18,5535.45,4579.84,5085.39,5759.68,5834.77,6261.61,6628.54,6048.24,5710.99,5701.13,6003.85,5540.09,4806.23,5135.45,4680.29,4598.3,4598.3,4807.93,4807.93],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.32,98.8,100.04,101.61,102.97,104.4,104.78,104.83,106.07,105.25,106.49,106.8,106.76,107.46,107.18,107.14,107.29,107.29,107.44,107.44,107.21,107.83,107.83,108.63,108.71,108.68,108.83,108.43,108.34,108.4,107.7,108.94,107.96,107.65,107.94,107.82,108.12,107.26,107.53,109,108.77,108.25,106.92,105.87,106.79,106.62,107.26,106.12,106.03,106.11,107.41,107.18,108.31,108.43,108.92,108.5,108.43,108.55,109.43,109.43,109.25,108.27,108.44,108.78,111.1,110.92,111.53,111.01,110.93,111.08,111.74,111.95,111.92,111.4,111.72,112.73,113,112.64,112.39,112.09,113.13,112.86,112.63,113.55,113.88,114.09,114.72,113.81,114.09,113.8,114.35,114.56,114.05,113.71,113.66,113,113,113,111.74,112.1,112.73,112.74,117.23,117.42,117.27,116.77,116.65,116.65,117.26,117.52,118.88,119.9,119.35,119.58,119.47,118.74,119.2,119.34,119.34,117.47,116.73,117.54,117.2,117.81,117.53,117.53,117.28,117.28,116.7,116.48,116.89,117.7,117.7,116.47,116.29,116.79,117.51,116.13,116.59,116.24,115.53,116.13,117.3,116.68,116.47,116.52,116.12,116.72,115.95,115.86,113.75,112.79,114.43,114.02,113.99,113.45,113.51,113.97,113.53,115.19,115.61,115.54,115.23,113.99,114.7,114.68,113.11,113.16,113.83,114.4,114.47,113.64,113.03,113.03,113.36,113.59,114.94,114.88,115.21,113.66,112.52,111.62,113.08,113.45,114.19,113.45,112.92,112.19,113.24,112.68,112.88,112.68,112.11,111.03,111.54,112.12,112.85,112.41,112.1,112.52,112.98,112.98,114.54,115.11,115.45,115.56,115.2,115.57,115.72,115.53,115.99,116.05,115.93,115.89,116.5,116.78,117.8,118.06,118.16,117.8,118.41,118.08,118.31,117.93,118.21,118.15,118.12,118.18,118.23,118.61,118.04,118.14,118.26,118.32,117.69,119.19,119.68,120.01,120.39,121.16,120.88,120.92,120.67,119.9,119.77,118.38,117.77,117.14,116.54,116.19,116.82,116.25,116.71,117.29,116.75,117.06,117.36,116.79,117.43,117.64,116.99,115.6,117.19,117.01,116.71,117.09,117.69,117.39,117.98,117.37,116.54,116.68,118.28,117.39,116.42,117.01,116.44,116.44,116.44,116.34,115.49,114.82,114.82,115.02,116.95,118.22,118.51,118.72,118.29,117.81,118.38,118.36,118.69,118.39,118.66,119.58,120.11,120.34,119.39,118.96,119.52,119.38,118.19,118.27,117.23,115.46,114,111.25,113.2,110.67,108.99,110.38,109.48,110.43,111.08,112.29,111.67,112.57,112.4,112.46,112.78,113.49,113.32,112.69,111.39,108.95,109.95,110.04,110.67,111.85,112.09,112.38,111.33,111.12,111.88,112.64,111.25,111.81,111.45,109.72,108.08,107.44,108.7,109.16,110.15,110.15,110.15,109.68,109.46,112.4,111.68,111.9,112.69,112.06,112.86,112.99,112.76,113.97,114.4,114.25,114.5,115.12,115.05,114.23,114.89,115.31,115.89,115.89,116.46,115.65,116.35,116.8,116.59,116.98,116.98,116.84,116.85,116.8,116.75,117.71,117.11,117.11,117.55,116.06,115.41,115.2,114.12,112.34,112.77,111.63,113.17,113.7,113.28,113.41,113.38,112.97,114.05,113.89,114.02,115.58,114.86,113.6,112.57,112.71,111.53,112.78,110.41,110.39,111.32,110.29,111.27,110.51,111.62,111.81,112.76,113.01,113.4,113.82,112.15,112.91,113.2,113.02,113.3,114.2,113.76,113.38,113.19,114.15,113.66,115,115.58,115.1,115.53,115.53,113.68,114.12,114.15,114.84,114.48,114.5,112.28,111.73,111.73,110.08,110.68,110.53,111.21,111.8,112.08,112.05,112.32,113.25,112.98,113.26,112.43,111.18,111.25,110.08,108.65,108.01,107.92,108.44,108.52,109.01,109.24,109.6,109.65,110.06,110.39,111.52,112.43,111.76,112.06,112.5,113.05,111.39,111.88,111.06,111.6,110.6,109.63,108.46,108.85,107.05,105.16,104.68,105.2,106.74,106.27,105.24,105.22,104.54,102.93,102.58,103.7,102.73,103.39,103.13,104.78,105,105.33,105.43,105.11,106.38,106.09,105.83,104.67,105.68,105.04,104.55,104.23,103.56,102.11,103.35,102.46,102.81,103.97,103.76,103.82,104.02,103.98,105.35,104.51,103.23,99.81,100.23,98.87,100.12,101.85,101.98,101.34,100.39,99.62,99.99,98.31,98.33,98.33,98.33,98.33,96.26,97.87,97.87,97.87,96.82,99.68,99.41,100.11,100.61,100.79,100.6,100.12,100.54,100.84,100.58,102.73,102.41,102.01,101.98,102.45,103.66,102.81,103.34,103.61,103.53,103.92,103.72,105.36,105.28,103.25,102.75,103.74,104.56,104.94,104.29,106.21,106.33,106.15,106.81,106.95,107.17,107.48,107.79,107.58,108.08,108.54,108.7,109.03,108.95,108.43,107.6,108.29,108.27,108.91,109.52,110.96,111.02,111.71,110.51,110.35,108.33,108.16,108.78,108.86,108.8,109.83,110.94,111.28,112.58,112.79,112.97,112.66,111.98,112.22,112.57,112.98,113.07,113.49,113.96,114.67,114.67,114.67,114.82,114.78,114.43,114.71,114.76,115.17,115.17,114.33,114.77,113.48,111.45,111.98,109.8,110.14,108.82,110.25,110.95,112.68,112.26,110.43,110.97,110.98,109.03,109.8,110.24,109.74,108.07,108.07,107.5,108.15,109.24,109.45,109.4,110.71,110.71,111.45,110.98,111.11,110.73,110.87,113.15,113.21,113.65,113.61,113.24,112.87,112.82,112.81,113.83,114.61,114.96,116.02,116.14,115.61,115.47,115.01,114.74,114.59,114.62,114.77,115.39,114.75,114.13,114.04,114.36,115.77,115.77,115.03,115.5,115.47,113.48,113.61,113.61,110.63,108.5,107.87,108.47,110.61,109.25,109.01,110.01,107.77,107.58,109.09,110.41,109.79,111.25,110.55,109.26,109.74,110.45,110.28,111.79,112.29,112.48,112.1,113.08,114.19,114.54,114.53,114.66,115.24,115.97,116.34,115.3,115.39,115.61,116.42,117.03,115.91,115.74,115.12,115.75,116.2,116.97,115.29,111.85,111.99,112.95,113.75,112.49,113.45,114.5,116.98,116.54,117.93,117.95,117.6,117.3,117.97,118.13,118.2,118.67,118.78,118.81,118.69,118.64,118.12,118.75,120.11,120.48,120.88,121.47,121.24,121.14,121.65,121.23,120.88,121.63,121.41,121.13,120.72,120.58,120.83,121.5,121.43,121.67,121.39,121.36,118.84,118.33,119.94,119.55,121,120.34,120.32,120.84,121.46,122.27,123.63,122.73,122.53,122.53,123.76,123.76,123.76,123.76,123.76,123.94,122.84,122.84,122.84,123.65,122.97,123.19,123.63,124.39,124.18,123.86,123.7,123.51,123.68,124.8,124.49,124.17,123.53,122.46,123.84,120.52,121.88,122.44,120.95,119.31,119.98,122.31,123.8,124.71,124.47,124.3,125.37,126.31,126.06,125.87,126.27,125.72,126.66,125.28,124.54,119.54,117.07,117.24,113.25,109.11,109.41,110.5,112.09,110.22,105.91,96.97,95.36,95.21,83.41,84.74,80.3,82.92,78.18,80.42,83.51,81.45,88.97,91.76,93.32,89.42,90.63,91.33,87.83,88.1,87.27,91.62,93.64,93.43,94.8,94.8,94.8,95.61,92.02,92.16,94.65,95.34,91.47,92.9,93.47,92.05,94.44,96.08,98.18,95.95,95.95,92.29,94.24,93.19,94.4,95.3,94.5,94.51,92.1,90.45,90.79,95.42,95.12,96.42,96.42,95.21,97.37,98.28,99.98,101.4,99.95,99.95,103.52,107.14,106.88,110.9,110.31,108.82,107.93,103.05,103.35,102.78,106.26,107.07,106.5,107.13,106.23,108.1,104.74,105.48,105,105.91,105.98,105.79,108.8,107.96,109.78,108.85,107.68,106.87,108.02,109.78,108.84,110.7,110.28,110.29,111.03,111.59,110.46,110.49,108.5,108.23,108.26,108.14,105.13,104.02,106.44,106.64,107.1,106.19,106.59,106.82,109.19,110.21,109.54,108.31,108.33,107.8,108.72,107.29,106.82,109.18,109.11,110,109.16,108.65,107.24,107.4,109.38,108.28,106.85,108.6,107.07,108.95,108.56,108.66,108.69,109.2,109.41,108.68,107.61,103.58,103.69,104.21,103.54,102.8,105.62,105.33,104.65,104.67,104.57,105.53,105.95,105.96,106.69,107.26,108.08,107.46,107.26,104.62,106.35,106.26,105.78,104.23,103.93,104.83,101.76,100.62,97.11,97,96.94,98.95,101.54,103.59,105.37,105,111.68,112.81,113.62,112.34,112.47,113.59,113.66,114.11,113.12,113.63,113.48,114.96,115.08,115.05,115.6,114.45,115.52,115.39,115.25,115.98,115.68,115.54,115.64,115.42,114.23,114.82,115.4,116.1,116.69,116.19,113.01,114.61,115.98,115.98,115.98,117.16,117.36,117.04,117.04,116.8,116.26,118.33,118.71,119.45,118.65,118.37,118.51,119.33,117.96,118.06,117.82,118.76,118.57,118.05,116.43,117.74,115.89,116.56,114.09,115.7,117.66,118.29,119.35,119.8,120.12,119.97,119.56,120.32,121.1,122.37,122.11,121.24,120.63,121.69,121.24,120.89,121.44,120.77,119.16,121.46,121.5,121.67,121.41,120.25,123.32,124.07,125.18,126.02,125.62,125.5,126.19,126.15,126.74,125.74,125.63,125.41,125.59,125.59,126.71,127.24,128.66,128.43,129.31,129.31,129.31,130.11,129.66,130.35,130.38,129.83,130,130.3,130.86,132.16,131.73,129.13,130.31,131.56,131.52,131.76,131.47,131.57,130.98,130.25,131.09,128.61,131.17,131.06,132.2,131.84,129.31,129.36,129.36,131.65,131.3,131.25,129.01,131.08,131.92,131.92,132.26,132.12,132.36,133.39,132.37,133.43,133.98,133.68,134.01,134.28,134.22,134.25,134.23,135.23,135.43,135.78,136.05,136.26,133.81,134.76,135.11,133.57,135.09,135.03,134.02,134.6,133.19,133.66,133.84,133.94,132.8,133.65,130.81,133.31,134.14,134.18,134.34,132.93,132.25,128.74,129.65,131.95,133.01,134.65,134.44,133.2,134.45,134.9,134,134.9,134.94,135.83,136.36,136.8,136.88,137.23,137.84,138.5,138.61,137.71,137.51,137.29,135.17,135.91,136.86,136.91,137.01,136.64,137.34,137.59,137.51,138.53,138.68,137.7,139.14,138.45,136.88,136.88,136.66,137.29,137.36,135.86,136.64,135.37,132.51,134.27,136,137.47,136.27,136.5,133.01,133.71,132.65,132.24,130.96,133.22,131.49,134.3,133.48,133.45,132.88,133.81,135.96,137.07,136.04,136.55,136.72,136.18,137.27,137.25,138.42,138.32,138.74,139.29,140.27,140.79,141.22,142,142.98,142.63,142.37,142.51,142.81,143.21,143.73,144.24,144.21,143.65,142.76,142.18,140.38,140.13,140.69,134.01,134.67,133.14,136.95,134.62,133.7,135.57,140.13,138.72,137.9,137.6,137.08,135.81,136.31,137.69,136.37,134.59,136.81,138.19,139.79,139.79,140.52,141.3,140.41,141.11,141.11,141.95,143.13,143.93,141.72,141.1,138.93,140.3,141.45,141.43,140,140.98,139.53,139.87,140.9,138.6,132.86,133.64,136.47,137.14,135.56,136.8,138.43,138.35,135.7,133.92,135.03,135.31,137.77,137.54,136.17,133.19,135.79,135.57,134.79,133.51,130.61,130.6,130.21,125.48,130.12,128.6,123.41,125.2,122.62,116.53,115.09,114.87,123.41,119.65,120.81,122.59,122.5,127.46,127.32,127.88,127.2,128.66,126.79,126.6,126.74,127.38,131.15,129.74,127.88,128.41,129.48,128.39,125.33,124.59,126.44,125.82,125.56,125.44,126.12,126.12,126.12,125.53,127.7,128.72,125.84,123.13,121.95,122.38,123.77,124.62,122.31,123.25,122.07,121.14,118.93,115.57,116.49,119.54,118.41,121.36,120.77,122.61,120.94,119.06,119.84,121.52,119.53,120.5,120.5,124.81,125.89,124.17,123.2,124.36,123.99,123.99,124.75,124.16,122.05,117.94,114.78,113.88,115.75,112.33,112.68,113.7,114.5,113.53,112.61,115.78,115.97,116.31,115.16,113.21,113,113.13,110.1,112.13,114.32,114.91,113.77,114.27,113.19,111.31,113.95,115.08,117.56,117.49,117.86,117.86,118.11,117.16,118.23,119.68,121.51,121.51,120.74,122.31,123.04,122.08,123.12,121.75,122.86,123.12,123.76,124.18,124.7,123.08,123.78,122.24,119.88,119.69,120.18,120.41,118.09,117,116.72,115.26,113.27,116.15,114.37,114.7,114.76,115.1,116.99,119.49,117.52,116.91,116.06,114.71,114.68,113.62,114.43,112.31,109.73,109.53,109.08,109.3,107.45,108.74,109.52,114.18,112.98,112.51,110.61,110,109.46,109.17,110.18,110.82,112.78,113.51,113.75,114.46,113.93,115.6,117.5,118.14,118.12,118.4,118.55,119.64,118.69,117.75,120.87,121.54,122.53,122.17,126.05,126.77,127.39,128.3,127.24,127.09,128.62,128.11,128.78,129.32,129.83,129.85,128.97,128.93,129.92,130.57,130.35,129.65,129.09,128.49,128.5,129.2,128.52,130.65,130.27,125.69,124.66,124.89,124.61,126.89,125.29,125.08,125.08,125.6,124.81,126.17,124.32,124.32,127.22,130.23,129.75,131.66,133.33,132.96,134.35,135.23,136.02,136.22,136.79,136.79,134.17,135.01,136.02,136.09,135.93,136.78,136.91,136.28,136.43,136.7,138.98,139.53,137.81,137.94,137.93,139.28,137.56,138.99,138.9,140.26,140.82,140.09,139.96,139.28,139.04,139.54,136.94,139.21,138.89,138.15,138.96,140.74,141.36,140.22,140.53,140.45,138.6,134.24,136.96,132.22,134.91,133.21,134.99,137.03,137.49,137.87,135.36,136.47,136.59,138.66,140.43,141.4,141.27,141.41,140.86,141.22,141.22,141.22,142,142.02,142.98,143.88,143.12,143.99,143.98,143.69,144.47,144.25,143.46,142.47,142.81,142.85,142.85,140.74,141.24,140.48,142.23,142.5,141.67,141.13,141.23,141.5,141.45,141.42,141.67,141.67,144.03,143.72,142.3,139.72,139.91,142.14,142.14,140.63,138.22,139.52,141.68,140.69,140.75,140.64,140.83,140.57,141.45,142.47,143.4,143.04,144.02,142.95,142.32,141.65,141.06,139.98,140.27,141.08,142.38,142.7,144.16,144.13,143.89,142.57,138.39,138.83,139.48,140.47,142.89,143.92,144.19,142.77,143.19,142.95,143.33,143.9,143.63,143.9,142.42,145.74,146.37,146.52,146.52,142.11,141.06,141.99,142.14,140.54,141.48,143.66,141.61,141.9,140.53,140.39,138.54,138.06,138.45,139.61,139.82,138.69,138.82,140.7,141.78,141.41,140.81,140.34,140.25,139.9,138.89,138.32,138.85,139.41,139.02,138.4,140.25,140.75,139.14,139.03,140.12,138.04,137.87,136.56,135.31,135.39,136.37,136.8,135.59,134.21,134.35,134.35,135.81,134.77,137.8,137.66,137.57,135.54,135.99,136.07,134.55,134.04,131.89,132.45,133.22,133.48,132.7,131.55,132.01,133.08,134.08,136.64,136.8,136.28,136.1,136.93,138.59,137.55,138.69,140.64,141.42,140.99,142.25,142.3,141.95,142.61,142.92,143.27,142.69,142.48,143.22,143.61,144.79,144.68,145.92,146.91,146.6,148.23,148.78,148.66,148.45,148.75,149.08,148.16,148.62,148.57,148.28,148.17,148.17,148.17,148.39,147.93,148.17,148.17,145.76,146.61,146.27,146.99,146.39,146.45,145.57,146.81,145.98,145.71,144.29,145.92,145.79,146.82,146.35,149.56,150.16,151.9,152.03,152.79,152.33,152.01,152.53,152.55,153.72,153.32,154.37,154.54,155.54,153.67,154.32,155.43,156.17,156.08,155.99,156.48,159.11,159.67,159.4,160.1,160.04,159.84,160.4,160.99,160.34,161.08,163,162.57,161.57,163.3,163.87,163.62,163.39,163.28,164.11,163.86,165.56,164.87,165.3,165.95,166.53,166.58,166.58,166.58,165.22,166.12,166.17,164.33,165.36,163.55,163.88,162.76,162.37,163.34,161.13,161.03,161.77,161.16,161.78,164.12,163.52,161.85,164.07,163.23,161.27,161.27,160.26,161.27,162.44,164.38,165.1,165.1,166.64,166.44,166.48,167.15,166.22,165.95,165.95,165.39,164.67,165.08,165.01,165.79,164.84,162.64,163.26,163.31,163.96,162.32,165.02,166.11,165.53,164.39,162.7,164.98,161.73,158.58,159.93,161.08,160.09,162.14,160.81,162.24,161.75,161.09,160.66,160.38,161.55,160.78,162.73,163.44,163.17,162.86,160.69,162.5,163.07,165.26,163.29,162.14,160.29,159.59,158.19,160.49,161.12,159.32,157.66,159.34,157.8,158.64,159.68,159.68,152.01,149.81,149.93,152.97,152.99,153.21,153.1,153.85,154.92,157.55,158.62,159.63,159.18,160.09,160.08,160.87,160.46,160.53,161,162.74,162.47,162.97,160.98,158.87,157.79,155.26,156.59,155.56,156.1,157.76,158.74,158.2,159.29,158.45,161.99,159.64,160.1,161.91,161.12,164.92,166.06,163.86,162.35,162.64,161.27,162.37,162.86,162.18,163.28,162.88,163.98,165.19,162.1,160.86,162.12,163.4,161.92,161.86,161.31,161.73,161.98,162.86,162.21,160.1,158.2,159.84,159,159.6,157.31,159,157.38,159.06,155.48,155.34,158.39,157.13,156.98,155.7,154.99,155.85,156.94,157.29,156.05,155.1,155.94,157.44,158.83,159.87,161.19,162.26,163.12,163.37,162.27,162.52,162.72,162.8,162.11,161.97,162.45,159.88,159.33,159.03,159.03,159.03,159.03,160.53,159.56,159.56,159.56,159.64,163.41,164.24,163.73,164.43,163.1,162.35,163.21,164.91,167.35,168.71,169.24,169.29,170.59,170.98,171.04,170.02,170.26,171.41,173.1,173.25,170.99,172.52,172.73,175.53,174.51,175.59,176.66,177.14,180.25,180.02,180.88,181.34,178.96,178.96,179.41,178.72,178.53,181.15,179.33,179.04,181.57,176.54,179.88,180.9,179.2,176.53,174,175.63,174.61,177.09,178.45,179.74,180.47,178.62,177.74,177.47,179.42,177.34,176.34,174.71,171.99,174.34,173.81,167.56,159.86,152.59,156.43,151.47,157.91,156.88,160.94,162.88,162.75,161.73,161.73,161.73,162.58,167.08,167.62,168.9,169.43,169.15,169.1,169.1,173.19,173.12,172.48,171.39,173.32,174,176.71,177.49,177.07,177.35,177.86,177.85,178.75,178.74,177.76,174.54,176.8,177.46,176.25,176.25,175.86,175.5,176.16,177.12,177.3,177.94,177.94,177.46,176.73,175.67,173.37,174.98,173.31,172.59,170.3,171.5,171.12,173.58,172.11,171.84,174.52,173.78,173.1,174.29,175.09,173.31,175.04,176.04,178.45,178.21,176.41,176,175.45,173.62,176.21,175.62,175.09,173.37,175.13,175.49,175.39,174.91,176.27,176.73,174.33,174.33,171.79,172.03,172.48,174.73,175.24,174.72,174.86,176.57,178.09,178.55,178.09,179.68,179.33,178.99,179.85,178.4,176.42,176.73,176.85,175.37,175.88,173.39,174.5,175.21,174.27,175.74,175.93,175.69,176.52,176.65,178.28,176.05,175.96,178.81,178.87,178.33,179.33,179.07,178.43,180.22,180.46,181.21,182.89,185.01,185.2,184.45,183.96,185.14,184.35,181.26,182.47,181.94,183.67,185.21,183.75,186.16,186.36,184.79,185.75,185.95,187.15,186.93,186.98,186.76,185.54,186.11,185.48,185.78,183.88,182.41,185.62,187.63,189.65,188.19,186.58,184.85,181.37,181.61,182.52,180.73,181.17,182.65,185.33,185.25,185.74,185.72,186.33,186.61,187.38,187.57,187.63,187.39,187.05,188.55,187.47,188.51,187.37,186.19,188.15,188.76,188.22,188.4,188.4,188.4,188.4,188.48,189.94,189.94,189.94,194.12,194.38,194.11,193.48,196.53,197.15,197.6,196.78,197.97,197.58,194.19,193.08,192.78,195.18,194.92,195.23,196.44,194.43,193.08,194.91,196.86,196.47,195.65,194.18,196.57,198.55,198.16,197.79,196.99,196.13,195.93,197.33,200,198.57,200.92,200.35,200.44,202.3,201.91,201.15,196.19,189.14,192.39,189.5,187.44,186.3,191.28,189.89,188.39,187.33,188.06,189.06,187.99,183.96,180.27,182.67,182.9,185.13,182.39,180.42,181.6,182.52,187.86,186.55,186.55,186.55,184.6,193.78,193.22,194.2,193.51,196.11,194.66,194.43,198.51,196.05,194.33,193.54,193.17,192.8,192.04,191.25,190.6,192.73,192.73,188.87,192.35,197.51,195.72,193.72,193.19,190.34,192.06,192.06,190.97,191.67,191.74,195.83,195.32,197.25,197.25,198.72,198.93,198.42,198.27,197.76,200.15,198.37,200,198.65,198.66,198.25,196.94,198.48,202.77,204.14,205.05,206.45,207.21,206.22,206.82,204.17,203.65,205.38,203.88,204.21,207.37,205.87,208.43,210.14,209.66,207.1,203.33,205.93,205.46,205.5,205.8,205.32,205.91,204.18,204.07,205.98,207.01,203.5,205.82,205.87,206.1,204.77,207.9,208.35,210.59,212.57,212.25,213.09,213.78,214.17,214.68,214.12,214.49,214.3,214,211.96,211.18,210.45,211.76,211.3,211.55,212.04,210.54,212.53,210.39,208.71,208.49,209.15,209.49,209.86,210.16,206.83,205.43,207.27,205.15,204.37,205.35,207.2,204.36,207.04,207.26,206.44,205.55,206.54,206.49,207.11,205.43,202.37,204.43,204.55,205.54,202.53,200.77,202.3,203.21,202.09,202.86,202.13,203.31,201.36,200.6,203.42,199.47,198.85,200.43,202.01,202.12,203.4,200.92,202.39,201.35,205.32,204.2,202.2,206.14,207.36,209.51,209.69,209.29,208.03,203.57,201.68,200.35,194.72,199.06,196.74,193.16,197.1,199.54,200.96],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.55,99.42,98.72,99.3,99.91,100.6,100.3,98.59,98.8,98.66,96.35,96.26,95.32,94.36,94.85,93.52,93.33,93.33,93.33,94.54,94.66,95.5,95.5,96.15,95.96,97.57,97.69,97.6,98.23,98.94,98.83,99.48,98.25,98.62,99.64,99.54,98.76,98.87,99.2,99.03,100.17,99.65,99.65,99.65,99.17,98.56,98.43,100.02,100.08,101.19,102.41,102.92,104.27,104.23,106.08,106.27,105.31,106.17,105.8,107.11,106.95,105.9,105.01,104.67,104.57,104.16,103.11,103.39,103.98,104.5,102.62,102.35,104.28,104.85,104.42,107,106.87,107.58,108.19,106.29,106.6,106.5,105.33,105.98,106.09,105.26,104.43,104.84,104.84,105.36,104.46,104.43,104.23,103.33,103.76,103.72,103.72,103.72,102.09,101.48,102.22,102.15,102.74,104.41,104.87,104.3,103.88,103.88,103.41,103.41,102.54,100.9,101.47,102.96,103.96,104.26,104.52,106.22,106.05,105.54,104.4,104.36,105.45,105.66,105.62,107.46,107.54,107.94,107.94,107.78,107.95,108.42,107.71,107.81,107.86,108.25,107.67,106.58,106.99,106.88,105.16,105.56,106.94,106.41,105.65,105.74,106.02,107.04,106.71,105.8,106.04,105.36,105.84,104.76,105.52,105.17,104.21,103.83,105.88,106.9,108.53,109.05,109.61,109.32,110.39,110.25,109.65,109.99,109.6,110.1,110.37,109.33,110.06,112.06,112.37,111.83,111.84,112.36,112.62,111.43,109.6,107.47,108.83,109.15,109.96,109.79,108.7,109.29,111.35,111.35,112.33,114.74,115.29,114.82,115.62,114.81,114.71,113.67,113.76,113.12,112.81,113.33,114.06,114.27,113.71,112.84,112.5,113.8,113.09,113.57,113.83,112.92,110.92,111.49,112.17,110.54,110.9,110.9,114.91,115.85,115.85,116.48,115.73,116.07,115.99,116.9,117.09,117.94,117.59,118.13,115.44,117.49,116.8,115.93,116.82,116.35,118.35,117.54,116.97,118.28,117.89,117.93,117.14,118.37,117.67,119.38,119.39,118.77,117.93,116.01,117.24,118,117.28,120.7,121.55,119.3,121.04,119.66,118.98,118.4,116.65,116.38,117.08,116.74,113.46,113.34,114.75,116.2,114.99,117.09,117.22,115.53,116.03,117.32,116.95,117.88,118.45,118.45,118.45,118.09,118.76,119.02,122.68,122.88,124.04,124.13,124.37,124.57,124.91,124.98,126.74,126.76,129.98,130.81,133.1,133.96,134.22,137.13,138.45,136.09,139.5,138.84,136.1,137.85,136.55,137.62,137.02,128.95,126.38,125.84,120.98,120.96,122.02,124.63,127.42,127.42,127.42,126.01,128.96,127.35,129.45,130.45,128.55,125.86,126.33,124.05,121.89,125.14,123.81,125.38,126.36,129.06,129.57,128.93,129.29,128.82,128.69,128.05,127.28,126.32,123.28,123.98,125.04,121.99,121.96,121.96,121.96,123.36,120.53,120.53,121.65,122.72,125.27,125.28,124.91,124.63,122.06,120.96,121.83,124.41,122.53,121.98,124.46,122.93,121.46,122.65,125.34,125.34,123.94,122.17,120.86,121.63,123.45,123.86,124.35,125.49,127.51,126.46,126.45,124.81,125.59,125.53,125.53,122.9,123.53,122.46,123.15,121.56,119.63,121.75,122.18,124.51,124.61,124.86,126.12,123.66,123.72,124.07,122.34,121.47,120.66,120.66,116.82,116.95,115.52,115.27,113.93,113.02,110.58,110.47,112.55,112.55,110.51,108.89,107.83,107.97,109.46,110.03,108.34,109.3,109.23,108.8,107.66,107.53,106.96,108.58,109.08,111.55,112.56,112.03,112.29,112.28,112.06,111.54,109.1,108.7,108.78,110.45,110.81,112.01,111.23,109.44,109.21,107.09,106.52,106.87,108.07,109.14,110.29,109.93,109.57,112.31,112.8,112.65,111.48,110.55,109.92,110.7,108.21,107.53,107.33,106.05,105.03,104.07,106.76,107.49,106.34,107.31,109.19,109.7,112.09,110.06,110.06,111.66,111.19,111.99,111.99,109.32,109.64,107.21,107.04,105.64,105.92,106.15,102.59,104.69,103.11,103.66,103.66,103.04,103.9,106.63,104.03,103.95,103.44,102.24,101.77,101.64,103.06,104.49,108.64,107.18,108.08,108.17,108.8,106.03,106.12,106.51,105.76,107.29,107.58,108.07,106.38,106.59,106.18,105.6,106.95,106.88,108.1,107.59,107.97,110.61,110.87,109.34,106.53,105.4,104.42,104.14,105.89,107.31,105.3,105.22,103.99,103.63,102.57,102.67,102.29,102.29,102.29,101.56,101.57,102.91,99.96,99.97,101.95,102.9,103.01,105.29,105.66,106.27,104.62,106.75,107.29,106.85,108.12,108.89,107.88,108.06,108.67,110.53,110.62,110.46,110.77,112.17,112.46,112.18,112.18,112.18,112.18,111.37,111.98,112.26,113.83,113.54,111.17,113.33,113,114.14,114.92,116.15,118.22,117.34,116.46,115.55,116.96,117.66,117.73,117.83,116.49,113.4,114.63,116.55,115.94,116.36,116.98,118.67,118.79,118.16,117.34,117.07,114.17,114.17,114.91,114.81,115.67,117.48,117.37,118.98,118.85,118.85,119.88,120.09,119.58,118.09,118.52,118.23,120.16,120.44,119.62,119.62,119.62,119.24,118.56,116.91,117,118.3,117.32,117.32,117.47,117.66,114.19,114.46,112.8,110.24,111.11,111.11,109.41,109.82,109.9,108.65,108.08,108.1,107.79,105.72,106.17,105.74,105.88,105.61,106.22,105.58,106.02,105.11,105.15,105.04,105.04,107,107.95,106.68,106.45,105.91,106,106.81,109.42,111.02,111.01,111.33,109.19,109.43,110.77,110.61,110.61,111.62,111.02,110.93,110.74,109.02,108.26,108.78,109.62,109.66,110.17,110.44,110.26,109.62,110.89,109.48,109.88,110.38,111.1,110.32,109.58,109.96,108.51,107.96,105.19,102.48,101.77,101.58,102.07,101.58,101.63,100.09,100.29,100.66,101.28,102.76,103,103.45,102.9,103.63,101.78,101.61,101.45,101.57,102.49,102.7,102.01,104.58,105.55,106.02,105.89,105.75,107.39,107.67,108.64,108.03,106.75,106.51,105.56,105.46,104.57,104.4,103.36,103.8,103.16,103.69,103.69,103.51,103.89,103.14,103.14,103.69,103.37,103.87,106.25,106.81,106.73,107.06,107.62,107.14,107.17,107,106.24,107.06,106.39,107.44,107.21,106.52,107.07,107.97,109.91,110.57,110.4,111.16,110.61,107.88,108.67,106.92,105.99,105.96,107.3,108.73,107.94,106.22,106.79,108.04,107.92,107.95,107.36,104.71,105.35,105.26,104.23,104.92,105.78,105.79,105.66,106.75,107.89,110.17,109.56,111.45,112.06,111.67,112.12,112.35,112.18,112.18,112.18,113.79,114.1,113.52,115.07,114.39,113.49,113.83,112.62,114.67,114.53,115.84,115.42,114.81,115.15,116.08,115.18,111.51,113.59,111.32,111.57,111.57,111.57,107.94,104.95,104.09,104.37,106.07,106.67,109.42,108.81,108.3,109.86,110.64,110.14,110.42,111.38,109.83,110.88,110.94,109.68,107.42,107.54,106.74,107.67,104.72,106.58,106.58,106.95,109.05,106.29,101.49,103.21,102.36,98.86,98.09,93.79,93.68,89.45,87.01,92.69,88.96,93.36,96.86,96.03,96.61,95.57,97.53,95.6,96.83,96.47,98.11,100.09,98.41,99.73,99.73,99.73,100.1,98.85,98.32,99.77,99.86,97.73,98.29,98.64,98.15,100.38,101.48,102.06,102.06,102.06,97.57,98.58,99.69,99.25,100.31,101.55,99.94,99.98,98.47,98.34,98.87,100.46,100.61,100.12,95.82,96.22,97.53,97.25,97.09,97.18,99.96,100.39,101.32,101.32,102.32,101.74,102.88,103.1,101.08,99.94,98.15,100.3,100.73,100.8,101.39,100.42,101.58,101,101,100.15,99.18,99.19,99.19,102.22,104.12,109.03,107.75,109.25,109.59,107.15,107.5,105.77,105.62,103.01,103.72,104.65,106.17,104.12,104.95,102.47,102.41,103.19,103.52,102.63,102.05,101.98,103.72,104.25,103.7,102.29,101.55,103.21,103.84,104.13,104.35,105.57,105.97,104.83,103.23,103.8,105.07,104.61,104.7,103.7,103.5,101.56,101.78,101.66,101.04,100.47,99.26,99.92,98.89,98.43,99.13,99.68,99.91,100.08,98.92,99.64,97.99,97.34,97.16,95.25,94.56,95.38,94.34,95.52,95.52,95.52,96.04,96.93,97.88,97.83,97.76,100.41,100.41,100.84,99.23,100.78,101.42,101.53,102.44,102.51,102.92,102.92,101.68,101.27,101.19,99.21,101,102.37,102.65,106.51,106.71,108.08,107.61,107.15,107.54,107.19,107.53,107.24,108.15,107.29,107.27,108.42,107.87,107.32,108.78,109.68,107.2,108.35,107.48,107.61,108,106.46,105.81,106.61,105.87,106.25,106.15,105.71,106.34,107.19,106.56,105.73,105.55,106.55,106.02,106.02,104.81,106.21,108.38,109.15,108.99,109.51,110.79,109.74,111.36,112.42,114.02,113.69,114.85,115.07,116.51,119.27,121.46,120.85,118.7,121.57,118.88,118.43,115.21,113.93,116.43,118,118.44,117.54,117.52,117.5,117.94,120.05,120.76,120.76,120.76,122.34,124.3,122.4,123.06,120.89,121.06,116.99,119.1,114.32,116.42,115.48,118.58,115.12,114.78,111.96,111.54,112.42,115.27,113.57,113.28,115.16,115.46,116.59,114.7,114.93,112.94,110.27,109.21,111.47,111.23,112.02,111.53,114.02,114.02,114.02,114.02,112.53,112.92,111.58,110.54,110.29,111.8,110.85,112.09,112.76,112.68,110.68,111.19,112.5,111.62,111.64,111.96,112.32,110.03,108.89,109.43,108.98,109.33,108.75,108.26,106.03,107.3,105.1,105.76,106.77,108.3,108.3,108.18,108.79,108.17,109.7,110.34,110.27,109.71,110.68,111.72,111.32,110.05,109.84,109.25,109.06,108.81,108.93,109.28,109.28,108.45,107.37,107.64,108.22,107.21,106.42,108.5,108.53,110.58,110.42,109.34,108.39,108.39,105.87,104.43,104.39,103.17,99.84,100.48,101.09,102.8,102.31,103.42,103.2,101.22,100.27,99.93,101.71,100.01,95.09,90.26,92.2,95.71,93.85,94.9,94.74,95.74,94.49,94.26,94.67,96.56,97.05,96.21,95.32,94.18,92.07,93.01,90.63,88.86,89.61,92.48,92.25,90.84,91.05,91.44,93.35,94.24,94.95,94.45,95.25,96.24,96.05,93.35,95.41,93.91,92.31,90.84,89.51,90.88,87.81,87.83,87.83,88.77,87.47,87.25,88.64,89.05,88.7,88.7,86.61,86.56,85.51,88.56,89.2,91.47,89.95,89.95,89.95,91.14,91.19,92.86,94.29,94.26,95.11,94.76,94.12,92.43,92.02,91.09,90.46,90.1,90.03,91,89.66,89.38,89.51,90.58,91.97,92.64,92.35,93.78,93.45,91.85,91.18,90.77,89.73,89.4,89.55,87.17,86.38,85.06,85.65,86.46,85.95,84.11,86.67,86.63,88,87.2,86.92,85.57,84.8,84.87,83.53,81.75,82.75,83.3,83.39,83.37,83.37,83.29,82.32,82.3,83.72,83.24,83.15,81.48,82.02,83.67,85.03,85.07,87.55,87.44,86.96,86.03,85.88,85.81,89.06,89.32,88.01,86.43,86.52,84.28,83.45,84.87,84.87,84.87,84.87,87.26,87.31,86.53,88.67,89.35,89.29,87.6,86.69,88.22,88.55,86.79,85.95,84.07,84.54,81.63,81.23,81.56,81.86,80.38,80.3,78.13,75.35,73.57,73.08,73.75,71.77,66.63,62.25,70.03,75.3,74.88,73.64,76.63,77.61,76.52,74.04,75.18,76.37,77.35,76.5,76.61,78.99,78.99,77.34,76.19,76.14,73.27,73.84,74.35,75.07,75.07,75.07,72.86,72.15,70.77,70.87,67.95,68.58,68.98,70.33,74.19,74.19,73.87,72.55,72.35,69.22,69.22,67.68,68.81,67.03,69.19,69.39,71.93,72.06,70.13,72.38,71.38,69.96,70.12,69.9,71.99,73.75,75.39,74.67,73.87,73.87,76.23,75.91,78.06,77.32,77.35,74.61,74.54,75.76,73.79,74.89,75.21,76.74,74.56,75.86,77.55,79.46,80.24,78.21,77.93,77.93,77.74,77.68,76.7,76.63,76.76,74.41,73.1,72.63,72.43,70.73,72.87,72.14,72.97,72.16,72.24,71.94,73.03,72.08,71.99,69.99,69.9,68.12,68.48,69.93,70.16,69.34,69.07,67.53,69.36,69.7,69.27,68.39,68.67,68.11,68.3,68.05,67.58,66.74,69.62,70.35,69.85,69.53,69.78,68.53,67.82,66.86,66.64,66.2,65.43,67.37,67.37,67.42,65.77,66.16,65.26,64.43,65.11,63.7,62.98,62.15,62.39,62.52,60.57,60.1,60.11,59.53,59.53,63.27,62.87,61.75,59.78,58.24,57.86,56.52,57.22,57.26,58.51,56.9,56.03,56.08,51.99,52.66,53.03,53.29,51.12,50.2,52.95,54.43,52.56,55.73,57.29,56.95,56.26,55.06,59.64,60.78,63.72,63.28,62.42,62.26,61.01,59.98,60.43,60.91,60.69,59.69,63.39,64.79,64.9,64.74,68.17,67.62,65.39,67.77,69.47,67.37,67.64,68.13,67,67.44,67.13,65.79,66.07,68.27,67.52,67.52,67.52,68.84,68.06,68.15,68.15,69.46,71.82,72.9,72.61,74.06,73.83,74.31,74.32,75.13,74.71,74.34,74.62,74.33,76.07,76.07,76.07,76.07,78.34,79.02,76.19,75.47,76.85,76.29,75.09,73.08,73.51,73.08,74.34,72.43,72.62,72.27,71.34,72.07,71.06,71.8,70.39,69.45,69.73,68.14,67.8,66.9,70.28,69.7,70.54,70.52,70.26,68.38,67.59,65.52,66.99,65.45,66.68,65.89,67.25,65.76,66.58,67.49,69.49,69.07,67.58,68.41,69.92,70.37,70.84,70.55,69.89,69.89,70.08,70.08,70.08,70.65,69.8,69.89,70.28,71.72,71.18,70.02,70.09,68.76,68.44,67.1,67.64,67.85,68.12,68.12,67.9,66.98,68.29,69.1,70.11,68.46,67.93,68.05,67.73,68.92,69.01,67.46,68.26,67.02,68.04,67.12,65.85,64.38,64.38,63.54,63.87,62.65,62.51,65.34,65.7,65.86,66.49,66.48,66.98,66.94,67.27,66.85,68.84,69.45,68.88,67.64,66.13,66.13,65,64.77,66.12,66.29,65.32,65.31,66.99,67.22,65.97,63.72,63.01,63.38,63.99,64.83,66.52,66.67,66.67,65.05,64.87,64.69,65.21,63.74,67.13,66.57,67.8,69.21,70.13,69.67,67.79,67.62,68.43,68.45,66.96,67.22,67.38,66.48,65.3,64.71,63.76,63.96,62.48,61.3,61.98,62.18,63.71,62.77,63.49,64.92,64.61,64.37,64.37,66.41,65.02,65.09,64.19,64.19,64.02,63.63,63.38,63.78,64.13,63.12,63.38,62.83,62,63.66,62.31,61.3,61.7,60.89,62.5,62.5,60.47,59.8,59.85,60.73,60.97,61.52,62.34,63.71,62.17,61.49,61.93,61.76,60.22,59.68,59.68,58.95,59.5,59.56,60.77,60.58,59.58,59.56,60.08,61.52,62.84,61.87,61.39,61.3,59.98,60.88,60.63,63.06,62.17,60.73,62.04,61.77,61.75,62.73,61.41,61.24,60.55,59.15,59.54,58.57,57.97,57.02,57.57,57.08,56.9,56.24,57.07,56.42,56.65,57.94,57.27,56.85,57.05,57.12,55.79,55.79,55.79,56.96,58.6,58.63,57.66,57.21,57.42,56.99,55.71,55.39,55.1,55.85,55.72,55.36,54.31,52.17,52.57,52.12,50.84,52.26,54.41,55.59,54.48,54.98,53.62,52.8,53.09,53.05,53.03,55.64,55.11,54.48,53.94,53.94,53.94,54.75,55,56.5,55.75,56.1,57.36,58.53,58.6,58.18,59.02,57.82,57.71,58.23,58.07,56.54,57.66,57.06,57.5,58.44,60.47,60.3,60.04,59.16,59.44,58.75,59,60.02,58.52,58.49,59.21,58.22,59.06,59.06,59.06,60.59,59.72,59.72,59.6,59.66,59.92,61.16,61.03,59.76,59.53,58.38,58.44,58.99,58.41,59.27,60.53,62.01,62.21,63.73,63.86,63.77,63.77,65.43,66.55,66.81,66.34,65.63,66.69,68.29,68.73,68.52,68.52,69.84,70.49,70.8,69.33,69.3,68.12,67.14,67.98,67.96,66.65,65.69,64.98,66.4,66.62,66.5,66.63,66.18,66.18,65.58,64.64,65.28,64.8,64.78,64.73,66.96,66.64,65.46,65.47,65.71,65.84,64.28,64.36,64.36,64.8,65.62,65.77,64.87,63.88,63.79,63.54,64.77,66.4,65.27,64.21,64.01,64.11,62.67,63.57,62.97,62.43,61.16,61.1,61.81,60.85,62.08,61.87,60.73,59.73,59.49,60.31,60.39,61.17,61.29,61.49,61.24,61.35,62.63,63.28,62.98,62.43,63.27,63.22,63.82,64.1,63.28,63.5,64.35,63.14,63.06,62.35,62.06,62.06,61.02,61.26,60.81,61.17,61.71,61.9,62.78,62.78,64.09,64.87,64.94,68.25,68.77,72.03,74.2,76.33,76.33,81.74,80.44,82.91,84.68,76.07,74.87,77.46,77.46,77.05,73.98,73.88,72.98,75.95,74.61,74.84,76.01,74.8,75.07,75.13,75.4,74.06,73.84,74.64,74.89,76.81,74.85,76.71,75.84,74.77,72.44,72.48,70.88,70.95,71.73,71.99,72.08,71.51,70,69.75,69.64,71.43,70.38,70.61,71.24,71.89,72.02,71.3,72.54,74.82,74.26,73.69,74.81,73.05,72.5,72.22,72.99,72.7,72.61,73.33,74.24,74.24,74.24,74.26,74,74.1,72.07,72.77,72.53,71.66,71.06,70.94,70.12,69.56,71.02,71.27,72.16,72.26,73.55,74.41,72.95,72.82,74.33,75.04,75.04,75.04,75.04,75.04,75.06,77.69,76.91,78.17,79.12,80.78,79.72,81.91,81.34,84.69,84.61,86.15,86.02,84.6,88.09,87.61,86.39,89.38,88.78,85.56,85.58,85.05,87.72,90.85,90.61,88.69,88.99,88.25,87.83,90.24,90.75,93.29,93.15,90.98,88.86,89.96,87.58,87.97,88.21,87.48,86.57,86.78,86.72,85.59,85.59,73.82,75.53,76.6,77.95,79.3,80.97,81.14,79.07,80.27,80.27,80.27,80.82,82.5,81.89,82.14,82.13,82.01,82.09,82.09,83.67,83.67,83.98,83.78,84.37,84.46,87,85.24,87.35,86.5,86.08,86,87.3,88.04,86.99,87.25,85.77,86.09,85.83,87.01,85.71,84.97,86.6,87.18,88.28,87.72,89.25,89.12,90.12,88.74,87.98,88.74,88.38,87.36,85.49,86.67,87.39,89.05,90.05,89.49,89.07,88.21,88.21,88.69,87.91,87.51,87.5,88.52,87.39,88.11,88.31,88.76,90.23,90.07,89.99,91.34,91.89,92.25,93.93,94.1,93.01,93.28,92.96,91.87,90.29,89.49,90.4,90.98,90.8,91.3,90.42,90.34,90.64,93.01,92.79,91.88,91.82,91.54,91.62,91.22,92.29,94,92.99,91.69,90.64,90.95,92.72,92.58,91.99,90.84,92.06,92.72,93.95,94.82,94.13,95.19,95.39,95.41,97.55,96.12,96.28,95.25,94.43,95.98,96,94.56,96.1,97.13,97.13,98.84,98.17,97.31,97.31,96.81,96.87,95.12,93.74,92.29,94.03,94.12,91.6,93.85,94.56,93.76,94.54,95.18,96.23,95.3,95.3,95.01,93.2,94.11,93.24,93.14,95.1,94.2,95.99,96.17,96.96,97.57,95.53,94.82,93.26,93.02,92.94,90.67,92.29,93.09,93.13,93.16,92.8,93.24,93.34,91.77,92.56,93.5,92.33,90.84,91.02,90.81,92.29,90.64,89.02,89.89,89.87,90.48,90.87,90.61,90.62,90.62,90.62,90.38,91.39,90.6,93.2,92.99,93.96,92.89,91.88,91.97,93.72,94.38,94.69,94.19,93.73,92.85,92.44,92.73,92.64,93.12,92.98,93.97,96.69,97.1,94.7,92.3,92.02,91.97,92.43,91.8,93.19,93.95,94.21,93.26,91.81,92.2,92.2,92.2,92.2,91.07,93.49,91.56,91.83,89.59,90.05,88.45,87.5,86.24,85.91,87.7,87.23,88.54,88.48,88.43,88.14,89.61,89.72,89.81,88.39,87.15,84.45,86.39,87.24,85.28,85.93,85.37,85.12,86.45,85.96,85.96,85.96,85.96,88.2,87.54,87.98,87.44,88.14,88.62,90.52,89.91,90.46,90.91,89.47,88.76,89.2,89,87.87,89.51,88.25,88.25,89.19,88.74,89.46,90.66,90.35,90.3,90.29,90.22,90.04,88.34,87.39,87.82,87.47,86.15,86.92,86.92,87.18,86.02,85.02,85.65,86.48,89.07,87.38,86.42,85.76,84.79,84.62,84.56,83.52,85.12,85.14,83.76,82.78,81.07,81.07,80.45,78.87,78.93,77.34,75.84,77.31,76.83,76.83,77.38,78.27,79.41,78.98,82.17,81.29,81.72,81.99,82.36,83.19,84.55,82.71,85.2,84.98,83.87,84.9,84.07,85.03,85.75,87.65,87.87,87.54,87.95,87.15,87.45,86.39,86.72,87.64,86.68,85.85,85.65,84.78,85.79,85.92,86.11,86.89,87.76,86.11,85.84,86.74,86.3,86.3,86.53,86.02,85.89,85.23,86.96,85.68,85.36,85.07,84.11,83.82,84.21,83.4,83.41,83.1,83.61,84.77,85,84.1,84.02,83,83.52,83.13,83.55,83.55,81.63,81.84,82.63,82.15,81.42,82.82,83.03,83.09,83.18,82.37,82.62,82.62,81.62,80.74,78.16,78.84,79.31,78.95,79.2,78.83,79.92,80.36,80.74,81.9,85.07,84.1,83.96,84.02,83.06,81.89,80.68,81.13,80.34,79.65,78.17,76.79,76.52,75.75,75.07,76.17,77.7,78.22],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.12,100.64,99.82,100.28,101.03,102.5,103.76,104.62,105.15,105.16,105.27,105.97,105.92,106.48,106.2,106.11,106.11,105.94,105.98,105.97,104.57,104.4,104.4,104.4,107.02,106.62,106.26,106.26,105.42,105.77,104.51,105.35,104.3,102.76,103.2,104.17,104.53,103.18,102.62,104.09,105.97,106.33,105.79,104,104.59,103.31,103.33,103.65,103.29,103.82,103.27,105.85,106.28,105.08,106.17,105.68,105.06,105.15,105.86,105.85,105.81,105.33,104.36,104.43,105.93,106.86,106.34,105.85,105.66,105.16,105.52,107.08,107.24,107.11,106.93,107,106.63,106.63,106.27,104,104.24,105.21,103.7,104.89,104.96,104.12,103.28,103.69,102.74,103.02,101.58,101.95,102.67,102.4,101.33,100.65,100.15,100.26,100.6,100.68,100.67,101.71,103.1,104.21,105.36,105.15,104.85,105.47,106.21,106.21,106.21,106.21,108.67,108.38,108.69,109.03,108.6,108.53,108.8,108.23,106.8,107,107.48,107.13,107.84,108.22,107.53,107.51,107.48,107.33,108.47,110.21,110.17,109.13,109.15,108.74,109.31,108.74,108.69,108.6,108.32,108.93,109.61,110.5,110,109.84,109.96,110.08,110.47,109.95,110.44,109.42,109.54,109.42,109.68,109.21,108.85,109.68,110.31,109.78,109.78,109.89,109.89,109.24,109.35,110.03,109.78,109.11,108.99,109.51,109.67,109.02,108.83,109.16,109.68,109.4,108.98,109.54,109.22,107.81,107.76,107.76,106.71,107.89,107.76,107.61,106.35,105.92,105.87,106.15,105.71,106.25,106.23,105.76,106.54,107.31,107.55,106.55,105.88,105.73,105.94,105.28,106.76,108.02,108.51,108.19,108.74,108.74,110.87,110.93,111.14,110.86,111.41,111.04,110.7,111.22,111.18,111.43,112.59,112.66,112.67,113.01,113.01,113.74,114.05,114.45,115.55,116.1,116.54,116.68,117.15,117.2,118.51,119.1,118.57,118.74,120.21,120.23,120.23,122.46,123.11,123.11,123.16,125.28,125.15,124.91,123.88,122.24,122.24,120.32,122.08,122.33,121.59,122.44,123.02,123.02,123.17,122.87,122.82,123.42,124.12,124.64,124.03,123.56,121.13,122.88,124.59,125.29,124.89,124.3,123.96,123.18,125.09,124.9,125.03,124.89,125.09,125.29,125.04,125.14,124.44,124.34,124.34,124.34,128.39,129.53,129.53,130.27,129.93,129.51,129.2,129.53,130.82,130.37,129.79,130.04,130.08,131.76,130.76,129.28,129.08,129.06,127.22,126.16,128.28,127.12,123.89,118.03,118.23,119.57,116.79,116.79,116.04,115.54,117.24,118.63,120.98,119.75,120,118.72,119.58,121,122.29,120.54,118.66,115.69,114.93,116.98,116.08,116.71,117.26,119.2,119.99,118.95,119.09,118.4,117.33,116.78,116.78,117.93,112.61,113.42,116.43,114.87,115.57,117.18,116.82,116.3,116.45,118.23,117.8,118.41,119.04,118.45,118.31,118.95,119.26,119.33,121.03,121.21,121.05,120.64,121.68,121.34,121.91,122.72,122.72,122.94,122.75,122.75,122.75,122.71,122.94,122.4,122.88,124.31,124.89,124.63,124.08,124.74,125.24,125.64,125.41,123.93,122.55,122.63,122.79,122.12,120.26,121.27,121.1,122.76,123.11,123.58,124.66,123.96,124.55,124.96,125.44,124.2,124.82,123.88,121.68,123.2,123.95,122.99,122.01,122.03,121.65,121.64,121.83,119.14,118.99,118.62,117.69,119.01,120.45,121.24,119.79,121.19,123.43,123.43,123.97,124.5,124.34,123.97,122.33,122.95,123.52,123.37,124.06,123.14,123.19,124.24,122.96,123.03,122.93,123.78,123.68,123.43,121.79,119.38,122.11,121.28,121.21,121.64,121.25,121.36,122.14,122.41,123.45,124.53,124.61,124.8,124.91,124.89,124.03,123.97,123.34,122.83,121.84,122.2,123.79,123.47,124.65,126.14,126.14,127.92,129.3,129.31,130.38,130.38,130.76,131.27,129.98,131.74,132.43,132.56,131.69,130.95,129.91,129.91,128.19,128.39,123.39,123.96,121.64,123.16,124.76,123.76,123.07,123.52,120.22,120.66,116.17,115.71,115.52,117.2,119.73,118.46,121.49,119.61,120.97,120.63,122.82,121.53,121.64,119.13,119.32,119.09,118.42,119.19,117.89,117.47,118.23,118.23,119.14,119.9,121.13,121.6,122.08,123.3,120.36,119.72,117.44,118.41,115.9,115.51,117.99,119.16,116.75,117.47,115.33,114.63,111.38,110.15,110.15,104.63,105.56,109.66,109.32,109.32,109.32,109.32,106.85,109.45,110.35,111.57,110.13,111.2,111.2,112.27,111.66,111.44,112.88,113.17,112.64,112.48,112.38,113.46,112.78,112.87,112.28,113.46,113.55,114.07,113.85,114.01,113.34,111.06,111.06,113.96,115.49,115.46,114.16,116.24,116.35,117.06,117.24,117.03,117.59,117.16,117.74,116.8,117.99,119.19,118.67,117.96,117.19,114.84,115.38,117.45,116.29,116.27,117.16,117.89,117.8,118.03,118.03,118.13,114.58,117.04,116.77,114.89,115.83,117.48,117.46,118.6,118.66,119.11,118.86,119.08,118.46,118.59,119.46,121.09,121.37,121.68,120.66,121.26,121.35,121.58,121.26,121.84,121.58,121.58,121.58,121.58,121.58,121.58,121.58,119.75,117.99,116.9,116.58,115.75,115.07,115.73,115.04,116.07,116.35,116.19,116.25,115.53,115.34,115.7,116.12,114.72,114.39,112.52,111.48,111.47,113.48,113.47,114.07,115.44,115.82,115.41,114.88,115.34,115.38,114.55,116.52,117.23,116.11,116.26,115.76,115.17,116.55,116.21,118.69,118.82,118.19,118.54,118.78,117.62,117.79,117.61,118.22,118.45,118.45,117.62,117.26,114.95,117.25,116.98,118.09,118.58,118.83,118.3,118.07,118.58,117.55,117.66,115.18,113.17,112.44,112.06,112.48,112.98,112.98,111.73,112.82,111.45,111.53,112.31,112.94,112.62,112.67,113.12,110.66,111.73,111.86,111.76,113.09,112.63,112.65,112.78,115.17,115.79,116.44,116.84,117.97,118.85,120.1,120.1,120.17,119.95,120.41,120.59,120.59,120.7,120.27,120.43,119.5,118.83,119.54,118.95,116.57,116.94,116.75,117.91,117.19,117.72,119.06,119.06,121.29,122.75,122.63,122.85,123.16,123.16,123.58,124.26,124.53,124.9,125.48,124.77,125.23,124.81,124.81,127,127.28,127.43,127.77,127.44,128.47,127.37,126.4,127.28,127.9,127.22,126.44,125.84,126.24,127.22,127.66,128.02,127.86,127.23,128.52,127.7,126.36,127.26,127.56,127.98,127.87,127.77,127.95,131.21,130.83,131.45,130.73,130.35,130.09,130.11,130.16,129.9,130.68,130.2,129.21,129.21,129.21,129.21,126.74,128.77,126.74,129.67,130.27,130.27,131.22,130.63,130.72,131.31,131.54,130.35,131.26,129.97,130.14,127.5,126.8,127.7,125.5,126.75,125.47,126.09,127.37,130.4,130.15,129.37,129.37,130.33,130.15,129.38,128.48,126.68,127.81,128.24,127.74,127.74,123.47,122.49,119.88,115.48,116.58,115.15,115.25,116.5,113.33,107.59,108.51,106.05,101.37,95.21,92.86,92.92,91.36,90.41,90.41,92.24,98.82,106.76,101.95,105.9,104.24,103.32,98.67,97.32,97.33,101.46,103.5,105.71,105.67,106.5,104.01,107.27,106.78,105.36,108.68,107.43,105.31,104.53,106.12,105.21,108.05,107.99,107.99,110.3,107.16,107.16,107.16,107.16,107.46,110.22,111.37,111.24,110.7,108.77,109.44,109.97,111.61,112.49,112.26,111.36,113.29,116.18,116.99,119.71,119.5,120.5,121.94,123.52,123.96,124.88,126.6,126.12,126.31,122.75,121.83,117.6,123.34,122.65,122.1,122.78,122.55,123.16,123.08,121.58,122.96,120.14,121.74,120.83,120.96,121.84,124.07,123.52,122.56,123.05,121.75,124.45,123.37,125.33,124.37,123.97,124.08,124.99,124.27,124.27,124.27,124.07,123.75,122.33,122.02,118.58,121.23,123.3,122.97,122.45,121.97,121.97,124.26,124.77,126.99,127.21,126.15,125.9,126.23,124.97,125.19,125.55,127.25,127.21,126.77,124.98,126.39,126.38,126.97,128.17,126.75,126.12,127.12,125.8,126.91,127.85,128.68,128.11,128.22,127.37,127.59,127.59,127.59,127.52,126.1,126.74,128.42,128.57,126.64,126.64,125.79,127.33,127.99,127.93,129.16,129.01,128.68,128.91,129.05,128.4,127.87,129.29,128.72,129.12,128.22,128.45,128.32,128.28,127.91,127.44,125.5,127.24,127.24,129.42,131.66,132.86,135.67,136.03,138.46,139.39,138.66,141.5,142.09,140.53,140.01,139.43,139.43,142.92,143.63,144.95,145.53,144.38,146.31,146.39,146.43,146.11,145,144.56,146.48,146.14,145.57,146.01,145.77,146.15,146.42,146.18,145.91,144.39,144.88,145.66,145.6,146.68,150.58,149.9,149.9,148.88,148.34,147.78,150.15,153.69,153.69,153.83,155.43,156.75,155.77,154.26,156.39,155.79,157.07,156.38,157.43,155.92,156.4,154.01,151.1,153.43,154.91,156.47,154.8,157.19,160.52,161.16,161.47,161.47,161.24,164.32,166.41,165.45,165.15,163.96,164.71,164.71,162.07,164.78,158.21,162.02,160.63,161.45,158.01,157.66,156.99,158.55,158.6,159.55,162.32,162.59,163.43,163.39,165.04,162.72,159.35,158.37,155.15,156.92,159.36,160.5,160.76,159.37,160.52,163.06,164.35,162.2,162.39,162.27,162.59,161.34,162.5,161.79,161.91,162.13,162.14,158.94,155.71,159.42,158.51,159.09,158.35,158.69,158.69,157.37,157.37,157.37,157.37,160.21,160.35,161.23,156.26,153.74,149.92,153.4,151.98,155.16,153.18,153.47,154.67,154.93,155.96,156.44,155.93,159.21,157.63,157.38,158.1,158.71,158.08,158.5,158.2,157.64,158.17,158.12,159.28,160.81,159.99,158.5,158.2,152.99,157.76,157.71,157.72,158.76,158.66,157.37,157.26,156.8,157.21,156.2,156.45,154.94,153.58,152.61,156.04,156.86,156.26,154.46,152.95,151.04,149.59,150.47,150.47,150.47,152.02,152.77,150.65,151.75,149.02,151.74,150.98,150.66,151.45,151.95,151.95,152.32,153.32,153.02,152.81,150.33,149.79,150.67,149.01,147.55,150.17,151.47,151.43,151.53,150.97,151.78,153.42,155.4,155.9,159.1,162,163.4,164.85,163.9,165.94,166.3,167.52,166.65,165.62,166.59,166.59,162.98,161.89,161.89,165.22,165.17,164.86,161.37,160.87,157.15,155.36,151.96,150.36,151.18,153.2,155.66,154.19,153.7,155.94,158.77,158.54,159.57,159.79,156.8,157.33,156.21,158.98,158.93,157.41,157.81,161.93,161.24,161.24,162.74,161.74,161.17,159.96,158.98,159.91,161.73,162.64,162.81,162.16,161.67,162.47,162.62,162.62,160.05,161.12,157.04,154.49,151.96,152.58,151.59,153.1,152.54,155.42,157.64,156.9,155.33,156.43,155.3,155.45,158.76,155.92,152.59,155.76,156.01,157.3,157.21,156.63,158.77,157.89,157.26,157.26,157.26,160.04,160.21,155.6,155.55,155.55,154.15,157.12,155.61,153.61,154.76,154.34,150.02,151.69,150.33,150.69,148.19,147.53,142.94,145.93,147.48,147.9,150.39,148.79,149.88,148.83,149.03,150.64,151.27,151.27,147.91,146.74,149.99,148.74,148.14,146.99,144.47,144.47,141.85,144.61,144.89,146.62,144.16,145.16,141.93,137.76,135.41,135.01,140.32,137.44,138.23,138.44,140.71,145.58,146.53,146.53,148.7,153.15,153.54,153.75,152.63,154.31,153.08,151.96,151.11,151.5,151.78,149.39,146.86,147.4,146.5,143.84,146.62,148.41,147.98,146.38,147.39,148.66,150.49,148.05,145.24,145.83,144.12,146.64,146.64,146.48,146.48,146.48,146.48,147.49,143.75,142.92,143.18,140.64,144.35,145,145.61,146.99,144.21,146.05,147.48,146.1,145.71,145.31,146.28,149.49,149,149.97,149.73,151.63,152.48,152.63,154.21,154.28,151.97,147.4,145.45,143.79,144.37,141.81,140.76,143.36,142.83,142.95,144.7,146.77,147.74,146.41,144.16,141.66,142.85,144.32,142.6,144.69,144.84,146.45,143.85,144.63,145.52,146.32,146.32,147.26,151.19,151.86,152.47,151.29,151.05,151.38,151.93,151.85,152.9,150.72,151.52,152.56,153.9,154.3,152.93,151.95,151.95,155.92,157.7,157.68,159.61,158.08,158.02,157.27,155.41,154.65,155.55,156.44,152.27,154,153.43,151.09,151.03,150.86,150.89,149.82,153.29,154.11,155.9,156.29,151.94,152.26,150.57,150.57,151.23,149.18,148.31,148.31,144.37,145.13,142.96,144.32,141.67,143.19,147.43,148.13,149.17,148.11,148.11,144.2,144.18,143.31,147.97,146.25,148.33,148.88,147.51,146.87,147.34,148.84,149.83,149.36,148.05,150.68,151.18,151.1,151.1,148.56,150.35,152.24,151.39,149.91,154.37,152.74,152.88,153.09,152.56,152.39,152.63,153.57,153.57,155.03,154.48,153.82,153.09,152.77,154.17,151.72,151.95,152.31,151.22,150.61,152.39,152.07,152.69,153.79,153.22,150.35,148.77,145.11,144.13,144.78,143.3,144.23,144.46,143.87,142.52,142.53,142.53,142.53,140.46,141.03,141.87,141.87,142.97,144.45,144.47,142.66,141.04,142.77,146.33,144.22,145.03,146.96,149.11,149.63,149.45,149.56,149.84,149.26,149.37,149.67,150.26,151.26,151.22,150.79,150.66,151.14,149.81,150.76,150.21,151.28,150.28,150.38,150.06,148.04,148.04,149.95,149.79,149.91,150.29,150.2,152.54,154.23,154.62,155.36,156.34,153.72,152.02,148.69,148.73,147.53,149.3,147.18,147.18,150.02,149.76,149.58,150.08,150.3,152.3,151.75,153.16,153.96,154.5,151.91,150.05,150.3,150.93,152.52,153.39,153.79,155.63,155.75,156.53,156.25,156.53,156.02,156.18,156.32,155.21,155.43,157.61,159.07,159.26,159.26,159.26,159.26,158.12,159.72,159.06,159.09,160.52,161.82,163,164.37,166.99,168.27,169.79,169.09,167.59,168.23,168.86,170.6,171.11,168.71,170.13,172.18,175.97,177.55,174.31,172.82,176.23,177.15,180.35,182.99,182.9,184.1,182.27,182.37,183.39,181.69,179.05,178.6,177.72,181.3,181.52,181.28,184.36,182.55,182.09,179,176.9,175.82,175.89,174.48,177.07,176.92,176.92,177.48,179.68,177.46,176.44,178.61,178.51,178.43,179.65,178.93,181.18,182.85,178.65,175.65,175.84,176.17,176.84,175.9,177.37,177.37,175.11,176.09,173.51,172.74,171.78,172.41,174,174.84,176.35,172.73,175.71,176.02,176.6,178.17,178.66,179.91,180.45,181.56,180.2,178.1,177.34,179.02,178.64,181.16,183.16,183.16,181.57,180.37,177.9,176.98,178.49,176.5,176.81,174.09,174,173.47,170.62,166.74,169.73,169.29,169.29,173.4,174.44,177.48,176.51,172.92,175,175.01,171.67,170.74,169.32,169.66,170.79,167.15,169.28,167.67,168.55,172.61,174.51,174.51,178.65,176.27,175.69,178.31,177.89,177.98,178.58,183.08,182.56,183.44,182.36,182.18,182.71,182.71,183.66,182.69,182.47,182,182.9,182.6,181.51,179.02,182.68,179.47,176.46,179.11,179.39,179.84,178.53,180.08,178.93,181.44,183.94,181.01,181.17,181.63,181.91,183.97,183.19,182.78,182.78,182.78,181.82,182.31,182.31,184.41,188.12,191.44,194.32,196.09,194.55,193.78,193.71,196.43,199.62,199.46,197.87,197.92,195.27,196.78,196.99,198.2,196.69,197.49,198.56,197.51,197.29,201.35,201.53,201.53,207.36,205.93,208.42,210.22,210.12,209.54,208.99,213.56,213.56,214.29,214.32,214.15,213.92,217.99,219.07,219.01,218.97,216.29,216.78,212.04,211.91,211.36,211.96,211.42,217.06,218.5,218.5,222.93,223.33,220.74,220.65,222.64,219.4,220.5,217.4,217.6,215.48,217.24,212.97,214.91,217.24,216.19,215.43,215.88,214.29,210.13,207.35,207.99,202.47,204.49,205.11,210.07,205.52,207.2,207.2,209.77,209.05,208.84,208.84,208.84,212.12,208.66,207.96,208.81,208.53,209.5,209.66,212.58,211.85,213.4,212.73,210.92,213.58,211.08,212.47,212.23,210.6,207.85,210.22,212.6,212.13,210.23,211.4,211.29,213.22,213.75,212.34,211.49,212,208.11,210.19,210.67,211.01,210.81,211.95,213.96,216.66,214.88,216.2,216.46,218.89,221.65,223.47,223.46,222.74,227.11,228.48,230.63,224.98,224.98,225.44,224.47,219.17,218.83,216.29,216.26,213.86,206.84,205.74,210.11,210.43,213.57,208.24,196.14,171.82,189.4,191.66,190.25,191.3,191.3,197.9,199.05,200.6,207.9,204.21,207.9,207.29,208.71,209.54,208.16,209.13,209.58,209.53,211.09,211.38,211.3,202.35,200.22,198.77,197.81,197.5,194.55,201.18,199.81,199.81,197.74,198.71,202.94,206.05,206.05,207.23,206.85,212.61,217.55,207.11,211.12,206.51,210.57,211.03,214.83,212.67,214.53,215.1,216.32,216.32,217.99,214,212.53,212.92,212.77,209.8,208.13,208.34,207.08,210.86,212.49,214.53,213.46,207.85,207.85,210.15,215.64,215.1,215.75,215.93,215.07,211.5,210.48,211.07,208.76,209.82,209.48,207.7,209.1,211.82,209.97,208.29,209.46,208.69,210.36,214.38,214.53,215.18,213.51,213.89,215.02,215.05,217.65,215.59,215.51,215.01,213.46,212,211.39,213.9,213.22,213.73,216.12,220.01,217.9,217.9,217.9,217.9,214.69,218.93,218.37,216.32,214.06,214.06,210.14,209.98,210.68,210.02,212.48,213.17,216.55,218.25,218.11,216.11,213.11,215.28,215.82,216.14,210.39,211.91,212.1,213.38,211.85,211.93,211.93,212.82,215.54,213.83,213.97,214.49,213.92,211.26,211.8,211.8,208.85,208.33,208.95,202.94,206.38,203.9,204.38,205.94,201.48,202.25,200.96,201.1,200.95,202.38,204.26,206.71,206.2,206.2,205.79,205.42,206.36,207.7,206.46,202.75,194.54,194.58,195.13,189.73,184.51,170.07,180.31,173.22,189.03,183.44,185.61,187.17,185.27,187.77,189.7,187.24,186.91,190.45,191.38,195.02,195.76,195.76,196.88,199.1,201.17,201.17,201.17,200.89,201.7,204.84,205.61,208.56,208.25,206.22,206.21,204.82,204.98,203.73,202.01,202.97,205,206.05,206.04,209.92,207.36,204.66,204.53,206.17,205.12,206.14,208.04,208.71,209.85,208.5,206.65,209.25,210.49,212.39,210.22,209.76,209.49,211.87,212.7,216.21,219.3,221.14,218.4,217.18,217.31,217.45,216.23,216.78,217.5,216.55,216.13,215.53,216.72,216.64,217.94,217.49,217.49,217.25,224.88,228.45,226.43,223.93,222.16,222.05,224.32,222.85,220.07,221.48,222.82,224.26,228.42,228.42,233.32,236.36,232.95,236.93,238.77,237.85,234.26,232.73,232.86,233.81,231.56,232.24,233.93,233.33,230.43,231.1,229.07,232.57,234.97,238.38,237.37,239.44,242.36,244.52,244.52,245.25,244.64,247.45,246.04,248.48,248.48,249.23,249.91,247.73,246.03,245.42,243.33,245.44,249.99,261.87,261.91,260.73,265.34,262.66,262.66,255.88,260.39,263.69,259.89,268.65,269.36,269.32,265.68,269.27,275.9,274.29,280.24,280.34,286.27,286.27,281.28,274.26,277.92,274.61,278.08,277.7,278.91,280.1,275.15,274.87,266.01,265.11,272.14,265.59,265.59,265.78,270.69,274.01,274.48,269.29,269.29,272.36,278.71,275.78,276.28,276.68,276.39,273.91,277.67,274.02,269.73,270.43,267.64,270.41,275.3,275.35,274.98,275.32,277.2,275.98,274.95,274.95,274.95,283.11,286.85,283.81,279.2,283.69,283.69,292.48,296.81,295.55,294.6,292.67,289.43,288.25,293.25,294.11,288.86,291.31,291.44,291.53,291.25,287.6,298.88,296.55,293.95,296.33,307.86,314.88,314.88,314.83,311.01,310.27,308.96,312.12,313.89,310.38,310.38,313.08,319.98,320.91,321.44,317.11,307.39,296.29,301.93,303.8,288,296.3,300.55,297.42,293.96,293.59,293.31,301.71,291.52,291.52,281.38,285.4,293.58,292.78,291.52,283.4,278.91,293.52,286.55,290.16,291.74,291.83,307.55,305.3,310.92,308.62,316.12,317.53,325.09,319.39,321.3,324.16,325.45,323.02,326.17,330.65,327.27,327.27,323.81,325.06,325.06,325.06,325.06,343.2,342.54,340.92,342.7,345.59,342.21,335.41,332.17,330.72,326.65,336.92,345.95,355.89,355.01,355.02,353.35,362.29,365.59,364.5,373.61,368.52,363.7,349.7,357.3,350.54,350.75,360.6,378.61,379.08,381.8,388.09,389.16,395.19,381.18,377.83,395.26,378.85,379.43,382.68,384.93,375.42,380.94,380.9,372.82,364.96,370.01,374.46,367.28,370.01,375.52,365.05,350.34,350.34,361.76,361.12,362.8,352.9,354.65,340.63,335.55,337.92,351.54,348.23,349.33,362.13,358.76,358.34,365.79,365.79,368.81,373.1,375.31,378.08,368.47,356.81,361.67,360.58,357.91,359.7,361.92,361.21,362.7,362.19,361.66,351.34,350.74,355.14,362.67,356.5,355.81,356.51,349.63,346.8,346.75,349.14,350.31,355.13,355.13,355.13,355.13,357.83,362.48,359.82,357.66,364.61,376.64,373.1,382.05,386.07,382.53,377.1,377.04,377.04,370.2,370.02,351.89,356.8,354.57,349.98,352.96,343.6,342.43,339.68,345.57,349.31,353.17,345.69,344.55,344.55,339.67,333.6,313.71,321.03,330.23,334.54,332.19,333.96,325.87,321.49,322.39,324.68,308.25,308.25,320.31,311.39,314.06,320.68,328.1],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.13,99.87,99.52,99.56,100.14,100.48,101.8,102.02,102.63,102.51,103.18,102.34,102.74,102.56,102.76,103.14,102.88,102.69,102.82,102.82,103.05,102.19,102.16,101.69,101.69,102.55,103.14,103.06,103.42,103.05,103.05,103.34,103.12,103.31,103.31,103.01,103.19,102.81,103.16,102.88,103.56,104.39,104.31,104.22,103.6,103.5,103.53,103.59,104.35,104.13,104.15,104.22,104.82,105.2,105.75,106.17,106.7,106.61,106.79,106.79,107.43,107.32,107.36,107.52,107.63,107.35,108.82,108.18,108.24,107.88,107.57,107.32,107.41,107.76,107.8,107.44,108.34,108.16,108.02,107.8,106.46,106.66,106.55,106.46,106.35,107.12,107.24,107.56,107.31,107.14,107.2,106.87,107.07,106.99,107.06,106.91,106.5,105.78,105.78,106.69,106.38,106.2,107,106.68,107.83,108.49,108.44,108.5,108.29,108.48,108.6,108.47,108.53,108.97,108.98,108.87,108.99,108.75,108.59,109.11,109.04,107.05,107.45,108.18,108.73,108.93,109.21,109.69,109.72,109.72,109.59,109.54,110.37,110.78,110.65,110.34,110.51,110.54,110.45,110.34,110.84,110.73,110.48,110.51,111.43,110.69,110.62,110.57,110.75,110.78,109.89,110.85,109.9,110.07,110.32,110.32,110.48,109.45,110.15,110.25,110.17,110.97,111.18,111.7,111.69,111.76,112.36,112.34,112.3,112.18,112.51,112.54,112.43,112.28,112.2,112.47,112.53,112.28,112.5,112.68,112.41,112.37,110.74,110.88,112,111.94,112.1,110.37,110.17,110.29,111.39,111.01,110.78,110.96,111.02,111.11,111.62,112.26,112.48,112.48,111.63,111.98,111.96,111.8,113.01,113.39,113.47,113.35,113.56,113.72,113.85,113.92,113.57,113.65,113.4,113.4,113.87,114,114.43,114.87,115.12,115.26,115.91,115.79,115.58,115.85,116.06,115.86,115.96,116.17,116.24,116.33,116.37,116.96,116.5,116.69,116.14,116.29,117.23,116.86,116.97,117.15,117.17,117.54,117.69,117.66,117.83,117.39,117.29,117.4,117.13,116.48,117.44,117.13,117.28,118.05,117.96,117.96,118.2,118.15,119.32,119.27,120.25,120.01,119.88,119.43,119.42,119.77,120.43,120.81,121,120.94,120.45,121.53,122.18,121.79,121.69,121.93,121.87,121.87,121.75,121.84,122.07,121.43,122.44,123.22,123.72,124.59,124.8,124.96,124.82,125.7,126.55,126.55,126.1,127.29,127.08,127.64,128.67,128.95,128.88,128.96,130.48,129.6,128.19,128.25,128.17,125.45,120.31,122.41,121.8,117.23,118.98,120.63,120.95,122.57,124.05,124.09,124.09,123.37,122.69,122.81,124.78,126.25,124.64,123.26,121.62,122.23,123.58,123.91,123.85,124.4,126.56,126.4,125.6,124.88,124.78,124.99,123.22,123.4,123.17,120.07,117.56,120.75,118.66,118.32,119.95,119.95,117.27,118.75,120.12,120.94,118.29,118.69,120.67,120.01,121,120.65,121.62,122.92,123.02,122.32,121.28,121.28,119.66,119.88,121.13,121.26,120.27,120.58,119.71,119.44,120.97,121.39,121.36,122.53,123.68,123.89,124,123.15,123.65,123.55,123.22,124.13,123.74,124.14,123.89,123.6,123.6,122.17,123.72,122.87,124.2,124.76,124.85,125.92,125.83,126.22,126.36,126.58,126.07,126.38,126.25,125.98,125.47,125.69,124.89,125.12,123.41,123.68,122.61,123.37,123.47,123.84,123.23,123.23,124.29,125.35,126.45,126.89,125.99,127.1,127.23,127.1,127.61,127.88,127.38,127.26,127.49,128.1,129.27,128.87,128.03,127.29,127.91,127.78,128.41,129.01,129.46,129.83,129.79,129.61,128.68,128.17,128.99,128.01,129.02,129.45,129.76,130.03,129.98,129.76,130.57,131.57,131.6,132.35,131.77,131.78,131.78,131.57,131.2,130.72,130.43,130.68,131.17,131.21,131.91,131.94,131.21,131.91,132.08,133.11,133.06,132.59,132.42,131.99,132.35,132.35,132.83,132.78,132.87,131.79,131.06,131.01,130.82,126.52,123.92,125.68,124.94,127.62,127.59,125.76,125.71,125.17,124.48,120.64,122.88,120.76,119.96,121.84,123.16,124.46,123.68,124.37,125.15,127.8,127.48,126.31,123.82,123.64,122.7,124,124.28,122.21,119.99,120.36,120.36,119.57,121.43,121.82,124.62,124.35,125.36,126.74,122.63,122.63,122.45,119.59,119.8,119.76,120.41,120.38,118.09,115.63,115.64,113.86,112.07,109.76,106.78,106.78,112.08,113.04,112.9,113.86,114,111.18,115,115.8,116.93,117.41,117.94,117.92,117.3,118.56,118.82,119.72,121.3,121.3,119.58,119.85,120.01,121.03,120.08,119.91,121.77,122.82,122.93,123.76,124.34,124.07,122.91,122.99,123.08,124.66,125.04,124.71,126.07,126.07,126.25,126.48,126.03,126.84,127,126.9,126.83,126.47,127.34,126.85,126.7,125.88,124.85,124.59,126.41,126.79,127.67,127.56,128.19,128.67,128.65,128.27,129.67,127.21,127.1,128.01,127.42,127.87,128.74,130.23,130.23,130.51,130.78,131.39,131.52,130.73,131.18,131.18,132.05,131.97,132.04,131.74,131.94,131.94,132.08,133.24,132.95,132.9,133.53,133.67,133.8,132.79,132.51,133.79,133.19,130.99,130.78,130.39,130.87,127.71,128.74,129.49,130.64,129.88,129,130.1,129.73,128.18,128.36,128.36,127.28,126.4,126.67,125,124.65,127.32,128.36,129.15,130.5,131.11,131.07,130.8,131.34,131.12,131.25,132.52,132.92,134.18,134.01,133.77,132.5,132.34,132.85,133.61,134.64,135.03,136.07,136.07,135.82,135.16,135.33,135.94,136.25,136.88,136.91,136.44,135.55,136.04,135.19,135.58,136.51,137.15,136.42,137.43,137.21,136.86,135.37,134.15,133.17,129.21,130.89,130.99,133.45,132.56,130.93,132.91,129.02,129.34,131.2,132.79,131.74,132.82,132.76,129.31,130.73,130.31,131.17,132.83,132.92,132.92,132,133.43,135.17,135.29,135.28,135.32,136.3,136.69,136.59,136.16,136.52,136.56,136.57,135.9,135.88,134.74,135.57,135.24,134.52,135.2,133.54,131.15,132.2,134.08,133.48,131.4,132.6,133.45,134.91,134.72,136.06,135.79,136.16,135.63,136.56,136.07,136.46,136.72,137.28,138.05,137.93,138.38,137.96,139.3,139.81,139.65,139.74,140.13,140.48,140.21,140.43,140.53,140.65,141.73,141.8,141.72,141.18,140.96,141.27,142.33,142.64,143.23,143.23,142.66,141.43,140.49,141.38,141.59,142.88,142.43,142.28,142.69,143.91,143.92,144.95,145,144.94,145.58,146.3,146.43,146.4,146.4,147.15,147.16,146.31,146.74,147.97,146.92,147.44,147.03,147.75,148.73,148.31,149.34,149.12,149.4,150.65,151.23,151.23,150.83,150.87,151.04,149.68,147.32,148.8,148.67,149.14,146.5,147.56,149.77,151.46,151.96,151.14,152.25,152.51,153.49,153.24,153.52,153.52,153.08,153.8,153.21,151.6,146.52,142.08,141.54,135.29,134.18,140.36,136.41,142.17,137.34,135,124.75,130.91,124.51,112.67,123.13,108.38,114.87,108.92,109.43,104.69,101.62,111.16,112.44,119.46,115.43,119.3,117.39,112.21,114.77,113.03,120.98,120.79,124.9,126.71,126.71,125.43,129.27,126.42,127.15,130.56,128.23,124.29,127.14,127.07,128.84,130.74,130.05,133.51,132.28,128.57,129.11,130.28,129.37,130.86,133.07,133.09,130.36,128.08,129.56,130.07,134.16,132.76,134.97,133.92,134.23,134.23,135.88,137.9,137.61,138.27,138.79,139.93,141.84,141.36,145.07,146.81,145.67,144.89,136.35,138.13,139.28,141.92,141.41,141.5,140.7,141.61,142.22,138.54,140.06,136.67,138.68,140.81,141.52,142.16,142.16,144.42,142.86,143.98,143.16,144.66,143.31,145.23,146.55,146.05,146.46,147.7,147.94,148.79,146.96,146.05,147.13,146.18,148,147.44,148.57,149.64,150.18,151.14,152.12,152.21,152.63,151.41,153.53,153.22,153.19,153.61,153.96,153.28,153.77,154.3,155.85,156.41,158,158.26,159.33,158.98,160.18,162.64,156.93,155.65,155.65,151.33,154.38,151.66,151.74,153.68,154.48,153.77,152.47,150.77,149.02,150.59,147.02,147.46,149.81,152.23,151.49,152.74,153.55,152.08,154.82,152.65,155.31,156.55,157.93,160.52,159.51,158.45,158.21,158.23,155.65,156.38,156.04,156.85,157.39,154.47,154,148.57,150.34,148.52,150.35,153.02,156.4,159.44,159.4,161.26,161.03,162.27,160.65,162.83,164.73,163.94,162.05,162.69,161.58,162.49,165.12,164.86,164.86,165.25,164.49,166.34,166.64,166.54,168.01,167.69,168.15,166.82,166.6,166.39,165.67,167.81,168.1,169.07,168.48,167.82,167.47,167.6,168.19,168.19,169.66,169.28,169.51,170.6,168.08,169.27,170.24,172.76,173.71,172.57,172.65,173.04,172.39,171.15,171.15,172.54,174.95,175,174.48,175.11,174.85,170.36,172.02,168.7,171.41,173.79,173.96,175.85,176.54,177.84,177.64,177.58,177.88,178.72,178.72,178.61,178.56,177.77,177.44,176.07,176.29,178.29,173.92,173.1,177.22,175.78,173.49,171.16,174.5,173.56,176.02,177.08,178.92,179.1,180.27,179.98,180.5,177.84,177.73,178.98,177.61,176.64,177.57,180.52,180.36,179.79,180.44,182.58,182.58,185.21,185.03,185.31,186.09,187.53,187.49,188.11,187.34,189.42,190.1,189.09,187.8,189.55,187.81,189.86,190.2,190.16,190,191.28,189.9,190.43,189.15,189.29,190.83,192.24,190.23,188.58,184.54,186.79,189.57,189.09,187.48,186.93,188.9,188.76,190.63,190.22,190.58,190.8,190.95,190.95,190.85,191.13,190.44,192.12,191.96,192,191.65,192.54,192.91,193.26,192.88,191.84,191.75,189.24,191.89,192.87,192.66,193.78,194.43,194.88,194.93,195.19,196.21,197.68,197.68,197.28,197.94,196.25,198.46,199.15,198.45,198.68,198.03,196.54,193.42,196.35,197.97,198.37,200.38,200.86,199.91,199.87,200.71,199.63,199.26,200.9,199.96,201.17,201.5,201.31,201.51,201.77,202.61,202.93,203.46,202.03,199.86,200.11,201.74,203.46,203.76,204.21,203.02,204.81,205.69,205.42,205.48,206.06,205.99,205.99,205.3,205.02,204.08,202.5,202.97,201.8,203.51,203.19,201.34,197.92,197.76,199.65,202.07,202.36,201.8,197.69,198,195.64,197.89,195.32,197.38,198.19,199.83,199.45,198.08,197.6,198.2,201.58,203.09,203.77,205.28,206.03,206.65,206.42,207.41,207.78,206.73,208.76,209.17,209.55,210.32,211.68,212.56,213.36,213.55,212.8,211.05,211.17,212.69,212.69,213.51,212.95,213.68,213.38,212.69,213.05,213.54,213.54,208.68,211.44,207.43,204.98,207.89,206.13,208.55,212.87,213.52,211.99,214.02,212.06,210.48,213.92,212.05,209.87,207.48,211.16,213.31,214.64,214.64,217.61,217.39,217.7,217.05,216.48,217.86,217.72,213.5,213.29,212.43,212.12,214.06,214.67,211.61,211.78,211.78,207.89,205.87,203.6,199.75,200.3,197.87,197.57,196.51,201.29,205.09,206.5,208.45,203.36,204.41,203.65,205.36,208.35,204.57,200.69,199.92,203.07,203.25,198.95,197.52,197.52,195.52,191.92,194.79,199.15,198.66,195.59,199.23,198.19,196.61,190.81,189.43,194.3,193.46,190.96,189.54,193.6,197.93,200.37,202.71,202.62,204.91,202.4,205.3,206.34,207.82,210.36,209.04,205.77,206.47,208.14,205.53,203.53,204.4,203.85,200.41,199.73,201.96,199.51,199.51,199.47,202.67,202.54,199.56,194.02,195.13,189.63,190.03,194.73,187.67,188.73,189.65,195.31,188.35,187.28,181.28,181.72,178.73,178.5,182.76,182.04,185.71,178.21,177.17,177.2,180.48,179.02,180.71,184.3,188.86,188.86,187.68,186.27,189.71,186.61,187.19,188.97,186.93,182.49,177.17,170.3,169.66,172.14,166.54,166.91,166.91,170.99,170.77,172.4,177.67,177.14,173.57,173.45,171.93,173.74,173.74,174.02,174.64,177.25,177.11,175.06,173.45,172.67,172.16,175.46,173.99,178.8,179.85,181.63,179.93,180.17,178.09,182.75,184.97,187.59,187.06,185.82,188.72,188.58,188.27,188.04,187.24,191.23,191.09,194.4,195.17,195.54,194.12,194.56,192.05,187.94,187.52,188.07,190.72,184.3,183.07,181.05,179.63,180.17,178.24,178.24,177.51,180.76,181.96,184.74,186.69,178.62,179.22,177.2,175.92,177.13,175.13,172.13,170.68,167.74,166.01,165.66,168.92,165.35,162.86,167.07,172.18,171.83,170.07,165.31,164.07,163,162.47,166.68,162.74,167.05,168.96,167.83,166.5,170.45,172.47,175.28,173.98,172.92,177.18,175.86,175.14,170.76,168.95,171.25,172.9,173.87,170.26,179.69,181.36,179.73,181.3,179.8,179.25,180.1,179.4,181.84,182.91,182.91,182.86,180.04,179.75,185.31,185.15,184.93,181.62,179.01,178.67,180.02,178.7,181.25,182.57,181.46,176.94,174.97,173.39,173.57,176.16,173.61,174.63,174.63,173.92,171.83,174.83,174.39,174.39,173.69,175,172.96,176.91,176.77,178.01,180.3,180.91,181.63,181.63,181.27,178.45,177.08,180.43,182.58,182.45,182.41,184.42,184.88,182.48,185.16,187.09,189.84,187.87,186.72,189.12,187.03,185.38,185.78,187.91,187.86,188.38,185.78,185.27,185.27,181.56,181.27,182.24,180.32,180.87,180.32,179.47,180.83,183.75,183.88,181.06,181.31,177.97,175.39,175.12,178.01,176.77,179.87,177.89,179.48,181.81,178.81,179.35,180.36,180.66,180.37,182.94,183.98,186.64,187.33,186.25,185.78,186.45,186.45,186.63,186.62,185.85,188.32,187.93,188.55,188.71,188.69,187.57,187.74,187.9,184.93,184.22,187.82,189.37,189.3,187.11,185.8,184.46,187.86,187.95,187.09,187.93,187.61,187.31,187.87,186.67,188.89,190.67,190.4,190.43,188.29,186.91,188.55,191.01,191.01,191.01,189.84,191.71,194.5,194.11,194.57,193.83,195.03,195.25,197.07,198.44,198.6,201.02,200.28,200.28,199.33,198.29,199.02,197.5,196.61,198.86,198.79,199.68,202.13,202.37,202.37,201.97,200.37,199.8,200.28,201.63,203.12,204.84,204.63,205.42,206.88,207.37,205.97,206.04,206.87,207.45,207.42,206.08,208.12,208.43,207.87,204.99,204.47,203.39,205.22,204.36,202.92,202.97,202.75,203.92,201.56,200.04,198.5,198.47,199.83,199.28,201.48,198.77,200.1,201.36,204.28,205.06,204.73,205.1,205.1,204.24,202.82,202.17,202.45,203.82,202.66,202.91,204.62,202.13,202.28,201.84,199.94,196.66,196.21,197,194.1,194.14,195.29,194.76,194.77,192.1,193.66,193.4,195.69,196.92,197.95,198.8,197.56,196.56,198.65,198.63,195.96,194.3,191.86,191.53,192.93,190.16,187.91,187.01,189.25,190.48,192.48,196.11,197.95,198.3,198.86,199.06,197.45,200.54,200.37,204.19,204.52,204.76,205.02,206.54,206.12,206.96,206.96,207.08,206.68,206.88,206.68,207.47,208.68,207.55,207.44,206.63,208.27,209.13,209.95,210.91,213.79,214.36,214.34,215.31,216.57,213.39,215.59,215.95,215.95,216.86,217.17,217.26,216.64,215.41,213.69,212.96,213.34,216.36,216.04,217.26,217.11,217.28,217.28,216.47,215.25,217.15,219.82,220.3,220.95,221.12,222.29,222.14,223.82,223.69,220.08,222.83,225.22,224.5,225.02,226.87,227,228.3,228.09,224.97,227.12,228.45,227.35,227.35,225.98,226.27,231.05,231.13,230.25,230.65,230.26,231.47,233.32,233.04,230.67,231.85,234.24,232.71,232.45,235.06,234.6,233.93,232.41,233.88,235.2,237.3,238.07,237.73,237.01,236.34,238.38,238.65,238.65,238.17,236.44,236.7,233.78,236.38,236.29,236.63,234.39,236.14,232.7,229.9,229.43,228.1,227.6,225.61,227.58,230.3,230.35,229.29,231.64,232.37,228.72,227.93,230.01,232.9,235.3,235.62,235.62,236.82,237.21,237.15,238.3,241.09,240.59,240.87,241.09,241.69,241.04,239.26,240.94,240.94,241,239.22,237.79,239.7,239.97,240.33,243.17,243.13,242.86,243.48,244.14,246.22,246.8,246.7,248.59,249.22,249.22,248.59,248.2,247.44,248.41,248.8,249.03,248.01,248.67,250.21,251.49,251.49,252.86,253.11,253.3,255.89,253.64,255.04,255.76,257.4,253.81,251.83,250.03,252.73,252.34,246.5,245.23,247.95,248.15,246.92,250.82,247.38,242.84,235.56,238,236.16,241.6,242.73,242.74,246.83,247.77,251.77,252.27,254.72,254.22,255.29,253.01,255.92,255.11,255.52,253.99,253.98,256.54,256.54,251.12,250.72,249.96,245.65,248.49,249.6,252.26,254.15,255.53,255.85,255.92,255.18,259.51,259,259.73,260.38,259.9,260.95,260.62,261.73,259.29,259.32,258.89,261.21,258.7,261.21,263.07,262.52,264.11,266.15,264.12,265.36,265.31,266.37,265.88,265.76,263.31,263.88,263.8,264.5,264.93,264.05,259.14,260.2,259.46,262.65,269.29,271.29,272.31,272.58,271.79,271.85,270.21,266.64,267.68,268.74,268.75,270.18,271.12,271.94,273.5,272.46,272.46,273.98,274.66,274.78,276.44,275.93,276.61,274.91,274.1,276.34,274.84,274.83,275.88,274.81,266.71,266.48,269.37,271.34,274.33,274.33,274.22,271.19,268.29,267.14,266.54,269.9,271.4,268.38,268.8,268.8,264.66,265.08,265.38,270.24,269.67,272.36,272.36,274.75,276.44,277.91,277.11,273.07,275.59,274.3,275.75,274.36,272.27,274.23,275.31,276.31,273.69,275.53,275.63,274.87,277.74,277.72,277.72,278.4,279.06,277.85,273.11,271.75,270.48,270.52,266.23,270.45,265.69,262.44,265.37,260.64,262.08,255.01,253.08,254.31,250.78,256.12,257.76,255.01,257.77,257.2,257.42,261.96,262.37,259.44,258.58,253.48,254.88,255.85,257.57,245.1,230.46,229.92,226.31,247.85,239.27,243.6,245.53,245.11,239.62,239.94,239.94,234.28,240.16,244.17,249.11,250.95,251.11,252.57,252.94,254.53,258.28,256.63,254.66,255.77,257.25,257.07,265.44,267.36,267.64,268.74,270.62,270.86,269.81,265.46,265.34,263.56,263.56,268.95,267.45,268.53,268.5,269.6,271.17,271.19,269.76,272.53,272.78,274.28,273.52,274.57,271.47,274.02,271.73,271.65,271.65,271.05,273.66,276.7,276.7,278.92,280.37,281.82,281.51,282.84,285.2,285.2,282.96,282.76,284.47,285.25,284.31,284.71,283.59,284.49,286.02,285.99,286.39,286.58,288.82,289.02,290.17,290.22,289.36,289,287.93,283.32,287.5,286.1,288.19,287.96,290.2,289.48,292.76,293.71,293.79,292.94,292.91,291.2,290.49,289.33,293.72,292.47,293.68,294.38,295.31,293.42,293.42,291.39,292.87,295.32,294.38,295,295.8,296.68,299.2,299.05,300.46,300.07,299.78,301.22,302.69,304.02,302.35,301.49,299.98,301.75,302.55,303.78,304.82,305,305.02,306.14,304.97,306.75,305.9,297.61,302.25,301.78,302.99,301.09,302.67,305.9,305.91,304.28,306.05,308.47,312.26,312.98,312.96,309.86,310.68,311.21,307.56,308.68,305.23,305.62,310.32,310.97,311.16,306.01,305.86,303.05,300.55,301.68,296.98,299.9,304.54,307.3,309.42,309.42,311.08,309.42,310.18,311.11,311.44,312.05,310.96,310.69,312.79,313.44,310.09,309.6,308.86,305.28,307.7,310.42,312.41,313.84,314.85,314.85,314.75,313.65,313.22,310.92,311.51,313.48,315.43,314.34,314.37,316.4,316.9,316.29,314.6,315.41,315.21,315.21,308.71,312.28,314,314.1,315.67,316.96,316.94,316.53,315.16,316.86,314.2,312.61,308.78,314.86,316.34,315.29,315.27,310.34,310.49,310.49,310.81,312.54,311.66,313.82,310.56,312.94,315.49,313.79,312.43,312.56,309.6,312.01,310.24,306.13,308.67,308.01,307.75,303.06,301.23,304.28,305.04,300.89,300.06,295.52,298.9,297.78,299.4,294.19,289.27,288.13,296.52,298.64,298.98,298.98,300.3,300.53,308.07,309.97,309.62,312.77,316.45,318.98,319.81,323.66,322.89,320.84,324.2,322.86,325.43,325.83,324.24,324.11,327.43,328.39,327.05,329.71,334.52,333.24,336.05,336.68,336.14,338.11,340.7,336.49,336.24,333.99,337.6,338.18,339.44,339.44,341.51,341.57,343.53,344.28,345.18,345.63,343.08,344.47,335.36,336.36,335.49,330.06,335.84,337.53,343.11,341.16,337.01,340.67,340.67,339.41,334.53,334.2,334.17,334.01,337.94,340.61,339.88,339.88,339.88,342.34,340.82,339.86,342.62,344.07,341.34,342.62,343.93,342.18,338.72,338.07,341.06,340.6,336.48,336.64,336.7,337.41,332.29,337.81,340.18,345.21,351.39,350.8,350.18,352.34,352.14,351.01,351.93,354.22,353.62,351.77,349.35,350.09,347.05,348.56,347.59,348.69,348.62,351.13,350.26,349.1,346.61,348.21,351.89,350.57,350.57,348.52,346.84,344.81,347.77,346.09,344.54,343,346.9,347.48,352.67,352.66,350,349.91,351.7,348.99,348.4,347.53,348.2,350.76,353.09,355.13,354.35,352.7,354.79,354.6,354.52,350.59,351.73,347.88,349.31,350.3,352.32,348.07,346.26,348.67,350.75,351.72,350.65,344.28,342.52,343.77,349.21,334,335.05,342.91,341.59,346.06,344.84,343.44,336.85,333.4,332.63,325.92,313.86,328.71,327.07,326.23,326.23,331.44,331.44],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,103.03,103.5,103.5,105.36,105.48,107.81,106.06,105.59,104.78,106.88,106.29,108.16,105.24,105.24,104.9,106.06,107.93,106.41,106.41,105.71,104.2,104.2,106.76,110.14,108.39,109.44,111.89,115.5,115.97,120.28,117.95,117.25,114.92,114.92,113.87,115.62,114.57,118.41,120.28,120.51,124.24,124.24,124.24,125.17,125.87,123.08,125.17,125.17,124.24,127.27,122.84,116.55,118.18,112.94,111.66,115.62,117.48,116.32,118.65,117.95,117.02,110.72,107.23,108.86,108.86,111.19,109.79,115.03,113.75,111.89,111.89,114.69,118.88,117.25,113.75,114.57,108.97,110.96,110.84,113.4,112.94,115.38,118.18,118.41,119.58,118.65,117.72,120.75,118.88,117.25,115.15,116.08,114.22,113.87,114.22,115.97,116.08,114.69,117.02,116.2,119.81,121.21,122.14,122.14,125.17,124.94,125.87,125.87,129.14,129.14,130.3,130.3,132.63,132.63,129.6,131.47,128.9,129.6,128.9,127.51,129.84,126.34,130.54,128.44,130.07,130.07,133.1,134.97,133.8,132.87,131.47,133.1,130.77,130.77,131.7,132.17,135.9,134.03,137.06,138.23,141.26,141.03,146.39,149.18,151.05,151.52,151.52,157.34,161.31,156.64,159.67,157.11,154.55,153.38,158.51,158.74,155.24,156.88,160.84,160.61,164.57,165.73,165.97,165.03,165.5,166.2,165.97,170.16,164.1,155.71,159.44,150.58,153.85,152.68,158.51,152.68,149.18,149.42,154.55,149.65,150.12,143.12,151.75,151.75,154.08,154.78,156.18,156.64,158.97,158.51,158.74,159.44,158.28,157.58,159.67,159.91,160.14,158.74,162.94,167.13,166.43,169.23,172.03,174.13,176.46,179.02,179.95,185.78,184.62,188.11,193.71,193.71,201.17,201.17,192.07,193.94,193.24,193.24,193.24,193.24,193.24,193.24,193.24,206.76,207.69,206.29,200.7,196.27,194.64,188.58,184.15,189.28,197.44,190.68,190.44,183.45,182.75,186.01,191.61,198.83,194.41,196.74,194.64,192.07,193.94,192.07,191.14,191.84,194.41,191.14,192.31,193.47,191.38,198.14,202.33,197.44,198.37,193.71,192.54,192.07,179.02,180.42,184.38,181.59,180.65,177.16,183.45,183.45,181.35,179.02,177.16,176.46,179.95,186.95,186.95,179.49,178.79,178.79,172.49,175.06,178.32,178.32,178.55,181.12,179.72,184.85,182.28,179.25,169.93,169.23,173.43,169.46,173.43,172.73,175.29,170.86,165.73,166.2,168.76,176.69,175.99,175.52,170.4,171.33,173.43,168.3,163.64,163.64,165.73,172.26,171.1,173.66,181.12,180.89,180.89,180.89,178.32,175.99,179.25,176.92,180.19,180.65,183.45,179.02,179.02,180.42,182.52,192.07,192.77,194.64,194.17,197.9,209.79,211.42,208.86,209.32,209.56,208.86,206.06,206.53,193.71,195.8,189.74,187.18,187.18,189.51,189.51,190.68,187.41,193.24,187.18,187.88,187.41,189.28,195.8,196.27,195.8,193.01,197.2,204.9,196.74,196.74,191.38,192.07,201.63,203.03,196.97,196.97,193.71,193.24,193.47,193.47,194.64,194.41,200,200.7,199.07,197.2,202.8,202.1,204.9,207.69,207.69,222.14,220.51,221.91,220.28,220.98,221.45,217.72,213.05,209.32,212.12,212.12,211.89,206.06,207.93,206.06,206.06,201.17,202.8,195.8,196.04,204.66,206.29,208.62,197.67,196.5,198.6,194.64,199.77,195.1,200.7,198.14,200.93,198.83,204.2,203.5,202.33,199.53,206.99,208.16,206.53,208.16,210.49,204.9,190.44,194.87,187.65,193.71,200.7,200.23,201.17,199.53,193.94,194.17,185.08,188.11,186.01,181.82,175.06,175.76,176.92,176.92,174.13,173.66,174.13,182.75,186.01,189.04,190.68,194.64,192.07,193.01,192.77,193.47,187.88,189.28,186.48,183.68,176.92,178.32,178.55,175.06,173.66,181.12,179.95,181.82,183.68,184.38,178.79,178.79,178.79,178.79,174.83,170.4,171.79,167.13,167.13,163.17,163.87,165.97,165.97,163.87,160.84,168.76,163.87,162.47,164.1,160.14,165.03,163.17,161.07,155.48,150.82,156.18,155.71,158.97,158.97,159.21,169.23,164.34,163.4,165.03,169.93,169.93,173.66,167.6,164.1,167.37,163.4,162.7,157.34,158.74,161.54,161.54,165.27,165.03,167.6,166.67,162.24,164.34,160.84,158.97,153.85,155.71,152.68,151.28,154.31,152.68,144.06,144.99,142.42,140.56,136.6,139.86,140.79,140.79,140.09,143.59,141.03,141.03,141.26,134.5,135.9,136.83,138,148.25,152.21,151.75,144.76,149.18,151.05,151.28,150.58,156.18,155.24,155.71,164.34,173.89,167.37,171.1,176.92,172.26,176.92,176.92,176.92,176.92,178.79,171.33,172.73,176.92,177.62,180.42,172.03,174.13,171.79,176.46,178.79,178.79,175.76,175.29,171.79,163.17,163.17,163.4,162.47,158.74,158.74,155.48,155.24,157.81,155.71,156.88,158.74,158.04,158.51,164.34,176.92,177.39,169.93,169.46,171.1,168.53,172.96,178.55,178.09,186.25,182.75,184.15,181.59,181.35,183.22,182.75,182.05,185.78,187.41,186.95,184.62,190.68,187.65,188.81,182.98,186.95,183.22,186.48,184.15,184.15,188.11,187.41,187.41,186.25,187.18,177.16,173.43,171.33,173.89,173.66,167.6,166.9,165.27,163.87,160.61,158.51,157.58,155.94,153.61,154.08,153.61,152.21,155.24,151.75,151.75,151.75,152.45,155.71,156.64,153.15,148.02,147.09,148.48,147.79,156.64,156.88,153.61,155.94,155.48,160.61,163.64,162,163.17,166.43,161.07,163.64,159.44,157.11,162.7,169.93,175.99,174.13,177.62,177.39,173.89,174.13,179.02,182.75,183.68,180.89,184.62,186.01,179.49,183.92,179.25,181.12,177.39,175.76,167.83,170.86,168.53,170.86,173.66,173.66,179.25,179.25,178.09,175.06,178.09,176.69,172.03,173.43,167.37,170.16,170.86,170.86,180.42,180.89,179.49,186.48,193.47,190.91,196.5,193.71,192.54,192.54,192.54,185.31,185.08,186.95,192.77,191.61,193.01,194.41,190.91,194.17,189.74,191.61,191.14,185.31,185.31,187.18,187.18,188.58,188.58,184.15,186.48,187.65,189.28,192.07,188.81,180.42,180.65,184.38,181.12,186.48,193.24,193.24,193.47,189.98,191.14,193.71,197.44,198.37,194.64,194.87,191.84,189.51,193.94,194.41,194.41,198.6,199.3,198.83,192.77,188.58,190.44,190.44,191.84,192.77,193.01,188.58,187.65,183.45,181.12,183.68,187.88,188.11,188.11,187.88,194.41,204.9,206.53,216.32,216.78,218.18,221.45,220.51,218.65,218.65,220.98,223.78,219.35,219.35,220.75,220.28,219.81,219.11,227.04,230.77,230.54,234.27,234.27,228.9,231.24,230.77,232.87,231.47,235.43,230.07,230.07,230.07,224.48,228.21,219.11,217.95,220.75,226.34,227.74,234.27,231.47,230.3,232.63,233.1,237.76,243.59,244.76,237.76,241.26,242.42,240.09,231.93,228.44,220.51,216.32,204.9,214.69,216.32,219.81,221.21,215.85,215.85,207.69,199.3,193.01,192.31,187.88,187.41,170.4,160.84,174.36,161.77,183.45,196.97,188.11,194.17,195.1,194.17,182.75,186.48,185.55,193.71,200,196.97,198.14,196.04,189.74,191.84,191.84,189.51,196.04,191.14,189.51,195.57,192.54,189.74,192.54,194.41,195.1,195.1,195.1,188.81,188.81,192.07,192.07,198.14,196.97,199.77,194.87,187.88,190.91,189.04,192.77,196.04,194.41,189.51,189.74,190.91,189.74,195.57,189.98,194.87,194.17,206.76,204.43,210.72,212.12,209.32,211.66,206.29,198.6,191.14,199.07,202.33,200.93,199.07,197.9,196.04,200.47,196.5,197.2,194.87,198.37,198.83,196.74,199.07,200.47,197.67,195.1,193.47,193.01,193.47,193.24,193.47,192.77,193.24,191.61,196.04,193.94,192.07,195.1,193.01,193.71,193.94,198.83,193.01,190.68,190.21,188.11,189.04,187.88,189.74,189.51,188.81,188.11,186.95,186.95,182.05,174.83,167.37,173.66,175.99,179.49,183.68,184.38,181.35,175.06,175.29,175.99,183.45,183.45,182.75,185.08,180.19,178.55,182.75,186.48,190.91,189.98,191.61,195.1,196.97,189.51,194.87,196.5,193.24,192.31,195.8,195.8,195.8,195.8,193.94,193.47,194.41,193.24,193.24,199.3,205.59,201.63,203.03,198.83,202.1,198.6,195.34,194.17,195.57,193.94,192.54,193.24,190.44,186.25,185.55,189.74,193.94,200.7,201.17,200.47,201.63,202.8,205.36,209.09,228.44,228.67,228.44,228.9,225.64,233.1,229.84,226.57,231.7,230.3,227.27,234.27,254.08,259.91,268.07,275.06,268.07,280.89,271.56,269.23,272.73,273.89,273.89,278.55,276.22,270.4,262.24,270.4,275.06,275.06,269.23,270.4,276.22,276.22,293.71,304.2,305.36,313.52,321.68,310.02,300.7,310.02,304.2,297.2,303.03,304.2,304.2,306.53,299.53,314.69,300.7,299.53,286.71,285.55,291.38,303.03,303.03,291.38,297.2,291.38,292.54,293.71,293.71,293.71,307.69,308.86,303.03,293.71,310.02,318.18,322.84,317.02,346.15,329.84,329.84,336.83,342.66,331,326.34,315.85,318.18,310.02,319.35,326.34,318.18,327.51,326.34,331,321.68,321.68,314.69,311.19,310.02,314.69,307.69,313.52,308.86,327.51,328.67,333.33,333.33,334.5,335.66,326.34,320.51,325.17,319.35,320.51,320.51,321.68,322.84,308.86,310.02,308.86,306.53,314.69,303.03,303.03,298.37,306.53,307.69,307.69,300.7,301.86,303.03,286.71,278.55,273.89,276.22,273.89,282.05,282.05,285.55,285.55,278.55,286.71,286.71,292.54,291.38,296.04,299.53,293.71,300.7,299.53,299.53,297.2,285.55,286.71,298.37,296.04,299.53,301.86,294.87,290.21,284.38,284.38,289.04,293.71,299.53,293.71,291.38,297.2,290.21,285.55,286.71,291.38,287.88,283.22,278.55,279.72,286.71,287.88,287.88,283.22,277.39,276.22,272.73,278.55,276.22,272.73,270.4,265.73,265.73,262.24,270.4,279.72,282.05,279.72,275.06,270.4,262.24,245.92,234.27,236.6,236.6,236.6,242.42,238.93,238.93,240.09,244.76,241.26,242.42,241.26,241.26,248.25,251.75,248.25,249.42,247.09,243.59,247.09,240.09,244.76,248.25,250.58,250.58,242.42,249.42,249.42,249.42,249.42,245.92,242.42,243.59,241.26,233.1,240.09,233.1,233.1,228.21,224.94,223.08,219.11,219.11,213.29,214.45,218.65,229.37,226.34,227.74,228.21,224.48,229.6,233.1,237.76,236.6,248.25,240.09,248.25,250.58,245.92,247.09,249.42,250.58,254.08,252.91,250.58,248.25,258.74,261.07,257.58,256.41,259.91,278.55,277.39,278.55,273.89,269.23,270.4,265.73,271.56,279.72,275.06,276.22,283.22,279.72,287.88,280.89,283.22,282.05,287.88,289.04,284.38,280.89,290.21,296.04,297.2,298.37,293.71,297.2,296.04,305.36,305.36,305.36,299.53,292.54,291.38,296.04,290.21,298.37,299.53,301.86,299.53,296.04,294.87,296.04,291.38,277.39,277.39,275.06,275.06,264.57,280.89,280.89,280.89,280.89,289.04,290.21,286.71,286.71,286.71,301.86,307.69,308.86,296.04,304.2,310.02,306.53,306.53,306.53,306.53,285.55,286.71,286.71,286.71,291.38,300.7,300.7,278.55,275.06,275.06,275.06,275.06,270.4,270.4,270.4,270.4,289.04,289.04,287.88,287.88,280.89,275.06,275.06,279.72,282.05,275.06,270.4,272.73,271.56,263.4,264.57,261.07,259.91,258.74,263.4,256.41,251.75,254.08,262.24,262.24,263.4,257.58,251.75,258.74,252.91,255.24,262.24,257.58,256.41,255.24,255.24,250.58,250.58,256.41,257.58,254.08,262.24,257.58,262.24,264.57,258.74,262.24,263.4,252.91,251.75,240.09,247.09,249.42,251.75,251.75,249.42,249.42,249.42,242.42,247.09,245.92,241.26,230.77,231,228.21,227.04,224.71,220.28,221.91,214.92,210.26,213.52,221.45,222.14,219.11,212.12,203.96,207.69,215.62,214.69,218.88,220.98,218.41,217.48,219.11,219.11,230.07,235.43,233.1,237.76,238.93,233.1,233.1,234.27,233.1,231.7,228.21,226.34,224.94,227.27,227.27,229.6,224.48,221.68,213.99,217.48,217.48,217.48,225.41,226.34,223.08,224.71,221.91,218.18,217.25,219.35,221.68,215.62,217.25,221.91,215.38,213.75,212.35,213.99,210.72,210.72,210.72,210.72,220.98,216.78,214.45,212.59,209.79,205.13,205.13,200.47,194.64,192.31,191.14,189.28,188.34,193.71,193.71,200.93,209.32,209.56,212.59,212.59,210.26,219.11,221.21,222.61,221.91,223.31,216.55,210.26,210.96,213.99,217.95,218.88,209.79,194.41,192.77,195.57,196.97,192.77,196.97,201.63,204.43,207.93,207.69,217.95,211.89,213.52,213.29,204.43,206.06,201.17,198.6,198.6,202.56,198.37,193.71,195.1,198.14,197.44,190.91,188.81,188.81,183.92,183.68,189.98,189.04,191.84,190.68,186.95,182.75,184.15,182.52,181.82,184.62,181.35,179.49,179.49,177.16,174.83,174.83,176.46,176.22,188.81,189.74,193.71,200.47,201.63,203.5,202.33,199.77,200,200.47,198.37,199.3,204.2,204.2,204.2,213.05,213.05,213.29,211.42,206.29,213.05,213.05,214.92,207.69,211.66,221.21,221.21,217.95,211.19,217.72,213.75,216.55,214.45,215.62,212.59,207.69,216.08,212.12,209.79,208.39,208.39,205.36,203.5,209.09,207.23,202.33,199.53,194.17,196.5,189.04,184.38,184.15,195.8,195.1,194.87,202.56,206.29,203.5,199.3,206.06,202.56,206.99,206.53,203.26,196.97,197.2,195.34,207.69,211.42,213.99,210.49,206.76,208.16,206.29,204.2,205.59,204.43,207.69,203.26,199.3,203.73,206.99,208.62,208.62,210.26,209.32,206.76,206.76,206.76,203.5,202.56,201.17,203.26,201.4,210.72,214.22,218.18,226.81,228.9,228.21,227.74,241.26,254.55,254.55,257.11,253.15,257.11,257.11,253.38,253.38,251.75,255.71,269,267.6,278.55,276.92,277.39,277.16,267.6,270.63,268.3,265.73,264.8,264.57,263.4,266.43,270.86,268.53,274.13,274.83,272.03,265.27,260.61,257.11,264.34,269,265.97,275.06,273.19,274.59,273.89,272.49,268.3,265.73,264.34,263.4,289.04,298.37,287.65,291.61,278.55,279.72,279.95,284.15,276.46,276.22,276.22,268.76,267.83,267.83,269.93,267.6,273.19,271.33,271.56,270.4,281.82,271.56,270.16,276.46,278.32,283.92,279.72,277.86,278.32,275.52,276.22,265.03,270.16,272.03,276.22,284.85,285.31,277.39,277.86,275.06,271.56,273.43,272.73,268.07,267.37,267.37,267.37,267.37,267.37,269,280.19,280.65,280.65,278.55,277.86,289.51,290.68,289.28,303.03,303.03,293.01,294.17,289.04,295.57,297.2,279.72,277.62,277.62,271.1,280.42,292.07,293.24,310.02,303.96,297.44,298.37,304.2,307.23,303.03,312.59,308.39,302.8,306.29,307.69,306.06,303.26,298.37,304.66,306.29,303.96,312.12,309.09,305.59,293.47,292.77,292.77,297.2,300.47,305.36,305.83,318.65,326.34,326.34,322.14,327.51,327.51,327.74,327.74,328.44,327.27,329.84,329.84,331.93,318.88,317.95,320.51,317.02,320.28,311.19,317.02,312.59,312.59,307.93,305.36,317.48,329.37,332.4,328.21,329.84,320.28,317.02,314.69,319.11,313.99,309.32,314.45,308.39,321.68,321.68,332.87,332.87,332.87,349.65,346.62,347.09,342.19,352.68,348.72,347.32,364.8,376.22,377.16,358.51,368.3,364.1,364.1,388.11,386.48,379.72,384.38,400.7,388.34,386.25,381.35,377.39,375.76,382.98,373.43,364.8,396.27,395.8,394.87,411.66,422.38,415.38,426.57,432.4,434.27,417.72,438.23,426.11,422.38,426.34,426.34,439.16,436.83,438.69,417.48,416.55,424.94,403.96,400,398.6,419.11,397.67,414.45,410.02,406.06,406.06,404.66,403.73,403.73,418.65,414.92,408.86,419.35,428.44,431.93,431.93,449.88,442.66,443.12,447.55,460.84,466.2,462.94,469.7,472.03,472.03,456.18,441.03,452.68,450.58,451.52,451.52,483.68,484.85,495.34,501.17,517.48,515.15,519.81,546.62,544.29,553.61,545.45,519.81,524.48,552.45,551.28,551.28,548.95,540.79,550.12,536.13,550.12,544.29,555.94,557.11,561.77,543.12,536.13,543.12,513.99,495.34,488.34,477.86,477.86,486.01,442.89,447.09,455.94,440.33,453.61,450.58,403.73,363.87,381.59,394.64,380.89,399.77,412.59,424.01,435.2,435.2,465.5,451.98,465.5,448.95,445.45,432.4,418.65,407.93,417.95,395.57,404.9,405.59,392.31,360.84,371.56,364.57,365.97,362.47,366.43,393.47,379.49,379.49,379.49,379.49,356.18,366.2,377.62,381.12,385.31,421.68,428.44,406.99,406.99,394.17,394.17,405.83,431,414.92,414.92,435.2,433.57,433.57,449.65,439.86,456.88,436.6,444.99,437.76,456.88,462,468.53,456.88,443.59,454.55,434.27,424.71,452.21,450.35,456.41,456.41,467.37,448.95,433.1,426.34,403.26,415.38,400.23,397.67,397.67,393.47,411.89,412.59,412.82,392.31,375.52,372.73,370.16,384.38,391.61,403.26,389.51,393.71,397.2,400.47,410.49,409.09,417.95,428.9,427.74,407.93,392.77,395.34,392.77,392.77,396.5,406.76,405.36,405.36,399.07,424.01,465.73,454.55,453.85,477.86,474.36,452.91,454.55,462,489.51,500,494.17,508.16,525.64,511.66,515.15,515.15,515.15,515.15,515.15,464.34,444.99,445.45,463.4,474.36,473.19,461.77,465.5,463.64,486.01,489.51,494.17,489.51,509.32,494.17,488.34,477.86,467.37,473.19,464.34,443.36,443.36,433.8,450.12,448.48,448.48,438,437.76,463.64,465.5,476.69,480.19,473.19,479.02,489.51,502.33,493.01,484.85,498.83,482.52,464.57,444.52,459.21,461.31,453.61,424.71,384.15,395.1,384.62,427.04,421.45,420.05,420.98,405.59,407.93,407.93,411.66,405.13,421.91,415.62,429.84,424.24,421.45,413.75,413.75,433.57,433.57,433.57,444.76,443.59,443.12,454.55,462.7,480.19,467.37,476.69,464.8,470.86,467.37,458.97,466.2,473.19,472.03,484.85,494.17,476.69,483.68,483.68,506.99,523.31,523.31,533.8,537.3,559.44,548.95,548.95,578.09,580.42,574.59,573.43,599.07,604.9,649.18,666.67,682.98,662,680.65,665.5,650.35,649.18,630.54,631.7,657.34,655.01,692.31,686.48,699.3,695.8,689.98,628.21,627.04,635.2,625.87,627.04,628.21,620.05,610.72,611.89,614.22,637.53,601.4,601.4,614.22,602.56,610.72,597.9,622.38,627.04,648.02,644.52,644.52,623.54,613.05,595.57,571.1,585.08,604.9,609.56,606.06,625.87,627.04,596.74,607.23,611.89,618.88,637.53,645.69,671.33,708.62,715.62,765.73,771.56,811.19,777.39,828.67,828.67,818.18,841.49,833.33,831,784.38,813.52,810.02,839.16,921.91,921.91,921.91,921.91,921.91,921.91,997.67,967.37,959.21,984.85,1054.78,1085.08,1131.7,1116.55,1122.38,1115.38,1188.81,1247.09,1214.45,1300.7,1324.01,1303.03,1445.22,1365.97,1349.65,1382.28,1351.98,1412.59,1442.89,1438.23,1426.57,1305.36,1412.59,1328.67,1310.02,1331,1214.45,1212.12,1209.79,1221.45,1268.07,1235.43,1254.08,1300.7,1286.71,1263.4,1268.07,1344.99,1319.35,1368.3,1317.02,1331,1291.38,1235.43,1284.38,1286.71,1275.06,1351.98,1361.31,1370.63,1370.63,1396.27,1491.84,1517.48,1517.48,1578.09,1622.38,1692.31,1729.6,1762.24,1734.27,1745.92,1720.28,1729.6,1745.92,1762.24,1780.89,1731.93,1724.94,1759.91,1787.88,1715.62,1864.8,1960.37,2006.99,2118.88,1934.73,2114.22,2097.9,1962.7,1955.71,2067.6,2041.96,2004.66,2069.93,2051.28,2051.28,2051.28,2051.28,2083.92,2212.12,2216.78,2342.66,2372.96,2561.77,2473.19,2473.19,2188.81,1979.02,2193.47,2153.85,1948.72,2186.48,2226.11,2167.83,2121.21,2270.4,2261.07,2461.54,2361.31,2347.32,2174.83,2298.37,2319.35,2174.83,2174.83,2034.97,1881.12,2090.91,1934.73,2041.96,2065.27,2135.2,2407.93,2326.34,2393.94,2424.24,2571.1,2648.02,2692.31,2629.37,2717.95,2853.15,2850.82,2855.48,2848.48,3011.66,3030.3,3013.99,2997.67,2997.67,3372.96,3372.96,3731.93,3855.48,3930.07,4382.28,4277.39,4606.06,4592.07,4240.09,4289.04,4067.6,4067.6,4522.14,4524.48,4524.48,4783.22,5228.44,5335.66,5438.23,5508.16,5501.17,5501.17,5356.64,4825.17,4454.55,5163.17,4773.89,4897.44,5011.66,5333.33,5552.45,5876.46,6258.74,6442.89,6804.2,5955.71,6109.56,6799.53,6230.77,6125.87,6177.16,5967.37,5097.9,5652.68,5461.54,5130.54,4839.16,5095.57,5081.59,4300.7,4459.21,4853.15,4293.71,4293.71,4111.89,4279.72,4265.73,4473.19,4100.23,4233.1,3613.05,3265.73,3081.59,4004.66,3652.68,3675.99,3888.11,3484.85,3314.69,3310.02,3321.68,3505.83,3713.29,3834.5,3834.5,3874.13,3496.5,3941.72,4032.63,3895.1,3911.42,3934.73,4032.63,3853.15,3902.1,3946.39,3759.91,3720.28,3839.16,4156.18,4179.49,4326.34,4319.35,4223.78,3955.71,3939.39,4100.23,4067.6,4328.67,4354.31,4289.04,4340.33,4340.33,4340.33,4121.21,4114.22,4139.86,4272.73,4291.38,4291.38,4132.87,4016.32,3918.41,3918.41,3741.26,3363.64,3307.69,2941.72,2965.03,2976.69,2850.82,3016.32,2850.82,2976.69,2972.03,3125.87,3466.2,3557.11,3305.36,3431.24,3258.74,3254.08,2946.39,2638.69,2648.02,2825.17,2976.69,2923.08,2834.5,2610.72,2559.44,2666.67,2757.58,2594.41,2529.14,2699.3,2400.93,2454.55,2587.41,2883.45],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,97.15,97.7,92.45,94,93.1,95.35,102.25,103.35,102.55,100.15,100.7,100.15,101.5,101.4,101.8,103.3,102.95,116.01,116.36,116.36,116.56,113.96,111.41,109.65,109.65,112.81,111.86,110.61,110.26,111.76,112.46,114.01,111.61,110.96,110.96,108.75,111.66,108.6,109.85,109.5,114.31,117.86,117.66,119.91,120.96,120.61,123.81,124.01,123.06,121.76,123.06,121.11,122.31,120.31,119.56,115.66,115.16,114.96,116.81,116.81,118.91,118.81,117.46,116.26,118.86,117.26,122.81,123.56,127.91,128.61,128.26,126.96,125.81,125.96,128.56,127.96,130.67,130.27,129.06,131.12,127.66,130.37,132.42,142.22,143.87,143.52,142.57,144.92,144.57,143.27,143.02,141.37,143.17,142.67,138.27,135.97,133.52,133.77,133.77,135.72,135.77,136.37,139.87,136.67,132.92,135.02,134.02,138.22,138.42,141.52,138.92,140.07,139.02,141.07,140.37,144.12,146.67,145.22,144.72,144.22,145.17,135.07,137.47,139.17,140.37,141.52,145.02,147.22,148.87,148.87,153.58,153.93,153.88,156.13,156.13,157.93,162.58,162.33,153.08,156.08,157.78,155.38,152.88,149.37,156.08,154.23,160.13,159.53,158.73,162.58,158.38,161.28,157.43,149.37,145.77,145.77,152.63,150.58,151.08,152.58,156.93,157.33,155.73,159.03,158.68,159.58,159.18,160.08,160.13,158.43,149.57,149.12,151.28,146.47,140.67,141.77,143.22,139.22,139.67,143.02,144.27,142.97,137.52,140.12,146.27,148.47,153.53,148.17,151.98,147.87,152.33,152.33,151.18,151.53,155.48,157.48,158.13,159.93,163.08,163.08,160.43,161.33,164.03,162.33,167.28,171.54,173.04,172.99,173.34,177.24,179.84,179.94,179.64,180.44,174.44,170.99,185.54,189.89,196.75,200.15,201.95,197.9,196.95,198.45,204.9,210.01,208.15,203,202.1,207.55,202.05,208.35,206.65,207.6,207.9,208.1,205.4,203.1,204.35,208.35,221.66,222.01,221.81,218.66,216.36,219.86,220.56,217.61,224.01,228.11,229.11,226.91,231.02,230.92,238.32,247.12,245.82,245.82,248.52,240.37,239.77,218.81,212.06,210.06,199.6,206.15,208,216.11,216.16,215.16,209.4,210.36,211.31,212.11,218.66,220.01,228.86,222.21,220.71,220.71,211.36,212.51,209.15,205.7,218.46,225.01,234.52,229.11,227.86,214.96,216.66,214.21,214.16,214.16,214.71,221.41,220.06,213.86,214.51,219.86,215.51,215.16,218.46,216.56,208.45,218.71,212.56,204.2,197.1,219.51,210.16,200.1,202.15,211.06,213.26,217.36,217.61,221.16,221.16,224.61,222.81,221.36,232.77,240.02,243.02,244.17,238.22,245.67,260.28,268.83,269.99,276.24,273.09,297,297.3,299.05,294.35,303.05,300.85,305.9,305.5,294.75,271.19,277.94,262.13,257.58,260.83,260.83,250.43,257.88,267.08,249.32,242.42,239.92,252.53,252.53,263.08,261.28,258.38,261.43,270.19,257.23,253.23,245.22,235.67,238.12,250.83,237.72,230.02,234.07,229.56,233.22,238.02,242.52,242.97,255.18,263.43,259.23,265.13,270.19,282.64,273.64,267.08,277.54,295.3,300,307.6,306.9,306.9,313.26,313.01,288.09,293.85,295.65,297.2,297.25,298.3,307.1,307.1,302.9,300.4,296.05,291.3,292.4,296.4,294.9,297.35,285.64,265.93,273.09,261.43,265.83,262.33,272.54,257.53,257.53,264.33,266.28,271.69,278.84,271.04,277.39,281.89,280.89,284.94,287.39,281.24,275.24,271.59,265.98,267.08,268.93,269.93,265.18,264.08,261.58,267.13,264.18,263.48,265.33,267.08,261.43,256.98,256.83,253.23,237.57,235.62,235.67,240.47,249.82,251.33,248.62,253.63,260.48,261.83,259.28,263.93,262.73,262.73,259.78,247.82,223.36,224.41,224.61,218.11,208.8,218.21,221.61,218.01,226.76,225.41,230.42,223.81,225.91,223.31,221.86,225.06,226.26,225.86,228.91,225.86,220.91,218.01,215.46,211.46,208.15,209.95,212.46,211.81,216.16,211.86,206.6,202.35,198.9,193.5,177.24,183.99,177.09,173.39,180.14,188.69,200.7,201.7,199.7,199.1,204.75,202.3,195.65,187.29,189.34,190.25,199.65,197.3,184.24,180.69,181.99,181.99,182.09,182.94,185.09,193.65,189.64,192.9,200.25,184.49,184.49,188.44,176.64,174.09,176.14,180.24,175.19,171.09,169.48,170.64,157.13,156.48,151.68,145.17,145.17,154.53,159.73,157.93,158.73,163.83,155.08,163.58,170.09,168.78,177.29,179.64,180.14,173.44,170.04,167.98,169.48,178.89,178.89,169.43,171.29,183.04,194.9,190.5,187.04,191.3,191.2,198.1,197.45,196.95,207.7,197,193,193,202.1,208.5,211.26,210.06,210.06,209.9,211.16,207.75,212.96,213.86,214.91,206.7,204.5,208,205.4,200.05,189.74,189.24,193.35,195.25,196.35,194.25,192.15,197.8,198.15,201.95,200.75,220.06,208.2,202.85,201.7,196.25,196.8,206.75,211.36,212.31,219.61,214.56,216.71,214.61,208.7,210.96,211.51,210.16,209.2,213.91,215.86,217.11,217.11,217.11,213.96,215.26,213.86,210.61,210.66,210.41,209.6,212.91,216.76,210.76,201.4,198.85,196.45,194.8,186.99,192.65,192.15,186.64,180.39,173.19,178.29,173.74,169.18,170.09,170.09,164.78,166.53,166.68,163.13,163.53,172.54,166.78,167.43,170.04,174.79,174.29,164.88,166.98,163.38,162.23,171.54,169.78,170.84,166.33,166.03,163.48,185.29,190.45,193.05,200.65,198.1,198.05,198.05,197.2,202.15,206.85,214.61,217.51,222.66,222.11,215.41,216.96,223.46,227.71,236.07,234.87,240.07,238.97,237.57,234.22,237.42,224.56,218.11,220.51,209.8,213.21,208.85,213.26,207.7,210.76,220.96,210.31,211.31,217.86,225.16,221.26,220.96,224.01,214.91,217.26,212.31,215.86,223.46,226.46,226.46,225.06,234.17,245.27,244.97,245.77,247.07,252.53,252.33,252.63,250.88,254.33,252.53,249.22,245.92,248.12,242.67,247.47,243.12,216.16,214.36,211.61,210.01,217.41,222.86,220.91,213.31,214.51,216.51,225.61,224.41,232.42,225.91,227.61,217.46,226.21,223.41,223.41,235.62,240.27,243.57,240.67,239.52,237.87,242.02,248.07,243.52,238.52,242.12,236.07,231.42,234.62,231.62,234.12,238.67,239.22,233.02,227.96,227.86,229.46,237.72,233.72,240.92,240.92,237.67,232.07,226.26,231.62,233.22,239.77,232.37,237.42,246.42,254.98,256.13,264.83,265.13,265.33,272.79,275.44,277.14,277.24,277.24,275.69,270.29,266.18,269.03,277.09,272.79,267.98,291.5,287.74,286.69,283.49,287.39,287.74,280.99,288.54,288.44,288.44,295,296,296.15,288.94,277.19,282.49,276.64,275.29,265.58,269.03,277.64,283.99,293.55,284.54,286.79,286.39,296.5,296.8,292.65,292.65,288.89,300.1,295.15,285.09,275.19,260.63,261.98,253.03,262.93,273.09,259.13,276.59,268.73,257.48,229.96,239.42,218.71,194.15,215.06,172.44,186.99,173.54,181.54,180.64,191.35,216.46,212.61,224.06,217.51,222.71,210.41,199.55,205.55,206.2,231.97,232.82,241.57,230.77,230.77,230.97,238.22,232.27,227.76,228.61,217.11,207.15,219.66,218.96,220.91,226.51,226.66,249.27,239.57,225.41,222.41,227.16,230.52,233.07,241.37,241.12,228.56,217.76,228.76,222.16,229.71,225.71,233.32,226.21,224.81,224.81,229.11,247.37,232.47,239.67,231.82,234.22,244.72,256.23,268.73,268.63,265.88,262.48,242.72,243.57,246.32,255.23,254.93,252.53,254.28,255.88,249.32,241.57,246.07,242.57,245.87,257.73,248.62,249.27,249.27,254.73,245.57,248.67,250.03,253.63,247.42,248.67,252.68,250.63,247.47,256.18,257.73,258.38,263.33,250.23,258.08,250.58,252.08,253.83,250.43,252.08,256.63,255.38,243.62,243.87,245.87,238.92,242.52,230.82,228.11,226.21,222.11,220.36,215.06,213.41,218.91,225.61,224.91,223.21,228.56,227.66,228.91,239.27,231.77,232.52,232.52,225.26,225.86,224.46,230.57,245.27,245.37,251.18,255.03,253.83,245.87,248.62,249.37,247.47,245.82,248.72,253.68,234.92,239.72,232.87,238.12,236.72,242.17,249.62,249.57,253.53,259.38,258.28,259.83,258.18,263.28,267.78,266.68,272.04,264.38,260.83,259.93,250.13,252.53,251.83,248.67,255.53,259.93,273.04,275.94,279.94,277.19,281.94,281.39,289.79,309.45,310.11,303.85,309.3,307.15,321.06,319.91,317.31,317.31,321.31,320.61,335.57,345.72,349.67,366.88,363.23,366.13,357.23,356.58,352.83,357.88,365.93,365.13,361.48,357.48,357.53,352.38,349.92,353.08,353.08,353.48,351.23,359.78,376.09,370.44,386.49,385.74,395.75,387.29,393.55,397.5,399.75,406.7,403.8,403.8,427.71,417.71,425.26,411.61,406.6,397.75,375.64,392.15,391.55,402.35,408.3,395.75,406.45,405.7,420.26,416.81,411.96,432.62,440.27,440.27,438.92,430.47,442.92,455.03,431.62,441.37,462.83,440.82,457.88,474.04,455.68,445.77,421.86,444.87,425.46,446.72,427.26,446.77,439.07,444.47,457.38,474.04,449.32,452.78,456.63,427.21,415.21,420.66,440.17,433.17,432.92,441.27,462.28,462.28,468.98,467.68,470.04,476.69,476.74,478.19,460.98,453.58,451.58,453.53,442.27,437.62,447.67,423.76,430.37,439.42,447.52,430.37,440.52,430.57,425.31,422.26,425.96,424.21,430.12,404.45,403.6,384.19,386.14,398.7,402.15,394.6,399.85,405.85,403.8,414.71,406.35,411.41,419.86,420.91,420.91,420.96,421.91,410.36,419.01,420.41,402.85,393.5,396.6,396.9,402.65,411.11,402.65,403.4,384.94,385.54,388.49,395.3,403.1,410.36,417.11,414.86,425.11,400.75,401.85,401.85,405.6,391.3,385.74,393.9,398,392.45,392.65,384.79,375.24,373.09,377.14,386.14,377.84,379.89,381.69,371.29,377.94,385.59,388.09,388.39,404.5,410.11,407.65,410.21,401.25,379.74,375.34,351.43,354.78,354.83,354.08,353.28,351.58,351.33,358.88,360.08,370.39,364.03,370.19,365.98,368.68,368.78,370.14,369.23,369.23,368.38,361.53,364.53,367.68,371.94,367.63,369.28,373.34,371.69,362.03,360.88,370.04,370.39,370.44,376.09,365.68,358.38,355.08,355.13,353.28,352.68,349.87,352.88,350.78,346.27,333.77,332.07,339.17,338.57,336.47,338.02,341.52,343.37,337.72,343.97,344.87,341.37,348.07,345.67,353.68,353.98,356.43,361.38,364.78,372.99,378.14,367.23,372.94,386.69,384.09,384.24,377.49,385.29,415.36,419.51,427.26,431.27,431.27,417.31,430.92,420.21,425.96,414.61,408.3,412.46,429.36,430.32,424.86,427.91,421.96,416.66,428.51,413.66,415.21,410.36,453.63,451.93,472.34,472.34,472.39,464.93,481.09,469.68,465.98,478.99,481.94,472.24,478.49,472.49,469.68,471.24,475.79,478.34,487.04,487.04,464.58,450.23,425.56,409.85,414.96,403.8,410.06,393.8,396.55,411.56,407.45,422.76,410.06,406.05,404.55,420.81,440.82,455.33,449.02,449.52,480.24,480.54,468.88,454.23,454.23,453.08,436.77,444.37,450.73,444.52,431.52,466.73,446.12,409.75,378.69,385.99,397.4,378.79,364.28,347.17,365.73,398.55,402.8,397.25,391.95,395.8,378.44,391.25,390.7,399.5,410.46,396,389.64,381.09,388.54,373.24,369.08,366.58,360.88,360.33,359.98,362.08,350.83,350.83,355.93,363.83,366.18,354.78,347.22,350.78,335.57,332.52,351.08,341.12,353.18,356.48,368.28,356.63,351.93,339.82,344.72,334.97,338.72,359.78,352.53,372.59,355.43,347.17,344.67,348.12,333.27,339.52,353.18,366.78,366.78,369.38,367.93,377.04,349.87,352.43,353.98,343.17,330.27,313.26,294.35,293.65,295.75,275.19,278.89,278.89,284.14,281.84,281.24,292.35,294.05,289.44,280.24,276.54,268.38,268.38,283.79,286.99,294.4,295.85,289.19,296.05,294.45,296.9,307.8,302.4,312.16,316.66,318.36,306.6,300.9,298.45,309.6,310.51,309.45,312.86,312.51,321.41,324.41,312.46,307.4,295.9,307.15,311.76,325.36,323.66,319.46,308.25,315.06,302.7,291.7,289.44,291.7,306.15,288.29,285.19,281.64,282.79,286.69,281.79,281.79,276.29,275.14,277.09,287.34,289.84,268.23,265.68,263.58,264.38,260.63,254.13,250.63,248.42,250.63,244.52,253.03,255.13,250.18,250.63,258.73,269.93,273.79,273.24,264.68,257.03,268.68,263.88,274.44,263.73,267.63,262.88,265.28,268.63,280.39,281.34,279.49,277.39,261.18,270.34,270.64,274.44,267.38,267.53,280.94,282.94,287.59,279.99,301.5,312.76,309.05,315.66,294.5,293.85,293.05,285.94,293.25,294.8,294.8,292.2,278.89,275.74,288.39,277.59,273.54,270.34,268.53,269.23,276.14,274.49,276.89,276.34,273.09,260.33,260.48,258.73,253.53,256.08,247.27,251.13,251.13,250.23,245.72,253.38,250.03,250.03,251.98,271.14,273.69,283.99,281.94,286.19,290.45,286.49,284.79,284.79,284.39,282.69,281.94,292.45,309.25,306.45,307.85,314.16,319.51,308.7,301.65,313.16,316.01,312.21,300.05,310.81,301.4,301.05,299.25,300.75,310.51,309.35,300.4,295.2,295.2,288.14,285.04,293.9,291.05,289.64,289.24,286.84,282.29,284.04,284.29,277.94,284.59,278.14,274.79,269.63,271.49,270.79,282.99,283.44,288.34,293.3,291,306.85,305.95,299.1,296.55,317.86,315.61,301.85,298.2,286.49,285.24,292.95,292.95,316.51,318.01,309.95,315.16,313.31,312.86,309.8,303.4,307.45,305.8,297.7,290.85,305.25,309.65,321.96,311.91,309.65,304.7,302.7,306.3,304.5,304.8,300.1,308.2,304.75,323.36,318.81,324.76,338.02,341.02,331.32,330.22,332.82,348.22,369.83,369.83,358.63,341.17,345.62,346.02,339.02,337.87,335.47,326.76,327.31,337.42,339.52,345.77,344.27,338.47,338.47,334.67,329.16,331.42,326.56,327.41,334.12,335.52,321.81,315.71,319.66,319.66,310.46,306.3,303.4,312.56,318.16,319.11,322.81,320.56,325.96,324.86,324.96,323.61,328.41,327.56,328.56,337.07,355.53,356.18,357.13,353.98,341.02,346.07,349.72,347.07,338.42,333.67,327.36,322.01,341.57,326.81,321.26,317.96,318.11,319.96,317.21,326.11,318.61,318.76,326.71,333.57,340.62,349.87,352.13,352.13,351.63,352.23,349.52,351.08,350.33,351.73,354.43,359.13,349.57,352.68,353.73,348.57,339.67,344.57,343.07,339.87,341.22,326.16,340.32,339.97,339.32,340.72,345.42,349.97,347.57,345.52,351.23,348.92,346.22,345.57,345.17,345.87,337.82,336.27,334.57,340.52,332.67,322.81,328.41,330.52,334.52,347.17,352.38,363.08,364.78,364.18,361.58,368.03,376.99,374.09,386.04,385.89,383.54,387.99,393.3,383.74,385.69,385.69,384.54,387.74,380.79,383.64,380.79,379.84,371.64,368.63,365.83,368.43,374.99,389.14,391,399.15,411.16,407.25,408,411.06,393.65,427.61,432.67,432.67,435.52,433.52,430.22,426.91,411.91,411.51,413.76,417.46,424.96,416.86,412.11,417.16,412.16,412.16,423.26,416.61,424.31,437.77,446.42,437.87,440.62,446.22,440.47,445.57,431.02,428.96,428.26,432.62,435.12,423.21,426.06,424.61,428.01,428.71,407.85,409.35,408.35,397.7,397.7,403.75,407.65,429.76,430.22,447.52,459.48,448.77,453.28,475.99,479.09,472.59,478.04,495.15,488.34,472.79,487.34,471.04,457.38,466.48,469.13,470.24,481.49,549.52,551.33,585.94,594.3,596.55,589.74,589.74,621.81,614.06,640.37,620.76,618.21,615.06,613.46,611.31,637.87,612.91,607.15,609.15,581.94,559.93,534.12,545.87,562.58,559.18,558.18,574.49,572.09,565.08,548.77,561.93,573.79,600.95,596.35,596.9,589.34,606.5,615.31,624.36,639.37,639.77,626.76,645.32,637.82,631.72,631.67,647.77,647.77,663.68,658.23,631.77,625.31,641.17,633.52,668.88,650.68,655.03,674.44,675.69,704.1,716.06,707.15,739.52,767.63,767.63,721.31,698.05,695.4,705.95,712.16,661.48,657.98,657.93,663.28,684.44,684.44,658.33,653.78,656.03,682.29,651.48,668.08,654.68,637.77,597.8,587.54,571.59,576.69,571.54,551.68,537.52,547.32,539.52,513.06,549.37,507.8,463.73,452.33,445.22,434.22,460.58,465.63,473.44,487.44,502.3,535.02,540.22,543.42,540.22,541.92,521.56,514.51,494.8,489.54,474.54,478.09,481.44,481.44,443.12,446.67,447.17,432.12,431.57,434.47,453.48,436.27,456.33,436.12,443.87,436.97,446.47,454.73,468.08,470.24,479.09,549.67,537.77,518.81,501.8,499.5,509.35,511.51,514.81,512.96,508.75,528.71,534.87,541.97,521.86,546.47,560.53,556.03,545.67,539.37,525.51,534.52,539.82,532.22,541.17,520.66,498.5,498.9,508.9,527.71,559.43,567.33,559.78,543.52,520.76,499.85,496.15,481.94,487.79,488.89,492.1,514.06,513.46,522.66,509.25,491.25,491.25,489.99,493,499.45,516.26,504.6,506.1,514.36,490.75,510.56,491.45,512.76,541.57,543.27,519.76,435.67,450.83,448.82,446.62,446.62,449.32,443.37,426.76,421.01,436.87,449.57,496.55,509.8,497.3,497.3,496.95,475.54,487.04,516.21,513.26,529.01,529.01,547.17,546.42,524.46,516.21,455.78,441.47,445.27,462.73,456.43,449.82,453.53,468.23,472.94,461.73,479.89,470.64,458.63,478.54,497.85,497.85,534.22,522.06,516.16,494.45,477.29,466.33,488.79,459.33,468.38,452.93,456.23,471.94,446.57,465.03,435.62,445.47,478.44,474.64,504.2,515.81,508.85,510.56,515.26,473.84,484.94,471.14,460.88,456.03,442.42,434.67,443.77,443.22,371.89,323.76,342.02,327.86,389.54,350.43,347.92,355.28,355.38,346.82,344.17,344.17,333.87,351.23,364.83,387.29,399.1,393,384.59,384.94,389.04,403.8,402.3,402.75,413.31,425.96,429.51,461.68,484.89,476.84,477.49,490.25,493.5,490.75,479.44,474.39,467.08,467.08,482.14,481.14,484.24,472.54,491.15,511.51,516.51,531.72,543.07,555.03,570.99,580.44,581.19,578.29,599.5,602,609.4,609.4,618.31,610.71,639.87,636.57,630.32,624.11,616.56,604.75,609,611.76,611.76,599.9,622.41,611.51,615.86,622.96,593.35,600.85,582.44,566.58,572.24,566.43,546.37,549.42,558.93,556.58,556.53,560.08,573.99,545.97,524.66,539.12,545.57,544.17,559.63,594.75,618.91,639.07,621.66,626.76,604.65,618.06,610.56,586.34,579.24,588.69,582.39,582.79,589.04,610.31,595.35,595.35,592.7,593.9,621.36,657.18,657.63,676.54,700.35,753.23,786.54,789.24,794.5,800.35,844.87,814.06,823.51,832.47,808.95,784.54,786.74,819.91,837.02,911.21,919.21,939.62,955.28,928.91,983.19,962.13,908.45,964.33,935.77,960.18,1013.16,1012.41,1034.37,1011.96,992.85,1034.07,1095.65,1101.05,1110.11,1133.72,1120.61,1119.41,1174.09,1090.7,1188.09,1192.25,1190.2,1267.13,1206.15,1225.11,1185.34,1234.77,1210.36,1143.07,1130.17,1007.35,1037.37,1120.21,1123.21,1151.88,1151.88,1182.99,1202.9,1198.05,1171.39,1133.82,1186.69,1235.22,1262.73,1319.21,1292.95,1206.3,1188.09,1163.13,1128.16,1243.37,1330.27,1383.64,1382.04,1434.12,1434.12,1424.66,1472.59,1463.88,1427.76,1577.89,1561.53,1718.01,1698.6,1635.92,1726.31,1730.22,1691.5,1667.58,1683.99,1814.66,1814.66,1825.91,1946.52,1988.89,1999.25,1946.42,2052.23,2177.49,2180.04,2075.44,2190.1,2098.25,1897.95,1915.41,1974.44,1918.46,1867.18,2052.73,2070.89,2059.33,2059.33,1999.9,2105.8,2087.79,2141.92,2105.9,2091.1,2146.07,2078.84,2062.88,2064.38,1899.35,2004.85,1986.24,1852.43,1947.57,2016.56,2094.5,2027.76,2131.72,2210.11,2309.6,2309.8,2222.46,2115.56,2022.76,1978.64,1911.41,1778.19,1786.99,1609.8,1690.05,1840.17,1832.12,1832.12,1889.74,1888.84,2034.67,2108.6,2104,2133.87,2329.46,2282.29,2287.29,2276.49,2243.22,2248.02,2438.62,2409.8,2484.84,2624.11,2522.71,2593.6,2587.09,2712.41,2883.69,3202.6,3334.62,3234.77,3735.92,3978.64,3834.82,4020.16,3881.99,3625.11,3409.4,3495.45,3661.78,3812.41,3756.88,3756.88,4481.64,4644.37,4619.91,4857.43,5180.09,5323.16,5400.55,4982.49,4322.21,4748.77,4681.79,4461.63,4981.84,4910.51,5442.67,5106.35,5218.56,5672.79,5672.79,6059.93,5261.48,5245.17,6070.84,5664.48,5729.26,5774.34,5163.98,4880.24,4880.24,4926.21,4694.25,4746.37,4960.68,4898.95,4687.34,4918.06,4523.66,4268.13,4246.87,4329.46,4856.53,4799.8,4953.53,4607.05,4503.25,4104.7,3696.85,4375.49,4117.21,4149.57,4465.58,4468.18,4409.55,4390.05,4307.15,4344.77,4558.73,4751.53,4860.73,5061.28,4706.15,4687.89,4874.09,4836.32,4554.43,4667.18,4694.35,4679.29,4666.63,4796.05,4669.53,4782.79,4793.2,5085.49,5085.49,5003.8,5141.42,4889.49,4878.74,4622.46,4640.32,4635.07,4889.95,5081.54,5222.41,5483.54,5362.08,5405.35,5414.11,5272.54,5328.06,5328.21,5489.69,5377.14,5322.46,5230.42,5442.72,5181.79,5147.57,4947.67,4768.33,4572.94,4658.53,4396.4,4526.76,4482.59,4570.64,4284.59,4389.94,4520.76,4646.12,4918.61,4673.69,4425.91,4170.04,4277.64,3978.14,3283.59,3451.73,3667.58,3627.36,4058.53,3994.2,3893.5,3596.9,3563.88,3528.11,3453.93,2974.04,3540.27,3150.53,3007.75,3007.75,3236.37,3236.37],"브로드컴":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.46,97.62,93.21,94.03,95.12,94.34,96.51,97.74,102.54,102.01,102.74,101.7,103.07,102.16,103.33,104.25,104.37,103.41,104.17,104.17,104.39,103.17,102.99,101.21,101.21,102.11,101.39,99.79,101.11,101.33,103.39,102.73,102.41,103.32,103.32,102.55,105.94,106.25,109.41,109.36,113.23,115.93,116.9,117.78,116.36,114.23,116.63,116.83,118.04,118.27,117.9,118.46,117.57,117.68,118.36,117.57,117.94,119.2,120.48,120.48,121.82,122.62,120.57,120.45,122.12,120.77,123.18,124.41,125,124.79,125.54,125.75,127.12,129.6,129.66,128.46,129.36,127.32,126.64,126.68,123.69,124.49,124.17,125.38,125.42,126.51,126.72,125.99,125.37,125.28,125.37,124.32,124.53,124.96,124.83,124.56,119.78,121,121,122.46,122.02,122.32,124.94,124.63,126.68,127.8,126.93,127.74,126.43,126.72,129.09,128.77,127.91,129.66,128.87,130.81,132.45,132.32,135.1,136.86,137.81,132.37,136.08,134.04,136.49,135.44,137.19,137.91,138.11,138.11,137.31,137.12,134.32,145.74,144.41,145.35,145.59,145.98,139.33,138.95,139.1,137.73,136.27,135.27,138.08,137.41,140.35,139.73,140.43,138.99,134.74,138.02,134.01,133.44,131.55,131.55,132.61,134.58,137.2,138.43,137.93,141.09,141.6,143.31,142.58,143.65,145.66,145.11,144.92,144.88,145.61,147.16,143.69,143.36,141.23,142.22,145.07,143.31,142.67,144.54,143.92,142.67,137.82,139.81,143.66,145.26,145.1,141.4,142.78,142.93,146.12,147.11,146.03,140.62,139.28,138.41,140.86,144.33,144.71,144.71,142.6,142.79,141.17,139.77,141.85,141.51,140.99,141.4,143.46,143.04,143.01,139.08,137.64,136.98,134.85,135.85,137.75,139.1,138.87,137.69,137.13,138.56,139.52,140.7,141.09,140.85,143.37,142.42,141.98,141.24,138.92,139.71,139.87,139.85,139.86,141.82,140.75,139.57,144.8,149.57,151.11,148.46,148.58,156.67,158.9,155.35,155.97,152.1,151.71,151.74,150.74,152.08,155.8,155.66,157.39,158.37,157.67,157.67,161.68,162.97,158.83,155.45,159.14,155.49,150.94,149.81,151.1,151.1,148.82,148.84,148.12,150.03,148.49,152.15,151.38,150.99,152.1,149.75,150.21,150.21,147.78,148.37,149.11,147.09,152.88,154.55,154.61,155.52,155.89,153.74,150.49,150.87,151.33,151.33,150.73,152.2,154.48,152.53,150.08,150.53,147.07,141.59,143.6,140.55,137.98,142.02,136.72,134.83,130.6,137.64,135.92,131.45,134.84,139.94,140.77,141.8,144.19,142.51,142.51,142.93,142.35,142.77,145.27,144.83,144.18,141.12,139.31,143.64,141.41,143.69,141.45,141.4,145.31,150.5,149.57,149.21,153.31,145.93,140.25,138.77,140.85,139.46,138.84,141.84,139.92,135.52,134.93,134.93,130.36,135.57,135.69,135.3,131.04,134.41,137.27,137.6,137.09,141.39,142.78,144.14,142.91,139.06,135.77,133.67,130.77,131.12,131.93,133.28,131.36,131.91,130.97,128.97,131.99,135.11,136.76,136.3,139.43,139.35,140.14,138.32,137.71,137.1,135.12,136.87,136.55,137.74,139.44,143.16,143.16,142.97,142.8,144.33,146.77,147.94,148.45,150.88,151.55,147.71,149.34,149.69,150.92,153.71,154.73,151.45,149.41,149.57,148.67,148.7,144.53,144.03,141.49,140.22,138.93,138.59,137.01,137.01,140.51,141.82,141.67,143.46,139.39,120.23,115.92,116.38,119.27,119.54,120.45,120.43,124.09,124.44,129.38,127.79,126.57,128.94,126.98,124.13,123.88,124.71,124.22,126.14,125.66,124.01,121.52,120.86,118.69,118.28,119.49,119.82,118.36,120.53,118.83,117.72,119.67,121.94,122.78,123.1,124.05,125.41,125.41,125.64,126.78,123.66,133.17,137.77,133.15,131.63,134.8,135.32,134.46,137.26,138.44,140.24,142.06,142.83,141.8,140.53,141.11,141.27,142.86,142.06,142.81,142.1,139.84,138.2,140.11,132.74,131.06,133.38,133.11,136.46,135.8,130.56,130.71,130.9,131.15,125.23,127.25,122.04,121.1,126.54,127.96,131.62,126.41,126.02,130.69,134.21,137.56,136.84,128.04,128.73,129.52,135.32,136.05,131.19,130.38,131.69,131.69,131.63,134.73,135.03,134.68,135,135.93,138.6,132.86,132.86,130.11,130.87,136.99,141.33,145.99,147.9,145.91,145.51,142.95,139.65,138.5,140.23,133.87,133.87,142.08,143.63,145.2,145.59,145.15,132.24,133.54,136.26,135.17,141.01,142.87,143.47,143.64,146.86,144.12,146.2,149.34,149.34,147.89,147.45,150.9,153.42,153.23,152.49,155.06,153.59,152.77,155.81,154.59,158.15,154.07,156.92,157.87,159.97,161.08,161.18,161.43,161.43,161.27,162.28,160.86,158.32,159.52,157.46,155.45,157.66,156.17,157.39,158.61,155.37,152.02,151.27,154.06,154.38,155.29,153.56,166.21,168.25,171.38,166.64,169.94,167.56,167.28,170.07,169.46,171.24,172.18,175.09,173.52,174.18,172.92,174.22,174.34,173.75,176.07,177.16,181.52,181.16,182.36,183.53,182.43,182.43,180.36,180.73,179.98,178.54,177.73,179.06,182.31,182.59,180.83,180.77,178.4,175.95,173.71,174.1,174.04,167.98,172.92,174.27,170.22,165.98,156.08,157.65,154.15,148.92,146.54,146.54,145.71,145.5,146.93,144.08,144.96,152.13,152.14,156.19,157.38,160.44,162.31,160.17,161.24,152.26,152.29,159.2,158.88,159.78,156.88,159.86,158.32,161.15,163.59,164.82,171.97,169.1,163.12,163.12,161.84,157.43,157.76,157.17,158.06,163.41,165.1,162.69,163.23,165.92,166.05,169.57,172.22,173.93,172,172.3,172.77,171.52,166.04,163.38,159.48,153.26,152.56,154.62,155.16,157.88,157.82,162.44,155.49,153.82,156.76,159.62,160.53,164.61,164.68,155.81,158.73,157.78,158.06,162.25,161.83,161.83,156.91,162.05,166.63,167.14,167.54,168.59,170.63,172.1,166.23,165.28,165.38,164.75,166.41,162.76,163.45,161.64,157.9,158.55,156.97,158.07,157.37,154.63,157.13,161.14,158.08,154.78,156.4,157.14,160.84,161.27,166.23,165.18,165.72,164.17,165.8,164.59,160.5,161.64,165.94,166.93,164.99,166.18,167.68,169.82,174.63,179.81,179.31,178.49,179.45,179.07,180.66,179.6,176.91,179.16,178.11,181.91,178.45,180.5,180.31,183.01,181.09,182.33,182.33,181.05,177.91,175.51,177.34,178.18,180.96,180.01,180.4,183.06,187.69,180.6,185.02,185.4,187.48,185.57,182.65,182.95,183.51,183.51,182.07,181.24,179.48,180.94,184.59,179.9,179.63,179.01,176.78,175.36,171.33,172.45,176.46,173.57,175.81,176.81,176.81,176.39,179.2,183.02,185.51,176.94,182.26,181.8,180.48,174.73,174.77,178.41,181.72,183.05,180.49,179.9,183.32,185.91,185.5,181.95,181.95,177.93,180.76,177.06,174.35,166.96,161.86,163.69,156.86,156.1,163.17,157.03,163.44,156.91,154.28,141.84,150.53,140.84,125.27,134.11,107.4,114.23,96.12,111.34,110.06,110.78,121.82,124.56,139.23,132.09,137.48,135.76,128.04,135.73,134.13,144.54,145.02,149.5,145.61,145.61,148.82,153.24,147.4,147.89,152.24,147.88,141.8,148.85,148.26,151.62,153.71,151.58,158.04,155.52,148.7,150.16,151.66,151.26,153.31,157.47,157.69,153.71,150.67,152.65,149.1,156.62,155.71,159.56,157.34,158.4,158.4,161.48,164.67,162.12,166.77,166.04,170.66,177.23,176.86,181.55,181.8,180.54,180.38,168.19,171.92,174.11,177.91,179.47,182.48,173.36,179.52,178.24,175.76,176.84,176.01,177.37,180.71,179.06,180.63,180.63,182.53,179.28,182.98,184.08,182.9,178.25,180.41,179.66,178.27,179.05,181.58,179.98,179.67,177.31,175.09,179.03,175.98,176.84,178.7,181.36,183.93,188.03,188.69,188.47,186.62,187.44,185.53,191.03,188.62,187.7,189.13,188.17,188.5,188.28,188.96,191.24,192.46,194.49,194.18,197.43,198.77,205.86,214.72,201.6,207.82,207.82,200.71,206.14,204.45,205.95,207.39,210.08,210.16,209.52,205.97,201.43,207.04,201.31,201.84,204.29,210.31,208.57,208.6,211.05,204.31,209.62,208.41,209.99,213.76,215.69,218.97,218.43,217.75,217.54,216.81,215.16,215.85,213.03,213.78,213.41,207.87,205.9,198.8,203.27,200.19,201.12,202.55,208.78,218.08,217.93,215.02,207.92,215.24,211.97,213.86,218.04,217.92,217.93,220.06,219.48,221.59,224.58,223.78,223.78,226.14,229.93,231.65,231.17,228.91,235.72,240.99,242.43,238.32,234.78,232.36,235.79,239.37,243.29,243.97,248.82,245.57,247.98,243.61,247.04,247.04,247.28,245.66,248.97,250.7,243.47,245.12,243.61,253.87,255.16,255.23,257.31,258.35,258.84,255.28,255.28,262.97,264.46,267.29,266.26,266.13,265.6,254.62,258.65,257.94,267.24,273.05,266.36,269.47,266.83,270.66,271.76,269.14,273.91,278.45,278.45,280.06,276.26,276.7,280.54,272.75,270.2,275.34,261.76,269.04,280.32,275.13,265.14,253.99,257.74,241.2,253.99,250.55,259.77,258.33,269.55,273.79,276.89,265.76,271.66,272.13,265.71,261.82,264.36,276,270.61,261.19,265.48,272.52,272.52,279.69,277.05,276.24,277.97,277.75,276.94,277.68,273.29,274.84,274.14,264.53,261.82,263.26,260.58,266.89,270.17,267.02,262.93,266.99,261.21,257.74,254.53,254.13,256.85,259.14,249.7,251.97,241.84,246.55,252.86,251.9,248.35,252.92,260.52,258.37,262.92,263.12,263.66,267.78,270.44,270.44,268.14,271.25,266.13,271.97,265.55,265.41,265.63,268.35,269.51,272.45,269.53,266.68,269.78,265.39,266.02,265.93,267.2,269.14,264.64,270.71,273.2,273.03,268.9,268.06,268.06,270.99,268.85,269.4,274.94,278.13,277.13,275.75,273.31,268,266.63,268.3,274.27,272.73,276.64,276.12,272.18,273.49,277.19,277.93,277.52,278.72,279.3,279.23,277.94,277.52,276.13,276.87,277.27,278.36,279.5,274.09,268.52,271.13,272.07,276.24,275.65,276.79,278.12,283.96,285.65,284.69,282.37,281.65,284.96,284.96,284.33,283.07,282.56,285.23,285.69,287.36,291.86,290.5,289.72,283.32,281.13,286.62,288.75,289.1,289.06,281.15,280.26,277.66,279.04,272.52,277.94,279.86,282.81,282.19,281.9,277.86,277.7,284.91,288.15,288.21,292.24,291.66,294.39,295.11,298.92,305.68,299.52,303.22,304.42,302.35,307.51,310.55,314.13,320.02,320.04,319.38,314.21,318.01,322.48,323.95,325.66,326.16,329.12,325.63,316.79,317.85,319.91,319.91,312.96,323.13,317.02,317.64,316.32,319.56,323.49,338.05,336.99,334.05,361.68,355.95,352.08,366.37,355.39,363.56,369.33,370.02,375.15,380.65,380.65,386.08,383.05,385.12,380.81,381,379.8,384.15,368.16,364.75,354.51,355.66,356.17,356.14,341.94,341.47,341.47,330.83,322.91,313.61,305.31,310.09,305.83,318.99,310.51,320.7,335.46,339.38,345.51,332.58,337.91,336.46,343.67,350.04,338.6,328.33,331.28,345.13,341.95,331.52,332.09,332.09,330.64,323.61,332.09,336.68,336.35,326.44,335.4,331.29,341.25,326.77,329.77,341.84,336.52,330.86,325.11,339.4,347.62,345.07,349.5,344.28,350.04,343.19,358.68,360.07,362.37,367.29,361.35,360.54,358.99,363.5,351.63,344.69,345.29,336.1,332.44,335,339.27,328.57,328.57,335.81,342.18,342.24,339.38,336.07,336.6,320.68,320.38,331.49,317.43,330,332.76,345.64,332.09,332.15,322.31,332.89,324.71,327.27,336.81,333.62,348.21,326.69,312.75,311.02,301.38,300.14,304.4,315.29,333.97,333.97,332.17,328.44,330.23,322.54,321.35,328.08,323.71,318.48,309.92,296.38,297.84,301.58,284.67,285.51,285.51,288.45,284.05,284.33,291.49,289.56,285.4,280.8,278.16,273.6,273.6,272.72,276.33,285.45,285.54,276.47,275.62,275.83,277.49,283.11,281.17,291.44,293.03,296.41,293.46,293.79,292.64,302.2,305.53,306.6,307.11,304.16,313.05,316.52,315.74,312.36,305.07,315.15,312.3,319.63,320.05,315.86,308.38,319.75,314.02,302.75,303.34,303.95,314.99,298.23,294.41,289.95,285.78,281.71,286.41,286.41,285.26,289.22,293.12,299.11,302.93,288.38,292.44,286.37,287.72,287.34,282.31,276.06,273.47,268.35,264.68,266.1,266.8,257.73,254.23,261.54,274.76,277.58,274.55,263.66,250.62,246.64,246.53,250.77,244.55,249.28,248.97,249.24,246.38,257.5,261.39,263.42,264.06,260.75,270.77,269.18,267.91,261.11,254.29,266.42,272.1,276.04,268.81,290.05,296.64,293.86,300.27,293,293.22,294.97,296.27,303.49,305.55,305.55,303.41,299,298.53,315.51,315.34,309.65,303.83,301.07,296.88,304.08,311.89,318.71,326.96,328.91,319.5,318.3,314.7,311.49,321.35,316.68,316.31,316.31,316.94,311.99,319.39,320.14,320.14,316.91,320.78,317.79,336.92,330.31,329.19,331.03,333.2,331.52,331.52,331.66,328.82,322.48,326.81,333.03,334.97,335.34,342.73,338.39,332.92,334.96,345.12,346.85,342.18,344.29,351.82,344.52,343.21,339.68,344.19,344.87,347.95,343.85,341.02,341.02,332.97,329.9,334.27,330.8,335.21,340.27,339.86,342.77,362.3,362.39,357.94,362.02,356.44,352.04,352.97,362.13,358.45,364.44,361.28,368.57,364.59,361.25,366.01,364.25,358.91,357.69,358.14,362.87,367.33,367.86,363.25,360.15,356.51,356.51,359.23,355.89,353.11,357.42,354.73,359.21,362.05,363.3,362.45,362.38,363.32,356.15,352.81,354.09,358.72,365.27,350.61,351.1,349.36,360.79,360.18,354.14,358.59,359.39,361.38,366.33,367.27,376.45,388.15,390.64,388.42,393.07,389.08,417.29,465.35,465.35,459.97,462.62,452.3,464.93,459.38,452.33,453.84,460.46,460.7,489.76,487.33,507.4,505.83,497.06,497.06,497.01,485.35,482.35,470.74,470.44,485.77,485.51,493.88,496.67,501.83,501.83,493.48,485.54,484.83,502.57,505.04,509.56,509.8,508.78,521.24,517.28,516.1,508.64,513.46,516.23,525.62,511.36,511.61,515.2,514.54,526.77,510.91,506.72,504.81,513.63,505.67,487.11,482.62,475.1,489.04,482.4,476.95,473.58,472.85,495.36,490,501.91,489.24,487.73,493.03,509.55,510.9,528.42,499.58,499.58,499.38,499.44,490.71,491.01,491.92,483.55,488.37,499.08,487.65,486.69,486.23,475.56,462.85,474.71,477.46,467.33,467.68,476.38,475.57,478.07,466.55,471.69,471.72,483.97,490.05,491.5,500.75,518.52,505.69,516.79,506.38,507.89,496.9,488.77,493.68,504.5,486.48,473.38,480.02,481.68,481.75,488.37,498.88,505.4,504.34,514.07,521.69,521.83,548.25,542.19,557.09,558.49,549.41,559.82,570.12,561.81,556.54,556.54,560.48,544.08,541.86,538.69,530.05,532.49,529.04,522.83,517.4,528.06,540.68,589.32,613.96,623.93,633.55,646.86,656.74,652.49,635.77,645.46,642.42,642.42,648.09,644.82,642.66,639.14,621.46,606.12,600.64,600.79,615.43,619.81,618.71,629.82,634.23,634.23,638.4,631.93,654.97,693.5,698.83,702.15,717.93,704.27,689.88,697.26,691.76,675.64,687.09,701.02,711.77,700.06,719.76,729.89,734.86,724.31,716.66,722.71,724.35,713.13,713.13,702.29,702.81,747.15,742.27,749.57,742.19,738.29,744.63,801.13,802.9,768.82,772.97,805.62,749.34,740.41,739.7,720.22,722.74,707.41,708.41,708.85,730.6,771.83,774.96,773.88,762.38,755.07,758.89,758.89,773.12,766.54,780.54,754.37,766.92,765.02,763.86,757.15,791.56,769.58,750.47,760.98,734.4,720.86,689.79,701.09,715.25,719.62,741.15,769.58,766.46,744.5,711.63,709.17,731.81,750.25,746.13,758.87,747.59,763.13,765.82,790.17,822.31,808.55,798.91,809.64,801.15,797.16,797.76,806.09,806.09,808.73,796.26,781.04,760.69,756.89,761.99,809.1,802.33,805.41,824.78,836.55,856.29,961.35,993.44,1047.16,1032.08,1032.08,993.16,949.69,911.66,905.12,911.54,908.48,919.28,939.48,949.03,990.11,990.11,975.27,999.63,992.45,998.96,976.78,973.76,981.51,969.83,893.1,919.1,900.94,922.19,937.7,866.53,854.62,868.19,860.12,821.76,920.01,841.8,823.48,813.51,824.05,780.25,834.47,848.9,850.96,894.13,902.89,951.22,948.87,960.26,950.19,949.21,929.52,952.53,913.94,924.08,905.7,898.54,932.26,932.26,874.84,882.45,875.01,784.43,806.3,848.61,906.21,942.23,960.15,939.14,930.26,925.68,958.6,979.67,990.21,1001.09,1004.98,1019.7,988.78,987.69,958.89,977.15,984.2,1011.39,1002.46,1034.81,1064.7,1063.21,1039.11,1043.86,1007.62,1012.42,1039.39,1030,1030.58,1027.08,993.47,981.11,990.55,984.94,1026.28,1011.39,972.06,967.19,965.07,995.71,1028.06,1052.45,1051.47,1024.39,1008.99,993.87,975.55,943.83,948.58,946.75,934.73,938.68,940.34,943.72,943.26,914.23,914.23,928.03,953.39,962.78,976.58,976.07,1027.94,1024.56,983.74,1048.96,1034.41,1287.15,1431.43,1375.49,1280.39,1250.04,1264.19,1330.38,1372.34,1372.34,1404.87,1384.2,1348.87,1327.45,1328.26,1331.52,1353.62,1309.13,1312.97,1312.97,1284.34,1289.95,1286.57,1305.47,1313.54,1359.52,1359.52,1375.95,1379.39,1375.78,1401.09,1157.34,1187.29,1181.51,1234.81,1266.93,1246.66,1273.58,1328.37,1324.71,1287.55,1345.78,1345.78,1353.28,1350.13,1334.33,1334.33,1308.5,1309.65,1298.25,1251.99,1190.55,1159.69,1219.24,1132.55,1141.88,1072.83,1073.46,1096.94,1027.48,1116.29,1056.11,1088.41,1112.11,1095.68,1119.61,1113.66,1080.27,1119.78,1090.98,1097.39,1095.05,1077.93,1026.45,984.77,968.34,958.66,964.9,985.34,881.82,837.62,882.57,893.39,1060.12,986.54,1041.74,1021.24,1024.62,999.77,979.04,979.04,951.67,970.97,1012.94,1077.3,1101.12,1102.03,1094.59,1102.03,1129.86,1165.99,1149.27,1145.66,1172.69,1189.64,1192.1,1268.71,1330.78,1329.06,1332.04,1308.96,1320.53,1326.54,1315.37,1319.95,1309.59,1309.59,1349.27,1370.91,1385.46,1386.03,1424.05,1470.66,1494.88,1488.29,1413.86,1398.68,1400.69,1448.1,1466.19,1423.99,1443.46,1427.83,1438.65,1438.65,1431.38,1453.02,1510.28,1515.32,1546.92,1542.23,1578.3,1515.83,1545.38,1575.61,1575.61,1569.88,1556.26,1591.18,1576.87,1571.03,1578.01,1608.59,1607.84,1640.14,1622.33,1650.21,1595.13,1624.33,1653.08,1661.49,1685.08,1702.95,1732.72,1681.65,1652.68,1704.67,1677.24,1727.28,1739.25,1746.18,1740.05,1791.18,1769.77,1782.02,1754.02,1750.7,1688.58,1667.16,1658.17,1683.37,1684.68,1706.33,1719.15,1767.25,1702.78,1702.78,1707.64,1731.41,1752.65,1917.49,1979.1,1927.68,2116.06,2059.15,2060.52,2084.68,2061.27,1982.08,1977.38,1975.04,1939.82,1940.68,1942.8,1924.42,1915.43,1877.47,1888.98,1908.9,1936.33,1937.42,1920.93,1926.2,1978.24,1975.49,1858.75,2042.37,1970.4,2011.62,2027.77,2000.17,1999.66,1961.98,1948.47,1971.31,2027.66,2073,2135.53,2210.02,2155.57,2116.4,2075.87,2015.12,2055.43,2036.01,2000.74,2052.05,2015.23,2033.9,1946.64,1960.84,1961.92,1949.61,2029.32,1985.8,1947.9,2164.1,2204.58,2276.38,2276.38,2307.24,2210.59,2184.77,2179.27,2181.68,2234.41,2296.59,2326.31,2364.56,2326.77,2060.86,1945.66,1954.19,1866.7,1888.81,1948.81,1955.05,2000.11,2005.27,2005.27,2016.2,2000.52,2003.15,1981.68,1990.38,1966.33,1968.34,1966.79,1903.69,1975.21,2016.66,2030.4,1946.12,1964.04,2013.8,2013.8,1904.38,1882.62,1863.67,1832.52,1860.01,1905.47,1908.04,1893.67,1896.94,1895.85,1834.13,1763.81,1777.9,1906.21,1969.31,1949.27,1962.55,1896.19,1861.84,1861.84,1904.04,1909.59,1912.34,1904.67,1891.44,1863.67,1902.72,1841.97,1829.66,1825.48,1796.97,1818.09,1905.35,1892.24,1979.67,1961.52,1955.74,1923.68,1844.6,1860.41,1839.74,1808.93,1831.32,1777.9,1846.61,1822.44,1825.42,1771.66,1721.61,1679.99,1772.17,1794.96,1801.03,1801.03,1800.34,1912.22,2007.62,2032.12,2127.4,2174.35,2180.25,2271.51,2281.53,2327.74,2288.18,2302.72,2419.98,2404.47,2420.61,2394.5,2289.32,2321.5,2390.09,2412.14,2384.77,2446.95,2435.96,2362.21,2462.07,2453.08,2400.8,2386.43,2518.12,2434.53,2408.87,2353.68,2391.98,2373.72,2371.26,2371.26,2416.32,2415.46,2442.48,2558.09,2633.67,2757.34,2743.95,2398.57,2208.59,2270.83,2245.41,2130.55,2207.67,2187.63,2255.6,2156.94,2249.64,2355.28,2355.28,2245.23,2176.64,2187.63,2169.54,2090.01,2132.55,2162.9,2114.74,2063.84,2063.84,2140.85,2122.99,2225.54,2296.65,2290.12,2198.97,2227.94,2257.54,2144,2123.28,2165.24,2213,2272.03,2247.18,2186.77,2194.22,2180.99,2120.36,2220.67,2228.91,2245.81,2394.27,2394.96,2408.07,2449.24,2418.55,2382.36,2382.19,2392.33,2250.16,2246.95,2175.78,2075.47,2084.34,2109.65,2054.17,2042.6,2036.01,2127.34,2111.59,2120.47,2116.69,2102.72,2045,2049.24,2049.24,2110.28,2086.34,2066.02,2072.66,1973.78,1942.57,1943.95,1988.55,2047.58,2076.5,2087.26,2032.58,2006.07,2020.1,2001.55,2033.21,2010.82,1967.59,2033.44,2075.64,2151.79,2155.8,2062.07,2070.08,2031.09,2045.86,1982.54,1971.54,1882.34,1915.77,1914.51,1934.15,1850.79,1841.86,1884.74,1960.09,2014.37,1975.38,1867.05,1845,1901.69,1863.61,1669.22,1681.59,1829.26,1900.83,1976.64,2086.23,1986.89,1908.96,1955.91,2027.2,1984.83,1742.97,1795.3,1723.9,1722.65,1722.65,1788.38,1788.38],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.17,98.91,98.4,100.11,101.49,102.52,101.95,100.34,101.15,101.78,100.74,102.69,102.81,103.78,103.38,103.61,102.06,102.98,103.04,102.41,103.21,103.21,103.38,104.47,103.55,101.83,103.67,106.59,106.64,109.62,111.11,107.27,104.98,105.84,105.78,107.33,106.53,108.99,109.28,112.83,114.26,114.26,114.26,113,112.03,112.71,113,113.29,111.17,109.97,109.97,109.85,108.71,107.62,108.02,108.88,108.42,110.71,111.51,112.54,112.2,109.45,108.99,110.08,110.08,113.75,113.46,114.78,115.12,115.12,115.12,115.06,116.27,118.44,118.56,119.82,121.42,119.99,121.88,121.59,119.7,118.84,117.98,118.79,119.64,120.22,117.98,118.67,120.5,120.68,119.82,119.13,120.1,119.13,119.99,121.48,120.33,119.01,118.84,117.12,115.35,116.72,118.1,122.28,122.57,125.54,127.78,127.78,128.58,128.58,130.36,130.36,134.65,134.65,130.58,130.3,131.21,132.02,132.82,132.7,131.56,128.06,129.15,128.64,128.52,130.81,131.96,130.64,127.84,128.01,127.95,131.62,131.56,131.56,129.73,129.32,132.02,129.95,130.01,129.9,130.81,130.53,133.33,137.86,135.97,137.34,136.37,138.26,138.32,136.6,137.29,136.14,135.22,134.59,136.25,137.63,137.06,139.35,140.32,142.84,144.79,144.56,145.02,145.59,145.3,146.62,146.28,145.65,143.18,142.73,142.61,136.77,138.03,139.18,140.32,136.83,136.6,136.25,136.66,132.53,131.44,127.78,128.87,128.87,132.3,134.71,134.31,134.14,134.59,135.97,136.08,134.65,132.02,131.96,132.3,132.65,133.1,131.84,133.91,134.59,137.8,140.55,142.61,142.04,142.1,144.04,144.33,150.29,149.26,149.54,151.2,151.2,153.55,153.55,148,146.79,146.85,146.85,146.85,146.85,146.85,146.85,146.85,151.2,156.47,156.93,154.64,154.41,156.93,156.82,151.72,154.18,155.5,154.75,154.35,150.06,152,154.75,157.73,163.86,163.4,161.45,161.45,160.65,162.54,161.34,161.51,161.45,160.14,158.48,159.74,159.85,158.08,158.3,160.25,158.36,158.82,150.74,152.58,150.63,145.48,145.59,147.02,146.79,143.24,145.3,148.91,148.28,149.2,146.96,146.22,144.96,146.62,147.65,147.65,140.72,142.33,142.33,138.03,141.35,145.93,145.93,146.11,147.82,146.28,149.26,148.97,144.33,139.86,138.14,138.03,139,143.18,142.1,142.9,141.24,138.14,140.78,141.29,143.93,145.42,146.68,142.61,142.9,142.67,136.6,137.23,135.8,131.16,131.73,128.01,130.93,136.14,140.32,140.32,140.32,138.55,135.74,135.4,133.91,135.22,135.68,135.68,134.77,134.77,131.79,129.44,134.65,139.23,140.89,142.44,142.44,147.94,148.22,147.59,146.45,145.3,146.62,146.22,148.28,142.38,143.99,143.13,139.46,140.44,140.95,139,137.8,134.36,139.58,138.6,140.89,139.98,139.92,140.32,142.61,144.16,143.13,147.08,151.15,147.82,148.63,144.5,144.33,149.31,151.78,151.78,151.78,151.78,151.78,148.63,148.63,150.63,145.76,147.77,146.91,143.47,140.89,142.75,141.47,141.75,143.18,143.18,148.34,147.19,150.92,149.77,146.91,141.75,145.19,146.91,146.33,146.91,146.91,144.9,142.18,142.9,141.47,141.47,138.03,136.45,133.45,134.59,134.59,134.74,135.31,133.59,134.59,137.31,134.02,133.59,130.44,132.16,132.45,131.59,128.58,130.58,132.59,131.73,130.3,133.16,131.87,131.3,133.3,134.31,135.88,133.16,132.16,132.16,134.31,134.31,133.16,132.45,133.3,130.44,131.01,131.16,133.73,134.02,134.31,130.01,129.01,129.3,129.3,126.72,126.29,125.57,128.29,132.02,132.3,132.16,132.59,133.3,134.02,136.45,138.75,135.88,136.45,133.45,132.02,128.58,130.3,129.01,127.58,126.15,131.3,129.3,130.3,132.16,135.31,135.74,135.74,135.74,135.74,136.03,133.02,132.73,130.87,130.87,128.01,128.01,128.72,128.72,129.73,123.42,126,125.43,124.86,126.43,126.15,125.72,124.71,123.28,121.85,117.41,117.41,118.56,121.28,121.42,120.7,126.43,125.43,125.29,126,126.15,126.86,129.44,127.43,126.29,126.72,126,125,122.57,120.56,121.56,121.42,121.99,123.28,123.57,123.57,119.85,123.85,120.7,118.7,115.98,117.27,115.12,115.26,115.84,114.55,111.54,112.11,111.4,111.97,110.68,110.68,111.11,111.11,109.82,109.54,110.82,110.82,110.97,107.67,107.25,110.97,109.11,113.4,113.97,115.98,114.69,117.7,118.7,120.13,121.13,122.42,120.7,120.27,123.28,128.15,129.01,130.3,132.88,132.16,132.73,132.73,132.73,132.73,132.3,128.29,128.87,131.87,132.3,136.03,131.87,132.3,131.59,134.31,134.45,135.02,135.6,133.88,133.88,129.15,129.15,128.44,126.72,126,127.29,125.43,125,127.86,125.57,125.57,126.58,125.14,125.72,126.15,131.3,133.3,130.3,129.58,129.87,128.44,127.86,129.01,131.01,133.45,134.45,134.16,133.59,133.59,133.73,132.45,134.16,134.74,135.31,134.74,130.58,129.73,129.87,129.44,128.15,127.86,128.44,132.16,131.3,131.3,131.44,129.73,129.73,128.44,126.72,121.56,122.85,122.14,122.14,121.85,118.99,117.98,120.27,123.57,124.57,125.57,122.28,122.14,121.85,119.7,121.85,121.71,125.43,124.43,125.72,125.72,126.58,128.29,128.44,127.72,125.29,126,125.72,127,129.87,130.3,130.87,130.3,130.58,130.87,133.16,134.59,133.45,132.45,130.01,131.73,130.73,127.15,129.15,130.44,132.3,132.59,133.02,134.16,131.87,132.02,134.02,135.17,135.45,132.88,135.17,135.02,132.02,133.3,129.87,129.44,128.72,125.86,124.57,123.71,122.14,123.57,125.14,123.14,125.14,125.14,125.72,124.86,127.29,127.43,126.15,125.86,124.86,126.15,126.43,124.28,126,125.43,123.85,126.29,130.87,132.59,134.31,134.59,135.02,135.02,135.02,134.88,134.31,136.6,140.75,140.89,141.18,141.75,140.03,140.89,138.6,140.46,139.89,136.31,136.31,137.46,136.74,140.03,140.03,139.03,140.75,143.18,143.47,145.19,144.62,142.9,144.04,146.62,146.62,145.19,145.76,146.91,146.33,144.33,144.33,146.62,149.77,150.92,152.63,151.49,149.2,147.77,150.63,150.34,151.2,153.78,153.21,153.21,148.91,146.05,147.77,148.34,148.34,149.48,146.91,144.04,144.33,142.9,141.61,141.75,144.33,146.62,147.48,148.63,152.63,156.64,156.64,162.37,161.23,160.37,160.37,158.93,157.5,157.5,158.65,161.8,159.79,159.79,158.08,158.93,158.93,159.79,162.66,167.81,170.39,171.82,171.82,168.96,173.83,175.54,178.69,175.83,178.41,174.11,174.11,174.11,168.38,169.24,163.8,161.51,163.8,168.67,170.39,174.97,172.97,170.96,171.53,173.25,173.83,176.98,176.12,171.25,172.39,171.82,169.53,162.66,165.81,161.8,160.08,155.21,157.5,158.65,164.38,165.52,161.8,161.8,156.36,149.2,149.2,143.04,140.03,135.45,130.58,123,130.01,121.71,134.45,139.32,136.88,138.32,137.03,136.74,131.16,134.02,134.59,139.46,142.04,139.18,140.61,141.04,138.32,140.32,140.32,140.32,147.19,143.47,141.04,142.75,142.75,141.32,142.75,143.47,143.18,143.18,143.18,138.89,138.89,140.89,139.75,139.75,138.6,137.17,139.03,137.46,137.03,139.75,144.04,143.18,143.04,139.6,139.89,141.04,142.9,144.33,145.19,146.62,147.19,156.07,156.36,158.93,157.22,158.93,158.65,155.5,149.77,142.9,149.2,149.48,149.77,151.49,148.91,147.19,151.49,148.63,152.63,150.06,151.2,150.63,151.49,153.49,157.5,152.92,151.78,151.2,150.92,152.92,154.07,156.64,154.07,155.78,155.21,158.36,156.64,154.93,155.21,159.22,167.81,168.96,168.96,165.81,162.66,164.09,162.94,166.09,164.66,165.52,166.67,168.96,168.1,166.09,166.09,167.24,165.52,158.65,160.08,160.65,161.51,161.51,159.22,158.65,154.64,155.21,155.78,161.51,159.22,161.8,168.1,167.24,169.53,168.96,172.97,174.68,174.68,170.39,169.82,169.53,166.67,167.81,165.52,165.81,166.67,166.67,166.67,166.67,166.67,168.1,168.96,171.53,170.96,170.96,172.97,174.4,174.4,171.82,170.39,171.82,174.4,174.4,172.11,172.39,172.97,171.25,168.96,166.38,162.08,164.38,168.38,167.53,172.68,172.11,172.39,172.39,175.54,174.68,180.99,189.86,188.14,185.57,184.99,185.28,193.3,193.87,190.72,194.73,195.3,191.01,194.16,199.03,199.6,204.75,208.76,205.33,211.63,208.76,210.19,211.34,211.34,211.34,209.91,209.05,209.05,207.04,211.63,222.79,222.79,225.37,224.23,231.96,231.96,237.69,240.26,235.4,237.4,254.3,260.6,259.45,256.87,256.87,252,243.41,249.14,249.71,252.29,248.57,256.01,248.28,245.13,239.69,234.82,237.69,241.7,242.27,236.25,239.12,237.69,236.83,233.68,233.68,233.68,241.12,243.13,238.26,235.11,236.54,235.4,234.82,234.82,244.27,236.25,236.25,239.4,240.55,235.97,235.11,234.82,233.1,231.67,234.82,237.11,234.25,237.11,235.68,237.4,234.54,234.82,234.25,231.96,232.53,233.39,233.68,235.4,233.1,237.4,242.84,244.56,246.28,245.13,242.55,239.4,238.26,240.55,240.55,240.84,240.26,238.55,240.26,236.54,235.97,237.11,239.12,237.4,235.11,233.96,233.39,233.96,236.54,236.54,235.68,234.54,238.26,232.53,229.1,224.8,229.38,227.95,227.95,227.95,227.66,229.38,228.24,228.81,228.52,227.95,229.38,230.53,230.81,231.39,237.11,235.4,234.54,234.54,232.25,231.96,231.96,230.53,231.67,234.25,231.67,230.53,228.81,229.1,229.38,232.53,233.68,234.54,231.96,231.1,229.38,229.1,230.24,232.53,231.39,228.81,227.38,228.24,228.52,227.66,230.81,228.52,226.23,226.23,224.8,228.24,227.09,225.66,224.8,226.8,226.23,224.8,227.09,233.1,237.4,235.11,233.39,233.39,229.67,224.8,220.5,213.06,213.06,212.49,211.63,209.34,208.19,209.91,216.49,216.78,213.63,212.77,213.63,219.64,219.93,217.64,219.36,221.36,217.93,218.5,215.64,215.64,218.5,219.36,220.5,217.93,221.08,221.08,221.08,221.08,221.65,221.36,222.51,218.5,212.2,212.2,209.62,209.62,206.76,204.18,205.04,204.75,204.75,197.59,197.02,198.74,200.74,201.03,202.18,201.32,201.03,201.6,201.03,203.61,200.74,202.46,199.89,200.17,204.75,201.6,202.18,201.03,202.18,201.89,201.03,200.17,202.18,204.47,204.18,202.46,201.03,203.89,214.49,215.64,214.2,211.05,207.04,207.04,204.18,213.06,217.07,216.49,218.5,221.65,221.65,223.94,220.22,219.93,220.5,222.22,222.79,223.37,220.79,223.65,227.38,228.81,230.53,229.67,229.95,225.66,224.23,224.23,224.23,225.37,221.65,220.22,224.23,223.37,225.95,225.95,223.08,221.36,221.94,220.5,218.5,219.07,216.49,215.06,211.91,211.91,204.18,209.91,209.91,209.91,209.91,209.91,211.91,209.05,209.05,209.05,215.92,214.49,211.05,211.05,214.2,214.78,212.77,212.77,212.77,212.77,204.75,205.9,205.9,205.9,205.33,208.76,208.76,200.74,199.03,199.03,199.03,200.46,201.03,201.03,201.6,201.6,202.46,200.17,201.32,201.89,199.89,199.89,199.6,201.03,200.17,199.31,197.88,198.45,198.17,196.16,194.73,194.16,194.44,191.87,196.74,193.3,190.72,191.01,192.73,193.01,193.87,191.87,189.86,189.29,186.14,185.57,193.01,192.73,193.3,194.44,194.44,190.44,190.44,188.14,188.14,185.85,190.44,189.86,193.59,195.02,193.3,194.73,194.44,190.44,190.15,188.72,190.44,193.87,193.01,193.01,191.01,191.29,191.29,187.57,187,186.71,182.7,177.84,177.26,173.83,174.4,171.25,168.1,167.53,164.95,164.38,167.24,168.38,170.1,166.09,163.23,160.94,163.52,163.8,161.51,166.67,168.1,168.38,166.38,166.09,164.66,171.82,177.26,174.4,173.25,176.98,175.54,174.97,176.69,176.98,177.26,175.83,175.54,176.69,175.54,176.12,176.12,174.11,171.82,169.24,171.53,172.39,172.39,174.68,172.97,176.12,174.4,171.82,169.24,168.96,170.96,171.82,167.81,168.38,170.96,167.24,164.66,163.52,163.52,160.37,159.22,159.22,159.22,166.38,162.66,160.37,160.94,161.51,159.79,158.36,155.78,156.07,154.35,155.21,151.49,150.63,152.06,152.06,158.08,160.37,161.23,160.94,160.94,158.65,159.79,158.08,161.23,162.08,161.8,159.79,158.93,160.08,164.66,165.23,170.1,170.39,164.09,170.1,171.82,170.68,169.53,170.1,172.39,176.98,177.55,172.97,180.13,177.26,178.69,179.55,175.83,176.98,175.83,173.54,174.68,175.83,174.68,172.11,173.54,178.12,179.27,172.97,172.68,169.53,168.67,169.53,172.97,170.39,170.96,173.25,169.82,170.39,170.39,167.81,166.09,169.24,166.38,165.81,166.38,162.08,158.36,158.36,158.93,158.65,165.52,166.67,168.96,173.83,172.97,173.25,173.25,174.11,174.97,174.68,172.97,176.12,176.98,176.98,176.98,181.27,182.7,184.99,181.27,175.83,174.68,181.84,181.84,176.4,177.55,180.7,181.27,180.13,180.13,180.99,178.12,182.42,179.27,179.55,177.84,174.97,177.55,175.54,173.25,173.54,173.54,174.11,173.25,176.12,173.83,172.68,172.11,170.39,171.82,168.96,171.25,171.53,175.54,172.39,172.68,174.97,178.41,180.41,177.84,180.13,179.55,180.99,183.28,180.7,182.13,182.99,178.41,186.14,188.14,188.72,189,189.29,186.43,187,187.86,187.57,187,188.14,186.71,182.13,183.56,184.99,187.57,187.57,188.14,187.29,186.43,186.43,188.72,187,184.99,183.85,183.56,184.71,187.29,186.14,189.58,195.88,196.16,195.88,196.16,197.02,201.32,201.32,207.04,204.47,203.04,206.76,205.33,205.33,203.32,203.04,206.19,203.32,206.19,205.9,204.75,205.61,203.89,204.47,201.89,204.18,205.04,207.33,207.9,208.19,207.33,206.76,209.05,209.05,206.19,205.04,200.17,199.03,204.75,205.9,205.9,210.19,209.91,206.19,205.33,203.32,201.32,201.6,200.46,199.89,205.33,202.18,199.89,203.61,200.17,197.02,195.59,196.16,193.59,197.31,194.73,193.3,192.73,192.73,191.87,191.01,189.86,190.72,190.72,192.15,195.3,192.15,191.29,191.29,192.15,191.58,203.32,203.89,202.46,200.46,201.6,201.32,202.75,201.89,203.04,205.33,206.19,201.03,199.89,199.31,197.31,197.02,198.74,196.45,195.88,195.88,195.88,195.88,195.88,193.3,191.01,189,189,190.15,195.3,197.31,194.73,192.73,198.74,201.89,199.03,197.02,195.88,196.16,194.73,191.01,192.73,192.73,191.58,196.45,199.6,199.31,203.04,203.04,200.17,201.32,201.89,201.6,202.75,206.76,208.48,207.62,208.19,208.48,208.48,207.33,205.33,204.18,208.19,208.19,208.48,206.19,207.9,203.89,205.33,204.75,207.9,209.05,210.48,208.48,209.34,209.91,208.76,210.19,214.2,214.78,217.35,217.35,219.36,223.37,224.8,224.8,227.95,220.5,219.36,219.36,219.07,213.92,210.77,209.62,209.34,211.63,207.9,203.32,205.33,213.92,215.06,215.35,211.91,212.2,210.19,213.06,212.77,208.19,210.77,215.35,212.77,213.06,214.78,212.2,212.2,212.2,215.35,211.91,209.62,208.48,211.34,209.91,209.05,209.34,208.76,208.48,208.76,209.62,210.19,210.19,214.49,211.05,208.76,206.76,209.91,207.33,209.91,212.2,212.77,207.04,208.48,208.48,220.22,227.09,225.95,223.94,228.81,228.52,231.39,235.97,234.82,243.41,240.84,244.27,241.98,241.98,239.4,239.4,240.84,239.69,235.4,229.1,225.95,227.95,222.22,217.93,216.21,225.09,218.5,219.64,219.64,221.94,221.94,223.37,222.22,222.22,232.82,232.82,228.24,226.8,224.51,224.23,224.23,223.94,221.65,225.95,224.51,222.51,224.23,217.35,221.08,222.22,215.35,210.48,210.48,216.78,215.64,221.65,221.65,221.36,216.78,215.35,219.07,225.09,227.95,223.65,228.52,232.53,233.68,229.1,230.81,231.39,232.82,233.68,233.39,234.25,234.25,234.25,242.27,249.43,250.29,251.43,251.43,250.86,241.7,248.28,251.15,248.28,248.85,241.7,237.69,240.26,234.82,230.24,231.67,232.53,231.96,240.26,237.97,227.95,204.47,207.62,213.92,210.19,213.92,216.21,217.93,221.08,221.08,229.67,224.23,225.95,224.23,224.23,222.51,217.93,217.07,218.79,211.91,212.77,213.06,207.62,200.46,197.59,197.31,193.3,189.58,185.85,189.86,184.42,184.42,184.42,184.42,180.7,180.41,179.27,180.99,178.12,185.28,183.85,176.12,176.12,175.54,175.54,173.54,174.68,172.68,172.68,168.67,169.82,169.82,174.68,170.39,170.96,169.53,168.96,165.23,169.24,162.08,160.08,166.38,170.68,169.24,169.53,166.95,168.1,164.95,164.09,164.09,163.23,157.5,151.78,144.9,142.9,153.21,162.37,161.23,158.36,161.51,160.37,165.81,166.95,161.23,158.93,155.21,153.49,153.49,152.06,153.78,154.93,152.92,154.64,154.64,160.08,160.65,159.22,155.21,157.22,152.06,151.78,153.21,155.78,155.78,153.49,153.78,152.35,152.35,152.92,155.78,160.08,158.65,164.09,160.65,158.36,154.93,154.35,153.78,155.5,153.78,152.92,153.21,155.5,153.78,153.78,153.78,153.78,153.78,153.78,150.06,146.05,150.92,151.49,154.64,153.78,159.22,159.51,159.79,159.79,160.37,160.37,162.94,168.1,167.24,166.67,164.09,163.8,162.08,161.23,156.07,156.07,156.07,154.64,155.5,153.78,153.78,153.49,157.22,156.64,156.64,164.95,164.95,167.53,172.39,176.69,173.25,171.25,175.83,176.98,172.39,165.52,168.38,168.38,164.95,160.65,152.35,153.21,151.78,161.51,158.08,160.94,162.08,156.64,157.79,158.36,158.65,157.5,159.51,159.51,159.51,159.79,159.79,158.93,158.93,155.5,155.5,155.5,156.36,156.36,156.93,164.95,162.94,164.38,164.09,162.66,159.79,160.08,159.51,156.64,155.21,156.64,154.35,160.08,160.65,160.94,162.66,162.66,165.52,169.24,169.24,171.25,169.53,171.53,170.39,166.95,163.8,166.38,171.25,169.53,170.39,166.09,173.25,175.54,172.39,174.11,171.25,172.39,174.11,182.7,181.27,176.69,175.83,172.97,174.68,179.27,178.98,182.42,185.28,191.01,192.15,194.16,189,190.15,189,188.72,201.6,202.18,207.9,204.47,197.31,199.6,200.17,197.02,201.89,205.61,203.32,203.61,205.9,205.04,205.04,200.46,200.46,201.89,202.18,204.47,204.75,201.32,202.18,199.31,199.6,193.59,197.88,199.89,200.74,199.03,200.74,204.75,207.9,210.19,215.92,219.07,227.38,223.94,229.95,229.95,239.12,242.55,244.56,246.56,238.55,241.12,240.26,246.28,257.02,257.02,257.02,257.02,257.02,257.02,270.33,267.18,262.31,272.05,279.78,280.36,280.93,279.21,282.36,276.35,282.93,292.1,284.94,287.8,298.11,307.85,318.16,300.4,288.09,284.08,280.36,288.09,296.39,295.25,294.39,278.35,288.09,280.07,276.35,288.09,271.48,276.92,284.36,294.39,296.39,287.8,288.66,296.11,299.26,300.97,310.42,313.57,310.42,309.28,307.27,311.86,300.11,294.39,308.99,308.13,304.41,316.44,319.3,318.16,318.16,335.05,342.21,343.36,343.36,367.98,395.48,397.77,403.78,397.48,398.05,397.48,394.04,401.78,412.08,426.4,427.55,415.81,428.12,436.14,435.57,435.57,456.76,465.06,460.19,459.62,430.7,479.67,484.25,456.19,454.18,476.52,474.8,480.53,511.45,518.9,518.9,518.9,518.9,544.1,544.39,552.69,572.74,582.76,624.28,619.99,619.99,558.71,493.13,548.68,538.95,496.85,538.09,544.1,538.09,525.49,540.38,555.27,597.08,574.17,571.02,533.51,543.24,541.24,515.75,515.75,504.87,478.81,543.1,510.88,533.22,552.98,562.71,602.81,584.19,589.92,575.6,591.35,604.24,622.85,618.56,614.26,627.15,622.85,642.9,628.58,642.9,635.74,647.19,631.44,631.44,665.81,665.81,761.74,777.49,768.9,817.58,798.97,813.29,847.65,774.63,804.7,788.95,790.38,857.67,837.63,837.63,856.24,879.15,857.67,907.79,999.43,1032.36,1032.36,1006.59,942.15,846.22,922.11,866.27,856.24,923.54,965.06,982.25,992.27,1038.09,1013.75,1012.31,887.74,975.09,1026.63,972.22,924.97,956.47,900.63,819.01,886.31,910.65,847.65,794.67,796.11,816.15,728.81,753.15,800.4,730.24,730.24,698.74,741.7,745.99,773.2,714.49,727.38,630.01,597.08,592.78,751.72,685.85,687.29,704.47,660.08,661.51,658.65,685.85,731.67,767.47,786.08,786.08,768.9,708.76,776.06,806.13,735.97,735.97,748.85,761.74,735.97,744.56,747.42,717.35,715.92,731.67,773.2,771.76,771.76,770.33,743.13,713.06,711.63,725.95,723.08,747.42,784.65,791.81,817.58,817.58,817.58,773.2,780.36,768.9,790.38,790.38,790.38,778.92,768.9,750.29,750.29,717.35,664.38,664.38,601.37,617.12,624.28,605.67,640.03,614.26,617.12,609.97,635.74,693.01,664.38,644.33,655.78,628.58,624.28,577.03,540.38,543.81,569.59,589.92,595.65,589.92,563.57,544.96,557.56,563.86,524.34,508.3,542.38,488.83,490.55,512.89,548.97],"엔비디아":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.09,97.97,93.13,93.99,97.63,99.23,101.02,99.33,97.57,95.2,96.88,102.49,104.89,106.69,107.99,111.75,112.45,113.81,116.65,116.65,124.66,116.09,118.4,113.42,113.42,108.39,110.92,108.11,109.55,113.99,113.13,111.74,109.91,109.9,109.9,107.44,109.39,111.74,110.52,111.67,114.05,114.54,116.51,118.77,116.91,116.01,121.08,122.61,121.54,124.65,126.59,126.03,123.66,120.73,115.16,115.59,115.82,113.96,113.94,113.94,118.02,117.69,106.78,107.81,110.94,107.83,109.22,105.2,104.59,103.78,104.92,104.73,104.71,105.32,108.22,108.15,108.97,110.31,112.71,116.3,112.54,114.83,113.79,114.2,115.02,114.43,114.06,116.25,115.75,115.16,107.09,106.29,107.07,106.61,103.89,104.26,103.4,101.47,101.47,105.44,105.5,105.92,107.6,108.04,109.39,111.3,110.53,112.25,110.83,113.31,109.96,110.77,110.35,110.36,109.2,109.38,128.88,134.42,135.89,142.72,145.37,135.71,141.4,144.51,147.59,145.61,147.24,146.91,150.72,150.72,153.94,153.38,153.39,152.63,157.27,156.56,158.45,169.95,158.96,159.36,160.88,161.22,161.91,161.11,167.17,166.92,169.45,168.28,163.46,161.67,155.75,161.25,155.86,153.61,148.05,148.05,152,152.46,155.95,163.32,165.64,172.68,170.68,175.27,174.53,176.35,175.43,177.98,178.62,176.55,175.7,177.73,171.86,174.68,172.68,174.78,174.68,176.9,177.68,183.14,180.96,182.88,175.05,165.72,178.94,177.43,175.49,171.58,171.61,169.11,172.72,176.18,175.53,174.06,175.29,175.01,176.05,180.04,181.13,181.13,176.29,176.19,177.01,173.93,179.58,180.23,181.03,180,191.38,199.29,199.08,197.47,192.07,190.2,181.7,182.72,186.73,186.68,189.96,190.2,190.6,192.19,192.08,192.65,196.99,200.75,202.89,202.99,206.77,210.32,210.13,209.95,210.18,209.22,208.93,211.11,205.78,207.94,214.49,216.6,219.75,220.17,218.83,221.75,222.75,225.3,222.25,218.17,229.67,225.94,227.58,223.12,224.85,224.59,227.48,229.57,228.38,228.38,230.54,227.54,223.9,208.71,213.27,210.05,198.34,199.49,201.11,204.01,203.47,206.84,202.78,197.83,198.14,203.55,210.29,208.38,209.12,208.15,207.49,207.49,209.8,209.51,209.75,205.61,211.83,225.77,226.96,228.88,235.89,235.83,237.68,238.1,236.94,236.94,233.89,238.78,238.49,244.51,248.32,253.86,250.56,251.14,258.56,262.3,257.91,261.18,255.55,248.14,227.07,239.7,243.12,231.13,246.61,242.3,247.19,256.53,261.93,259.1,259.1,264.67,256.63,257.31,261.32,262.01,261.46,257.15,246.74,251.34,250.4,257.32,256.98,256.27,260.68,265.39,263.21,264.31,264.95,266.16,256.08,265.2,264.12,256.99,247.55,259.78,239.63,235.2,246.08,246.08,234.88,239.45,240.4,235.24,227.66,228.89,242.17,240.4,249.28,245.99,245.98,252.41,251.16,243.37,243.02,237.89,235.04,230.22,239.32,240.5,238.98,241.36,240.47,247.57,254.02,264.24,266.07,271.79,276.41,270.46,271.34,260.93,261.41,263.21,261.33,259.53,257.89,263.03,263.19,264.88,264.88,264.15,268.82,267.97,273.74,281.43,281.66,281.74,279.35,278.7,276.93,279.01,278.82,283.61,281.86,281.68,276.45,278.73,273.2,266.66,254.09,257.14,250.47,255.93,251.73,257.4,251.66,251.66,257.92,262.81,264.85,269.1,263.02,266.95,264.92,263.73,269.57,267.45,267.8,266.59,265.02,264.28,267.63,270.79,267.79,259.41,260.18,261.9,266.31,267.88,269.93,273.03,274.59,272.51,270.74,272.15,277.79,275.29,273.55,260.14,263.35,269.17,279.27,283.54,289.26,293.17,291.55,295.92,295.2,298.25,298.25,301.46,295.85,289.79,288.87,291.92,289.87,284.99,288.32,293.73,291.07,287.98,289,282.95,279.94,282.33,285.21,283.63,284.14,298.61,307.47,304.41,304.68,296.77,286.75,282.4,282.16,261.07,249.85,261.97,250.11,261.22,258.27,254.52,243.51,245.69,234.9,211.89,220.85,210.7,197.24,215.71,224.03,231.76,228.37,225.02,224.27,227.17,218.88,218.54,201.4,211.78,209.53,215.06,174.72,153.76,158.41,153.77,153.77,154.08,162.63,163.35,170.09,167.21,173.66,180.68,166.94,166.94,168.2,156.85,161.36,157.46,158.22,158.21,155.62,152.57,156.14,147.18,143.56,137.68,135.03,135.03,141.43,139.38,142.01,141.86,144.75,136,144.71,152.37,148.58,151.5,154.32,158.14,159.86,159.25,158.16,161.22,166.75,166.75,158.08,158.63,167.72,170.17,146.65,139.84,145.99,152.75,153.79,158.52,159.33,162.58,156.65,157.44,155.62,160.63,162.45,164.2,167.19,167.19,166.44,168.47,165.52,169.15,168.62,166.93,165.14,163.91,166.24,166.59,166.32,161.57,158.6,160.07,171.23,172.69,179.17,175.92,180.44,179.52,186.71,185.32,195.45,188.61,184.66,187.94,187.55,188.34,190.8,193.69,194.45,200.43,200.04,202.9,203.79,201.11,204.12,203.53,201.9,196.26,199.99,199.01,197.96,197.96,200.27,202.6,203.13,198.61,189.24,190.55,192.33,191.76,194.66,194.46,191.11,183.94,184.81,180.84,179.39,168.37,172.18,169.57,170.22,166.33,161.25,164.76,161.73,156.54,154.23,154.23,152.3,149.12,147.82,143.94,142.15,151.95,150.12,152.78,154.61,157.72,160.18,155.35,157.54,153.69,154.11,162.45,162.7,163.74,161.26,162.21,160.96,169.23,173.45,174.51,176.57,172.38,172.94,172.94,170.26,167.05,167.16,170.08,176.69,178.1,177.74,177.54,180.33,180.83,178.98,182.04,186.65,189.84,184.23,186.03,185.76,186.43,179.28,175.24,171.28,160.23,161.89,163.52,168.16,163.83,160.93,165.82,159.46,158.08,169.55,181.47,178.38,181.95,182.21,172.61,175.8,171.93,171.31,177.45,177.99,177.99,174.44,179.32,190.99,189.83,191.8,194.64,195.87,195.8,193.33,191.49,192.4,191.24,188.01,183.5,185.78,183.33,189.38,188.44,182.51,184.96,184.89,183.87,192.66,193.36,195.87,188.32,192.02,194.49,197.63,198.2,208.66,206.36,206.45,202.41,208.28,207.85,207.3,209.18,217.34,219.73,215.62,215.71,213.6,215.27,223.67,222.73,220.62,221.38,220.78,221.21,222.73,221.62,222.92,216.97,225.57,221.01,224.4,223.33,224.09,235.05,230.58,231.9,231.9,230.3,222.35,220.66,222.53,221.8,225.45,225.45,227.37,230.94,238.09,238.01,239.24,242.58,243.87,250.2,254.35,253.77,253.55,253.55,254.16,251.69,246.86,250.03,254.93,250.84,251.9,254.95,255.42,258.23,259.61,267.75,262.76,260.94,264.51,264.88,264.88,263.46,265.76,268.69,266.16,255.23,263.49,260.91,261.19,251.23,255.37,262.6,266.45,270.16,267.34,279.43,284.66,289.6,287.73,307.93,307.93,315.13,334.4,328.02,312.47,290.38,278.45,284.4,268.41,286.97,293.73,282.53,302.32,290.39,282.69,260.8,277.42,261.9,229.85,255.91,208.69,230.87,215.51,226.3,218.63,226,264.78,260.99,273.34,268.55,282.21,280.1,258.28,271.46,259.18,285.2,275.24,283.66,279.41,279.41,286.74,301.72,298.42,313.14,310.62,305.02,286.38,304.06,301.79,307.71,315.67,309.6,317.14,310.57,300.48,309.52,312.12,316.43,323.95,332.06,342.81,331.63,330.68,341.32,360.89,371.92,374.26,381.26,372.98,383.65,383.65,370.53,362.35,360.73,377.24,374.3,375.1,372.73,372.61,379.13,374.24,384.49,398.12,373.87,379.66,389.92,385.44,392.56,391.8,393.64,404.92,401.66,392.54,403.36,389.12,391.03,403.69,405.06,408.55,408.55,418.2,419.58,434.22,446.67,445.4,427.26,441.06,434.69,430.76,433.6,446.74,439,443.68,430.55,433.3,442.95,434.19,444.82,451.13,451.16,467.97,477.22,479.73,481.8,476.02,474.55,461.16,486.25,486.37,491.51,524.37,521.12,515.93,516.03,539.09,540.65,541.92,542.9,536.74,558.82,568.46,587.44,609.78,553.2,536.5,536.5,506.34,540.43,523.29,517.03,547.12,552.16,531.91,529.74,518.09,532.03,537.15,515.3,524.83,547.18,554.03,562.14,575.09,578.66,555.19,579.85,583.85,593.52,588.19,584.96,604.65,605.6,599.1,593.77,587.04,573.7,579.98,574.85,567.89,577.63,558.55,569.41,536.69,553.56,532.74,534.73,553.37,586.3,601.85,618.94,579.35,542.77,570.31,571.96,565.17,574.44,570.49,570.77,571.26,556.27,558.5,550.75,562.52,562.52,563.65,569.61,569.12,575.69,569.38,576.27,578.33,567.42,549.6,551.37,553.11,565.67,567.87,562.85,567.05,564.11,566.67,564.37,552.94,552.28,552.28,548.29,550.13,558.74,554.88,557.37,569.75,536.16,567.17,564.31,578.96,573.15,575.15,561.06,546.57,546.57,553.62,568.09,589.42,582.83,580.31,571.04,549.05,554.71,552.11,562.62,576.21,575.09,580.78,577.66,613.7,606.24,627.53,648.21,635.9,635.9,651.59,633.56,630.28,634.43,610.17,601.08,616.26,565.61,582.91,588.32,569.81,544.25,525.78,529.66,492.75,532.15,529.94,552.27,546.42,560.67,564.92,567.05,540.75,545.99,560.46,555.55,537.37,532.79,545.71,550.35,547.09,567.35,587.05,587.05,594.52,589.16,601.15,608.52,612.05,646.43,666.43,649.33,685.89,676.34,652.93,644.83,652.87,631.19,648.83,657.87,653.78,649.31,651.35,637.96,630.61,609.98,614.54,617.28,629.57,606.34,608.06,584.78,580.82,605.38,602.08,595.72,597.84,621.08,637.2,663.56,665.08,667.3,658.29,690.45,690.45,691.3,713.13,721.27,747.14,748.87,741.98,737.79,740.62,757.63,765.86,756.07,757,793,792.21,783.22,802.75,810,816.3,808.88,849.43,851.21,850.18,859.08,870.77,870.77,879.76,865.87,845.94,852.2,871.85,860.69,843.33,806.13,771.91,798.2,791.07,824.99,832.81,831.28,820.06,816.41,828.94,835.7,828.77,839.44,842.21,861.71,877.14,865.63,862.61,847.35,837.28,846.03,858.06,847.94,827.03,809.27,841.48,884.75,933.29,926.28,944.13,937.97,962.11,964.32,951.44,953.82,951.91,970.91,970.91,963.21,949.48,942.6,955.39,941.54,945.36,949.57,945.36,930.83,897.38,903.03,932.57,955.56,938.52,920.62,879.78,872.04,880.5,881.61,838.68,869.24,879.82,895.76,885.39,879.61,878.59,889.98,924.28,929.21,944.51,947.4,939.45,964.49,965.93,984.63,1050.56,1039.25,1060.08,1086.69,1097.74,1122.13,1130.51,1266.65,1264.56,1309.28,1303.03,1252.11,1291.68,1291.68,1276.17,1283.73,1243.69,1346.3,1401.98,1358.24,1349.31,1388.76,1388.76,1338.99,1418.6,1388.84,1336.1,1365.47,1304.56,1276.68,1378.26,1352.71,1295.93,1283.52,1196.94,1204.42,1294.61,1206.55,1181.64,1178.15,1235.79,1249.6,1259.8,1259.8,1315.27,1288.79,1275.15,1257.51,1250.07,1280.25,1244.93,1173.27,1197.66,1158.09,1164.59,1182.32,1190.05,1129.53,1145.13,1145.13,1100.97,1065.43,1026.46,993.48,993.39,948.85,967.89,932.7,970.78,1040.74,1047.2,1072.87,1017.87,1033.64,1051.03,1067.18,1135.05,1097.61,1017.92,1031.43,1126.13,1126.81,1041.63,1004.87,1004.87,994.16,951.52,1009.37,1026.76,1036.45,997.85,1029.43,1007.93,974.86,907.53,914.42,978.17,963.04,939.33,906.6,976.43,1041.16,1052.64,1124.34,1136.29,1127.36,1089.53,1196.47,1177.01,1199.4,1217.98,1176.92,1159.75,1135.35,1162.89,1102.16,1037.38,1028.92,982.64,931.55,913.99,943.7,903.54,903.54,925.85,943.49,913.06,857.85,829.45,845.9,798.55,782.7,840.8,788.31,830.22,833.15,864.27,800.94,793.75,720.43,747.85,706.83,687.49,752.57,733.78,772.59,719.92,727.83,709.55,718.22,686.6,721.5,758.73,799.53,799.53,793.62,778.66,832.73,795.66,798.47,804.42,792.6,767.1,721.45,665.05,673.08,702.45,663.1,674.95,674.95,704.11,695.36,689.62,727.91,716.99,679.29,660.59,644.31,617.28,617.28,636.02,643.08,674.02,673.17,644.01,641.04,644.52,653.36,669.94,684.35,722.22,756.86,767.19,736.12,723.58,702.71,756.14,764.38,771.99,783.81,787.42,803.02,816.7,807.1,756.26,726.21,769.18,762.6,795.2,808.93,802.42,779.3,797.92,758.64,724,730.25,731.99,761.36,691.11,671.6,657.44,641.55,592.37,580.04,580.04,572.31,582.89,594.62,611.5,616.51,558.11,557.99,549.53,560.96,568.78,560.03,563.64,533.89,531.97,519.73,527.6,541.32,519.39,515.95,531.8,559.64,561.43,558.07,513.27,496.02,492.45,488.79,508.34,477.19,505.28,508.64,512.21,518.29,529.85,535.5,563.64,548.12,560.03,587.99,573.67,575.62,561.85,570.44,601.68,607.84,620.64,585.53,669.43,693.95,692.59,708.36,676.23,666.33,654.94,651.03,681.67,702.11,702.11,691.53,672.7,664.71,719.29,728.3,717.29,705.98,679.5,685.16,729.74,722.6,745.3,768.12,751.21,720.52,704.32,690.85,683.67,701.35,651.96,646.31,646.31,600.19,596.58,620.68,621.15,621.15,608.44,626.88,606.31,631.56,664.24,676.19,680.1,701.77,718.27,718.27,752.4,738.58,712.57,758.22,815.77,818.83,821.29,841.65,865.58,814.45,830.39,890.15,922.71,896.82,896.36,942.43,943.79,949.4,903.84,926.07,976.35,967.55,935.16,909.06,909.06,877.91,882.12,1005.8,989.74,998.87,986.76,964.74,990.93,1015.41,1001.13,989.82,1027.78,996.11,976.09,976.13,1022.76,1029.77,1085.58,1093.4,1100.84,1113.55,1124.98,1155.71,1138.2,1127.66,1122.52,1146.91,1163.87,1180.62,1188.61,1166.85,1142.54,1149.17,1149.17,1172.2,1154.78,1126.13,1124.77,1137.31,1147.68,1175.94,1187.16,1152.01,1152.65,1149.38,1115.33,1145.72,1157.2,1179.43,1228.77,1199.02,1181.68,1171.48,1219,1239.02,1214.37,1227.71,1214.66,1204.55,1230.6,1241.65,1282.67,1346.42,1328.83,1325.09,1304.35,1297.97,1614.28,1655.34,1655.34,1704.86,1608.08,1690.36,1671.53,1664.9,1642.93,1592.82,1636.81,1647.86,1678.12,1743.58,1827.52,1812.9,1814.56,1814.56,1861.99,1829.56,1828.71,1794.03,1727,1779.87,1747.61,1735.08,1797.98,1802.7,1802.7,1798.62,1789.52,1806.52,1792.8,1802.36,1865.99,1954.18,1932.59,1974.75,2018.66,2000.94,1934.76,1883.29,1896.16,1941.52,1931.87,1950.91,1987.04,1986.14,1976.71,1881.59,1892.04,1899.05,1930.38,1898.37,1808.69,1801.64,1736.48,1859.65,1867.6,1848.31,1842.27,1840.36,1996.26,1941.05,2002.59,2004.59,1955.92,1990.65,2073.49,2093.89,2097.76,2061.8,2061.8,2063.46,2000.26,1965.4,1936.97,1920.22,1907.13,1933.27,1937.35,1865.9,1868.71,1849.75,1795.3,1743.36,1768.57,1794.58,1781.36,1805.04,1831.43,1848.86,1903.39,1849.62,1871.89,1899.39,1945.04,1924.26,1946.57,1989.42,1995.32,1932.25,1959.2,1867.52,1793.48,1789.44,1759.09,1826.59,1855.83,1775.75,1713.99,1721.39,1749.48,1733.29,1798.96,1849.16,1912.87,1944.58,1953.25,1979.56,1995.54,2054.4,2066.52,2110.55,2077.91,2103.07,2095.34,2142.56,2122.79,2070.6,2070.6,2030.64,2050.45,2032.56,2046.12,1987.89,1987.67,1934.33,1979.22,1934.03,1980.49,2019.17,1981.81,2025.59,2043.91,2055.04,2077.99,2128.45,2108.34,2044.88,2082.24,2075.44,2075.44,2094.53,2100.39,2104.86,2104.86,2047.31,2021.85,2040.08,2086.79,2220.93,2258.63,2310.06,2330.12,2325.36,2325.36,2396.43,2382.45,2427.24,2528.57,2535.5,2544.81,2608.1,2618.94,2594.03,2654.98,2668.11,2615.11,2678.87,2812.03,2946.85,2899.71,2979.45,2959.98,3065.9,3070.79,3065.69,3141.01,3088.22,3086.3,3086.3,2951.95,2867.79,3338.14,3349.99,3361.68,3345.06,3300.95,3362.53,3497.14,3622.87,3653.77,3770.06,3938.75,3720.24,3645.69,3906.62,3863.05,3737.92,3733.38,3759.64,3799.72,3841.12,3886.3,4007.61,4037.91,3934.16,3835.94,3840.44,3840.44,3840.74,3802.02,3781.28,3651.26,3740.64,3703.45,3627.84,3699.46,3851.49,3748.21,3655.34,3715.44,3571.78,3598.81,3238.76,3379.79,3503.26,3386.55,3512.15,3729.04,3729.98,3672.38,3529.53,3647.52,3773.84,3916.27,3848.86,3842.82,3772.05,3820.13,3842.27,3882.95,4022.1,4010.58,3930.68,4028.48,4054.23,4035.7,4411.82,4525.3,4525.3,4841.19,4880.46,4696.63,4659.78,4887.9,4948.97,5204.12,5142.83,5138.16,5176.5,5139.09,5321.43,5508.87,5605.36,5567.1,5762.62,5762.62,5558.6,5379.66,5020.08,5359.26,5372.44,5270,5250.88,5283.18,5213.9,5452.34,5452.34,5348.21,5448.94,5584.1,5734.14,5414.94,5493.15,5459.14,5370.74,5014.98,5146.74,5012.43,5250.88,5210.5,4856.02,4772.29,4805.44,4742.96,4408.88,4973.75,4641.8,4559.35,4269.47,4430.98,4204.02,4461.59,4452.24,4633.73,4936.35,5018.81,5221.97,5295.08,5525.45,5408.56,5461.69,5259.38,5498.67,5374.99,5453.19,5338.86,4997.98,5073.64,5073.64,4590.37,4514.29,4556.8,4370.63,4525.34,4594.62,4969.08,5063.86,5062.16,4963.55,4912.97,4818.62,5009.88,4930.4,4941.45,5137.39,5249.6,5272.13,5159.92,5161.62,4972.9,5051.54,5221.55,5309.53,5428.54,5648.28,5638.08,5729.89,5729.47,5868.45,5593.45,5768.57,5820,5865.48,6108.17,6103.07,5931.78,5967.91,6015.94,5972.59,6003.61,5922.43,5642.76,5754.97,5782.59,5946.66,6188.93,6327.91,6274.78,6174.05,6302.84,6216.98,6237.81,6034.64,5956.86,6248.43,6200.83,6233.98,6033.36,5781.32,5819.57,5752.42,5752.42,5876.1,5892.25,5961.53,6168.95,6165.55,6054.19,5899.9,5740.94,5921.16,5837.42,5706.09,5610.46,5542.03,5479.12,5554.35,5725.21,5936.46,5959.83,5959.83,5947.51,5823.4,5843.8,5707.79,5878.65,6140.47,6351.29,5956.43,5955.16,5955.16,5776.64,5662.73,5600.25,5790.67,5677.19,5853.15,5853.15,5985.76,6250.98,6257.36,6061.84,5033.26,5482.52,5257.68,5298.06,5103.39,4958.45,5043.03,5305.71,5469.34,5518.65,5677.19,5644.46,5573.9,5750.29,5901.6,5901.6,5924.98,5917.76,5955.16,5713.74,5537.35,5382.21,5579.85,5106.79,5309.53,4847.94,4929.98,4985.66,4699.61,4789.71,4547.02,4622.68,4919.35,4912.55,5171.39,5080.44,4906.17,4995.01,5037.93,5002.66,5160.34,5129.74,4835.19,4736.16,4661.35,4606.52,4681.76,4693.23,4326.85,4008.5,4150.04,4093.08,4859.42,4572.1,4714.91,4705.56,4768.89,4441.19,4313.68,4313.68,4119.01,4203.17,4365.53,4523.64,4718.31,4621.4,4633.73,4629.48,4743.81,4866.65,4837.74,4825.84,4975.45,4988.63,4958.03,5227.92,5522.47,5752.42,5730.74,5754.97,5762.19,5711.61,5601.96,5645.73,5580.28,5580.28,5759.22,5729.89,5916.06,5743.49,5839.12,6002.34,6032.09,5950.06,6023.59,6062.27,6118.8,6070.77,6163,6034.22,6149.82,6125.6,6183.4,6183.4,6114.12,6127.72,6286.26,6558.71,6588.89,6704.92,6715.12,6515.78,6683.67,6772.5,6772.5,6725.75,6800.55,6922.96,6974.82,7009.67,6973.54,7255.34,7283.82,7353.1,7328.02,7284.24,7099.35,7258.74,7384.55,7374.35,7512.49,7459.78,7619.59,7560.09,7383.7,7650.62,7576.67,7625.97,7683.35,7765.38,7738.18,7784.93,7718.2,7736.48,7669.75,7736.05,7465.31,7455.11,7437.25,7565.19,7642.55,7725.85,7718.63,7657.85,7403.25,7403.25,7258.74,7251.94,7296.14,7098.93,7153.76,7257.89,7537.14,7530.34,7557.96,7554.99,7433,7237.91,7490.81,7509.08,7804.06,7583.89,7521.84,7552.44,7573.69,7729.25,7930.29,7958.35,8028.48,7974.5,7886.09,7864.84,8037.83,8184.89,7784.93,8004.25,7651.9,7643.4,7727.55,7787.48,7762.83,7699.93,7662.52,7742.43,7916.69,8138.99,8544.47,8799.91,8623.53,8606.52,8793.11,8445.01,8297.1,7994.05,7997.02,8460.31,8209.97,8237.17,7942.2,8082.88,7931.14,7708.43,7927.74,7677.82,7603.02,7759.01,7557.96,7661.67,7661.67,7523.11,7647.22,7712.68,7633.19,7794.28,7753.05,7886.52,7861.86,7811.28,7690.15,7438.95,7492.93,7553.71,7265.54,7401.55,7692.7,7807.46,8042.08,8016.58,8016.58,8098.18,8000,7971.1,7926.89,8026.78,7995.75,7958.35,8037.83,7864.84,7857.19,7860.59,7897.57,7784.08,7950.27,7915.42,7915.42,7568.59,7791.73,7856.34,7976.62,7925.62,8012.75,8140.26,8182.34,8123.69,7889.07,7665.07,7403.68,7305.49,7880.57,8077.36,8013.6,8077.78,7945.6,7770.06,7770.06,7861.86,7989.8,7986.4,8068.01,8141.54,8196.79,8311.98,7858.46,7531.19,7756.03,7652.75,7779.83,7792.58,7557.96,7763.26,7853.36,7906.92,7784.08,7661.25,7787.48,7732.65,7667.62,7589.42,7340.35,7465.31,7446.6,7594.52,7278.29,7120.18,7020.3,7412.6,7469.98,7539.69,7539.69,7550.31,7569.87,7739.03,7816.81,8017.43,8046.33,8352.35,8452.66,8430.56,8572.1,8588.25,8495.59,8606.95,8485.39,8852.19,9206.67,9060.46,8893.85,8482.41,8434.81,8436.09,8351.93,8833.49,8989.48,9146.74,9326.96,9383.91,9598.55,10019.76,9576.88,9449.37,9376.69,9498.25,9329.93,9152.27,9152.27,9132.29,9036.23,9106.36,8974.18,9536.07,9470.62,9127.62,9293.81,8717.46,8867.92,8848.79,8518.54,8707.68,8721.28,9029.86,8815.64,8698.33,8955.05,8955.05,8868.35,8502.39,8458.19,8319.63,8183.19,8286.9,8504.52,8397.83,8280.95,8280.95,8311.55,8370.2,8675.8,8618.85,8966.53,8650.73,9002.23,9031.98,8815.22,8620.13,8640.1,8810.54,9013.28,8873.02,8791.41,8352.35,8373.6,8076.08,8289.87,8532.57,8782.91,9008.18,9317.61,9307.83,9519.07,9246.63,9244.5,9524.6,9576.03,9570.08,9563.7,9339.71,9247.05,9216.87,9126.34,8861.12,9055.36,8911.27,9689.94,9246.63,9383.91,9241.95,9538.2,9709.91,9791.1,9791.1,9594.3,9506.75,9281.05,9278.08,8966.53,9017.96,9091.49,9322.71,9447.24,9664.44,9727.76,9584.95,9545.43,9566.25,9727.34,9657.21,9706.94,9812.35,9943.68,10154.07,10168.53,10093.29,9796.2,9745.19,9619.38,9712.89,9406.01,9233.02,9101.26,9227.07,9200.72,9434.49,9019.66,8966.53,9180.75,9263.2,9154.39,9081.29,8697.91,8588.25,8785.04,8506.22,7718.63,7932.84,7594.09,7178.41,7384.12,7063.65,6921.69,6636.49,6607.59,6416.32,6204.65,5335.46,7015.19,6604.19,6345.77,6345.77,6396.34,6396.34],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,96.66,96.57,92.74,92.53,95.25,94.76,98.49,98.05,97.99,98.12,101.04,101.31,100.74,103.25,103.37,106.46,105.9,106.29,108.78,108.78,111.94,112.04,109.46,108.96,108.96,110.64,115.74,115.62,116.77,117.93,117.21,117.14,117.07,121.23,121.23,120.12,121.54,124.29,124.79,126.92,129.82,129.75,128.75,128.98,127.79,128.46,127.09,128.26,128.15,131.43,131.29,133.63,137.26,137.28,143.08,143.27,142.65,137.14,138.81,138.81,141.44,139.46,130.53,131.04,125.55,127.47,127.48,127.72,128.27,128.09,126.75,125.88,124.87,124.26,125.52,131.55,130.39,133.62,133.34,133.55,127.82,130.03,129.91,134.18,137.78,141.47,141.43,141.71,141.9,152.21,154.85,150.42,152.3,154.26,159.29,157.41,151.36,155.01,155.01,153.7,153.1,155.78,154.25,155.82,157.06,160,158.15,157.37,160.14,164.61,162.6,158.59,150.65,157.23,156.63,163.81,165.83,164.75,165.62,161.06,161.64,156.08,159.63,158.49,158.24,154.94,158.18,161.55,165.79,165.79,170.86,173.88,173.55,173.29,177.1,179.92,183.38,188.66,182.19,183.06,191.69,194.1,191.38,189.37,188.56,189.8,191.92,195.09,195.52,192.48,184.77,189.29,183.94,184.38,179.8,179.8,166.78,157.47,159.71,161.15,166.85,168.02,164.9,167.13,162.95,167.37,165.85,168.22,167.45,174.65,173.16,175.33,170.54,170.85,164.93,162.95,166.17,176.98,181.99,181.1,186.22,185.36,181.22,182.48,185.5,184.75,185.04,179.44,177.17,172.27,174.05,179.87,179.96,177.47,176.25,177.12,180.08,181.47,181.22,181.22,178.25,175.67,178.77,175.1,185.44,184.96,186.74,192.56,193.66,196.31,191.26,190.65,186.87,179.02,175.91,176.04,173.86,173.16,173.92,174.14,177.51,181.02,181.18,181.97,174.86,181.31,180.81,181.36,181.3,178.77,181.39,183.38,179.39,175.96,171.84,172.01,166.14,166.31,163.61,163.21,169.04,163.72,152.59,156.07,154.39,156.05,155.21,154.49,154.49,160.82,157.4,158.73,159.34,160.64,157.42,162.05,159.39,159.39,160.9,161.54,161.92,156.81,157.48,156.3,155.62,154.85,159.73,158.7,160.68,167.71,173.89,172.87,172.29,175.12,172.79,168.83,167.74,169.11,165.82,165.82,161.78,158.9,160.8,158.75,163.44,161.76,160.42,161.42,171.53,170.15,170.71,172.32,171.44,171.44,173.39,177.01,175.69,178.47,179.26,179.88,176.37,172.16,174.82,178.22,176.33,180.66,178.08,175.28,169.86,170.29,175.91,160.73,158.28,160.99,165.03,164.34,170.34,171.06,171.06,170.7,169.95,176.51,179.51,182.25,178.97,174.92,168.74,170.87,169.97,167.35,169.44,167.81,166.82,176.17,174.3,166.55,166.02,163.85,159.88,158.35,161.4,157.61,153.75,155.1,142.35,131.44,135.7,135.7,128.74,136.41,146.31,155.88,152.61,147.7,155.36,153.44,149.95,153.14,148.49,146.69,149.58,153.01,147.99,144.49,144.53,143.12,145.56,149.95,149.86,152.93,153.55,145.04,149.95,154.38,153.97,156.46,155.53,153.51,148.87,144.9,146.07,145.08,141.15,145.06,140.23,142.3,141.67,142.18,142.18,144.69,148.75,145.18,148.8,151.31,148.44,162.91,161.17,161.97,169.34,174.78,175.8,182.4,182.63,189.08,179.76,184.69,177.19,170.12,169.8,174.38,175.66,178.43,174.87,170.85,158.51,158.51,157.64,157.51,162.41,164.42,162.64,161.49,162.59,158.12,164.54,165.13,163.28,159.89,154.6,151.66,157.42,156.36,151.53,147.96,152.02,153.4,178.23,177.53,174.38,193.54,188.83,179.71,181.26,181.73,177.26,172.7,171.04,155.77,157.27,164.13,164,163.22,164.6,162.79,159.01,155.52,154.57,153.81,153.81,147.33,143.15,143.25,134.22,145.57,142.48,148.14,147.59,150.52,150.34,145.3,152.47,152.12,152.51,152.8,153.47,157.85,156.8,135,158.42,153.49,150.32,143.7,133.57,127.76,134,130.98,128.61,131.95,132.36,141.03,138.58,134.57,132.57,133.06,149.98,147.1,160.54,168.72,170.74,168.21,172,175.55,176.63,174.08,173.9,177.52,179.18,178.72,168.92,172.72,175.4,177.67,180.66,180.23,177.18,172.44,172.44,166.14,176.42,175.36,177.38,173.96,178.71,182.79,183.41,183.41,185.12,182.53,186.19,187.01,186.93,192.12,186.47,177.66,171.85,169.78,160.81,163.05,150.62,150.62,166.27,161.19,170.24,169.69,158.13,153.15,161.99,170.79,170.99,172.61,175.9,177.07,170.51,175.62,176.45,177.09,154.12,154.12,152.42,146.64,148.64,151.46,151.12,151.67,157.44,156.55,159.19,159.54,163.85,161.75,156.8,155.92,159.51,158.99,157.13,154.89,156.99,156.99,155.84,154.27,148.5,150.27,152.34,151.88,160.48,163.1,150.31,145.5,141.01,140.85,141.03,144.88,148.34,144.48,147.34,147.85,140.44,137.41,136.38,139.51,139.72,134.88,132.79,136.53,140.13,142.07,142.7,147.45,145.77,148.79,136.54,140.2,139.3,138.85,140.76,136.87,136.5,135.83,139.38,138.3,139.33,139.33,133.97,134.56,131.89,126.26,119.9,123.12,121.71,119.32,124.46,130.04,130.2,125.97,124.84,123.38,122.13,115.75,118.45,118.27,116.42,107.6,104.71,104.57,98.27,99.68,97.2,97.2,96.22,96.81,95.97,94.41,91.26,98.72,100.24,105.01,104.27,108.55,110.7,106.7,109.07,109.59,114.74,114.59,115.45,111.98,113.12,114.03,112.05,111.8,113.62,113.94,115.83,114.5,119.77,119.77,118.86,117.45,117.31,121.82,121.66,124.96,129.26,128.69,129.95,129.28,131.64,130.37,132.66,135.06,116.67,116.28,120.22,123.53,123.19,119.24,119.49,116.42,117.66,119.02,121.51,119.83,116.77,119.82,111.98,109.95,112.15,115.66,115.16,112.6,113.27,107.79,109.63,109.16,109.93,113.05,115.04,115.04,114.73,112.52,117.06,115.97,118.19,120.1,125.99,125.37,125.03,123.81,124.82,124.15,125.74,122.69,123,113.81,116.61,123.68,123.46,122.82,124.77,123.97,118.82,118,121.21,122.4,124.68,124.79,126.4,131.02,131.5,132.44,133.58,131.02,129.26,130.32,129.86,152.8,167.31,167.1,161.24,160.62,160.58,159.75,161.88,161.75,166.52,171.09,171.9,175.96,178.43,176.48,178.13,179.57,178.46,183.32,179.59,180.92,169.81,171.5,167.71,168.92,168.92,168.23,170.75,171.43,169.81,168.45,171.27,173.12,177.87,179.84,183.4,182.74,194.52,193.24,200.46,206.02,206.81,213.76,216.83,216.83,219.73,219.45,211.45,213.3,219.39,225.89,230.24,239.17,250.94,245.43,243.8,267.62,274.28,264.38,261.82,260.3,260.3,279.01,290.41,291.76,288,284.53,289.06,296.24,326.74,331.72,397.72,452.3,374.62,381.89,381.43,393.27,394.85,391.23,409.95,407.93,407.93,437.69,467.79,458.6,459.41,425.14,407.87,397.1,346.22,340.6,379.17,380.13,382.16,369.44,358.7,310.01,329.05,323.39,285.82,278.72,226.94,219.36,184.18,218.05,217.99,221.44,257.5,274.96,269.3,262.27,256.03,267.18,245.54,231.73,244.75,263.23,278.12,279.85,292.17,292.17,331.91,361.97,372.13,379.98,384.4,380.56,350.15,373.3,359.8,369.75,407.28,392.17,408.17,398.67,357.6,388.12,391.7,399.03,397.74,417.82,413.67,412.71,403.3,409.61,407.49,414.86,412,415.85,421.99,416.52,416.52,417.54,418.23,410.88,425.76,457.93,449.5,450.21,440.74,451.59,484.36,479.64,522.66,496.04,476.89,505.25,500.78,505.71,511.91,510.35,507,510.8,489.93,502.74,489.36,514.66,550.59,570.89,616.29,616.29,699.36,708.68,696.45,710.93,787.6,763.34,773.4,788.3,765.16,765.27,837.75,799.69,811.92,771.5,722.52,785.03,752.85,764.38,758.46,729.53,757.19,758.21,757.2,759.52,740.73,723.32,700.79,792.76,826.53,841.68,935.98,962.21,957.85,1020.72,1045.27,1027.02,1031.68,1097.88,1141.52,1128.59,1270.45,1211.12,1140.55,1037.63,1066.49,1066.49,841.86,933.82,946.72,950.23,1069.8,1146.64,1126.25,1079.52,1127.24,1145.7,1081.56,969.71,988.65,1038.5,1073.83,1068.4,1093.74,1142.57,1058.26,1085.25,1055.43,1084.29,1085.87,1106.47,1127.63,1138.72,1176.07,1144.4,1120.92,1098.38,1075.72,1077.5,1085.53,1072.38,1071.49,1082.7,1035.13,1047.39,989.29,1021.08,1080.72,1073.27,1116.89,1096.14,1073.99,1046.2,1063.46,1049.77,1041.45,1040.41,1125.87,1240.67,1272.87,1248.24,1330.44,1415.92,1463.39,1463.39,1493.37,1447.07,1490.82,1450.18,1512.8,1527.23,1636.14,1656.84,1541.1,1598.69,1555.14,1631.22,1614.45,1587.73,1672.19,1771.87,1656.79,1632.52,1646.9,1687.16,1687.16,1692.05,1697.91,1771.31,1799.08,1860.52,1874.13,1927.34,2080.46,2243.58,2068.1,2165.61,2178.28,2154.29,2106.26,2106.26,2153.15,2168.19,2154.27,2158.47,2245.56,2251.4,2203.14,2129.89,2023.07,2141.06,2225.14,2179,2167.01,2172.73,2201.25,2165.66,2051.86,2069.29,2080.66,2080.66,2029.93,2034.85,2007.39,1991.89,1821.59,1781.66,1891.75,1739.29,1722.16,1831.61,1750.05,1665.31,1584.34,1524.45,1435.35,1717.26,1703.19,1783.6,1768.64,1804.86,1725.68,1789.24,1665.2,1669.56,1708.14,1688.15,1606.85,1632.65,1577.38,1558.46,1620.49,1702.86,1687.1,1687.1,1761.8,1763.26,1710.61,1743.32,1726.04,1789.67,1943.5,1866.79,1883.67,1886.04,1821.92,1833.04,1897.1,1834.82,1859.58,1882.01,1796.71,1770.34,1725.98,1808.69,1746.12,1717.32,1710.53,1691.67,1714.18,1603.71,1573.53,1503.9,1457.5,1503.52,1470.6,1473.26,1436.52,1495.97,1480.93,1546.09,1541.63,1578.45,1608.33,1593.97,1593.97,1590.61,1542.73,1460.43,1527.25,1542.75,1538.83,1526.57,1555.48,1554.89,1574.78,1528.04,1542.09,1572,1589.1,1582.78,1590.12,1673.9,1733.17,1712.91,1755.86,1735.57,1732.87,1728.33,1730.83,1730.83,1681.57,1643.51,1664.31,1674.87,1748.16,1704.42,1665.77,1658.68,1642.41,1647.51,1683.92,1670.64,1655.26,1640.27,1676.58,1643.84,1649.45,1726.88,1751.99,1809.27,1809.45,1812.46,1821.92,1782.33,1819.7,1810.09,1804.56,1841.35,1828.4,1749.36,1697.2,1756.55,1716.98,1734.3,1800.68,1806.27,1813.18,1787.58,1815.01,1863.43,1875.69,1871.53,1867.2,1870.21,1870.21,1919.54,1921.96,1924.48,1877.09,1894.25,1898.05,1926.96,1929.92,1936.29,1861.54,1885.02,1917.04,1921.37,1974.28,2017.54,1982.36,1991.92,1977.05,1976.39,1992.48,1990.08,1995.59,2023.28,2002.57,2019.02,2054.15,2067.82,2086.27,2149.27,2218.31,2203.42,2207.32,2279.22,2319.19,2612.84,2596.45,2645.98,2745.87,2840.1,3081.25,2987.97,3094.69,3135.61,3115.67,2964.87,2609.37,2722.7,2711.38,2634.66,2583.6,2688.99,2776.39,2795.18,2898.89,2949.39,2827.43,2845.2,2845.2,2758.31,2898.71,2918.52,2791.66,2765.14,2587.62,2572.43,2681.39,2725.27,2559.15,2592.88,2463.82,2443.68,2488.25,2363.14,2377.55,2294.36,2392.74,2572.07,2720.27,2720.27,2788.96,2775.01,2769.2,2728.79,2694.22,3058.79,2930.83,2774.12,2714.41,2618.19,2697.63,2713.64,2820.26,2629.92,2675.94,2675.94,2627.24,2538.37,2539.95,2406.43,2371,2341.42,2389.89,2113.76,2157.74,2388.13,2374.18,2308.94,2271.93,2353.97,2313.23,2350.6,2376.1,2306.11,2192.54,2232.71,2351.7,2354.15,2234.22,2184.84,2184.84,2094.46,1947.89,2041.53,2064.73,2219.13,2203.68,2243.24,2139.74,2137.19,2051.24,2101.77,2189.91,2137.21,2027.71,1953.83,2044.39,2142.13,2222.11,2308.26,2348.46,2534.11,2547.19,2584.95,2576.59,2783.6,2803.31,2789.08,2747.3,2765.12,2920.28,2782.12,2666.12,2695.44,2614.45,2488.09,2516.19,2606.49,2511.22,2511.22,2560.4,2621.23,2491.33,2571.84,2562.33,2544.41,2234.4,2247.37,2237.18,2219.97,2302.01,2318.1,2428.67,2226.39,2206.94,2006.7,2039.67,1871.3,1856.01,1962.04,1846.75,1941.69,1809.63,1808.64,1692.59,1720.63,1601.47,1679.58,1804.33,1936.65,1936.65,1933.15,1887.54,1975.83,1793.67,1822.46,1827.1,1849.89,1833.37,1776.18,1650.04,1689.45,1782.07,1629.87,1657.86,1657.86,1812.95,1805.68,1797.9,1879.26,1873.24,1779.5,1747.58,1716.86,1738.2,1738.2,1782.58,1772.38,1870.36,1917.93,1792.35,1782.61,1812.97,1822.71,1836.12,1839.79,1877.91,1892.97,2078.12,2082.22,2053.08,1979.86,2101.93,2148.43,2272.72,2273.68,2299,2351.09,2360.54,2204.03,2221.27,2167.04,2251.35,2192.25,2294.74,2365.8,2344.71,2325.08,2316.46,2269.02,2217.37,2267.39,2272.31,2264.46,2203.42,2178.41,2123.95,2107.97,2119.82,2066.67,2066.67,2098.87,2169.85,2212.37,2292.07,2328.32,2234.32,2314.48,2323.19,2320.14,2363.88,2361.28,2300.63,2207.25,2105.83,2111.03,2164.03,2201.28,2051.37,2028.73,1853.97,1907.81,1841.81,1821.31,1706.12,1705.28,1655.87,1661.53,1695.8,1567.84,1677.67,1684.1,1698.25,1585.36,1640.12,1615.72,1701.15,1718.13,1721.57,1747.81,1740.31,1742.45,1644.25,1646.77,1586.81,1507.34,1463.13,1358.28,1458.7,1498.85,1460.46,1487,1429.63,1400.95,1378.16,1283.93,1299.54,1401.18,1401.18,1398.58,1399.04,1383.06,1489.14,1489.14,1490.36,1395.45,1375.33,1331.12,1326.53,1369.44,1283.55,1231.01,1199.27,1205.92,1149.02,1146.26,1053.95,1052.19,958.72,941.9,941.9,834.44,862.05,931.73,942.13,942.13,826.79,869.16,843.92,864.73,916.05,909.01,942.43,945.03,936.16,936.16,1005.69,984.96,972.64,1020.45,1099.45,1100.53,1104.66,1225.81,1360.65,1274.68,1324.85,1387.49,1439.96,1453.04,1489.6,1505.28,1539.54,1585.66,1505.89,1488.68,1600.42,1638.59,1545.28,1593.23,1593.23,1509.56,1536.25,1545.51,1505.81,1588.03,1573.35,1550.86,1460.08,1512.77,1482.33,1435.68,1392,1322.56,1326.53,1334.49,1401.64,1380.15,1408.3,1377.7,1401.57,1511.17,1461.99,1470.17,1456.33,1467.04,1447,1482.87,1493.58,1586.73,1489.67,1472.92,1418.93,1415.41,1415.41,1411.2,1428.64,1380.84,1421.83,1414.95,1430.55,1409.67,1381.22,1246.61,1262.59,1243.24,1228.86,1175.94,1225.19,1256.71,1237.74,1226.11,1228.41,1232.92,1300.68,1313.91,1293.72,1289.06,1316.13,1284.77,1272.31,1273.61,1329.75,1352.92,1377.78,1444.55,1420.84,1398.89,1410.9,1477.44,1477.44,1538.55,1559.73,1587.19,1636.52,1664.36,1692.66,1717.6,1796.3,1869.26,1910.79,1978.71,1964.03,1957.22,1992.71,1992.71,2099.1,1984.45,2023.84,1962.57,1843.64,1913.7,1959.82,1969.46,2002.12,2140.17,2140.17,2160.51,2115.08,2098.94,2062.08,2063.46,2080.28,2125.48,2152.1,2220.94,2243.58,2227.67,2010.76,1988.73,2057.87,2028.96,2021.85,1955.77,2037.83,2045.41,1996.76,1943.53,1983.38,1941.62,1923.18,1909.8,1852.36,1876.45,1855.88,1833.78,1781.77,1725.47,1676.68,1648.15,1768.92,1783.53,1811.59,1759.43,1824.83,1826.59,1967.01,1964.87,1973.89,1873.93,1873.93,1961.73,1926.78,1923.49,1900.62,2092.44,2045.79,2075,2111.26,2098.64,2028.96,2038.29,2008.39,1955.69,1872.93,1889.07,1867.12,1839.43,1884.41,1913.78,1924.33,1885.55,1997.45,1988.96,1992.63,1986.05,2016.27,2011.45,1979.94,1920.66,1942.08,1949.19,1856.11,1683.48,1621.38,1622.07,1656.03,1624.67,1573.73,1585.51,1509.48,1536.1,1572.97,1671.25,1682.34,1677.06,1699.32,1698.78,1606.01,1641.72,1711.02,1815.8,1857.33,1786.58,1792.02,1801.96,1844.79,1791.33,1791.33,1800.81,1805.63,1887.01,1867.28,1836.22,1826.66,1801.8,1825.82,1830.79,1855.8,1864.98,1833.62,1812.74,1830.18,1920.13,1938.86,1928,1967.32,1890.22,1946.51,1931.52,1931.52,1962.65,1999.59,1936.42,1900.47,1900.01,1823.76,1819.78,1816.41,1839.05,1797.06,1789.26,1737.86,1674.15,1674.15,1681.95,1648.61,1620.54,1622.91,1596.98,1599.58,1589.56,1396.82,1401.57,1460.3,1465.35,1432.46,1444.47,1437.21,1384.82,1415.71,1434.68,1449.83,1480.5,1438.89,1407.45,1443.33,1533.12,1529.29,1529.29,1481.95,1489.67,1509.87,1468.26,1525.09,1527.61,1545.28,1544.05,1549.87,1438.97,1382.37,1350.24,1366.38,1341.07,1359.65,1357.89,1296.25,1242.86,1251.05,1329.29,1310.32,1343.51,1321.79,1306.57,1320.34,1358.89,1375.41,1344.51,1344.51,1340.15,1274.45,1287.83,1308.71,1261.22,1323.02,1352.85,1313.69,1335.41,1308.26,1235.06,1201.64,1188.94,1146.72,1124.69,1086.45,1106.57,1240.03,1301.6,1287.15,1484.17,1401.79,1376.63,1376.78,1385.81,1413.11,1359.96,1336.32,1315.29,1288.52,1314.68,1357.97,1330.74,1337.24,1357.28,1338.08,1427.19,1377.55,1328.83,1370.9,1370.9,1351.85,1347.57,1367.45,1362.02,1348.33,1336.71,1338.47,1360.95,1357.43,1329.21,1305.27,1355.98,1395.6,1361.49,1433.61,1413.88,1413.88,1388.72,1399.73,1396.44,1432.92,1501.91,1509.94,1513.46,1605.09,1768.76,1884.48,1884.48,1923.72,1934.58,2006.4,2013.51,1843.49,1898.56,1932.29,1962.27,1900.62,1906.21,1829.49,1923.64,1884.41,1651.97,1684.56,1681.11,1775.19,1702.68,1774.96,1658.63,1588.34,1521.11,1534.57,1466.65,1520.8,1529.68,1510.48,1589.56,1540.23,1637.82,1652.97,1703.45,1691.06,1707.65,1611.21,1685.09,1630.71,1600.12,1573.65,1577.71,1637.59,1637.59,1610.75,1678.13,1760.43,1611.74,1654.11,1729.83,1744.82,1757.67,1761.35,1734.5,1742.84,1737.71,1865.59,1822.23,1912.09,1944.75,1965.79,1944.37,1992.1,2001.05,1973.43,1904.6,1840.66,1912.71,1841.96,1870.03,1843.64,1826.2,1665.82,1676.22,1679.35,1692.82,1689.45,1688,1673.85,1667.12,1634.08,1992.25,2058.87,2007.78,1984.91,1969.84,1910.95,1904.29,1857.33,1923.11,2206.79,2270.88,2456.81,2676.93,2512.42,2525.8,2380.02,2452.99,2590.81,2646.34,2615.97,2597.7,2696.51,2589.66,2586.91,2546.07,2546.07,2639.91,2731.16,2687.79,2737.58,2826,2976.9,2981.26,3066.92,3248.8,3197.79,3336.45,3541.35,3670.15,3366.28,3335.99,3220.43,3293.39,3535.69,3535.69,3473.36,3301.5,3192.51,3088.72,2900.88,3139.2,3143.87,3016.21,3020.65,3020.65,3019.12,3084.67,3031.51,3275.19,3165.05,3262.03,3262.03,3243.45,3174.92,3154.04,3109.68,3037.55,3044.74,2975.98,3061.49,3094.53,2934.53,2999.77,2892.39,2862.94,2765.81,2682.52,2512.49,2573.76,2722.36,2721.6,2721.6,2708.37,2757.7,2710.59,2583.62,2528.02,2315.93,2224.15,2156.46,2240.82,2177.11,2080.66,2134.66,2014.97,2009,1699.09,1763.56,1897.49,1840.81,1911.94,1820.39,1723.26,1803.95,1807.01,1902.23,2129.23,2203.8,2080.82,2089,2015.73,1982.15,2053.28,2162.66,2044.26,1831.25,1784.29,1696.87,2081.89,1930.45,1929.76,1930.07,1943.53,1847.47,1846.09,1846.09,1740.01,1820.08,1917.75,1984.83,2179.41,2186.52,2233.56,2158.07,2145.52,2196.69,2143.53,2105.98,2112.64,2178.41,2281.21,2435.09,2555.09,2659.19,2622.02,2676.78,2616.43,2629.67,2559.3,2608.4,2595.4,2595.4,2775.52,2729.71,2741.41,2649.86,2621.02,2633.11,2539.64,2177.49,2257.34,2360.14,2494.06,2496.66,2440.67,2488.09,2517.31,2419.56,2463.16,2463.16,2464,2666.84,2604.04,2505.23,2491.69,2475.24,2429.58,2299.94,2414.21,2411.92,2411.92,2248.16,2277.76,2263,2370,2397.84,2423.77,2376.96,2460.25,2442.97,2521.29,2512.42,2540.1,2543.54,2335.05,2417.35,2490.24,2456.66,2440.14,2357.77,2314.63,2365.34,2361.21,2446.79,2464.84,2521.29,2593.03,2606.87,2595.71,2566.64,2528.25,2563.43,2518.69,2477.31,2448.32,2600.53,2650.93,2689.71,2673.87,2646.19,2553.56,2553.56,2519.07,2555.25,2589.21,2683.36,2649.4,2653.76,2660.03,2820.8,3028.3,3136.14,3224.71,3257.14,3188.23,3258.74,3321,3257.06,3386.63,3238.25,3368.35,3389.84,3401.39,3514.12,3334.69,3287.5,3466.63,3312.44,3355.27,3331.17,3162.53,3333.93,3282.99,3328.19,3279.24,3360.01,3422.11,3385.17,3357.41,3433.97,3317.25,3460.28,3522.46,3529.8,3366.05,3491.94,3582.27,3397.87,3534.09,3410.49,3285.13,3405.29,3362.38,3293.39,3074.57,3092.62,3127.57,3068.91,3089.87,3022.87,2991.2,3195.34,3207.73,3262.65,3262.65,3290.1,3289.87,3282.99,3416.84,3476.42,3480.01,3362.07,3404.83,3452.86,3417.98,3510.3,3635.35,3746.79,3573.78,3697,3680.4,3737.99,3713.75,3712.52,3712.52,3634.43,3515.5,3475.65,3439.63,3350.53,3454.54,3311.44,3299.59,3333.16,3403.6,3433.82,3420.35,3359.17,3354.35,3346.17,3346.17,3206.58,3299.82,3436.88,3434.58,3328.57,3295.69,3299.97,3186.01,3291.94,3226.16,3227.31,3105.32,3038.01,3144.32,3191.82,3252.17,3275.57,3189.91,3192.74,3192.74,3140.65,3145.93,3148.91,3149.76,3058.05,3131.09,3192.43,3124.97,3078.55,3084.74,3001.45,3104.78,3101.8,3034.34,3049.26,3053.54,3119.16,3021.19,2992.05,3025.39,3053.77,3004.13,2908.68,2814.3,2912.88,2929.56,2951.89,2846.04,2767.41,2717.32,2843.28,2916.02,2757.93,2757.93,2698.5,2651.31,2625.31,2643.43,2668.9,2695.44,2785.54,2997.78,2974.45,3064.09,3001.99,2955.49,2963.82,2858.35,2878.08,2896.21,2875.94,2851.32,2918.85,2989.14,3002.07,2978.05,3049.64,3149.53,3276.18,3403.53,3315.19,3405.59,3390.53,3229.45,3135.76,3090.79,3191.36,3195.87,3258.29,3258.29,3316.26,3368.04,3381.35,3333.09,3180.81,3240.92,3240.62,3200.46,2990.52,3127.8,3033.96,2918.54,3052.85,3108.53,3144.63,3094.99,3031.66,3063.1,3063.1,3097.98,2918.7,2872.2,2869.06,2904.17,3149.91,3216.91,3252.86,3009.25,3009.25,3210.56,3081.53,3013.92,3109.45,3118.7,3019.27,3030.13,3016.98,2990.97,2912.81,2826.61,2898.2,2860.57,2445.11,2394.17,2365.03,2351.42,2281.66,2362.2,2380.25,2463.39,2503.7,2459.34,2443.89,2513.1,2530.7,2545.46,2504.92,2600.14,2617.81,2595.09,2576.51,2685.5,2639.68,2775.29,2668.9,2678.84,2644.96,2713.72,2667.37,2814.22,2723.51,2730.55,2878.62,2708.14,2708.14,2815.83,2813.15,2780.64,2795.02,2745.54,2727.26,2738.73,2800.84,2786.07,2870.44,2897.97,2907.3,2890.63,2846.04,2733.91,2698.65,2713.72,2708.37,2834.41,2896.67,2911.58,2889.63,2868.14,2927.03,2891.32,2869.9,2808.18,2772.08,2713.03,2815.06,2858.28,2955.87,2864.93,2846.88,2995.26,3116.41,3091.63,3084.59,3057.9,3088.57,3047.88,2946.08,2628.67,2739.8,2891.47,2904.7,2989.29,3039.85,2984.55,2904.4,2907.22,2934.84,2863.63,2644.96,2948.14,2942.18,2907.45,2907.45,3059.35,3059.35],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1812.32]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","엔비디아":"NVDA","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
