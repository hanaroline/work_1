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
  "updatedAt": "2026-12-01T23:47:30.555Z",
  "checkedAt": "2026-12-01T23:47:30.556Z",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
  "history": {"updatedAt":"2026-12-01T23:47:31.742Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201],"series":{"AMD":[null,100,101.76,110.79,112.08,121.22,121.22,125.21,123.56,123.68,127.32,124.97,128.37,134.94,134.47,135.99,135.76,135.76,141.5,135.4,135.87,132.94,132.94,134,134,131.77,132.71,134.7,134.11,131.3,126.14,124.03,124.03,115.12,115.83,114.54,114.3,116.18,122.39,121.34,123.33,125.09,124.38,121.57,141.38,143.96,143.49,159.79,155.8,158.97,157.33,159.2,158.15,155.45,155.92,152.05,153.93,153.93,164.13,167.41,167.88,165.53,178.19,169.52,175.38,162.95,152.75,152.87,152.99,154.98,156.27,163.07,167.41,165.3,163.89,160.02,158.15,168.82,162.02,165.3,161.66,160.61,160.61,160.49,160.73,164.71,170.57,171.63,166,166.12,155.57,158.5,153.58,153.58,149.59,144.31,144.31,149.94,151.82,150.53,153.69,152.4,153.93,158.15,157.21,159.67,155.92,159.67,120.98,121.81,118.41,119.46,117.7,119.34,126.49,129.78,132,133.88,149.47,131.3,132.24,133.76,129.43,127.67,127.67,128.72,128.96,128.96,130.36,131.18,128.14,127.78,131.77,141.03,145.13,151.23,143.96,141.74,140.21,137.98,134.82,134.11,139.86,148.18,163.89,168.58,166.12,165.06,157.09,155.1,147.71,146.31,142.44,142.44,154.63,152.64,156.62,161.9,162.84,167.53,158.62,163.19,161.78,158.03,158.85,161.78,162.72,166,165.42,173.04,165.53,163.54,159.55,160.73,156.74,155.22,153.81,157.44,153.69,150.41,142.09,143.38,149.59,152.64,148.07,144.67,145.02,141.27,142.67,146.31,146.54,145.72,143.38,142.44,148.53,152.4,154.63,154.63,151.47,150.76,148.07,143.61,147.13,144.2,143.26,143.73,146.78,153.34,153.81,161.08,157.21,155.92,147.83,145.96,149.36,149.36,149.47,149,157.33,156.04,156.39,155.1,157.91,160.61,162.72,166.47,166.71,167.17,166,164.95,163.54,161.9,165.3,167.06,144.55,140.8,138.8,127.67,128.84,126.61,127.2,130.36,139.86,141.27,137.28,130.36,132,130.01,130.36,129.78,131.89,133.41,132.94,133.65,133.29,133.29,133.41,135.4,130.95,126.96,127.67,125.79,117.58,116.18,117.23,117.7,116.53,119.11,116.06,118.52,118.76,120.63,128.72,128.37,128.72,127.67,123.56,123.56,122.63,123.45,123.68,120.52,128.72,135.4,142.09,139.27,143.96,138.57,140.21,142.32,140.91,140.91,139.62,142.79,146.19,147.6,148.3,151.7,149,145.49,151.82,156.15,150.88,161.08,155.33,145.96,135.64,136.58,135.99,131.54,132.59,136.93,138.1,143.02,142.91,138.57,138.57,140.91,137.4,138.8,141.5,145.6,146.89,141.97,139.51,138.45,139.62,137.87,143.49,140.33,137.16,135.05,136.46,133.18,134.35,134.47,134,130.25,132,127.9,124.62,122.39,117.23,115.01,117.82,117.82,111.72,111.96,114.54,117.47,112.66,111.72,117,115.12,118.17,116.41,118.29,123.33,121.45,118.52,117.12,117.7,118.29,113.83,129.43,130.25,127.55,130.48,128.6,128.14,132.24,135.87,136.11,140.09,142.2,140.09,143.38,145.96,150.29,150.29,152.4,152.29,152.17,153.58,157.21,158.73,158.73,156.62,162.02,160.96,168.82,174.09,174.09,183.7,174.56,178.78,184.41,185.81,191.32,190.5,191.56,200.59,195.66,193.67,183.47,185.23,177.14,181.71,175.5,179.48,175.73,177.73,175.85,175.85,181.71,191.79,194.72,194.02,190.74,194.14,190.74,194.37,197.77,197.54,195.9,193.43,195.31,189.8,188.16,215.12,222.04,227.67,214.89,216.65,220.28,216.76,227.78,229.31,229.54,223.92,223.45,231.3,234.7,230.95,226.61,231.77,234.23,239.16,245.02,261.31,281.13,296.13,293.67,295.43,291.79,295.08,295.08,328.96,334.23,326.38,320.98,350.41,352.87,377.61,357.33,383.59,380.19,374.33,365.89,365.53,363.66,382.3,381.83,377.37,382.06,362.13,368.35,340.21,333.29,325.67,320.63,310.2,319.34,293.08,296.6,308.79,307.85,330.36,320.05,312.08,277.37,293.43,294.14,267.17,225.91,206.68,197.54,201.64,213.48,237.05,237.16,233.29,242.44,256.04,248.53,246.54,223.09,229.89,243.96,251.93,242.2,224.03,225.21,219.58,219.58,227.2,235.4,246.78,250.18,251.23,249.71,277.96,247.6,247.6,249.71,228.14,234.35,234.23,240.09,232.83,233.29,220.75,228.6,212.9,210.32,198.48,195.19,195.19,209.85,205.04,208.91,216.41,220.75,199.88,222.74,241.15,243.26,236.69,231.42,237.63,237.16,238.92,231.3,237.4,243.49,243.49,231.65,232.12,244.43,257.09,236.58,225.67,270.69,286.17,287.34,282.88,273.27,272.68,265.77,270.22,269.17,267.53,267.88,271.16,277.61,277.61,280.77,280.77,280.42,285.58,289.68,283.82,275.26,275.85,277.61,273.97,275.5,262.72,258.85,258.03,269.17,275.38,274.09,267.53,273.04,272.57,304.81,301.29,326.96,309.14,304.45,301.17,291.79,293.79,299.18,309.03,313.6,340.21,341.03,339.74,334.47,319.34,326.26,325.79,326.49,320.4,327.43,322.27,324.5,324.5,330.36,327.9,333.65,324.27,326.85,324.62,323.92,314.3,331.65,330.83,321.45,312.54,317.59,318.99,327.78,307.62,320.28,323.33,328.37,322.39,312.78,320.63,321.34,309.03,309.96,309.96,340.56,329.31,328.6,321.34,323.33,346.66,345.84,373.04,379.95,389.57,379.95,377.26,368,355.92,342.32,356.98,357.56,351.82,341.15,343.02,338.34,350.76,360.38,356.04,365.77,366.24,365.65,365.65,369.28,375.62,388.63,396.13,387.57,389.33,403.17,396.83,393.9,386.87,381.13,385.11,392.61,399.88,394.72,398.83,392.5,397.07,356.98,350.06,345.13,328.14,338.34,342.2,397.66,400.82,380.19,376.44,354.51,347.83,365.53,369.05,360.14,371.63,373.97,346.31,354.98,354.04,360.84,368.7,368.7,368.7,362.25,362.84,369.28,358.26,357.56,354.4,348.89,354.16,359.79,361.43,363.31,356.62,355.1,352.29,359.2,346.07,346.31,345.49,336.69,339.86,337.16,331.89,336.23,340.09,339.16,330.95,333.65,332.71,348.77,357.91,360.14,361.2,365.06,363.07,375.5,369.4,367.64,371.86,383.47,394.96,387.22,388.39,397.77,409.03,425.44,423.8,421.22,425.32,425.44,425.67,430.36,439.86,449.59,452.05,467.53,484.06,480.42,463.31,458.97,466.47,457.09,462.02,462.02,458.97,454.04,456.04,465.3,464.48,464.6,456.39,462.37,462.72,499.3,482.42,496.48,501.41,495.9,502.11,517.59,532.94,545.6,545.6,546.66,541.38,533.65,537.63,575.62,569.75,567.29,565.65,560.73,574.09,564.71,571.51,565.18,569.17,583.47,597.07,597.07,598.48,602.93,606.21,590.27,577.49,592.38,556.98,571.86,551,562.95,579.72,584.29,578.19,583,612.66,630.72,631.77,639.27,648.42,648.42,666.94,690.5,671.4,624.62,575.85,557.68,556.74,515.94,533.18,556.39,548.07,587.46,564.01,569.64,507.27,532,535.76,457.33,514.65,453.81,490.97,458.62,466.82,464.36,488.16,541.85,523.21,556.86,546.07,561.08,533.18,511.84,521.57,499.3,557.09,557.56,571.98,567.17,567.17,597.19,643.96,644.67,667.64,663.54,667.88,620.4,655.57,655.33,658.62,662.25,650.76,629.07,614.19,584.76,616.18,611.84,611.49,609.03,623.56,653.46,630.25,611.72,639.04,635.4,639.98,650.29,661.08,640.68,646.78,646.78,623.56,618.29,606.57,630.72,628.72,627.67,618.17,617,622.51,620.98,661.08,673.39,619.34,627.2,641.03,638.45,639.51,633.53,635.76,641.97,632.94,614.19,608.79,587.34,589.45,616.76,616.41,613.6,613.6,626.03,620.52,626.38,671.28,655.1,628.25,641.5,648.77,643.85,645.25,673.62,668.23,724.38,698.36,813.6,808.56,792.61,892.03,916.76,907.74,910.55,996.95,1000.12,1016.53,994.72,964.13,901.29,968.46,959.44,953.11,966.24,957.33,950.64,970.34,982.53,973.97,1012.31,1008.44,982.42,1002.93,1064.71,1080.66,1057.68,967.64,961.43,961.43,922.51,960.26,925.91,894.96,913.25,925.32,898.71,897.42,878.43,913.72,910.9,876.08,888.86,915.12,931.77,958.62,961.2,994.84,958.97,1009.96,990.39,1016.3,1014.19,974.21,988.16,999.77,987.22,974.56,975.03,961.31,956.15,928.49,931.07,960.84,964.01,924.74,895.66,914.65,882.65,875.73,897.77,953.69,973.04,1006.8,974.44,914.3,952.87,959.44,954.63,981.59,977.26,967.64,1002.81,992.26,1000.12,997.3,1016.53,1016.53,1022.16,1086.28,1085.93,1098.94,1082.18,1102.46,1102.81,1089.33,1053.11,1074.56,1074.44,1111.14,1138.57,1135.4,1135.29,1124.5,1092.97,1092.15,1073.27,1076.32,1076.32,1073.86,1062.37,1081.95,1075.15,1082.06,1087.57,1058.97,1115.59,1108.79,1140.09,1117.94,1075.97,1064.36,1034.11,1034.11,1048.65,1040.45,1073.04,1087.81,1103.52,1110.32,1041.5,1026.03,1003.99,1027.67,1041.74,1030.36,1029.78,1030.48,1072.33,1065.77,1082.65,1086.28,1099.3,1099.3,1072.22,1054.4,1039.16,1050.18,1000.82,993.43,1019.23,966.24,990.74,1012.78,986.28,947.95,911.49,920.52,867.06,920.63,908.79,952.29,950.18,967.17,970.11,968.7,915.83,926.85,941.38,918.87,896.6,893.55,907.5,904.34,890.97,920.28,950.64,950.64,954.63,954.75,963.66,977.14,970.22,921.22,940.09,920.87,973.15,963.07,950.88,929.31,956.74,926.85,970.22,1001.29,998.94,984.99,983.7,956.86,920.87,921.57,912.43,913.13,923.92,890.86,900.7,875.03,856.86,874.44,875.15,872.68,893.67,915.12,904.69,907.85,912.78,918.41,919.34,938.8,938.8,947.36,960.96,941.15,956.39,953.69,948.3,937.4,956.15,953.22,956.04,943.38,939.16,991.32,992.38,968.23,979.84,982.65,1009.38,1003.75,1020.87,1049.47,1101.17,1093.9,1110.2,1110.2,1107.5,1061.43,1052.05,1065.65,1064.6,1058.15,1043.96,1019.11,1006.92,1015.01,1021.22,1048.18,1069.28,1080.3,1076.44,1067.17,1148.07,1206.92,1244.9,1273.51,1319.58,1392.38,1317.12,1290.86,1261.2,1248.3,1262.37,1248.53,1296.01,1260.02,1260.96,1212.66,1215.71,1226.85,1275.15,1262.02,1269.64,1257.56,1305.98,1305.04,1298.01,1289.45,1280.19,1288.63,1288.63,1279.6,1244.67,1244.43,1233.29,1228.6,1239.51,1237.98,1245.25,1217.82,1190.5,1205.39,1223.68,1244.43,1240.33,1268,1190.15,1176.44,1206.33,1201.06,1176.32,1193.55,1215.01,1247.95,1231.65,1227.2,1231.42,1279.72,1312.9,1314.42,1364.95,1363.77,1364.48,1398.94,1404.69,1434.47,1441.15,1433.53,1420.4,1409.5,1468.11,1496.25,1530.25,1611.96,1598.36,1760.38,1745.84,1639.74,1711.72,1733.76,1717.35,1787.22,1774.21,1817.35,1821.92,1788.04,1757.56,1849.94,1849.94,1814.89,1898.12,1856.62,1748.07,1766.47,1688.28,1630.25,1698.12,1702.7,1618.99,1624.27,1568.58,1589.68,1717.47,1625.32,1614.89,1592.03,1691.09,1686.75,1713.25,1713.25,1809.61,1795.43,1738.1,1701.64,1686.99,1761.31,1693.08,1596.13,1597.07,1547.48,1547.48,1609.73,1611.61,1556.15,1604.69,1604.69,1546.66,1503.75,1428.96,1392.85,1366.12,1302.81,1297.89,1202.81,1233.76,1339.39,1369.05,1439.16,1407.74,1449,1449.82,1503.28,1557.44,1474.44,1326.85,1339.62,1424.03,1379.72,1317.35,1334.47,1334.47,1355.8,1286.75,1367.06,1419.23,1445.96,1334.47,1386.64,1312.78,1270.93,1206.92,1237.16,1301.88,1248.07,1222.63,1198.71,1281.71,1352.52,1309.38,1330.13,1358.97,1345.6,1335.52,1413.01,1402.93,1409.61,1444.67,1397.66,1281.83,1268.35,1295.78,1252.29,1215.36,1215.94,1184.06,1141.5,1114.89,1145.84,1090.97,1090.97,1100.7,1136.34,1102.23,1053.34,1033.29,1063.19,998.36,995.43,1050.88,1002.58,1053.22,1068.35,1165.53,1100.47,1117.7,1012.43,1040.21,1030.72,1020.63,1115.12,1104.81,1201.29,1128.72,1133.29,1096.13,1114.54,1068.7,1086.17,1157.68,1198.83,1198.83,1194.14,1186.64,1273.04,1246.19,1238.57,1234.23,1194.61,1158.27,1111.61,1019.81,1019.81,1046.89,961.9,956.27,956.27,982.3,981.83,966.35,1020.87,1010.08,947.01,914.3,896.48,863.66,863.66,881.59,883.35,929.66,930.25,902.11,895.19,908.79,921.45,950.88,954.63,1006.8,1048.42,1067.88,1032.83,1026.26,999.41,1052.99,1074.68,1107.5,1134.58,1164.01,1149.94,1218.17,1199.41,1173.15,1120.05,1161.2,1150.29,1182.06,1184.17,1174.68,1152.05,1177.49,1124.85,1088.39,1084.29,1087.1,1139.27,1068.93,1037.4,1019.23,994.96,965.18,940.68,940.68,922.86,933.29,970.46,1001.76,992.26,903.05,907.97,898.71,896.95,900,882.18,873.15,814.77,796.72,777.26,787.46,801.41,751.93,742.79,775.03,796.01,796.48,795.43,685.11,677.73,675.62,678.19,690.97,655.8,679.48,679.02,670.93,677.26,689.57,688.16,720.63,700.23,686.99,726.96,704.1,699.41,687.34,704.69,729.07,739.51,748.53,702.46,802.7,848.42,862.02,895.31,852.29,866.35,862.49,849.47,882.18,895.66,895.66,880.89,858.03,860.38,910.08,908.32,879.02,863.07,823.8,822.27,826.14,804.1,828.49,839.98,808.09,779.95,766.82,757.21,762.6,793.43,748.65,756.39,756.39,741.74,733.53,759.91,759.32,759.32,750.53,758.03,730.72,749.82,788.28,797.77,809.61,830.01,832.36,832.36,839.27,826.85,793.79,821.45,897.19,875.73,878.19,881.13,883.94,849.36,881.01,992.26,1035.29,1009.26,981.01,1007.15,992.85,975.5,955.22,974.56,1007.62,998.59,938.8,920.28,920.28,900,898.12,934.94,915.47,923.45,921.22,917.82,943.02,955.69,951.47,962.6,1000.82,985.11,969.17,961.43,1025.21,1051.35,1132.47,1147.01,1134.94,1124.62,1143.96,1175.62,1148.3,1132.59,1108.56,1126.49,1147.48,1149,1132,1123.92,1085.11,1084.06,1084.06,1119.34,1102.34,1082.42,1079.6,1075.62,1053.58,1052.52,1054.4,1056.39,1036.69,1026.61,982.42,1007.5,1025.09,1047.71,1051.47,1054.04,956.86,1015.36,1053.22,1114.19,1114.42,1137.4,1138.34,1116.76,1141.85,1189.68,1216.3,1265.3,1240.56,1266.12,1267.53,1269.28,1410.9,1489.21,1489.21,1468.58,1385.81,1400.59,1381.71,1382.53,1456.39,1381.36,1419.11,1464.48,1514.54,1459.91,1492.73,1456.51,1407.74,1407.74,1394.26,1314.3,1297.77,1289.68,1260.38,1294.14,1291.56,1304.1,1335.4,1357.8,1357.8,1335.87,1330.36,1326.73,1331.54,1305.04,1343.26,1358.97,1359.2,1387.1,1382.53,1364.95,1292.5,1300.7,1296.72,1324.74,1290.62,1302.46,1324.27,1341.15,1378.66,1281.95,1326.49,1357.8,1369.4,1327.43,1295.08,1292.26,1261.08,1312.78,1305.39,1256.62,1224.38,1236.23,1268.7,1238.69,1282.88,1193.44,1198.71,1202.93,1241.74,1249.59,1239.39,1283.12,1283.12,1298.71,1281.13,1249.59,1243.73,1234.7,1234.58,1262.72,1250.06,1189.8,1200.12,1191.21,1176.32,1126.73,1127.78,1141.62,1124.97,1149.71,1204.69,1205.39,1210.67,1173.27,1220.05,1206.45,1257.21,1254.04,1277.96,1269.75,1275.38,1232,1248.07,1232.59,1197.77,1200.47,1193.55,1172.45,1191.91,1126.14,1098.12,1130.48,1127.55,1154.75,1266.59,1264.13,1315.94,1310.08,1330.01,1331.65,1330.48,1390.27,1369.17,1405.39,1383.35,1404.81,1414.07,1424.74,1396.95,1436.23,1436.23,1433.88,1437.87,1430.36,1451.93,1420.4,1423.09,1390.04,1387.81,1369.52,1504.92,1511.37,1575.73,1613.25,1620.05,1617.82,1631.3,1628.37,1643.02,1588.16,1640.21,1636.58,1636.58,1681.24,1712.43,1743.96,1728.14,1624.62,1586.4,1594.49,1624.62,1713.72,1749.82,1741.38,1735.29,1718.17,1718.17,1860.96,1877.73,1907.03,2042.56,1971.63,1974.44,2090.15,2114.07,2077.96,2084.76,2017.12,1965.89,1998.59,2082.77,2042.56,1968.11,2003.99,1985.35,2022.04,2015.36,2011.02,2094.96,2072.22,2038.34,2038.34,1942.44,1926.03,2132,2069.4,2063.42,2086.75,2069.64,2257.09,2375.62,2407.5,2404.81,2469.29,2478.08,2431.3,2325.79,2377.02,2283.59,2192.97,2239.86,2235.05,2126.85,2107.03,2094.72,2106.1,2094.14,2085.23,2105.39,2115.94,2115.94,2149.36,2094.96,2119.23,1944.08,1997.89,1991.79,2002.11,1959.44,1998.83,1914.19,1879.48,1916.3,1805.63,1818.05,1719.11,1742.56,1785.11,1778.9,1802.58,1845.25,1878.08,1856.74,1691.32,1713.48,1765.53,1826.26,1810.43,1800.94,1786.52,1781.01,1765.06,1795.55,1871.86,1906.45,1928.14,1949.94,1930.36,1940.45,1880.77,1950.29,1950.29,2011.84,1935.99,1954.87,1956.62,1917.35,1875.62,1948.07,1955.22,1968,1879.72,1863.54,1878.55,1874.56,1871.4,1856.98,1812.78,1812.78,1896.6,1890.15,1878.66,1878.66,1846.89,1869.52,1901.64,1848.65,1926.26,1921.45,1921.45,2015.24,2094.84,2076.2,2156.62,2132.94,2129.07,2108.21,2081.48,1869.05,1826.14,1777.02,1827.32,1805.39,1695.55,1621.57,1641.15,1638.34,1622.98,1693.79,1553.81,1553.34,1580.54,1526.14,1508.44,1598.12,1574.09,1603.4,1654.51,1650.06,1727.55,1741.62,1820.4,1833.53,1850.06,1778.43,1816.88,1758.38,1764.36,1715.83,1705.63,1741.62,1741.62,1605.39,1651.47,1634.7,1575.03,1619.58,1674.56,1756.86,1767.53,1785.58,1782.88,1768.11,1738.45,1837.51,1828.25,1837.63,1856.04,1899.41,1963.54,1926.73,1923.56,1872.8,1873.15,1909.14,2003.52,2004.34,2025.79,2004.92,1924.74,1968.23,1937.51,1836.34,1830.36,1831.77,1828.49,1851.11,1806.45,1792.61,1798.83,1831.54,1874.79,1949,1742.09,1688.98,1663.07,1649.59,1660.73,1701.06,1756.39,1734.47,1727.43,1683.82,1633.06,1627.67,1581.48,1628.72,1634.11,1613.13,1611.84,1621.92,1654.51,1614.54,1597.19,1597.19,1608.21,1665.42,1664.48,1688.04,1657.21,1624.74,1534.23,1497.54,1525.79,1531.07,1487.81,1485.23,1465.65,1423.33,1393.67,1397.54,1460.73,1480.54,1480.54,1466.12,1467.64,1435.4,1416.06,1414.19,1469.75,1518.76,1492.73,1428.37,1428.37,1360.38,1375.38,1360.96,1406.33,1388.51,1423.92,1423.92,1433.53,1450.76,1442.44,1440.09,1348.3,1338.45,1375.73,1393.43,1359.32,1339.62,1400.94,1313.13,1291.44,1260.96,1295.19,1302.46,1309.73,1310.79,1325.91,1325.91,1339.74,1344.55,1338.45,1299.41,1267.41,1218.76,1227.9,1166.59,1170.69,1151.58,1181.13,1191.91,1158.85,1175.97,1132.83,1134.35,1181.59,1150.18,1183.7,1226.14,1213.48,1245.37,1256.04,1247.83,1334.7,1345.96,1291.79,1250.29,1210.08,1204.45,1204.92,1207.03,1099.65,1005.39,980.54,916.88,1135.29,1039.86,1094.96,1107.85,1117.12,1035.05,1025.79,1025.79,1003.05,1011.25,1059.67,1107.5,1133.06,1130.01,1126.14,1141.27,1133.06,1158.27,1179.25,1156.15,1176.55,1192.26,1205.63,1267.53,1318.41,1380.07,1348.07,1373.62,1345.13,1330.72,1313.72,1297.89,1293.2,1293.2,1343.02,1323.1,1325.09,1298.12,1343.85,1375.26,1390.15,1356.27,1362.13,1427.08,1444.78,1420.16,1389.21,1361.78,1481.71,1490.04,1486.4,1486.4,1503.4,1519.11,1622.86,1681.13,1684.41,1685.93,1663.54,1595.66,1623.92,1616.76,1616.76,1580.3,1615.71,1622.63,1690.04,1716.53,1714.42,1824.27,1876.67,1880.54,1840.45,1840.56,1813.83,1859.91,1900.59,1951.58,2035.87,2080.19,2104.45,2066.94,2012.9,2072.45,2043.49,1912.31,2021.1,2025.32,2019.7,2051,2162.02,2121.34,2081.01,2064.95,1952.52,1936.69,1919.23,1966.71,1915.12,1953.34,1959.32,1976.32,1906.57,1906.57,1902.93,1900.7,1896.72,1771.86,1775.03,1826.73,1870.34,1824.97,1858.97,1889.33,1881.13,1865.89,1851.35,1845.13,1873.27,1886.28,1886.05,1890.62,1869.4,1891.68,1896.72,1922.74,1989.8,1930.48,2388.16,2479.6,2761.55,2730.25,2519.34,2537.16,2556.74,2797.19,2749.82,2732.47,2820.16,2790.5,2699.06,2754.87,2965.06,3044.2,3024.74,3098.83,2987.57,3002.58,3043.96,2931.42,3005.04,2786.64,2737.87,2860.26,2784.53,3035.05,2906.92,2893.43,2819.7,2699.77,2620.75,2415.24,2388.98,2521.1,2416.53,2511.61,2511.61,2550.18,2576.32,2523.33,2551,2532,2555.33,2592.15,2598.12,2595.78,2595.9,2471.04,2433.53,2452.17,2322.51,2357.09,2502.11,2519.93,2519.34,2520.98,2520.98,2520.4,2527.67,2524.5,2510.67,2619.81,2591.79,2512.9,2462.13,2399.53,2381.83,2434.82,2590.5,2621.34,2671.98,2717.82,2717.82,2718.87,2928.49,2974.56,3044.31,2946.19,2954.63,2962.95,2956.39,2775.26,2887.1,2838.34,2346.89,2256.74,2443.61,2532.24,2503.75,2503.87,2414.3,2430.48,2430.48,2380.77,2346.07,2384.17,2346.42,2304.81,2506.92,2471.98,2387.81,2347.13,2328.49,2238.57,2368.93,2338.22,2255.92,2376.08,2382.53,2401.29,2318.17,2267.17,2304.57,2301.41,2338.34,2406.45,2360.26,2376.08,2407.62,2582.3,2388.86,2368,2298.24,2384.88,2464.36,2549.82,2549.82,2581.24,2597.07,2717.7,2774.21,2872.68,2893.67,2990.27,3026.03,3262.13,3263.66,3223.33,3335.17,3557.56,3579.48,4077.49,3922.98,3789.1,3952.05,4155.8,4226.73,4003.99,4164.83,4940.09,4788.51,5336.34,5378.55,5255.45,5222.74,5271.98,4971.86,4935.4,4854.04,5247.13,5270.69,5480.77,5480.77,5907.27,5809.38,6073.74,6050.41,5980.42,6114.19,6360.14,6133.65,5467.53,5748.3,5574.56,5303.63,5726.26,5997.3,6415.71,5947.13,6007.97,6299.77,6299.77,6466.94,6094.37,6093.08,6243.49,6114.65,6324.62,6810.2,6340.91,6070.57,6070.57,6471.86,6050.53,6065.77,6409.38,6540.33,6264.83,6425.91,6203.28,5872.68,5811.96,5903.52,6382.53,6475.15,6326.96,6118.99,5802.46,5329.66,5035.87,5690.39,5582.06,5681.59,6079.48,5651.23,5735.99,5666.59,5504.81,5560.61,5661.55,5662.49,6030.36,5932,5678.66,5468,5503.63,5548.07,5354.63,5617.59,5638.1,5588.16,5458.15,5518.41,5388.16,5358.27,5347.71,5598.71,5598.71,5928.96,6109.03,5903.87,6050.76,5784.41,5910.9,6008.21,6390.27,6562.95,7215.94,7312.66,7205.28,7377.02,7393.08,7126.26,7122.74,7171.86,7218.41,7431.54,7406.21,7613.36,7571.63,7276.44,7128.96,6966.47,7098.83,6691.91,6591.21,6198.71,6307.74,6268.93,6479.72,5954.63,6058.5,6228.37,6568.11,6781.24,6640.33,5917.94,5472.92,5672.92,5730.13,4740.91,5264.24,5962.25,6039.98,6481.83,6861.66,6260.96,5911.84,5901.64,6215.01,5734.94,4975.26,5316.06,4844.9,4760.02,4760.02,4977.02,5015.01,5436.11],"EuroStoxx50":[100,99.48,100.72,102.3,103.67,105.11,105.5,105.55,106.79,105.96,107.22,107.53,107.49,108.2,107.91,107.87,108.02,108.02,108.17,108.17,107.94,108.56,108.56,109.37,109.45,109.42,109.57,109.17,109.08,109.14,108.44,109.68,108.7,108.38,108.68,108.56,108.86,107.99,108.27,109.74,109.51,108.99,107.65,106.59,107.52,107.35,107.99,106.84,106.75,106.83,108.14,107.91,109.05,109.17,109.66,109.24,109.17,109.28,110.17,110.17,110,109.01,109.18,109.52,111.85,111.67,112.29,111.76,111.68,111.83,112.5,112.71,112.69,112.16,112.48,113.49,113.77,113.41,113.15,112.86,113.9,113.63,113.4,114.32,114.66,114.87,115.5,114.58,114.87,114.57,115.13,115.34,114.83,114.49,114.44,113.77,113.77,113.77,112.5,112.87,113.5,113.5,118.03,118.22,118.07,117.56,117.44,117.44,118.05,118.32,119.69,120.71,120.16,120.39,120.28,119.55,120.01,120.16,120.16,118.27,117.53,118.34,118,118.61,118.33,118.33,118.08,118.08,117.49,117.28,117.69,118.5,118.5,117.26,117.09,117.58,118.31,116.92,117.38,117.03,116.31,116.92,118.1,117.48,117.27,117.31,116.92,117.51,116.74,116.65,114.53,113.56,115.2,114.8,114.76,114.22,114.28,114.75,114.3,115.98,116.39,116.33,116.01,114.77,115.48,115.46,113.88,113.93,114.6,115.18,115.25,114.41,113.8,113.8,114.13,114.36,115.72,115.67,115.99,114.43,113.28,112.38,113.85,114.22,114.97,114.22,113.69,112.95,114.01,113.45,113.65,113.45,112.87,111.79,112.3,112.88,113.62,113.18,112.86,113.29,113.75,113.75,115.32,115.89,116.24,116.35,115.99,116.36,116.5,116.32,116.78,116.84,116.72,116.67,117.29,117.57,118.6,118.86,118.96,118.61,119.22,118.88,119.12,118.73,119.02,118.96,118.92,118.98,119.03,119.42,118.84,118.94,119.07,119.13,118.49,120,120.5,120.82,121.21,121.99,121.7,121.74,121.49,120.71,120.59,119.19,118.57,117.93,117.33,116.98,117.61,117.04,117.5,118.09,117.54,117.85,118.15,117.59,118.23,118.44,117.78,116.38,117.99,117.8,117.51,117.89,118.49,118.19,118.79,118.17,117.33,117.47,119.08,118.19,117.21,117.81,117.24,117.24,117.24,117.13,116.28,115.6,115.6,115.8,117.75,119.03,119.32,119.53,119.1,118.62,119.19,119.16,119.5,119.2,119.46,120.39,120.93,121.16,120.2,119.77,120.34,120.19,119,119.08,118.03,116.24,114.77,112.01,113.97,111.43,109.73,111.13,110.23,111.18,111.83,113.06,112.43,113.33,113.17,113.23,113.54,114.26,114.09,113.46,112.15,109.69,110.7,110.78,111.43,112.61,112.85,113.15,112.09,111.88,112.64,113.41,112,112.57,112.21,110.47,108.81,108.17,109.43,109.91,110.9,110.9,110.9,110.42,110.21,113.16,112.44,112.66,113.45,112.83,113.63,113.76,113.53,114.75,115.17,115.03,115.28,115.91,115.83,115.01,115.67,116.09,116.68,116.68,117.25,116.43,117.14,117.59,117.38,117.78,117.78,117.64,117.64,117.6,117.55,118.52,117.91,117.91,118.35,116.85,116.19,115.98,114.9,113.1,113.53,112.39,113.94,114.47,114.05,114.18,114.15,113.74,114.82,114.67,114.8,116.37,115.64,114.37,113.34,113.48,112.29,113.55,111.16,111.14,112.08,111.04,112.03,111.26,112.38,112.57,113.52,113.77,114.17,114.59,112.91,113.68,113.97,113.79,114.07,114.98,114.54,114.16,113.96,114.92,114.43,115.78,116.37,115.88,116.32,116.32,114.46,114.89,114.92,115.62,115.26,115.28,113.04,112.49,112.49,110.82,111.43,111.28,111.97,112.56,112.84,112.81,113.08,114.02,113.74,114.03,113.2,111.94,112.01,110.83,109.39,108.74,108.66,109.18,109.26,109.75,109.99,110.35,110.4,110.8,111.14,112.28,113.19,112.52,112.83,113.27,113.82,112.15,112.64,111.81,112.36,111.35,110.38,109.2,109.59,107.78,105.88,105.39,105.92,107.47,107,105.96,105.93,105.25,103.63,103.28,104.4,103.43,104.09,103.83,105.49,105.72,106.05,106.15,105.82,107.1,106.82,106.55,105.38,106.4,105.75,105.26,104.94,104.27,102.81,104.06,103.16,103.5,104.68,104.47,104.53,104.72,104.69,106.07,105.22,103.94,100.49,100.91,99.54,100.8,102.54,102.68,102.03,101.08,100.3,100.67,98.98,99,99,99,99,96.91,98.53,98.53,98.53,97.48,100.36,100.09,100.79,101.3,101.48,101.29,100.8,101.22,101.53,101.27,103.43,103.1,102.7,102.68,103.15,104.36,103.51,104.04,104.31,104.24,104.62,104.43,106.07,106,103.95,103.45,104.44,105.27,105.65,105,106.94,107.05,106.88,107.54,107.68,107.9,108.22,108.52,108.31,108.82,109.27,109.44,109.77,109.69,109.17,108.33,109.02,109.01,109.65,110.26,111.72,111.78,112.47,111.26,111.1,109.06,108.89,109.52,109.6,109.55,110.58,111.69,112.03,113.35,113.56,113.74,113.43,112.74,112.99,113.34,113.75,113.84,114.27,114.74,115.45,115.45,115.45,115.6,115.56,115.21,115.49,115.54,115.96,115.96,115.11,115.56,114.25,112.21,112.74,110.55,110.89,109.56,111,111.71,113.45,113.02,111.18,111.73,111.74,109.77,110.55,110.99,110.49,108.8,108.8,108.23,108.88,109.98,110.19,110.14,111.46,111.46,112.21,111.73,111.86,111.49,111.62,113.92,113.98,114.42,114.38,114.01,113.64,113.59,113.57,114.61,115.39,115.74,116.81,116.93,116.4,116.26,115.8,115.52,115.37,115.4,115.55,116.18,115.53,114.91,114.82,115.14,116.56,116.56,115.81,116.28,116.25,114.25,114.38,114.38,111.39,109.24,108.6,109.21,111.36,109.99,109.75,110.76,108.5,108.31,109.84,111.16,110.53,112.01,111.31,110.01,110.49,111.2,111.03,112.55,113.06,113.25,112.86,113.85,114.97,115.32,115.31,115.44,116.03,116.76,117.13,116.08,116.18,116.4,117.21,117.83,116.69,116.53,115.9,116.54,116.99,117.77,116.08,112.61,112.75,113.72,114.53,113.26,114.22,115.27,117.78,117.33,118.73,118.75,118.4,118.09,118.78,118.93,119,119.48,119.59,119.62,119.5,119.44,118.92,119.56,120.92,121.3,121.7,122.29,122.06,121.97,122.48,122.06,121.7,122.46,122.24,121.96,121.54,121.4,121.65,122.33,122.26,122.5,122.22,122.19,119.65,119.14,120.75,120.36,121.82,121.15,121.14,121.66,122.28,123.1,124.47,123.57,123.36,123.37,124.6,124.6,124.6,124.6,124.6,124.79,123.67,123.67,123.67,124.49,123.81,124.03,124.47,125.24,125.03,124.7,124.54,124.35,124.52,125.64,125.34,125.01,124.38,123.29,124.68,121.34,122.71,123.27,121.77,120.12,120.79,123.14,124.64,125.55,125.32,125.15,126.22,127.17,126.91,126.72,127.13,126.58,127.52,126.13,125.38,120.36,117.87,118.04,114.02,109.85,110.16,111.25,112.85,110.97,106.63,97.63,96.01,95.86,83.97,85.32,80.84,83.49,78.71,80.97,84.08,82,89.58,92.38,93.96,90.03,91.25,91.95,88.43,88.7,87.86,92.25,94.28,94.07,95.44,95.44,95.44,96.26,92.65,92.79,95.29,95.99,92.09,93.53,94.11,92.68,95.09,96.74,98.85,96.6,96.6,92.92,94.88,93.82,95.04,95.95,95.14,95.16,92.73,91.07,91.41,96.07,95.76,97.08,97.08,95.86,98.03,98.95,100.66,102.09,100.63,100.63,104.22,107.87,107.61,111.66,111.06,109.56,108.67,103.75,104.05,103.48,106.98,107.8,107.22,107.86,106.95,108.84,105.45,106.2,105.71,106.63,106.7,106.52,109.54,108.69,110.53,109.59,108.42,107.59,108.75,110.53,109.58,111.46,111.03,111.04,111.79,112.35,111.21,111.24,109.23,108.97,108.99,108.88,105.85,104.73,107.17,107.37,107.83,106.91,107.31,107.55,109.94,110.96,110.29,109.04,109.07,108.53,109.46,108.02,107.55,109.92,109.86,110.75,109.9,109.39,107.97,108.14,110.12,109.01,107.58,109.34,107.8,109.69,109.3,109.4,109.43,109.94,110.16,109.42,108.34,104.29,104.39,104.92,104.24,103.5,106.34,106.05,105.37,105.38,105.28,106.24,106.68,106.68,107.42,107.99,108.81,108.19,107.99,105.34,107.08,106.98,106.5,104.94,104.63,105.54,102.45,101.31,97.77,97.66,97.6,99.62,102.23,104.29,106.09,105.71,112.44,113.58,114.4,113.11,113.23,114.36,114.43,114.89,113.89,114.41,114.25,115.74,115.87,115.84,116.39,115.23,116.31,116.18,116.04,116.77,116.47,116.33,116.43,116.21,115.01,115.6,116.18,116.89,117.48,116.98,113.78,115.39,116.77,116.77,116.77,117.96,118.16,117.84,117.84,117.6,117.05,119.14,119.51,120.26,119.45,119.17,119.32,120.14,118.76,118.86,118.62,119.57,119.38,118.85,117.23,118.54,116.67,117.36,114.86,116.49,118.46,119.1,120.16,120.61,120.93,120.79,120.37,121.14,121.93,123.2,122.94,122.07,121.45,122.52,122.07,121.71,122.27,121.59,119.98,122.29,122.33,122.49,122.23,121.07,124.16,124.91,126.03,126.88,126.47,126.36,127.05,127.01,127.6,126.59,126.49,126.26,126.45,126.45,127.57,128.11,129.54,129.31,130.19,130.19,130.19,130.99,130.54,131.24,131.27,130.71,130.88,131.19,131.75,133.06,132.63,130.01,131.19,132.46,132.41,132.66,132.36,132.47,131.87,131.14,131.98,129.49,132.06,131.95,133.1,132.74,130.19,130.24,130.24,132.55,132.2,132.15,129.88,131.97,132.82,132.82,133.16,133.02,133.26,134.3,133.27,134.34,134.89,134.58,134.92,135.19,135.14,135.17,135.14,136.15,136.35,136.71,136.98,137.19,134.72,135.68,136.03,134.48,136.01,135.95,134.94,135.52,134.09,134.57,134.75,134.85,133.71,134.56,131.7,134.22,135.05,135.09,135.25,133.83,133.15,129.61,130.53,132.85,133.92,135.57,135.36,134.11,135.37,135.82,134.92,135.82,135.86,136.75,137.28,137.73,137.82,138.17,138.78,139.44,139.55,138.65,138.45,138.22,136.09,136.84,137.79,137.85,137.95,137.57,138.27,138.53,138.45,139.47,139.63,138.63,140.09,139.39,137.82,137.81,137.59,138.22,138.29,136.79,137.57,136.29,133.41,135.19,136.93,138.4,137.2,137.43,133.91,134.62,133.56,133.14,131.85,134.13,132.39,135.22,134.39,134.36,133.79,134.72,136.89,138.01,136.97,137.47,137.65,137.11,138.2,138.18,139.36,139.26,139.69,140.24,141.22,141.74,142.19,142.97,143.95,143.6,143.34,143.48,143.78,144.19,144.71,145.22,145.19,144.63,143.73,143.14,141.33,141.08,141.65,134.93,135.58,134.05,137.88,135.53,134.61,136.49,141.08,139.66,138.84,138.54,138.01,136.74,137.24,138.63,137.29,135.51,137.74,139.13,140.74,140.74,141.47,142.26,141.37,142.07,142.07,142.92,144.1,144.91,142.69,142.06,139.87,141.26,142.41,142.39,140.95,141.94,140.48,140.82,141.86,139.54,133.76,134.55,137.4,138.07,136.49,137.73,139.38,139.3,136.62,134.83,135.95,136.23,138.7,138.47,137.09,134.1,136.71,136.5,135.7,134.42,131.5,131.49,131.09,126.34,131,129.47,124.25,126.05,123.45,117.32,115.88,115.65,124.25,120.47,121.64,123.43,123.33,128.33,128.19,128.75,128.07,129.53,127.66,127.46,127.61,128.25,132.04,130.62,128.75,129.29,130.36,129.26,126.19,125.44,127.3,126.68,126.41,126.29,126.98,126.98,126.98,126.39,128.57,129.6,126.69,123.97,122.78,123.22,124.61,125.47,123.14,124.09,122.9,121.96,119.74,116.36,117.28,120.35,119.22,122.19,121.59,123.44,121.77,119.87,120.66,122.35,120.34,121.32,121.32,125.66,126.75,125.02,124.04,125.21,124.83,124.83,125.59,125.01,122.88,118.75,115.56,114.66,116.54,113.1,113.44,114.48,115.28,114.31,113.37,116.57,116.76,117.1,115.95,113.98,113.77,113.9,110.85,112.9,115.09,115.69,114.54,115.05,113.96,112.06,114.72,115.87,118.36,118.29,118.66,118.66,118.91,117.96,119.03,120.5,122.34,122.34,121.57,123.15,123.87,122.91,123.96,122.58,123.7,123.95,124.61,125.03,125.54,123.92,124.63,123.07,120.69,120.51,121,121.23,118.89,117.8,117.52,116.04,114.05,116.94,115.14,115.48,115.54,115.88,117.79,120.31,118.32,117.7,116.85,115.49,115.46,114.39,115.21,113.07,110.48,110.28,109.82,110.04,108.18,109.48,110.27,114.96,113.75,113.28,111.37,110.75,110.21,109.92,110.93,111.57,113.55,114.28,114.53,115.24,114.7,116.39,118.3,118.95,118.92,119.2,119.35,120.46,119.5,118.55,121.69,122.36,123.37,123,126.91,127.63,128.26,129.17,128.1,127.96,129.49,128.98,129.66,130.2,130.72,130.73,129.84,129.81,130.81,131.46,131.24,130.54,129.96,129.36,129.37,130.08,129.39,131.54,131.15,126.55,125.5,125.74,125.45,127.75,126.14,125.93,125.93,126.46,125.66,127.02,125.16,125.16,128.09,131.11,130.63,132.56,134.23,133.87,135.26,136.15,136.95,137.15,137.72,137.72,135.08,135.93,136.95,137.02,136.86,137.71,137.84,137.2,137.36,137.63,139.93,140.48,138.75,138.88,138.87,140.22,138.5,139.93,139.85,141.21,141.78,141.04,140.92,140.23,139.98,140.49,137.87,140.15,139.84,139.09,139.91,141.7,142.32,141.17,141.49,141.41,139.54,135.16,137.89,133.12,135.83,134.11,135.91,137.96,138.43,138.8,136.28,137.4,137.52,139.6,141.39,142.36,142.23,142.37,141.81,142.18,142.18,142.18,142.97,142.99,143.95,144.86,144.1,144.97,144.96,144.67,145.45,145.23,144.44,143.44,143.78,143.83,143.83,141.7,142.2,141.44,143.2,143.47,142.63,142.09,142.19,142.46,142.41,142.38,142.63,142.63,145.01,144.69,143.27,140.67,140.87,143.11,143.11,141.59,139.16,140.47,142.64,141.65,141.71,141.6,141.79,141.53,142.41,143.44,144.38,144.02,145,143.93,143.29,142.62,142.02,140.93,141.23,142.04,143.34,143.67,145.14,145.11,144.87,143.54,139.33,139.78,140.43,141.42,143.86,144.9,145.17,143.74,144.17,143.92,144.3,144.88,144.61,144.88,143.39,146.73,147.36,147.52,147.52,143.07,142.02,142.95,143.11,141.5,142.44,144.64,142.57,142.87,141.49,141.35,139.49,139,139.39,140.56,140.77,139.63,139.77,141.66,142.74,142.37,141.77,141.3,141.2,140.85,139.83,139.26,139.8,140.36,139.96,139.34,141.2,141.7,140.08,139.98,141.08,138.98,138.81,137.49,136.23,136.31,137.3,137.73,136.51,135.12,135.26,135.26,136.74,135.68,138.74,138.6,138.51,136.46,136.91,137,135.46,134.95,132.78,133.35,134.13,134.39,133.6,132.44,132.9,133.99,135,137.57,137.73,137.2,137.03,137.86,139.53,138.48,139.63,141.6,142.38,141.95,143.21,143.27,142.92,143.58,143.89,144.25,143.66,143.45,144.2,144.59,145.78,145.66,146.91,147.91,147.6,149.24,149.79,149.67,149.46,149.76,150.1,149.16,149.63,149.58,149.29,149.18,149.18,149.18,149.4,148.94,149.18,149.18,146.76,147.61,147.26,147.99,147.38,147.44,146.56,147.81,146.97,146.7,145.27,146.92,146.78,147.82,147.34,150.58,151.18,152.94,153.06,153.83,153.36,153.04,153.57,153.59,154.76,154.37,155.42,155.59,156.59,154.71,155.37,156.49,157.23,157.15,157.05,157.55,160.19,160.76,160.49,161.19,161.13,160.93,161.49,162.09,161.44,162.17,164.11,163.68,162.67,164.41,164.98,164.74,164.5,164.39,165.22,164.97,166.69,165.99,166.42,167.08,167.66,167.72,167.72,167.72,166.35,167.25,167.3,165.45,166.48,164.66,164.99,163.86,163.48,164.45,162.22,162.13,162.87,162.26,162.88,165.23,164.63,162.95,165.19,164.34,162.36,162.36,161.35,162.37,163.54,165.49,166.22,166.22,167.77,167.57,167.61,168.29,167.35,167.08,167.08,166.51,165.79,166.2,166.13,166.92,165.96,163.75,164.38,164.42,165.08,163.42,166.14,167.24,166.66,165.51,163.81,166.1,162.84,159.66,161.02,162.17,161.18,163.24,161.9,163.35,162.85,162.19,161.75,161.47,162.65,161.87,163.83,164.55,164.28,163.97,161.78,163.61,164.18,166.38,164.41,163.24,161.38,160.68,159.26,161.58,162.22,160.41,158.74,160.43,158.87,159.72,160.77,160.77,153.04,150.83,150.95,154.01,154.03,154.25,154.14,154.9,155.98,158.62,159.7,160.72,160.26,161.18,161.17,161.97,161.55,161.62,162.09,163.85,163.58,164.07,162.08,159.95,158.86,156.32,157.66,156.62,157.16,158.83,159.82,159.28,160.37,159.53,163.1,160.72,161.19,163.01,162.22,166.04,167.19,164.98,163.45,163.75,162.37,163.48,163.96,163.28,164.39,163.98,165.09,166.32,163.21,161.95,163.22,164.51,163.02,162.96,162.41,162.83,163.09,163.97,163.31,161.19,159.28,160.93,160.08,160.68,158.39,160.08,158.46,160.15,156.54,156.4,159.47,158.19,158.05,156.76,156.05,156.91,158,158.36,157.11,156.16,157,158.51,159.91,160.95,162.29,163.37,164.23,164.48,163.37,163.62,163.83,163.91,163.22,163.07,163.55,160.97,160.42,160.11,160.11,160.11,160.11,161.63,160.65,160.65,160.65,160.72,164.52,165.35,164.84,165.55,164.21,163.45,164.32,166.03,168.49,169.86,170.39,170.44,171.75,172.14,172.2,171.18,171.42,172.57,174.27,174.43,172.15,173.69,173.91,176.73,175.7,176.78,177.86,178.35,181.48,181.24,182.11,182.58,180.18,180.17,180.63,179.93,179.74,182.38,180.55,180.26,182.8,177.74,181.1,182.13,180.42,177.73,175.19,176.82,175.8,178.3,179.66,180.96,181.7,179.84,178.95,178.68,180.64,178.55,177.54,175.9,173.16,175.53,174.99,168.7,160.95,153.63,157.5,152.5,158.99,157.94,162.04,163.99,163.86,162.83,162.83,162.83,163.69,168.22,168.76,170.05,170.59,170.3,170.25,170.25,174.37,174.3,173.65,172.56,174.5,175.18,177.91,178.7,178.27,178.56,179.07,179.06,179.96,179.96,178.97,175.73,178.01,178.67,177.45,177.45,177.06,176.69,177.36,178.33,178.51,179.16,179.16,178.67,177.93,176.87,174.55,176.17,174.49,173.77,171.46,172.67,172.28,174.76,173.28,173.01,175.71,174.97,174.28,175.48,176.28,174.49,176.23,177.23,179.67,179.42,177.62,177.2,176.65,174.8,177.41,176.82,176.28,174.55,176.32,176.68,176.58,176.1,177.47,177.94,175.52,175.52,172.96,173.2,173.65,175.92,176.44,175.91,176.05,177.77,179.31,179.76,179.3,180.91,180.55,180.21,181.07,179.61,177.62,177.93,178.05,176.57,177.07,174.57,175.69,176.4,175.46,176.93,177.13,176.89,177.72,177.85,179.49,177.25,177.16,180.03,180.09,179.55,180.55,180.29,179.64,181.45,181.69,182.45,184.14,186.27,186.46,185.71,185.21,186.4,185.6,182.49,183.71,183.18,184.92,186.47,185,187.43,187.62,186.05,187.01,187.22,188.42,188.2,188.25,188.03,186.81,187.37,186.74,187.04,185.13,183.65,186.89,188.91,190.94,189.47,187.85,186.11,182.6,182.85,183.77,181.96,182.41,183.9,186.59,186.51,187.01,186.99,187.6,187.88,188.65,188.85,188.9,188.66,188.33,189.84,188.74,189.79,188.65,187.45,189.43,190.05,189.5,189.68,189.68,189.68,189.68,189.76,191.23,191.23,191.23,195.44,195.71,195.43,194.8,197.87,198.49,198.94,198.12,199.31,198.93,195.51,194.4,194.09,196.51,196.25,196.56,197.78,195.75,194.39,196.23,198.2,197.8,196.98,195.5,197.9,199.9,199.51,199.13,198.33,197.47,197.26,198.68,201.37,199.92,202.29,201.71,201.8,203.67,203.29,202.52,197.52,190.42,193.7,190.79,188.71,187.57,192.58,191.18,189.67,188.61,189.35,190.34,189.27,185.22,181.5,183.91,184.14,186.39,183.63,181.65,182.84,183.76,189.14,187.82,187.82,187.82,185.85,195.1,194.53,195.52,194.82,197.44,195.99,195.75,199.86,197.38,195.65,194.86,194.48,194.11,193.35,192.55,191.9,194.05,194.05,190.16,193.65,198.85,197.05,195.04,194.51,191.64,193.37,193.37,192.27,192.97,193.05,197.17,196.65,198.6,198.6,200.07,200.28,199.77,199.62,199.11,201.51,199.72,201.36,200,200.01,199.6,198.28,199.84,204.15,205.53,206.45,207.86,208.62,207.63,208.23,205.56,205.04,206.78,205.27,205.6,208.78,207.28,209.85,211.57,211.09,208.51,204.72,207.33,206.86,206.9,207.2,206.72,207.31,205.57,205.46,207.38,208.41,204.89,207.22,207.27,207.51,206.17,209.32,209.77,212.03,214.01,213.69,214.54,215.24,215.63,216.14,215.57,215.95,215.76,215.46,213.4,212.62,211.88,213.21,212.74,212.99,213.49,211.97,213.98,211.82,210.13,209.9,210.58,210.92,211.28,211.59,208.23,206.83,208.68,206.55,205.76,206.75,208.61,205.75,208.45,208.67,207.85,206.95,207.95,207.9,208.52,206.83,203.74,205.82,205.94,206.94,203.9,202.14,203.68,204.59,203.47,204.24,203.51,204.69,202.73,201.97,204.8,200.83,200.21,201.79,203.39,203.49,204.79,202.29,203.76,202.73,206.72,205.59,203.58,207.54,208.77,210.93,211.12,210.72,209.45,204.95,203.05,201.71,196.04,200.41,198.08,194.47,198.44,200.9,200.99,200.99],"HSCEI":[100,98.88,98.18,98.75,99.37,100.05,99.75,98.05,98.26,98.12,95.82,95.73,94.8,93.84,94.33,93,92.82,92.82,92.82,94.02,94.14,94.97,94.97,95.63,95.44,97.03,97.16,97.07,97.69,98.4,98.29,98.94,97.71,98.08,99.1,98.99,98.21,98.33,98.66,98.48,99.62,99.11,99.11,99.11,98.63,98.02,97.89,99.47,99.53,100.64,101.85,102.35,103.7,103.66,105.5,105.69,104.73,105.59,105.22,106.52,106.36,105.32,104.43,104.1,104,103.58,102.55,102.82,103.41,103.92,102.06,101.79,103.7,104.28,103.85,106.41,106.28,106.99,107.6,105.71,106.02,105.92,104.75,105.39,105.51,104.68,103.86,104.27,104.27,104.78,103.88,103.86,103.65,102.77,103.19,103.15,103.15,103.15,101.53,100.92,101.66,101.59,102.18,103.84,104.3,103.73,103.31,103.31,102.84,102.84,101.98,100.34,100.91,102.39,103.39,103.69,103.95,105.64,105.47,104.96,103.83,103.79,104.87,105.08,105.04,106.87,106.95,107.35,107.35,107.18,107.35,107.83,107.12,107.22,107.27,107.66,107.07,106,106.4,106.29,104.59,104.98,106.35,105.82,105.07,105.16,105.44,106.45,106.12,105.21,105.46,104.78,105.26,104.18,104.94,104.59,103.63,103.26,105.3,106.32,107.94,108.45,109.01,108.72,109.79,109.65,109.05,109.39,109,109.49,109.76,108.73,109.46,111.44,111.76,111.22,111.23,111.75,112,110.82,109,106.88,108.24,108.55,109.36,109.19,108.1,108.69,110.74,110.74,111.71,114.11,114.66,114.19,114.98,114.18,114.08,113.04,113.13,112.5,112.2,112.71,113.43,113.64,113.09,112.22,111.88,113.18,112.47,112.95,113.2,112.3,110.31,110.88,111.56,109.93,110.29,110.29,114.28,115.21,115.21,115.84,115.09,115.43,115.36,116.26,116.45,117.29,116.94,117.48,114.81,116.84,116.16,115.3,116.18,115.71,117.7,116.89,116.33,117.63,117.25,117.29,116.5,117.72,117.02,118.72,118.74,118.12,117.28,115.37,116.6,117.35,116.64,120.04,120.89,118.65,120.38,119,118.33,117.75,116.01,115.74,116.43,116.1,112.84,112.72,114.12,115.56,114.36,116.45,116.57,114.9,115.39,116.68,116.31,117.23,117.8,117.8,117.8,117.44,118.11,118.37,122,122.21,123.36,123.45,123.68,123.89,124.23,124.29,126.05,126.06,129.26,130.09,132.37,133.23,133.48,136.37,137.69,135.34,138.73,138.08,135.35,137.09,135.8,136.86,136.27,128.25,125.69,125.15,120.31,120.3,121.35,123.94,126.72,126.72,126.72,125.32,128.25,126.65,128.74,129.74,127.84,125.17,125.64,123.37,121.22,124.46,123.13,124.69,125.67,128.36,128.86,128.23,128.58,128.11,127.98,127.35,126.58,125.63,122.6,123.3,124.35,121.32,121.29,121.29,121.29,122.69,119.86,119.86,120.98,122.04,124.58,124.59,124.23,123.95,121.39,120.3,121.17,123.73,121.85,121.31,123.78,122.26,120.79,121.98,124.66,124.66,123.26,121.5,120.2,120.97,122.77,123.18,123.67,124.8,126.81,125.76,125.76,124.12,124.9,124.84,124.84,122.22,122.85,121.79,122.47,120.89,118.97,121.09,121.51,123.83,123.93,124.17,125.43,122.98,123.05,123.39,121.67,120.81,119.99,119.99,116.18,116.31,114.88,114.63,113.31,112.4,109.98,109.87,111.94,111.94,109.91,108.29,107.24,107.38,108.86,109.43,107.74,108.7,108.63,108.21,107.07,106.94,106.38,107.99,108.48,110.93,111.95,111.41,111.68,111.67,111.45,110.92,108.5,108.1,108.18,109.84,110.2,111.4,110.62,108.84,108.61,106.5,105.94,106.28,107.48,108.55,109.68,109.32,108.97,111.69,112.18,112.04,110.87,109.94,109.31,110.09,107.62,106.94,106.74,105.47,104.46,103.5,106.17,106.9,105.76,106.72,108.59,109.1,111.47,109.45,109.45,111.05,110.58,111.38,111.38,108.72,109.04,106.62,106.45,105.06,105.34,105.56,102.02,104.11,102.55,103.09,103.09,102.47,103.33,106.05,103.46,103.38,102.87,101.68,101.22,101.08,102.49,103.91,108.04,106.6,107.48,107.57,108.2,105.45,105.54,105.93,105.18,106.7,106.99,107.47,105.8,106,105.6,105.02,106.36,106.3,107.5,107,107.37,110.01,110.26,108.74,105.95,104.82,103.85,103.57,105.31,106.72,104.72,104.65,103.42,103.07,102.01,102.11,101.72,101.72,101.72,101,101.01,102.35,99.41,99.43,101.39,102.34,102.44,104.71,105.08,105.69,104.04,106.17,106.7,106.27,107.53,108.3,107.29,107.47,108.07,109.92,110.01,109.86,110.16,111.56,111.84,111.57,111.57,111.57,111.57,110.76,111.37,111.65,113.21,112.92,110.56,112.7,112.38,113.52,114.29,115.52,117.58,116.7,115.82,114.91,116.32,117.02,117.09,117.18,115.85,112.78,114,115.91,115.3,115.72,116.33,118.02,118.14,117.52,116.7,116.43,113.54,113.54,114.28,114.18,115.04,116.83,116.72,118.33,118.2,118.2,119.22,119.44,118.92,117.45,117.87,117.58,119.5,119.78,118.97,118.97,118.97,118.59,117.91,116.27,116.36,117.65,116.68,116.68,116.83,117.01,113.56,113.84,112.18,109.63,110.5,110.5,108.81,109.22,109.29,108.05,107.49,107.5,107.2,105.14,105.59,105.16,105.3,105.04,105.64,105,105.44,104.54,104.58,104.47,104.47,106.42,107.36,106.09,105.86,105.33,105.42,106.22,108.82,110.41,110.4,110.72,108.59,108.83,110.16,110,110,111.01,110.41,110.32,110.14,108.42,107.67,108.18,109.01,109.06,109.57,109.84,109.66,109.02,110.28,108.88,109.28,109.77,110.49,109.71,108.98,109.36,107.92,107.37,104.61,101.91,101.21,101.02,101.51,101.03,101.07,99.54,99.74,100.11,100.73,102.19,102.43,102.88,102.33,103.06,101.23,101.05,100.89,101.01,101.93,102.13,101.45,104,104.97,105.44,105.31,105.17,106.8,107.08,108.04,107.44,106.17,105.93,104.98,104.89,104,103.83,102.79,103.23,102.59,103.12,103.12,102.94,103.32,102.58,102.58,103.12,102.8,103.3,105.66,106.22,106.14,106.47,107.03,106.55,106.58,106.41,105.65,106.48,105.8,106.85,106.62,105.93,106.48,107.38,109.31,109.96,109.79,110.55,110.01,107.29,108.07,106.34,105.41,105.38,106.71,108.13,107.35,105.64,106.21,107.45,107.33,107.36,106.77,104.14,104.77,104.69,103.66,104.34,105.2,105.21,105.08,106.17,107.3,109.56,108.96,110.84,111.45,111.05,111.5,111.73,111.56,111.56,111.56,113.16,113.48,112.9,114.44,113.76,112.87,113.21,112,114.04,113.9,115.21,114.79,114.18,114.52,115.44,114.55,110.9,112.96,110.71,110.96,110.96,110.96,107.34,104.37,103.52,103.8,105.49,106.08,108.82,108.22,107.7,109.26,110.03,109.53,109.82,110.77,109.23,110.27,110.33,109.08,106.83,106.95,106.16,107.08,104.15,105.99,105.99,106.36,108.45,105.71,100.93,102.64,101.8,98.32,97.55,93.28,93.16,88.96,86.53,92.18,88.47,92.84,96.33,95.5,96.08,95.05,96.99,95.07,96.3,95.94,97.57,99.54,97.87,99.18,99.18,99.18,99.55,98.31,97.78,99.22,99.31,97.2,97.75,98.1,97.61,99.83,100.92,101.5,101.5,101.5,97.04,98.04,99.15,98.71,99.76,100.99,99.39,99.43,97.93,97.8,98.32,99.91,100.06,99.57,95.29,95.69,97,96.72,96.56,96.65,99.41,99.84,100.76,100.76,101.76,101.18,102.31,102.54,100.53,99.4,97.61,99.75,100.18,100.24,100.83,99.87,101.02,100.45,100.45,99.6,98.64,98.65,98.65,101.66,103.55,108.44,107.16,108.65,108.99,106.56,106.91,105.19,105.04,102.44,103.15,104.07,105.59,103.55,104.38,101.91,101.85,102.62,102.95,102.07,101.49,101.42,103.15,103.68,103.13,101.73,100.99,102.64,103.27,103.56,103.78,104.99,105.39,104.26,102.66,103.23,104.49,104.04,104.12,103.13,102.94,101,101.22,101.1,100.48,99.92,98.71,99.37,98.34,97.89,98.59,99.13,99.36,99.53,98.38,99.1,97.45,96.81,96.63,94.73,94.04,94.86,93.83,95,95,95,95.51,96.4,97.34,97.29,97.23,99.86,99.86,100.29,98.69,100.23,100.87,100.97,101.87,101.95,102.36,102.36,101.12,100.72,100.64,98.66,100.45,101.81,102.09,105.93,106.12,107.49,107.02,106.56,106.95,106.6,106.94,106.65,107.56,106.7,106.68,107.83,107.28,106.73,108.18,109.08,106.61,107.76,106.89,107.02,107.4,105.87,105.23,106.02,105.29,105.66,105.57,105.13,105.76,106.61,105.97,105.15,104.97,105.97,105.44,105.44,104.24,105.63,107.79,108.55,108.4,108.91,110.18,109.14,110.75,111.8,113.4,113.07,114.22,114.44,115.87,118.62,120.79,120.19,118.05,120.91,118.23,117.78,114.57,113.31,115.79,117.35,117.79,116.89,116.87,116.86,117.29,119.39,120.1,120.1,120.1,121.67,123.62,121.73,122.39,120.23,120.39,116.35,118.45,113.7,115.78,114.85,117.93,114.49,114.15,111.35,110.93,111.8,114.64,112.95,112.65,114.53,114.82,115.95,114.07,114.3,112.32,109.66,108.61,110.85,110.62,111.41,110.91,113.4,113.4,113.4,113.4,111.91,112.3,110.97,109.93,109.69,111.19,110.25,111.48,112.14,112.07,110.07,110.58,111.88,111.01,111.03,111.35,111.7,109.43,108.3,108.83,108.39,108.73,108.15,107.67,105.45,106.71,104.53,105.18,106.18,107.7,107.7,107.59,108.19,107.57,109.1,109.74,109.66,109.11,110.08,111.1,110.71,109.45,109.23,108.65,108.46,108.21,108.33,108.68,108.68,107.85,106.78,107.05,107.62,106.63,105.84,107.9,107.94,109.97,109.82,108.74,107.79,107.79,105.29,103.86,103.81,102.6,99.29,99.93,100.54,102.23,101.75,102.85,102.63,100.67,99.72,99.38,101.16,99.46,94.57,89.76,91.7,95.18,93.34,94.38,94.22,95.22,93.98,93.75,94.15,96.03,96.52,95.69,94.8,93.66,91.56,92.5,90.13,88.38,89.12,91.98,91.75,90.35,90.55,90.94,92.84,93.72,94.43,93.93,94.73,95.71,95.52,92.84,94.89,93.4,91.81,90.34,89.02,90.38,87.33,87.34,87.34,88.29,86.99,86.77,88.15,88.56,88.21,88.21,86.14,86.08,85.04,88.08,88.71,90.97,89.46,89.46,89.46,90.64,90.69,92.36,93.78,93.75,94.59,94.24,93.6,91.93,91.51,90.59,89.96,89.6,89.53,90.51,89.17,88.89,89.02,90.08,91.47,92.14,91.85,93.26,92.93,91.34,90.68,90.27,89.24,88.91,89.06,86.69,85.91,84.6,85.18,85.99,85.47,83.65,86.2,86.16,87.52,86.72,86.44,85.1,84.34,84.41,83.07,81.3,82.3,82.84,82.94,82.91,82.91,82.84,81.87,81.85,83.26,82.78,82.69,81.03,81.57,83.21,84.56,84.6,87.07,86.96,86.48,85.56,85.41,85.34,88.57,88.83,87.52,85.96,86.05,83.82,83,84.41,84.41,84.41,84.41,86.78,86.83,86.06,88.18,88.86,88.8,87.12,86.21,87.73,88.06,86.31,85.48,83.61,84.08,81.18,80.79,81.11,81.41,79.94,79.86,77.71,74.93,73.17,72.68,73.35,71.37,66.27,61.91,69.64,74.88,74.47,73.23,76.21,77.18,76.1,73.63,74.77,75.95,76.92,76.08,76.19,78.56,78.56,76.92,75.77,75.72,72.87,73.44,73.94,74.66,74.66,74.66,72.46,71.76,70.38,70.48,67.58,68.21,68.6,69.94,73.78,73.78,73.46,72.15,71.95,68.84,68.84,67.31,68.43,66.67,68.81,69.01,71.54,71.66,69.74,71.99,70.99,69.58,69.74,69.52,71.59,73.34,74.97,74.26,73.47,73.47,75.82,75.49,77.63,76.89,76.92,74.2,74.13,75.34,73.38,74.48,74.8,76.32,74.15,75.44,77.12,79.02,79.8,77.78,77.5,77.5,77.31,77.26,76.28,76.21,76.34,74.01,72.7,72.24,72.04,70.34,72.47,71.75,72.57,71.77,71.84,71.54,72.63,71.69,71.6,69.6,69.52,67.75,68.1,69.55,69.77,68.96,68.69,67.16,68.98,69.32,68.89,68.01,68.29,67.73,67.93,67.68,67.21,66.37,69.23,69.96,69.47,69.15,69.4,68.15,67.45,66.49,66.27,65.84,65.07,67,67,67.05,65.41,65.8,64.91,64.07,64.75,63.35,62.63,61.81,62.05,62.17,60.23,59.77,59.78,59.21,59.21,62.92,62.53,61.41,59.45,57.92,57.54,56.21,56.91,56.95,58.19,56.59,55.72,55.78,51.7,52.37,52.74,53,50.84,49.92,52.66,54.13,52.27,55.42,56.98,56.64,55.95,54.76,59.31,60.45,63.38,62.93,62.07,61.92,60.67,59.65,60.1,60.58,60.36,59.36,63.05,64.44,64.54,64.38,67.79,67.25,65.03,67.39,69.09,67,67.27,67.75,66.63,67.07,66.77,65.43,65.71,67.89,67.15,67.15,67.15,68.46,67.68,67.78,67.78,69.08,71.42,72.51,72.21,73.65,73.43,73.91,73.91,74.72,74.3,73.94,74.21,73.92,75.65,75.65,75.65,75.65,77.91,78.58,75.78,75.06,76.43,75.88,74.67,72.68,73.11,72.68,73.93,72.04,72.22,71.88,70.95,71.67,70.67,71.41,70,69.07,69.35,67.76,67.43,66.53,69.9,69.32,70.15,70.13,69.88,68,67.22,65.16,66.62,65.09,66.31,65.53,66.88,65.4,66.21,67.12,69.11,68.69,67.21,68.03,69.54,69.98,70.45,70.16,69.5,69.5,69.69,69.69,69.69,70.26,69.41,69.5,69.9,71.33,70.79,69.64,69.7,68.38,68.06,66.73,67.27,67.48,67.75,67.75,67.53,66.61,67.92,68.72,69.73,68.08,67.56,67.68,67.36,68.54,68.63,67.09,67.89,66.66,67.67,66.75,65.49,64.03,64.03,63.19,63.52,62.3,62.17,64.98,65.34,65.5,66.12,66.11,66.61,66.57,66.9,66.48,68.46,69.07,68.5,67.27,65.77,65.77,64.64,64.42,65.75,65.92,64.97,64.95,66.63,66.85,65.61,63.37,62.66,63.03,63.64,64.47,66.15,66.3,66.3,64.7,64.51,64.33,64.85,63.39,66.76,66.2,67.43,68.83,69.74,69.29,67.42,67.25,68.06,68.08,66.59,66.85,67.01,66.12,64.94,64.36,63.41,63.61,62.14,60.96,61.64,61.84,63.36,62.43,63.14,64.56,64.26,64.01,64.01,66.05,64.66,64.73,63.83,63.83,63.67,63.28,63.04,63.43,63.78,62.77,63.04,62.49,61.66,63.31,61.97,60.96,61.36,60.56,62.15,62.15,60.14,59.47,59.52,60.39,60.64,61.18,62,63.36,61.82,61.16,61.59,61.42,59.89,59.36,59.36,58.63,59.18,59.23,60.44,60.25,59.26,59.23,59.75,61.18,62.49,61.53,61.06,60.96,59.65,60.54,60.29,62.72,61.83,60.4,61.7,61.43,61.41,62.38,61.07,60.91,60.22,58.82,59.21,58.24,57.65,56.71,57.26,56.77,56.59,55.93,56.76,56.11,56.34,57.62,56.96,56.54,56.74,56.81,55.49,55.49,55.49,56.65,58.28,58.31,57.34,56.9,57.11,56.68,55.4,55.09,54.8,55.54,55.42,55.06,54.01,51.89,52.28,51.83,50.56,51.97,54.11,55.28,54.19,54.68,53.33,52.51,52.8,52.76,52.74,55.33,54.81,54.18,53.65,53.65,53.65,54.45,54.7,56.19,55.45,55.79,57.04,58.21,58.28,57.86,58.7,57.5,57.4,57.91,57.75,56.23,57.35,56.75,57.18,58.11,60.14,59.97,59.71,58.84,59.12,58.43,58.67,59.7,58.2,58.17,58.89,57.9,58.74,58.74,58.74,60.26,59.39,59.39,59.27,59.33,59.59,60.82,60.69,59.44,59.2,58.06,58.12,58.67,58.09,58.95,60.19,61.67,61.87,63.38,63.51,63.42,63.42,65.07,66.19,66.44,65.98,65.27,66.32,67.92,68.35,68.15,68.15,69.46,70.1,70.41,68.95,68.92,67.75,66.77,67.61,67.59,66.29,65.33,64.62,66.03,66.26,66.14,66.26,65.81,65.81,65.22,64.29,64.92,64.44,64.43,64.37,66.59,66.27,65.1,65.11,65.35,65.48,63.93,64.01,64.01,64.44,65.26,65.41,64.52,63.53,63.44,63.19,64.41,66.04,64.92,63.85,63.66,63.75,62.32,63.22,62.62,62.09,60.82,60.76,61.47,60.52,61.74,61.53,60.4,59.41,59.16,59.98,60.06,60.83,60.95,61.15,60.91,61.01,62.29,62.94,62.63,62.09,62.92,62.87,63.47,63.75,62.94,63.15,64,62.79,62.71,62.01,61.72,61.72,60.68,60.92,60.48,60.83,61.38,61.56,62.43,62.43,63.74,64.51,64.59,67.88,68.39,71.64,73.79,75.92,75.92,81.29,80,82.45,84.22,75.65,74.46,77.04,77.04,76.62,73.57,73.47,72.58,75.53,74.2,74.43,75.6,74.39,74.66,74.72,74.98,73.66,73.43,74.23,74.48,76.39,74.44,76.29,75.43,74.36,72.05,72.09,70.49,70.56,71.34,71.59,71.68,71.11,69.62,69.37,69.26,71.04,70,70.22,70.85,71.49,71.62,70.9,72.14,74.41,73.86,73.28,74.4,72.65,72.1,71.83,72.59,72.3,72.22,72.92,73.83,73.83,73.83,73.85,73.6,73.69,71.68,72.37,72.13,71.26,70.67,70.55,69.73,69.18,70.63,70.88,71.76,71.86,73.14,74.01,72.55,72.42,73.92,74.63,74.62,74.62,74.62,74.62,74.64,77.27,76.49,77.74,78.69,80.33,79.28,81.46,80.9,84.22,84.14,85.68,85.55,84.13,87.61,87.13,85.92,88.89,88.3,85.09,85.11,84.59,87.24,90.35,90.11,88.2,88.51,87.77,87.35,89.75,90.26,92.78,92.63,90.48,88.38,89.47,87.1,87.48,87.72,87,86.09,86.3,86.24,85.12,85.12,73.42,75.12,76.18,77.52,78.86,80.53,80.7,78.64,79.83,79.83,79.83,80.37,82.05,81.45,81.69,81.68,81.56,81.64,81.64,83.21,83.21,83.52,83.32,83.91,83.99,86.52,84.78,86.87,86.02,85.6,85.53,86.83,87.55,86.51,86.77,85.29,85.62,85.36,86.53,85.24,84.5,86.13,86.7,87.79,87.24,88.76,88.63,89.62,88.25,87.5,88.25,87.89,86.88,85.03,86.2,86.91,88.56,89.56,89,88.58,87.73,87.73,88.2,87.43,87.03,87.02,88.03,86.91,87.63,87.82,88.28,89.74,89.58,89.49,90.84,91.39,91.74,93.42,93.58,92.5,92.77,92.45,91.37,89.8,89,89.9,90.49,90.3,90.8,89.92,89.85,90.14,92.5,92.28,91.37,91.32,91.04,91.11,90.72,91.79,93.49,92.48,91.18,90.14,90.45,92.21,92.07,91.49,90.34,91.56,92.21,93.43,94.3,93.61,94.67,94.87,94.89,97.01,95.59,95.75,94.73,93.91,95.46,95.47,94.04,95.57,96.59,96.59,98.3,97.63,96.78,96.78,96.28,96.34,94.6,93.23,91.78,93.52,93.6,91.1,93.33,94.04,93.24,94.02,94.66,95.7,94.78,94.78,94.49,92.68,93.6,92.73,92.63,94.58,93.68,95.46,95.64,96.43,97.04,95,94.3,92.75,92.51,92.43,90.17,91.78,92.58,92.62,92.65,92.3,92.73,92.83,91.27,92.06,92.98,91.82,90.34,90.52,90.32,91.78,90.15,88.53,89.4,89.38,89.98,90.37,90.11,90.12,90.12,90.12,89.89,90.89,90.11,92.69,92.48,93.45,92.38,91.38,91.47,93.2,93.86,94.17,93.68,93.21,92.34,91.94,92.22,92.14,92.61,92.47,93.46,96.16,96.57,94.19,91.79,91.52,91.47,91.92,91.3,92.68,93.43,93.69,92.75,91.31,91.69,91.69,91.69,91.69,90.57,92.98,91.06,91.33,89.1,89.56,87.97,87.02,85.76,85.43,87.22,86.75,88.05,87.99,87.94,87.66,89.12,89.23,89.32,87.91,86.67,83.98,85.92,86.76,84.81,85.46,84.91,84.65,85.97,85.49,85.49,85.49,85.49,87.72,87.06,87.49,86.96,87.66,88.13,90.02,89.41,89.96,90.41,88.98,88.28,88.71,88.52,87.39,89.01,87.76,87.76,88.7,88.26,88.97,90.17,89.86,89.81,89.79,89.73,89.55,87.86,86.92,87.34,86.99,85.68,86.44,86.44,86.7,85.55,84.55,85.18,86,88.58,86.9,85.94,85.28,84.32,84.15,84.09,83.07,84.66,84.67,83.3,82.33,80.63,80.63,80.01,78.44,78.5,76.91,75.42,76.88,76.41,76.41,76.95,77.84,78.97,78.55,81.72,80.84,81.27,81.54,81.91,82.73,84.09,82.25,84.73,84.52,83.41,84.44,83.61,84.56,85.28,87.17,87.39,87.06,87.46,86.68,86.97,85.91,86.24,87.16,86.21,85.38,85.18,84.32,85.32,85.45,85.63,86.41,87.28,85.64,85.37,86.27,85.83,85.83,86.06,85.55,85.42,84.77,86.48,85.21,84.89,84.6,83.65,83.36,83.75,82.94,82.96,82.64,83.15,84.3,84.54,83.64,83.56,82.55,83.06,82.68,83.1,83.1,81.18,81.39,82.17,81.7,80.98,82.37,82.57,82.64,82.72,81.91,82.17,82.17,81.18,80.3,77.73,78.41,78.87,78.51,78.76,78.4,79.48,79.92,80.3,81.45,84.6,83.64,83.5,83.56,82.6,81.44,80.24,80.68,79.9,79.22,77.74,76.37,76.1,75.34,74.65,75.75,77.27,77.93,77.93],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,99.53,98.71,99.18,99.91,101.36,102.61,103.47,103.98,104,104.11,104.8,104.75,105.3,105.03,104.94,104.94,104.77,104.81,104.8,103.41,103.25,103.25,103.25,105.84,105.44,105.08,105.08,104.26,104.6,103.36,104.18,103.14,101.62,102.06,103.02,103.37,102.04,101.48,102.94,104.8,105.15,104.62,102.85,103.43,102.17,102.19,102.5,102.15,102.67,102.13,104.68,105.11,103.92,105,104.51,103.9,103.99,104.69,104.68,104.64,104.16,103.21,103.27,104.76,105.68,105.16,104.68,104.49,104,104.35,105.9,106.05,105.92,105.75,105.82,105.45,105.45,105.09,102.85,103.09,104.05,102.55,103.73,103.8,102.97,102.14,102.54,101.6,101.88,100.45,100.82,101.54,101.27,100.21,99.53,99.04,99.15,99.49,99.56,99.55,100.58,101.96,103.06,104.19,103.99,103.69,104.31,105.04,105.04,105.04,105.04,107.47,107.18,107.49,107.82,107.4,107.33,107.6,107.03,105.62,105.82,106.29,105.94,106.64,107.02,106.34,106.32,106.29,106.14,107.28,108.99,108.95,107.92,107.95,107.54,108.1,107.54,107.48,107.4,107.12,107.73,108.4,109.28,108.78,108.63,108.75,108.86,109.25,108.74,109.22,108.21,108.33,108.21,108.47,108,107.65,108.47,109.09,108.56,108.57,108.67,108.67,108.03,108.14,108.81,108.57,107.9,107.79,108.3,108.46,107.81,107.63,107.95,108.46,108.19,107.77,108.33,108.01,106.62,106.57,106.57,105.53,106.7,106.57,106.43,105.17,104.75,104.7,104.98,104.54,105.07,105.06,104.59,105.37,106.12,106.36,105.38,104.71,104.56,104.77,104.11,105.58,106.82,107.31,106.99,107.54,107.54,109.65,109.71,109.91,109.63,110.18,109.82,109.47,109.99,109.96,110.2,111.35,111.42,111.43,111.76,111.76,112.48,112.79,113.19,114.27,114.81,115.25,115.39,115.86,115.91,117.2,117.78,117.26,117.43,118.88,118.9,118.9,121.1,121.75,121.75,121.8,123.9,123.77,123.53,122.52,120.89,120.89,118.99,120.73,120.98,120.25,121.08,121.66,121.66,121.81,121.51,121.46,122.06,122.75,123.26,122.65,122.2,119.79,121.52,123.22,123.91,123.51,122.93,122.59,121.82,123.71,123.52,123.65,123.51,123.71,123.91,123.66,123.76,123.07,122.97,122.97,122.97,126.97,128.1,128.1,128.83,128.49,128.07,127.77,128.1,129.38,128.93,128.36,128.6,128.65,130.31,129.32,127.85,127.65,127.64,125.81,124.77,126.86,125.72,122.52,116.73,116.92,118.25,115.5,115.5,114.75,114.27,115.94,117.32,119.64,118.43,118.68,117.41,118.26,119.66,120.94,119.2,117.35,114.41,113.66,115.69,114.8,115.42,115.97,117.88,118.66,117.63,117.78,117.09,116.03,115.49,115.49,116.63,111.37,112.17,115.15,113.6,114.29,115.89,115.53,115.01,115.16,116.92,116.5,117.1,117.72,117.14,117,117.64,117.95,118.01,119.69,119.87,119.71,119.31,120.34,120,120.56,121.36,121.36,121.58,121.39,121.39,121.39,121.36,121.58,121.04,121.52,122.93,123.51,123.25,122.71,123.36,123.86,124.25,124.02,122.56,121.2,121.27,121.43,120.77,118.93,119.92,119.76,121.41,121.75,122.21,123.28,122.59,123.18,123.58,124.05,122.82,123.44,122.51,120.34,121.83,122.58,121.63,120.66,120.68,120.3,120.3,120.48,117.82,117.68,117.31,116.39,117.69,119.12,119.9,118.47,119.85,122.06,122.06,122.6,123.12,122.97,122.6,120.98,121.59,122.15,122,122.68,121.78,121.83,122.87,121.6,121.67,121.57,122.41,122.31,122.07,120.44,118.06,120.76,119.94,119.87,120.3,119.91,120.02,120.79,121.05,122.09,123.15,123.23,123.42,123.53,123.51,122.66,122.6,121.97,121.47,120.49,120.85,122.43,122.1,123.27,124.75,124.75,126.51,127.87,127.88,128.94,128.94,129.32,129.82,128.54,130.29,130.97,131.1,130.24,129.51,128.47,128.47,126.77,126.97,122.03,122.59,120.3,121.8,123.38,122.39,121.71,122.16,118.89,119.33,114.88,114.43,114.24,115.9,118.41,117.15,120.15,118.29,119.63,119.3,121.46,120.19,120.29,117.81,118.01,117.77,117.11,117.87,116.58,116.17,116.93,116.93,117.82,118.58,119.79,120.25,120.73,121.94,119.03,118.4,116.14,117.1,114.62,114.23,116.69,117.84,115.46,116.17,114.06,113.37,110.15,108.93,108.93,103.47,104.4,108.45,108.11,108.11,108.11,108.11,105.67,108.24,109.13,110.34,108.92,109.97,109.97,111.03,110.42,110.2,111.63,111.92,111.4,111.24,111.14,112.21,111.54,111.62,111.04,112.21,112.29,112.81,112.59,112.75,112.09,109.83,109.83,112.7,114.21,114.19,112.9,114.96,115.07,115.76,115.94,115.73,116.29,115.86,116.44,115.51,116.69,117.87,117.36,116.66,115.9,113.57,114.11,116.15,115,114.98,115.87,116.59,116.49,116.72,116.72,116.82,113.31,115.75,115.48,113.62,114.54,116.18,116.16,117.29,117.35,117.79,117.55,117.77,117.15,117.28,118.14,119.75,120.03,120.34,119.32,119.92,120.01,120.24,119.91,120.5,120.23,120.23,120.23,120.23,120.23,120.23,120.23,118.42,116.69,115.61,115.3,114.47,113.8,114.45,113.77,114.78,115.06,114.9,114.96,114.25,114.07,114.42,114.84,113.45,113.12,111.28,110.25,110.24,112.22,112.21,112.81,114.16,114.54,114.13,113.61,114.06,114.1,113.29,115.24,115.93,114.83,114.98,114.48,113.9,115.26,114.92,117.38,117.51,116.88,117.23,117.46,116.32,116.49,116.31,116.91,117.14,117.14,116.32,115.97,113.68,115.96,115.68,116.79,117.27,117.52,116.99,116.76,117.26,116.25,116.36,113.9,111.92,111.19,110.82,111.24,111.73,111.73,110.49,111.57,110.22,110.29,111.07,111.69,111.37,111.42,111.87,109.44,110.5,110.62,110.52,111.84,111.38,111.41,111.54,113.9,114.51,115.15,115.55,116.66,117.54,118.77,118.77,118.84,118.62,119.07,119.26,119.26,119.37,118.94,119.1,118.18,117.52,118.21,117.64,115.28,115.65,115.46,116.61,115.9,116.41,117.75,117.75,119.95,121.39,121.28,121.5,121.8,121.8,122.21,122.89,123.15,123.52,124.1,123.39,123.84,123.43,123.43,125.6,125.88,126.02,126.35,126.03,127.05,125.96,125,125.87,126.49,125.82,125.04,124.44,124.85,125.82,126.25,126.6,126.45,125.82,127.1,126.29,124.97,125.86,126.15,126.56,126.45,126.35,126.53,129.76,129.38,129.99,129.28,128.91,128.65,128.67,128.72,128.46,129.23,128.76,127.78,127.78,127.78,127.78,125.34,127.35,125.34,128.23,128.83,128.83,129.77,129.19,129.28,129.86,130.09,128.91,129.81,128.53,128.7,126.09,125.4,126.29,124.12,125.34,124.08,124.69,125.96,128.95,128.71,127.94,127.94,128.89,128.71,127.95,127.06,125.28,126.4,126.82,126.33,126.33,122.1,121.14,118.56,114.21,115.29,113.88,113.97,115.21,112.08,106.4,107.31,104.88,100.25,94.16,91.84,91.89,90.35,89.41,89.41,91.22,97.73,105.58,100.82,104.73,103.09,102.18,97.58,96.25,96.26,100.34,102.36,104.54,104.5,105.32,102.86,106.08,105.6,104.2,107.48,106.24,104.15,103.38,104.95,104.05,106.86,106.8,106.8,109.08,105.98,105.98,105.98,105.98,106.27,109,110.14,110.01,109.47,107.57,108.23,108.75,110.37,111.25,111.01,110.13,112.04,114.9,115.7,118.38,118.18,119.17,120.59,122.15,122.59,123.5,125.2,124.73,124.91,121.39,120.48,116.3,121.98,121.3,120.75,121.42,121.2,121.8,121.72,120.24,121.6,118.81,120.39,119.49,119.62,120.49,122.69,122.15,121.2,121.69,120.41,123.07,122.01,123.94,123,122.6,122.71,123.61,122.89,122.89,122.89,122.7,122.39,120.98,120.67,117.27,119.89,121.93,121.62,121.09,120.62,120.62,122.89,123.39,125.58,125.8,124.76,124.51,124.83,123.59,123.81,124.16,125.84,125.81,125.36,123.6,124.99,124.98,125.57,126.75,125.35,124.72,125.72,124.41,125.51,126.43,127.26,126.69,126.8,125.96,126.18,126.18,126.18,126.11,124.71,125.34,127,127.15,125.24,125.24,124.4,125.92,126.58,126.52,127.73,127.58,127.25,127.49,127.62,126.98,126.45,127.86,127.3,127.69,126.8,127.03,126.91,126.86,126.5,126.03,124.11,125.83,125.83,127.99,130.21,131.39,134.17,134.53,136.93,137.85,137.12,139.94,140.52,138.97,138.47,137.89,137.89,141.34,142.04,143.34,143.92,142.78,144.69,144.77,144.81,144.5,143.4,142.96,144.86,144.53,143.97,144.4,144.16,144.53,144.8,144.56,144.3,142.8,143.28,144.05,143.99,145.05,148.91,148.24,148.24,147.24,146.7,146.14,148.49,152,152,152.13,153.71,155.02,154.05,152.55,154.67,154.07,155.33,154.65,155.69,154.19,154.68,152.31,149.43,151.74,153.2,154.74,153.09,155.45,158.74,159.38,159.69,159.69,159.45,162.5,164.57,163.63,163.32,162.14,162.89,162.89,160.27,162.96,156.46,160.23,158.85,159.67,156.27,155.91,155.26,156.8,156.84,157.79,160.52,160.79,161.62,161.58,163.22,160.92,157.59,156.62,153.43,155.19,157.6,158.72,158.98,157.61,158.75,161.26,162.53,160.41,160.59,160.48,160.79,159.56,160.71,160,160.12,160.34,160.35,157.19,153.99,157.66,156.76,157.33,156.6,156.94,156.94,155.63,155.63,155.63,155.63,158.44,158.58,159.45,154.53,152.04,148.26,151.7,150.3,153.44,151.48,151.77,152.96,153.21,154.24,154.71,154.21,157.45,155.89,155.64,156.35,156.96,156.33,156.75,156.45,155.89,156.42,156.37,157.52,159.03,158.22,156.74,156.45,151.3,156.02,155.97,155.97,157,156.91,155.63,155.52,155.06,155.48,154.48,154.72,153.23,151.88,150.92,154.32,155.12,154.53,152.75,151.26,149.37,147.94,148.8,148.8,148.8,150.34,151.08,148.98,150.07,147.37,150.06,149.31,149,149.78,150.27,150.27,150.64,151.62,151.33,151.12,148.67,148.14,149.01,147.36,145.91,148.51,149.8,149.76,149.85,149.31,150.11,151.73,153.68,154.18,157.34,160.21,161.59,163.03,162.09,164.11,164.46,165.67,164.81,163.79,164.75,164.75,161.18,160.1,160.1,163.39,163.34,163.04,159.59,159.09,155.41,153.65,150.28,148.7,149.51,151.51,153.94,152.49,152,154.22,157.02,156.78,157.81,158.03,155.07,155.59,154.49,157.22,157.18,155.67,156.07,160.14,159.46,159.46,160.94,159.95,159.38,158.19,157.22,158.15,159.94,160.84,161.01,160.36,159.88,160.67,160.83,160.83,158.28,159.34,155.3,152.78,150.28,150.9,149.91,151.4,150.85,153.71,155.89,155.16,153.61,154.7,153.58,153.73,157,154.19,150.91,154.04,154.28,155.56,155.47,154.9,157.02,156.14,155.52,155.52,155.52,158.28,158.44,153.88,153.83,153.83,152.45,155.38,153.89,151.92,153.05,152.63,148.37,150.02,148.66,149.02,146.55,145.9,141.36,144.32,145.85,146.27,148.72,147.15,148.22,147.19,147.38,148.97,149.6,149.6,146.27,145.11,148.33,147.1,146.5,145.36,142.87,142.87,140.28,143.01,143.29,145,142.56,143.56,140.36,136.24,133.91,133.51,138.77,135.92,136.7,136.91,139.16,143.97,144.91,144.91,147.05,151.46,151.84,152.05,150.94,152.61,151.39,150.28,149.44,149.82,150.1,147.73,145.24,145.77,144.88,142.25,145,146.77,146.35,144.76,145.76,147.02,148.83,146.41,143.63,144.22,142.53,145.02,145.02,144.86,144.86,144.86,144.86,145.86,142.17,141.34,141.59,139.08,142.75,143.4,144,145.36,142.62,144.43,145.85,144.48,144.1,143.71,144.66,147.84,147.35,148.32,148.08,149.96,150.79,150.94,152.51,152.58,150.29,145.77,143.84,142.2,142.77,140.24,139.21,141.77,141.25,141.37,143.1,145.15,146.11,144.79,142.56,140.09,141.27,142.73,141.02,143.09,143.23,144.83,142.26,143.03,143.92,144.7,144.7,145.64,149.52,150.18,150.78,149.62,149.38,149.71,150.25,150.17,151.21,149.06,149.85,150.88,152.19,152.59,151.24,150.27,150.27,154.2,155.95,155.94,157.85,156.33,156.27,155.54,153.69,152.94,153.83,154.71,150.59,152.3,151.74,149.42,149.36,149.19,149.23,148.17,151.6,152.4,154.17,154.56,150.26,150.57,148.91,148.91,149.56,147.53,146.67,146.67,142.77,143.53,141.38,142.72,140.1,141.61,145.8,146.49,147.52,146.47,146.47,142.61,142.58,141.72,146.33,144.63,146.69,147.23,145.88,145.25,145.71,147.19,148.18,147.71,146.41,149.02,149.51,149.43,149.43,146.92,148.69,150.55,149.71,148.25,152.67,151.05,151.19,151.4,150.87,150.7,150.95,151.87,151.87,153.31,152.77,152.12,151.39,151.08,152.47,150.04,150.27,150.63,149.55,148.95,150.71,150.39,151,152.09,151.52,148.69,147.13,143.51,142.54,143.18,141.71,142.63,142.86,142.28,140.95,140.95,140.95,140.95,138.91,139.47,140.3,140.3,141.39,142.85,142.87,141.09,139.48,141.19,144.71,142.63,143.43,145.33,147.46,147.98,147.8,147.91,148.18,147.61,147.72,148.01,148.59,149.59,149.55,149.12,149,149.47,148.15,149.1,148.55,149.6,148.61,148.72,148.4,146.41,146.41,148.29,148.13,148.25,148.63,148.54,150.85,152.53,152.91,153.64,154.61,152.02,150.34,147.04,147.08,145.9,147.65,145.55,145.55,148.36,148.11,147.92,148.42,148.64,150.62,150.07,151.47,152.26,152.8,150.24,148.4,148.64,149.27,150.83,151.69,152.09,153.91,154.02,154.8,154.52,154.8,154.29,154.45,154.59,153.49,153.72,155.87,157.31,157.5,157.5,157.5,157.5,156.37,157.96,157.31,157.33,158.74,160.03,161.2,162.55,165.15,166.41,167.92,167.22,165.73,166.37,167,168.71,169.22,166.84,168.25,170.28,174.02,175.59,172.38,170.91,174.28,175.19,178.35,180.97,180.87,182.07,180.25,180.35,181.36,179.68,177.07,176.63,175.76,179.3,179.52,179.27,182.32,180.53,180.08,177.03,174.95,173.88,173.95,172.55,175.12,174.96,174.96,175.52,177.69,175.5,174.49,176.64,176.54,176.46,177.66,176.95,179.18,180.83,176.67,173.71,173.89,174.23,174.89,173.95,175.41,175.41,173.17,174.14,171.59,170.83,169.88,170.5,172.08,172.91,174.4,170.82,173.77,174.08,174.65,176.2,176.69,177.92,178.45,179.55,178.2,176.13,175.38,177.04,176.67,179.16,181.13,181.13,179.56,178.38,175.93,175.02,176.52,174.55,174.86,172.16,172.08,171.55,168.73,164.89,167.86,167.42,167.42,171.48,172.51,175.52,174.56,171.01,173.07,173.08,169.77,168.85,167.45,167.79,168.91,165.3,167.4,165.81,166.69,170.7,172.58,172.58,176.68,174.32,173.75,176.34,175.92,176.01,176.61,181.06,180.54,181.41,180.35,180.16,180.69,180.69,181.63,180.67,180.46,179.99,180.88,180.58,179.5,177.04,180.66,177.49,174.51,177.13,177.41,177.85,176.56,178.09,176.95,179.44,181.9,179.01,179.17,179.62,179.9,181.93,181.17,180.76,180.76,180.76,179.81,180.29,180.29,182.37,186.04,189.32,192.17,193.93,192.4,191.64,191.57,194.26,197.41,197.25,195.68,195.73,193.11,194.6,194.81,196.01,194.52,195.31,196.37,195.32,195.1,199.12,199.3,199.3,205.07,203.66,206.11,207.89,207.8,207.22,206.68,211.19,211.19,211.92,211.96,211.79,211.56,215.58,216.65,216.59,216.55,213.9,214.38,209.69,209.57,209.02,209.62,209.08,214.66,216.08,216.08,220.47,220.86,218.3,218.21,220.18,216.97,218.06,215,215.19,213.1,214.84,210.62,212.54,214.84,213.8,213.05,213.49,211.92,207.81,205.05,205.69,200.23,202.23,202.84,207.74,203.25,204.91,204.91,207.45,206.74,206.53,206.53,206.53,209.77,206.35,205.66,206.5,206.23,207.18,207.34,210.23,209.51,211.04,210.37,208.59,211.22,208.75,210.12,209.88,208.27,205.55,207.9,210.25,209.78,207.91,209.06,208.95,210.87,211.39,210,209.15,209.66,205.81,207.86,208.34,208.68,208.48,209.61,211.6,214.26,212.51,213.81,214.07,216.47,219.2,221,220.99,220.28,224.6,225.96,228.08,222.49,222.49,222.95,221.99,216.75,216.41,213.9,213.87,211.5,204.56,203.46,207.79,208.1,211.21,205.94,193.97,169.93,187.3,189.54,188.14,189.19,189.19,195.71,196.85,198.38,205.6,201.96,205.6,205,206.4,207.23,205.86,206.82,207.27,207.22,208.76,209.05,208.97,200.12,198.01,196.57,195.62,195.32,192.4,198.96,197.6,197.6,195.55,196.51,200.7,203.77,203.77,204.94,204.56,210.26,215.14,204.83,208.78,204.23,208.24,208.69,212.46,210.32,212.16,212.72,213.93,213.93,215.58,211.64,210.18,210.56,210.42,207.49,205.83,206.03,204.79,208.53,210.14,212.16,211.1,205.55,205.55,207.83,213.26,212.72,213.36,213.54,212.69,209.16,208.15,208.73,206.45,207.5,207.16,205.4,206.79,209.47,207.65,205.99,207.15,206.38,208.03,212.01,212.15,212.8,211.15,211.53,212.65,212.67,215.25,213.2,213.13,212.63,211.1,209.65,209.05,211.53,210.86,211.37,213.73,217.58,215.49,215.49,215.49,215.49,212.32,216.51,215.96,213.93,211.69,211.69,207.82,207.66,208.35,207.7,210.13,210.81,214.15,215.84,215.7,213.72,210.75,212.9,213.44,213.75,208.07,209.57,209.75,211.02,209.51,209.59,209.59,210.47,213.15,211.47,211.6,212.12,211.55,208.92,209.46,209.46,206.54,206.03,206.64,200.7,204.1,201.65,202.12,203.67,199.25,200.01,198.74,198.88,198.72,200.15,202,204.42,203.92,203.92,203.52,203.15,204.07,205.41,204.18,200.51,192.39,192.43,192.98,187.63,182.47,168.19,178.32,171.31,186.94,181.42,183.56,185.1,183.22,185.69,187.6,185.17,184.85,188.35,189.27,192.87,193.59,193.59,194.7,196.9,198.94,198.94,198.94,198.67,199.47,202.58,203.34,206.25,205.95,203.94,203.93,202.55,202.72,201.47,199.78,200.73,202.73,203.77,203.76,207.6,205.07,202.4,202.27,203.9,202.85,203.86,205.74,206.4,207.53,206.19,204.36,206.94,208.16,210.04,207.9,207.44,207.17,209.53,210.35,213.82,216.88,218.7,215.99,214.78,214.91,215.04,213.84,214.38,215.1,214.15,213.74,213.14,214.32,214.24,215.53,215.09,215.09,214.85,222.39,225.93,223.93,221.46,219.71,219.6,221.84,220.38,217.63,219.03,220.36,221.78,225.9,225.9,230.75,233.75,230.37,234.31,236.13,235.22,231.67,230.16,230.29,231.23,229,229.68,231.34,230.75,227.89,228.54,226.54,230,232.37,235.75,234.75,236.79,239.68,241.82,241.82,242.54,241.94,244.71,243.32,245.74,245.74,246.48,247.15,244.99,243.31,242.71,240.64,242.73,247.23,258.98,259.01,257.84,262.41,259.76,259.76,253.05,257.51,260.78,257.02,265.68,266.38,266.34,262.74,266.3,272.85,271.26,277.14,277.24,283.1,283.1,278.17,271.23,274.85,271.57,275,274.63,275.82,277,272.11,271.83,263.07,262.18,269.13,262.66,262.66,262.84,267.7,270.98,271.45,266.32,266.32,269.35,275.63,272.74,273.22,273.62,273.33,270.88,274.6,270.99,266.75,267.44,264.69,267.42,272.25,272.31,271.94,272.28,274.13,272.92,271.91,271.91,271.91,279.98,283.68,280.68,276.11,280.56,280.56,289.25,293.53,292.28,291.34,289.44,286.24,285.07,290,290.86,285.66,288.09,288.22,288.31,288.03,284.42,295.58,293.27,290.7,293.06,304.45,311.4,311.4,311.35,307.58,306.84,305.55,308.67,310.42,306.95,306.95,309.62,316.44,317.36,317.88,313.6,304,293.01,298.59,300.44,284.82,293.03,297.22,294.13,290.71,290.34,290.07,298.38,288.3,288.3,278.26,282.24,290.33,289.54,288.3,280.27,275.82,290.28,283.38,286.95,288.52,288.6,304.15,301.92,307.48,305.2,312.63,314.02,321.49,315.86,317.75,320.58,321.86,319.45,322.56,327,323.65,323.65,320.23,321.46,321.46,321.46,321.46,339.4,338.75,337.15,338.91,341.77,338.43,331.71,328.5,327.07,323.04,333.19,342.13,351.96,351.08,351.1,349.44,358.28,361.55,360.47,369.48,364.45,359.68,345.83,353.35,346.67,346.87,356.61,374.42,374.89,377.58,383.8,384.86,390.83,376.97,373.65,390.89,374.66,375.24,378.45,380.68,371.27,376.73,376.69,368.7,360.93,365.92,370.32,363.22,365.92,371.37,361.02,346.46,346.46,357.76,357.13,358.79,349,350.73,336.87,331.84,334.18,347.66,344.38,345.47,358.13,354.79,354.38,361.74,361.74,364.74,368.97,371.16,373.9,364.39,352.87,357.67,356.59,353.95,355.73,357.92,357.22,358.69,358.19,357.67,347.46,346.86,351.22,358.66,352.56,351.87,352.57,345.76,342.96,342.91,345.28,346.44,351.2,351.2,351.2,351.2,353.88,358.47,355.84,353.7,360.58,372.47,368.98,377.82,381.8,378.3,372.94,372.88,372.88,366.11,365.93,348,352.85,350.65,346.11,349.06,339.8,338.64,335.92,341.75,345.45,349.26,341.87,340.74,340.74,335.92,329.92,310.24,317.48,326.58,330.84,328.52,330.26,322.27,317.94,318.82,321.09,304.85,304.85,316.77,307.95,310.59,317.13,324.48,324.48],"S&P500":[null,100,100.58,100.93,102.25,102.47,103.08,102.97,103.64,102.8,103.2,103.02,103.22,103.6,103.34,103.15,103.28,103.28,103.51,102.64,102.61,102.14,102.14,103.01,103.59,103.52,103.88,103.51,103.51,103.8,103.58,103.77,103.77,103.46,103.65,103.27,103.62,103.34,104.02,104.86,104.78,104.69,104.06,103.97,104,104.06,104.81,104.59,104.61,104.69,105.29,105.66,106.22,106.64,107.18,107.08,107.26,107.26,107.91,107.8,107.84,108,108.11,107.83,109.31,108.67,108.72,108.37,108.05,107.8,107.89,108.24,108.28,107.92,108.82,108.64,108.5,108.28,106.94,107.14,107.03,106.94,106.83,107.6,107.72,108.03,107.79,107.61,107.67,107.35,107.55,107.46,107.54,107.38,106.98,106.25,106.25,107.17,106.85,106.67,107.48,107.15,108.31,108.97,108.92,108.98,108.77,108.96,109.09,108.95,109.01,109.46,109.46,109.35,109.47,109.24,109.08,109.6,109.52,107.53,107.93,108.66,109.22,109.42,109.69,110.18,110.21,110.21,110.08,110.03,110.86,111.27,111.14,110.83,111,111.03,110.94,110.83,111.33,111.22,110.97,111,111.93,111.18,111.12,111.07,111.24,111.27,110.38,111.35,110.39,110.56,110.82,110.82,110.98,109.94,110.64,110.74,110.66,111.46,111.67,112.2,112.19,112.26,112.86,112.84,112.8,112.68,113.01,113.04,112.93,112.78,112.7,112.97,113.03,112.78,113,113.18,112.91,112.87,111.23,111.38,112.5,112.44,112.6,110.86,110.66,110.79,111.89,111.5,111.27,111.46,111.51,111.6,112.12,112.76,112.98,112.98,112.13,112.48,112.46,112.29,113.51,113.89,113.98,113.85,114.06,114.23,114.36,114.43,114.08,114.15,113.9,113.91,114.37,114.51,114.94,115.38,115.63,115.78,116.43,116.3,116.09,116.36,116.57,116.38,116.48,116.68,116.76,116.85,116.89,117.48,117.02,117.21,116.66,116.81,117.75,117.38,117.49,117.67,117.7,118.06,118.21,118.19,118.36,117.91,117.81,117.92,117.65,117,117.96,117.65,117.8,118.57,118.48,118.48,118.73,118.68,119.85,119.81,120.79,120.54,120.42,119.96,119.95,120.3,120.97,121.35,121.54,121.48,120.99,122.07,122.73,122.33,122.23,122.47,122.42,122.42,122.29,122.39,122.61,121.97,122.99,123.77,124.27,125.15,125.35,125.52,125.38,126.26,127.11,127.11,126.66,127.86,127.65,128.21,129.24,129.53,129.45,129.53,131.06,130.18,128.76,128.83,128.74,126.01,120.85,122.96,122.34,117.75,119.51,121.17,121.49,123.12,124.6,124.65,124.65,123.92,123.24,123.36,125.34,126.81,125.2,123.81,122.16,122.78,124.13,124.46,124.4,124.96,127.13,126.97,126.16,125.44,125.34,125.55,123.77,123.95,123.72,120.61,118.08,121.29,119.19,118.84,120.48,120.48,117.79,119.28,120.65,121.48,118.82,119.22,121.21,120.54,121.54,121.18,122.17,123.47,123.57,122.86,121.82,121.82,120.19,120.41,121.67,121.81,120.81,121.12,120.24,119.97,121.51,121.93,121.9,123.08,124.23,124.44,124.55,123.7,124.2,124.1,123.77,124.68,124.29,124.7,124.44,124.15,124.15,122.72,124.27,123.42,124.76,125.32,125.4,126.48,126.39,126.78,126.92,127.14,126.63,126.94,126.81,126.54,126.03,126.25,125.45,125.68,123.96,124.23,123.16,123.92,124.02,124.4,123.78,123.78,124.85,125.91,127.02,127.46,126.55,127.66,127.8,127.67,128.18,128.45,127.94,127.82,128.06,128.67,129.84,129.45,128.6,127.86,128.48,128.35,128.98,129.58,130.04,130.41,130.37,130.18,129.26,128.74,129.56,128.58,129.6,130.03,130.34,130.61,130.56,130.34,131.15,132.15,132.19,132.94,132.35,132.37,132.37,132.15,131.78,131.3,131.01,131.26,131.75,131.8,132.49,132.53,131.79,132.5,132.66,133.71,133.66,133.19,133.01,132.57,132.94,132.94,133.42,133.37,133.47,132.38,131.64,131.59,131.41,127.09,124.47,126.24,125.5,128.19,128.16,126.32,126.27,125.73,125.03,121.18,123.43,121.29,120.5,122.39,123.71,125.02,124.23,124.93,125.71,128.37,128.05,126.87,124.37,124.19,123.25,124.56,124.83,122.76,120.53,120.89,120.89,120.1,121.97,122.36,125.18,124.9,125.92,127.3,123.18,123.18,122.99,120.13,120.34,120.29,120.95,120.92,118.61,116.15,116.16,114.37,112.57,110.25,107.26,107.26,112.58,113.54,113.4,114.37,114.51,111.68,115.51,116.32,117.45,117.93,118.46,118.45,117.82,119.09,119.35,120.26,121.84,121.84,120.12,120.38,120.55,121.57,120.62,120.44,122.31,123.37,123.48,124.31,124.9,124.62,123.45,123.54,123.63,125.22,125.6,125.26,126.63,126.63,126.82,127.04,126.59,127.41,127.56,127.46,127.39,127.03,127.91,127.41,127.27,126.44,125.41,125.14,126.98,127.35,128.24,128.13,128.77,129.24,129.23,128.85,130.24,127.77,127.67,128.58,127.99,128.44,129.31,130.81,130.81,131.09,131.36,131.97,132.11,131.31,131.76,131.77,132.64,132.56,132.62,132.32,132.53,132.53,132.67,133.84,133.55,133.5,134.12,134.27,134.39,133.38,133.1,134.38,133.78,131.57,131.36,130.97,131.45,128.28,129.31,130.07,131.22,130.46,129.58,130.68,130.31,128.75,128.93,128.93,127.85,126.97,127.23,125.55,125.21,127.89,128.93,129.72,131.09,131.7,131.65,131.38,131.92,131.71,131.83,133.11,133.51,134.77,134.6,134.37,133.1,132.93,133.44,134.21,135.24,135.63,136.67,136.67,136.43,135.77,135.94,136.55,136.86,137.49,137.52,137.05,136.15,136.64,135.8,136.18,137.11,137.76,137.03,138.04,137.82,137.47,135.97,134.75,133.76,129.78,131.47,131.57,134.04,133.15,131.51,133.5,129.59,129.91,131.79,133.38,132.33,133.42,133.35,129.89,131.32,130.9,131.75,133.42,133.51,133.51,132.59,134.03,135.77,135.89,135.88,135.92,136.91,137.3,137.2,136.77,137.12,137.17,137.17,136.5,136.49,135.34,136.17,135.84,135.12,135.8,134.14,131.74,132.79,134.68,134.07,131.99,133.19,134.04,135.51,135.32,136.67,136.39,136.77,136.23,137.17,136.68,137.07,137.33,137.89,138.66,138.55,139,138.58,139.92,140.44,140.27,140.37,140.75,141.11,140.83,141.05,141.15,141.27,142.36,142.43,142.35,141.81,141.59,141.9,142.96,143.28,143.87,143.87,143.3,142.06,141.12,142.01,142.22,143.52,143.07,142.91,143.33,144.55,144.57,145.6,145.65,145.58,146.23,146.96,147.08,147.06,147.06,147.81,147.81,146.96,147.39,148.63,147.58,148.1,147.68,148.41,149.4,148.97,150.01,149.78,150.06,151.32,151.9,151.9,151.5,151.54,151.72,150.34,147.98,149.47,149.34,149.81,147.15,148.22,150.44,152.13,152.64,151.82,152.93,153.19,154.18,153.92,154.21,154.21,153.76,154.48,153.89,152.27,147.17,142.71,142.17,135.9,134.78,140.98,137.02,142.8,137.96,135.6,125.3,131.49,125.07,113.17,123.68,108.86,115.39,109.4,109.92,105.15,102.07,111.65,112.94,119.99,115.95,119.83,117.91,112.71,115.28,113.54,121.52,121.33,125.46,127.28,127.28,125.99,129.84,126.98,127.72,131.14,128.8,124.85,127.71,127.64,129.42,131.32,130.63,134.1,132.87,129.14,129.69,130.86,129.95,131.44,133.66,133.68,130.94,128.65,130.14,130.65,134.76,133.35,135.57,134.52,134.83,134.83,136.49,138.51,138.22,138.89,139.41,140.55,142.47,141.99,145.71,147.47,146.32,145.54,136.96,138.75,139.9,142.56,142.04,142.13,141.32,142.24,142.85,139.16,140.69,137.28,139.29,141.44,142.15,142.8,142.8,145.06,143.49,144.62,143.8,145.31,143.95,145.88,147.2,146.7,147.12,148.35,148.6,149.46,147.62,146.7,147.79,146.83,148.65,148.1,149.23,150.3,150.85,151.82,152.79,152.89,153.31,152.09,154.22,153.9,153.87,154.29,154.65,153.97,154.45,154.98,156.54,157.1,158.7,158.97,160.04,159.69,160.89,163.36,157.62,156.34,156.34,152,155.07,152.34,152.42,154.36,155.17,154.45,153.15,151.44,149.69,151.26,147.67,148.11,150.48,152.9,152.17,153.43,154.24,152.76,155.51,153.33,156,157.25,158.63,161.24,160.22,159.16,158.92,158.94,156.34,157.08,156.74,157.55,158.1,155.16,154.69,149.23,151.01,149.18,151.02,153.71,157.09,160.15,160.11,161.98,161.75,162.99,161.36,163.56,165.46,164.67,162.77,163.41,162.3,163.21,165.85,165.59,165.59,165.99,165.22,167.09,167.39,167.28,168.76,168.43,168.9,167.56,167.34,167.13,166.4,168.55,168.85,169.83,169.23,168.57,168.22,168.34,168.94,168.94,170.41,170.03,170.26,171.36,168.83,170.02,171,173.53,174.49,173.34,173.42,173.81,173.16,171.91,171.91,173.31,175.73,175.78,175.25,175.89,175.63,171.12,172.79,169.45,172.17,174.56,174.74,176.63,177.32,178.64,178.44,178.37,178.67,179.51,179.51,179.41,179.35,178.56,178.23,176.85,177.07,179.08,174.7,173.87,178.01,176.57,174.26,171.92,175.27,174.34,176.8,177.87,179.72,179.9,181.07,180.78,181.31,178.63,178.52,179.78,178.4,177.43,178.36,181.32,181.17,180.59,181.25,183.39,183.39,186.04,185.86,186.13,186.92,188.36,188.33,188.95,188.17,190.26,190.95,189.93,188.64,190.4,188.64,190.71,191.05,191,190.84,192.13,190.75,191.28,190,190.13,191.68,193.1,191.08,189.42,185.36,187.62,190.42,189.94,188.32,187.76,189.75,189.6,191.48,191.07,191.43,191.65,191.8,191.8,191.7,191.98,191.28,192.97,192.82,192.85,192.5,193.4,193.77,194.13,193.74,192.69,192.61,190.08,192.74,193.73,193.52,194.64,195.29,195.74,195.8,196.06,197.08,198.56,198.56,198.16,198.82,197.12,199.35,200.03,199.33,199.56,198.91,197.41,194.28,197.22,198.85,199.25,201.27,201.75,200.8,200.76,201.61,200.52,200.15,201.79,200.86,202.06,202.4,202.21,202.41,202.67,203.51,203.84,204.37,202.93,200.75,201,202.64,204.36,204.67,205.12,203.93,205.72,206.61,206.33,206.4,206.98,206.91,206.91,206.21,205.94,204.99,203.41,203.87,202.7,204.42,204.1,202.24,198.81,198.64,200.54,202.97,203.27,202.7,198.57,198.89,196.52,198.77,196.19,198.26,199.07,200.72,200.34,198.96,198.48,199.08,202.48,203.99,204.68,206.19,206.95,207.57,207.35,208.33,208.71,207.65,209.7,210.1,210.48,211.26,212.62,213.51,214.31,214.5,213.75,211.99,212.11,213.64,213.64,214.46,213.9,214.63,214.33,213.64,214,214.49,214.49,209.61,212.38,208.35,205.89,208.81,207.05,209.48,213.82,214.48,212.94,214.97,213.01,211.41,214.87,212.99,210.8,208.4,212.1,214.26,215.6,215.6,218.58,218.36,218.67,218.01,217.44,218.83,218.69,214.45,214.24,213.37,213.07,215.02,215.62,212.55,212.73,212.73,208.81,206.79,204.51,200.64,201.2,198.75,198.45,197.38,202.19,206.01,207.42,209.37,204.27,205.32,204.56,206.28,209.27,205.48,201.58,200.81,203.98,204.16,199.83,198.4,198.4,196.39,192.77,195.66,200.03,199.55,196.46,200.12,199.07,197.49,191.66,190.27,195.16,194.33,191.81,190.38,194.46,198.81,201.27,203.61,203.53,205.83,203.3,206.22,207.26,208.74,211.3,209.97,206.68,207.39,209.07,206.44,204.44,205.31,204.76,201.31,200.62,202.86,200.4,200.4,200.36,203.57,203.45,200.45,194.88,196,190.48,190.88,195.6,188.5,189.57,190.49,196.18,189.19,188.11,182.09,182.53,179.53,179.3,183.58,182.85,186.54,179,177.96,177.99,181.29,179.82,181.52,185.12,189.71,189.71,188.51,187.1,190.55,187.44,188.03,189.82,187.77,183.3,177.96,171.06,170.42,172.9,167.28,167.65,167.65,171.76,171.53,173.17,178.46,177.93,174.34,174.22,172.69,174.52,174.52,174.79,175.42,178.04,177.9,175.84,174.22,173.44,172.92,176.24,174.77,179.6,180.66,182.44,180.74,180.97,178.88,183.56,185.79,188.43,187.9,186.65,189.56,189.42,189.11,188.88,188.07,192.08,191.94,195.27,196.04,196.41,194.99,195.43,192.91,188.78,188.36,188.91,191.57,185.12,183.88,181.85,180.43,180.97,179.03,179.03,178.3,181.57,182.77,185.56,187.52,179.42,180.02,177.99,176.71,177.92,175.91,172.9,171.45,168.49,166.75,166.39,169.67,166.08,163.58,167.82,172.95,172.6,170.83,166.05,164.8,163.73,163.19,167.43,163.46,167.79,169.71,168.58,167.24,171.21,173.24,176.06,174.76,173.69,177.97,176.65,175.92,171.52,169.71,172.02,173.67,174.64,171.02,180.5,182.16,180.54,182.11,180.61,180.05,180.9,180.2,182.65,183.73,183.73,183.68,180.84,180.55,186.14,185.98,185.76,182.43,179.81,179.47,180.82,179.49,182.06,183.38,182.27,177.73,175.75,174.17,174.35,176.94,174.38,175.41,175.41,174.7,172.6,175.61,175.16,175.16,174.46,175.78,173.73,177.7,177.56,178.8,181.1,181.72,182.44,182.44,182.07,179.24,177.87,181.24,183.39,183.26,183.23,185.24,185.7,183.3,185.98,187.92,190.69,188.71,187.55,189.97,187.86,186.2,186.61,188.75,188.7,189.22,186.61,186.09,186.09,182.36,182.08,183.05,181.12,181.68,181.12,180.27,181.64,184.57,184.69,181.86,182.12,178.76,176.17,175.91,178.8,177.56,180.67,178.68,180.28,182.62,179.61,180.15,181.16,181.46,181.18,183.75,184.8,187.47,188.17,187.08,186.61,187.28,187.28,187.46,187.46,186.68,189.16,188.77,189.39,189.55,189.54,188.41,188.58,188.74,185.75,185.04,188.66,190.22,190.14,187.94,186.63,185.28,188.7,188.79,187.92,188.77,188.45,188.15,188.7,187.5,189.73,191.52,191.24,191.27,189.13,187.74,189.39,191.86,191.86,191.86,190.69,192.57,195.37,194.98,195.44,194.69,195.9,196.12,197.95,199.32,199.48,201.91,201.17,201.17,200.22,199.17,199.91,198.38,197.49,199.75,199.68,200.57,203.03,203.27,203.27,202.87,201.26,200.69,201.17,202.53,204.03,205.75,205.54,206.34,207.8,208.29,206.89,206.95,207.79,208.37,208.34,207,209.05,209.36,208.8,205.91,205.38,204.29,206.14,205.27,203.82,203.87,203.66,204.83,202.46,200.93,199.38,199.35,200.72,200.17,202.38,199.65,201,202.25,205.19,205.98,205.65,206.02,206.02,205.15,203.72,203.07,203.36,204.72,203.56,203.81,205.53,203.03,203.18,202.74,200.83,197.54,197.09,197.88,194.96,195.01,196.16,195.63,195.64,192.95,194.52,194.26,196.56,197.8,198.83,199.68,198.44,197.44,199.53,199.51,196.84,195.17,192.71,192.39,193.79,191.01,188.75,187.84,190.1,191.33,193.34,196.98,198.83,199.18,199.75,199.95,198.33,201.43,201.26,205.1,205.43,205.67,205.94,207.46,207.04,207.88,207.88,208,207.6,207.8,207.6,208.39,209.61,208.48,208.36,207.55,209.2,210.06,210.88,211.85,214.74,215.31,215.3,216.27,217.54,214.35,216.55,216.91,216.91,217.83,218.14,218.22,217.61,216.37,214.64,213.9,214.3,217.32,217,218.23,218.08,218.25,218.25,217.43,216.21,218.11,220.8,221.28,221.93,222.11,223.28,223.13,224.82,224.68,221.07,223.83,226.22,225.5,226.02,227.88,228.01,229.32,229.1,225.97,228.14,229.46,228.36,228.36,226.99,227.28,232.08,232.16,231.28,231.67,231.29,232.5,234.36,234.08,231.7,232.89,235.29,233.75,233.49,236.1,235.65,234.97,233.45,234.92,236.25,238.35,239.13,238.79,238.06,237.4,239.44,239.71,239.71,239.23,237.5,237.76,234.82,237.43,237.34,237.68,235.44,237.19,233.74,230.93,230.45,229.12,228.61,226.61,228.59,231.33,231.38,230.32,232.67,233.41,229.74,228.95,231.04,233.94,236.35,236.67,236.67,237.87,238.27,238.21,239.36,242.17,241.66,241.94,242.16,242.77,242.11,240.33,242.01,242.01,242.07,240.29,238.85,240.77,241.04,241.4,244.26,244.21,243.94,244.57,245.23,247.32,247.9,247.8,249.7,250.33,250.33,249.69,249.3,248.54,249.52,249.91,250.14,249.12,249.78,251.33,252.61,252.61,253.98,254.24,254.43,257.03,254.77,256.18,256.9,258.55,254.95,252.95,251.15,253.86,253.46,247.59,246.32,249.05,249.25,248.02,251.94,248.49,243.92,236.61,239.06,237.21,242.67,243.81,243.82,247.93,248.87,252.89,253.39,255.86,255.35,256.43,254.14,257.06,256.25,256.66,255.12,255.11,257.69,257.69,252.24,251.83,251.07,246.74,249.6,250.71,253.39,255.29,256.67,256.99,257.06,256.31,260.66,260.16,260.89,261.54,261.06,262.11,261.78,262.89,260.44,260.48,260.04,262.37,259.86,262.38,264.24,263.69,265.29,267.34,265.3,266.54,266.5,267.55,267.07,266.94,264.49,265.05,264.98,265.68,266.11,265.23,260.29,261.36,260.62,263.82,270.49,272.5,273.53,273.79,273,273.06,271.41,267.83,268.88,269.94,269.95,271.39,272.33,273.15,274.72,273.67,273.67,275.21,275.88,276,277.67,277.16,277.85,276.14,275.32,277.57,276.07,276.06,277.11,276.04,267.9,267.66,270.57,272.55,275.56,275.56,275.44,272.4,269.48,268.33,267.73,271.1,272.61,269.58,270,270,265.84,266.26,266.56,271.44,270.87,273.58,273.58,275.98,277.67,279.14,278.35,274.29,276.82,275.52,276.98,275.58,273.48,275.46,276.53,277.54,274.91,276.76,276.85,276.1,278.98,278.96,278.96,279.64,280.31,279.09,274.33,272.96,271.69,271.72,267.41,271.65,266.87,263.61,266.55,261.8,263.25,256.14,254.21,255.45,251.9,257.26,258.91,256.15,258.92,258.35,258.56,263.13,263.54,260.6,259.74,254.61,256.02,256.99,258.72,246.2,231.49,230.95,227.32,248.95,240.34,244.68,246.63,246.2,240.69,241,241,235.32,241.24,245.25,250.22,252.07,252.23,253.69,254.07,255.67,259.43,257.78,255.8,256.91,258.4,258.21,266.62,268.55,268.83,269.94,271.83,272.07,271.01,266.64,266.52,264.73,264.73,270.15,268.64,269.72,269.7,270.81,272.38,272.4,270.96,273.75,274,275.5,274.74,275.79,272.68,275.24,272.94,272.86,272.86,272.26,274.88,277.93,277.93,280.16,281.62,283.08,282.76,284.1,286.47,286.47,284.22,284.02,285.74,286.52,285.58,285.98,284.85,285.76,287.29,287.27,287.67,287.85,290.1,290.31,291.46,291.51,290.65,290.28,289.21,284.59,288.78,287.38,289.47,289.24,291.5,290.77,294.07,295.01,295.1,294.25,294.22,292.5,291.78,290.62,295.03,293.77,294.99,295.69,296.62,294.73,294.73,292.69,294.18,296.63,295.7,296.32,297.11,298,300.53,300.39,301.8,301.41,301.12,302.56,304.04,305.38,303.7,302.83,301.32,303.1,303.89,305.14,306.17,306.36,306.38,307.5,306.33,308.11,307.27,298.94,303.6,303.12,304.34,302.43,304.02,307.27,307.28,305.64,307.42,309.85,313.65,314.37,314.36,311.25,312.06,312.6,308.93,310.06,306.59,306.98,311.71,312.35,312.55,307.37,307.22,304.41,301.89,303.03,298.31,301.24,305.9,308.67,310.8,310.8,312.47,310.8,311.57,312.49,312.83,313.44,312.35,312.07,314.18,314.83,311.48,310.98,310.24,306.64,309.07,311.8,313.81,315.23,316.25,316.25,316.15,315.05,314.62,312.3,312.89,314.88,316.83,315.74,315.77,317.81,318.31,317.7,316,316.82,316.61,316.61,310.08,313.68,315.4,315.5,317.08,318.37,318.35,317.94,316.57,318.28,315.6,314,310.15,316.26,317.75,316.7,316.68,311.72,311.88,311.88,312.2,313.94,313.05,315.22,311.95,314.34,316.89,315.19,313.82,313.95,310.98,313.4,311.63,307.49,310.04,309.38,309.12,304.41,302.57,305.64,306.4,302.23,301.4,296.84,300.23,299.11,300.73,295.5,290.56,289.41,297.84,299.98,300.31,300.31,301.64,301.87,309.44,311.35,311,314.16,317.86,320.4,321.23,325.1,324.33,322.27,325.64,324.3,326.88,327.28,325.68,325.55,328.89,329.85,328.51,331.18,336.01,334.73,337.55,338.18,337.64,339.62,342.22,337.99,337.74,335.48,339.1,339.68,340.95,340.95,343.03,343.09,345.06,345.81,346.72,347.17,344.61,346.01,336.86,337.86,336.99,331.53,337.34,339.03,344.64,342.68,338.52,342.19,342.19,340.92,336.02,335.69,335.66,335.5,339.44,342.13,341.4,341.4,341.4,343.87,342.34,341.37,344.15,345.6,342.86,344.15,345.46,343.7,340.23,339.57,342.58,342.11,337.98,338.15,338.2,338.91,333.77,339.32,341.69,346.75,352.95,352.36,351.74,353.92,353.71,352.57,353.5,355.8,355.2,353.34,350.91,351.65,348.6,350.12,349.13,350.25,350.18,352.7,351.82,350.65,348.16,349.76,353.46,352.13,352.13,350.08,348.38,346.34,349.32,347.63,346.07,344.52,348.45,349.03,354.24,354.23,351.56,351.47,353.27,350.54,349.96,349.07,349.75,352.32,354.66,356.71,355.93,354.27,356.37,356.18,356.1,352.15,353.3,349.43,350.86,351.86,353.89,349.62,347.8,350.23,352.32,353.29,352.22,345.81,344.05,345.31,350.77,335.49,336.54,344.44,343.12,347.61,346.38,344.97,338.36,334.89,334.11,327.37,315.26,330.17,328.52,327.69,327.69,332.92,335.08,337.79],"SK하이닉스":[100,100.45,100.45,102.26,102.38,104.64,102.94,102.49,101.7,103.73,103.17,104.98,102.15,102.15,101.81,102.94,104.75,103.28,103.28,102.6,101.13,101.13,103.62,106.9,105.2,106.22,108.6,112.1,112.56,116.74,114.48,113.8,111.54,111.54,110.52,112.22,111.2,114.93,116.74,116.97,120.59,120.59,120.59,121.49,122.17,119.46,121.49,121.49,120.59,123.53,119.23,113.12,114.71,109.62,108.37,112.22,114.03,112.9,115.16,114.48,113.57,107.47,104.07,105.66,105.66,107.92,106.56,111.65,110.41,108.6,108.6,111.31,115.38,113.8,110.41,111.2,105.77,107.69,107.58,110.07,109.62,111.99,114.71,114.93,116.06,115.16,114.25,117.19,115.38,113.8,111.76,112.67,110.86,110.52,110.86,112.56,112.67,111.31,113.57,112.78,116.29,117.65,118.55,118.55,121.49,121.27,122.17,122.17,125.34,125.34,126.47,126.47,128.73,128.73,125.79,127.6,125.11,125.79,125.11,123.76,126.02,122.62,126.7,124.66,126.24,126.24,129.19,131,129.86,128.96,127.6,129.19,126.92,126.92,127.83,128.28,131.9,130.09,133.03,134.16,137.1,136.88,142.08,144.8,146.61,147.06,147.06,152.71,156.56,152.04,154.98,152.49,150,148.87,153.85,154.07,150.68,152.26,156.11,155.88,159.73,160.86,161.09,160.18,160.63,161.31,161.09,165.16,159.28,151.13,154.75,146.15,149.32,148.19,153.85,148.19,144.8,145.02,150,145.25,145.7,138.91,147.29,147.29,149.55,150.23,151.58,152.04,154.3,153.85,154.07,154.75,153.62,152.94,154.98,155.2,155.43,154.07,158.14,162.22,161.54,164.25,166.97,169,171.27,173.76,174.66,180.32,179.19,182.58,188.01,188.01,195.25,195.25,186.43,188.24,187.56,187.56,187.56,187.56,187.56,187.56,187.56,200.68,201.58,200.23,194.8,190.5,188.91,183.03,178.73,183.71,191.63,185.07,184.84,178.05,177.38,180.54,185.97,192.99,188.69,190.95,188.91,186.43,188.24,186.43,185.52,186.2,188.69,185.52,186.65,187.78,185.75,192.31,196.38,191.63,192.53,188.01,186.88,186.43,173.76,175.11,178.96,176.24,175.34,171.95,178.05,178.05,176.02,173.76,171.95,171.27,174.66,181.45,181.45,174.21,173.53,173.53,167.42,169.91,173.08,173.08,173.3,175.79,174.43,179.41,176.92,173.98,164.93,164.25,168.33,164.48,168.33,167.65,170.14,165.84,160.86,161.31,163.8,171.49,170.81,170.36,165.38,166.29,168.33,163.35,158.82,158.82,160.86,167.19,166.06,168.55,175.79,175.57,175.57,175.57,173.08,170.81,173.98,171.72,174.89,175.34,178.05,173.76,173.76,175.11,177.15,186.43,187.1,188.91,188.46,192.08,203.62,205.2,202.71,203.17,203.39,202.71,200,200.45,188.01,190.05,184.16,181.67,181.67,183.94,183.94,185.07,181.9,187.56,181.67,182.35,181.9,183.71,190.05,190.5,190.05,187.33,191.4,198.87,190.95,190.95,185.75,186.43,195.7,197.06,191.18,191.18,188.01,187.56,187.78,187.78,188.91,188.69,194.12,194.8,193.21,191.4,196.83,196.15,198.87,201.58,201.58,215.61,214.03,215.38,213.8,214.48,214.93,211.31,206.79,203.17,205.88,205.88,205.66,200,201.81,200,200,195.25,196.83,190.05,190.27,198.64,200.23,202.49,191.86,190.72,192.76,188.91,193.89,189.37,194.8,192.31,195.02,192.99,198.19,197.51,196.38,193.67,200.9,202.04,200.45,202.04,204.3,198.87,184.84,189.14,182.13,188.01,194.8,194.34,195.25,193.67,188.24,188.46,179.64,182.58,180.54,176.47,169.91,170.59,171.72,171.72,169,168.55,169,177.38,180.54,183.48,185.07,188.91,186.43,187.33,187.1,187.78,182.35,183.71,181,178.28,171.72,173.08,173.3,169.91,168.55,175.79,174.66,176.47,178.28,178.96,173.53,173.53,173.53,173.53,169.68,165.38,166.74,162.22,162.22,158.37,159.05,161.09,161.09,159.05,156.11,163.8,159.05,157.69,159.28,155.43,160.18,158.37,156.33,150.9,146.38,151.58,151.13,154.3,154.3,154.52,164.25,159.5,158.6,160.18,164.93,164.93,168.55,162.67,159.28,162.44,158.6,157.92,152.71,154.07,156.79,156.79,160.41,160.18,162.67,161.76,157.47,159.5,156.11,154.3,149.32,151.13,148.19,146.83,149.77,148.19,139.82,140.72,138.24,136.43,132.58,135.75,136.65,136.65,135.97,139.37,136.88,136.88,137.1,130.54,131.9,132.81,133.94,143.89,147.74,147.29,140.5,144.8,146.61,146.83,146.15,151.58,150.68,151.13,159.5,168.78,162.44,166.06,171.72,167.19,171.72,171.72,171.72,171.72,173.53,166.29,167.65,171.72,172.4,175.11,166.97,169,166.74,171.27,173.53,173.53,170.59,170.14,166.74,158.37,158.37,158.6,157.69,154.07,154.07,150.9,150.68,153.17,151.13,152.26,154.07,153.39,153.85,159.5,171.72,172.17,164.93,164.48,166.06,163.57,167.87,173.3,172.85,180.77,177.38,178.73,176.24,176.02,177.83,177.38,176.7,180.32,181.9,181.45,179.19,185.07,182.13,183.26,177.6,181.45,177.83,181,178.73,178.73,182.58,181.9,181.9,180.77,181.67,171.95,168.33,166.29,168.78,168.55,162.67,161.99,160.41,159.05,155.88,153.85,152.94,151.36,149.1,149.55,149.1,147.74,150.68,147.29,147.29,147.29,147.96,151.13,152.04,148.64,143.67,142.76,144.12,143.44,152.04,152.26,149.1,151.36,150.9,155.88,158.82,157.24,158.37,161.54,156.33,158.82,154.75,152.49,157.92,164.93,170.81,169,172.4,172.17,168.78,169,173.76,177.38,178.28,175.57,179.19,180.54,174.21,178.51,173.98,175.79,172.17,170.59,162.9,165.84,163.57,165.84,168.55,168.55,173.98,173.98,172.85,169.91,172.85,171.49,166.97,168.33,162.44,165.16,165.84,165.84,175.11,175.57,174.21,181,187.78,185.29,190.72,188.01,186.88,186.88,186.88,179.86,179.64,181.45,187.1,185.97,187.33,188.69,185.29,188.46,184.16,185.97,185.52,179.86,179.86,181.67,181.67,183.03,183.03,178.73,181,182.13,183.71,186.43,183.26,175.11,175.34,178.96,175.79,181,187.56,187.56,187.78,184.39,185.52,188.01,191.63,192.53,188.91,189.14,186.2,183.94,188.24,188.69,188.69,192.76,193.44,192.99,187.1,183.03,184.84,184.84,186.2,187.1,187.33,183.03,182.13,178.05,175.79,178.28,182.35,182.58,182.58,182.35,188.69,198.87,200.45,209.95,210.41,211.76,214.93,214.03,212.22,212.22,214.48,217.19,212.9,212.9,214.25,213.8,213.35,212.67,220.36,223.98,223.76,227.38,227.38,222.17,224.43,223.98,226.02,224.66,228.51,223.3,223.3,223.3,217.87,221.49,212.67,211.54,214.25,219.68,221.04,227.38,224.66,223.53,225.79,226.24,230.77,236.43,237.56,230.77,234.16,235.29,233.03,225.11,221.72,214.03,209.95,198.87,208.37,209.95,213.35,214.71,209.5,209.5,201.58,193.44,187.33,186.65,182.35,181.9,165.38,156.11,169.23,157.01,178.05,191.18,182.58,188.46,189.37,188.46,177.38,181,180.09,188.01,194.12,191.18,192.31,190.27,184.16,186.2,186.2,183.94,190.27,185.52,183.94,189.82,186.88,184.16,186.88,188.69,189.37,189.37,189.37,183.26,183.26,186.43,186.43,192.31,191.18,193.89,189.14,182.35,185.29,183.48,187.1,190.27,188.69,183.94,184.16,185.29,184.16,189.82,184.39,189.14,188.46,200.68,198.42,204.52,205.88,203.17,205.43,200.23,192.76,185.52,193.21,196.38,195.02,193.21,192.08,190.27,194.57,190.72,191.4,189.14,192.53,192.99,190.95,193.21,194.57,191.86,189.37,187.78,187.33,187.78,187.56,187.78,187.1,187.56,185.97,190.27,188.24,186.43,189.37,187.33,188.01,188.24,192.99,187.33,185.07,184.62,182.58,183.48,182.35,184.16,183.94,183.26,182.58,181.45,181.45,176.7,169.68,162.44,168.55,170.81,174.21,178.28,178.96,176.02,169.91,170.14,170.81,178.05,178.05,177.38,179.64,174.89,173.3,177.38,181,185.29,184.39,185.97,189.37,191.18,183.94,189.14,190.72,187.56,186.65,190.05,190.05,190.05,190.05,188.24,187.78,188.69,187.56,187.56,193.44,199.55,195.7,197.06,192.99,196.15,192.76,189.59,188.46,189.82,188.24,186.88,187.56,184.84,180.77,180.09,184.16,188.24,194.8,195.25,194.57,195.7,196.83,199.32,202.94,221.72,221.95,221.72,222.17,219,226.24,223.08,219.91,224.89,223.53,220.59,227.38,246.61,252.26,260.18,266.97,260.18,272.62,263.57,261.31,264.71,265.84,265.84,270.36,268.1,262.44,254.52,262.44,266.97,266.97,261.31,262.44,268.1,268.1,285.07,295.25,296.38,304.3,312.22,300.9,291.86,300.9,295.25,288.46,294.12,295.25,295.25,297.51,290.72,305.43,291.86,290.72,278.28,277.15,282.81,294.12,294.12,282.81,288.46,282.81,283.94,285.07,285.07,285.07,298.64,299.77,294.12,285.07,300.9,308.82,313.35,307.69,335.97,320.14,320.14,326.92,332.58,321.27,316.74,306.56,308.82,300.9,309.95,316.74,308.82,317.87,316.74,321.27,312.22,312.22,305.43,302.04,300.9,305.43,298.64,304.3,299.77,317.87,319,323.53,323.53,324.66,325.79,316.74,311.09,315.61,309.95,311.09,311.09,312.22,313.35,299.77,300.9,299.77,297.51,305.43,294.12,294.12,289.59,297.51,298.64,298.64,291.86,292.99,294.12,278.28,270.36,265.84,268.1,265.84,273.76,273.76,277.15,277.15,270.36,278.28,278.28,283.94,282.81,287.33,290.72,285.07,291.86,290.72,290.72,288.46,277.15,278.28,289.59,287.33,290.72,292.99,286.2,281.67,276.02,276.02,280.54,285.07,290.72,285.07,282.81,288.46,281.67,277.15,278.28,282.81,279.41,274.89,270.36,271.49,278.28,279.41,279.41,274.89,269.23,268.1,264.71,270.36,268.1,264.71,262.44,257.92,257.92,254.52,262.44,271.49,273.76,271.49,266.97,262.44,254.52,238.69,227.38,229.64,229.64,229.64,235.29,231.9,231.9,233.03,237.56,234.16,235.29,234.16,234.16,240.95,244.34,240.95,242.08,239.82,236.43,239.82,233.03,237.56,240.95,243.21,243.21,235.29,242.08,242.08,242.08,242.08,238.69,235.29,236.43,234.16,226.24,233.03,226.24,226.24,221.49,218.33,216.52,212.67,212.67,207.01,208.14,212.22,222.62,219.68,221.04,221.49,217.87,222.85,226.24,230.77,229.64,240.95,233.03,240.95,243.21,238.69,239.82,242.08,243.21,246.61,245.48,243.21,240.95,251.13,253.39,250,248.87,252.26,270.36,269.23,270.36,265.84,261.31,262.44,257.92,263.57,271.49,266.97,268.1,274.89,271.49,279.41,272.62,274.89,273.76,279.41,280.54,276.02,272.62,281.67,287.33,288.46,289.59,285.07,288.46,287.33,296.38,296.38,296.38,290.72,283.94,282.81,287.33,281.67,289.59,290.72,292.99,290.72,287.33,286.2,287.33,282.81,269.23,269.23,266.97,266.97,256.79,272.62,272.62,272.62,272.62,280.54,281.67,278.28,278.28,278.28,292.99,298.64,299.77,287.33,295.25,300.9,297.51,297.51,297.51,297.51,277.15,278.28,278.28,278.28,282.81,291.86,291.86,270.36,266.97,266.97,266.97,266.97,262.44,262.44,262.44,262.44,280.54,280.54,279.41,279.41,272.62,266.97,266.97,271.49,273.76,266.97,262.44,264.71,263.57,255.66,256.79,253.39,252.26,251.13,255.66,248.87,244.34,246.61,254.52,254.52,255.66,250,244.34,251.13,245.48,247.74,254.52,250,248.87,247.74,247.74,243.21,243.21,248.87,250,246.61,254.52,250,254.52,256.79,251.13,254.52,255.66,245.48,244.34,233.03,239.82,242.08,244.34,244.34,242.08,242.08,242.08,235.29,239.82,238.69,234.16,223.98,224.21,221.49,220.36,218.1,213.8,215.38,208.6,204.07,207.24,214.93,215.61,212.67,205.88,197.96,201.58,209.28,208.37,212.44,214.48,211.99,211.09,212.67,212.67,223.3,228.51,226.24,230.77,231.9,226.24,226.24,227.38,226.24,224.89,221.49,219.68,218.33,220.59,220.59,222.85,217.87,215.16,207.69,211.09,211.09,211.09,218.78,219.68,216.52,218.1,215.38,211.76,210.86,212.9,215.16,209.28,210.86,215.38,209.05,207.47,206.11,207.69,204.52,204.52,204.52,204.52,214.48,210.41,208.14,206.33,203.62,199.1,199.1,194.57,188.91,186.65,185.52,183.71,182.81,188.01,188.01,195.02,203.17,203.39,206.33,206.33,204.07,212.67,214.71,216.06,215.38,216.74,210.18,204.07,204.75,207.69,211.54,212.44,203.62,188.69,187.1,189.82,191.18,187.1,191.18,195.7,198.42,201.81,201.58,211.54,205.66,207.24,207.01,198.42,200,195.25,192.76,192.76,196.61,192.53,188.01,189.37,192.31,191.63,185.29,183.26,183.26,178.51,178.28,184.39,183.48,186.2,185.07,181.45,177.38,178.73,177.15,176.47,179.19,176.02,174.21,174.21,171.95,169.68,169.68,171.27,171.04,183.26,184.16,188.01,194.57,195.7,197.51,196.38,193.89,194.12,194.57,192.53,193.44,198.19,198.19,198.19,206.79,206.79,207.01,205.2,200.23,206.79,206.79,208.6,201.58,205.43,214.71,214.71,211.54,204.98,211.31,207.47,210.18,208.14,209.28,206.33,201.58,209.73,205.88,203.62,202.26,202.26,199.32,197.51,202.94,201.13,196.38,193.67,188.46,190.72,183.48,178.96,178.73,190.05,189.37,189.14,196.61,200.23,197.51,193.44,200,196.61,200.9,200.45,197.29,191.18,191.4,189.59,201.58,205.2,207.69,204.3,200.68,202.04,200.23,198.19,199.55,198.42,201.58,197.29,193.44,197.74,200.9,202.49,202.49,204.07,203.17,200.68,200.68,200.68,197.51,196.61,195.25,197.29,195.48,204.52,207.92,211.76,220.14,222.17,221.49,221.04,234.16,247.06,247.06,249.55,245.7,249.55,249.55,245.93,245.93,244.34,248.19,261.09,259.73,270.36,268.78,269.23,269,259.73,262.67,260.41,257.92,257.01,256.79,255.66,258.6,262.9,260.63,266.06,266.74,264.03,257.47,252.94,249.55,256.56,261.09,258.14,266.97,265.16,266.52,265.84,264.48,260.41,257.92,256.56,255.66,280.54,289.59,279.19,283.03,270.36,271.49,271.72,275.79,268.33,268.1,268.1,260.86,259.95,259.95,261.99,259.73,265.16,263.35,263.57,262.44,273.53,263.57,262.22,268.33,270.14,275.57,271.49,269.68,270.14,267.42,268.1,257.24,262.22,264.03,268.1,276.47,276.92,269.23,269.68,266.97,263.57,265.38,264.71,260.18,259.5,259.5,259.5,259.5,259.5,261.09,271.95,272.4,272.4,270.36,269.68,281,282.13,280.77,294.12,294.12,284.39,285.52,280.54,286.88,288.46,271.49,269.46,269.46,263.12,272.17,283.48,284.62,300.9,295.02,288.69,289.59,295.25,298.19,294.12,303.39,299.32,293.89,297.29,298.64,297.06,294.34,289.59,295.7,297.29,295.02,302.94,300,296.61,284.84,284.16,284.16,288.46,291.63,296.38,296.83,309.28,316.74,316.74,312.67,317.87,317.87,318.1,318.1,318.78,317.65,320.14,320.14,322.17,309.5,308.6,311.09,307.69,310.86,302.04,307.69,303.39,303.39,298.87,296.38,308.14,319.68,322.62,318.55,320.14,310.86,307.69,305.43,309.73,304.75,300.23,305.2,299.32,312.22,312.22,323.08,323.08,323.08,339.37,336.43,336.88,332.13,342.31,338.46,337.1,354.07,365.16,366.06,347.96,357.47,353.39,353.39,376.7,375.11,368.55,373.08,388.91,376.92,374.89,370.14,366.29,364.71,371.72,362.44,354.07,384.62,384.16,383.26,399.55,409.95,403.17,414.03,419.68,421.49,405.43,425.34,413.57,409.95,413.8,413.8,426.24,423.98,425.79,405.2,404.3,412.44,392.08,388.24,386.88,406.79,385.97,402.26,397.96,394.12,394.12,392.76,391.86,391.86,406.33,402.71,396.83,407.01,415.84,419.23,419.23,436.65,429.64,430.09,434.39,447.29,452.49,449.32,455.88,458.14,458.14,442.76,428.05,439.37,437.33,438.24,438.24,469.46,470.59,480.77,486.43,502.26,500,504.52,530.54,528.28,537.33,529.41,504.52,509.05,536.2,535.07,535.07,532.81,524.89,533.94,520.36,533.94,528.28,539.59,540.72,545.25,527.15,520.36,527.15,498.87,480.77,473.98,463.8,463.8,471.72,429.86,433.94,442.53,427.38,440.27,437.33,391.86,353.17,370.36,383.03,369.68,388.01,400.45,411.54,422.4,422.4,451.81,438.69,451.81,435.75,432.35,419.68,406.33,395.93,405.66,383.94,392.99,393.67,380.77,350.23,360.63,353.85,355.2,351.81,355.66,381.9,368.33,368.33,368.33,368.33,345.7,355.43,366.52,369.91,373.98,409.28,415.84,395.02,395.02,382.58,382.58,393.89,418.33,402.71,402.71,422.4,420.81,420.81,436.43,426.92,443.44,423.76,431.9,424.89,443.44,448.42,454.75,443.44,430.54,441.18,421.49,412.22,438.91,437.1,442.99,442.99,453.62,435.75,420.36,413.8,391.4,403.17,388.46,385.97,385.97,381.9,399.77,400.45,400.68,380.77,364.48,361.76,359.28,373.08,380.09,391.4,378.05,382.13,385.52,388.69,398.42,397.06,405.66,416.29,415.16,395.93,381.22,383.71,381.22,381.22,384.84,394.8,393.44,393.44,387.33,411.54,452.04,441.18,440.5,463.8,460.41,439.59,441.18,448.42,475.11,485.29,479.64,493.21,510.18,496.61,500,500,500,500,500,450.68,431.9,432.35,449.77,460.41,459.28,448.19,451.81,450,471.72,475.11,479.64,475.11,494.34,479.64,473.98,463.8,453.62,459.28,450.68,430.32,430.32,421.04,436.88,435.29,435.29,425.11,424.89,450,451.81,462.67,466.06,459.28,464.93,475.11,487.56,478.51,470.59,484.16,468.33,450.9,431.45,445.7,447.74,440.27,412.22,372.85,383.48,373.3,414.48,409.05,407.69,408.6,393.67,395.93,395.93,399.55,393.21,409.5,403.39,417.19,411.76,409.05,401.58,401.58,420.81,420.81,420.81,431.67,430.54,430.09,441.18,449.1,466.06,453.62,462.67,451.13,457.01,453.62,445.48,452.49,459.28,458.14,470.59,479.64,462.67,469.46,469.46,492.08,507.92,507.92,518.1,521.49,542.99,532.81,532.81,561.09,563.35,557.69,556.56,581.45,587.1,630.09,647.06,662.9,642.53,660.63,645.93,631.22,630.09,611.99,613.12,638.01,635.75,671.95,666.29,678.73,675.34,669.68,609.73,608.6,616.52,607.47,608.6,609.73,601.81,592.76,593.89,596.15,618.78,583.71,583.71,596.15,584.84,592.76,580.32,604.07,608.6,628.96,625.57,625.57,605.2,595.02,578.05,554.3,567.87,587.1,591.63,588.24,607.47,608.6,579.19,589.37,593.89,600.68,618.78,626.7,651.58,687.78,694.57,743.21,748.87,787.33,754.52,804.3,804.3,794.12,816.74,808.82,806.56,761.31,789.59,786.2,814.48,894.8,894.8,894.8,894.8,894.8,894.8,968.33,938.91,931,955.88,1023.76,1053.17,1098.42,1083.71,1089.37,1082.58,1153.85,1210.41,1178.73,1262.44,1285.07,1264.71,1402.71,1325.79,1309.95,1341.63,1312.22,1371.04,1400.45,1395.93,1384.62,1266.97,1371.04,1289.59,1271.49,1291.86,1178.73,1176.47,1174.21,1185.52,1230.77,1199.1,1217.19,1262.44,1248.87,1226.24,1230.77,1305.43,1280.54,1328.05,1278.28,1291.86,1253.39,1199.1,1246.61,1248.87,1237.56,1312.22,1321.27,1330.32,1330.32,1355.2,1447.96,1472.85,1472.85,1531.67,1574.66,1642.53,1678.73,1710.41,1683.26,1694.57,1669.68,1678.73,1694.57,1710.41,1728.51,1681,1674.21,1708.14,1735.29,1665.16,1809.95,1902.71,1947.96,2056.56,1877.83,2052.04,2036.2,1904.98,1898.19,2006.79,1981.9,1945.7,2009.05,1990.95,1990.95,1990.95,1990.95,2022.62,2147.06,2151.58,2273.76,2303.17,2486.43,2400.45,2400.45,2124.43,1920.81,2128.96,2090.5,1891.4,2122.17,2160.63,2104.07,2058.82,2203.62,2194.57,2389.14,2291.86,2278.28,2110.86,2230.77,2251.13,2110.86,2110.86,1975.11,1825.79,2029.41,1877.83,1981.9,2004.52,2072.4,2337.1,2257.92,2323.53,2352.94,2495.48,2570.14,2613.12,2552.04,2638.01,2769.23,2766.97,2771.49,2764.71,2923.08,2941.18,2925.34,2909.5,2909.5,3273.76,3273.76,3622.17,3742.08,3814.48,4253.39,4151.58,4470.59,4457.01,4115.38,4162.9,3947.96,3947.96,4389.14,4391.4,4391.4,4642.53,5074.66,5178.73,5278.28,5346.15,5339.37,5339.37,5199.1,4683.26,4323.53,5011.31,4633.48,4753.39,4864.25,5176.47,5389.14,5703.62,6074.66,6253.39,6604.07,5780.54,5929.86,6599.55,6047.51,5945.7,5995.48,5791.86,4947.96,5486.43,5300.9,4979.64,4696.83,4945.7,4932.13,4174.21,4328.05,4710.41,4167.42,4167.42,3990.95,4153.85,4140.27,4341.63,3979.64,4108.6,3506.79,3169.68,2990.95,3886.88,3545.25,3567.87,3773.76,3382.35,3217.19,3212.67,3223.98,3402.71,3604.07,3721.72,3721.72,3760.18,3393.67,3825.79,3914.03,3780.54,3796.38,3819,3914.03,3739.82,3787.33,3830.32,3649.32,3610.86,3726.24,4033.94,4056.56,4199.1,4192.31,4099.55,3839.37,3823.53,3979.64,3947.96,4201.36,4226.24,4162.9,4212.67,4212.67,4212.67,4000,3993.21,4018.1,4147.06,4165.16,4165.16,4011.31,3898.19,3803.17,3803.17,3631.22,3264.71,3210.41,2855.2,2877.83,2889.14,2766.97,2927.6,2766.97,2889.14,2884.62,3033.94,3364.25,3452.49,3208.14,3330.32,3162.9,3158.37,2859.73,2561.09,2570.14,2742.08,2889.14,2837.1,2751.13,2533.94,2484.16,2588.24,2676.47,2518.1,2454.75,2619.91,2330.32,2382.35,2511.31,2798.64,2850.68],"마이크론 테크놀로지":[null,100,99.04,101.44,108.78,109.95,109.1,106.55,107.13,106.55,107.98,107.88,108.3,109.9,109.53,123.42,123.79,123.79,124,121.23,118.52,116.66,116.66,120.01,119,117.67,117.3,118.89,119.64,121.29,118.73,118.04,118.04,115.7,118.79,115.54,116.87,116.5,121.61,125.39,125.17,127.57,128.69,128.31,131.72,131.93,130.92,129.54,130.92,128.85,130.12,127.99,127.2,123.04,122.51,122.3,124.27,124.27,126.5,126.4,124.96,123.68,126.45,124.75,130.65,131.45,136.08,136.83,136.46,135.07,133.85,134.01,136.77,136.14,139.01,138.58,137.31,139.49,135.82,138.69,140.87,151.3,153.06,152.69,151.68,154.18,153.81,152.42,152.16,150.4,152.32,151.78,147.1,144.65,142.04,142.31,142.31,144.39,144.44,145.08,148.8,145.4,141.4,143.64,142.58,147.05,147.26,150.56,147.79,149.02,147.9,150.08,149.33,153.33,156.04,154.5,153.96,153.43,154.44,143.69,146.25,148.06,149.33,150.56,154.28,156.63,158.38,158.38,163.38,163.76,163.7,166.1,166.1,168.01,172.96,172.7,162.85,166.05,167.86,165.3,162.64,158.91,166.05,164.08,170.36,169.72,168.87,172.96,168.49,171.58,167.48,158.91,155.08,155.08,162.37,160.19,160.72,162.32,166.95,167.38,165.67,169.19,168.81,169.77,169.35,170.3,170.36,168.55,159.13,158.65,160.94,155.83,149.65,150.82,152.37,148.11,148.59,152.16,153.49,152.1,146.3,149.07,155.61,157.96,163.33,157.64,161.68,157.32,162.05,162.05,160.83,161.2,165.41,167.54,168.23,170.14,173.5,173.5,170.68,171.63,174.51,172.7,177.97,182.49,184.09,184.03,184.41,188.56,191.33,191.43,191.11,191.96,185.58,181.91,197.39,202.02,209.31,212.93,214.85,210.54,209.53,211.12,217.99,223.42,221.45,215.97,215.01,220.81,214.95,221.66,219.85,220.86,221.18,221.39,218.52,216.07,217.4,221.66,235.82,236.19,235.98,232.62,230.18,233.9,234.65,231.51,238.32,242.68,243.75,241.4,245.77,245.66,253.54,262.91,261.52,261.52,264.4,255.72,255.08,232.78,225.6,223.47,212.35,219.32,221.29,229.91,229.96,228.9,222.78,223.79,224.8,225.65,232.62,234.06,243.48,236.4,234.81,234.81,224.85,226.08,222.51,218.84,232.41,239.38,249.49,243.75,242.42,228.69,230.49,227.89,227.83,227.83,228.42,235.55,234.11,227.51,228.21,233.9,229.27,228.9,232.41,230.39,221.77,232.68,226.13,217.24,209.69,233.53,223.58,212.88,215.06,224.53,226.88,231.24,231.51,235.28,235.28,238.96,237.04,235.5,247.63,255.35,258.54,259.77,253.43,261.36,276.9,286,287.23,293.88,290.53,315.97,316.29,318.15,313.15,322.41,320.06,325.44,325.01,313.57,288.5,295.69,278.87,274.03,277.49,277.49,266.42,274.35,284.14,265.25,257.9,255.24,268.65,268.65,279.88,277.97,274.88,278.13,287.44,273.66,269.4,260.88,250.72,253.33,266.84,252.9,244.7,249.02,244.23,248.11,253.22,258.01,258.49,271.47,280.26,275.78,282.06,287.44,300.69,291.11,284.14,295.26,314.16,319.16,327.25,326.5,326.5,333.26,333,306.49,312.61,314.53,316.18,316.23,317.35,326.72,326.72,322.25,319.58,314.95,309.9,311.07,315.33,313.73,316.34,303.89,282.92,290.53,278.13,282.81,279.08,289.94,273.98,273.98,281.21,283.29,289.04,296.65,288.34,295.1,299.89,298.83,303.14,305.75,299.2,292.82,288.93,282.97,284.14,286.11,287.17,282.12,280.95,278.29,284.19,281.05,280.31,282.28,284.14,278.13,273.39,273.23,269.4,252.74,250.67,250.72,255.83,265.78,267.38,264.5,269.82,277.12,278.55,275.84,280.79,279.51,279.51,276.37,263.65,237.63,238.74,238.96,232.04,222.14,232.14,235.76,231.93,241.25,239.81,245.13,238.11,240.34,237.57,236.03,239.44,240.71,240.29,243.53,240.29,235.02,231.93,229.22,224.96,221.45,223.36,226.02,225.33,229.96,225.39,219.8,215.27,211.6,205.85,188.56,195.74,188.4,184.46,191.64,200.75,213.52,214.58,212.45,211.81,217.83,215.22,208.14,199.25,201.44,202.39,212.4,209.9,196.01,192.23,193.61,193.61,193.72,194.62,196.91,206.01,201.76,205.22,213.04,196.27,196.27,200.48,187.92,185.2,187.39,191.75,186.38,182.01,180.31,181.53,167.16,166.47,161.36,154.44,154.44,164.4,169.93,168.01,168.87,174.29,164.98,174.03,180.95,179.56,188.61,191.11,191.64,184.51,180.89,178.71,180.31,190.31,190.31,180.26,182.22,194.73,207.34,202.66,198.99,203.51,203.41,210.75,210.06,209.53,220.97,209.58,205.32,205.32,215.01,221.82,224.75,223.47,223.47,223.31,224.64,221.02,226.56,227.51,228.63,219.9,217.56,221.29,218.52,212.83,201.86,201.33,205.69,207.72,208.89,206.65,204.42,210.43,210.8,214.85,213.57,234.11,221.5,215.81,214.58,208.78,209.37,219.96,224.85,225.86,233.63,228.26,230.55,228.31,222.03,224.43,225.01,223.58,222.57,227.57,229.64,230.97,230.97,230.97,227.62,229,227.51,224.06,224.11,223.84,222.99,226.5,230.6,224.22,214.26,211.55,208.99,207.24,198.94,204.95,204.42,198.56,191.91,184.25,189.68,184.83,179.99,180.95,180.95,175.31,177.17,177.33,173.55,173.98,183.56,177.43,178.13,180.89,185.95,185.42,175.41,177.65,173.82,172.59,182.49,180.63,181.75,176.96,176.64,173.92,197.13,202.61,205.38,213.46,210.75,210.7,210.7,209.79,215.06,220.06,228.31,231.4,236.88,236.3,229.16,230.81,237.73,242.26,251.14,249.87,255.4,254.23,252.74,249.18,252.58,238.9,232.04,234.59,223.2,226.82,222.19,226.88,220.97,224.22,235.07,223.74,224.8,231.77,239.54,235.39,235.07,238.32,228.63,231.13,225.86,229.64,237.73,240.93,240.93,239.44,249.12,260.94,260.62,261.47,262.85,268.65,268.44,268.76,266.9,270.57,268.65,265.14,261.63,263.97,258.17,263.28,258.65,229.96,228.05,225.12,223.42,231.29,237.09,235.02,226.93,228.21,230.34,240.02,238.74,247.26,240.34,242.15,231.35,240.66,237.68,237.68,250.67,255.61,259.13,256.04,254.82,253.06,257.48,263.92,259.07,253.75,257.58,251.14,246.19,249.6,246.41,249.07,253.91,254.5,247.9,242.52,242.42,244.12,252.9,248.64,256.31,256.31,252.85,246.89,240.71,246.41,248.11,255.08,247.21,252.58,262.16,271.26,272.49,281.75,282.06,282.28,290.21,293.03,294.84,294.94,294.94,293.29,287.55,283.18,286.22,294.78,290.21,285.1,310.11,306.12,305,301.6,305.75,306.12,298.94,306.97,306.87,306.87,313.84,314.9,315.06,307.4,294.89,300.53,294.31,292.87,282.54,286.22,295.37,302.13,312.29,302.71,305.11,304.68,315.43,315.75,311.34,311.34,307.34,319.27,314,303.3,292.76,277.28,278.71,269.19,279.72,290.53,275.68,294.25,285.9,273.92,244.65,254.71,232.68,206.55,228.79,183.45,198.94,184.62,193.13,192.18,203.57,230.28,226.18,238.37,231.4,236.93,223.84,212.29,218.68,219.37,246.78,247.68,257,245.5,245.5,245.72,253.43,247.1,242.31,243.21,230.97,220.38,233.69,232.94,235.02,240.98,241.14,265.19,254.87,239.81,236.62,241.67,245.24,247.95,256.79,256.52,243.16,231.67,243.37,236.35,244.39,240.13,248.22,240.66,239.17,239.17,243.75,263.17,247.31,254.98,246.62,249.18,260.35,272.59,285.9,285.79,282.86,279.24,258.22,259.13,262.05,271.53,271.21,268.65,270.52,272.22,265.25,257,261.79,258.06,261.58,274.19,264.5,265.19,265.19,271,261.26,264.56,265.99,269.82,263.23,264.56,268.81,266.63,263.28,272.54,274.19,274.88,280.15,266.21,274.56,266.58,268.17,270.04,266.42,268.17,273.02,271.69,259.18,259.45,261.58,254.18,258.01,245.56,242.68,240.66,236.3,234.43,228.79,227.04,232.89,240.02,239.28,237.47,243.16,242.2,243.53,254.55,246.57,247.37,247.37,239.65,240.29,238.8,245.29,260.94,261.04,267.22,271.31,270.04,261.58,264.5,265.3,263.28,261.52,264.61,269.88,249.92,255.03,247.74,253.33,251.84,257.64,265.57,265.51,269.72,275.94,274.77,276.42,274.67,280.1,284.89,283.71,289.41,281.27,277.49,276.53,266.1,268.65,267.91,264.56,271.85,276.53,290.47,293.56,297.82,294.89,299.95,299.36,308.3,329.22,329.91,323.26,329.06,326.77,341.56,340.34,337.57,337.57,341.83,341.09,357,367.8,372.01,390.31,386.43,389.52,380.04,379.35,375.36,380.73,389.3,388.45,384.57,380.31,380.36,374.88,372.27,375.63,375.63,376.05,373.66,382.76,400.11,394.09,411.18,410.38,421.02,412.03,418.68,422.88,425.28,432.68,429.59,429.59,455.03,444.39,452.42,437.89,432.57,423.15,399.63,417.19,416.55,428.05,434.38,421.02,432.41,431.61,447.1,443.43,438.27,460.24,468.39,468.39,466.95,457.96,471.21,484.09,459.18,469.56,492.39,468.97,487.12,504.31,484.78,474.24,448.8,473.28,452.63,475.25,454.55,475.31,467.11,472.86,486.59,504.31,478.02,481.69,485.79,454.5,441.72,447.53,468.28,460.83,460.56,469.45,491.8,491.8,498.94,497.55,500.05,507.13,507.18,508.73,490.42,482.54,480.42,482.49,470.52,465.57,476.26,450.82,457.85,467.48,476.1,457.85,468.65,458.06,452.47,449.23,453.17,451.3,457.58,430.28,429.38,408.73,410.8,424.16,427.83,419.8,425.39,431.77,429.59,441.19,432.3,437.68,446.67,447.79,447.79,447.84,448.86,436.56,445.77,447.26,428.58,418.63,421.93,422.25,428.37,437.36,428.37,429.16,409.53,410.16,413.3,420.54,428.85,436.56,443.75,441.35,452.26,426.34,427.51,427.51,431.51,416.29,410.38,419.05,423.42,417.51,417.72,409.37,399.2,396.91,401.22,410.8,401.97,404.15,406.07,395,402.08,410.22,412.88,413.2,430.34,436.3,433.69,436.4,426.88,403.99,399.31,373.87,377.43,377.49,376.69,375.84,374.03,373.76,381.8,383.08,394.04,387.28,393.83,389.36,392.23,392.34,393.77,392.82,392.82,391.91,384.62,387.81,391.17,395.69,391.11,392.87,397.18,395.42,385.15,383.93,393.67,394.04,394.09,400.11,389.04,381.27,377.75,377.81,375.84,375.2,372.22,375.41,373.18,368.39,355.08,353.27,360.83,360.19,357.96,359.61,363.33,365.3,359.29,365.94,366.9,363.17,370.3,367.75,376.26,376.58,379.19,384.46,388.08,396.81,402.29,390.69,396.75,411.39,408.62,408.78,401.6,409.9,441.88,446.3,454.55,458.81,458.81,443.96,458.44,447.05,453.17,441.09,434.38,438.8,456.79,457.8,452,455.24,448.91,443.27,455.88,440.07,441.72,436.56,482.6,480.79,502.5,502.5,502.55,494.62,511.81,499.68,495.74,509.58,512.72,502.39,509.05,502.66,499.68,501.33,506.17,508.89,518.15,518.15,494.25,478.98,452.74,436.03,441.46,429.59,436.24,418.95,421.87,437.84,433.48,449.76,436.24,431.99,430.39,447.68,468.97,484.41,477.7,478.23,510.91,511.23,498.83,483.24,483.24,482.01,464.66,472.75,479.51,472.91,459.07,496.54,474.61,435.92,402.87,410.64,422.78,402.98,387.55,369.35,389.09,424,428.53,422.62,416.98,421.08,402.61,416.23,415.65,425.01,436.67,421.29,414.53,405.43,413.36,397.07,392.66,389.99,383.93,383.34,382.97,385.2,373.23,373.23,378.66,387.07,389.57,377.43,369.4,373.18,357,353.75,373.5,362.91,375.73,379.24,391.8,379.4,374.4,361.52,366.74,356.36,360.35,382.76,375.04,396.38,378.13,369.35,366.68,370.36,354.55,361.2,375.73,390.21,390.21,392.97,391.43,401.12,372.22,374.93,376.58,365.09,351.36,333.26,313.15,312.4,314.64,292.76,296.7,296.7,302.29,299.84,299.2,311.02,312.83,307.93,298.14,294.2,285.52,285.52,301.92,305.32,313.2,314.74,307.66,314.95,313.25,315.86,327.46,321.71,332.09,336.88,338.69,326.18,320.12,317.51,329.38,330.34,329.22,332.84,332.46,341.94,345.13,332.41,327.04,314.8,326.77,331.67,346.14,344.33,339.86,327.94,335.18,322.03,310.32,307.93,310.32,325.71,306.71,303.41,299.63,300.85,305,299.79,299.79,293.93,292.71,294.78,305.69,308.36,285.36,282.65,280.42,281.27,277.28,270.36,266.63,264.29,266.63,260.14,269.19,271.42,266.15,266.63,275.25,287.17,291.27,290.69,281.59,273.44,285.84,280.73,291.96,280.57,284.73,279.67,282.22,285.79,298.3,299.31,297.34,295.1,277.86,287.6,287.92,291.96,284.46,284.62,298.88,301.01,305.96,297.87,320.76,332.73,328.79,335.82,313.3,312.61,311.76,304.2,311.97,313.62,313.62,310.86,296.7,293.35,306.81,295.32,291.01,287.6,285.68,286.43,293.77,292.02,294.57,293.99,290.53,276.96,277.12,275.25,269.72,272.43,263.07,267.16,267.16,266.21,261.42,269.56,265.99,265.99,268.07,288.45,291.17,302.13,299.95,304.47,308.99,304.79,302.98,302.98,302.55,300.75,299.95,311.12,329,326.02,327.51,334.22,339.91,328.42,320.92,333.16,336.19,332.14,319.21,330.65,320.65,320.28,318.36,319.96,330.34,329.11,319.58,314.05,314.05,306.55,303.25,312.67,309.63,308.14,307.72,305.16,300.32,302.18,302.45,295.69,302.77,295.9,292.34,286.85,288.82,288.08,301.06,301.54,306.76,312.03,309.58,326.45,325.49,318.2,315.49,338.16,335.76,321.13,317.24,304.79,303.46,311.66,311.66,336.72,338.32,329.75,335.28,333.32,332.84,329.59,322.78,327.09,325.33,316.71,309.42,324.75,329.43,342.52,331.83,329.43,324.16,322.03,325.86,323.95,324.27,319.27,327.89,324.21,344.01,339.17,345.5,359.61,362.8,352.47,351.3,354.07,370.46,393.45,393.45,381.53,362.96,367.7,368.12,360.67,359.45,356.89,347.63,348.22,358.97,361.2,367.86,366.26,360.09,360.09,356.04,350.19,352.58,347.42,348.32,355.46,356.95,342.36,335.87,340.07,340.07,330.28,325.86,322.78,332.52,338.48,339.49,343.43,341.03,346.78,345.61,345.72,344.28,349.39,348.48,349.55,358.59,378.23,378.92,379.94,376.58,362.8,368.17,372.06,369.24,360.03,354.98,348.27,342.58,363.38,347.68,341.78,338.27,338.42,340.39,337.47,346.94,338.96,339.12,347.58,354.87,362.37,372.22,374.61,374.61,374.08,374.72,371.85,373.5,372.7,374.19,377.06,382.06,371.9,375.2,376.32,370.84,361.36,366.58,364.98,361.58,363.01,346.99,362.05,361.68,360.99,362.48,367.48,372.33,369.77,367.59,373.66,371.21,368.33,367.64,367.22,367.96,359.39,357.74,355.93,362.27,353.91,343.43,349.39,351.62,355.88,369.35,374.88,386.27,388.08,387.44,384.67,391.54,401.06,397.98,410.7,410.54,408.04,412.77,418.41,408.25,410.32,410.32,409.1,412.51,405.11,408.14,405.11,404.1,395.37,392.18,389.2,391.96,398.94,414,415.97,424.64,437.41,433.26,434.06,437.31,418.79,454.92,460.3,460.3,463.33,461.2,457.69,454.18,438.21,437.79,440.18,444.12,452.1,443.48,438.42,443.8,438.48,438.48,450.29,443.21,451.41,465.73,474.93,465.83,468.76,474.72,468.6,474.03,458.54,456.36,455.61,460.24,462.91,450.24,453.27,451.73,455.35,456.09,433.9,435.5,434.43,423.1,423.1,429.54,433.69,457.21,457.69,476.1,488.82,477.43,482.22,506.39,509.69,502.77,508.57,526.77,519.53,502.98,518.47,501.12,486.59,496.27,499.1,500.27,512.24,584.62,586.54,623.36,632.25,634.65,627.41,627.41,661.52,653.27,681.27,660.4,657.69,654.34,652.63,650.35,678.61,652.05,645.93,648.06,619.11,595.69,568.23,580.73,598.51,594.89,593.83,611.18,608.62,601.17,583.82,597.82,610.43,639.33,634.43,635.02,626.98,645.24,654.6,664.24,680.2,680.63,666.79,686.54,678.55,672.06,672.01,689.14,689.14,706.07,700.27,672.11,665.25,682.12,673.98,711.6,692.23,696.86,717.51,718.84,749.07,761.79,752.32,786.75,816.66,816.66,767.38,742.63,739.81,751.04,757.64,703.73,700,699.95,705.64,728.15,728.15,700.37,695.53,697.92,725.86,693.08,710.75,696.49,678.5,635.98,625.07,608.09,613.52,608.04,586.91,571.85,582.28,573.98,545.82,584.46,540.23,493.35,481.21,473.66,461.95,489.99,495.37,503.67,518.57,534.38,569.19,574.72,578.13,574.72,576.53,554.87,547.37,526.4,520.81,504.84,508.62,512.19,512.19,471.42,475.2,475.73,459.71,459.13,462.21,482.44,464.13,485.47,463.97,472.22,464.87,474.99,483.77,497.98,500.27,509.69,584.78,572.11,551.94,533.85,531.4,541.88,544.17,547.68,545.72,541.25,562.48,569.03,576.58,555.19,581.37,596.33,591.54,580.52,573.82,559.07,568.65,574.29,566.21,575.73,553.91,530.34,530.76,541.4,561.42,595.16,603.57,595.53,578.23,554.02,531.77,527.83,512.72,518.95,520.12,523.52,546.89,546.25,556.04,541.78,522.62,522.62,521.29,524.48,531.35,549.23,536.83,538.42,547.21,522.09,543.16,522.83,545.5,576.16,577.97,552.95,463.49,479.62,477.49,475.15,475.15,478.02,471.69,454.02,447.9,464.77,478.29,528.26,542.36,529.06,529.06,528.69,505.91,518.15,549.18,546.04,562.8,562.8,582.12,581.32,557.96,549.18,484.89,469.66,473.71,492.28,485.58,478.55,482.49,498.14,503.14,491.22,510.54,500.69,487.92,509.1,529.64,529.64,568.33,555.4,549.12,526.02,507.77,496.11,520.01,488.66,498.3,481.85,485.36,502.08,475.09,494.73,463.44,473.92,508.99,504.95,536.4,548.75,541.35,543.16,548.16,504.1,515.91,501.22,490.31,485.15,470.68,462.43,472.11,471.53,395.64,344.44,363.86,348.8,414.42,372.8,370.14,377.97,378.07,368.97,366.15,366.15,355.19,373.66,388.13,412.03,424.59,418.09,409.15,409.53,413.89,429.59,427.99,428.47,439.7,453.17,456.95,491.17,515.86,507.29,507.98,521.55,525.01,522.09,510.06,504.68,496.91,496.91,512.93,511.87,515.17,502.71,522.51,544.17,549.49,565.67,577.75,590.47,607.45,617.51,618.31,615.22,637.79,640.45,648.32,648.32,657.8,649.71,680.73,677.22,670.57,663.97,655.93,643.37,647.9,650.82,650.82,638.21,662.16,650.56,655.19,662.75,631.24,639.22,619.64,602.77,608.78,602.61,581.27,584.51,594.62,592.12,592.07,595.85,610.64,580.84,558.17,573.55,580.42,578.92,595.37,632.73,658.44,679.88,661.36,666.79,643.27,657.53,649.55,623.79,616.23,626.29,619.58,620.01,626.66,649.28,633.37,633.37,630.55,631.83,661.04,699.15,699.63,719.74,745.08,801.33,836.77,839.65,845.24,851.46,898.83,866.05,876.1,885.63,860.62,834.65,836.99,872.27,890.47,969.4,977.91,999.63,1016.29,988.24,1045.98,1023.58,966.47,1025.92,995.53,1021.5,1077.86,1077.06,1100.43,1076.58,1056.25,1100.11,1165.62,1171.37,1181,1206.12,1192.18,1190.9,1249.07,1160.35,1263.97,1268.39,1266.21,1348.06,1283.18,1303.35,1261.04,1313.62,1287.65,1216.07,1202.34,1071.69,1103.62,1191.75,1194.94,1225.44,1225.44,1258.54,1279.72,1274.56,1246.19,1206.23,1262.48,1314.1,1343.37,1403.46,1375.52,1283.34,1263.97,1237.41,1200.21,1322.78,1415.22,1472.01,1470.3,1525.71,1525.71,1515.65,1566.63,1557.37,1518.95,1678.66,1661.26,1827.73,1807.08,1740.39,1836.56,1840.71,1799.52,1774.08,1791.54,1930.55,1930.55,1942.52,2070.84,2115.91,2126.93,2070.73,2183.29,2316.55,2319.27,2207.98,2329.96,2232.25,2019.16,2037.73,2100.53,2040.98,1986.43,2183.82,2203.14,2190.85,2190.85,2127.62,2240.29,2221.13,2278.71,2240.39,2224.64,2283.13,2211.6,2194.62,2196.22,2020.65,2132.89,2113.09,1970.73,2071.95,2145.34,2228.26,2157.26,2267.86,2351.25,2457.1,2457.32,2364.4,2250.67,2151.94,2105,2033.48,1891.75,1901.12,1712.61,1797.98,1957.69,1949.12,1949.12,2010.43,2009.47,2164.61,2243.27,2238.37,2270.14,2478.23,2428.05,2433.37,2421.87,2386.48,2391.59,2594.36,2563.7,2643.53,2791.7,2683.82,2759.23,2752.31,2885.63,3067.86,3407.13,3547.58,3441.35,3974.51,4232.73,4079.72,4276.9,4129.91,3856.63,3627.14,3718.68,3895.64,4055.88,3996.81,3996.81,4767.86,4940.98,4914.95,5167.64,5510.91,5663.12,5745.45,5300.69,4598.24,5052.05,4980.79,4746.57,5300,5224.11,5790.26,5432.46,5551.84,6035.07,6035.07,6446.94,5597.5,5580.15,6458.54,6026.24,6095.16,6143.11,5493.77,5191.91,5191.91,5240.82,4994.04,5049.49,5277.49,5211.81,4986.69,5232.14,4812.56,4540.71,4518.09,4605.96,5166.68,5106.33,5269.88,4901.28,4790.85,4366.84,3932.94,4654.92,4380.15,4414.58,4750.77,4753.54,4691.17,4670.41,4582.22,4622.25,4849.87,5054.98,5171.15,5384.51,5006.71,4987.28,5185.36,5145.18,4845.29,4965.25,4994.15,4978.13,4964.66,5102.34,4967.75,5088.24,5099.31,5410.27,5410.27,5323.36,5469.77,5201.76,5190.31,4917.67,4936.67,4931.08,5202.23,5406.07,5555.93,5833.74,5704.52,5750.56,5759.87,5609.26,5668.33,5668.49,5840.29,5720.54,5662.37,5564.45,5790.31,5512.72,5476.32,5263.65,5072.86,4864.98,4956.04,4677.17,4815.86,4768.87,4862.53,4558.22,4670.3,4809.47,4942.84,5232.73,4972.17,4708.57,4436.35,4550.82,4232.2,3493.29,3672.17,3901.81,3859.02,4317.72,4249.28,4142.15,3826.61,3791.48,3753.43,3674.51,3163.97,3766.36,3351.73,3199.84,3199.84,3443.05,3674.61,3893.45],"브로드컴":[null,100,101.16,100.33,102.64,103.95,109.05,108.49,109.27,108.16,109.62,108.65,109.89,110.87,111,109.97,110.79,110.79,111.02,109.72,109.53,107.64,107.64,108.6,107.82,106.13,107.53,107.76,109.96,109.26,108.91,109.88,109.88,109.07,112.67,112.99,116.36,116.31,120.42,123.3,124.33,125.26,123.75,121.48,124.03,124.25,125.54,125.78,125.39,125.98,125.04,125.15,125.87,125.03,125.44,126.77,128.13,128.13,129.55,130.41,128.23,128.1,129.87,128.44,131.01,132.32,132.94,132.71,133.51,133.74,135.19,137.83,137.89,136.62,137.58,135.4,134.69,134.72,131.54,132.4,132.05,133.34,133.39,134.55,134.76,133.99,133.33,133.24,133.33,132.22,132.44,132.9,132.76,132.47,127.39,128.68,128.68,130.23,129.76,130.09,132.88,132.54,134.72,135.92,134.99,135.85,134.46,134.77,137.29,136.95,136.04,137.89,137.06,139.12,140.87,140.72,143.69,145.55,146.56,140.77,144.72,142.55,145.16,144.04,145.9,146.67,146.88,146.88,146.04,145.83,142.85,154.99,153.58,154.59,154.84,155.25,148.18,147.77,147.94,146.47,144.92,143.86,146.85,146.14,149.26,148.61,149.35,147.82,143.3,146.78,142.52,141.91,139.91,139.91,141.04,143.13,145.91,147.22,146.69,150.05,150.6,152.41,151.64,152.77,154.91,154.32,154.13,154.08,154.85,156.5,152.81,152.46,150.2,151.25,154.28,152.41,151.73,153.72,153.06,151.73,146.58,148.68,152.79,154.48,154.32,150.38,151.85,152,155.4,156.45,155.31,149.55,148.12,147.2,149.81,153.5,153.9,153.9,151.66,151.86,150.13,148.65,150.86,150.49,149.95,150.38,152.57,152.13,152.09,147.92,146.38,145.68,143.41,144.48,146.5,147.94,147.69,146.43,145.84,147.36,148.38,149.64,150.05,149.79,152.48,151.47,150.99,150.21,147.74,148.58,148.76,148.73,148.75,150.82,149.69,148.44,154,159.07,160.71,157.89,158.02,166.62,168.99,165.22,165.88,161.76,161.34,161.37,160.31,161.73,165.7,165.55,167.39,168.43,167.68,167.68,171.95,173.32,168.92,165.33,169.25,165.36,160.52,159.33,160.69,160.69,158.27,158.29,157.53,159.56,157.92,161.81,161,160.58,161.76,159.26,159.76,159.76,157.17,157.79,158.58,156.44,162.59,164.37,164.43,165.4,165.8,163.5,160.05,160.46,160.94,160.94,160.3,161.86,164.29,162.22,159.61,160.09,156.41,150.58,152.72,149.48,146.74,151.04,145.41,143.39,138.9,146.38,144.55,139.79,143.41,148.82,149.71,150.81,153.35,151.56,151.56,152,151.39,151.84,154.49,154.03,153.34,150.08,148.16,152.76,150.4,152.82,150.44,150.38,154.54,160.05,159.07,158.68,163.05,155.2,149.16,147.58,149.8,148.32,147.66,150.85,148.81,144.12,143.5,143.5,138.64,144.18,144.31,143.9,139.37,142.94,145.99,146.34,145.8,150.37,151.85,153.29,151.99,147.89,144.39,142.16,139.08,139.45,140.31,141.75,139.7,140.29,139.29,137.16,140.37,143.69,145.45,144.96,148.28,148.2,149.04,147.11,146.46,145.81,143.7,145.57,145.23,146.49,148.29,152.25,152.25,152.05,151.87,153.5,156.1,157.33,157.87,160.47,161.17,157.09,158.83,159.19,160.5,163.48,164.55,161.06,158.9,159.07,158.11,158.15,153.71,153.17,150.47,149.13,147.75,147.39,145.71,145.71,149.43,150.82,150.67,152.58,148.24,127.87,123.29,123.77,126.85,127.13,128.1,128.08,131.97,132.35,137.6,135.9,134.61,137.13,135.04,132.02,131.74,132.63,132.11,134.16,133.64,131.88,129.24,128.53,126.23,125.79,127.08,127.43,125.88,128.19,126.38,125.19,127.27,129.69,130.57,130.92,131.93,133.38,133.38,133.62,134.83,131.51,141.63,146.52,141.61,139.99,143.36,143.92,143,145.98,147.24,149.15,151.08,151.9,150.8,149.45,150.07,150.24,151.94,151.08,151.88,151.12,148.72,146.98,149.01,141.17,139.39,141.85,141.56,145.12,144.42,138.85,139.01,139.22,139.48,133.18,135.33,129.8,128.79,134.58,136.09,139.98,134.44,134.02,138.99,142.74,146.3,145.53,136.18,136.91,137.74,143.92,144.69,139.53,138.66,140.06,140.06,140,143.29,143.61,143.23,143.58,144.57,147.41,141.3,141.3,138.38,139.18,145.69,150.31,155.27,157.29,155.18,154.75,152.03,148.51,147.3,149.14,142.37,142.37,151.1,152.75,154.42,154.84,154.37,140.64,142.02,144.92,143.75,149.97,151.94,152.58,152.76,156.19,153.27,155.48,158.82,158.82,157.28,156.81,160.49,163.16,162.96,162.17,164.91,163.35,162.47,165.7,164.41,168.2,163.86,166.89,167.9,170.13,171.31,171.42,171.68,171.68,171.51,172.59,171.08,168.37,169.65,167.46,165.32,167.68,166.09,167.39,168.68,165.24,161.68,160.88,163.84,164.19,165.15,163.32,176.77,178.93,182.26,177.22,180.73,178.21,177.91,180.87,180.23,182.12,183.11,186.21,184.54,185.24,183.9,185.29,185.41,184.78,187.25,188.41,193.05,192.67,193.95,195.18,194.02,194.02,191.82,192.21,191.41,189.88,189.02,190.43,193.89,194.19,192.32,192.25,189.73,187.12,184.75,185.15,185.09,178.65,183.9,185.34,181.03,176.53,165.99,167.66,163.94,158.38,155.85,155.85,154.96,154.74,156.27,153.23,154.17,161.8,161.81,166.11,167.38,170.63,172.62,170.34,171.48,161.94,161.96,169.32,168.97,169.92,166.84,170.02,168.38,171.38,173.98,175.29,182.89,179.84,173.48,173.48,172.12,167.43,167.78,167.15,168.1,173.79,175.58,173.02,173.6,176.46,176.59,180.34,183.16,184.98,182.92,183.24,183.74,182.41,176.59,173.75,169.61,162.99,162.25,164.44,165.01,167.9,167.85,172.76,165.36,163.59,166.72,169.76,170.73,175.07,175.14,165.71,168.81,167.81,168.1,172.56,172.11,172.11,166.88,172.34,177.21,177.76,178.18,179.3,181.47,183.03,176.79,175.78,175.88,175.22,176.98,173.1,173.83,171.91,167.93,168.62,166.93,168.11,167.37,164.46,167.11,171.37,168.12,164.61,166.33,167.12,171.06,171.51,176.79,175.67,176.25,174.6,176.33,175.05,170.7,171.91,176.48,177.54,175.47,176.74,178.33,180.61,185.73,191.23,190.7,189.83,190.85,190.45,192.14,191.01,188.14,190.54,189.42,193.46,189.79,191.97,191.77,194.63,192.59,193.91,193.91,192.55,189.21,186.65,188.6,189.5,192.46,191.44,191.85,194.69,199.61,192.07,196.77,197.17,199.39,197.36,194.25,194.57,195.17,195.17,193.63,192.75,190.88,192.44,196.32,191.32,191.04,190.38,188,186.49,182.21,183.4,187.66,184.59,186.97,188.03,188.03,187.6,190.58,194.65,197.3,188.18,193.83,193.34,191.94,185.82,185.87,189.75,193.27,194.67,191.96,191.33,194.96,197.72,197.28,193.5,193.5,189.23,192.24,188.31,185.42,177.57,172.13,174.08,166.82,166.01,173.53,167,173.82,166.87,164.08,150.85,160.09,149.78,133.22,142.63,114.22,121.49,102.22,118.41,117.05,117.81,129.56,132.47,148.08,140.48,146.21,144.38,136.18,144.36,142.65,153.72,154.23,158.99,154.85,154.85,158.28,162.97,156.77,157.28,161.9,157.28,150.8,158.31,157.67,161.25,163.47,161.2,168.08,165.4,158.14,159.7,161.29,160.87,163.04,167.48,167.7,163.47,160.24,162.34,158.57,166.56,165.6,169.7,167.34,168.46,168.46,171.73,175.12,172.42,177.37,176.59,181.5,188.48,188.1,193.08,193.35,192.01,191.84,178.88,182.83,185.17,189.21,190.87,194.08,184.37,190.93,189.56,186.93,188.07,187.19,188.64,192.19,190.43,192.1,192.1,194.12,190.67,194.6,195.77,194.52,189.57,191.86,191.07,189.59,190.42,193.11,191.41,191.09,188.57,186.21,190.4,187.16,188.07,190.05,192.88,195.61,199.97,200.67,200.44,198.47,199.34,197.31,203.17,200.6,199.62,201.14,200.12,200.47,200.24,200.96,203.39,204.69,206.84,206.52,209.97,211.39,218.94,228.36,214.4,221.01,221.01,213.46,219.24,217.44,219.04,220.56,223.43,223.51,222.82,219.05,214.22,220.19,214.1,214.66,217.27,223.66,221.81,221.85,224.45,217.29,222.93,221.64,223.32,227.34,229.39,232.88,232.3,231.58,231.35,230.57,228.82,229.56,226.56,227.36,226.96,221.07,218.97,211.43,216.18,212.9,213.89,215.42,222.04,231.93,231.77,228.68,221.12,228.91,225.43,227.44,231.89,231.76,231.77,234.03,233.42,235.66,238.84,237.99,237.99,240.5,244.54,246.36,245.85,243.45,250.69,256.3,257.83,253.45,249.69,247.12,250.76,254.57,258.74,259.47,264.62,261.16,263.73,259.08,262.73,262.73,262.99,261.26,264.79,266.62,258.93,260.69,259.08,270,271.37,271.44,273.65,274.76,275.28,271.5,271.5,279.67,281.26,284.26,283.17,283.03,282.47,270.8,275.08,274.33,284.22,290.39,283.27,286.59,283.77,287.85,289.02,286.23,291.31,296.14,296.14,297.85,293.8,294.28,298.36,290.07,287.36,292.83,278.38,286.12,298.12,292.6,281.98,270.12,274.11,256.52,270.13,266.47,276.27,274.74,286.67,291.18,294.48,282.64,288.92,289.42,282.58,278.45,281.15,293.53,287.8,277.77,282.34,289.82,289.82,297.45,294.65,293.79,295.63,295.39,294.53,295.31,290.65,292.29,291.55,281.33,278.44,279.98,277.13,283.84,287.33,283.98,279.62,283.94,277.8,274.11,270.7,270.27,273.16,275.59,265.56,267.98,257.2,262.21,268.92,267.9,264.12,268.98,277.07,274.78,279.62,279.83,280.41,284.79,287.62,287.62,285.17,288.47,283.03,289.25,282.41,282.26,282.51,285.39,286.63,289.75,286.65,283.61,286.91,282.24,282.92,282.82,284.17,286.24,281.45,287.91,290.56,290.37,285.98,285.09,285.09,288.2,285.92,286.51,292.4,295.79,294.73,293.26,290.67,285.03,283.56,285.34,291.69,290.06,294.21,293.65,289.47,290.86,294.79,295.58,295.14,296.43,297.04,296.96,295.6,295.14,293.67,294.45,294.88,296.04,297.25,291.49,285.57,288.35,289.35,293.78,293.16,294.37,295.79,302,303.79,302.77,300.3,299.54,303.06,303.06,302.39,301.05,300.51,303.34,303.84,305.61,310.4,308.95,308.12,301.32,298.98,304.83,307.09,307.47,307.42,299,298.06,295.29,296.77,289.82,295.59,297.64,300.77,300.12,299.81,295.51,295.34,303.01,306.45,306.52,310.8,310.19,313.09,313.85,317.91,325.09,318.54,322.48,323.75,321.55,327.04,330.27,334.08,340.35,340.37,339.67,334.17,338.2,342.97,344.52,346.35,346.88,350.02,346.32,336.91,338.03,340.23,340.23,332.84,343.65,337.16,337.82,336.41,339.86,344.04,359.52,358.4,355.27,384.65,378.55,374.44,389.64,377.96,386.65,392.78,393.52,398.98,404.82,404.82,410.6,407.38,409.58,404.99,405.19,403.92,408.55,391.55,387.91,377.02,378.25,378.79,378.76,363.65,363.15,363.15,351.84,343.42,333.53,324.7,329.79,325.26,339.25,330.23,341.07,356.77,360.93,367.45,353.7,359.37,357.83,365.5,372.27,360.1,349.18,352.32,367.05,363.66,352.58,353.18,353.18,351.64,344.17,353.18,358.06,357.72,347.17,356.7,352.33,362.92,347.52,350.72,363.55,357.89,351.88,345.76,360.95,369.7,366.99,371.7,366.15,372.27,364.99,381.46,382.94,385.39,390.62,384.3,383.44,381.79,386.59,373.96,366.58,367.22,357.45,353.56,356.27,360.82,349.44,349.44,357.14,363.91,363.98,360.94,357.42,357.98,341.05,340.73,352.54,337.59,350.96,353.9,367.59,353.18,353.25,342.78,354.03,345.34,348.05,358.2,354.81,370.33,347.44,332.61,330.77,320.52,319.21,323.73,335.32,355.18,355.18,353.26,349.3,351.2,343.03,341.75,348.92,344.27,338.7,329.6,315.2,316.75,320.73,302.75,303.65,303.65,306.77,302.09,302.39,310,307.95,303.53,298.63,295.83,290.98,290.98,290.04,293.88,303.58,303.67,294.03,293.13,293.34,295.12,301.1,299.03,309.95,311.64,315.24,312.09,312.45,311.22,321.39,324.94,326.07,326.62,323.47,332.93,336.62,335.79,332.19,324.44,335.17,332.13,339.93,340.37,335.92,327.97,340.06,333.96,321.98,322.6,323.25,335,317.17,313.1,308.36,303.93,299.6,304.6,304.6,303.37,307.59,311.73,318.11,322.17,306.69,311.02,304.55,305.99,305.59,300.24,293.59,290.84,285.4,281.49,283,283.74,274.1,270.38,278.15,292.21,295.21,291.99,280.4,266.53,262.31,262.19,266.7,260.08,265.11,264.79,265.07,262.03,273.86,277.99,280.15,280.83,277.31,287.97,286.27,284.92,277.69,270.44,283.34,289.38,293.58,285.88,308.47,315.49,312.52,319.34,311.61,311.84,313.7,315.09,322.77,324.95,324.95,322.68,317.99,317.49,335.54,335.37,329.31,323.13,320.19,315.73,323.4,331.7,338.95,347.73,349.8,339.79,338.52,334.69,331.28,341.75,336.8,336.4,336.4,337.07,331.8,339.67,340.48,340.48,337.04,341.15,337.97,358.32,351.29,350.1,352.05,354.37,352.58,352.58,352.72,349.71,342.97,347.57,354.18,356.25,356.64,364.5,359.88,354.07,356.24,367.04,368.88,363.91,366.16,374.16,366.4,365,361.25,366.05,366.77,370.05,365.69,362.68,362.68,354.12,350.85,355.5,351.81,356.5,361.89,361.45,364.54,385.31,385.41,380.68,385.01,379.08,374.39,375.39,385.13,381.22,387.59,384.22,391.98,387.74,384.19,389.25,387.39,381.71,380.4,380.89,385.92,390.66,391.23,386.32,383.03,379.15,379.15,382.04,378.5,375.53,380.12,377.26,382.02,385.04,386.37,385.47,385.4,386.4,378.77,375.22,376.57,381.5,388.47,372.88,373.4,371.55,383.7,383.06,376.63,381.36,382.21,384.33,389.6,390.6,400.36,412.8,415.45,413.09,418.04,413.79,443.79,494.9,494.9,489.19,492,481.03,494.46,488.55,481.06,482.66,489.71,489.96,520.86,518.28,539.63,537.96,528.63,528.63,528.58,516.17,512.99,500.64,500.32,516.62,516.34,525.25,528.21,533.7,533.7,524.82,516.38,515.62,534.48,537.11,541.93,542.18,541.09,554.35,550.13,548.88,540.95,546.07,549.01,559,543.84,544.11,547.92,547.22,560.22,543.36,538.9,536.87,546.26,537.79,518.04,513.27,505.27,520.09,513.04,507.24,503.65,502.89,526.82,521.12,533.78,520.31,518.71,524.35,541.91,543.34,561.98,531.31,531.31,531.1,531.16,521.88,522.2,523.16,514.26,519.38,530.78,518.62,517.6,517.11,505.77,492.24,504.86,507.79,497.01,497.39,506.64,505.77,508.43,496.18,501.65,501.68,514.71,521.18,522.72,532.55,551.46,537.8,549.61,538.55,540.15,528.46,519.81,525.04,536.54,517.37,503.44,510.51,512.27,512.34,519.39,530.57,537.5,536.37,546.72,554.82,554.98,583.07,576.62,592.47,593.96,584.31,595.38,606.33,597.49,591.89,591.89,596.07,578.64,576.27,572.91,563.71,566.31,562.64,556.03,550.26,561.6,575.02,626.74,652.95,663.55,673.79,687.94,698.45,693.93,676.15,686.45,683.22,683.22,689.25,685.77,683.48,679.73,660.93,644.61,638.78,638.95,654.52,659.17,658,669.82,674.51,674.51,678.94,672.07,696.57,737.55,743.21,746.75,763.53,749,733.7,741.55,735.7,718.55,730.73,745.55,756.97,744.52,765.47,776.25,781.54,770.31,762.18,768.62,770.35,758.42,758.42,746.89,747.44,794.6,789.41,797.18,789.33,785.18,791.92,852.01,853.89,817.65,822.07,856.78,796.93,787.43,786.68,765.97,768.65,752.34,753.4,753.87,777.01,820.85,824.18,823.03,810.8,803.03,807.09,807.09,822.23,815.22,830.11,802.28,815.63,813.6,812.37,805.24,841.83,818.46,798.13,809.32,781.04,766.65,733.6,745.62,760.68,765.33,788.22,818.46,815.14,791.79,756.83,754.21,778.29,797.9,793.51,807.07,795.07,811.59,814.46,840.35,874.54,859.9,849.65,861.06,852.03,847.79,848.43,857.29,857.29,860.1,846.83,830.64,809.01,804.96,810.39,860.49,853.29,856.56,877.16,889.68,910.67,1022.4,1056.53,1113.67,1097.63,1097.63,1056.24,1010,969.56,962.6,969.43,966.18,977.67,999.15,1009.3,1052.99,1052.99,1037.21,1063.12,1055.48,1062.41,1038.82,1035.6,1043.84,1031.42,949.82,977.47,958.17,980.76,997.26,921.57,908.9,923.33,914.75,873.95,978.44,895.26,875.78,865.18,876.39,829.8,887.47,902.81,905.01,950.92,960.24,1011.63,1009.13,1021.25,1010.53,1009.5,988.55,1013.03,971.99,982.77,963.22,955.61,991.47,991.47,930.4,938.5,930.58,834.25,857.51,902.51,963.77,1002.07,1021.13,998.78,989.34,984.47,1019.49,1041.89,1053.1,1064.67,1068.81,1084.46,1051.58,1050.42,1019.79,1039.22,1046.71,1075.63,1066.13,1100.54,1132.32,1130.74,1105.1,1110.16,1071.61,1076.73,1105.41,1095.42,1096.03,1092.32,1056.57,1043.42,1053.46,1047.5,1091.46,1075.63,1033.8,1028.62,1026.37,1058.95,1093.35,1119.29,1118.26,1089.45,1073.07,1057,1037.51,1003.78,1008.83,1006.88,994.09,998.29,1000.06,1003.65,1003.17,972.29,972.29,986.97,1013.94,1023.93,1038.61,1038.06,1093.23,1089.64,1046.22,1115.58,1100.11,1368.9,1522.35,1462.85,1361.71,1329.44,1344.48,1414.87,1459.51,1459.51,1494.09,1472.11,1434.54,1411.76,1412.62,1416.09,1439.59,1392.28,1396.36,1396.36,1365.91,1371.88,1368.29,1388.38,1396.97,1445.87,1445.87,1463.34,1467,1463.16,1490.07,1230.85,1262.7,1256.55,1313.24,1347.4,1325.84,1354.46,1412.74,1408.84,1369.32,1431.25,1431.25,1439.23,1435.88,1419.07,1419.07,1391.61,1392.83,1380.71,1331.51,1266.17,1233.35,1296.68,1204.48,1214.41,1140.97,1141.64,1166.61,1092.74,1187.19,1123.19,1157.53,1182.74,1165.27,1190.72,1184.39,1148.89,1190.9,1160.27,1167.09,1164.6,1146.39,1091.65,1047.31,1029.84,1019.55,1026.18,1047.92,937.83,890.82,938.62,950.13,1127.45,1049.2,1107.9,1086.1,1089.7,1063.27,1041.23,1041.23,1012.12,1032.64,1077.27,1145.72,1171.05,1172.03,1164.11,1172.03,1201.62,1240.04,1222.26,1218.43,1247.17,1265.19,1267.81,1349.29,1415.3,1413.47,1416.64,1392.1,1404.4,1410.79,1398.92,1403.79,1392.77,1392.77,1434.97,1457.98,1473.45,1474.06,1514.49,1564.06,1589.82,1582.82,1503.65,1487.52,1489.65,1540.07,1559.31,1514.43,1535.14,1518.51,1530.02,1530.02,1522.29,1545.31,1606.2,1611.56,1645.17,1640.18,1678.54,1612.11,1643.53,1675.68,1675.68,1669.59,1655.1,1692.24,1677.02,1670.81,1678.24,1710.75,1709.96,1744.31,1725.37,1755.02,1696.44,1727.5,1758.07,1767.02,1792.11,1811.11,1842.77,1788.45,1757.64,1812.93,1783.77,1836.99,1849.71,1857.08,1850.57,1904.94,1882.17,1895.2,1865.42,1861.89,1795.82,1773.05,1763.49,1790.28,1791.68,1814.7,1828.34,1879.49,1810.92,1810.92,1816.1,1841.37,1863.96,2039.28,2104.8,2050.12,2250.46,2189.93,2191.39,2217.09,2192.18,2107.96,2102.97,2100.47,2063.03,2063.94,2066.19,2046.64,2037.08,1996.71,2008.95,2030.14,2059.31,2060.47,2042.93,2048.53,2103.88,2100.96,1976.8,2172.09,2095.54,2139.39,2156.56,2127.21,2126.66,2086.59,2072.22,2096.52,2156.44,2204.66,2271.16,2350.38,2292.47,2250.82,2207.71,2143.1,2185.97,2165.33,2127.82,2182.38,2143.22,2163.07,2070.27,2085.37,2086.53,2073.44,2158.2,2111.92,2071.61,2301.55,2344.6,2420.96,2420.96,2453.78,2350.99,2323.53,2317.68,2320.24,2376.32,2442.46,2474.06,2514.74,2474.55,2191.75,2069.24,2078.31,1985.26,2008.77,2072.59,2079.22,2127.15,2132.63,2132.63,2144.26,2127.57,2130.37,2107.54,2116.79,2091.22,2093.35,2091.71,2024.6,2100.66,2144.74,2159.36,2069.72,2088.78,2141.7,2141.7,2025.33,2002.19,1982.04,1948.91,1978.14,2026.49,2029.23,2013.94,2017.42,2016.26,1950.61,1875.84,1890.82,2027.28,2094.39,2073.07,2087.2,2016.62,1980.09,1980.09,2024.97,2030.87,2033.8,2025.64,2011.57,1982.04,2023.57,1958.96,1945.87,1941.42,1911.09,1933.56,2026.37,2012.42,2105.41,2086.1,2079.95,2045.85,1961.76,1978.57,1956.58,1923.82,1947.63,1890.82,1963.89,1938.19,1941.36,1884.18,1830.96,1786.69,1884.73,1908.96,1915.42,1915.42,1914.69,2033.67,2135.12,2161.19,2262.51,2312.45,2318.72,2415.78,2426.44,2475.58,2433.5,2448.97,2573.68,2557.18,2574.35,2546.58,2434.72,2468.94,2541.89,2565.34,2536.23,2602.36,2590.67,2512.24,2618.44,2608.88,2553.28,2538,2678.05,2589.15,2561.87,2503.17,2543.9,2524.48,2521.86,2521.86,2569.78,2568.87,2597.61,2720.56,2800.94,2932.47,2918.22,2550.91,2348.86,2415.05,2388.02,2265.86,2347.89,2326.57,2398.86,2293.93,2392.52,2504.87,2504.87,2387.83,2314.88,2326.57,2307.33,2222.75,2267.99,2300.27,2249.06,2194.92,2194.92,2276.82,2257.82,2366.89,2442.52,2435.57,2338.63,2369.44,2400.93,2280.17,2258.13,2302.76,2353.55,2416.33,2389.9,2325.66,2333.58,2319.51,2255.02,2361.71,2370.48,2388.44,2546.34,2547.07,2561.02,2604.8,2572.16,2533.67,2533.49,2544.27,2393.07,2389.66,2313.97,2207.28,2216.72,2243.64,2184.63,2172.33,2165.33,2262.45,2245.71,2255.15,2251.13,2236.27,2174.89,2179.39,2179.39,2244.31,2218.85,2197.24,2204.3,2099.14,2065.95,2067.41,2114.85,2177.63,2208.38,2219.83,2161.67,2133.48,2148.4,2128.67,2162.34,2138.53,2092.56,2162.59,2207.47,2288.45,2292.72,2193.03,2201.56,2160.09,2175.8,2108.45,2096.76,2001.89,2037.45,2036.11,2057,1968.33,1958.84,2004.45,2084.58,2142.31,2100.84,1985.63,1962.18,2022.47,1981.98,1775.24,1788.39,1945.44,2021.56,2102.18,2218.73,2113.08,2030.2,2080.14,2155.95,2110.89,1853.67,1909.33,1833.39,1832.05,1832.05,1901.96,1974.79,2081.72],"삼성전자":[100,98.74,98.23,99.94,101.32,102.34,101.77,100.17,100.97,101.6,100.57,102.52,102.63,103.6,103.2,103.43,101.89,102.8,102.86,102.23,103.03,103.03,103.2,104.29,103.37,101.66,103.49,106.4,106.46,109.43,110.92,107.09,104.8,105.66,105.6,107.15,106.35,108.81,109.09,112.64,114.07,114.07,114.07,112.81,111.84,112.52,112.81,113.09,110.98,109.78,109.78,109.66,108.52,107.43,107.83,108.69,108.23,110.52,111.32,112.35,112.01,109.26,108.81,109.89,109.89,113.55,113.26,114.58,114.92,114.92,114.92,114.87,116.07,118.24,118.35,119.61,121.21,119.78,121.67,121.38,119.5,118.64,117.78,118.58,119.44,120.01,117.78,118.47,120.3,120.47,119.61,118.93,119.9,118.93,119.78,121.27,120.13,118.81,118.64,116.92,115.15,116.52,117.9,122.07,122.36,125.33,127.56,127.56,128.36,128.36,130.13,130.13,134.42,134.42,130.36,130.07,130.99,131.79,132.59,132.48,131.33,127.84,128.93,128.42,128.3,130.59,131.73,130.42,127.62,127.79,127.73,131.39,131.33,131.33,129.5,129.1,131.79,129.73,129.79,129.67,130.59,130.3,133.1,137.62,135.73,137.11,136.13,138.02,138.08,136.36,137.05,135.91,134.99,134.36,136.02,137.39,136.82,139.11,140.08,142.6,144.54,144.31,144.77,145.34,145.05,146.37,146.03,145.4,142.94,142.48,142.37,136.54,137.79,138.94,140.08,136.59,136.36,136.02,136.42,132.3,131.22,127.56,128.64,128.64,132.08,134.48,134.08,133.91,134.36,135.73,135.85,134.42,131.79,131.73,132.08,132.42,132.88,131.62,133.68,134.36,137.56,140.31,142.37,141.8,141.85,143.8,144.08,150.03,149,149.29,150.94,150.94,153.29,153.29,147.74,146.54,146.6,146.6,146.6,146.6,146.6,146.6,146.6,150.94,156.2,156.66,154.37,154.15,156.66,156.55,151.46,153.92,155.23,154.49,154.09,149.8,151.74,154.49,157.46,163.58,163.12,161.18,161.18,160.38,162.26,161.06,161.23,161.18,159.86,158.2,159.46,159.58,157.8,158.03,159.98,158.09,158.55,150.49,152.32,150.37,145.23,145.34,146.77,146.54,143,145.05,148.66,148.03,148.94,146.71,145.97,144.71,146.37,147.4,147.4,140.48,142.08,142.08,137.79,141.11,145.68,145.68,145.85,147.57,146.03,149,148.71,144.08,139.62,137.91,137.79,138.77,142.94,141.85,142.65,140.99,137.91,140.54,141.05,143.68,145.17,146.43,142.37,142.65,142.42,136.36,136.99,135.56,130.93,131.5,127.79,130.7,135.91,140.08,140.08,140.08,138.31,135.51,135.16,133.68,134.99,135.45,135.45,134.53,134.53,131.56,129.22,134.42,138.99,140.65,142.2,142.2,147.68,147.97,147.34,146.2,145.05,146.37,145.97,148.03,142.14,143.74,142.88,139.22,140.19,140.71,138.77,137.56,134.13,139.34,138.36,140.65,139.74,139.68,140.08,142.37,143.91,142.88,146.83,150.89,147.57,148.37,144.25,144.08,149.06,151.52,151.52,151.52,151.52,151.52,148.37,148.37,150.37,145.51,147.51,146.66,143.22,140.65,142.51,141.22,141.51,142.94,142.94,148.08,146.94,150.66,149.51,146.66,141.51,144.94,146.66,146.08,146.66,146.66,144.65,141.94,142.65,141.22,141.22,137.79,136.22,133.22,134.36,134.36,134.51,135.08,133.36,134.36,137.08,133.79,133.36,130.22,131.93,132.22,131.36,128.36,130.36,132.36,131.5,130.07,132.93,131.65,131.07,133.08,134.08,135.65,132.93,131.93,131.93,134.08,134.08,132.93,132.22,133.08,130.22,130.79,130.93,133.5,133.79,134.08,129.79,128.79,129.07,129.07,126.5,126.07,125.36,128.07,131.79,132.08,131.93,132.36,133.08,133.79,136.22,138.51,135.65,136.22,133.22,131.79,128.36,130.07,128.79,127.36,125.93,131.07,129.07,130.07,131.93,135.08,135.51,135.51,135.51,135.51,135.79,132.79,132.5,130.65,130.65,127.79,127.79,128.5,128.5,129.5,123.21,125.79,125.21,124.64,126.21,125.93,125.5,124.5,123.07,121.64,117.21,117.21,118.35,121.07,121.21,120.5,126.21,125.21,125.07,125.79,125.93,126.64,129.22,127.22,126.07,126.5,125.79,124.79,122.36,120.35,121.36,121.21,121.78,123.07,123.36,123.36,119.64,123.64,120.5,118.5,115.78,117.07,114.92,115.07,115.64,114.35,111.35,111.92,111.21,111.78,110.49,110.49,110.92,110.92,109.63,109.35,110.63,110.63,110.78,107.49,107.06,110.78,108.92,113.21,113.78,115.78,114.49,117.5,118.5,119.93,120.93,122.21,120.5,120.07,123.07,127.93,128.79,130.07,132.65,131.93,132.5,132.5,132.5,132.5,132.08,128.07,128.64,131.65,132.08,135.79,131.65,132.08,131.36,134.08,134.22,134.79,135.36,133.65,133.65,128.93,128.93,128.22,126.5,125.79,127.07,125.21,124.79,127.64,125.36,125.36,126.36,124.93,125.5,125.93,131.07,133.08,130.07,129.36,129.65,128.22,127.64,128.79,130.79,133.22,134.22,133.93,133.36,133.36,133.5,132.22,133.93,134.51,135.08,134.51,130.36,129.5,129.65,129.22,127.93,127.64,128.22,131.93,131.07,131.07,131.22,129.5,129.5,128.22,126.5,121.36,122.64,121.93,121.93,121.64,118.78,117.78,120.07,123.36,124.36,125.36,122.07,121.93,121.64,119.5,121.64,121.5,125.21,124.21,125.5,125.5,126.36,128.07,128.22,127.5,125.07,125.79,125.5,126.79,129.65,130.07,130.65,130.07,130.36,130.65,132.93,134.36,133.22,132.22,129.79,131.5,130.5,126.93,128.93,130.22,132.08,132.36,132.79,133.93,131.65,131.79,133.79,134.93,135.22,132.65,134.93,134.79,131.79,133.08,129.65,129.22,128.5,125.64,124.36,123.5,121.93,123.36,124.93,122.93,124.93,124.93,125.5,124.64,127.07,127.22,125.93,125.64,124.64,125.93,126.21,124.07,125.79,125.21,123.64,126.07,130.65,132.36,134.08,134.36,134.79,134.79,134.79,134.65,134.08,136.36,140.51,140.65,140.94,141.51,139.79,140.65,138.36,140.22,139.65,136.08,136.08,137.22,136.51,139.79,139.79,138.79,140.51,142.94,143.22,144.94,144.37,142.65,143.8,146.37,146.37,144.94,145.51,146.66,146.08,144.08,144.08,146.37,149.51,150.66,152.37,151.23,148.94,147.51,150.37,150.09,150.94,153.52,152.94,152.94,148.66,145.8,147.51,148.08,148.08,149.23,146.66,143.8,144.08,142.65,141.37,141.51,144.08,146.37,147.23,148.37,152.37,156.38,156.38,162.09,160.95,160.09,160.09,158.66,157.23,157.23,158.38,161.52,159.52,159.52,157.8,158.66,158.66,159.52,162.38,167.52,170.1,171.53,171.53,168.67,173.53,175.24,178.39,175.53,178.1,173.81,173.81,173.81,168.1,168.95,163.52,161.23,163.52,168.38,170.1,174.67,172.67,170.67,171.24,172.96,173.53,176.67,175.81,170.95,172.1,171.53,169.24,162.38,165.52,161.52,159.81,154.95,157.23,158.38,164.09,165.24,161.52,161.52,156.09,148.94,148.94,142.8,139.79,135.22,130.36,122.78,129.79,121.5,134.22,139.08,136.65,138.08,136.79,136.51,130.93,133.79,134.36,139.22,141.8,138.94,140.37,140.79,138.08,140.08,140.08,140.08,146.94,143.22,140.79,142.51,142.51,141.08,142.51,143.22,142.94,142.94,142.94,138.65,138.65,140.65,139.51,139.51,138.36,136.94,138.79,137.22,136.79,139.51,143.8,142.94,142.8,139.37,139.65,140.79,142.65,144.08,144.94,146.37,146.94,155.8,156.09,158.66,156.95,158.66,158.38,155.23,149.51,142.65,148.94,149.23,149.51,151.23,148.66,146.94,151.23,148.37,152.37,149.8,150.94,150.37,151.23,153.23,157.23,152.66,151.52,150.94,150.66,152.66,153.8,156.38,153.8,155.52,154.95,158.09,156.38,154.66,154.95,158.95,167.52,168.67,168.67,165.52,162.38,163.81,162.66,165.81,164.38,165.24,166.38,168.67,167.81,165.81,165.81,166.95,165.24,158.38,159.81,160.38,161.23,161.23,158.95,158.38,154.37,154.95,155.52,161.23,158.95,161.52,167.81,166.95,169.24,168.67,172.67,174.39,174.39,170.1,169.53,169.24,166.38,167.52,165.24,165.52,166.38,166.38,166.38,166.38,166.38,167.81,168.67,171.24,170.67,170.67,172.67,174.1,174.1,171.53,170.1,171.53,174.1,174.1,171.81,172.1,172.67,170.95,168.67,166.09,161.81,164.09,168.1,167.24,172.38,171.81,172.1,172.1,175.24,174.39,180.67,189.54,187.82,185.25,184.68,184.96,192.97,193.54,190.39,194.4,194.97,190.68,193.83,198.68,199.26,204.4,208.4,204.97,211.26,208.4,209.83,210.98,210.98,210.98,209.55,208.69,208.69,206.69,211.26,222.41,222.41,224.99,223.84,231.56,231.56,237.28,239.85,234.99,236.99,253.86,260.15,259.01,256.43,256.43,251.57,243,248.71,249.29,251.86,248.14,255.57,247.86,244.71,239.28,234.42,237.28,241.28,241.85,235.85,238.71,237.28,236.42,233.28,233.28,233.28,240.71,242.71,237.85,234.71,236.13,234.99,234.42,234.42,243.85,235.85,235.85,238.99,240.14,235.56,234.71,234.42,232.7,231.28,234.42,236.71,233.85,236.71,235.28,236.99,234.13,234.42,233.85,231.56,232.13,232.99,233.28,234.99,232.7,236.99,242.42,244.14,245.85,244.71,242.14,238.99,237.85,240.14,240.14,240.42,239.85,238.14,239.85,236.13,235.56,236.71,238.71,236.99,234.71,233.56,232.99,233.56,236.13,236.13,235.28,234.13,237.85,232.13,228.7,224.41,228.99,227.56,227.56,227.56,227.27,228.99,227.84,228.42,228.13,227.56,228.99,230.13,230.42,230.99,236.71,234.99,234.13,234.13,231.85,231.56,231.56,230.13,231.28,233.85,231.28,230.13,228.42,228.7,228.99,232.13,233.28,234.13,231.56,230.7,228.99,228.7,229.85,232.13,230.99,228.42,226.99,227.84,228.13,227.27,230.42,228.13,225.84,225.84,224.41,227.84,226.7,225.27,224.41,226.42,225.84,224.41,226.7,232.7,236.99,234.71,232.99,232.99,229.27,224.41,220.13,212.69,212.69,212.12,211.26,208.98,207.83,209.55,216.12,216.41,213.26,212.41,213.26,219.27,219.55,217.27,218.98,220.98,217.55,218.12,215.27,215.27,218.12,218.98,220.13,217.55,220.7,220.7,220.7,220.7,221.27,220.98,222.13,218.12,211.84,211.84,209.26,209.26,206.4,203.83,204.69,204.4,204.4,197.26,196.68,198.4,200.4,200.69,201.83,200.97,200.69,201.26,200.69,203.26,200.4,202.12,199.54,199.83,204.4,201.26,201.83,200.69,201.83,201.54,200.69,199.83,201.83,204.12,203.83,202.12,200.69,203.54,214.12,215.27,213.84,210.69,206.69,206.69,203.83,212.69,216.7,216.12,218.12,221.27,221.27,223.56,219.84,219.55,220.13,221.84,222.41,222.98,220.41,223.27,226.99,228.42,230.13,229.27,229.56,225.27,223.84,223.84,223.84,224.99,221.27,219.84,223.84,222.98,225.56,225.56,222.7,220.98,221.56,220.13,218.12,218.7,216.12,214.69,211.55,211.55,203.83,209.55,209.55,209.55,209.55,209.55,211.55,208.69,208.69,208.69,215.55,214.12,210.69,210.69,213.84,214.41,212.41,212.41,212.41,212.41,204.4,205.55,205.55,205.55,204.97,208.4,208.4,200.4,198.68,198.68,198.68,200.11,200.69,200.69,201.26,201.26,202.12,199.83,200.97,201.54,199.54,199.54,199.26,200.69,199.83,198.97,197.54,198.11,197.83,195.83,194.4,193.83,194.11,191.54,196.4,192.97,190.39,190.68,192.4,192.68,193.54,191.54,189.54,188.97,185.82,185.25,192.68,192.4,192.97,194.11,194.11,190.11,190.11,187.82,187.82,185.53,190.11,189.54,193.25,194.68,192.97,194.4,194.11,190.11,189.82,188.39,190.11,193.54,192.68,192.68,190.68,190.97,190.97,187.25,186.68,186.39,182.39,177.53,176.96,173.53,174.1,170.95,167.81,167.24,164.67,164.09,166.95,168.1,169.81,165.81,162.95,160.66,163.24,163.52,161.23,166.38,167.81,168.1,166.09,165.81,164.38,171.53,176.96,174.1,172.96,176.67,175.24,174.67,176.39,176.67,176.96,175.53,175.24,176.39,175.24,175.81,175.81,173.81,171.53,168.95,171.24,172.1,172.1,174.39,172.67,175.81,174.1,171.53,168.95,168.67,170.67,171.53,167.52,168.1,170.67,166.95,164.38,163.24,163.24,160.09,158.95,158.95,158.95,166.09,162.38,160.09,160.66,161.23,159.52,158.09,155.52,155.8,154.09,154.95,151.23,150.37,151.8,151.8,157.8,160.09,160.95,160.66,160.66,158.38,159.52,157.8,160.95,161.81,161.52,159.52,158.66,159.81,164.38,164.95,169.81,170.1,163.81,169.81,171.53,170.38,169.24,169.81,172.1,176.67,177.24,172.67,179.82,176.96,178.39,179.25,175.53,176.67,175.53,173.24,174.39,175.53,174.39,171.81,173.24,177.82,178.96,172.67,172.38,169.24,168.38,169.24,172.67,170.1,170.67,172.96,169.53,170.1,170.1,167.52,165.81,168.95,166.09,165.52,166.09,161.81,158.09,158.09,158.66,158.38,165.24,166.38,168.67,173.53,172.67,172.96,172.96,173.81,174.67,174.39,172.67,175.81,176.67,176.67,176.67,180.96,182.39,184.68,180.96,175.53,174.39,181.53,181.53,176.1,177.24,180.39,180.96,179.82,179.82,180.67,177.82,182.1,178.96,179.25,177.53,174.67,177.24,175.24,172.96,173.24,173.24,173.81,172.96,175.81,173.53,172.38,171.81,170.1,171.53,168.67,170.95,171.24,175.24,172.1,172.38,174.67,178.1,180.1,177.53,179.82,179.25,180.67,182.96,180.39,181.82,182.68,178.1,185.82,187.82,188.39,188.68,188.97,186.11,186.68,187.54,187.25,186.68,187.82,186.39,181.82,183.25,184.68,187.25,187.25,187.82,186.96,186.11,186.11,188.39,186.68,184.68,183.53,183.25,184.39,186.96,185.82,189.25,195.54,195.83,195.54,195.83,196.68,200.97,200.97,206.69,204.12,202.69,206.4,204.97,204.97,202.97,202.69,205.83,202.97,205.83,205.55,204.4,205.26,203.54,204.12,201.54,203.83,204.69,206.98,207.55,207.83,206.98,206.4,208.69,208.69,205.83,204.69,199.83,198.68,204.4,205.55,205.55,209.83,209.55,205.83,204.97,202.97,200.97,201.26,200.11,199.54,204.97,201.83,199.54,203.26,199.83,196.68,195.25,195.83,193.25,196.97,194.4,192.97,192.4,192.4,191.54,190.68,189.54,190.39,190.39,191.82,194.97,191.82,190.97,190.97,191.82,191.25,202.97,203.54,202.12,200.11,201.26,200.97,202.4,201.54,202.69,204.97,205.83,200.69,199.54,198.97,196.97,196.68,198.4,196.11,195.54,195.54,195.54,195.54,195.54,192.97,190.68,188.68,188.68,189.82,194.97,196.97,194.4,192.4,198.4,201.54,198.68,196.68,195.54,195.83,194.4,190.68,192.4,192.4,191.25,196.11,199.26,198.97,202.69,202.69,199.83,200.97,201.54,201.26,202.4,206.4,208.12,207.26,207.83,208.12,208.12,206.98,204.97,203.83,207.83,207.83,208.12,205.83,207.55,203.54,204.97,204.4,207.55,208.69,210.12,208.12,208.98,209.55,208.4,209.83,213.84,214.41,216.98,216.98,218.98,222.98,224.41,224.41,227.56,220.13,218.98,218.98,218.7,213.55,210.41,209.26,208.98,211.26,207.55,202.97,204.97,213.55,214.69,214.98,211.55,211.84,209.83,212.69,212.41,207.83,210.41,214.98,212.41,212.69,214.41,211.84,211.84,211.84,214.98,211.55,209.26,208.12,210.98,209.55,208.69,208.98,208.4,208.12,208.4,209.26,209.83,209.83,214.12,210.69,208.4,206.4,209.55,206.98,209.55,211.84,212.41,206.69,208.12,208.12,219.84,226.7,225.56,223.56,228.42,228.13,230.99,235.56,234.42,243,240.42,243.85,241.57,241.57,238.99,238.99,240.42,239.28,234.99,228.7,225.56,227.56,221.84,217.55,215.84,224.7,218.12,219.27,219.27,221.56,221.56,222.98,221.84,221.84,232.42,232.42,227.84,226.42,224.13,223.84,223.84,223.56,221.27,225.56,224.13,222.13,223.84,216.98,220.7,221.84,214.98,210.12,210.12,216.41,215.27,221.27,221.27,220.98,216.41,214.98,218.7,224.7,227.56,223.27,228.13,232.13,233.28,228.7,230.42,230.99,232.42,233.28,232.99,233.85,233.85,233.85,241.85,249,249.86,251,251,250.43,241.28,247.86,250.71,247.86,248.43,241.28,237.28,239.85,234.42,229.85,231.28,232.13,231.56,239.85,237.56,227.56,204.12,207.26,213.55,209.83,213.55,215.84,217.55,220.7,220.7,229.27,223.84,225.56,223.84,223.84,222.13,217.55,216.7,218.41,211.55,212.41,212.69,207.26,200.11,197.26,196.97,192.97,189.25,185.53,189.54,184.11,184.11,184.11,184.11,180.39,180.1,178.96,180.67,177.82,184.96,183.53,175.81,175.81,175.24,175.24,173.24,174.39,172.38,172.38,168.38,169.53,169.53,174.39,170.1,170.67,169.24,168.67,164.95,168.95,161.81,159.81,166.09,170.38,168.95,169.24,166.67,167.81,164.67,163.81,163.81,162.95,157.23,151.52,144.65,142.65,152.94,162.09,160.95,158.09,161.23,160.09,165.52,166.67,160.95,158.66,154.95,153.23,153.23,151.8,153.52,154.66,152.66,154.37,154.37,159.81,160.38,158.95,154.95,156.95,151.8,151.52,152.94,155.52,155.52,153.23,153.52,152.09,152.09,152.66,155.52,159.81,158.38,163.81,160.38,158.09,154.66,154.09,153.52,155.23,153.52,152.66,152.94,155.23,153.52,153.52,153.52,153.52,153.52,153.52,149.8,145.8,150.66,151.23,154.37,153.52,158.95,159.23,159.52,159.52,160.09,160.09,162.66,167.81,166.95,166.38,163.81,163.52,161.81,160.95,155.8,155.8,155.8,154.37,155.23,153.52,153.52,153.23,156.95,156.38,156.38,164.67,164.67,167.24,172.1,176.39,172.96,170.95,175.53,176.67,172.1,165.24,168.1,168.1,164.67,160.38,152.09,152.94,151.52,161.23,157.8,160.66,161.81,156.38,157.52,158.09,158.38,157.23,159.23,159.23,159.23,159.52,159.52,158.66,158.66,155.23,155.23,155.23,156.09,156.09,156.66,164.67,162.66,164.09,163.81,162.38,159.52,159.81,159.23,156.38,154.95,156.38,154.09,159.81,160.38,160.66,162.38,162.38,165.24,168.95,168.95,170.95,169.24,171.24,170.1,166.67,163.52,166.09,170.95,169.24,170.1,165.81,172.96,175.24,172.1,173.81,170.95,172.1,173.81,182.39,180.96,176.39,175.53,172.67,174.39,178.96,178.67,182.1,184.96,190.68,191.82,193.83,188.68,189.82,188.68,188.39,201.26,201.83,207.55,204.12,196.97,199.26,199.83,196.68,201.54,205.26,202.97,203.26,205.55,204.69,204.69,200.11,200.11,201.54,201.83,204.12,204.4,200.97,201.83,198.97,199.26,193.25,197.54,199.54,200.4,198.68,200.4,204.4,207.55,209.83,215.55,218.7,226.99,223.56,229.56,229.56,238.71,242.14,244.14,246.14,238.14,240.71,239.85,245.85,256.58,256.58,256.58,256.58,256.58,256.58,269.87,266.72,261.86,271.58,279.3,279.87,280.45,278.73,281.88,275.87,282.45,291.6,284.45,287.31,297.6,307.32,317.61,299.89,287.59,283.59,279.87,287.59,295.88,294.74,293.88,277.87,287.59,279.59,275.87,287.59,271.01,276.44,283.88,293.88,295.88,287.31,288.16,295.6,298.74,300.46,309.89,313.04,309.89,308.75,306.75,311.32,299.6,293.88,308.46,307.6,303.89,315.89,318.75,317.61,317.61,334.48,341.62,342.77,342.77,367.35,394.8,397.08,403.09,396.8,397.37,396.8,393.37,401.09,411.38,425.67,426.82,415.09,427.39,435.39,434.82,434.82,455.97,464.27,459.41,458.83,429.96,478.85,483.42,455.4,453.4,475.7,473.99,479.7,510.58,518.01,518.01,518.01,518.01,543.17,543.45,551.74,571.76,581.76,623.21,618.93,618.93,557.75,492.28,547.74,538.02,496,537.16,543.17,537.16,524.59,539.45,554.32,596.05,573.18,570.04,532.59,542.31,540.31,514.87,514.87,504,477.99,542.17,510.01,532.3,552.03,561.75,601.77,583.19,588.91,574.61,590.34,603.2,621.78,617.5,613.21,626.07,621.78,641.8,627.5,641.8,634.65,646.08,630.36,630.36,664.67,664.67,760.43,776.16,767.58,816.18,797.6,811.89,846.2,773.3,803.32,787.59,789.02,856.2,836.19,836.19,854.77,877.64,856.2,906.23,997.71,1030.59,1030.59,1004.86,940.54,844.77,920.53,864.78,854.77,921.96,963.41,980.56,990.57,1036.31,1012.01,1010.58,886.22,973.41,1024.87,970.55,923.38,954.83,899.09,817.61,884.79,909.09,846.2,793.31,794.74,814.75,727.56,751.86,799.03,728.99,728.99,697.54,740.42,744.71,771.87,713.26,726.13,628.93,596.05,591.77,750.43,684.68,686.11,703.26,658.95,660.38,657.52,684.68,730.42,766.15,784.73,784.73,767.58,707.55,774.73,804.75,734.71,734.71,747.57,760.43,734.71,743.28,746.14,716.12,714.69,730.42,771.87,770.44,770.44,769.01,741.85,711.84,710.41,724.7,721.84,746.14,783.3,790.45,816.18,816.18,816.18,771.87,779.02,767.58,789.02,789.02,789.02,777.59,767.58,749,749,716.12,663.24,663.24,600.34,616.07,623.21,604.63,638.94,613.21,616.07,608.92,634.65,691.82,663.24,643.22,654.66,627.5,623.21,576.04,539.45,542.88,568.61,588.91,594.63,588.91,562.61,544.03,556.6,562.89,523.44,507.43,541.45,487.99,489.71,512.01,548.03,552.32],"엔비디아":[null,100,103.88,105.59,107.48,105.69,103.81,101.29,103.08,109.04,111.6,113.52,114.9,118.9,119.65,121.1,124.12,124.12,132.64,123.52,125.98,120.68,120.68,115.33,118.02,115.03,116.56,121.29,120.37,118.89,116.95,116.94,116.94,114.31,116.39,118.89,117.59,118.81,121.35,121.87,123.97,126.37,124.39,123.44,128.83,130.46,129.32,132.63,134.69,134.1,131.58,128.46,122.53,122.98,123.23,121.25,121.23,121.23,125.57,125.22,113.61,114.71,118.04,114.73,116.21,111.93,111.28,110.42,111.63,111.43,111.41,112.06,115.15,115.07,115.94,117.37,119.92,123.74,119.74,122.18,121.07,121.5,122.39,121.75,121.36,123.69,123.15,122.53,113.94,113.09,113.92,113.43,110.54,110.93,110.02,107.96,107.96,112.19,112.26,112.7,114.48,114.96,116.39,118.42,117.6,119.43,117.92,120.57,116.99,117.86,117.41,117.42,116.19,116.38,137.13,143.02,144.59,151.85,154.67,144.4,150.45,153.76,157.04,154.92,156.66,156.31,160.36,160.36,163.79,163.2,163.21,162.4,167.34,166.58,168.59,180.83,169.14,169.55,171.17,171.53,172.27,171.42,177.86,177.6,180.29,179.05,173.92,172.02,165.72,171.57,165.83,163.44,157.52,157.52,161.73,162.22,165.92,173.77,176.24,183.73,181.61,186.49,185.7,187.63,186.66,189.37,190.05,187.85,186.94,189.1,182.86,185.86,183.73,185.97,185.86,188.22,189.04,194.86,192.54,194.58,186.25,176.33,190.39,188.78,186.72,182.56,182.59,179.93,183.78,187.45,186.76,185.2,186.51,186.21,187.31,191.57,192.72,192.72,187.57,187.46,188.33,185.06,191.07,191.76,192.62,191.52,203.63,212.04,211.81,210.11,204.36,202.37,193.33,194.41,198.68,198.62,202.11,202.37,202.79,204.49,204.38,204.97,209.6,213.6,215.87,215.98,220,223.78,223.57,223.38,223.63,222.61,222.3,224.62,218.95,221.24,228.22,230.46,233.82,234.26,232.83,235.94,237,239.72,236.47,232.13,244.36,240.4,242.15,237.4,239.24,238.96,242.04,244.26,243,243,245.29,242.1,238.22,222.07,226.92,223.49,211.03,212.26,213.97,217.06,216.5,220.08,215.76,210.49,210.82,216.57,223.74,221.72,222.5,221.47,220.77,220.77,223.22,222.92,223.18,218.77,225.38,240.21,241.48,243.53,250.99,250.92,252.89,253.34,252.1,252.1,248.85,254.06,253.75,260.16,264.21,270.11,266.59,267.21,275.1,279.08,274.41,277.9,271.91,264.01,241.61,255.04,258.68,245.92,262.39,257.81,263.01,272.95,278.69,275.68,275.68,281.61,273.05,273.77,278.04,278.78,278.19,273.6,262.53,267.43,266.42,273.78,273.42,272.67,277.37,282.37,280.06,281.22,281.9,283.19,272.47,282.17,281.02,273.43,263.39,276.4,254.97,250.25,261.83,261.83,249.92,254.78,255.78,250.29,242.23,243.54,257.67,255.78,265.23,261.73,261.72,268.56,267.24,258.95,258.58,253.11,250.08,244.95,254.63,255.88,254.27,256.8,255.86,263.41,270.28,281.15,283.1,289.18,294.1,287.77,288.71,277.63,278.13,280.06,278.06,276.13,274.39,279.86,280.03,281.83,281.83,281.05,286.03,285.12,291.26,299.43,299.68,299.77,297.23,296.53,294.65,296.87,296.66,301.76,299.9,299.71,294.14,296.56,290.68,283.72,270.34,273.59,266.5,272.31,267.83,273.87,267.77,267.77,274.43,279.63,281.8,286.32,279.85,284.04,281.88,280.61,286.82,284.57,284.94,283.65,281.98,281.19,284.76,288.12,284.93,276.01,276.83,278.65,283.35,285.02,287.2,290.5,292.17,289.95,288.06,289.56,295.57,292.91,291.06,276.79,280.2,286.4,297.14,301.68,307.77,311.93,310.21,314.86,314.09,317.33,317.33,320.75,314.78,308.33,307.36,310.6,308.42,303.22,306.77,312.53,309.7,306.41,307.5,301.05,297.85,300.4,303.46,301.77,302.32,317.72,327.15,323.89,324.17,315.76,305.1,300.47,300.21,277.77,265.83,278.73,266.12,277.93,274.8,270.81,259.1,261.41,249.93,225.45,234.98,224.18,209.86,229.51,238.36,246.59,242.98,239.42,238.62,241.71,232.89,232.53,214.29,225.34,222.94,228.82,185.9,163.6,168.55,163.61,163.61,163.93,173.04,173.8,180.97,177.91,184.77,192.24,177.63,177.63,178.96,166.89,171.69,167.54,168.34,168.33,165.57,162.33,166.13,156.6,152.74,146.49,143.67,143.67,150.48,148.3,151.1,150.93,154.01,144.7,153.97,162.13,158.09,161.2,164.19,168.26,170.08,169.44,168.28,171.53,177.42,177.42,168.2,168.78,178.45,181.06,156.03,148.78,155.33,162.52,163.63,168.66,169.53,172.98,166.67,167.52,165.57,170.91,172.84,174.71,177.89,177.89,177.09,179.25,176.11,179.98,179.41,177.61,175.7,174.4,176.88,177.25,176.96,171.91,168.75,170.31,182.18,183.74,190.64,187.18,191.98,191.01,198.65,197.17,207.96,200.68,196.47,199.97,199.55,200.4,203.01,206.08,206.9,213.25,212.84,215.88,216.83,213.97,217.18,216.55,214.82,208.82,212.79,211.75,210.63,210.63,213.08,215.57,216.13,211.32,201.35,202.75,204.64,204.04,207.11,206.91,203.34,195.72,196.63,192.41,190.86,179.14,183.2,180.42,181.11,176.97,171.57,175.31,172.07,166.56,164.1,164.1,162.05,158.67,157.28,153.15,151.25,161.67,159.73,162.56,164.5,167.81,170.44,165.29,167.62,163.53,163.97,172.84,173.11,174.22,171.58,172.59,171.26,180.06,184.54,185.68,187.87,183.41,184,184,181.15,177.74,177.85,180.96,187.99,189.5,189.11,188.9,191.87,192.4,190.44,193.69,198.6,201.99,196.02,197.93,197.65,198.36,190.75,186.46,182.24,170.48,172.24,173.99,178.93,174.31,171.23,176.43,169.67,168.2,180.4,193.08,189.79,193.59,193.87,183.65,187.05,182.93,182.27,188.81,189.38,189.38,185.61,190.8,203.21,201.98,204.07,207.1,208.4,208.33,205.7,203.74,204.71,203.48,200.05,195.24,197.67,195.06,201.5,200.5,194.19,196.8,196.72,195.64,204.99,205.73,208.4,200.37,204.31,206.93,210.28,210.89,222.01,219.57,219.66,215.36,221.61,221.15,220.57,222.57,231.25,233.79,229.42,229.51,227.27,229.04,237.99,236.98,234.74,235.55,234.91,235.36,236.98,235.81,237.18,230.85,240,235.15,238.76,237.63,238.43,250.1,245.34,246.74,246.74,245.04,236.57,234.78,236.77,236,239.88,239.88,241.92,245.72,253.33,253.24,254.55,258.1,259.48,266.21,270.63,270.01,269.78,269.78,270.42,267.8,262.66,266.03,271.24,266.9,268.02,271.26,271.77,274.75,276.22,284.88,279.57,277.64,281.44,281.83,281.83,280.32,282.77,285.88,283.19,271.57,280.35,277.6,277.91,267.3,271.71,279.4,283.5,287.45,284.44,297.31,302.87,308.13,306.14,327.63,327.63,335.3,355.79,349.01,332.47,308.97,296.27,302.6,285.59,305.34,312.53,300.61,321.66,308.98,300.78,277.49,295.17,278.65,244.56,272.29,222.05,245.64,229.3,240.78,232.62,240.46,281.72,277.69,290.83,285.73,300.27,298.02,274.81,288.83,275.76,303.45,292.85,301.81,297.29,297.29,305.09,321.03,317.51,333.18,330.49,324.53,304.7,323.52,321.1,327.41,335.87,329.41,337.43,330.45,319.71,329.33,332.1,336.68,344.68,353.31,364.75,352.85,351.84,363.17,383.98,395.72,398.21,405.65,396.85,408.2,408.2,394.25,385.54,383.81,401.38,398.25,399.11,396.59,396.45,403.39,398.19,409.09,423.6,397.8,403.96,414.87,410.11,417.68,416.87,418.82,430.83,427.36,417.66,429.17,414.02,416.05,429.52,430.98,434.7,434.7,444.96,446.43,462,475.25,473.91,454.6,469.28,462.51,458.33,461.35,475.33,467.09,472.07,458.1,461.03,471.29,461.98,473.28,480,480.03,497.92,507.76,510.42,512.63,506.48,504.92,490.67,517.37,517.49,522.96,557.92,554.47,548.94,549.06,573.59,575.25,576.6,577.64,571.09,594.58,604.84,625.03,648.8,588.6,570.83,570.83,538.75,575.01,556.78,550.12,582.13,587.5,565.95,563.64,551.24,566.07,571.52,548.28,558.42,582.19,589.49,598.11,611.89,615.69,590.72,616.96,621.21,631.5,625.83,622.4,643.35,644.35,637.43,631.77,624.6,610.41,617.09,611.63,604.23,614.6,594.29,605.85,571.03,588.99,566.83,568.94,588.78,623.82,640.36,658.54,616.43,577.5,606.81,608.56,601.33,611.2,607,607.29,607.81,591.87,594.23,585.99,598.52,598.52,599.72,606.06,605.54,612.53,605.81,613.15,615.34,603.73,584.77,586.65,588.5,601.87,604.21,598.87,603.34,600.2,602.93,600.49,588.32,587.62,587.62,583.38,585.34,594.49,590.39,593.04,606.21,570.47,603.46,600.42,616.01,609.82,611.95,596.96,581.55,581.55,589.04,604.44,627.13,620.12,617.44,607.59,584.18,590.21,587.44,598.62,613.08,611.89,617.94,614.63,652.97,645.03,667.69,689.69,676.6,676.6,693.28,674.1,670.62,675.03,649.21,639.55,655.69,601.81,620.21,625.97,606.27,579.07,559.42,563.55,524.28,566.21,563.86,587.61,581.39,596.55,601.07,603.34,575.35,580.93,596.33,591.1,571.76,566.89,580.63,585.56,582.1,603.65,624.61,624.61,632.56,626.86,639.62,647.46,651.22,687.8,709.08,690.88,729.78,719.62,694.71,686.09,694.65,671.58,690.34,699.97,695.61,690.86,693.04,678.78,670.97,649.01,653.86,656.78,669.86,645.14,646.98,622.2,617.99,644.12,640.61,633.84,636.1,660.83,677.98,706.03,707.64,710.01,700.42,734.63,734.63,735.53,758.77,767.43,794.95,796.79,789.46,785,788.02,806.12,814.87,804.45,805.44,843.74,842.91,833.34,854.12,861.83,868.54,860.64,903.79,905.68,904.58,914.05,926.49,926.49,936.05,921.28,900.07,906.74,927.64,915.77,897.3,857.72,821.3,849.28,841.7,877.78,886.11,884.48,872.54,868.65,881.99,889.18,881.81,893.16,896.1,916.86,933.27,921.02,917.81,901.57,890.85,900.17,912.97,902.2,879.95,861.05,895.33,941.37,993.01,985.55,1004.54,997.99,1023.67,1026.03,1012.32,1014.86,1012.82,1033.04,1033.04,1024.85,1010.24,1002.92,1016.53,1001.79,1005.86,1010.33,1005.86,990.39,954.8,960.81,992.24,1016.71,998.58,979.54,936.08,927.85,936.85,938.02,892.35,924.86,936.12,953.08,942.05,935.9,934.81,946.93,983.43,988.67,1004.95,1008.03,999.57,1026.21,1027.74,1047.64,1117.78,1105.75,1127.91,1156.22,1167.98,1193.94,1202.85,1347.7,1345.48,1393.06,1386.41,1332.23,1374.34,1374.34,1357.83,1365.88,1323.28,1432.45,1491.69,1445.16,1435.66,1477.63,1477.63,1424.67,1509.37,1477.72,1421.59,1452.84,1388.04,1358.37,1466.46,1439.28,1378.86,1365.65,1273.53,1281.49,1377.46,1283.75,1257.25,1253.54,1314.87,1329.56,1340.42,1340.42,1399.43,1371.26,1356.74,1337.98,1330.06,1362.17,1324.59,1248.34,1274.3,1232.2,1239.12,1257.98,1266.21,1201.81,1218.41,1218.41,1171.42,1133.61,1092.14,1057.05,1056.96,1009.56,1029.82,992.38,1032.9,1107.34,1114.21,1141.53,1083.01,1099.79,1118.28,1135.47,1207.69,1167.85,1083.05,1097.43,1198.19,1198.91,1108.29,1069.17,1069.17,1057.77,1012.41,1073.96,1092.46,1102.77,1061.71,1095.31,1072.43,1037.24,965.61,972.93,1040.77,1024.67,999.43,964.61,1038.91,1107.79,1120,1196.29,1209,1199.5,1159.25,1273.04,1252.32,1276.16,1295.92,1252.23,1233.96,1208,1237.31,1172.69,1103.76,1094.77,1045.52,991.16,972.48,1004.09,961.36,961.36,985.1,1003.87,971.49,912.74,882.53,900.03,849.66,832.79,894.61,838.76,883.35,886.47,919.57,852.19,844.54,766.53,795.7,752.06,731.49,800.72,780.73,822.02,765.99,774.4,754.96,764.18,730.54,767.67,807.28,850.7,850.7,844.41,828.49,886.01,846.58,849.56,855.9,843.32,816.19,767.62,707.61,716.16,747.41,705.53,718.15,718.15,749.17,739.85,733.75,774.49,762.87,722.76,702.86,685.54,656.78,656.78,676.72,684.23,717.15,716.25,685.22,682.06,685.77,695.17,712.81,728.14,768.43,805.29,816.28,783.22,769.88,747.68,804.52,813.3,821.39,833.96,837.81,854.4,868.97,858.75,804.66,772.69,818.41,811.4,846.08,860.69,853.77,829.17,848.98,807.19,770.33,776.98,778.84,810.08,735.33,714.57,699.51,682.6,630.28,617.16,617.16,608.93,620.19,632.67,650.63,655.96,593.83,593.69,584.69,596.86,605.18,595.86,599.71,568.05,566.01,552.99,561.36,575.96,552.63,548.97,565.83,595.46,597.35,593.78,546.12,527.76,523.96,520.07,540.87,507.72,537.61,541.19,544.99,551.45,563.75,569.77,599.71,583.2,595.86,625.62,610.38,612.46,597.81,606.94,640.18,646.74,660.35,623,712.27,738.36,736.91,753.69,719.5,708.97,696.85,692.69,725.29,747.04,747.04,735.78,715.75,707.25,765.31,774.9,763.19,751.16,722.98,729,776.44,768.84,792.99,817.28,799.28,766.63,749.4,735.06,727.42,746.23,693.68,687.67,687.67,638.6,634.75,660.4,660.89,660.89,647.37,667,645.11,671.97,706.75,719.46,723.62,746.68,764.23,764.23,800.54,785.85,758.17,806.74,867.97,871.23,873.85,895.51,920.97,866.57,883.53,947.11,981.75,954.21,953.71,1002.74,1004.18,1010.15,961.67,985.33,1038.82,1029.46,995,967.24,967.24,934.09,938.56,1070.16,1053.07,1062.79,1049.9,1026.48,1054.34,1080.38,1065.19,1053.16,1093.54,1059.85,1038.55,1038.6,1088.21,1095.67,1155.05,1163.37,1171.28,1184.8,1196.97,1229.67,1211.03,1199.82,1194.35,1220.31,1238.35,1256.17,1264.67,1241.51,1215.65,1222.7,1222.7,1247.21,1228.67,1198.19,1196.74,1210.08,1221.12,1251.19,1263.13,1225.73,1226.41,1222.93,1186.7,1219.04,1231.25,1254.9,1307.41,1275.75,1257.3,1246.44,1297,1318.3,1292.07,1306.27,1292.39,1281.63,1309.35,1321.11,1364.75,1432.58,1413.86,1409.88,1387.81,1381.03,1717.58,1761.27,1761.27,1813.95,1710.98,1798.53,1778.5,1771.44,1748.06,1694.74,1741.55,1753.31,1785.51,1855.15,1944.47,1928.91,1930.67,1930.67,1981.14,1946.64,1945.73,1908.83,1837.51,1893.77,1859.45,1846.11,1913.04,1918.06,1918.06,1913.71,1904.04,1922.13,1907.52,1917.69,1985.39,2079.23,2056.26,2101.12,2147.83,2128.98,2058.56,2003.8,2017.5,2065.75,2055.49,2075.75,2114.19,2113.24,2103.2,2001.99,2013.11,2020.58,2053.91,2019.85,1924.43,1916.92,1847.6,1978.65,1987.11,1966.58,1960.16,1958.12,2124,2065.26,2130.74,2132.87,2081.09,2118.03,2206.17,2227.88,2232,2193.74,2193.74,2195.5,2128.25,2091.17,2060.92,2043.1,2029.17,2056.98,2061.32,1985.3,1988.29,1968.12,1910.19,1854.92,1881.74,1909.42,1895.35,1920.54,1948.63,1967.17,2025.19,1967.98,1991.68,2020.94,2069.51,2047.39,2071.14,2116.72,2123.01,2055.9,2084.57,1987.02,1908.24,1903.95,1871.66,1943.47,1974.58,1889.38,1823.67,1831.54,1861.44,1844.21,1914.08,1967.48,2035.27,2069.01,2078.24,2106.23,2123.23,2185.87,2198.76,2245.61,2210.88,2237.65,2229.42,2279.66,2258.63,2203.1,2203.1,2160.59,2181.66,2162.62,2177.05,2115.09,2114.87,2058.11,2105.87,2057.8,2107.22,2148.38,2108.63,2155.21,2174.7,2186.55,2210.97,2264.65,2243.26,2175.74,2215.49,2208.25,2208.25,2228.56,2234.8,2239.55,2239.55,2178.32,2151.23,2170.63,2220.33,2363.05,2403.17,2457.89,2479.23,2474.17,2474.17,2549.78,2534.9,2582.57,2690.38,2697.75,2707.65,2774.99,2786.52,2760.02,2824.87,2838.85,2782.45,2850.29,2991.97,3135.42,3085.27,3170.11,3149.39,3262.09,3267.29,3261.87,3342,3285.83,3283.8,3283.8,3140.85,3051.31,3551.75,3564.36,3576.8,3559.12,3512.18,3577.7,3720.93,3854.7,3887.57,4011.31,4190.8,3958.3,3878.98,4156.61,4110.25,3977.12,3972.28,4000.23,4042.87,4086.92,4134.99,4264.06,4296.3,4185.91,4081.4,4086.2,4086.2,4086.51,4045.31,4023.24,3884.91,3980.01,3940.44,3859.99,3936.19,4097.95,3988.06,3889.25,3953.19,3800.34,3829.1,3446.01,3596.07,3727.44,3603.26,3736.89,3967.67,3968.66,3907.38,3755.39,3880.93,4015.33,4166.87,4095.15,4088.73,4013.43,4064.58,4088.14,4131.42,4279.48,4267.22,4182.2,4286.26,4313.67,4293.95,4694.13,4814.88,4814.88,5150.98,5192.76,4997.17,4957.96,5200.68,5265.66,5537.14,5471.93,5466.95,5507.74,5467.95,5661.96,5861.39,5964.05,5923.35,6131.37,6131.37,5914.3,5723.91,5341.32,5702.2,5716.22,5607.24,5586.89,5621.25,5547.54,5801.24,5801.24,5690.45,5797.63,5941.44,6101.07,5761.45,5844.66,5808.48,5714.41,5335.9,5476.09,5333.18,5586.89,5543.92,5166.76,5077.67,5112.94,5046.47,4691.01,5292.03,4938.84,4851.1,4542.68,4714.53,4473.04,4747.09,4737.14,4930.24,5252.23,5339.97,5556.13,5633.92,5879.03,5754.66,5811.19,5595.93,5850.54,5718.94,5802.15,5680.5,5317.81,5398.3,5398.3,4884.12,4803.17,4848.39,4650.31,4814.92,4888.64,5287.05,5387.9,5386.09,5281.18,5227.36,5126.96,5330.47,5245.9,5257.66,5466.14,5585.53,5609.5,5490.11,5491.92,5291.12,5374.79,5555.68,5649.29,5775.92,6009.72,5998.87,6096.55,6096.1,6243.98,5951.39,6137.7,6192.42,6240.81,6499.04,6493.61,6311.36,6349.8,6400.9,6354.78,6387.79,6301.41,6003.84,6123.23,6152.63,6327.19,6584.96,6732.84,6676.31,6569.13,6706.16,6614.81,6636.97,6420.8,6338.04,6648.28,6597.63,6632.9,6419.45,6151.27,6191.97,6120.52,6120.52,6252.12,6269.3,6343.02,6563.71,6560.09,6441.61,6277.44,6108.31,6300.06,6210.97,6071.23,5969.47,5896.66,5829.73,5909.78,6091.58,6316.34,6341.21,6341.21,6328.09,6196.04,6217.75,6073.04,6254.83,6533.41,6757.72,6337.59,6336.23,6336.23,6146.3,6025.1,5958.62,6161.22,6040.47,6227.7,6227.7,6368.8,6650.99,6657.77,6449.75,5355.34,5833.35,5594.12,5637.08,5429.96,5275.75,5365.74,5645.22,5819.33,5871.79,6040.47,6005.65,5930.58,6118.26,6279.25,6279.25,6304.13,6296.44,6336.23,6079.37,5891.69,5726.62,5936.91,5433.58,5649.29,5158.17,5245.45,5304.69,5000.34,5096.21,4837.99,4918.48,5234.14,5226.91,5502.32,5405.54,5220.12,5314.64,5360.32,5322.78,5490.56,5458,5144.6,5039.23,4959.64,4901.3,4981.35,4993.56,4603.73,4265.01,4415.6,4355,5170.38,4864.67,5016.62,5006.67,5074.05,4725.38,4589.71,4589.71,4382.59,4472.13,4644.88,4813.11,5020.24,4917.13,4930.24,4925.72,5047.37,5178.07,5147.31,5134.65,5293.84,5307.86,5275.3,5562.46,5875.86,6120.52,6097.46,6123.23,6130.92,6077.11,5960.43,6007.01,5937.37,5937.37,6127.76,6096.55,6294.63,6111.02,6212.78,6386.43,6418.09,6330.81,6409.04,6450.2,6510.34,6459.24,6557.38,6420.35,6543.36,6517.58,6579.08,6579.08,6505.37,6519.84,6688.52,6978.41,7010.51,7133.97,7144.83,6932.73,7111.36,7205.88,7205.88,7156.13,7235.73,7365.97,7421.14,7458.22,7419.79,7719.62,7749.91,7823.63,7796.95,7750.37,7553.65,7723.23,7857.09,7846.24,7993.22,7937.14,8107.18,8043.87,7856.19,8140.19,8061.5,8113.96,8175.01,8262.29,8233.35,8283.1,8212.1,8231.54,8160.54,8231.09,7943.02,7932.16,7913.17,8049.29,8131.6,8220.24,8212.55,8147.88,7876.99,7876.99,7723.23,7716,7763.03,7553.19,7611.53,7722.33,8019.45,8012.21,8041.61,8038.44,7908.65,7701.07,7970.15,7989.6,8303.45,8069.19,8003.17,8035.73,8058.34,8223.86,8437.76,8467.61,8542.23,8484.79,8390.73,8368.12,8552.18,8708.65,8283.1,8516.45,8141.55,8132.5,8222.05,8285.81,8259.58,8192.65,8152.85,8237.87,8423.29,8659.81,9091.24,9363.03,9175.35,9157.26,9355.79,8985.42,8828.04,8505.6,8508.76,9001.7,8735.33,8764.27,8450.42,8600.11,8438.67,8201.7,8435.05,8169.13,8089.54,8255.51,8041.61,8151.95,8151.95,8004.52,8136.57,8206.22,8121.65,8293.05,8249.18,8391.18,8364.95,8311.14,8182.25,7914.98,7972.41,8037.08,7730.47,7875.18,8184.96,8307.07,8556.7,8529.56,8529.56,8616.39,8511.93,8481.18,8434.14,8540.42,8507.4,8467.61,8552.18,8368.12,8359.98,8363.6,8402.94,8282.19,8459.02,8421.93,8421.93,8052.91,8290.33,8359.07,8487.05,8432.79,8525.49,8661.16,8705.94,8643.53,8393.89,8155.57,7877.44,7772.98,8384.85,8594.23,8526.4,8594.69,8454.04,8267.27,8267.27,8364.95,8501.07,8497.46,8584.28,8662.52,8721.31,8843.87,8361.33,8013.11,8252.35,8142.45,8277.67,8291.24,8041.61,8260.03,8355.91,8412.89,8282.19,8151.5,8285.81,8227.47,8158.28,8075.07,7810.06,7943.02,7923.12,8080.5,7744.04,7575.81,7469.53,7886.94,7947.99,8022.16,8022.16,8033.46,8054.27,8234.26,8317.02,8530.47,8561.22,8886.83,8993.56,8970.04,9120.63,9137.82,9039.23,9157.72,9028.38,9418.65,9795.82,9640.25,9462.97,9025.21,8974.56,8975.92,8886.38,9398.76,9564.73,9732.05,9923.8,9984.4,10212.78,10660.94,10189.71,10054.04,9976.71,10106.05,9926.96,9737.93,9737.93,9716.68,9614.47,9689.09,9548.45,10146.3,10076.65,9711.7,9888.52,9275.3,9435.39,9415.04,9063.65,9264.89,9279.37,9607.69,9379.76,9254.95,9528.09,9528.09,9435.84,9046.47,8999.43,8852.01,8706.84,8817.18,9048.73,8935.22,8810.85,8810.85,8843.41,8905.82,9230.98,9170.38,9540.31,9204.3,9578.29,9609.95,9379.31,9171.74,9192.99,9374.34,9590.05,9440.81,9353.98,8886.83,8909.44,8592.88,8820.35,9078.58,9344.94,9584.62,9913.85,9903.45,10128.21,9838.33,9836.07,10134.09,10188.81,10182.48,10175.69,9937.37,9838.78,9806.67,9710.34,9428.15,9634.82,9481.51,10310.01,9838.33,9984.4,9833.35,10148.56,10331.26,10417.64,10417.64,10208.25,10115.09,9874.96,9871.79,9540.31,9595.03,9673.26,9919.28,10051.78,10282.87,10350.25,10198.3,10156.25,10178.41,10349.8,10275.18,10328.09,10440.25,10579.99,10803.84,10819.22,10739.17,10423.06,10368.8,10234.94,10334.43,10007.91,9823.85,9683.66,9817.52,9789.49,10038.21,9596.83,9540.31,9768.23,9855.96,9740.19,9662.41,9254.49,9137.82,9347.2,9050.54,8212.55,8440.47,8080.04,7637.76,7856.64,7515.66,7364.61,7061.16,7030.41,6826.91,6601.7,5676.88,7464.1,7026.79,6751.84,6751.84,6805.65,6898.81,7085.13],"테슬라":[null,100,102.94,102.41,106.44,105.96,105.9,106.04,109.19,109.49,108.88,111.58,111.72,115.05,114.45,114.87,117.56,117.56,120.97,121.09,118.3,117.76,117.76,119.57,125.08,124.95,126.2,127.45,126.67,126.59,126.52,131.01,131.01,129.82,131.35,134.33,134.86,137.17,140.3,140.23,139.15,139.39,138.11,138.83,137.35,138.62,138.5,142.05,141.89,144.42,148.34,148.36,154.63,154.84,154.16,148.21,150.01,150.01,152.86,150.72,141.06,141.62,135.69,137.76,137.77,138.03,138.63,138.43,136.99,136.04,134.95,134.29,135.65,142.17,140.92,144.4,144.1,144.33,138.14,140.52,140.4,145.02,148.91,152.89,152.85,153.15,153.36,164.5,167.36,162.56,164.6,166.72,172.14,170.12,163.58,167.52,167.52,166.11,165.45,168.36,166.7,168.4,169.74,172.92,170.92,170.07,173.07,177.9,175.73,171.39,162.81,169.92,169.28,177.03,179.21,178.05,178.99,174.07,174.69,168.68,172.51,171.28,171.02,167.44,170.95,174.59,179.17,179.17,184.66,187.92,187.56,187.28,191.39,194.44,198.19,203.89,196.9,197.83,207.17,209.76,206.83,204.66,203.78,205.12,207.42,210.84,211.3,208.02,199.69,204.57,198.79,199.27,194.31,194.31,180.24,170.18,172.6,174.16,180.32,181.58,178.22,180.62,176.1,180.88,179.24,181.8,180.97,188.75,187.14,189.48,184.31,184.64,178.25,176.1,179.58,191.27,196.68,195.72,201.26,200.33,195.85,197.21,200.47,199.66,199.98,193.93,191.47,186.18,188.1,194.4,194.48,191.79,190.48,191.41,194.62,196.12,195.85,195.85,192.64,189.86,193.21,189.23,200.41,199.9,201.81,208.1,209.3,212.16,206.7,206.05,201.95,193.47,190.11,190.25,187.89,187.14,187.96,188.2,191.84,195.63,195.81,196.66,188.98,195.95,195.4,196,195.94,193.2,196.04,198.19,193.87,190.17,185.72,185.89,179.56,179.74,176.82,176.38,182.69,176.93,164.91,168.67,166.85,168.65,167.74,166.96,166.96,173.8,170.11,171.54,172.2,173.61,170.13,175.13,172.26,172.26,173.89,174.58,174.99,169.47,170.19,168.91,168.18,167.36,172.62,171.51,173.65,181.25,187.93,186.82,186.2,189.26,186.74,182.45,181.29,182.76,179.2,179.2,174.84,171.73,173.78,171.57,176.63,174.82,173.37,174.45,185.38,183.88,184.49,186.23,185.28,185.28,187.39,191.3,189.88,192.88,193.73,194.41,190.6,186.06,188.93,192.61,190.57,195.24,192.46,189.43,183.57,184.04,190.11,173.71,171.06,173.98,178.35,177.61,184.09,184.87,184.87,184.48,183.67,190.76,194,196.96,193.41,189.05,182.36,184.67,183.69,180.86,183.12,181.35,180.29,190.4,188.37,179.99,179.42,177.08,172.79,171.13,174.43,170.33,166.17,167.62,153.84,142.05,146.65,146.65,139.13,147.42,158.12,168.47,164.93,159.62,167.91,165.83,162.05,165.5,160.47,158.53,161.65,165.36,159.94,156.15,156.2,154.68,157.32,162.05,161.96,165.27,165.95,156.75,162.06,166.84,166.4,169.09,168.08,165.9,160.89,156.6,157.87,156.8,152.54,156.77,151.55,153.78,153.11,153.66,153.66,156.37,160.75,156.9,160.81,163.52,160.43,176.06,174.18,175.05,183.01,188.89,189.99,197.12,197.37,204.35,194.27,199.6,191.5,183.85,183.51,188.46,189.84,192.83,188.98,184.64,171.3,171.3,170.36,170.22,175.52,177.7,175.76,174.52,175.71,170.88,177.82,178.46,176.46,172.8,167.08,163.9,170.13,168.98,163.76,159.9,164.29,165.78,192.62,191.86,188.46,209.16,204.08,194.22,195.89,196.4,191.57,186.64,184.85,168.35,169.97,177.38,177.24,176.39,177.89,175.94,171.85,168.08,167.05,166.23,166.23,159.23,154.7,154.82,145.06,157.33,153.99,160.1,159.51,162.67,162.47,157.03,164.78,164.4,164.82,165.14,165.86,170.6,169.46,145.9,171.21,165.88,162.45,155.3,144.35,138.07,144.82,141.56,138.99,142.6,143.05,152.42,149.77,145.43,143.27,143.8,162.09,158.98,173.51,182.34,184.52,181.79,185.88,189.72,190.89,188.13,187.94,191.86,193.64,193.15,182.55,186.66,189.56,192.01,195.24,194.78,191.49,186.36,186.36,179.55,190.67,189.52,191.7,188,193.13,197.55,198.21,198.21,200.07,197.26,201.22,202.11,202.02,207.63,201.53,192,185.72,183.48,173.79,176.21,162.78,162.78,179.69,174.21,183.98,183.39,170.89,165.51,175.06,184.58,184.8,186.55,190.1,191.36,184.27,189.8,190.69,191.39,166.56,166.56,164.72,158.48,160.64,163.69,163.32,163.92,170.15,169.18,172.04,172.42,177.08,174.81,169.46,168.51,172.39,171.82,169.82,167.39,169.66,169.66,168.42,166.73,160.48,162.4,164.64,164.14,173.44,176.27,162.45,157.25,152.39,152.22,152.42,156.58,160.31,156.15,159.23,159.78,151.78,148.5,147.39,150.77,151,145.77,143.51,147.56,151.45,153.54,154.22,159.35,157.54,160.8,147.56,151.52,150.55,150.06,152.12,147.91,147.52,146.79,150.64,149.46,150.58,150.58,144.79,145.42,142.54,136.46,129.58,133.06,131.53,128.95,134.51,140.54,140.71,136.14,134.92,133.34,131.99,125.1,128.02,127.82,125.82,116.29,113.16,113.01,106.2,107.73,105.05,105.05,103.98,104.62,103.72,102.03,98.62,106.68,108.33,113.49,112.69,117.31,119.63,115.31,117.88,118.43,124,123.84,124.78,121.02,122.26,123.24,121.1,120.83,122.8,123.14,125.18,123.74,129.44,129.44,128.45,126.93,126.78,131.66,131.48,135.05,139.69,139.08,140.44,139.71,142.27,140.89,143.37,145.96,126.09,125.66,129.92,133.5,133.14,128.86,129.13,125.82,127.16,128.63,131.32,129.5,126.2,129.5,121.02,118.83,121.2,125,124.46,121.69,122.42,116.49,118.48,117.97,118.8,122.17,124.32,124.32,123.99,121.61,126.51,125.34,127.73,129.8,136.17,135.49,135.12,133.8,134.89,134.18,135.89,132.59,132.93,123,126.03,133.66,133.43,132.73,134.84,133.98,128.41,127.53,131,132.28,134.75,134.87,136.6,141.6,142.11,143.14,144.36,141.59,139.69,140.84,140.34,165.14,180.82,180.59,174.25,173.59,173.54,172.65,174.94,174.81,179.96,184.9,185.78,190.16,192.83,190.73,192.51,194.07,192.86,198.12,194.09,195.53,183.52,185.34,181.25,182.56,182.56,181.82,184.53,185.26,183.52,182.05,185.09,187.1,192.23,194.36,198.2,197.49,210.23,208.84,216.65,222.65,223.5,231.01,234.34,234.34,237.47,237.16,228.52,230.52,237.1,244.12,248.82,258.48,271.2,265.24,263.49,289.23,296.42,285.72,282.96,281.31,281.31,301.54,313.86,315.31,311.25,307.5,312.39,320.16,353.12,358.5,429.82,488.82,404.86,412.72,412.23,425.02,426.73,422.82,443.05,440.86,440.86,473.03,505.55,495.62,496.5,459.46,440.79,429.16,374.17,368.1,409.78,410.82,413.02,399.26,387.66,335.04,355.61,349.5,308.89,301.22,245.26,237.06,199.05,235.65,235.59,239.32,278.28,297.16,291.05,283.44,276.7,288.75,265.37,250.44,264.51,284.48,300.57,302.44,315.75,315.75,358.71,391.19,402.18,410.65,415.44,411.29,378.42,403.43,388.84,399.6,440.16,423.83,441.13,430.86,386.47,419.46,423.33,431.24,429.85,451.55,447.07,446.03,435.86,442.68,440.39,448.36,445.26,449.42,456.05,450.15,450.15,451.24,451.99,444.05,460.13,494.9,485.79,486.56,476.32,488.05,523.46,518.36,564.86,536.09,515.39,546.04,541.21,546.53,553.24,551.55,547.93,552.04,529.48,543.33,528.87,556.21,595.04,616.98,666.04,666.04,755.82,765.89,752.68,768.33,851.19,824.96,835.84,851.94,826.94,827.05,905.38,864.25,877.46,833.79,780.85,848.4,813.63,826.09,819.69,788.43,818.32,819.42,818.33,820.84,800.52,781.71,757.36,856.76,893.26,909.63,1011.54,1039.89,1035.17,1103.12,1129.65,1109.94,1114.97,1186.52,1233.68,1219.71,1373.01,1308.89,1232.63,1121.4,1152.59,1152.59,909.82,1009.2,1023.14,1026.95,1156.17,1239.21,1217.17,1166.67,1218.25,1238.19,1168.87,1048,1068.47,1122.33,1160.52,1154.65,1182.04,1234.8,1143.69,1172.87,1140.63,1171.82,1173.53,1195.79,1218.66,1230.64,1271.01,1236.79,1211.41,1187.06,1162.56,1164.49,1173.17,1158.95,1157.99,1170.11,1118.7,1131.95,1069.16,1103.52,1167.96,1159.92,1207.06,1184.63,1160.69,1130.66,1149.31,1134.51,1125.53,1124.4,1216.76,1340.83,1375.63,1349.01,1437.84,1530.23,1581.53,1581.53,1613.93,1563.89,1611.18,1567.26,1634.93,1650.52,1768.23,1790.6,1665.51,1727.75,1680.69,1762.91,1744.78,1715.9,1807.19,1914.92,1790.54,1764.31,1779.85,1823.36,1823.36,1828.65,1834.99,1914.31,1944.32,2010.72,2025.43,2082.93,2248.42,2424.7,2235.05,2340.44,2354.14,2328.21,2276.3,2276.3,2326.97,2343.22,2328.18,2332.73,2426.85,2433.16,2381,2301.84,2186.39,2313.91,2404.78,2354.91,2341.96,2348.13,2378.96,2340.5,2217.5,2236.35,2248.64,2248.64,2193.81,2199.12,2169.45,2152.7,1968.65,1925.5,2044.47,1879.7,1861.19,1979.47,1891.33,1799.75,1712.24,1647.52,1551.22,1855.9,1840.69,1927.59,1911.42,1950.57,1864.99,1933.68,1799.64,1804.35,1846.04,1824.43,1736.57,1764.45,1704.72,1684.27,1751.31,1840.33,1823.3,1823.3,1904.03,1905.6,1848.71,1884.06,1865.38,1934.15,2100.4,2017.5,2035.74,2038.3,1969,1981.02,2050.26,1982.94,2009.7,2033.95,1941.75,1913.26,1865.32,1954.7,1887.09,1855.95,1848.63,1828.24,1852.57,1733.18,1700.56,1625.31,1575.16,1624.9,1589.33,1592.19,1552.49,1616.74,1600.48,1670.91,1666.09,1705.87,1738.17,1722.65,1722.65,1719.02,1667.27,1578.33,1650.55,1667.3,1663.06,1649.8,1681.05,1680.42,1701.91,1651.4,1666.58,1698.9,1717.39,1710.56,1718.49,1809.03,1873.09,1851.19,1897.61,1875.68,1872.76,1867.86,1870.56,1870.56,1817.33,1776.19,1798.67,1810.08,1889.29,1842.01,1800.24,1792.58,1775,1780.51,1819.86,1805.51,1788.89,1772.69,1811.92,1776.55,1782.61,1866.29,1893.43,1955.34,1955.53,1958.78,1969,1926.21,1966.61,1956.22,1950.24,1990,1976,1890.59,1834.22,1898.36,1855.6,1874.3,1946.05,1952.09,1959.55,1931.89,1961.54,2013.86,2027.11,2022.62,2017.94,2021.19,2021.19,2074.5,2077.12,2079.85,2028.63,2047.17,2051.28,2082.52,2085.72,2092.6,2011.82,2037.2,2071.8,2076.49,2133.66,2180.42,2142.39,2152.73,2136.66,2135.95,2153.33,2150.74,2156.69,2186.62,2164.24,2182.01,2219.98,2234.75,2254.7,2322.78,2397.39,2381.3,2385.52,2463.22,2506.42,2823.77,2806.06,2859.59,2967.54,3069.38,3330,3229.18,3344.52,3388.74,3367.2,3204.22,2820.03,2942.5,2930.26,2847.36,2792.17,2906.07,3000.52,3020.83,3132.91,3187.5,3055.68,3074.89,3074.89,2980.99,3132.72,3154.13,3017.03,2988.37,2796.52,2780.1,2897.86,2945.28,2765.75,2802.2,2662.73,2640.96,2689.12,2553.92,2569.49,2479.58,2585.91,2779.72,2939.88,2939.88,3014.11,2999.04,2992.75,2949.08,2911.72,3305.73,3167.44,2998.07,2933.54,2829.56,2915.41,2932.72,3047.94,2842.23,2891.97,2891.97,2839.34,2743.29,2745,2600.71,2562.41,2530.45,2582.82,2284.4,2331.93,2580.92,2565.85,2495.34,2455.34,2544,2499.97,2540.36,2567.92,2492.29,2369.54,2412.96,2541.55,2544.19,2414.59,2361.22,2361.22,2263.54,2105.14,2206.34,2231.42,2398.28,2381.58,2424.34,2312.48,2309.72,2216.84,2271.45,2366.7,2309.75,2191.41,2111.56,2209.43,2315.07,2401.5,2494.6,2538.05,2738.69,2752.82,2793.63,2784.59,3008.32,3029.62,3014.24,2969.09,2988.35,3156.03,3006.72,2881.36,2913.04,2825.51,2688.96,2719.32,2816.91,2713.95,2713.95,2767.1,2832.84,2692.46,2779.47,2769.19,2749.82,2414.78,2428.8,2417.78,2399.18,2487.85,2505.24,2624.73,2406.13,2385.1,2168.71,2204.33,2022.37,2005.84,2120.43,1995.84,2098.45,1955.72,1954.65,1829.23,1859.54,1730.75,1815.18,1949.99,2092.99,2092.99,2089.22,2039.92,2135.34,1938.47,1969.58,1974.6,1999.23,1981.37,1919.57,1783.24,1825.84,1925.94,1761.45,1791.7,1791.7,1959.3,1951.45,1943.05,2030.97,2024.47,1923.16,1888.66,1855.46,1878.52,1878.52,1926.49,1915.47,2021.35,2072.77,1937.04,1926.52,1959.33,1969.86,1984.35,1988.32,2029.51,2045.79,2245.88,2250.32,2218.82,2139.69,2271.62,2321.87,2456.19,2457.24,2484.6,2540.89,2551.11,2381.96,2400.59,2341.99,2433.1,2369.23,2480,2556.79,2534,2512.78,2503.47,2452.2,2396.37,2450.43,2455.75,2447.26,2381.3,2354.27,2295.42,2278.15,2290.96,2233.51,2233.51,2268.31,2345.02,2390.97,2477.1,2516.28,2414.7,2501.32,2510.75,2507.44,2554.72,2551.91,2486.36,2385.44,2275.83,2281.45,2338.73,2378.99,2216.98,2192.51,2003.64,2061.83,1990.49,1968.34,1843.86,1842.95,1789.55,1795.67,1832.7,1694.41,1813.11,1820.05,1835.34,1713.34,1772.52,1746.16,1838.49,1856.84,1860.56,1888.91,1880.81,1883.12,1776.99,1779.72,1714.91,1629.03,1581.25,1467.93,1576.46,1619.85,1578.36,1607.04,1545.05,1514.05,1489.42,1387.58,1404.45,1514.3,1514.3,1511.49,1511.99,1494.71,1609.36,1609.36,1610.68,1508.1,1486.36,1438.58,1433.63,1480,1387.17,1330.39,1296.08,1303.27,1241.78,1238.8,1139.03,1137.13,1036.12,1017.94,1017.94,901.8,931.64,1006.94,1018.18,1018.18,893.54,939.33,912.05,934.53,990,982.39,1018.52,1021.33,1011.74,1011.74,1086.87,1064.47,1051.17,1102.83,1188.21,1189.37,1193.83,1324.76,1470.49,1377.58,1431.81,1499.5,1556.21,1570.34,1609.85,1626.8,1663.83,1713.67,1627.46,1608.86,1729.62,1770.87,1670.03,1721.85,1721.85,1631.43,1660.27,1670.28,1627.38,1716.23,1700.36,1676.06,1577.95,1634.9,1602,1551.58,1504.38,1429.33,1433.63,1442.22,1514.8,1491.57,1521.99,1488.92,1514.71,1633.16,1580.01,1588.86,1573.9,1585.47,1563.81,1602.58,1614.15,1714.83,1609.94,1591.83,1533.48,1529.67,1529.67,1525.13,1543.97,1492.31,1536.62,1529.18,1546.04,1523.47,1492.73,1347.25,1364.52,1343.61,1328.07,1270.87,1324.1,1358.16,1337.66,1325.1,1327.57,1332.45,1405.69,1419.99,1398.16,1393.12,1422.38,1388.49,1375.02,1376.43,1437.1,1462.14,1489.01,1561.17,1535.54,1511.82,1524.8,1596.71,1596.71,1662.75,1685.65,1715.32,1768.64,1798.73,1829.31,1856.26,1941.31,2020.17,2065.05,2138.45,2122.58,2115.23,2153.58,2153.58,2268.56,2144.65,2187.22,2121.01,1992.48,2068.19,2118.04,2128.45,2163.75,2312.94,2312.94,2334.93,2285.83,2268.39,2228.55,2230.04,2248.22,2297.07,2325.84,2400.23,2424.7,2407.51,2173.09,2149.28,2224,2192.76,2185.07,2113.66,2202.35,2210.53,2157.96,2100.43,2143.49,2098.36,2078.44,2063.98,2001.9,2027.94,2005.7,1981.82,1925.61,1864.77,1812.04,1781.2,1911.72,1927.51,1957.84,1901.47,1972.14,1974.05,2125.81,2123.49,2133.25,2025.21,2025.21,2120.1,2082.33,2078.77,2054.06,2261.37,2210.94,2242.52,2281.7,2268.06,2192.76,2202.84,2170.52,2113.57,2024.14,2041.58,2017.85,1987.93,2036.54,2068.28,2079.68,2037.77,2158.7,2149.53,2153.5,2146.39,2179.04,2173.83,2139.78,2075.72,2098.86,2106.55,2005.95,1819.39,1752.27,1753.02,1789.72,1755.83,1700.78,1713.51,1631.34,1660.11,1699.95,1806.17,1818.15,1812.45,1836.5,1835.92,1735.66,1774.26,1849.15,1962.39,2007.27,1930.82,1936.68,1947.43,1993.72,1935.94,1935.94,1946.19,1951.4,2039.35,2018.02,1984.46,1974.13,1947.26,1973.22,1978.59,2005.62,2015.54,1981.65,1959.08,1977.93,2075.14,2095.39,2083.65,2126.14,2042.82,2103.65,2087.45,2087.45,2121.09,2161.02,2092.74,2053.89,2053.4,1970.99,1966.69,1963.05,1987.52,1942.14,1933.71,1878.16,1809.31,1809.31,1817.74,1781.7,1751.36,1753.93,1725.91,1728.72,1717.89,1509.59,1514.71,1578.19,1583.65,1548.11,1561.08,1553.23,1496.61,1530.01,1550.5,1566.87,1600.02,1555.05,1521.08,1559.84,1656.89,1652.75,1652.75,1601.59,1609.94,1631.76,1586.79,1648.21,1650.93,1670.03,1668.71,1674.99,1555.13,1493.97,1459.25,1476.69,1449.33,1469.42,1467.52,1400.89,1343.2,1352.04,1436.6,1416.1,1451.98,1428.5,1412.05,1426.93,1468.59,1486.44,1453.05,1453.05,1448.34,1377.34,1391.8,1414.37,1363.04,1429.82,1462.06,1419.74,1443.21,1413.87,1334.77,1298.64,1284.92,1239.3,1215.49,1174.16,1195.9,1340.14,1406.68,1391.06,1603.98,1514.96,1487.77,1487.93,1497.69,1527.19,1469.75,1444.21,1421.47,1392.54,1420.81,1467.6,1438.17,1445.2,1466.85,1446.11,1542.4,1488.76,1436.11,1481.57,1481.57,1460.99,1456.36,1477.85,1471.98,1457.18,1444.62,1446.52,1470.82,1467.02,1436.52,1410.65,1465.45,1508.27,1471.4,1549.35,1528.02,1528.02,1500.83,1512.73,1509.18,1548.6,1623.16,1631.84,1635.64,1734.67,1911.56,2036.62,2036.62,2079.02,2090.76,2168.37,2176.06,1992.31,2051.83,2088.28,2120.68,2054.06,2060.09,1977.19,2078.94,2036.54,1785.34,1820.55,1816.83,1918.5,1840.14,1918.25,1792.53,1716.56,1643.91,1658.46,1585.06,1643.58,1653.17,1632.42,1717.89,1664.57,1770.04,1786.41,1840.97,1827.57,1845.51,1741.28,1821.13,1762.36,1729.29,1700.69,1705.08,1769.8,1769.8,1740.78,1813.61,1902.55,1741.86,1787.65,1869.48,1885.68,1899.57,1903.54,1874.52,1883.53,1878,2016.2,1969.33,2066.46,2101.75,2124.48,2101.34,2152.92,2162.59,2132.75,2058.36,1989.25,2067.12,1990.66,2021,1992.48,1973.63,1800.3,1811.54,1814.93,1829.48,1825.84,1824.27,1808.98,1801.7,1765.99,2153.08,2225.08,2169.86,2145.15,2128.86,2065.22,2058.03,2007.27,2078.36,2384.94,2454.21,2655.15,2893.04,2715.24,2729.71,2572.16,2651.02,2799.97,2859.98,2827.16,2807.41,2914.2,2798.73,2795.75,2751.61,2751.61,2853.03,2951.64,2904.78,2958.59,3054.14,3217.23,3221.94,3314.51,3511.08,3455.94,3605.8,3827.24,3966.44,3638.04,3605.31,3480.41,3559.27,3821.13,3821.13,3753.76,3568.03,3450.24,3338.07,3135.06,3392.63,3397.67,3259.71,3264.51,3264.51,3262.85,3333.69,3276.24,3539.59,3420.57,3525.38,3525.38,3505.29,3431.23,3408.66,3360.72,3282.77,3290.54,3216.23,3308.65,3344.35,3171.43,3241.94,3125.89,3094.07,2989.09,2899.07,2715.32,2781.53,2942.14,2941.31,2941.31,2927.01,2980.33,2929.41,2792.2,2732.1,2502.89,2403.7,2330.55,2421.72,2352.87,2248.64,2306.99,2177.63,2171.19,1836.25,1905.93,2050.67,1989.42,2066.29,1967.35,1862.37,1949.58,1952.88,2055.79,2301.12,2381.72,2248.8,2257.65,2178.46,2142.17,2219.04,2337.25,2209.29,1979.09,1928.34,1833.86,2249.96,2086.3,2085.55,2085.88,2100.43,1996.61,1995.12,1995.12,1880.48,1967.02,2072.57,2145.07,2355.35,2363.04,2413.87,2332.29,2318.73,2374.03,2316.58,2276,2283.19,2354.27,2465.37,2631.67,2761.37,2873.86,2833.69,2892.88,2827.66,2841.96,2765.91,2818.98,2804.93,2804.93,2999.59,2950.07,2962.72,2863.78,2832.62,2845.68,2744.67,2353.28,2439.58,2550.67,2695.4,2698.21,2637.71,2688.96,2720.53,2614.9,2662.01,2662.01,2662.92,2882.13,2814.27,2707.47,2692.84,2675.07,2625.72,2485.62,2609.11,2606.63,2606.63,2429.66,2461.65,2445.69,2561.33,2591.42,2619.44,2568.85,2658.87,2640.19,2724.83,2715.24,2745.16,2748.88,2523.56,2612.5,2691.27,2654.98,2637.13,2548.11,2501.49,2556.29,2551.83,2644.32,2663.83,2724.83,2802.36,2817.33,2805.26,2773.85,2732.35,2770.38,2722.02,2677.3,2645.97,2810.46,2864.94,2906.84,2889.73,2859.81,2759.71,2759.71,2722.43,2761.53,2798.23,2899.98,2863.28,2867.99,2874.77,3048.52,3272.77,3389.32,3485.04,3520.09,3445.61,3521.82,3589.11,3520,3660.03,3499.67,3640.27,3663.5,3675.98,3797.82,3603.9,3552.9,3746.49,3579.85,3626.14,3600.1,3417.84,3603.07,3548.02,3596.88,3543.97,3631.26,3698.38,3658.46,3628.45,3711.19,3585.06,3739.63,3806.83,3814.76,3637.79,3773.85,3871.47,3672.18,3819.39,3685.82,3550.34,3680.2,3633.82,3559.27,3322.78,3342.29,3380.06,3316.66,3339.31,3266.9,3232.68,3453.3,3466.69,3526.04,3526.04,3555.71,3555.46,3548.02,3692.68,3757.07,3760.95,3633.49,3679.7,3731.61,3693.92,3793.68,3928.83,4049.26,3862.29,3995.45,3977.52,4039.76,4013.56,4012.23,4012.23,3927.84,3799.31,3756.24,3717.31,3621.01,3733.43,3578.77,3565.96,3602.25,3678.38,3711.03,3696.48,3630.35,3625.14,3616.3,3616.3,3465.45,3566.21,3714.33,3711.85,3597.29,3561.75,3566.37,3443.21,3557.7,3486.61,3487.85,3356.01,3283.27,3398.16,3449.5,3514.71,3540.01,3447.43,3450.49,3450.49,3394.2,3399.9,3403.12,3404.03,3304.93,3383.87,3450.16,3377.25,3327.08,3333.77,3243.76,3355.43,3352.21,3279.3,3295.42,3300.05,3370.97,3265.09,3233.59,3269.63,3300.3,3246.65,3143.49,3041.49,3148.04,3166.06,3190.2,3075.8,2990.82,2936.68,3072.82,3151.43,2980.58,2980.58,2916.35,2865.35,2837.25,2856.84,2884.36,2913.04,3010.42,3239.79,3214.58,3311.46,3244.34,3194.08,3203.09,3089.11,3110.43,3130.02,3108.12,3081.5,3154.49,3230.45,3244.42,3218.47,3295.83,3403.79,3540.67,3678.29,3582.82,3680.53,3664.24,3490.16,3388.91,3340.3,3449,3453.88,3521.33,3521.33,3583.98,3639.94,3654.32,3602.17,3437.59,3502.56,3502.23,3458.84,3231.94,3380.31,3278.89,3154.16,3299.31,3359.48,3398.5,3344.85,3276.41,3310.38,3310.38,3348.07,3154.32,3104.07,3100.68,3138.62,3404.2,3476.61,3515.46,3252.19,3252.19,3469.75,3330.3,3257.23,3360.47,3370.47,3263.02,3274.76,3260.54,3232.44,3147.96,3054.8,3132.17,3091.5,2642.5,2587.45,2555.96,2541.25,2465.86,2552.9,2572.41,2662.26,2705.82,2657.88,2641.18,2715.99,2735,2750.95,2707.14,2810.05,2829.15,2804.6,2784.51,2902.3,2852.79,2999.34,2884.36,2895.11,2858.49,2932.8,2882.71,3041.41,2943.38,2950.98,3111.01,2926.76,2926.76,3043.15,3040.25,3005.12,3020.66,2967.18,2947.43,2959.83,3026.95,3010.99,3102.17,3131.92,3142.01,3123.99,3075.8,2954.62,2916.52,2932.8,2927.01,3063.23,3130.52,3146.64,3122.91,3099.69,3163.33,3124.73,3101.59,3034.88,2995.87,2932.05,3042.32,3089.02,3194.5,3096.21,3076.71,3237.06,3367.99,3341.21,3333.61,3304.76,3337.91,3293.93,3183.91,2840.88,2960.99,3124.9,3139.2,3230.62,3285.25,3225.49,3138.87,3141.92,3171.76,3094.81,2858.49,3186.15,3179.7,3142.17,3142.17,3306.33,3419.82,3508.51],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","엔비디아":"NVDA","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
