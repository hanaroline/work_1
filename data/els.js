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
  "updatedAt": "2026-12-01T17:18:19.191Z",
  "checkedAt": "2026-12-01T17:18:19.191Z",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 2,
      "riskLabel": "높은위험",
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
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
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
      "riskGrade": 5,
      "riskLabel": "낮은위험",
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
  "history": {"updatedAt":"2026-12-01T17:18:20.744Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.67,103.46,112.63,113.95,123.24,123.24,127.29,125.63,125.74,129.44,127.06,130.51,137.19,136.71,138.26,138.02,138.02,143.86,137.66,138.14,135.16,135.16,136.23,136.23,133.97,134.92,136.95,136.35,133.49,128.25,126.1,126.1,117.04,117.76,116.45,116.21,118.12,124.43,123.36,125.39,127.18,126.46,123.6,143.74,146.36,145.89,162.46,158.4,161.62,159.95,161.86,160.79,158.05,158.52,154.59,156.5,156.5,166.87,170.2,170.68,168.3,181.17,172.35,178.31,165.67,155.3,155.42,155.54,157.57,158.88,165.79,170.2,168.06,166.63,162.69,160.79,171.63,164.72,168.06,164.36,163.29,163.29,163.17,163.41,167.46,173.42,174.49,168.77,168.89,158.16,161.14,156.14,156.14,152.09,146.72,146.72,152.44,154.35,153.04,156.26,154.95,156.5,160.79,159.83,162.34,158.52,162.34,123,123.84,120.38,121.45,119.67,121.33,128.61,131.94,134.21,136.11,151.97,133.49,134.45,136,131.59,129.8,129.8,130.87,131.11,131.11,132.54,133.37,130.27,129.92,133.97,143.38,147.56,153.75,146.36,144.1,142.55,140.29,137.07,136.35,142.19,150.66,166.63,171.39,168.89,167.82,159.71,157.69,150.18,148.75,144.82,144.82,157.21,155.18,159.24,164.6,165.55,170.32,161.26,165.91,164.48,160.67,161.5,164.48,165.44,168.77,168.18,175.92,168.3,166.27,162.22,163.41,159.36,157.81,156.38,160.07,156.26,152.92,144.46,145.77,152.09,155.18,150.54,147.08,147.44,143.62,145.05,148.75,148.99,148.15,145.77,144.82,151.01,154.95,157.21,157.21,153.99,153.28,150.54,146.01,149.58,146.6,145.65,146.13,149.23,155.9,156.38,163.77,159.83,158.52,150.3,148.39,151.85,151.85,151.97,151.49,159.95,158.64,159,157.69,160.55,163.29,165.44,169.25,169.49,169.96,168.77,167.7,166.27,164.6,168.06,169.85,146.96,143.15,141.12,129.8,130.99,128.72,129.32,132.54,142.19,143.62,139.57,132.54,134.21,132.18,132.54,131.94,134.09,135.64,135.16,135.88,135.52,135.52,135.64,137.66,133.13,129.08,129.8,127.89,119.55,118.12,119.19,119.67,118.47,121.1,118,120.5,120.74,122.65,130.87,130.51,130.87,129.8,125.63,125.63,124.67,125.51,125.74,122.53,130.87,137.66,144.46,141.6,146.36,140.88,142.55,144.7,143.27,143.27,141.95,145.17,148.63,150.06,150.77,154.23,151.49,147.91,154.35,158.76,153.4,163.77,157.93,148.39,137.9,138.86,138.26,133.73,134.8,139.21,140.41,145.41,145.29,140.88,140.88,143.27,139.69,141.12,143.86,148.03,149.34,144.34,141.84,140.76,141.95,140.17,145.89,142.67,139.45,137.31,138.74,135.4,136.59,136.71,136.23,132.42,134.21,130.04,126.7,124.43,119.19,116.92,119.79,119.79,113.59,113.83,116.45,119.43,114.54,113.59,118.95,117.04,120.14,118.36,120.26,125.39,123.48,120.5,119.07,119.67,120.26,115.73,131.59,132.42,129.68,132.66,130.75,130.27,134.45,138.14,138.38,142.43,144.58,142.43,145.77,148.39,152.8,152.8,154.95,154.83,154.71,156.14,159.83,161.38,161.38,159.24,164.72,163.65,171.63,177,177,186.77,177.47,181.76,187.49,188.92,194.52,193.68,194.76,203.93,198.93,196.9,186.53,188.32,180.1,184.74,178.43,182.48,178.67,180.69,178.78,178.78,184.74,194.99,197.97,197.26,193.92,197.38,193.92,197.62,201.07,200.83,199.17,196.66,198.57,192.97,191.3,218.71,225.74,231.47,218.47,220.26,223.96,220.38,231.59,233.13,233.37,227.65,227.18,235.16,238.62,234.8,230.39,235.64,238.14,243.15,249.11,265.67,285.82,301.07,298.57,300.36,296.66,300,300,334.45,339.81,331.82,326.34,356.26,358.76,383.91,363.29,389.99,386.53,380.57,371.99,371.63,369.73,388.68,388.2,383.67,388.44,368.18,374.49,345.89,338.86,331.11,325.98,315.38,324.67,297.97,301.55,313.95,312.99,335.88,325.39,317.28,282,298.33,299.05,271.63,229.68,210.13,200.83,205.01,217.04,241,241.12,237.19,246.48,260.31,252.68,250.66,226.82,233.73,248.03,256.14,246.25,227.77,228.96,223.24,223.24,230.99,239.33,250.89,254.35,255.42,253.87,282.6,251.73,251.73,253.87,231.94,238.26,238.14,244.1,236.71,237.19,224.43,232.42,216.45,213.83,201.79,198.45,198.45,213.35,208.46,212.4,220.02,224.43,203.22,226.46,245.17,247.32,240.64,235.28,241.6,241.12,242.91,235.16,241.36,247.56,247.56,235.52,236,248.51,261.38,240.52,229.44,275.21,290.94,292.13,287.6,277.83,277.23,270.2,274.73,273.66,271.99,272.35,275.69,282.24,282.24,285.46,285.46,285.1,290.35,294.52,288.56,279.86,280.45,282.24,278.55,280.1,267.1,263.17,262.34,273.66,279.98,278.67,271.99,277.59,277.12,309.89,306.32,332.42,314.3,309.54,306.2,296.66,298.69,304.17,314.18,318.83,345.89,346.72,345.41,340.05,324.67,331.7,331.23,331.94,325.74,332.9,327.65,329.92,329.92,335.88,333.37,339.21,329.68,332.3,330.04,329.32,319.55,337.19,336.35,326.82,317.76,322.88,324.31,333.25,312.75,325.63,328.72,333.85,327.77,318,325.98,326.7,314.18,315.14,315.14,346.25,334.8,334.09,326.7,328.72,352.44,351.61,379.26,386.29,396.07,386.29,383.55,374.14,361.86,348.03,362.93,363.53,357.69,346.84,348.75,343.98,356.62,366.39,361.98,371.87,372.35,371.75,371.75,375.45,381.88,395.11,402.74,394.04,395.83,409.89,403.46,400.48,393.33,387.49,391.54,399.17,406.56,401.31,405.48,399.05,403.69,362.93,355.9,350.89,333.61,343.98,347.91,404.29,407.51,386.53,382.72,360.43,353.64,371.63,375.21,366.15,377.83,380.21,352.09,360.91,359.95,366.87,374.85,374.85,374.85,368.3,368.89,375.45,364.24,363.53,360.31,354.71,360.07,365.79,367.46,369.37,362.57,361.03,358.16,365.2,351.85,352.09,351.25,342.31,345.53,342.79,337.43,341.84,345.77,344.82,336.47,339.21,338.26,354.59,363.89,366.15,367.22,371.16,369.13,381.76,375.57,373.78,378.07,389.87,401.55,393.68,394.87,404.41,415.85,432.54,430.87,428.25,432.42,432.54,432.78,437.54,447.2,457.09,459.59,475.33,492.13,488.44,471.04,466.63,474.26,464.72,469.73,469.73,466.63,461.62,463.65,473.06,472.23,472.35,464,470.08,470.44,507.63,490.46,504.77,509.77,504.17,510.49,526.22,541.84,554.71,554.71,555.78,550.42,542.55,546.6,585.22,579.26,576.76,575.09,570.08,583.67,574.14,581.05,574.61,578.67,593.21,607.03,607.03,608.46,612.99,616.33,600.12,587.13,602.26,566.27,581.41,560.19,572.35,589.39,594.04,587.84,592.73,622.88,641.24,642.31,649.94,659.24,659.24,678.07,702.03,682.6,635.04,585.46,566.98,566.03,524.55,542.07,565.67,557.21,597.26,573.42,579.14,515.73,540.88,544.7,464.96,523.24,461.38,499.17,466.27,474.61,472.11,496.31,550.89,531.94,566.15,555.18,570.44,542.07,520.38,530.27,507.63,566.39,566.87,581.53,576.64,576.64,607.15,654.71,655.42,678.78,674.61,679.02,630.75,666.51,666.27,669.61,673.3,661.62,639.57,624.43,594.52,626.46,622.05,621.69,619.19,633.97,664.36,640.76,621.93,649.7,646.01,650.66,661.14,672.11,651.37,657.57,657.57,633.97,628.61,616.69,641.24,639.21,638.14,628.49,627.29,632.9,631.35,672.11,684.62,629.68,637.66,651.73,649.11,650.18,644.1,646.36,652.68,643.5,624.43,618.95,597.14,599.28,627.06,626.7,623.84,623.84,636.47,630.87,636.83,682.48,666.03,638.74,652.2,659.59,654.59,656.02,684.86,679.38,736.47,710.01,827.18,822.05,805.84,906.91,932.06,922.88,925.74,1013.59,1016.81,1033.49,1011.32,980.21,916.33,984.62,975.45,969.01,982.36,973.3,966.51,986.53,998.93,990.23,1029.2,1025.27,998.81,1019.67,1082.48,1098.69,1075.33,983.79,977.47,977.47,937.9,976.28,941.36,909.89,928.49,940.76,913.71,912.4,893.09,928.96,926.1,890.7,903.69,930.39,947.32,974.61,977.23,1011.44,974.97,1026.82,1006.91,1033.25,1031.11,990.46,1004.65,1016.45,1003.69,990.82,991.3,977.35,972.11,943.98,946.6,976.88,980.1,940.17,910.61,929.92,897.38,890.35,912.75,969.61,989.27,1023.6,990.7,929.56,968.77,975.45,970.56,997.97,993.56,983.79,1019.55,1008.82,1016.81,1013.95,1033.49,1033.49,1039.21,1104.41,1104.05,1117.28,1100.24,1120.86,1121.22,1107.51,1070.68,1092.49,1092.37,1129.68,1157.57,1154.35,1154.23,1143.27,1111.2,1110.37,1091.18,1094.28,1094.28,1091.78,1080.1,1100,1093.09,1100.12,1105.72,1076.64,1134.21,1127.29,1159.12,1136.59,1093.92,1082.12,1051.37,1051.37,1066.15,1057.81,1090.94,1105.96,1121.93,1128.84,1058.88,1043.15,1020.74,1044.82,1059.12,1047.56,1046.96,1047.68,1090.23,1083.55,1100.72,1104.41,1117.64,1117.64,1090.11,1071.99,1056.5,1067.7,1017.52,1010.01,1036.23,982.36,1007.27,1029.68,1002.74,963.77,926.7,935.88,881.53,936,923.96,968.18,966.03,983.31,986.29,984.86,931.11,942.31,957.09,934.21,911.56,908.46,922.65,919.43,905.84,935.64,966.51,966.51,970.56,970.68,979.74,993.44,986.41,936.59,955.78,936.23,989.39,979.14,966.75,944.82,972.71,942.31,986.41,1018,1015.61,1001.43,1000.12,972.82,936.23,936.95,927.65,928.37,939.33,905.72,915.73,889.63,871.16,889.03,889.75,887.25,908.58,930.39,919.79,923,928.01,933.73,934.68,954.47,954.47,963.17,977,956.85,972.35,969.61,964.12,953.04,972.11,969.13,971.99,959.12,954.83,1007.87,1008.94,984.39,996.19,999.05,1026.22,1020.5,1037.9,1066.98,1119.55,1112.16,1128.72,1128.72,1125.98,1079.14,1069.61,1083.43,1082.36,1075.8,1061.38,1036.11,1023.72,1031.94,1038.26,1065.67,1087.13,1098.33,1094.4,1084.98,1167.22,1227.06,1265.67,1294.76,1341.6,1415.61,1339.09,1312.4,1282.24,1269.13,1283.43,1269.37,1317.64,1281.05,1282,1232.9,1236,1247.32,1296.42,1283.08,1290.82,1278.55,1327.77,1326.82,1319.67,1310.97,1301.55,1310.13,1310.13,1300.95,1265.43,1265.2,1253.87,1249.11,1260.19,1258.64,1266.03,1238.14,1210.37,1225.51,1244.1,1265.2,1261.03,1289.15,1210.01,1196.07,1226.46,1221.1,1195.95,1213.47,1235.28,1268.77,1252.2,1247.68,1251.97,1301.07,1334.8,1336.35,1387.72,1386.53,1387.25,1422.29,1428.13,1458.4,1465.2,1457.45,1444.1,1433.02,1492.61,1521.22,1555.78,1638.86,1625.03,1789.75,1774.97,1667.1,1740.29,1762.69,1746.01,1817.04,1803.81,1847.68,1852.32,1817.88,1786.89,1880.81,1880.81,1845.17,1929.8,1887.6,1777.23,1795.95,1716.45,1657.45,1726.46,1731.11,1646.01,1651.37,1594.76,1616.21,1746.13,1652.44,1641.84,1618.59,1719.31,1714.9,1741.84,1741.84,1839.81,1825.39,1767.1,1730.04,1715.14,1790.7,1721.33,1622.77,1623.72,1573.3,1573.3,1636.59,1638.5,1582.12,1631.47,1631.47,1572.47,1528.84,1452.8,1416.09,1388.92,1324.55,1319.55,1222.88,1254.35,1361.74,1391.9,1463.17,1431.23,1473.18,1474.02,1528.37,1583.43,1499.05,1348.99,1361.98,1447.79,1402.74,1339.33,1356.73,1356.73,1378.43,1308.22,1389.87,1442.91,1470.08,1356.73,1409.77,1334.68,1292.13,1227.06,1257.81,1323.6,1268.89,1243.03,1218.71,1303.1,1375.09,1331.23,1352.32,1381.64,1368.06,1357.81,1436.59,1426.34,1433.13,1468.77,1420.98,1303.22,1289.51,1317.4,1273.18,1235.64,1236.23,1203.81,1160.55,1133.49,1164.96,1109.18,1109.18,1119.07,1155.3,1120.62,1070.92,1050.54,1080.93,1015.02,1012.04,1068.41,1019.31,1070.8,1086.17,1184.98,1118.83,1136.35,1029.32,1057.57,1047.91,1037.66,1133.73,1123.24,1221.33,1147.56,1152.2,1114.42,1133.13,1086.53,1104.29,1177,1218.83,1218.83,1214.06,1206.44,1294.28,1266.98,1259.24,1254.83,1214.54,1177.59,1130.15,1036.83,1036.83,1064.36,977.95,972.23,972.23,998.69,998.21,982.48,1037.9,1026.94,962.81,929.56,911.44,878.07,878.07,896.31,898.09,945.17,945.77,917.16,910.13,923.96,936.83,966.75,970.56,1023.6,1065.91,1085.7,1050.06,1043.38,1016.09,1070.56,1092.61,1125.98,1153.52,1183.43,1169.13,1238.5,1219.43,1192.73,1138.74,1180.57,1169.49,1201.79,1203.93,1194.28,1171.28,1197.14,1143.62,1106.56,1102.38,1105.24,1158.28,1086.77,1054.71,1036.23,1011.56,981.29,956.38,956.38,938.26,948.87,986.65,1018.47,1008.82,918.12,923.12,913.71,911.92,915.02,896.9,887.72,828.37,810.01,790.23,800.6,814.78,764.48,755.18,787.96,809.3,809.77,808.7,696.54,689.03,686.89,689.51,702.5,666.75,690.82,690.35,682.12,688.56,701.07,699.64,732.66,711.92,698.45,739.09,715.85,711.08,698.81,716.45,741.24,751.85,761.02,714.18,816.09,862.57,876.4,910.25,866.51,880.81,876.88,863.65,896.9,910.61,910.61,895.59,872.35,874.73,925.27,923.48,893.68,877.47,837.54,836,839.93,817.52,842.31,853.99,821.57,792.97,779.62,769.84,775.33,806.67,761.14,769.01,769.01,754.11,745.77,772.59,771.99,771.99,763.05,770.68,742.91,762.34,801.43,811.08,823.12,843.86,846.25,846.25,853.28,840.64,807.03,835.16,912.16,890.35,892.85,895.83,898.69,863.53,895.71,1008.82,1052.56,1026.1,997.38,1023.96,1009.42,991.78,971.16,990.82,1024.43,1015.26,954.47,935.64,935.64,915.02,913.11,950.54,930.75,938.86,936.59,933.13,958.76,971.63,967.34,978.67,1017.52,1001.55,985.34,977.47,1042.31,1068.89,1151.37,1166.15,1153.87,1143.38,1163.05,1195.23,1167.46,1151.49,1127.06,1145.29,1166.63,1168.18,1150.89,1142.67,1103.22,1102.15,1102.15,1138.02,1120.74,1100.48,1097.62,1093.56,1071.16,1070.08,1071.99,1074.02,1053.99,1043.74,998.81,1024.31,1042.19,1065.2,1069.01,1071.63,972.82,1032.3,1070.8,1132.78,1133.02,1156.38,1157.33,1135.4,1160.91,1209.54,1236.59,1286.41,1261.26,1287.25,1288.68,1290.46,1434.45,1514.06,1514.06,1493.09,1408.94,1423.96,1404.77,1405.6,1480.69,1404.41,1442.79,1488.92,1539.81,1484.27,1517.64,1480.81,1431.23,1431.23,1417.52,1336.23,1319.43,1311.2,1281.41,1315.73,1313.11,1325.86,1357.69,1380.45,1380.45,1358.16,1352.56,1348.87,1353.75,1326.82,1365.67,1381.64,1381.88,1410.25,1405.6,1387.72,1314.06,1322.41,1318.36,1346.84,1312.16,1324.2,1346.36,1363.53,1401.67,1303.34,1348.63,1380.45,1392.25,1349.58,1316.69,1313.83,1282.12,1334.68,1327.18,1277.59,1244.82,1256.85,1289.87,1259.36,1304.29,1213.35,1218.71,1223,1262.46,1270.44,1260.07,1304.53,1304.53,1320.38,1302.5,1270.44,1264.48,1255.3,1255.18,1283.79,1270.92,1209.65,1220.14,1211.08,1195.95,1145.53,1146.6,1160.67,1143.74,1168.89,1224.79,1225.51,1230.87,1192.85,1240.41,1226.58,1278.19,1274.97,1299.28,1290.94,1296.66,1252.56,1268.89,1253.16,1217.76,1220.5,1213.47,1192.01,1211.8,1144.93,1116.45,1149.34,1146.36,1174.02,1287.72,1285.22,1337.9,1331.94,1352.2,1353.87,1352.68,1413.47,1392.01,1428.84,1406.44,1428.25,1437.66,1448.51,1420.26,1460.19,1460.19,1457.81,1461.86,1454.23,1476.16,1444.1,1446.84,1413.23,1410.97,1392.37,1530.04,1536.59,1602.03,1640.17,1647.08,1644.82,1658.52,1655.54,1670.44,1614.66,1667.58,1663.89,1663.89,1709.3,1741,1773.06,1756.97,1651.73,1612.87,1621.1,1651.73,1742.31,1779.02,1770.44,1764.24,1746.84,1746.84,1892.01,1909.06,1938.86,2076.64,2004.53,2007.39,2125.03,2149.34,2112.63,2119.55,2050.77,1998.69,2031.94,2117.52,2076.64,2000.95,2037.43,2018.47,2055.78,2048.99,2044.58,2129.92,2106.79,2072.35,2072.35,1974.85,1958.16,2167.58,2103.93,2097.85,2121.57,2104.17,2294.76,2415.26,2447.68,2444.93,2510.49,2519.43,2471.87,2364.6,2416.69,2321.69,2229.56,2277.23,2272.35,2162.34,2142.19,2129.68,2141.24,2129.08,2120.02,2140.52,2151.25,2151.25,2185.22,2129.92,2154.59,1976.52,2031.23,2025.03,2035.52,1992.13,2032.18,1946.13,1910.85,1948.27,1835.76,1848.39,1747.79,1771.63,1814.9,1808.58,1832.66,1876.04,1909.42,1887.72,1719.55,1742.07,1794.99,1856.73,1840.64,1830.99,1816.33,1810.73,1794.52,1825.51,1903.1,1938.26,1960.31,1982.48,1962.57,1972.82,1912.16,1982.84,1982.84,2045.41,1968.3,1987.49,1989.27,1949.34,1906.91,1980.57,1987.84,2000.83,1911.08,1894.64,1909.89,1905.84,1902.62,1887.96,1843.03,1843.03,1928.25,1921.69,1910.01,1910.01,1877.71,1900.72,1933.37,1879.5,1958.4,1953.52,1953.52,2048.87,2129.8,2110.85,2192.61,2168.53,2164.6,2143.38,2116.21,1900.24,1856.61,1806.67,1857.81,1835.52,1723.84,1648.63,1668.53,1665.67,1650.06,1722.05,1579.74,1579.26,1606.91,1551.61,1533.61,1624.79,1600.36,1630.15,1682.12,1677.59,1756.38,1770.68,1850.77,1864.12,1880.93,1808.1,1847.2,1787.72,1793.8,1744.46,1734.09,1770.68,1770.68,1632.18,1679.02,1661.98,1601.31,1646.6,1702.5,1786.17,1797.02,1815.38,1812.63,1797.62,1767.46,1868.18,1858.76,1868.3,1887.01,1931.11,1996.31,1958.88,1955.66,1904.05,1904.41,1941,2036.95,2037.78,2059.59,2038.38,1956.85,2001.07,1969.85,1866.98,1860.91,1862.34,1859,1882,1836.59,1822.53,1828.84,1862.1,1906.08,1981.53,1771.16,1717.16,1690.82,1677.12,1688.44,1729.44,1785.7,1763.41,1756.26,1711.92,1660.31,1654.83,1607.87,1655.9,1661.38,1640.05,1638.74,1648.99,1682.12,1641.48,1623.84,1623.84,1635.04,1693.21,1692.25,1716.21,1684.86,1651.85,1559.83,1522.53,1551.25,1556.62,1512.63,1510.01,1490.11,1447.08,1416.92,1420.86,1485.1,1505.24,1505.24,1490.58,1492.13,1459.36,1439.69,1437.78,1494.28,1544.1,1517.64,1452.2,1452.2,1383.08,1398.33,1383.67,1429.8,1411.68,1447.68,1447.68,1457.45,1474.97,1466.51,1464.12,1370.8,1360.79,1398.69,1416.69,1382,1361.98,1424.31,1335.04,1312.99,1282,1316.81,1324.2,1331.59,1332.66,1348.03,1348.03,1362.1,1366.98,1360.79,1321.1,1288.56,1239.09,1248.39,1186.05,1190.23,1170.8,1200.83,1211.8,1178.19,1195.59,1151.73,1153.28,1201.31,1169.37,1203.46,1246.6,1233.73,1266.15,1277,1268.65,1356.97,1368.41,1313.35,1271.16,1230.27,1224.55,1225.03,1227.18,1118,1022.17,996.9,932.18,1154.23,1057.21,1113.23,1126.34,1135.76,1052.32,1042.91,1042.91,1019.79,1028.13,1077.35,1125.98,1151.97,1148.87,1144.93,1160.31,1151.97,1177.59,1198.93,1175.45,1196.19,1212.16,1225.74,1288.68,1340.41,1403.1,1370.56,1396.54,1367.58,1352.92,1335.64,1319.55,1314.78,1314.78,1365.43,1345.17,1347.2,1319.79,1366.27,1398.21,1413.35,1378.9,1384.86,1450.89,1468.89,1443.86,1412.4,1384.51,1506.44,1514.9,1511.2,1511.2,1528.49,1544.46,1649.94,1709.18,1712.51,1714.06,1691.3,1622.29,1651.01,1643.74,1643.74,1606.67,1642.67,1649.7,1718.24,1745.17,1743.03,1854.71,1907.99,1911.92,1871.16,1871.28,1844.1,1890.94,1932.3,1984.15,2069.85,2114.9,2139.57,2101.43,2046.48,2107.03,2077.59,1944.22,2054.83,2059.12,2053.4,2085.22,2198.09,2156.73,2115.73,2099.4,1985.1,1969.01,1951.25,1999.52,1947.08,1985.94,1992.01,2009.3,1938.38,1938.38,1934.68,1932.42,1928.37,1801.43,1804.65,1857.21,1901.55,1855.42,1889.99,1920.86,1912.51,1897.02,1882.24,1875.92,1904.53,1917.76,1917.52,1922.17,1900.6,1923.24,1928.37,1954.83,2023,1962.69,2428.01,2520.98,2807.63,2775.8,2561.38,2579.5,2599.4,2843.86,2795.71,2778.07,2867.22,2837.07,2744.1,2800.83,3014.54,3094.99,3075.21,3150.54,3037.43,3052.68,3094.76,2980.33,3055.18,2833.13,2783.55,2907.99,2830.99,3085.7,2955.42,2941.72,2866.75,2744.82,2664.48,2455.54,2428.84,2563.17,2456.85,2553.52,2553.52,2592.73,2619.31,2565.44,2593.56,2574.25,2597.97,2635.4,2641.48,2639.09,2639.21,2512.28,2474.14,2493.09,2361.26,2396.42,2543.86,2561.98,2561.38,2563.05,2563.05,2562.46,2569.84,2566.63,2552.56,2663.53,2635.04,2554.83,2503.22,2439.57,2421.57,2475.45,2633.73,2665.08,2716.57,2763.17,2763.17,2764.24,2977.35,3024.2,3095.11,2995.35,3003.93,3012.4,3005.72,2821.57,2935.28,2885.7,2386.05,2294.4,2484.39,2574.49,2545.53,2545.65,2454.59,2471.04,2471.04,2420.5,2385.22,2423.96,2385.58,2343.27,2548.75,2513.23,2427.65,2386.29,2367.34,2275.92,2408.46,2377.23,2293.56,2415.73,2422.29,2441.36,2356.85,2305.01,2343.03,2339.81,2377.35,2446.6,2399.64,2415.73,2447.79,2625.39,2428.72,2407.51,2336.59,2424.67,2505.48,2592.37,2592.37,2624.31,2640.41,2763.05,2820.5,2920.62,2941.95,3040.17,3076.52,3316.57,3318.12,3277.12,3390.82,3616.92,3639.21,4145.53,3988.44,3852.32,4018,4225.15,4297.26,4070.8,4234.33,5022.53,4868.41,5425.39,5468.3,5343.15,5309.89,5359.95,5054.83,5017.76,4935.04,5334.68,5358.64,5572.23,5572.23,6005.84,5906.32,6175.09,6151.37,6080.21,6216.21,6466.27,6236,5558.76,5844.22,5667.58,5392.13,5821.81,6097.38,6522.77,6046.36,6108.22,6404.89,6404.89,6574.85,6196.07,6194.76,6347.68,6216.69,6430.15,6923.84,6446.72,6171.87,6171.87,6579.86,6151.49,6166.98,6516.33,6649.46,6369.37,6533.13,6306.79,5970.68,5908.94,6002.03,6489.03,6583.19,6432.54,6221.1,5899.28,5418.59,5119.9,5785.34,5675.21,5776.4,6180.93,5745.53,5831.7,5761.14,5596.66,5653.4,5756.02,5756.97,6130.99,6030.99,5773.42,5559.24,5595.47,5640.64,5443.98,5711.32,5732.18,5681.41,5549.22,5610.49,5478.07,5447.68,5436.95,5692.13,5692.13,6027.89,6210.96,6002.38,6151.73,5880.93,6009.54,6108.46,6496.9,6672.47,7336.35,7434.68,7325.51,7500.12,7516.45,7245.17,7241.6,7291.54,7338.86,7555.54,7529.8,7740.4,7697.97,7397.85,7247.91,7082.72,7217.28,6803.58,6701.19,6302.15,6412.99,6373.54,6587.84,6053.99,6159.59,6332.3,6677.71,6894.4,6751.13,6016.69,5564.24,5767.58,5825.74,4820.02,5352.09,6061.74,6140.76,6589.99,6976.16,6365.43,6010.49,6000.12,6318.71,5830.63,5058.28,5404.77,4925.74,4839.45,4839.45,5060.07,5098.69,5487.01],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.48,100.72,102.3,103.67,105.11,105.5,105.55,106.79,105.96,107.22,107.53,107.49,108.2,107.91,107.87,108.02,108.02,108.17,108.17,107.94,108.56,108.56,109.37,109.45,109.42,109.57,109.17,109.08,109.14,108.44,109.68,108.7,108.38,108.68,108.56,108.86,107.99,108.27,109.74,109.51,108.99,107.65,106.59,107.52,107.35,107.99,106.84,106.75,106.83,108.14,107.91,109.05,109.17,109.66,109.24,109.17,109.28,110.17,110.17,110,109.01,109.18,109.52,111.85,111.67,112.29,111.76,111.68,111.83,112.5,112.71,112.69,112.16,112.48,113.49,113.77,113.41,113.15,112.86,113.9,113.63,113.4,114.32,114.66,114.87,115.5,114.58,114.87,114.57,115.13,115.34,114.83,114.49,114.44,113.77,113.77,113.77,112.5,112.87,113.5,113.5,118.03,118.22,118.07,117.56,117.44,117.44,118.05,118.32,119.69,120.71,120.16,120.39,120.28,119.55,120.01,120.16,120.16,118.27,117.53,118.34,118,118.61,118.33,118.33,118.08,118.08,117.49,117.28,117.69,118.5,118.5,117.26,117.09,117.58,118.31,116.92,117.38,117.03,116.31,116.92,118.1,117.48,117.27,117.31,116.92,117.51,116.74,116.65,114.53,113.56,115.2,114.8,114.76,114.22,114.28,114.75,114.3,115.98,116.39,116.33,116.01,114.77,115.48,115.46,113.88,113.93,114.6,115.18,115.25,114.41,113.8,113.8,114.13,114.36,115.72,115.67,115.99,114.43,113.28,112.38,113.85,114.22,114.97,114.22,113.69,112.95,114.01,113.45,113.65,113.45,112.87,111.79,112.3,112.88,113.62,113.18,112.86,113.29,113.75,113.75,115.32,115.89,116.24,116.35,115.99,116.36,116.5,116.32,116.78,116.84,116.72,116.67,117.29,117.57,118.6,118.86,118.96,118.61,119.22,118.88,119.12,118.73,119.02,118.96,118.92,118.98,119.03,119.42,118.84,118.94,119.07,119.13,118.49,120,120.5,120.82,121.21,121.99,121.7,121.74,121.49,120.71,120.59,119.19,118.57,117.93,117.33,116.98,117.61,117.04,117.5,118.09,117.54,117.85,118.15,117.59,118.23,118.44,117.78,116.38,117.99,117.8,117.51,117.89,118.49,118.19,118.79,118.17,117.33,117.47,119.08,118.19,117.21,117.81,117.24,117.24,117.24,117.13,116.28,115.6,115.6,115.8,117.75,119.03,119.32,119.53,119.1,118.62,119.19,119.16,119.5,119.2,119.46,120.39,120.93,121.16,120.2,119.77,120.34,120.19,119,119.08,118.03,116.24,114.77,112.01,113.97,111.43,109.73,111.13,110.23,111.18,111.83,113.06,112.43,113.33,113.17,113.23,113.54,114.26,114.09,113.46,112.15,109.69,110.7,110.78,111.43,112.61,112.85,113.15,112.09,111.88,112.64,113.41,112,112.57,112.21,110.47,108.81,108.17,109.43,109.91,110.9,110.9,110.9,110.42,110.21,113.16,112.44,112.66,113.45,112.83,113.63,113.76,113.53,114.75,115.17,115.03,115.28,115.91,115.83,115.01,115.67,116.09,116.68,116.68,117.25,116.43,117.14,117.59,117.38,117.78,117.78,117.64,117.64,117.6,117.55,118.52,117.91,117.91,118.35,116.85,116.19,115.98,114.9,113.1,113.53,112.39,113.94,114.47,114.05,114.18,114.15,113.74,114.82,114.67,114.8,116.37,115.64,114.37,113.34,113.48,112.29,113.55,111.16,111.14,112.08,111.04,112.03,111.26,112.38,112.57,113.52,113.77,114.17,114.59,112.91,113.68,113.97,113.79,114.07,114.98,114.54,114.16,113.96,114.92,114.43,115.78,116.37,115.88,116.32,116.32,114.46,114.89,114.92,115.62,115.26,115.28,113.04,112.49,112.49,110.82,111.43,111.28,111.97,112.56,112.84,112.81,113.08,114.02,113.74,114.03,113.2,111.94,112.01,110.83,109.39,108.74,108.66,109.18,109.26,109.75,109.99,110.35,110.4,110.8,111.14,112.28,113.19,112.52,112.83,113.27,113.82,112.15,112.64,111.81,112.36,111.35,110.38,109.2,109.59,107.78,105.88,105.39,105.92,107.47,107,105.96,105.93,105.25,103.63,103.28,104.4,103.43,104.09,103.83,105.49,105.72,106.05,106.15,105.82,107.1,106.82,106.55,105.38,106.4,105.75,105.26,104.94,104.27,102.81,104.06,103.16,103.5,104.68,104.47,104.53,104.72,104.69,106.07,105.22,103.94,100.49,100.91,99.54,100.8,102.54,102.68,102.03,101.08,100.3,100.67,98.98,99,99,99,99,96.91,98.53,98.53,98.53,97.48,100.36,100.09,100.79,101.3,101.48,101.29,100.8,101.22,101.53,101.27,103.43,103.1,102.7,102.68,103.15,104.36,103.51,104.04,104.31,104.24,104.62,104.43,106.07,106,103.95,103.45,104.44,105.27,105.65,105,106.94,107.05,106.88,107.54,107.68,107.9,108.22,108.52,108.31,108.82,109.27,109.44,109.77,109.69,109.17,108.33,109.02,109.01,109.65,110.26,111.72,111.78,112.47,111.26,111.1,109.06,108.89,109.52,109.6,109.55,110.58,111.69,112.03,113.35,113.56,113.74,113.43,112.74,112.99,113.34,113.75,113.84,114.27,114.74,115.45,115.45,115.45,115.6,115.56,115.21,115.49,115.54,115.96,115.96,115.11,115.56,114.25,112.21,112.74,110.55,110.89,109.56,111,111.71,113.45,113.02,111.18,111.73,111.74,109.77,110.55,110.99,110.49,108.8,108.8,108.23,108.88,109.98,110.19,110.14,111.46,111.46,112.21,111.73,111.86,111.49,111.62,113.92,113.98,114.42,114.38,114.01,113.64,113.59,113.57,114.61,115.39,115.74,116.81,116.93,116.4,116.26,115.8,115.52,115.37,115.4,115.55,116.18,115.53,114.91,114.82,115.14,116.56,116.56,115.81,116.28,116.25,114.25,114.38,114.38,111.39,109.24,108.6,109.21,111.36,109.99,109.75,110.76,108.5,108.31,109.84,111.16,110.53,112.01,111.31,110.01,110.49,111.2,111.03,112.55,113.06,113.25,112.86,113.85,114.97,115.32,115.31,115.44,116.03,116.76,117.13,116.08,116.18,116.4,117.21,117.83,116.69,116.53,115.9,116.54,116.99,117.77,116.08,112.61,112.75,113.72,114.53,113.26,114.22,115.27,117.78,117.33,118.73,118.75,118.4,118.09,118.78,118.93,119,119.48,119.59,119.62,119.5,119.44,118.92,119.56,120.92,121.3,121.7,122.29,122.06,121.97,122.48,122.06,121.7,122.46,122.24,121.96,121.54,121.4,121.65,122.33,122.26,122.5,122.22,122.19,119.65,119.14,120.75,120.36,121.82,121.15,121.14,121.66,122.28,123.1,124.47,123.57,123.36,123.37,124.6,124.6,124.6,124.6,124.6,124.79,123.67,123.67,123.67,124.49,123.81,124.03,124.47,125.24,125.03,124.7,124.54,124.35,124.52,125.64,125.34,125.01,124.38,123.29,124.68,121.34,122.71,123.27,121.77,120.12,120.79,123.14,124.64,125.55,125.32,125.15,126.22,127.17,126.91,126.72,127.13,126.58,127.52,126.13,125.38,120.36,117.87,118.04,114.02,109.85,110.16,111.25,112.85,110.97,106.63,97.63,96.01,95.86,83.97,85.32,80.84,83.49,78.71,80.97,84.08,82,89.58,92.38,93.96,90.03,91.25,91.95,88.43,88.7,87.86,92.25,94.28,94.07,95.44,95.44,95.44,96.26,92.65,92.79,95.29,95.99,92.09,93.53,94.11,92.68,95.09,96.74,98.85,96.6,96.6,92.92,94.88,93.82,95.04,95.95,95.14,95.16,92.73,91.07,91.41,96.07,95.76,97.08,97.08,95.86,98.03,98.95,100.66,102.09,100.63,100.63,104.22,107.87,107.61,111.66,111.06,109.56,108.67,103.75,104.05,103.48,106.98,107.8,107.22,107.86,106.95,108.84,105.45,106.2,105.71,106.63,106.7,106.52,109.54,108.69,110.53,109.59,108.42,107.59,108.75,110.53,109.58,111.46,111.03,111.04,111.79,112.35,111.21,111.24,109.23,108.97,108.99,108.88,105.85,104.73,107.17,107.37,107.83,106.91,107.31,107.55,109.94,110.96,110.29,109.04,109.07,108.53,109.46,108.02,107.55,109.92,109.86,110.75,109.9,109.39,107.97,108.14,110.12,109.01,107.58,109.34,107.8,109.69,109.3,109.4,109.43,109.94,110.16,109.42,108.34,104.29,104.39,104.92,104.24,103.5,106.34,106.05,105.37,105.38,105.28,106.24,106.68,106.68,107.42,107.99,108.81,108.19,107.99,105.34,107.08,106.98,106.5,104.94,104.63,105.54,102.45,101.31,97.77,97.66,97.6,99.62,102.23,104.29,106.09,105.71,112.44,113.58,114.4,113.11,113.23,114.36,114.43,114.89,113.89,114.41,114.25,115.74,115.87,115.84,116.39,115.23,116.31,116.18,116.04,116.77,116.47,116.33,116.43,116.21,115.01,115.6,116.18,116.89,117.48,116.98,113.78,115.39,116.77,116.77,116.77,117.96,118.16,117.84,117.84,117.6,117.05,119.14,119.51,120.26,119.45,119.17,119.32,120.14,118.76,118.86,118.62,119.57,119.38,118.85,117.23,118.54,116.67,117.36,114.86,116.49,118.46,119.1,120.16,120.61,120.93,120.79,120.37,121.14,121.93,123.2,122.94,122.07,121.45,122.52,122.07,121.71,122.27,121.59,119.98,122.29,122.33,122.49,122.23,121.07,124.16,124.91,126.03,126.88,126.47,126.36,127.05,127.01,127.6,126.59,126.49,126.26,126.45,126.45,127.57,128.11,129.54,129.31,130.19,130.19,130.19,130.99,130.54,131.24,131.27,130.71,130.88,131.19,131.75,133.06,132.63,130.01,131.19,132.46,132.41,132.66,132.36,132.47,131.87,131.14,131.98,129.49,132.06,131.95,133.1,132.74,130.19,130.24,130.24,132.55,132.2,132.15,129.88,131.97,132.82,132.82,133.16,133.02,133.26,134.3,133.27,134.34,134.89,134.58,134.92,135.19,135.14,135.17,135.14,136.15,136.35,136.71,136.98,137.19,134.72,135.68,136.03,134.48,136.01,135.95,134.94,135.52,134.09,134.57,134.75,134.85,133.71,134.56,131.7,134.22,135.05,135.09,135.25,133.83,133.15,129.61,130.53,132.85,133.92,135.57,135.36,134.11,135.37,135.82,134.92,135.82,135.86,136.75,137.28,137.73,137.82,138.17,138.78,139.44,139.55,138.65,138.45,138.22,136.09,136.84,137.79,137.85,137.95,137.57,138.27,138.53,138.45,139.47,139.63,138.63,140.09,139.39,137.82,137.81,137.59,138.22,138.29,136.79,137.57,136.29,133.41,135.19,136.93,138.4,137.2,137.43,133.91,134.62,133.56,133.14,131.85,134.13,132.39,135.22,134.39,134.36,133.79,134.72,136.89,138.01,136.97,137.47,137.65,137.11,138.2,138.18,139.36,139.26,139.69,140.24,141.22,141.74,142.19,142.97,143.95,143.6,143.34,143.48,143.78,144.19,144.71,145.22,145.19,144.63,143.73,143.14,141.33,141.08,141.65,134.93,135.58,134.05,137.88,135.53,134.61,136.49,141.08,139.66,138.84,138.54,138.01,136.74,137.24,138.63,137.29,135.51,137.74,139.13,140.74,140.74,141.47,142.26,141.37,142.07,142.07,142.92,144.1,144.91,142.69,142.06,139.87,141.26,142.41,142.39,140.95,141.94,140.48,140.82,141.86,139.54,133.76,134.55,137.4,138.07,136.49,137.73,139.38,139.3,136.62,134.83,135.95,136.23,138.7,138.47,137.09,134.1,136.71,136.5,135.7,134.42,131.5,131.49,131.09,126.34,131,129.47,124.25,126.05,123.45,117.32,115.88,115.65,124.25,120.47,121.64,123.43,123.33,128.33,128.19,128.75,128.07,129.53,127.66,127.46,127.61,128.25,132.04,130.62,128.75,129.29,130.36,129.26,126.19,125.44,127.3,126.68,126.41,126.29,126.98,126.98,126.98,126.39,128.57,129.6,126.69,123.97,122.78,123.22,124.61,125.47,123.14,124.09,122.9,121.96,119.74,116.36,117.28,120.35,119.22,122.19,121.59,123.44,121.77,119.87,120.66,122.35,120.34,121.32,121.32,125.66,126.75,125.02,124.04,125.21,124.83,124.83,125.59,125.01,122.88,118.75,115.56,114.66,116.54,113.1,113.44,114.48,115.28,114.31,113.37,116.57,116.76,117.1,115.95,113.98,113.77,113.9,110.85,112.9,115.09,115.69,114.54,115.05,113.96,112.06,114.72,115.87,118.36,118.29,118.66,118.66,118.91,117.96,119.03,120.5,122.34,122.34,121.57,123.15,123.87,122.91,123.96,122.58,123.7,123.95,124.61,125.03,125.54,123.92,124.63,123.07,120.69,120.51,121,121.23,118.89,117.8,117.52,116.04,114.05,116.94,115.14,115.48,115.54,115.88,117.79,120.31,118.32,117.7,116.85,115.49,115.46,114.39,115.21,113.07,110.48,110.28,109.82,110.04,108.18,109.48,110.27,114.96,113.75,113.28,111.37,110.75,110.21,109.92,110.93,111.57,113.55,114.28,114.53,115.24,114.7,116.39,118.3,118.95,118.92,119.2,119.35,120.46,119.5,118.55,121.69,122.36,123.37,123,126.91,127.63,128.26,129.17,128.1,127.96,129.49,128.98,129.66,130.2,130.72,130.73,129.84,129.81,130.81,131.46,131.24,130.54,129.96,129.36,129.37,130.08,129.39,131.54,131.15,126.55,125.5,125.74,125.45,127.75,126.14,125.93,125.93,126.46,125.66,127.02,125.16,125.16,128.09,131.11,130.63,132.56,134.23,133.87,135.26,136.15,136.95,137.15,137.72,137.72,135.08,135.93,136.95,137.02,136.86,137.71,137.84,137.2,137.36,137.63,139.93,140.48,138.75,138.88,138.87,140.22,138.5,139.93,139.85,141.21,141.78,141.04,140.92,140.23,139.98,140.49,137.87,140.15,139.84,139.09,139.91,141.7,142.32,141.17,141.49,141.41,139.54,135.16,137.89,133.12,135.83,134.11,135.91,137.96,138.43,138.8,136.28,137.4,137.52,139.6,141.39,142.36,142.23,142.37,141.81,142.18,142.18,142.18,142.97,142.99,143.95,144.86,144.1,144.97,144.96,144.67,145.45,145.23,144.44,143.44,143.78,143.83,143.83,141.7,142.2,141.44,143.2,143.47,142.63,142.09,142.19,142.46,142.41,142.38,142.63,142.63,145.01,144.69,143.27,140.67,140.87,143.11,143.11,141.59,139.16,140.47,142.64,141.65,141.71,141.6,141.79,141.53,142.41,143.44,144.38,144.02,145,143.93,143.29,142.62,142.02,140.93,141.23,142.04,143.34,143.67,145.14,145.11,144.87,143.54,139.33,139.78,140.43,141.42,143.86,144.9,145.17,143.74,144.17,143.92,144.3,144.88,144.61,144.88,143.39,146.73,147.36,147.52,147.52,143.07,142.02,142.95,143.11,141.5,142.44,144.64,142.57,142.87,141.49,141.35,139.49,139,139.39,140.56,140.77,139.63,139.77,141.66,142.74,142.37,141.77,141.3,141.2,140.85,139.83,139.26,139.8,140.36,139.96,139.34,141.2,141.7,140.08,139.98,141.08,138.98,138.81,137.49,136.23,136.31,137.3,137.73,136.51,135.12,135.26,135.26,136.74,135.68,138.74,138.6,138.51,136.46,136.91,137,135.46,134.95,132.78,133.35,134.13,134.39,133.6,132.44,132.9,133.99,135,137.57,137.73,137.2,137.03,137.86,139.53,138.48,139.63,141.6,142.38,141.95,143.21,143.27,142.92,143.58,143.89,144.25,143.66,143.45,144.2,144.59,145.78,145.66,146.91,147.91,147.6,149.24,149.79,149.67,149.46,149.76,150.1,149.16,149.63,149.58,149.29,149.18,149.18,149.18,149.4,148.94,149.18,149.18,146.76,147.61,147.26,147.99,147.38,147.44,146.56,147.81,146.97,146.7,145.27,146.92,146.78,147.82,147.34,150.58,151.18,152.94,153.06,153.83,153.36,153.04,153.57,153.59,154.76,154.37,155.42,155.59,156.59,154.71,155.37,156.49,157.23,157.15,157.05,157.55,160.19,160.76,160.49,161.19,161.13,160.93,161.49,162.09,161.44,162.17,164.11,163.68,162.67,164.41,164.98,164.74,164.5,164.39,165.22,164.97,166.69,165.99,166.42,167.08,167.66,167.72,167.72,167.72,166.35,167.25,167.3,165.45,166.48,164.66,164.99,163.86,163.48,164.45,162.22,162.13,162.87,162.26,162.88,165.23,164.63,162.95,165.19,164.34,162.36,162.36,161.35,162.37,163.54,165.49,166.22,166.22,167.77,167.57,167.61,168.29,167.35,167.08,167.08,166.51,165.79,166.2,166.13,166.92,165.96,163.75,164.38,164.42,165.08,163.42,166.14,167.24,166.66,165.51,163.81,166.1,162.84,159.66,161.02,162.17,161.18,163.24,161.9,163.35,162.85,162.19,161.75,161.47,162.65,161.87,163.83,164.55,164.28,163.97,161.78,163.61,164.18,166.38,164.41,163.24,161.38,160.68,159.26,161.58,162.22,160.41,158.74,160.43,158.87,159.72,160.77,160.77,153.04,150.83,150.95,154.01,154.03,154.25,154.14,154.9,155.98,158.62,159.7,160.72,160.26,161.18,161.17,161.97,161.55,161.62,162.09,163.85,163.58,164.07,162.08,159.95,158.86,156.32,157.66,156.62,157.16,158.83,159.82,159.28,160.37,159.53,163.1,160.72,161.19,163.01,162.22,166.04,167.19,164.98,163.45,163.75,162.37,163.48,163.96,163.28,164.39,163.98,165.09,166.32,163.21,161.95,163.22,164.51,163.02,162.96,162.41,162.83,163.09,163.97,163.31,161.19,159.28,160.93,160.08,160.68,158.39,160.08,158.46,160.15,156.54,156.4,159.47,158.19,158.05,156.76,156.05,156.91,158,158.36,157.11,156.16,157,158.51,159.91,160.95,162.29,163.37,164.23,164.48,163.37,163.62,163.83,163.91,163.22,163.07,163.55,160.97,160.42,160.11,160.11,160.11,160.11,161.63,160.65,160.65,160.65,160.72,164.52,165.35,164.84,165.55,164.21,163.45,164.32,166.03,168.49,169.86,170.39,170.44,171.75,172.14,172.2,171.18,171.42,172.57,174.27,174.43,172.15,173.69,173.91,176.73,175.7,176.78,177.86,178.35,181.48,181.24,182.11,182.58,180.18,180.17,180.63,179.93,179.74,182.38,180.55,180.26,182.8,177.74,181.1,182.13,180.42,177.73,175.19,176.82,175.8,178.3,179.66,180.96,181.7,179.84,178.95,178.68,180.64,178.55,177.54,175.9,173.16,175.53,174.99,168.7,160.95,153.63,157.5,152.5,158.99,157.94,162.04,163.99,163.86,162.83,162.83,162.83,163.69,168.22,168.76,170.05,170.59,170.3,170.25,170.25,174.37,174.3,173.65,172.56,174.5,175.18,177.91,178.7,178.27,178.56,179.07,179.06,179.96,179.96,178.97,175.73,178.01,178.67,177.45,177.45,177.06,176.69,177.36,178.33,178.51,179.16,179.16,178.67,177.93,176.87,174.55,176.17,174.49,173.77,171.46,172.67,172.28,174.76,173.28,173.01,175.71,174.97,174.28,175.48,176.28,174.49,176.23,177.23,179.67,179.42,177.62,177.2,176.65,174.8,177.41,176.82,176.28,174.55,176.32,176.68,176.58,176.1,177.47,177.94,175.52,175.52,172.96,173.2,173.65,175.92,176.44,175.91,176.05,177.77,179.31,179.76,179.3,180.91,180.55,180.21,181.07,179.61,177.62,177.93,178.05,176.57,177.07,174.57,175.69,176.4,175.46,176.93,177.13,176.89,177.72,177.85,179.49,177.25,177.16,180.03,180.09,179.55,180.55,180.29,179.64,181.45,181.69,182.45,184.14,186.27,186.46,185.71,185.21,186.4,185.6,182.49,183.71,183.18,184.92,186.47,185,187.43,187.62,186.05,187.01,187.22,188.42,188.2,188.25,188.03,186.81,187.37,186.74,187.04,185.13,183.65,186.89,188.91,190.94,189.47,187.85,186.11,182.6,182.85,183.77,181.96,182.41,183.9,186.59,186.51,187.01,186.99,187.6,187.88,188.65,188.85,188.9,188.66,188.33,189.84,188.74,189.79,188.65,187.45,189.43,190.05,189.5,189.68,189.68,189.68,189.68,189.76,191.23,191.23,191.23,195.44,195.71,195.43,194.8,197.87,198.49,198.94,198.12,199.31,198.93,195.51,194.4,194.09,196.51,196.25,196.56,197.78,195.75,194.39,196.23,198.2,197.8,196.98,195.5,197.9,199.9,199.51,199.13,198.33,197.47,197.26,198.68,201.37,199.92,202.29,201.71,201.8,203.67,203.29,202.52,197.52,190.42,193.7,190.79,188.71,187.57,192.58,191.18,189.67,188.61,189.35,190.34,189.27,185.22,181.5,183.91,184.14,186.39,183.63,181.65,182.84,183.76,189.14,187.82,187.82,187.82,185.85,195.1,194.53,195.52,194.82,197.44,195.99,195.75,199.86,197.38,195.65,194.86,194.48,194.11,193.35,192.55,191.9,194.05,194.05,190.16,193.65,198.85,197.05,195.04,194.51,191.64,193.37,193.37,192.27,192.97,193.05,197.17,196.65,198.6,198.6,200.07,200.28,199.77,199.62,199.11,201.51,199.72,201.36,200,200.01,199.6,198.28,199.84,204.15,205.53,206.45,207.86,208.62,207.63,208.23,205.56,205.04,206.78,205.27,205.6,208.78,207.28,209.85,211.57,211.09,208.51,204.72,207.33,206.86,206.9,207.2,206.72,207.31,205.57,205.46,207.38,208.41,204.89,207.22,207.27,207.51,206.17,209.32,209.77,212.03,214.01,213.69,214.54,215.24,215.63,216.14,215.57,215.95,215.76,215.46,213.4,212.62,211.88,213.21,212.74,212.99,213.49,211.97,213.98,211.82,210.13,209.9,210.58,210.92,211.28,211.59,208.23,206.83,208.68,206.55,205.76,206.75,208.61,205.75,208.45,208.67,207.85,206.95,207.95,207.9,208.52,206.83,203.74,205.82,205.94,206.94,203.9,202.14,203.68,204.59,203.47,204.24,203.51,204.69,202.73,201.97,204.8,200.83,200.21,201.79,203.39,203.49,204.79,202.29,203.76,202.73,206.72,205.59,203.58,207.54,208.77,210.93,211.12,210.72,209.45,204.95,203.05,201.71,196.04,200.41,198.08,194.47,198.44,200.9,200.99,202.49],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.88,98.18,98.75,99.37,100.05,99.75,98.05,98.26,98.12,95.82,95.73,94.8,93.84,94.33,93,92.82,92.82,92.82,94.02,94.14,94.97,94.97,95.63,95.44,97.03,97.16,97.07,97.69,98.4,98.29,98.94,97.71,98.08,99.1,98.99,98.21,98.33,98.66,98.48,99.62,99.11,99.11,99.11,98.63,98.02,97.89,99.47,99.53,100.64,101.85,102.35,103.7,103.66,105.5,105.69,104.73,105.59,105.22,106.52,106.36,105.32,104.43,104.1,104,103.58,102.55,102.82,103.41,103.92,102.06,101.79,103.7,104.28,103.85,106.41,106.28,106.99,107.6,105.71,106.02,105.92,104.75,105.39,105.51,104.68,103.86,104.27,104.27,104.78,103.88,103.86,103.65,102.77,103.19,103.15,103.15,103.15,101.53,100.92,101.66,101.59,102.18,103.84,104.3,103.73,103.31,103.31,102.84,102.84,101.98,100.34,100.91,102.39,103.39,103.69,103.95,105.64,105.47,104.96,103.83,103.79,104.87,105.08,105.04,106.87,106.95,107.35,107.35,107.18,107.35,107.83,107.12,107.22,107.27,107.66,107.07,106,106.4,106.29,104.59,104.98,106.35,105.82,105.07,105.16,105.44,106.45,106.12,105.21,105.46,104.78,105.26,104.18,104.94,104.59,103.63,103.26,105.3,106.32,107.94,108.45,109.01,108.72,109.79,109.65,109.05,109.39,109,109.49,109.76,108.73,109.46,111.44,111.76,111.22,111.23,111.75,112,110.82,109,106.88,108.24,108.55,109.36,109.19,108.1,108.69,110.74,110.74,111.71,114.11,114.66,114.19,114.98,114.18,114.08,113.04,113.13,112.5,112.2,112.71,113.43,113.64,113.09,112.22,111.88,113.18,112.47,112.95,113.2,112.3,110.31,110.88,111.56,109.93,110.29,110.29,114.28,115.21,115.21,115.84,115.09,115.43,115.36,116.26,116.45,117.29,116.94,117.48,114.81,116.84,116.16,115.3,116.18,115.71,117.7,116.89,116.33,117.63,117.25,117.29,116.5,117.72,117.02,118.72,118.74,118.12,117.28,115.37,116.6,117.35,116.64,120.04,120.89,118.65,120.38,119,118.33,117.75,116.01,115.74,116.43,116.1,112.84,112.72,114.12,115.56,114.36,116.45,116.57,114.9,115.39,116.68,116.31,117.23,117.8,117.8,117.8,117.44,118.11,118.37,122,122.21,123.36,123.45,123.68,123.89,124.23,124.29,126.05,126.06,129.26,130.09,132.37,133.23,133.48,136.37,137.69,135.34,138.73,138.08,135.35,137.09,135.8,136.86,136.27,128.25,125.69,125.15,120.31,120.3,121.35,123.94,126.72,126.72,126.72,125.32,128.25,126.65,128.74,129.74,127.84,125.17,125.64,123.37,121.22,124.46,123.13,124.69,125.67,128.36,128.86,128.23,128.58,128.11,127.98,127.35,126.58,125.63,122.6,123.3,124.35,121.32,121.29,121.29,121.29,122.69,119.86,119.86,120.98,122.04,124.58,124.59,124.23,123.95,121.39,120.3,121.17,123.73,121.85,121.31,123.78,122.26,120.79,121.98,124.66,124.66,123.26,121.5,120.2,120.97,122.77,123.18,123.67,124.8,126.81,125.76,125.76,124.12,124.9,124.84,124.84,122.22,122.85,121.79,122.47,120.89,118.97,121.09,121.51,123.83,123.93,124.17,125.43,122.98,123.05,123.39,121.67,120.81,119.99,119.99,116.18,116.31,114.88,114.63,113.31,112.4,109.98,109.87,111.94,111.94,109.91,108.29,107.24,107.38,108.86,109.43,107.74,108.7,108.63,108.21,107.07,106.94,106.38,107.99,108.48,110.93,111.95,111.41,111.68,111.67,111.45,110.92,108.5,108.1,108.18,109.84,110.2,111.4,110.62,108.84,108.61,106.5,105.94,106.28,107.48,108.55,109.68,109.32,108.97,111.69,112.18,112.04,110.87,109.94,109.31,110.09,107.62,106.94,106.74,105.47,104.46,103.5,106.17,106.9,105.76,106.72,108.59,109.1,111.47,109.45,109.45,111.05,110.58,111.38,111.38,108.72,109.04,106.62,106.45,105.06,105.34,105.56,102.02,104.11,102.55,103.09,103.09,102.47,103.33,106.05,103.46,103.38,102.87,101.68,101.22,101.08,102.49,103.91,108.04,106.6,107.48,107.57,108.2,105.45,105.54,105.93,105.18,106.7,106.99,107.47,105.8,106,105.6,105.02,106.36,106.3,107.5,107,107.37,110.01,110.26,108.74,105.95,104.82,103.85,103.57,105.31,106.72,104.72,104.65,103.42,103.07,102.01,102.11,101.72,101.72,101.72,101,101.01,102.35,99.41,99.43,101.39,102.34,102.44,104.71,105.08,105.69,104.04,106.17,106.7,106.27,107.53,108.3,107.29,107.47,108.07,109.92,110.01,109.86,110.16,111.56,111.84,111.57,111.57,111.57,111.57,110.76,111.37,111.65,113.21,112.92,110.56,112.7,112.38,113.52,114.29,115.52,117.58,116.7,115.82,114.91,116.32,117.02,117.09,117.18,115.85,112.78,114,115.91,115.3,115.72,116.33,118.02,118.14,117.52,116.7,116.43,113.54,113.54,114.28,114.18,115.04,116.83,116.72,118.33,118.2,118.2,119.22,119.44,118.92,117.45,117.87,117.58,119.5,119.78,118.97,118.97,118.97,118.59,117.91,116.27,116.36,117.65,116.68,116.68,116.83,117.01,113.56,113.84,112.18,109.63,110.5,110.5,108.81,109.22,109.29,108.05,107.49,107.5,107.2,105.14,105.59,105.16,105.3,105.04,105.64,105,105.44,104.54,104.58,104.47,104.47,106.42,107.36,106.09,105.86,105.33,105.42,106.22,108.82,110.41,110.4,110.72,108.59,108.83,110.16,110,110,111.01,110.41,110.32,110.14,108.42,107.67,108.18,109.01,109.06,109.57,109.84,109.66,109.02,110.28,108.88,109.28,109.77,110.49,109.71,108.98,109.36,107.92,107.37,104.61,101.91,101.21,101.02,101.51,101.03,101.07,99.54,99.74,100.11,100.73,102.19,102.43,102.88,102.33,103.06,101.23,101.05,100.89,101.01,101.93,102.13,101.45,104,104.97,105.44,105.31,105.17,106.8,107.08,108.04,107.44,106.17,105.93,104.98,104.89,104,103.83,102.79,103.23,102.59,103.12,103.12,102.94,103.32,102.58,102.58,103.12,102.8,103.3,105.66,106.22,106.14,106.47,107.03,106.55,106.58,106.41,105.65,106.48,105.8,106.85,106.62,105.93,106.48,107.38,109.31,109.96,109.79,110.55,110.01,107.29,108.07,106.34,105.41,105.38,106.71,108.13,107.35,105.64,106.21,107.45,107.33,107.36,106.77,104.14,104.77,104.69,103.66,104.34,105.2,105.21,105.08,106.17,107.3,109.56,108.96,110.84,111.45,111.05,111.5,111.73,111.56,111.56,111.56,113.16,113.48,112.9,114.44,113.76,112.87,113.21,112,114.04,113.9,115.21,114.79,114.18,114.52,115.44,114.55,110.9,112.96,110.71,110.96,110.96,110.96,107.34,104.37,103.52,103.8,105.49,106.08,108.82,108.22,107.7,109.26,110.03,109.53,109.82,110.77,109.23,110.27,110.33,109.08,106.83,106.95,106.16,107.08,104.15,105.99,105.99,106.36,108.45,105.71,100.93,102.64,101.8,98.32,97.55,93.28,93.16,88.96,86.53,92.18,88.47,92.84,96.33,95.5,96.08,95.05,96.99,95.07,96.3,95.94,97.57,99.54,97.87,99.18,99.18,99.18,99.55,98.31,97.78,99.22,99.31,97.2,97.75,98.1,97.61,99.83,100.92,101.5,101.5,101.5,97.04,98.04,99.15,98.71,99.76,100.99,99.39,99.43,97.93,97.8,98.32,99.91,100.06,99.57,95.29,95.69,97,96.72,96.56,96.65,99.41,99.84,100.76,100.76,101.76,101.18,102.31,102.54,100.53,99.4,97.61,99.75,100.18,100.24,100.83,99.87,101.02,100.45,100.45,99.6,98.64,98.65,98.65,101.66,103.55,108.44,107.16,108.65,108.99,106.56,106.91,105.19,105.04,102.44,103.15,104.07,105.59,103.55,104.38,101.91,101.85,102.62,102.95,102.07,101.49,101.42,103.15,103.68,103.13,101.73,100.99,102.64,103.27,103.56,103.78,104.99,105.39,104.26,102.66,103.23,104.49,104.04,104.12,103.13,102.94,101,101.22,101.1,100.48,99.92,98.71,99.37,98.34,97.89,98.59,99.13,99.36,99.53,98.38,99.1,97.45,96.81,96.63,94.73,94.04,94.86,93.83,95,95,95,95.51,96.4,97.34,97.29,97.23,99.86,99.86,100.29,98.69,100.23,100.87,100.97,101.87,101.95,102.36,102.36,101.12,100.72,100.64,98.66,100.45,101.81,102.09,105.93,106.12,107.49,107.02,106.56,106.95,106.6,106.94,106.65,107.56,106.7,106.68,107.83,107.28,106.73,108.18,109.08,106.61,107.76,106.89,107.02,107.4,105.87,105.23,106.02,105.29,105.66,105.57,105.13,105.76,106.61,105.97,105.15,104.97,105.97,105.44,105.44,104.24,105.63,107.79,108.55,108.4,108.91,110.18,109.14,110.75,111.8,113.4,113.07,114.22,114.44,115.87,118.62,120.79,120.19,118.05,120.91,118.23,117.78,114.57,113.31,115.79,117.35,117.79,116.89,116.87,116.86,117.29,119.39,120.1,120.1,120.1,121.67,123.62,121.73,122.39,120.23,120.39,116.35,118.45,113.7,115.78,114.85,117.93,114.49,114.15,111.35,110.93,111.8,114.64,112.95,112.65,114.53,114.82,115.95,114.07,114.3,112.32,109.66,108.61,110.85,110.62,111.41,110.91,113.4,113.4,113.4,113.4,111.91,112.3,110.97,109.93,109.69,111.19,110.25,111.48,112.14,112.07,110.07,110.58,111.88,111.01,111.03,111.35,111.7,109.43,108.3,108.83,108.39,108.73,108.15,107.67,105.45,106.71,104.53,105.18,106.18,107.7,107.7,107.59,108.19,107.57,109.1,109.74,109.66,109.11,110.08,111.1,110.71,109.45,109.23,108.65,108.46,108.21,108.33,108.68,108.68,107.85,106.78,107.05,107.62,106.63,105.84,107.9,107.94,109.97,109.82,108.74,107.79,107.79,105.29,103.86,103.81,102.6,99.29,99.93,100.54,102.23,101.75,102.85,102.63,100.67,99.72,99.38,101.16,99.46,94.57,89.76,91.7,95.18,93.34,94.38,94.22,95.22,93.98,93.75,94.15,96.03,96.52,95.69,94.8,93.66,91.56,92.5,90.13,88.38,89.12,91.98,91.75,90.35,90.55,90.94,92.84,93.72,94.43,93.93,94.73,95.71,95.52,92.84,94.89,93.4,91.81,90.34,89.02,90.38,87.33,87.34,87.34,88.29,86.99,86.77,88.15,88.56,88.21,88.21,86.14,86.08,85.04,88.08,88.71,90.97,89.46,89.46,89.46,90.64,90.69,92.36,93.78,93.75,94.59,94.24,93.6,91.93,91.51,90.59,89.96,89.6,89.53,90.51,89.17,88.89,89.02,90.08,91.47,92.14,91.85,93.26,92.93,91.34,90.68,90.27,89.24,88.91,89.06,86.69,85.91,84.6,85.18,85.99,85.47,83.65,86.2,86.16,87.52,86.72,86.44,85.1,84.34,84.41,83.07,81.3,82.3,82.84,82.94,82.91,82.91,82.84,81.87,81.85,83.26,82.78,82.69,81.03,81.57,83.21,84.56,84.6,87.07,86.96,86.48,85.56,85.41,85.34,88.57,88.83,87.52,85.96,86.05,83.82,83,84.41,84.41,84.41,84.41,86.78,86.83,86.06,88.18,88.86,88.8,87.12,86.21,87.73,88.06,86.31,85.48,83.61,84.08,81.18,80.79,81.11,81.41,79.94,79.86,77.71,74.93,73.17,72.68,73.35,71.37,66.27,61.91,69.64,74.88,74.47,73.23,76.21,77.18,76.1,73.63,74.77,75.95,76.92,76.08,76.19,78.56,78.56,76.92,75.77,75.72,72.87,73.44,73.94,74.66,74.66,74.66,72.46,71.76,70.38,70.48,67.58,68.21,68.6,69.94,73.78,73.78,73.46,72.15,71.95,68.84,68.84,67.31,68.43,66.67,68.81,69.01,71.54,71.66,69.74,71.99,70.99,69.58,69.74,69.52,71.59,73.34,74.97,74.26,73.47,73.47,75.82,75.49,77.63,76.89,76.92,74.2,74.13,75.34,73.38,74.48,74.8,76.32,74.15,75.44,77.12,79.02,79.8,77.78,77.5,77.5,77.31,77.26,76.28,76.21,76.34,74.01,72.7,72.24,72.04,70.34,72.47,71.75,72.57,71.77,71.84,71.54,72.63,71.69,71.6,69.6,69.52,67.75,68.1,69.55,69.77,68.96,68.69,67.16,68.98,69.32,68.89,68.01,68.29,67.73,67.93,67.68,67.21,66.37,69.23,69.96,69.47,69.15,69.4,68.15,67.45,66.49,66.27,65.84,65.07,67,67,67.05,65.41,65.8,64.91,64.07,64.75,63.35,62.63,61.81,62.05,62.17,60.23,59.77,59.78,59.21,59.21,62.92,62.53,61.41,59.45,57.92,57.54,56.21,56.91,56.95,58.19,56.59,55.72,55.78,51.7,52.37,52.74,53,50.84,49.92,52.66,54.13,52.27,55.42,56.98,56.64,55.95,54.76,59.31,60.45,63.38,62.93,62.07,61.92,60.67,59.65,60.1,60.58,60.36,59.36,63.05,64.44,64.54,64.38,67.79,67.25,65.03,67.39,69.09,67,67.27,67.75,66.63,67.07,66.77,65.43,65.71,67.89,67.15,67.15,67.15,68.46,67.68,67.78,67.78,69.08,71.42,72.51,72.21,73.65,73.43,73.91,73.91,74.72,74.3,73.94,74.21,73.92,75.65,75.65,75.65,75.65,77.91,78.58,75.78,75.06,76.43,75.88,74.67,72.68,73.11,72.68,73.93,72.04,72.22,71.88,70.95,71.67,70.67,71.41,70,69.07,69.35,67.76,67.43,66.53,69.9,69.32,70.15,70.13,69.88,68,67.22,65.16,66.62,65.09,66.31,65.53,66.88,65.4,66.21,67.12,69.11,68.69,67.21,68.03,69.54,69.98,70.45,70.16,69.5,69.5,69.69,69.69,69.69,70.26,69.41,69.5,69.9,71.33,70.79,69.64,69.7,68.38,68.06,66.73,67.27,67.48,67.75,67.75,67.53,66.61,67.92,68.72,69.73,68.08,67.56,67.68,67.36,68.54,68.63,67.09,67.89,66.66,67.67,66.75,65.49,64.03,64.03,63.19,63.52,62.3,62.17,64.98,65.34,65.5,66.12,66.11,66.61,66.57,66.9,66.48,68.46,69.07,68.5,67.27,65.77,65.77,64.64,64.42,65.75,65.92,64.97,64.95,66.63,66.85,65.61,63.37,62.66,63.03,63.64,64.47,66.15,66.3,66.3,64.7,64.51,64.33,64.85,63.39,66.76,66.2,67.43,68.83,69.74,69.29,67.42,67.25,68.06,68.08,66.59,66.85,67.01,66.12,64.94,64.36,63.41,63.61,62.14,60.96,61.64,61.84,63.36,62.43,63.14,64.56,64.26,64.01,64.01,66.05,64.66,64.73,63.83,63.83,63.67,63.28,63.04,63.43,63.78,62.77,63.04,62.49,61.66,63.31,61.97,60.96,61.36,60.56,62.15,62.15,60.14,59.47,59.52,60.39,60.64,61.18,62,63.36,61.82,61.16,61.59,61.42,59.89,59.36,59.36,58.63,59.18,59.23,60.44,60.25,59.26,59.23,59.75,61.18,62.49,61.53,61.06,60.96,59.65,60.54,60.29,62.72,61.83,60.4,61.7,61.43,61.41,62.38,61.07,60.91,60.22,58.82,59.21,58.24,57.65,56.71,57.26,56.77,56.59,55.93,56.76,56.11,56.34,57.62,56.96,56.54,56.74,56.81,55.49,55.49,55.49,56.65,58.28,58.31,57.34,56.9,57.11,56.68,55.4,55.09,54.8,55.54,55.42,55.06,54.01,51.89,52.28,51.83,50.56,51.97,54.11,55.28,54.19,54.68,53.33,52.51,52.8,52.76,52.74,55.33,54.81,54.18,53.65,53.65,53.65,54.45,54.7,56.19,55.45,55.79,57.04,58.21,58.28,57.86,58.7,57.5,57.4,57.91,57.75,56.23,57.35,56.75,57.18,58.11,60.14,59.97,59.71,58.84,59.12,58.43,58.67,59.7,58.2,58.17,58.89,57.9,58.74,58.74,58.74,60.26,59.39,59.39,59.27,59.33,59.59,60.82,60.69,59.44,59.2,58.06,58.12,58.67,58.09,58.95,60.19,61.67,61.87,63.38,63.51,63.42,63.42,65.07,66.19,66.44,65.98,65.27,66.32,67.92,68.35,68.15,68.15,69.46,70.1,70.41,68.95,68.92,67.75,66.77,67.61,67.59,66.29,65.33,64.62,66.03,66.26,66.14,66.26,65.81,65.81,65.22,64.29,64.92,64.44,64.43,64.37,66.59,66.27,65.1,65.11,65.35,65.48,63.93,64.01,64.01,64.44,65.26,65.41,64.52,63.53,63.44,63.19,64.41,66.04,64.92,63.85,63.66,63.75,62.32,63.22,62.62,62.09,60.82,60.76,61.47,60.52,61.74,61.53,60.4,59.41,59.16,59.98,60.06,60.83,60.95,61.15,60.91,61.01,62.29,62.94,62.63,62.09,62.92,62.87,63.47,63.75,62.94,63.15,64,62.79,62.71,62.01,61.72,61.72,60.68,60.92,60.48,60.83,61.38,61.56,62.43,62.43,63.74,64.51,64.59,67.88,68.39,71.64,73.79,75.92,75.92,81.29,80,82.45,84.22,75.65,74.46,77.04,77.04,76.62,73.57,73.47,72.58,75.53,74.2,74.43,75.6,74.39,74.66,74.72,74.98,73.66,73.43,74.23,74.48,76.39,74.44,76.29,75.43,74.36,72.05,72.09,70.49,70.56,71.34,71.59,71.68,71.11,69.62,69.37,69.26,71.04,70,70.22,70.85,71.49,71.62,70.9,72.14,74.41,73.86,73.28,74.4,72.65,72.1,71.83,72.59,72.3,72.22,72.92,73.83,73.83,73.83,73.85,73.6,73.69,71.68,72.37,72.13,71.26,70.67,70.55,69.73,69.18,70.63,70.88,71.76,71.86,73.14,74.01,72.55,72.42,73.92,74.63,74.62,74.62,74.62,74.62,74.64,77.27,76.49,77.74,78.69,80.33,79.28,81.46,80.9,84.22,84.14,85.68,85.55,84.13,87.61,87.13,85.92,88.89,88.3,85.09,85.11,84.59,87.24,90.35,90.11,88.2,88.51,87.77,87.35,89.75,90.26,92.78,92.63,90.48,88.38,89.47,87.1,87.48,87.72,87,86.09,86.3,86.24,85.12,85.12,73.42,75.12,76.18,77.52,78.86,80.53,80.7,78.64,79.83,79.83,79.83,80.37,82.05,81.45,81.69,81.68,81.56,81.64,81.64,83.21,83.21,83.52,83.32,83.91,83.99,86.52,84.78,86.87,86.02,85.6,85.53,86.83,87.55,86.51,86.77,85.29,85.62,85.36,86.53,85.24,84.5,86.13,86.7,87.79,87.24,88.76,88.63,89.62,88.25,87.5,88.25,87.89,86.88,85.03,86.2,86.91,88.56,89.56,89,88.58,87.73,87.73,88.2,87.43,87.03,87.02,88.03,86.91,87.63,87.82,88.28,89.74,89.58,89.49,90.84,91.39,91.74,93.42,93.58,92.5,92.77,92.45,91.37,89.8,89,89.9,90.49,90.3,90.8,89.92,89.85,90.14,92.5,92.28,91.37,91.32,91.04,91.11,90.72,91.79,93.49,92.48,91.18,90.14,90.45,92.21,92.07,91.49,90.34,91.56,92.21,93.43,94.3,93.61,94.67,94.87,94.89,97.01,95.59,95.75,94.73,93.91,95.46,95.47,94.04,95.57,96.59,96.59,98.3,97.63,96.78,96.78,96.28,96.34,94.6,93.23,91.78,93.52,93.6,91.1,93.33,94.04,93.24,94.02,94.66,95.7,94.78,94.78,94.49,92.68,93.6,92.73,92.63,94.58,93.68,95.46,95.64,96.43,97.04,95,94.3,92.75,92.51,92.43,90.17,91.78,92.58,92.62,92.65,92.3,92.73,92.83,91.27,92.06,92.98,91.82,90.34,90.52,90.32,91.78,90.15,88.53,89.4,89.38,89.98,90.37,90.11,90.12,90.12,90.12,89.89,90.89,90.11,92.69,92.48,93.45,92.38,91.38,91.47,93.2,93.86,94.17,93.68,93.21,92.34,91.94,92.22,92.14,92.61,92.47,93.46,96.16,96.57,94.19,91.79,91.52,91.47,91.92,91.3,92.68,93.43,93.69,92.75,91.31,91.69,91.69,91.69,91.69,90.57,92.98,91.06,91.33,89.1,89.56,87.97,87.02,85.76,85.43,87.22,86.75,88.05,87.99,87.94,87.66,89.12,89.23,89.32,87.91,86.67,83.98,85.92,86.76,84.81,85.46,84.91,84.65,85.97,85.49,85.49,85.49,85.49,87.72,87.06,87.49,86.96,87.66,88.13,90.02,89.41,89.96,90.41,88.98,88.28,88.71,88.52,87.39,89.01,87.76,87.76,88.7,88.26,88.97,90.17,89.86,89.81,89.79,89.73,89.55,87.86,86.92,87.34,86.99,85.68,86.44,86.44,86.7,85.55,84.55,85.18,86,88.58,86.9,85.94,85.28,84.32,84.15,84.09,83.07,84.66,84.67,83.3,82.33,80.63,80.63,80.01,78.44,78.5,76.91,75.42,76.88,76.41,76.41,76.95,77.84,78.97,78.55,81.72,80.84,81.27,81.54,81.91,82.73,84.09,82.25,84.73,84.52,83.41,84.44,83.61,84.56,85.28,87.17,87.39,87.06,87.46,86.68,86.97,85.91,86.24,87.16,86.21,85.38,85.18,84.32,85.32,85.45,85.63,86.41,87.28,85.64,85.37,86.27,85.83,85.83,86.06,85.55,85.42,84.77,86.48,85.21,84.89,84.6,83.65,83.36,83.75,82.94,82.96,82.64,83.15,84.3,84.54,83.64,83.56,82.55,83.06,82.68,83.1,83.1,81.18,81.39,82.17,81.7,80.98,82.37,82.57,82.64,82.72,81.91,82.17,82.17,81.18,80.3,77.73,78.41,78.87,78.51,78.76,78.4,79.48,79.92,80.3,81.45,84.6,83.64,83.5,83.56,82.6,81.44,80.24,80.68,79.9,79.22,77.74,76.37,76.1,75.34,74.65,75.75,77.27,77.93,77.93],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.53,98.71,99.18,99.91,101.36,102.61,103.47,103.98,104,104.11,104.8,104.75,105.3,105.03,104.94,104.94,104.77,104.81,104.8,103.41,103.25,103.25,103.25,105.84,105.44,105.08,105.08,104.26,104.6,103.36,104.18,103.14,101.62,102.06,103.02,103.37,102.04,101.48,102.94,104.8,105.15,104.62,102.85,103.43,102.17,102.19,102.5,102.15,102.67,102.13,104.68,105.11,103.92,105,104.51,103.9,103.99,104.69,104.68,104.64,104.16,103.21,103.27,104.76,105.68,105.16,104.68,104.49,104,104.35,105.9,106.05,105.92,105.75,105.82,105.45,105.45,105.09,102.85,103.09,104.05,102.55,103.73,103.8,102.97,102.14,102.54,101.6,101.88,100.45,100.82,101.54,101.27,100.21,99.53,99.04,99.15,99.49,99.56,99.55,100.58,101.96,103.06,104.19,103.99,103.69,104.31,105.04,105.04,105.04,105.04,107.47,107.18,107.49,107.82,107.4,107.33,107.6,107.03,105.62,105.82,106.29,105.94,106.64,107.02,106.34,106.32,106.29,106.14,107.28,108.99,108.95,107.92,107.95,107.54,108.1,107.54,107.48,107.4,107.12,107.73,108.4,109.28,108.78,108.63,108.75,108.86,109.25,108.74,109.22,108.21,108.33,108.21,108.47,108,107.65,108.47,109.09,108.56,108.57,108.67,108.67,108.03,108.14,108.81,108.57,107.9,107.79,108.3,108.46,107.81,107.63,107.95,108.46,108.19,107.77,108.33,108.01,106.62,106.57,106.57,105.53,106.7,106.57,106.43,105.17,104.75,104.7,104.98,104.54,105.07,105.06,104.59,105.37,106.12,106.36,105.38,104.71,104.56,104.77,104.11,105.58,106.82,107.31,106.99,107.54,107.54,109.65,109.71,109.91,109.63,110.18,109.82,109.47,109.99,109.96,110.2,111.35,111.42,111.43,111.76,111.76,112.48,112.79,113.19,114.27,114.81,115.25,115.39,115.86,115.91,117.2,117.78,117.26,117.43,118.88,118.9,118.9,121.1,121.75,121.75,121.8,123.9,123.77,123.53,122.52,120.89,120.89,118.99,120.73,120.98,120.25,121.08,121.66,121.66,121.81,121.51,121.46,122.06,122.75,123.26,122.65,122.2,119.79,121.52,123.22,123.91,123.51,122.93,122.59,121.82,123.71,123.52,123.65,123.51,123.71,123.91,123.66,123.76,123.07,122.97,122.97,122.97,126.97,128.1,128.1,128.83,128.49,128.07,127.77,128.1,129.38,128.93,128.36,128.6,128.65,130.31,129.32,127.85,127.65,127.64,125.81,124.77,126.86,125.72,122.52,116.73,116.92,118.25,115.5,115.5,114.75,114.27,115.94,117.32,119.64,118.43,118.68,117.41,118.26,119.66,120.94,119.2,117.35,114.41,113.66,115.69,114.8,115.42,115.97,117.88,118.66,117.63,117.78,117.09,116.03,115.49,115.49,116.63,111.37,112.17,115.15,113.6,114.29,115.89,115.53,115.01,115.16,116.92,116.5,117.1,117.72,117.14,117,117.64,117.95,118.01,119.69,119.87,119.71,119.31,120.34,120,120.56,121.36,121.36,121.58,121.39,121.39,121.39,121.36,121.58,121.04,121.52,122.93,123.51,123.25,122.71,123.36,123.86,124.25,124.02,122.56,121.2,121.27,121.43,120.77,118.93,119.92,119.76,121.41,121.75,122.21,123.28,122.59,123.18,123.58,124.05,122.82,123.44,122.51,120.34,121.83,122.58,121.63,120.66,120.68,120.3,120.3,120.48,117.82,117.68,117.31,116.39,117.69,119.12,119.9,118.47,119.85,122.06,122.06,122.6,123.12,122.97,122.6,120.98,121.59,122.15,122,122.68,121.78,121.83,122.87,121.6,121.67,121.57,122.41,122.31,122.07,120.44,118.06,120.76,119.94,119.87,120.3,119.91,120.02,120.79,121.05,122.09,123.15,123.23,123.42,123.53,123.51,122.66,122.6,121.97,121.47,120.49,120.85,122.43,122.1,123.27,124.75,124.75,126.51,127.87,127.88,128.94,128.94,129.32,129.82,128.54,130.29,130.97,131.1,130.24,129.51,128.47,128.47,126.77,126.97,122.03,122.59,120.3,121.8,123.38,122.39,121.71,122.16,118.89,119.33,114.88,114.43,114.24,115.9,118.41,117.15,120.15,118.29,119.63,119.3,121.46,120.19,120.29,117.81,118.01,117.77,117.11,117.87,116.58,116.17,116.93,116.93,117.82,118.58,119.79,120.25,120.73,121.94,119.03,118.4,116.14,117.1,114.62,114.23,116.69,117.84,115.46,116.17,114.06,113.37,110.15,108.93,108.93,103.47,104.4,108.45,108.11,108.11,108.11,108.11,105.67,108.24,109.13,110.34,108.92,109.97,109.97,111.03,110.42,110.2,111.63,111.92,111.4,111.24,111.14,112.21,111.54,111.62,111.04,112.21,112.29,112.81,112.59,112.75,112.09,109.83,109.83,112.7,114.21,114.19,112.9,114.96,115.07,115.76,115.94,115.73,116.29,115.86,116.44,115.51,116.69,117.87,117.36,116.66,115.9,113.57,114.11,116.15,115,114.98,115.87,116.59,116.49,116.72,116.72,116.82,113.31,115.75,115.48,113.62,114.54,116.18,116.16,117.29,117.35,117.79,117.55,117.77,117.15,117.28,118.14,119.75,120.03,120.34,119.32,119.92,120.01,120.24,119.91,120.5,120.23,120.23,120.23,120.23,120.23,120.23,120.23,118.42,116.69,115.61,115.3,114.47,113.8,114.45,113.77,114.78,115.06,114.9,114.96,114.25,114.07,114.42,114.84,113.45,113.12,111.28,110.25,110.24,112.22,112.21,112.81,114.16,114.54,114.13,113.61,114.06,114.1,113.29,115.24,115.93,114.83,114.98,114.48,113.9,115.26,114.92,117.38,117.51,116.88,117.23,117.46,116.32,116.49,116.31,116.91,117.14,117.14,116.32,115.97,113.68,115.96,115.68,116.79,117.27,117.52,116.99,116.76,117.26,116.25,116.36,113.9,111.92,111.19,110.82,111.24,111.73,111.73,110.49,111.57,110.22,110.29,111.07,111.69,111.37,111.42,111.87,109.44,110.5,110.62,110.52,111.84,111.38,111.41,111.54,113.9,114.51,115.15,115.55,116.66,117.54,118.77,118.77,118.84,118.62,119.07,119.26,119.26,119.37,118.94,119.1,118.18,117.52,118.21,117.64,115.28,115.65,115.46,116.61,115.9,116.41,117.75,117.75,119.95,121.39,121.28,121.5,121.8,121.8,122.21,122.89,123.15,123.52,124.1,123.39,123.84,123.43,123.43,125.6,125.88,126.02,126.35,126.03,127.05,125.96,125,125.87,126.49,125.82,125.04,124.44,124.85,125.82,126.25,126.6,126.45,125.82,127.1,126.29,124.97,125.86,126.15,126.56,126.45,126.35,126.53,129.76,129.38,129.99,129.28,128.91,128.65,128.67,128.72,128.46,129.23,128.76,127.78,127.78,127.78,127.78,125.34,127.35,125.34,128.23,128.83,128.83,129.77,129.19,129.28,129.86,130.09,128.91,129.81,128.53,128.7,126.09,125.4,126.29,124.12,125.34,124.08,124.69,125.96,128.95,128.71,127.94,127.94,128.89,128.71,127.95,127.06,125.28,126.4,126.82,126.33,126.33,122.1,121.14,118.56,114.21,115.29,113.88,113.97,115.21,112.08,106.4,107.31,104.88,100.25,94.16,91.84,91.89,90.35,89.41,89.41,91.22,97.73,105.58,100.82,104.73,103.09,102.18,97.58,96.25,96.26,100.34,102.36,104.54,104.5,105.32,102.86,106.08,105.6,104.2,107.48,106.24,104.15,103.38,104.95,104.05,106.86,106.8,106.8,109.08,105.98,105.98,105.98,105.98,106.27,109,110.14,110.01,109.47,107.57,108.23,108.75,110.37,111.25,111.01,110.13,112.04,114.9,115.7,118.38,118.18,119.17,120.59,122.15,122.59,123.5,125.2,124.73,124.91,121.39,120.48,116.3,121.98,121.3,120.75,121.42,121.2,121.8,121.72,120.24,121.6,118.81,120.39,119.49,119.62,120.49,122.69,122.15,121.2,121.69,120.41,123.07,122.01,123.94,123,122.6,122.71,123.61,122.89,122.89,122.89,122.7,122.39,120.98,120.67,117.27,119.89,121.93,121.62,121.09,120.62,120.62,122.89,123.39,125.58,125.8,124.76,124.51,124.83,123.59,123.81,124.16,125.84,125.81,125.36,123.6,124.99,124.98,125.57,126.75,125.35,124.72,125.72,124.41,125.51,126.43,127.26,126.69,126.8,125.96,126.18,126.18,126.18,126.11,124.71,125.34,127,127.15,125.24,125.24,124.4,125.92,126.58,126.52,127.73,127.58,127.25,127.49,127.62,126.98,126.45,127.86,127.3,127.69,126.8,127.03,126.91,126.86,126.5,126.03,124.11,125.83,125.83,127.99,130.21,131.39,134.17,134.53,136.93,137.85,137.12,139.94,140.52,138.97,138.47,137.89,137.89,141.34,142.04,143.34,143.92,142.78,144.69,144.77,144.81,144.5,143.4,142.96,144.86,144.53,143.97,144.4,144.16,144.53,144.8,144.56,144.3,142.8,143.28,144.05,143.99,145.05,148.91,148.24,148.24,147.24,146.7,146.14,148.49,152,152,152.13,153.71,155.02,154.05,152.55,154.67,154.07,155.33,154.65,155.69,154.19,154.68,152.31,149.43,151.74,153.2,154.74,153.09,155.45,158.74,159.38,159.69,159.69,159.45,162.5,164.57,163.63,163.32,162.14,162.89,162.89,160.27,162.96,156.46,160.23,158.85,159.67,156.27,155.91,155.26,156.8,156.84,157.79,160.52,160.79,161.62,161.58,163.22,160.92,157.59,156.62,153.43,155.19,157.6,158.72,158.98,157.61,158.75,161.26,162.53,160.41,160.59,160.48,160.79,159.56,160.71,160,160.12,160.34,160.35,157.19,153.99,157.66,156.76,157.33,156.6,156.94,156.94,155.63,155.63,155.63,155.63,158.44,158.58,159.45,154.53,152.04,148.26,151.7,150.3,153.44,151.48,151.77,152.96,153.21,154.24,154.71,154.21,157.45,155.89,155.64,156.35,156.96,156.33,156.75,156.45,155.89,156.42,156.37,157.52,159.03,158.22,156.74,156.45,151.3,156.02,155.97,155.97,157,156.91,155.63,155.52,155.06,155.48,154.48,154.72,153.23,151.88,150.92,154.32,155.12,154.53,152.75,151.26,149.37,147.94,148.8,148.8,148.8,150.34,151.08,148.98,150.07,147.37,150.06,149.31,149,149.78,150.27,150.27,150.64,151.62,151.33,151.12,148.67,148.14,149.01,147.36,145.91,148.51,149.8,149.76,149.85,149.31,150.11,151.73,153.68,154.18,157.34,160.21,161.59,163.03,162.09,164.11,164.46,165.67,164.81,163.79,164.75,164.75,161.18,160.1,160.1,163.39,163.34,163.04,159.59,159.09,155.41,153.65,150.28,148.7,149.51,151.51,153.94,152.49,152,154.22,157.02,156.78,157.81,158.03,155.07,155.59,154.49,157.22,157.18,155.67,156.07,160.14,159.46,159.46,160.94,159.95,159.38,158.19,157.22,158.15,159.94,160.84,161.01,160.36,159.88,160.67,160.83,160.83,158.28,159.34,155.3,152.78,150.28,150.9,149.91,151.4,150.85,153.71,155.89,155.16,153.61,154.7,153.58,153.73,157,154.19,150.91,154.04,154.28,155.56,155.47,154.9,157.02,156.14,155.52,155.52,155.52,158.28,158.44,153.88,153.83,153.83,152.45,155.38,153.89,151.92,153.05,152.63,148.37,150.02,148.66,149.02,146.55,145.9,141.36,144.32,145.85,146.27,148.72,147.15,148.22,147.19,147.38,148.97,149.6,149.6,146.27,145.11,148.33,147.1,146.5,145.36,142.87,142.87,140.28,143.01,143.29,145,142.56,143.56,140.36,136.24,133.91,133.51,138.77,135.92,136.7,136.91,139.16,143.97,144.91,144.91,147.05,151.46,151.84,152.05,150.94,152.61,151.39,150.28,149.44,149.82,150.1,147.73,145.24,145.77,144.88,142.25,145,146.77,146.35,144.76,145.76,147.02,148.83,146.41,143.63,144.22,142.53,145.02,145.02,144.86,144.86,144.86,144.86,145.86,142.17,141.34,141.59,139.08,142.75,143.4,144,145.36,142.62,144.43,145.85,144.48,144.1,143.71,144.66,147.84,147.35,148.32,148.08,149.96,150.79,150.94,152.51,152.58,150.29,145.77,143.84,142.2,142.77,140.24,139.21,141.77,141.25,141.37,143.1,145.15,146.11,144.79,142.56,140.09,141.27,142.73,141.02,143.09,143.23,144.83,142.26,143.03,143.92,144.7,144.7,145.64,149.52,150.18,150.78,149.62,149.38,149.71,150.25,150.17,151.21,149.06,149.85,150.88,152.19,152.59,151.24,150.27,150.27,154.2,155.95,155.94,157.85,156.33,156.27,155.54,153.69,152.94,153.83,154.71,150.59,152.3,151.74,149.42,149.36,149.19,149.23,148.17,151.6,152.4,154.17,154.56,150.26,150.57,148.91,148.91,149.56,147.53,146.67,146.67,142.77,143.53,141.38,142.72,140.1,141.61,145.8,146.49,147.52,146.47,146.47,142.61,142.58,141.72,146.33,144.63,146.69,147.23,145.88,145.25,145.71,147.19,148.18,147.71,146.41,149.02,149.51,149.43,149.43,146.92,148.69,150.55,149.71,148.25,152.67,151.05,151.19,151.4,150.87,150.7,150.95,151.87,151.87,153.31,152.77,152.12,151.39,151.08,152.47,150.04,150.27,150.63,149.55,148.95,150.71,150.39,151,152.09,151.52,148.69,147.13,143.51,142.54,143.18,141.71,142.63,142.86,142.28,140.95,140.95,140.95,140.95,138.91,139.47,140.3,140.3,141.39,142.85,142.87,141.09,139.48,141.19,144.71,142.63,143.43,145.33,147.46,147.98,147.8,147.91,148.18,147.61,147.72,148.01,148.59,149.59,149.55,149.12,149,149.47,148.15,149.1,148.55,149.6,148.61,148.72,148.4,146.41,146.41,148.29,148.13,148.25,148.63,148.54,150.85,152.53,152.91,153.64,154.61,152.02,150.34,147.04,147.08,145.9,147.65,145.55,145.55,148.36,148.11,147.92,148.42,148.64,150.62,150.07,151.47,152.26,152.8,150.24,148.4,148.64,149.27,150.83,151.69,152.09,153.91,154.02,154.8,154.52,154.8,154.29,154.45,154.59,153.49,153.72,155.87,157.31,157.5,157.5,157.5,157.5,156.37,157.96,157.31,157.33,158.74,160.03,161.2,162.55,165.15,166.41,167.92,167.22,165.73,166.37,167,168.71,169.22,166.84,168.25,170.28,174.02,175.59,172.38,170.91,174.28,175.19,178.35,180.97,180.87,182.07,180.25,180.35,181.36,179.68,177.07,176.63,175.76,179.3,179.52,179.27,182.32,180.53,180.08,177.03,174.95,173.88,173.95,172.55,175.12,174.96,174.96,175.52,177.69,175.5,174.49,176.64,176.54,176.46,177.66,176.95,179.18,180.83,176.67,173.71,173.89,174.23,174.89,173.95,175.41,175.41,173.17,174.14,171.59,170.83,169.88,170.5,172.08,172.91,174.4,170.82,173.77,174.08,174.65,176.2,176.69,177.92,178.45,179.55,178.2,176.13,175.38,177.04,176.67,179.16,181.13,181.13,179.56,178.38,175.93,175.02,176.52,174.55,174.86,172.16,172.08,171.55,168.73,164.89,167.86,167.42,167.42,171.48,172.51,175.52,174.56,171.01,173.07,173.08,169.77,168.85,167.45,167.79,168.91,165.3,167.4,165.81,166.69,170.7,172.58,172.58,176.68,174.32,173.75,176.34,175.92,176.01,176.61,181.06,180.54,181.41,180.35,180.16,180.69,180.69,181.63,180.67,180.46,179.99,180.88,180.58,179.5,177.04,180.66,177.49,174.51,177.13,177.41,177.85,176.56,178.09,176.95,179.44,181.9,179.01,179.17,179.62,179.9,181.93,181.17,180.76,180.76,180.76,179.81,180.29,180.29,182.37,186.04,189.32,192.17,193.93,192.4,191.64,191.57,194.26,197.41,197.25,195.68,195.73,193.11,194.6,194.81,196.01,194.52,195.31,196.37,195.32,195.1,199.12,199.3,199.3,205.07,203.66,206.11,207.89,207.8,207.22,206.68,211.19,211.19,211.92,211.96,211.79,211.56,215.58,216.65,216.59,216.55,213.9,214.38,209.69,209.57,209.02,209.62,209.08,214.66,216.08,216.08,220.47,220.86,218.3,218.21,220.18,216.97,218.06,215,215.19,213.1,214.84,210.62,212.54,214.84,213.8,213.05,213.49,211.92,207.81,205.05,205.69,200.23,202.23,202.84,207.74,203.25,204.91,204.91,207.45,206.74,206.53,206.53,206.53,209.77,206.35,205.66,206.5,206.23,207.18,207.34,210.23,209.51,211.04,210.37,208.59,211.22,208.75,210.12,209.88,208.27,205.55,207.9,210.25,209.78,207.91,209.06,208.95,210.87,211.39,210,209.15,209.66,205.81,207.86,208.34,208.68,208.48,209.61,211.6,214.26,212.51,213.81,214.07,216.47,219.2,221,220.99,220.28,224.6,225.96,228.08,222.49,222.49,222.95,221.99,216.75,216.41,213.9,213.87,211.5,204.56,203.46,207.79,208.1,211.21,205.94,193.97,169.93,187.3,189.54,188.14,189.19,189.19,195.71,196.85,198.38,205.6,201.96,205.6,205,206.4,207.23,205.86,206.82,207.27,207.22,208.76,209.05,208.97,200.12,198.01,196.57,195.62,195.32,192.4,198.96,197.6,197.6,195.55,196.51,200.7,203.77,203.77,204.94,204.56,210.26,215.14,204.83,208.78,204.23,208.24,208.69,212.46,210.32,212.16,212.72,213.93,213.93,215.58,211.64,210.18,210.56,210.42,207.49,205.83,206.03,204.79,208.53,210.14,212.16,211.1,205.55,205.55,207.83,213.26,212.72,213.36,213.54,212.69,209.16,208.15,208.73,206.45,207.5,207.16,205.4,206.79,209.47,207.65,205.99,207.15,206.38,208.03,212.01,212.15,212.8,211.15,211.53,212.65,212.67,215.25,213.2,213.13,212.63,211.1,209.65,209.05,211.53,210.86,211.37,213.73,217.58,215.49,215.49,215.49,215.49,212.32,216.51,215.96,213.93,211.69,211.69,207.82,207.66,208.35,207.7,210.13,210.81,214.15,215.84,215.7,213.72,210.75,212.9,213.44,213.75,208.07,209.57,209.75,211.02,209.51,209.59,209.59,210.47,213.15,211.47,211.6,212.12,211.55,208.92,209.46,209.46,206.54,206.03,206.64,200.7,204.1,201.65,202.12,203.67,199.25,200.01,198.74,198.88,198.72,200.15,202,204.42,203.92,203.92,203.52,203.15,204.07,205.41,204.18,200.51,192.39,192.43,192.98,187.63,182.47,168.19,178.32,171.31,186.94,181.42,183.56,185.1,183.22,185.69,187.6,185.17,184.85,188.35,189.27,192.87,193.59,193.59,194.7,196.9,198.94,198.94,198.94,198.67,199.47,202.58,203.34,206.25,205.95,203.94,203.93,202.55,202.72,201.47,199.78,200.73,202.73,203.77,203.76,207.6,205.07,202.4,202.27,203.9,202.85,203.86,205.74,206.4,207.53,206.19,204.36,206.94,208.16,210.04,207.9,207.44,207.17,209.53,210.35,213.82,216.88,218.7,215.99,214.78,214.91,215.04,213.84,214.38,215.1,214.15,213.74,213.14,214.32,214.24,215.53,215.09,215.09,214.85,222.39,225.93,223.93,221.46,219.71,219.6,221.84,220.38,217.63,219.03,220.36,221.78,225.9,225.9,230.75,233.75,230.37,234.31,236.13,235.22,231.67,230.16,230.29,231.23,229,229.68,231.34,230.75,227.89,228.54,226.54,230,232.37,235.75,234.75,236.79,239.68,241.82,241.82,242.54,241.94,244.71,243.32,245.74,245.74,246.48,247.15,244.99,243.31,242.71,240.64,242.73,247.23,258.98,259.01,257.84,262.41,259.76,259.76,253.05,257.51,260.78,257.02,265.68,266.38,266.34,262.74,266.3,272.85,271.26,277.14,277.24,283.1,283.1,278.17,271.23,274.85,271.57,275,274.63,275.82,277,272.11,271.83,263.07,262.18,269.13,262.66,262.66,262.84,267.7,270.98,271.45,266.32,266.32,269.35,275.63,272.74,273.22,273.62,273.33,270.88,274.6,270.99,266.75,267.44,264.69,267.42,272.25,272.31,271.94,272.28,274.13,272.92,271.91,271.91,271.91,279.98,283.68,280.68,276.11,280.56,280.56,289.25,293.53,292.28,291.34,289.44,286.24,285.07,290,290.86,285.66,288.09,288.22,288.31,288.03,284.42,295.58,293.27,290.7,293.06,304.45,311.4,311.4,311.35,307.58,306.84,305.55,308.67,310.42,306.95,306.95,309.62,316.44,317.36,317.88,313.6,304,293.01,298.59,300.44,284.82,293.03,297.22,294.13,290.71,290.34,290.07,298.38,288.3,288.3,278.26,282.24,290.33,289.54,288.3,280.27,275.82,290.28,283.38,286.95,288.52,288.6,304.15,301.92,307.48,305.2,312.63,314.02,321.49,315.86,317.75,320.58,321.86,319.45,322.56,327,323.65,323.65,320.23,321.46,321.46,321.46,321.46,339.4,338.75,337.15,338.91,341.77,338.43,331.71,328.5,327.07,323.04,333.19,342.13,351.96,351.08,351.1,349.44,358.28,361.55,360.47,369.48,364.45,359.68,345.83,353.35,346.67,346.87,356.61,374.42,374.89,377.58,383.8,384.86,390.83,376.97,373.65,390.89,374.66,375.24,378.45,380.68,371.27,376.73,376.69,368.7,360.93,365.92,370.32,363.22,365.92,371.37,361.02,346.46,346.46,357.76,357.13,358.79,349,350.73,336.87,331.84,334.18,347.66,344.38,345.47,358.13,354.79,354.38,361.74,361.74,364.74,368.97,371.16,373.9,364.39,352.87,357.67,356.59,353.95,355.73,357.92,357.22,358.69,358.19,357.67,347.46,346.86,351.22,358.66,352.56,351.87,352.57,345.76,342.96,342.91,345.28,346.44,351.2,351.2,351.2,351.2,353.88,358.47,355.84,353.7,360.58,372.47,368.98,377.82,381.8,378.3,372.94,372.88,372.88,366.11,365.93,348,352.85,350.65,346.11,349.06,339.8,338.64,335.92,341.75,345.45,349.26,341.87,340.74,340.74,335.92,329.92,310.24,317.48,326.58,330.84,328.52,330.26,322.27,317.94,318.82,321.09,304.85,304.85,316.77,307.95,310.59,317.13,324.48,324.48],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.04,100.62,100.97,102.29,102.52,103.12,103.01,103.68,102.84,103.24,103.06,103.26,103.64,103.38,103.19,103.32,103.32,103.55,102.69,102.66,102.18,102.18,103.05,103.64,103.56,103.92,103.55,103.55,103.84,103.62,103.81,103.81,103.51,103.69,103.31,103.66,103.38,104.06,104.9,104.82,104.73,104.1,104.01,104.04,104.1,104.85,104.63,104.66,104.73,105.33,105.71,106.26,106.69,107.22,107.13,107.31,107.31,107.95,107.84,107.88,108.04,108.15,107.88,109.35,108.71,108.76,108.41,108.09,107.85,107.93,108.28,108.32,107.96,108.86,108.69,108.54,108.32,106.98,107.18,107.07,106.98,106.87,107.64,107.76,108.08,107.83,107.66,107.72,107.39,107.59,107.51,107.58,107.43,107.02,106.29,106.29,107.21,106.9,106.71,107.52,107.19,108.36,109.02,108.96,109.02,108.81,109,109.13,108.99,109.06,109.5,109.51,109.39,109.52,109.28,109.12,109.64,109.57,107.57,107.97,108.7,109.26,109.46,109.74,110.22,110.26,110.26,110.12,110.07,110.91,111.32,111.18,110.87,111.05,111.08,110.98,110.88,111.38,111.27,111.02,111.05,111.97,111.23,111.16,111.11,111.28,111.32,110.42,111.39,110.43,110.6,110.86,110.86,111.02,109.98,110.68,110.79,110.7,111.51,111.72,112.24,112.23,112.3,112.9,112.89,112.85,112.73,113.06,113.09,112.98,112.83,112.74,113.02,113.08,112.83,113.04,113.23,112.95,112.91,111.28,111.42,112.54,112.48,112.64,110.9,110.7,110.83,111.93,111.54,111.31,111.5,111.55,111.65,112.16,112.81,113.03,113.03,112.18,112.53,112.51,112.34,113.56,113.94,114.02,113.9,114.11,114.28,114.4,114.48,114.13,114.2,113.95,113.95,114.42,114.56,114.98,115.43,115.68,115.82,116.48,116.35,116.14,116.41,116.62,116.42,116.53,116.73,116.81,116.89,116.93,117.53,117.06,117.25,116.71,116.86,117.8,117.42,117.53,117.72,117.74,118.11,118.26,118.24,118.41,117.96,117.86,117.97,117.7,117.05,118.01,117.7,117.85,118.62,118.53,118.53,118.77,118.73,119.9,119.85,120.83,120.59,120.46,120.01,120,120.35,121.01,121.4,121.59,121.53,121.04,122.12,122.78,122.38,122.28,122.52,122.47,122.47,122.34,122.43,122.66,122.02,123.04,123.82,124.32,125.2,125.4,125.57,125.43,126.31,127.16,127.16,126.71,127.91,127.7,128.26,129.3,129.58,129.5,129.58,131.12,130.23,128.81,128.88,128.79,126.06,120.9,123.01,122.39,117.8,119.56,121.22,121.54,123.16,124.65,124.7,124.7,123.97,123.29,123.41,125.39,126.86,125.25,123.86,122.21,122.83,124.18,124.51,124.45,125.01,127.18,127.02,126.21,125.49,125.39,125.6,123.82,124,123.77,120.66,118.13,121.34,119.24,118.89,120.53,120.53,117.84,119.32,120.7,121.53,118.87,119.26,121.26,120.59,121.58,121.23,122.22,123.52,123.62,122.91,121.86,121.87,120.24,120.46,121.72,121.85,120.86,121.16,120.29,120.02,121.56,121.98,121.95,123.13,124.28,124.49,124.6,123.75,124.25,124.15,123.82,124.73,124.34,124.75,124.49,124.2,124.2,122.76,124.32,123.47,124.81,125.37,125.45,126.53,126.44,126.83,126.97,127.19,126.68,126.99,126.86,126.59,126.08,126.3,125.5,125.73,124.01,124.28,123.21,123.97,124.07,124.45,123.83,123.83,124.9,125.96,127.07,127.51,126.61,127.71,127.85,127.72,128.23,128.5,128,127.87,128.11,128.72,129.89,129.5,128.65,127.91,128.53,128.4,129.03,129.63,130.09,130.46,130.42,130.24,129.31,128.79,129.61,128.63,129.65,130.08,130.39,130.66,130.61,130.39,131.2,132.21,132.24,133,132.41,132.42,132.42,132.21,131.83,131.35,131.06,131.31,131.8,131.85,132.55,132.58,131.84,132.55,132.72,133.76,133.71,133.24,133.06,132.63,132.99,132.99,133.48,133.42,133.52,132.43,131.7,131.64,131.46,127.14,124.52,126.29,125.54,128.24,128.21,126.37,126.32,125.78,125.08,121.22,123.48,121.34,120.55,122.43,123.76,125.07,124.28,124.98,125.76,128.42,128.1,126.92,124.42,124.24,123.3,124.61,124.88,122.8,120.57,120.94,120.94,120.15,122.02,122.41,125.23,124.95,125.97,127.35,123.23,123.23,123.04,120.17,120.38,120.34,120.99,120.97,118.66,116.2,116.21,114.42,112.61,110.29,107.3,107.3,112.62,113.59,113.45,114.41,114.56,111.72,115.56,116.37,117.5,117.98,118.51,118.49,117.87,119.13,119.4,120.3,121.89,121.89,120.16,120.43,120.59,121.62,120.66,120.49,122.36,123.41,123.52,124.36,124.95,124.67,123.5,123.59,123.67,125.27,125.65,125.31,126.68,126.68,126.87,127.09,126.64,127.46,127.61,127.51,127.44,127.08,127.96,127.46,127.32,126.49,125.46,125.19,127.03,127.4,128.29,128.18,128.82,129.29,129.28,128.9,130.3,127.82,127.72,128.63,128.04,128.5,129.36,130.86,130.86,131.14,131.41,132.02,132.16,131.36,131.82,131.82,132.69,132.61,132.68,132.38,132.58,132.58,132.72,133.89,133.6,133.55,134.17,134.32,134.45,133.44,133.15,134.44,133.84,131.63,131.42,131.02,131.51,128.33,129.36,130.12,131.27,130.51,129.63,130.73,130.36,128.81,128.98,128.98,127.9,127.02,127.28,125.6,125.26,127.94,128.98,129.78,131.14,131.75,131.7,131.43,131.97,131.76,131.88,133.16,133.56,134.83,134.66,134.42,133.15,132.98,133.49,134.26,135.29,135.69,136.73,136.73,136.48,135.82,135.99,136.6,136.91,137.55,137.57,137.1,136.21,136.7,135.85,136.24,137.17,137.81,137.09,138.1,137.88,137.52,136.02,134.8,133.82,129.83,131.52,131.62,134.09,133.21,131.57,133.56,129.64,129.96,131.84,133.43,132.38,133.47,133.4,129.94,131.37,130.95,131.8,133.48,133.56,133.56,132.64,134.08,135.82,135.95,135.93,135.98,136.96,137.36,137.26,136.83,137.18,137.23,137.23,136.56,136.54,135.39,136.23,135.9,135.17,135.86,134.19,131.79,132.84,134.73,134.13,132.04,133.24,134.1,135.56,135.37,136.72,136.45,136.83,136.29,137.23,136.74,137.13,137.39,137.95,138.72,138.6,139.05,138.63,139.97,140.49,140.32,140.42,140.81,141.17,140.89,141.11,141.21,141.33,142.42,142.49,142.4,141.87,141.64,141.95,143.02,143.33,143.93,143.93,143.35,142.12,141.17,142.07,142.28,143.58,143.12,142.97,143.38,144.61,144.62,145.66,145.71,145.64,146.29,147.02,147.14,147.11,147.11,147.87,147.87,147.02,147.45,148.69,147.64,148.16,147.74,148.47,149.46,149.03,150.07,149.84,150.12,151.38,151.96,151.96,151.56,151.6,151.78,150.4,148.04,149.53,149.4,149.86,147.21,148.28,150.5,152.19,152.7,151.88,152.99,153.25,154.24,153.99,154.27,154.27,153.82,154.54,153.95,152.33,147.23,142.77,142.23,135.95,134.83,141.04,137.07,142.86,138.01,135.66,125.35,131.54,125.12,113.22,123.73,108.9,115.43,109.45,109.96,105.2,102.11,111.7,112.98,120.04,115.99,119.88,117.96,112.75,115.33,113.58,121.57,121.37,125.51,127.33,127.33,126.04,129.89,127.03,127.77,131.19,128.85,124.9,127.76,127.69,129.47,131.37,130.68,134.16,132.92,129.19,129.74,130.91,130,131.5,133.71,133.73,130.99,128.7,130.19,130.7,134.82,133.4,135.62,134.57,134.89,134.89,136.54,138.57,138.28,138.94,139.46,140.61,142.53,142.05,145.77,147.52,146.37,145.6,137.01,138.8,139.96,142.61,142.1,142.18,141.38,142.3,142.91,139.22,140.74,137.33,139.35,141.5,142.21,142.85,142.85,145.12,143.55,144.67,143.86,145.36,144,145.93,147.26,146.76,147.18,148.41,148.66,149.52,147.67,146.76,147.85,146.89,148.71,148.16,149.29,150.36,150.91,151.88,152.85,152.95,153.37,152.15,154.28,153.96,153.94,154.35,154.71,154.03,154.51,155.04,156.6,157.17,158.77,159.03,160.1,159.75,160.95,163.43,157.69,156.41,156.41,152.06,155.13,152.4,152.48,154.42,155.23,154.51,153.21,151.5,149.75,151.32,147.73,148.17,150.54,152.97,152.23,153.49,154.3,152.82,155.57,153.39,156.06,157.31,158.7,161.3,160.28,159.22,158.98,159,156.4,157.14,156.8,157.62,158.16,155.22,154.75,149.29,151.07,149.24,151.08,153.77,157.16,160.22,160.17,162.04,161.82,163.05,161.43,163.62,165.53,164.74,162.83,163.48,162.36,163.28,165.92,165.66,165.66,166.05,165.29,167.15,167.45,167.35,168.83,168.5,168.97,167.63,167.41,167.2,166.47,168.62,168.92,169.89,169.3,168.63,168.29,168.41,169.01,169.01,170.48,170.1,170.33,171.43,168.9,170.09,171.06,173.6,174.56,173.41,173.48,173.88,173.23,171.98,171.98,173.38,175.8,175.85,175.32,175.96,175.7,171.18,172.85,169.52,172.24,174.63,174.81,176.7,177.39,178.71,178.51,178.45,178.74,179.58,179.58,179.48,179.42,178.63,178.3,176.92,177.14,179.16,174.77,173.94,178.08,176.64,174.33,171.99,175.34,174.4,176.87,177.94,179.79,179.97,181.14,180.86,181.38,178.7,178.59,179.85,178.47,177.5,178.43,181.4,181.24,180.67,181.32,183.47,183.47,186.11,185.93,186.21,186.99,188.44,188.4,189.02,188.25,190.34,191.02,190.01,188.72,190.47,188.72,190.78,191.12,191.08,190.92,192.21,190.83,191.35,190.07,190.21,191.76,193.17,191.16,189.5,185.44,187.69,190.49,190.01,188.39,187.84,189.82,189.67,191.55,191.14,191.5,191.73,191.87,191.87,191.78,192.06,191.36,193.05,192.9,192.93,192.58,193.47,193.85,194.2,193.81,192.77,192.68,190.16,192.82,193.81,193.6,194.72,195.37,195.82,195.88,196.14,197.16,198.64,198.64,198.24,198.9,197.2,199.42,200.11,199.41,199.64,198.99,197.49,194.36,197.3,198.93,199.33,201.35,201.83,200.88,200.84,201.69,200.6,200.23,201.87,200.94,202.14,202.48,202.29,202.49,202.75,203.59,203.92,204.45,203.01,200.83,201.08,202.72,204.44,204.75,205.2,204.01,205.81,206.69,206.41,206.48,207.06,207,207,206.29,206.02,205.07,203.49,203.95,202.78,204.5,204.18,202.32,198.89,198.72,200.62,203.05,203.35,202.78,198.65,198.96,196.59,198.85,196.27,198.34,199.15,200.8,200.42,199.04,198.56,199.16,202.56,204.07,204.76,206.27,207.03,207.65,207.43,208.41,208.79,207.74,209.78,210.19,210.57,211.34,212.71,213.6,214.39,214.58,213.83,212.07,212.19,213.72,213.72,214.55,213.99,214.71,214.41,213.73,214.08,214.57,214.57,209.7,212.46,208.44,205.97,208.9,207.13,209.56,213.9,214.56,213.02,215.05,213.09,211.5,214.96,213.08,210.88,208.48,212.19,214.35,215.68,215.68,218.67,218.45,218.75,218.1,217.53,218.91,218.78,214.53,214.33,213.46,213.15,215.1,215.71,212.64,212.81,212.81,208.9,206.87,204.59,200.72,201.28,198.83,198.53,197.46,202.27,206.09,207.5,209.46,204.35,205.4,204.64,206.36,209.36,205.56,201.66,200.89,204.06,204.24,199.91,198.48,198.48,196.47,192.85,195.73,200.11,199.62,196.54,200.2,199.15,197.57,191.74,190.35,195.24,194.4,191.88,190.46,194.54,198.89,201.35,203.69,203.61,205.91,203.38,206.3,207.34,208.82,211.38,210.05,206.77,207.47,209.15,206.52,204.52,205.39,204.84,201.39,200.7,202.94,200.48,200.48,200.43,203.65,203.53,200.52,194.96,196.07,190.55,190.95,195.68,188.58,189.65,190.57,196.26,189.26,188.19,182.16,182.61,179.6,179.37,183.65,182.92,186.61,179.08,178.03,178.06,181.36,179.89,181.59,185.2,189.78,189.78,188.59,187.18,190.63,187.51,188.1,189.89,187.84,183.37,178.03,171.13,170.49,172.97,167.35,167.72,167.72,171.82,171.6,173.24,178.53,178,174.41,174.29,172.76,174.59,174.59,174.86,175.49,178.11,177.97,175.91,174.29,173.51,172.99,176.31,174.84,179.67,180.73,182.51,180.81,181.04,178.96,183.64,185.86,188.5,187.97,186.72,189.64,189.49,189.18,188.95,188.15,192.15,192.02,195.34,196.12,196.49,195.07,195.51,192.99,188.86,188.43,188.98,191.65,185.19,183.96,181.93,180.5,181.05,179.1,179.1,178.37,181.64,182.84,185.63,187.6,179.49,180.09,178.06,176.78,177.99,175.98,172.97,171.51,168.56,166.81,166.46,169.74,166.15,163.65,167.88,173.02,172.67,170.9,166.11,164.87,163.79,163.25,167.49,163.53,167.86,169.78,168.65,167.3,171.27,173.31,176.13,174.83,173.76,178.04,176.72,175.99,171.59,169.77,172.09,173.74,174.71,171.08,180.57,182.24,180.61,182.18,180.68,180.12,180.98,180.27,182.72,183.8,183.8,183.75,180.91,180.62,186.21,186.05,185.83,182.51,179.88,179.54,180.89,179.56,182.13,183.46,182.34,177.8,175.82,174.24,174.42,177.01,174.45,175.48,175.48,174.77,172.66,175.68,175.23,175.23,174.53,175.85,173.8,177.77,177.63,178.87,181.17,181.79,182.52,182.52,182.15,179.31,177.94,181.31,183.46,183.33,183.3,185.32,185.78,183.37,186.05,188,190.76,188.79,187.63,190.04,187.94,186.28,186.69,188.82,188.77,189.29,186.68,186.17,186.17,182.44,182.15,183.12,181.19,181.75,181.2,180.34,181.71,184.64,184.77,181.94,182.19,178.83,176.24,175.98,178.87,177.63,180.75,178.75,180.35,182.69,179.68,180.22,181.23,181.53,181.25,183.83,184.88,187.55,188.24,187.15,186.68,187.35,187.35,187.54,187.53,186.75,189.23,188.84,189.46,189.63,189.61,188.48,188.65,188.81,185.83,185.11,188.74,190.29,190.22,188.02,186.7,185.35,188.78,188.86,188,188.84,188.52,188.22,188.78,187.57,189.8,191.6,191.32,191.35,189.2,187.82,189.46,191.94,191.94,191.94,190.77,192.65,195.45,195.05,195.51,194.77,195.97,196.2,198.03,199.4,199.56,201.99,201.25,201.25,200.3,199.25,199.99,198.46,197.57,199.83,199.76,200.65,203.11,203.35,203.35,202.95,201.34,200.77,201.25,202.61,204.11,205.84,205.63,206.42,207.89,208.38,206.97,207.04,207.87,208.46,208.42,207.09,209.13,209.44,208.88,205.99,205.46,204.38,206.22,205.35,203.9,203.96,203.74,204.91,202.54,201.01,199.46,199.43,200.8,200.25,202.46,199.73,201.07,202.33,205.27,206.06,205.73,206.1,206.1,205.23,203.8,203.15,203.44,204.81,203.64,203.89,205.61,203.11,203.26,202.82,200.91,197.62,197.17,197.96,195.04,195.09,196.24,195.7,195.72,193.03,194.6,194.34,196.64,197.88,198.91,199.76,198.51,197.52,199.61,199.59,196.92,195.25,192.79,192.46,193.86,191.08,188.82,187.92,190.17,191.4,193.41,197.06,198.91,199.26,199.83,200.03,198.41,201.51,201.34,205.18,205.51,205.75,206.02,207.54,207.12,207.96,207.96,208.09,207.68,207.88,207.69,208.47,209.7,208.56,208.44,207.63,209.28,210.14,210.97,211.94,214.83,215.4,215.38,216.36,217.63,214.43,216.64,217,217,217.92,218.23,218.31,217.69,216.46,214.73,213.99,214.38,217.41,217.08,218.31,218.17,218.33,218.33,217.52,216.3,218.2,220.89,221.37,222.02,222.2,223.37,223.22,224.91,224.77,221.15,223.92,226.31,225.59,226.11,227.97,228.1,229.41,229.19,226.06,228.23,229.55,228.45,228.45,227.08,227.37,232.17,232.25,231.37,231.77,231.38,232.59,234.45,234.17,231.79,232.98,235.38,233.84,233.58,236.2,235.74,235.07,233.54,235.02,236.35,238.45,239.22,238.89,238.16,237.49,239.54,239.81,239.81,239.32,237.59,237.85,234.92,237.52,237.43,237.78,235.53,237.28,233.83,231.02,230.54,229.21,228.71,226.7,228.68,231.42,231.47,230.41,232.76,233.5,229.83,229.04,231.13,234.03,236.45,236.76,236.76,237.97,238.36,238.3,239.46,242.26,241.76,242.04,242.26,242.87,242.21,240.42,242.11,242.11,242.17,240.38,238.95,240.86,241.13,241.49,244.36,244.31,244.03,244.66,245.33,247.41,247.99,247.9,249.8,250.43,250.43,249.79,249.4,248.64,249.62,250.01,250.24,249.21,249.88,251.43,252.71,252.71,254.08,254.34,254.53,257.13,254.88,256.28,257.01,258.65,255.05,253.05,251.25,253.96,253.56,247.69,246.42,249.15,249.35,248.12,252.04,248.58,244.01,236.7,239.15,237.3,242.77,243.91,243.92,248.03,248.97,252.99,253.49,255.96,255.45,256.53,254.24,257.16,256.35,256.76,255.22,255.21,257.79,257.79,252.34,251.93,251.17,246.84,249.7,250.81,253.49,255.39,256.77,257.09,257.16,256.42,260.77,260.26,260.99,261.65,261.16,262.22,261.89,263,260.55,260.58,260.14,262.48,259.96,262.48,264.35,263.8,265.4,267.44,265.41,266.65,266.6,267.66,267.17,267.05,264.59,265.16,265.08,265.78,266.21,265.33,260.39,261.46,260.72,263.92,270.6,272.61,273.63,273.9,273.11,273.17,271.52,267.93,268.98,270.05,270.05,271.5,272.44,273.26,274.82,273.78,273.78,275.32,275.99,276.11,277.78,277.27,277.96,276.25,275.43,277.68,276.18,276.17,277.22,276.15,268,267.77,270.68,272.65,275.66,275.66,275.55,272.51,269.59,268.44,267.84,271.21,272.71,269.69,270.11,270.11,265.94,266.36,266.67,271.55,270.98,273.69,273.69,276.08,277.78,279.26,278.46,274.4,276.93,275.63,277.09,275.69,273.59,275.57,276.64,277.65,275.02,276.87,276.96,276.21,279.09,279.07,279.07,279.75,280.42,279.2,274.44,273.07,271.8,271.83,267.52,271.76,266.98,263.71,266.66,261.9,263.35,256.25,254.31,255.55,252,257.36,259.01,256.25,259.02,258.45,258.67,263.23,263.64,260.7,259.84,254.71,256.12,257.09,258.82,246.29,231.58,231.04,227.41,249.05,240.43,244.78,246.73,246.3,240.78,241.1,241.1,235.42,241.33,245.35,250.32,252.17,252.33,253.79,254.17,255.77,259.54,257.88,255.9,257.01,258.5,258.32,266.73,268.66,268.93,270.05,271.94,272.18,271.12,266.75,266.63,264.84,264.84,270.26,268.75,269.83,269.81,270.91,272.49,272.51,271.07,273.85,274.11,275.61,274.85,275.9,272.79,275.35,273.05,272.96,272.96,272.37,274.99,278.04,278.04,280.27,281.74,283.19,282.87,284.22,286.59,286.59,284.33,284.13,285.85,286.64,285.69,286.09,284.96,285.87,287.41,287.38,287.79,287.97,290.22,290.42,291.57,291.63,290.76,290.4,289.33,284.7,288.9,287.49,289.59,289.36,291.61,290.88,294.18,295.13,295.22,294.37,294.34,292.61,291.9,290.73,295.15,293.89,295.1,295.81,296.74,294.84,294.84,292.8,294.3,296.75,295.81,296.44,297.23,298.12,300.65,300.5,301.92,301.53,301.24,302.68,304.16,305.5,303.82,302.95,301.44,303.22,304.01,305.26,306.3,306.49,306.51,307.62,306.45,308.24,307.39,299.05,303.72,303.24,304.46,302.55,304.14,307.39,307.4,305.76,307.54,309.97,313.78,314.5,314.48,311.37,312.18,312.72,309.05,310.18,306.71,307.1,311.83,312.48,312.67,307.5,307.34,304.53,302.01,303.15,298.43,301.36,306.02,308.79,310.92,310.92,312.59,310.93,311.69,312.62,312.96,313.56,312.47,312.2,314.31,314.96,311.6,311.1,310.36,306.76,309.2,311.92,313.93,315.36,316.38,316.38,316.28,315.18,314.74,312.43,313.02,315.01,316.96,315.87,315.89,317.94,318.44,317.82,316.13,316.94,316.74,316.74,310.21,313.8,315.52,315.63,317.21,318.5,318.47,318.06,316.69,318.4,315.73,314.12,310.28,316.39,317.87,316.82,316.81,311.84,312,312,312.32,314.06,313.17,315.35,312.07,314.46,317.02,315.32,313.95,314.07,311.11,313.52,311.75,307.61,310.17,309.5,309.24,304.54,302.69,305.76,306.52,302.35,301.52,296.95,300.35,299.23,300.85,295.61,290.67,289.52,297.96,300.09,300.43,300.43,301.76,301.99,309.56,311.47,311.12,314.29,317.99,320.52,321.36,325.23,324.46,322.4,325.77,324.42,327.01,327.41,325.81,325.68,329.02,329.98,328.64,331.31,336.14,334.86,337.68,338.32,337.78,339.75,342.35,338.12,337.87,335.62,339.24,339.82,341.09,341.09,343.17,343.23,345.2,345.95,346.86,347.31,344.75,346.14,336.99,337.99,337.12,331.66,337.47,339.17,344.77,342.81,338.65,342.32,342.32,341.06,336.16,335.83,335.79,335.63,339.58,342.27,341.53,341.53,341.53,344.01,342.47,341.51,344.29,345.74,343,344.29,345.6,343.84,340.37,339.71,342.72,342.25,338.11,338.28,338.33,339.05,333.91,339.45,341.83,346.88,353.09,352.5,351.88,354.06,353.85,352.71,353.64,355.94,355.34,353.48,351.05,351.79,348.74,350.26,349.27,350.39,350.32,352.84,351.96,350.79,348.3,349.9,353.6,352.27,352.27,350.22,348.52,346.48,349.46,347.77,346.21,344.66,348.58,349.17,354.38,354.38,351.7,351.61,353.41,350.68,350.09,349.21,349.89,352.46,354.8,356.85,356.07,354.41,356.52,356.32,356.24,352.29,353.44,349.57,351,352,354.03,349.76,347.94,350.36,352.46,353.43,352.36,345.95,344.19,345.44,350.91,335.62,336.68,344.58,343.25,347.75,346.51,345.11,338.49,335.02,334.25,327.5,315.39,330.3,328.65,327.82,327.82,333.05,335.21,337.5],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.45,100.45,102.26,102.38,104.64,102.94,102.49,101.7,103.73,103.17,104.98,102.15,102.15,101.81,102.94,104.75,103.28,103.28,102.6,101.13,101.13,103.62,106.9,105.2,106.22,108.6,112.1,112.56,116.74,114.48,113.8,111.54,111.54,110.52,112.22,111.2,114.93,116.74,116.97,120.59,120.59,120.59,121.49,122.17,119.46,121.49,121.49,120.59,123.53,119.23,113.12,114.71,109.62,108.37,112.22,114.03,112.9,115.16,114.48,113.57,107.47,104.07,105.66,105.66,107.92,106.56,111.65,110.41,108.6,108.6,111.31,115.38,113.8,110.41,111.2,105.77,107.69,107.58,110.07,109.62,111.99,114.71,114.93,116.06,115.16,114.25,117.19,115.38,113.8,111.76,112.67,110.86,110.52,110.86,112.56,112.67,111.31,113.57,112.78,116.29,117.65,118.55,118.55,121.49,121.27,122.17,122.17,125.34,125.34,126.47,126.47,128.73,128.73,125.79,127.6,125.11,125.79,125.11,123.76,126.02,122.62,126.7,124.66,126.24,126.24,129.19,131,129.86,128.96,127.6,129.19,126.92,126.92,127.83,128.28,131.9,130.09,133.03,134.16,137.1,136.88,142.08,144.8,146.61,147.06,147.06,152.71,156.56,152.04,154.98,152.49,150,148.87,153.85,154.07,150.68,152.26,156.11,155.88,159.73,160.86,161.09,160.18,160.63,161.31,161.09,165.16,159.28,151.13,154.75,146.15,149.32,148.19,153.85,148.19,144.8,145.02,150,145.25,145.7,138.91,147.29,147.29,149.55,150.23,151.58,152.04,154.3,153.85,154.07,154.75,153.62,152.94,154.98,155.2,155.43,154.07,158.14,162.22,161.54,164.25,166.97,169,171.27,173.76,174.66,180.32,179.19,182.58,188.01,188.01,195.25,195.25,186.43,188.24,187.56,187.56,187.56,187.56,187.56,187.56,187.56,200.68,201.58,200.23,194.8,190.5,188.91,183.03,178.73,183.71,191.63,185.07,184.84,178.05,177.38,180.54,185.97,192.99,188.69,190.95,188.91,186.43,188.24,186.43,185.52,186.2,188.69,185.52,186.65,187.78,185.75,192.31,196.38,191.63,192.53,188.01,186.88,186.43,173.76,175.11,178.96,176.24,175.34,171.95,178.05,178.05,176.02,173.76,171.95,171.27,174.66,181.45,181.45,174.21,173.53,173.53,167.42,169.91,173.08,173.08,173.3,175.79,174.43,179.41,176.92,173.98,164.93,164.25,168.33,164.48,168.33,167.65,170.14,165.84,160.86,161.31,163.8,171.49,170.81,170.36,165.38,166.29,168.33,163.35,158.82,158.82,160.86,167.19,166.06,168.55,175.79,175.57,175.57,175.57,173.08,170.81,173.98,171.72,174.89,175.34,178.05,173.76,173.76,175.11,177.15,186.43,187.1,188.91,188.46,192.08,203.62,205.2,202.71,203.17,203.39,202.71,200,200.45,188.01,190.05,184.16,181.67,181.67,183.94,183.94,185.07,181.9,187.56,181.67,182.35,181.9,183.71,190.05,190.5,190.05,187.33,191.4,198.87,190.95,190.95,185.75,186.43,195.7,197.06,191.18,191.18,188.01,187.56,187.78,187.78,188.91,188.69,194.12,194.8,193.21,191.4,196.83,196.15,198.87,201.58,201.58,215.61,214.03,215.38,213.8,214.48,214.93,211.31,206.79,203.17,205.88,205.88,205.66,200,201.81,200,200,195.25,196.83,190.05,190.27,198.64,200.23,202.49,191.86,190.72,192.76,188.91,193.89,189.37,194.8,192.31,195.02,192.99,198.19,197.51,196.38,193.67,200.9,202.04,200.45,202.04,204.3,198.87,184.84,189.14,182.13,188.01,194.8,194.34,195.25,193.67,188.24,188.46,179.64,182.58,180.54,176.47,169.91,170.59,171.72,171.72,169,168.55,169,177.38,180.54,183.48,185.07,188.91,186.43,187.33,187.1,187.78,182.35,183.71,181,178.28,171.72,173.08,173.3,169.91,168.55,175.79,174.66,176.47,178.28,178.96,173.53,173.53,173.53,173.53,169.68,165.38,166.74,162.22,162.22,158.37,159.05,161.09,161.09,159.05,156.11,163.8,159.05,157.69,159.28,155.43,160.18,158.37,156.33,150.9,146.38,151.58,151.13,154.3,154.3,154.52,164.25,159.5,158.6,160.18,164.93,164.93,168.55,162.67,159.28,162.44,158.6,157.92,152.71,154.07,156.79,156.79,160.41,160.18,162.67,161.76,157.47,159.5,156.11,154.3,149.32,151.13,148.19,146.83,149.77,148.19,139.82,140.72,138.24,136.43,132.58,135.75,136.65,136.65,135.97,139.37,136.88,136.88,137.1,130.54,131.9,132.81,133.94,143.89,147.74,147.29,140.5,144.8,146.61,146.83,146.15,151.58,150.68,151.13,159.5,168.78,162.44,166.06,171.72,167.19,171.72,171.72,171.72,171.72,173.53,166.29,167.65,171.72,172.4,175.11,166.97,169,166.74,171.27,173.53,173.53,170.59,170.14,166.74,158.37,158.37,158.6,157.69,154.07,154.07,150.9,150.68,153.17,151.13,152.26,154.07,153.39,153.85,159.5,171.72,172.17,164.93,164.48,166.06,163.57,167.87,173.3,172.85,180.77,177.38,178.73,176.24,176.02,177.83,177.38,176.7,180.32,181.9,181.45,179.19,185.07,182.13,183.26,177.6,181.45,177.83,181,178.73,178.73,182.58,181.9,181.9,180.77,181.67,171.95,168.33,166.29,168.78,168.55,162.67,161.99,160.41,159.05,155.88,153.85,152.94,151.36,149.1,149.55,149.1,147.74,150.68,147.29,147.29,147.29,147.96,151.13,152.04,148.64,143.67,142.76,144.12,143.44,152.04,152.26,149.1,151.36,150.9,155.88,158.82,157.24,158.37,161.54,156.33,158.82,154.75,152.49,157.92,164.93,170.81,169,172.4,172.17,168.78,169,173.76,177.38,178.28,175.57,179.19,180.54,174.21,178.51,173.98,175.79,172.17,170.59,162.9,165.84,163.57,165.84,168.55,168.55,173.98,173.98,172.85,169.91,172.85,171.49,166.97,168.33,162.44,165.16,165.84,165.84,175.11,175.57,174.21,181,187.78,185.29,190.72,188.01,186.88,186.88,186.88,179.86,179.64,181.45,187.1,185.97,187.33,188.69,185.29,188.46,184.16,185.97,185.52,179.86,179.86,181.67,181.67,183.03,183.03,178.73,181,182.13,183.71,186.43,183.26,175.11,175.34,178.96,175.79,181,187.56,187.56,187.78,184.39,185.52,188.01,191.63,192.53,188.91,189.14,186.2,183.94,188.24,188.69,188.69,192.76,193.44,192.99,187.1,183.03,184.84,184.84,186.2,187.1,187.33,183.03,182.13,178.05,175.79,178.28,182.35,182.58,182.58,182.35,188.69,198.87,200.45,209.95,210.41,211.76,214.93,214.03,212.22,212.22,214.48,217.19,212.9,212.9,214.25,213.8,213.35,212.67,220.36,223.98,223.76,227.38,227.38,222.17,224.43,223.98,226.02,224.66,228.51,223.3,223.3,223.3,217.87,221.49,212.67,211.54,214.25,219.68,221.04,227.38,224.66,223.53,225.79,226.24,230.77,236.43,237.56,230.77,234.16,235.29,233.03,225.11,221.72,214.03,209.95,198.87,208.37,209.95,213.35,214.71,209.5,209.5,201.58,193.44,187.33,186.65,182.35,181.9,165.38,156.11,169.23,157.01,178.05,191.18,182.58,188.46,189.37,188.46,177.38,181,180.09,188.01,194.12,191.18,192.31,190.27,184.16,186.2,186.2,183.94,190.27,185.52,183.94,189.82,186.88,184.16,186.88,188.69,189.37,189.37,189.37,183.26,183.26,186.43,186.43,192.31,191.18,193.89,189.14,182.35,185.29,183.48,187.1,190.27,188.69,183.94,184.16,185.29,184.16,189.82,184.39,189.14,188.46,200.68,198.42,204.52,205.88,203.17,205.43,200.23,192.76,185.52,193.21,196.38,195.02,193.21,192.08,190.27,194.57,190.72,191.4,189.14,192.53,192.99,190.95,193.21,194.57,191.86,189.37,187.78,187.33,187.78,187.56,187.78,187.1,187.56,185.97,190.27,188.24,186.43,189.37,187.33,188.01,188.24,192.99,187.33,185.07,184.62,182.58,183.48,182.35,184.16,183.94,183.26,182.58,181.45,181.45,176.7,169.68,162.44,168.55,170.81,174.21,178.28,178.96,176.02,169.91,170.14,170.81,178.05,178.05,177.38,179.64,174.89,173.3,177.38,181,185.29,184.39,185.97,189.37,191.18,183.94,189.14,190.72,187.56,186.65,190.05,190.05,190.05,190.05,188.24,187.78,188.69,187.56,187.56,193.44,199.55,195.7,197.06,192.99,196.15,192.76,189.59,188.46,189.82,188.24,186.88,187.56,184.84,180.77,180.09,184.16,188.24,194.8,195.25,194.57,195.7,196.83,199.32,202.94,221.72,221.95,221.72,222.17,219,226.24,223.08,219.91,224.89,223.53,220.59,227.38,246.61,252.26,260.18,266.97,260.18,272.62,263.57,261.31,264.71,265.84,265.84,270.36,268.1,262.44,254.52,262.44,266.97,266.97,261.31,262.44,268.1,268.1,285.07,295.25,296.38,304.3,312.22,300.9,291.86,300.9,295.25,288.46,294.12,295.25,295.25,297.51,290.72,305.43,291.86,290.72,278.28,277.15,282.81,294.12,294.12,282.81,288.46,282.81,283.94,285.07,285.07,285.07,298.64,299.77,294.12,285.07,300.9,308.82,313.35,307.69,335.97,320.14,320.14,326.92,332.58,321.27,316.74,306.56,308.82,300.9,309.95,316.74,308.82,317.87,316.74,321.27,312.22,312.22,305.43,302.04,300.9,305.43,298.64,304.3,299.77,317.87,319,323.53,323.53,324.66,325.79,316.74,311.09,315.61,309.95,311.09,311.09,312.22,313.35,299.77,300.9,299.77,297.51,305.43,294.12,294.12,289.59,297.51,298.64,298.64,291.86,292.99,294.12,278.28,270.36,265.84,268.1,265.84,273.76,273.76,277.15,277.15,270.36,278.28,278.28,283.94,282.81,287.33,290.72,285.07,291.86,290.72,290.72,288.46,277.15,278.28,289.59,287.33,290.72,292.99,286.2,281.67,276.02,276.02,280.54,285.07,290.72,285.07,282.81,288.46,281.67,277.15,278.28,282.81,279.41,274.89,270.36,271.49,278.28,279.41,279.41,274.89,269.23,268.1,264.71,270.36,268.1,264.71,262.44,257.92,257.92,254.52,262.44,271.49,273.76,271.49,266.97,262.44,254.52,238.69,227.38,229.64,229.64,229.64,235.29,231.9,231.9,233.03,237.56,234.16,235.29,234.16,234.16,240.95,244.34,240.95,242.08,239.82,236.43,239.82,233.03,237.56,240.95,243.21,243.21,235.29,242.08,242.08,242.08,242.08,238.69,235.29,236.43,234.16,226.24,233.03,226.24,226.24,221.49,218.33,216.52,212.67,212.67,207.01,208.14,212.22,222.62,219.68,221.04,221.49,217.87,222.85,226.24,230.77,229.64,240.95,233.03,240.95,243.21,238.69,239.82,242.08,243.21,246.61,245.48,243.21,240.95,251.13,253.39,250,248.87,252.26,270.36,269.23,270.36,265.84,261.31,262.44,257.92,263.57,271.49,266.97,268.1,274.89,271.49,279.41,272.62,274.89,273.76,279.41,280.54,276.02,272.62,281.67,287.33,288.46,289.59,285.07,288.46,287.33,296.38,296.38,296.38,290.72,283.94,282.81,287.33,281.67,289.59,290.72,292.99,290.72,287.33,286.2,287.33,282.81,269.23,269.23,266.97,266.97,256.79,272.62,272.62,272.62,272.62,280.54,281.67,278.28,278.28,278.28,292.99,298.64,299.77,287.33,295.25,300.9,297.51,297.51,297.51,297.51,277.15,278.28,278.28,278.28,282.81,291.86,291.86,270.36,266.97,266.97,266.97,266.97,262.44,262.44,262.44,262.44,280.54,280.54,279.41,279.41,272.62,266.97,266.97,271.49,273.76,266.97,262.44,264.71,263.57,255.66,256.79,253.39,252.26,251.13,255.66,248.87,244.34,246.61,254.52,254.52,255.66,250,244.34,251.13,245.48,247.74,254.52,250,248.87,247.74,247.74,243.21,243.21,248.87,250,246.61,254.52,250,254.52,256.79,251.13,254.52,255.66,245.48,244.34,233.03,239.82,242.08,244.34,244.34,242.08,242.08,242.08,235.29,239.82,238.69,234.16,223.98,224.21,221.49,220.36,218.1,213.8,215.38,208.6,204.07,207.24,214.93,215.61,212.67,205.88,197.96,201.58,209.28,208.37,212.44,214.48,211.99,211.09,212.67,212.67,223.3,228.51,226.24,230.77,231.9,226.24,226.24,227.38,226.24,224.89,221.49,219.68,218.33,220.59,220.59,222.85,217.87,215.16,207.69,211.09,211.09,211.09,218.78,219.68,216.52,218.1,215.38,211.76,210.86,212.9,215.16,209.28,210.86,215.38,209.05,207.47,206.11,207.69,204.52,204.52,204.52,204.52,214.48,210.41,208.14,206.33,203.62,199.1,199.1,194.57,188.91,186.65,185.52,183.71,182.81,188.01,188.01,195.02,203.17,203.39,206.33,206.33,204.07,212.67,214.71,216.06,215.38,216.74,210.18,204.07,204.75,207.69,211.54,212.44,203.62,188.69,187.1,189.82,191.18,187.1,191.18,195.7,198.42,201.81,201.58,211.54,205.66,207.24,207.01,198.42,200,195.25,192.76,192.76,196.61,192.53,188.01,189.37,192.31,191.63,185.29,183.26,183.26,178.51,178.28,184.39,183.48,186.2,185.07,181.45,177.38,178.73,177.15,176.47,179.19,176.02,174.21,174.21,171.95,169.68,169.68,171.27,171.04,183.26,184.16,188.01,194.57,195.7,197.51,196.38,193.89,194.12,194.57,192.53,193.44,198.19,198.19,198.19,206.79,206.79,207.01,205.2,200.23,206.79,206.79,208.6,201.58,205.43,214.71,214.71,211.54,204.98,211.31,207.47,210.18,208.14,209.28,206.33,201.58,209.73,205.88,203.62,202.26,202.26,199.32,197.51,202.94,201.13,196.38,193.67,188.46,190.72,183.48,178.96,178.73,190.05,189.37,189.14,196.61,200.23,197.51,193.44,200,196.61,200.9,200.45,197.29,191.18,191.4,189.59,201.58,205.2,207.69,204.3,200.68,202.04,200.23,198.19,199.55,198.42,201.58,197.29,193.44,197.74,200.9,202.49,202.49,204.07,203.17,200.68,200.68,200.68,197.51,196.61,195.25,197.29,195.48,204.52,207.92,211.76,220.14,222.17,221.49,221.04,234.16,247.06,247.06,249.55,245.7,249.55,249.55,245.93,245.93,244.34,248.19,261.09,259.73,270.36,268.78,269.23,269,259.73,262.67,260.41,257.92,257.01,256.79,255.66,258.6,262.9,260.63,266.06,266.74,264.03,257.47,252.94,249.55,256.56,261.09,258.14,266.97,265.16,266.52,265.84,264.48,260.41,257.92,256.56,255.66,280.54,289.59,279.19,283.03,270.36,271.49,271.72,275.79,268.33,268.1,268.1,260.86,259.95,259.95,261.99,259.73,265.16,263.35,263.57,262.44,273.53,263.57,262.22,268.33,270.14,275.57,271.49,269.68,270.14,267.42,268.1,257.24,262.22,264.03,268.1,276.47,276.92,269.23,269.68,266.97,263.57,265.38,264.71,260.18,259.5,259.5,259.5,259.5,259.5,261.09,271.95,272.4,272.4,270.36,269.68,281,282.13,280.77,294.12,294.12,284.39,285.52,280.54,286.88,288.46,271.49,269.46,269.46,263.12,272.17,283.48,284.62,300.9,295.02,288.69,289.59,295.25,298.19,294.12,303.39,299.32,293.89,297.29,298.64,297.06,294.34,289.59,295.7,297.29,295.02,302.94,300,296.61,284.84,284.16,284.16,288.46,291.63,296.38,296.83,309.28,316.74,316.74,312.67,317.87,317.87,318.1,318.1,318.78,317.65,320.14,320.14,322.17,309.5,308.6,311.09,307.69,310.86,302.04,307.69,303.39,303.39,298.87,296.38,308.14,319.68,322.62,318.55,320.14,310.86,307.69,305.43,309.73,304.75,300.23,305.2,299.32,312.22,312.22,323.08,323.08,323.08,339.37,336.43,336.88,332.13,342.31,338.46,337.1,354.07,365.16,366.06,347.96,357.47,353.39,353.39,376.7,375.11,368.55,373.08,388.91,376.92,374.89,370.14,366.29,364.71,371.72,362.44,354.07,384.62,384.16,383.26,399.55,409.95,403.17,414.03,419.68,421.49,405.43,425.34,413.57,409.95,413.8,413.8,426.24,423.98,425.79,405.2,404.3,412.44,392.08,388.24,386.88,406.79,385.97,402.26,397.96,394.12,394.12,392.76,391.86,391.86,406.33,402.71,396.83,407.01,415.84,419.23,419.23,436.65,429.64,430.09,434.39,447.29,452.49,449.32,455.88,458.14,458.14,442.76,428.05,439.37,437.33,438.24,438.24,469.46,470.59,480.77,486.43,502.26,500,504.52,530.54,528.28,537.33,529.41,504.52,509.05,536.2,535.07,535.07,532.81,524.89,533.94,520.36,533.94,528.28,539.59,540.72,545.25,527.15,520.36,527.15,498.87,480.77,473.98,463.8,463.8,471.72,429.86,433.94,442.53,427.38,440.27,437.33,391.86,353.17,370.36,383.03,369.68,388.01,400.45,411.54,422.4,422.4,451.81,438.69,451.81,435.75,432.35,419.68,406.33,395.93,405.66,383.94,392.99,393.67,380.77,350.23,360.63,353.85,355.2,351.81,355.66,381.9,368.33,368.33,368.33,368.33,345.7,355.43,366.52,369.91,373.98,409.28,415.84,395.02,395.02,382.58,382.58,393.89,418.33,402.71,402.71,422.4,420.81,420.81,436.43,426.92,443.44,423.76,431.9,424.89,443.44,448.42,454.75,443.44,430.54,441.18,421.49,412.22,438.91,437.1,442.99,442.99,453.62,435.75,420.36,413.8,391.4,403.17,388.46,385.97,385.97,381.9,399.77,400.45,400.68,380.77,364.48,361.76,359.28,373.08,380.09,391.4,378.05,382.13,385.52,388.69,398.42,397.06,405.66,416.29,415.16,395.93,381.22,383.71,381.22,381.22,384.84,394.8,393.44,393.44,387.33,411.54,452.04,441.18,440.5,463.8,460.41,439.59,441.18,448.42,475.11,485.29,479.64,493.21,510.18,496.61,500,500,500,500,500,450.68,431.9,432.35,449.77,460.41,459.28,448.19,451.81,450,471.72,475.11,479.64,475.11,494.34,479.64,473.98,463.8,453.62,459.28,450.68,430.32,430.32,421.04,436.88,435.29,435.29,425.11,424.89,450,451.81,462.67,466.06,459.28,464.93,475.11,487.56,478.51,470.59,484.16,468.33,450.9,431.45,445.7,447.74,440.27,412.22,372.85,383.48,373.3,414.48,409.05,407.69,408.6,393.67,395.93,395.93,399.55,393.21,409.5,403.39,417.19,411.76,409.05,401.58,401.58,420.81,420.81,420.81,431.67,430.54,430.09,441.18,449.1,466.06,453.62,462.67,451.13,457.01,453.62,445.48,452.49,459.28,458.14,470.59,479.64,462.67,469.46,469.46,492.08,507.92,507.92,518.1,521.49,542.99,532.81,532.81,561.09,563.35,557.69,556.56,581.45,587.1,630.09,647.06,662.9,642.53,660.63,645.93,631.22,630.09,611.99,613.12,638.01,635.75,671.95,666.29,678.73,675.34,669.68,609.73,608.6,616.52,607.47,608.6,609.73,601.81,592.76,593.89,596.15,618.78,583.71,583.71,596.15,584.84,592.76,580.32,604.07,608.6,628.96,625.57,625.57,605.2,595.02,578.05,554.3,567.87,587.1,591.63,588.24,607.47,608.6,579.19,589.37,593.89,600.68,618.78,626.7,651.58,687.78,694.57,743.21,748.87,787.33,754.52,804.3,804.3,794.12,816.74,808.82,806.56,761.31,789.59,786.2,814.48,894.8,894.8,894.8,894.8,894.8,894.8,968.33,938.91,931,955.88,1023.76,1053.17,1098.42,1083.71,1089.37,1082.58,1153.85,1210.41,1178.73,1262.44,1285.07,1264.71,1402.71,1325.79,1309.95,1341.63,1312.22,1371.04,1400.45,1395.93,1384.62,1266.97,1371.04,1289.59,1271.49,1291.86,1178.73,1176.47,1174.21,1185.52,1230.77,1199.1,1217.19,1262.44,1248.87,1226.24,1230.77,1305.43,1280.54,1328.05,1278.28,1291.86,1253.39,1199.1,1246.61,1248.87,1237.56,1312.22,1321.27,1330.32,1330.32,1355.2,1447.96,1472.85,1472.85,1531.67,1574.66,1642.53,1678.73,1710.41,1683.26,1694.57,1669.68,1678.73,1694.57,1710.41,1728.51,1681,1674.21,1708.14,1735.29,1665.16,1809.95,1902.71,1947.96,2056.56,1877.83,2052.04,2036.2,1904.98,1898.19,2006.79,1981.9,1945.7,2009.05,1990.95,1990.95,1990.95,1990.95,2022.62,2147.06,2151.58,2273.76,2303.17,2486.43,2400.45,2400.45,2124.43,1920.81,2128.96,2090.5,1891.4,2122.17,2160.63,2104.07,2058.82,2203.62,2194.57,2389.14,2291.86,2278.28,2110.86,2230.77,2251.13,2110.86,2110.86,1975.11,1825.79,2029.41,1877.83,1981.9,2004.52,2072.4,2337.1,2257.92,2323.53,2352.94,2495.48,2570.14,2613.12,2552.04,2638.01,2769.23,2766.97,2771.49,2764.71,2923.08,2941.18,2925.34,2909.5,2909.5,3273.76,3273.76,3622.17,3742.08,3814.48,4253.39,4151.58,4470.59,4457.01,4115.38,4162.9,3947.96,3947.96,4389.14,4391.4,4391.4,4642.53,5074.66,5178.73,5278.28,5346.15,5339.37,5339.37,5199.1,4683.26,4323.53,5011.31,4633.48,4753.39,4864.25,5176.47,5389.14,5703.62,6074.66,6253.39,6604.07,5780.54,5929.86,6599.55,6047.51,5945.7,5995.48,5791.86,4947.96,5486.43,5300.9,4979.64,4696.83,4945.7,4932.13,4174.21,4328.05,4710.41,4167.42,4167.42,3990.95,4153.85,4140.27,4341.63,3979.64,4108.6,3506.79,3169.68,2990.95,3886.88,3545.25,3567.87,3773.76,3382.35,3217.19,3212.67,3223.98,3402.71,3604.07,3721.72,3721.72,3760.18,3393.67,3825.79,3914.03,3780.54,3796.38,3819,3914.03,3739.82,3787.33,3830.32,3649.32,3610.86,3726.24,4033.94,4056.56,4199.1,4192.31,4099.55,3839.37,3823.53,3979.64,3947.96,4201.36,4226.24,4162.9,4212.67,4212.67,4212.67,4000,3993.21,4018.1,4147.06,4165.16,4165.16,4011.31,3898.19,3803.17,3803.17,3631.22,3264.71,3210.41,2855.2,2877.83,2889.14,2766.97,2927.6,2766.97,2889.14,2884.62,3033.94,3364.25,3452.49,3208.14,3330.32,3162.9,3158.37,2859.73,2561.09,2570.14,2742.08,2889.14,2837.1,2751.13,2533.94,2484.16,2588.24,2676.47,2518.1,2454.75,2619.91,2330.32,2382.35,2511.31,2798.64,2798.64],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.68,100.7,103.14,110.61,111.8,110.93,108.33,108.93,108.33,109.79,109.69,110.12,111.74,111.36,125.49,125.87,125.87,126.08,123.27,120.51,118.61,118.61,122.02,121,119.64,119.26,120.89,121.65,123.32,120.73,120.02,120.02,117.64,120.78,117.48,118.83,118.45,123.65,127.49,127.27,129.71,130.84,130.47,133.93,134.15,133.12,131.71,133.12,131.01,132.31,130.14,129.33,125.11,124.57,124.35,126.35,126.35,128.63,128.52,127.06,125.76,128.57,126.84,132.85,133.66,138.37,139.12,138.74,137.34,136.09,136.26,139.07,138.42,141.34,140.91,139.61,141.83,138.1,141.02,143.24,153.84,155.63,155.25,154.22,156.76,156.39,154.98,154.71,152.92,154.87,154.33,149.57,147.08,144.43,144.7,144.7,146.81,146.86,147.51,151.3,147.84,143.78,146.05,144.97,149.51,149.73,153.08,150.27,151.52,150.38,152.6,151.84,155.9,158.66,157.09,156.55,156.01,157.03,146.1,148.7,150.54,151.84,153.08,156.87,159.25,161.04,161.04,166.13,166.5,166.45,168.89,168.89,170.83,175.87,175.6,165.58,168.83,170.67,168.07,165.37,161.58,168.83,166.83,173.21,172.56,171.7,175.87,171.32,174.46,170.29,161.58,157.68,157.68,165.1,162.88,163.42,165.04,169.75,170.18,168.45,172.02,171.65,172.62,172.19,173.16,173.21,171.37,161.8,161.31,163.64,158.44,152.16,153.35,154.92,150.6,151.08,154.71,156.06,154.65,148.76,151.57,158.23,160.61,166.07,160.28,164.39,159.96,164.77,164.77,163.53,163.91,168.18,170.35,171.05,173,176.41,176.41,173.54,174.51,177.44,175.6,180.95,185.55,187.18,187.12,187.5,191.72,194.53,194.64,194.32,195.18,188.69,184.96,200.7,205.41,212.82,216.5,218.45,214.07,213.04,214.66,221.65,227.16,225.16,219.59,218.61,224.51,218.56,225.38,223.54,224.57,224.89,225.11,222.19,219.7,221.05,225.38,239.77,240.15,239.94,236.53,234.04,237.82,238.58,235.39,242.32,246.75,247.84,245.45,249.89,249.78,257.79,267.32,265.91,265.91,268.83,260.01,259.36,236.69,229.38,227.22,215.91,223,225,233.77,233.82,232.74,226.52,227.54,228.57,229.44,236.53,237.99,247.56,240.37,238.74,238.74,228.63,229.87,226.24,222.51,236.31,243.4,253.68,247.84,246.48,232.52,234.36,231.71,231.66,231.66,232.25,239.5,238.04,231.33,232.03,237.82,233.12,232.74,236.31,234.25,225.49,236.58,229.92,220.89,213.2,237.45,227.33,216.45,218.67,228.3,230.68,235.12,235.39,239.23,239.23,242.97,241.02,239.45,251.79,259.63,262.88,264.12,257.68,265.75,281.55,290.8,292.05,298.81,295.4,321.27,321.59,323.48,318.4,327.81,325.43,330.9,330.47,318.83,293.34,300.65,283.55,278.63,282.14,282.14,270.89,278.95,288.91,269.7,262.23,259.52,273.16,273.16,284.58,282.63,279.49,282.79,292.26,278.25,273.92,265.26,254.92,257.58,271.32,257.14,248.81,253.19,248.32,252.27,257.47,262.34,262.82,276.03,284.96,280.41,286.8,292.26,305.74,296,288.91,300.22,319.43,324.51,332.74,331.98,331.98,338.85,338.58,311.63,317.86,319.81,321.48,321.54,322.67,332.2,332.2,327.65,324.95,320.24,315.1,316.29,320.62,318.99,321.65,308.98,287.66,295.4,282.79,287.55,283.77,294.81,278.57,278.57,285.93,288.04,293.89,301.62,293.18,300.05,304.92,303.84,308.23,310.88,304.22,297.73,293.78,287.72,288.91,290.91,291.99,286.85,285.66,282.95,288.96,285.77,285.01,287.01,288.91,282.79,277.98,277.81,273.92,256.98,254.87,254.92,260.12,270.24,271.86,268.94,274.35,281.76,283.23,280.47,285.5,284.2,284.2,281.01,268.07,241.61,242.75,242.97,235.93,225.87,236.04,239.72,235.82,245.29,243.83,249.24,242.1,244.37,241.56,239.99,243.45,244.75,244.32,247.62,244.32,238.96,235.82,233.06,228.73,225.16,227.11,229.82,229.11,233.82,229.17,223.48,218.89,215.15,209.31,191.72,199.03,191.56,187.55,194.86,204.11,217.1,218.18,216.02,215.37,221.48,218.83,211.63,202.6,204.82,205.79,215.96,213.42,199.3,195.45,196.86,196.86,196.97,197.89,200.22,209.47,205.14,208.66,216.61,199.57,199.57,203.84,191.07,188.31,190.53,194.97,189.5,185.06,183.33,184.58,169.97,169.26,164.07,157.03,157.03,167.15,172.78,170.83,171.7,177.22,167.75,176.95,183.98,182.58,191.77,194.32,194.86,187.61,183.93,181.71,183.33,193.51,193.51,183.28,185.28,198,210.82,206.06,202.33,206.93,206.82,214.29,213.58,213.04,224.68,213.1,208.77,208.77,218.61,225.54,228.52,227.22,227.22,227.06,228.41,224.73,230.36,231.33,232.47,223.59,221.21,225,222.19,216.4,205.25,204.71,209.15,211.2,212.39,210.12,207.85,213.96,214.34,218.45,217.15,238.04,225.22,219.43,218.18,212.28,212.88,223.65,228.63,229.65,237.55,232.09,234.42,232.14,225.76,228.19,228.79,227.33,226.3,231.39,233.5,234.85,234.85,234.85,231.44,232.85,231.33,227.81,227.87,227.6,226.73,230.3,234.47,227.98,217.86,215.1,212.5,210.71,202.27,208.39,207.85,201.89,195.13,187.34,192.86,187.93,183.01,183.98,183.98,178.25,180.14,180.3,176.46,176.89,186.63,180.41,181.11,183.93,189.07,188.53,178.35,180.63,176.73,175.49,185.55,183.66,184.79,179.92,179.6,176.84,200.43,206.01,208.82,217.05,214.29,214.23,214.23,213.31,218.67,223.76,232.14,235.28,240.85,240.26,233.01,234.69,241.72,246.32,255.36,254.06,259.69,258.5,256.98,253.35,256.82,242.91,235.93,238.53,226.95,230.63,225.92,230.68,224.68,227.98,239.02,227.49,228.57,235.66,243.56,239.34,239.02,242.32,232.47,235.01,229.65,233.5,241.72,244.97,244.97,243.45,253.3,265.31,264.99,265.85,267.26,273.16,272.94,273.27,271.37,275.11,273.16,269.59,266.02,268.4,262.5,267.69,262.99,233.82,231.87,228.9,227.16,235.17,241.07,238.96,230.74,232.03,234.2,244.05,242.75,251.41,244.37,246.21,235.23,244.7,241.67,241.67,254.87,259.9,263.47,260.34,259.09,257.31,261.8,268.34,263.42,258.01,261.9,255.36,250.32,253.79,250.54,253.25,258.17,258.77,252.06,246.59,246.48,248.21,257.14,252.81,260.61,260.61,257.09,251.03,244.75,250.54,252.27,259.36,251.35,256.82,266.56,275.81,277.06,286.47,286.8,287.01,295.08,297.94,299.78,299.89,299.89,298.21,292.37,287.93,291.02,299.73,295.08,289.88,315.31,311.26,310.12,306.66,310.88,311.26,303.95,312.12,312.01,312.01,319.1,320.18,320.35,312.55,299.84,305.57,299.24,297.78,287.28,291.02,300.32,307.2,317.53,307.79,310.23,309.79,320.73,321.05,316.56,316.56,312.5,324.62,319.26,308.39,297.67,281.93,283.39,273.7,284.42,295.4,280.3,299.19,290.69,278.52,248.76,258.98,236.58,210.01,232.63,186.53,202.27,187.72,196.37,195.4,206.98,234.15,229.98,242.37,235.28,240.91,227.6,215.85,222.35,223.05,250.92,251.84,261.31,249.62,249.62,249.84,257.68,251.24,246.37,247.29,234.85,224.08,237.61,236.85,238.96,245.02,245.18,269.64,259.15,243.83,240.58,245.73,249.35,252.11,261.09,260.82,247.24,235.55,247.46,240.31,248.48,244.16,252.38,244.7,243.18,243.18,247.84,267.59,251.46,259.25,250.76,253.35,264.72,277.16,290.69,290.58,287.61,283.93,262.55,263.47,266.45,276.08,275.76,273.16,275.05,276.79,269.7,261.31,266.18,262.39,265.96,278.79,268.94,269.64,269.64,275.54,265.64,268.99,270.45,274.35,267.64,268.99,273.32,271.1,267.69,277.11,278.79,279.49,284.85,270.67,279.17,271.05,272.67,274.57,270.89,272.67,277.6,276.24,263.53,263.8,265.96,258.44,262.34,249.68,246.75,244.7,240.26,238.37,232.63,230.84,236.8,244.05,243.29,241.45,247.24,246.27,247.62,258.82,250.7,251.52,251.52,243.67,244.32,242.8,249.4,265.31,265.42,271.7,275.87,274.57,265.96,268.94,269.75,267.69,265.91,269.05,274.4,254.11,259.31,251.89,257.58,256.06,261.96,270.02,269.97,274.24,280.57,279.38,281.06,279.27,284.79,289.66,288.47,294.26,285.98,282.14,281.17,270.56,273.16,272.4,268.99,276.41,281.17,295.35,298.48,302.81,299.84,304.98,304.38,313.47,334.74,335.44,328.68,334.58,332.25,347.29,346.05,343.24,343.24,347.56,346.81,362.99,373.97,378.25,396.86,392.91,396.05,386.42,385.71,381.66,387.12,395.83,394.97,391.02,386.69,386.74,381.17,378.52,381.93,381.93,382.36,379.92,389.18,406.82,400.7,418.07,417.26,428.08,418.94,425.7,429.98,432.41,439.94,436.8,436.8,462.66,451.84,460.01,445.24,439.83,430.25,406.33,424.19,423.54,435.23,441.67,428.08,439.66,438.85,454.6,450.87,445.62,467.97,476.24,476.24,474.78,465.64,479.11,492.21,466.88,477.44,500.65,476.84,495.29,512.77,492.91,482.2,456.33,481.22,460.23,483.23,462.18,483.28,474.95,480.79,494.75,512.77,486.04,489.77,493.94,462.12,449.13,455.03,476.14,468.56,468.29,477.33,500.05,500.05,507.31,505.9,508.44,515.64,515.69,517.26,498.65,490.64,488.47,490.58,478.41,473.38,484.25,458.39,465.53,475.32,484.09,465.53,476.52,465.75,460.06,456.76,460.77,458.87,465.26,437.5,436.58,415.58,417.69,431.28,435.01,426.84,432.52,439.02,436.8,448.59,439.56,445.02,454.17,455.3,455.3,455.36,456.39,443.89,453.25,454.76,435.77,425.65,429,429.33,435.55,444.7,435.55,436.36,416.4,417.05,420.24,427.6,436.04,443.89,451.19,448.76,459.85,433.5,434.69,434.69,438.74,423.27,417.26,426.08,430.52,424.51,424.73,416.23,405.9,403.57,407.95,417.69,408.71,410.93,412.88,401.62,408.82,417.1,419.81,420.13,437.55,443.61,440.96,443.72,434.04,410.77,406.01,380.14,383.77,383.82,383.01,382.14,380.3,380.03,388.2,389.5,400.65,393.78,400.43,395.89,398.81,398.92,400.38,399.4,399.4,398.48,391.07,394.32,397.73,402.33,397.67,399.46,403.84,402.06,391.61,390.37,400.27,400.65,400.7,406.82,395.56,387.66,384.09,384.15,382.14,381.49,378.46,381.71,379.44,374.57,361.04,359.2,366.88,366.23,363.96,365.64,369.43,371.43,365.31,372.08,373.05,369.26,376.52,373.92,382.58,382.9,385.55,390.91,394.59,403.46,409.04,397.24,403.41,418.29,415.48,415.64,408.33,416.77,449.3,453.79,462.18,466.5,466.5,451.41,466.13,454.55,460.77,448.48,441.67,446.16,464.45,465.48,459.58,462.88,456.44,450.7,463.53,447.46,449.13,443.89,490.69,488.85,510.93,510.93,510.98,502.92,520.4,508.06,504.06,518.13,521.32,510.82,517.59,511.09,508.06,509.74,514.66,517.42,526.84,526.84,502.54,487.01,460.34,443.34,448.86,436.8,443.56,425.97,428.95,445.18,440.75,457.31,443.56,439.23,437.61,455.19,476.84,492.53,485.71,486.26,519.48,519.81,507.2,491.34,491.34,490.1,472.46,480.68,487.55,480.84,466.77,504.87,482.58,443.24,409.63,417.53,429.87,409.74,394.05,375.54,395.62,431.11,435.71,429.71,423.97,428.14,409.36,423.21,422.62,432.14,443.99,428.36,421.48,412.23,420.29,403.73,399.24,396.54,390.37,389.77,389.39,391.67,379.49,379.49,385.01,393.56,396.1,383.77,375.6,379.44,362.99,359.69,379.76,368.99,382.03,385.61,398.38,385.77,380.68,367.59,372.89,362.34,366.4,389.18,381.33,403.03,384.47,375.54,372.84,376.57,360.5,367.26,382.03,396.75,396.75,399.57,398,407.85,378.46,381.22,382.9,371.21,357.25,338.85,318.4,317.64,319.91,297.67,301.68,301.68,307.36,304.87,304.22,316.23,318.07,313.1,303.14,299.13,290.31,290.31,306.98,310.44,318.45,320.02,312.82,320.24,318.51,321.16,332.95,327.11,337.66,342.53,344.37,331.66,325.49,322.84,334.9,335.88,334.74,338.42,338.04,347.67,350.92,337.99,332.52,320.08,332.25,337.23,351.95,350.11,345.56,333.44,340.8,327.44,315.53,313.1,315.53,331.17,311.85,308.5,304.65,305.9,310.12,304.82,304.82,298.86,297.62,299.73,310.82,313.53,290.15,287.39,285.12,285.98,281.93,274.89,271.1,268.72,271.1,264.5,273.7,275.97,270.62,271.1,279.87,291.99,296.16,295.56,286.31,278.03,290.64,285.44,296.86,285.28,289.5,284.36,286.96,290.58,303.3,304.33,302.33,300.05,282.52,292.42,292.75,296.86,289.23,289.39,303.9,306.06,311.09,302.87,326.14,338.31,334.31,341.45,318.56,317.86,316.99,309.31,317.21,318.89,318.89,316.07,301.68,298.27,311.96,300.27,295.89,292.42,290.48,291.23,298.7,296.92,299.51,298.92,295.4,281.6,281.76,279.87,274.24,277,267.48,271.65,271.65,270.67,265.8,274.08,270.45,270.45,272.56,293.29,296.05,307.2,304.98,309.58,314.18,309.9,308.06,308.06,307.63,305.79,304.98,316.34,334.52,331.49,333.01,339.83,345.62,333.93,326.3,338.74,341.83,337.72,324.57,336.2,326.03,325.65,323.7,325.32,335.88,334.63,324.95,319.32,319.32,311.69,308.33,317.91,314.83,313.31,312.88,310.28,305.36,307.25,307.52,300.65,307.85,300.87,297.24,291.67,293.67,292.91,306.11,306.6,311.9,317.26,314.77,331.93,330.95,323.54,320.78,343.83,341.4,326.52,322.56,309.9,308.55,316.88,316.88,342.37,343.99,335.28,340.91,338.91,338.42,335.12,328.19,332.58,330.79,322.02,314.61,330.19,334.96,348.27,337.39,334.96,329.6,327.44,331.33,329.38,329.71,324.62,333.39,329.65,349.78,344.86,351.3,365.64,368.89,358.39,357.2,360.01,376.68,400.05,400.05,387.93,369.05,373.86,374.3,366.72,365.48,362.88,353.46,354.06,364.99,367.26,374.03,372.4,366.13,366.13,362.01,356.06,358.5,353.25,354.17,361.42,362.93,348.11,341.5,345.78,345.78,335.82,331.33,328.19,338.1,344.16,345.18,349.19,346.75,352.6,351.41,351.52,350.05,355.25,354.33,355.41,364.61,384.58,385.28,386.31,382.9,368.89,374.35,378.3,375.43,366.07,360.93,354.11,348.32,369.48,353.52,347.51,343.94,344.1,346.1,343.13,352.76,344.64,344.81,353.41,360.82,368.45,378.46,380.9,380.9,380.36,381.01,378.08,379.76,378.95,380.47,383.39,388.47,378.14,381.49,382.63,377.06,367.42,372.73,371.1,367.64,369.1,352.81,368.13,367.75,367.05,368.56,373.65,378.57,375.97,373.76,379.92,377.44,374.51,373.81,373.38,374.13,365.42,363.74,361.9,368.34,359.85,349.19,355.25,357.52,361.85,375.54,381.17,392.75,394.59,393.94,391.13,398.11,407.79,404.65,417.59,417.42,414.88,419.7,425.43,415.1,417.21,417.21,415.96,419.43,411.9,414.99,411.9,410.88,402,398.76,395.73,398.54,405.63,420.94,422.94,431.76,444.75,440.53,441.34,444.64,425.81,462.55,468.02,468.02,471.1,468.94,465.37,461.8,445.56,445.13,447.56,451.57,459.69,450.92,445.78,451.24,445.83,445.83,457.85,450.65,458.98,473.54,482.9,473.65,476.62,482.68,476.46,481.98,466.23,464.02,463.26,467.97,470.67,457.79,460.88,459.31,462.99,463.74,441.18,442.8,441.72,430.19,430.19,436.74,440.96,464.88,465.37,484.09,497.02,485.44,490.31,514.88,518.24,511.2,517.1,535.61,528.25,511.42,527.16,509.52,494.75,504.6,507.47,508.66,520.83,594.43,596.37,633.82,642.86,645.29,637.93,637.93,672.62,664.23,692.69,671.48,668.72,665.31,663.58,661.26,689.99,662.99,656.76,658.93,629.49,605.68,577.76,590.48,608.55,604.87,603.79,621.43,618.83,611.26,593.61,607.85,620.67,650.05,645.08,645.67,637.5,656.06,665.58,675.38,691.61,692.05,677.98,698.05,689.94,683.33,683.28,700.7,700.7,717.91,712.01,683.39,676.41,693.56,685.28,723.54,703.84,708.55,729.55,730.9,761.63,774.57,764.94,799.95,830.36,830.36,780.25,755.09,752.22,763.64,770.35,715.53,711.74,711.69,717.48,740.37,740.37,712.12,707.2,709.63,738.04,704.71,722.67,708.17,689.88,646.65,635.55,618.29,623.81,618.24,596.75,581.44,592.05,583.6,554.98,594.26,549.3,501.62,489.29,481.6,469.7,498.21,503.68,512.12,527.27,543.34,578.73,584.36,587.82,584.36,586.2,564.18,556.55,535.23,529.55,513.31,517.15,520.78,520.78,479.33,483.17,483.71,467.42,466.83,469.97,490.53,471.92,493.61,471.75,480.14,472.67,482.95,491.88,506.33,508.66,518.24,594.59,581.71,561.2,542.8,540.31,550.97,553.3,556.87,554.87,550.32,571.92,578.57,586.26,564.5,591.13,606.33,601.46,590.26,583.44,568.45,578.19,583.93,575.7,585.39,563.2,539.23,539.66,550.49,570.83,605.14,613.69,605.52,587.93,563.31,540.69,536.69,521.32,527.65,528.84,532.31,556.06,555.41,565.37,550.87,531.39,531.39,530.03,533.28,540.26,558.44,545.83,547.46,556.39,530.84,552.27,531.6,554.65,585.82,587.66,562.23,471.27,487.66,485.5,483.12,483.12,486.04,479.6,461.63,455.41,472.56,486.31,537.12,551.46,537.93,537.93,537.55,514.39,526.84,558.39,555.19,572.24,572.24,591.88,591.07,567.32,558.39,493.02,477.54,481.66,500.54,493.72,486.58,490.58,506.49,511.58,499.46,519.1,509.09,496.1,517.64,538.53,538.53,577.87,564.72,558.33,534.85,516.29,504.44,528.73,496.86,506.66,489.94,493.51,510.5,483.06,503.03,471.21,481.87,517.53,513.42,545.4,557.95,550.43,552.27,557.36,512.55,524.57,509.63,498.54,493.29,478.57,470.18,480.03,479.44,402.27,350.22,369.97,354.65,421.37,379.06,376.35,384.31,384.42,375.16,372.29,372.29,361.15,379.92,394.64,418.94,431.71,425.11,416.02,416.4,420.83,436.8,435.17,435.66,447.08,460.77,464.61,499.4,524.51,515.8,516.5,530.3,533.82,530.84,518.61,513.15,505.25,505.25,521.54,520.45,523.81,511.15,531.28,553.3,558.71,575.16,587.45,600.38,617.64,627.87,628.68,625.54,648.48,651.19,659.2,659.2,668.83,660.61,692.15,688.58,681.82,675.11,666.94,654.17,658.77,661.74,661.74,648.92,673.27,661.47,666.18,673.86,641.83,649.95,630.03,612.88,618.99,612.72,591.02,594.32,604.6,602.06,602,605.84,620.89,590.58,567.53,583.17,590.15,588.64,605.36,643.34,669.48,691.29,672.46,677.98,654.06,668.56,660.44,634.25,626.57,636.8,629.98,630.41,637.18,660.17,643.99,643.99,641.13,642.42,672.13,710.88,711.36,731.82,757.58,814.77,850.81,853.73,859.42,865.75,913.91,880.57,890.8,900.49,875.05,848.65,851.03,886.9,905.41,985.66,994.32,1016.4,1033.33,1004.82,1063.53,1040.75,982.68,1043.13,1012.23,1038.64,1095.94,1095.13,1118.89,1094.64,1073.97,1118.56,1185.17,1191.02,1200.81,1226.35,1212.18,1210.88,1270.02,1179.82,1285.17,1289.66,1287.45,1370.67,1304.71,1325.22,1282.2,1335.66,1309.25,1236.47,1222.51,1089.66,1122.13,1211.74,1214.99,1246,1246,1279.65,1301.19,1295.94,1267.1,1226.46,1283.66,1336.15,1365.91,1427,1398.59,1304.87,1285.17,1258.17,1220.35,1344.97,1438.96,1496.7,1494.97,1551.3,1551.3,1541.07,1592.91,1583.5,1544.43,1706.82,1689.12,1858.39,1837.39,1769.59,1867.37,1871.59,1829.71,1803.84,1821.59,1962.93,1962.93,1975.11,2105.57,2151.41,2162.61,2105.47,2219.91,2355.41,2358.17,2245.02,2369.05,2269.7,2053.03,2071.92,2135.77,2075.22,2019.75,2220.45,2240.1,2227.6,2227.6,2163.31,2277.87,2258.39,2316.94,2277.98,2261.96,2321.43,2248.7,2231.44,2233.06,2054.55,2168.67,2148.54,2003.79,2106.71,2181.33,2265.64,2193.45,2305.9,2390.69,2498.32,2498.54,2404.06,2288.42,2188.04,2140.31,2067.59,1923.48,1933.01,1741.34,1828.14,1990.53,1981.82,1981.82,2044.16,2043.18,2200.92,2280.9,2275.92,2308.23,2519.81,2468.78,2474.19,2462.5,2426.52,2431.71,2637.88,2606.71,2687.88,2838.53,2728.84,2805.52,2798.48,2934.04,3119.32,3464.29,3607.09,3499.08,4041.18,4303.73,4148.16,4348.65,4199.19,3921.32,3687.99,3781.06,3960.98,4123.92,4063.85,4063.85,4847.84,5023.86,4997.4,5254.33,5603.36,5758.12,5841.83,5389.61,4675.38,5136.8,5064.34,4826.19,5388.91,5311.74,5887.39,5523.59,5644.97,6136.31,6136.31,6555.09,5691.4,5673.76,6566.88,6127.33,6197.4,6246.16,5585.93,5279,5279,5328.73,5077.81,5134.2,5366.02,5299.24,5070.35,5319.91,4893.29,4616.88,4593.89,4683.23,5253.36,5191.99,5358.28,4983.5,4871.21,4440.1,3998.92,4733.01,4453.63,4488.64,4830.47,4833.28,4769.86,4748.76,4659.09,4699.78,4931.22,5139.77,5257.9,5474.84,5090.69,5070.94,5272.35,5231.49,4926.57,5048.54,5077.92,5061.63,5047.94,5187.93,5051.08,5173.59,5184.85,5501.03,5501.03,5412.66,5561.53,5289.02,5277.38,5000.16,5019.48,5013.8,5289.5,5496.75,5649.13,5931.6,5800.22,5847.02,5856.49,5703.36,5763.42,5763.58,5938.26,5816.5,5757.36,5657.79,5887.45,5605.19,5568.18,5351.95,5157.95,4946.59,5039.18,4755.63,4896.65,4848.86,4944.1,4634.69,4748.65,4890.15,5025.76,5320.51,5055.57,4787.55,4510.77,4627.16,4303.19,3551.89,3733.77,3967.26,3923.76,4390.15,4320.56,4211.63,3890.8,3855.09,3816.4,3736.15,3217.05,3829.55,3407.95,3253.52,3253.52,3500.81,3736.26,3889.64],"브로드컴":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.88,102.05,101.21,103.54,104.87,110.01,109.44,110.23,109.11,110.58,109.6,110.85,111.84,111.98,110.94,111.76,111.76,111.99,110.69,110.49,108.59,108.59,109.55,108.77,107.06,108.48,108.71,110.92,110.22,109.87,110.85,110.85,110.03,113.66,113.99,117.38,117.33,121.48,124.38,125.42,126.37,124.84,122.55,125.12,125.35,126.64,126.89,126.49,127.09,126.14,126.25,126.98,126.13,126.54,127.88,129.25,129.25,130.69,131.56,129.36,129.23,131.02,129.57,132.16,133.48,134.11,133.88,134.68,134.92,136.38,139.04,139.11,137.82,138.79,136.59,135.87,135.91,132.7,133.56,133.21,134.51,134.56,135.73,135.95,135.17,134.5,134.41,134.5,133.38,133.61,134.07,133.93,133.64,128.51,129.81,129.81,131.38,130.9,131.23,134.04,133.71,135.91,137.11,136.18,137.04,135.64,135.95,138.49,138.15,137.23,139.11,138.26,140.34,142.1,141.96,144.95,146.83,147.85,142.01,145.99,143.8,146.43,145.3,147.18,147.96,148.17,148.17,147.32,147.11,144.11,156.35,154.93,155.94,156.2,156.61,149.48,149.07,149.24,147.76,146.19,145.13,148.14,147.42,150.57,149.91,150.66,149.12,144.56,148.07,143.77,143.16,141.14,141.14,142.28,144.38,147.2,148.52,147.98,151.37,151.92,153.75,152.97,154.11,156.27,155.68,155.48,155.43,156.21,157.88,154.16,153.8,151.52,152.58,155.64,153.75,153.06,155.07,154.41,153.06,147.87,149.99,154.13,155.84,155.67,151.7,153.19,153.34,156.76,157.82,156.67,150.86,149.43,148.49,151.13,154.84,155.25,155.25,152.99,153.19,151.45,149.95,152.18,151.82,151.26,151.7,153.91,153.46,153.42,149.22,147.66,146.96,144.67,145.75,147.79,149.24,148.99,147.72,147.12,148.66,149.68,150.96,151.37,151.11,153.82,152.8,152.32,151.53,149.04,149.89,150.06,150.03,150.05,152.15,151,149.74,155.35,160.47,162.12,159.28,159.41,168.09,170.48,166.67,167.33,163.18,162.76,162.79,161.72,163.15,167.15,167,168.86,169.91,169.16,169.16,173.46,174.84,170.4,166.78,170.74,166.82,161.93,160.73,162.1,162.1,159.66,159.68,158.92,160.96,159.31,163.23,162.41,161.99,163.18,160.65,161.16,161.16,158.55,159.17,159.97,157.81,164.02,165.81,165.87,166.85,167.25,164.94,161.45,161.86,162.35,162.35,161.71,163.28,165.74,163.64,161.01,161.5,157.79,151.91,154.06,150.79,148.03,152.36,146.69,144.65,140.12,147.66,145.82,141.02,144.66,150.13,151.03,152.13,154.7,152.89,152.89,153.34,152.72,153.17,155.85,155.38,154.68,151.4,149.46,154.11,151.72,154.16,151.76,151.7,155.89,161.46,160.46,160.08,164.48,156.56,150.47,148.88,151.11,149.62,148.95,152.18,150.11,145.39,144.76,144.76,139.86,145.45,145.58,145.16,140.59,144.2,147.28,147.63,147.08,151.69,153.19,154.64,153.32,149.19,145.66,143.41,140.3,140.67,141.54,142.99,140.93,141.52,140.51,138.37,141.61,144.95,146.72,146.23,149.59,149.51,150.35,148.4,147.74,147.09,144.97,146.85,146.5,147.77,149.6,153.59,153.59,153.38,153.2,154.84,157.47,158.71,159.26,161.88,162.59,158.47,160.22,160.59,161.91,164.91,166,162.48,160.3,160.46,159.5,159.54,155.06,154.52,151.8,150.44,149.05,148.69,146.99,146.99,150.75,152.15,151.99,153.92,149.54,128.99,124.37,124.85,127.96,128.25,129.23,129.2,133.13,133.51,138.81,137.1,135.79,138.33,136.23,133.18,132.9,133.8,133.27,135.33,134.81,133.04,130.37,129.66,127.34,126.9,128.2,128.55,126.99,129.31,127.49,126.29,128.39,130.83,131.72,132.07,133.09,134.55,134.55,134.79,136.02,132.67,142.87,147.8,142.85,141.22,144.62,145.18,144.25,147.26,148.53,150.46,152.4,153.23,152.13,150.76,151.39,151.56,153.27,152.4,153.22,152.45,150.03,148.27,150.32,142.41,140.61,143.1,142.8,146.4,145.69,140.07,140.23,140.44,140.7,134.35,136.52,130.94,129.92,135.76,137.29,141.21,135.62,135.2,140.21,143.99,147.58,146.81,137.37,138.11,138.95,145.18,145.96,140.75,139.88,141.29,141.29,141.22,144.55,144.87,144.49,144.84,145.84,148.7,142.54,142.54,139.59,140.4,146.97,151.63,156.63,158.67,156.54,156.11,153.37,149.82,148.59,150.45,143.62,143.62,152.43,154.09,155.78,156.2,155.73,141.88,143.27,146.19,145.02,151.29,153.28,153.92,154.11,157.56,154.62,156.85,160.22,160.22,158.66,158.19,161.9,164.59,164.4,163.6,166.36,164.78,163.9,167.16,165.86,169.67,165.3,168.35,169.37,171.63,172.81,172.92,173.19,173.19,173.02,174.1,172.58,169.85,171.14,168.93,166.77,169.15,167.55,168.86,170.16,166.69,163.1,162.29,165.28,165.63,166.6,164.75,178.32,180.5,183.86,178.78,182.32,179.77,179.47,182.46,181.81,183.72,184.72,187.84,186.16,186.87,185.52,186.92,187.04,186.41,188.9,190.07,194.75,194.36,195.65,196.9,195.72,195.72,193.5,193.89,193.09,191.55,190.68,192.1,195.59,195.9,194,193.94,191.39,188.76,186.37,186.78,186.72,180.22,185.52,186.97,182.62,178.08,167.45,169.13,165.38,159.77,157.22,157.22,156.32,156.1,157.64,154.58,155.53,163.22,163.23,167.57,168.85,172.13,174.14,171.83,172.99,163.36,163.38,170.8,170.46,171.42,168.31,171.51,169.86,172.89,175.51,176.83,184.5,181.42,175,175,173.63,168.9,169.25,168.62,169.58,175.31,177.12,174.54,175.12,178.01,178.14,181.92,184.77,186.6,184.53,184.85,185.36,184.02,178.14,175.28,171.1,164.42,163.67,165.89,166.46,169.38,169.32,174.27,166.82,165.02,168.18,171.25,172.23,176.61,176.68,167.17,170.29,169.28,169.58,174.07,173.62,173.62,168.35,173.86,178.77,179.32,179.75,180.87,183.06,184.64,178.34,177.32,177.42,176.76,178.54,174.62,175.35,173.42,169.4,170.1,168.4,169.59,168.84,165.9,168.58,172.88,169.59,166.06,167.79,168.59,172.56,173.02,178.34,177.21,177.79,176.13,177.88,176.58,172.2,173.42,178.03,179.1,177.01,178.29,179.89,182.19,187.36,192.91,192.37,191.5,192.52,192.12,193.83,192.68,189.8,192.22,191.09,195.16,191.46,193.65,193.45,196.34,194.28,195.61,195.61,194.24,190.87,188.29,190.26,191.16,194.15,193.12,193.54,196.4,201.36,193.76,198.5,198.91,201.14,199.09,195.96,196.28,196.88,196.88,195.33,194.44,192.55,194.13,198.04,193,192.71,192.05,189.66,188.13,183.81,185.01,189.31,186.22,188.62,189.69,189.69,189.24,192.25,196.36,199.03,189.83,195.53,195.04,193.62,187.46,187.5,191.41,194.96,196.38,193.64,193.01,196.67,199.46,199.01,195.2,195.2,190.89,193.92,189.96,187.05,179.13,173.65,175.61,168.28,167.47,175.05,168.47,175.35,168.34,165.52,152.17,161.5,151.1,134.39,143.88,115.23,122.56,103.12,119.45,118.08,118.85,130.7,133.64,149.38,141.71,147.5,145.65,137.37,145.62,143.9,155.07,155.58,160.39,156.21,156.21,159.67,164.4,158.14,158.66,163.33,158.66,152.13,159.7,159.06,162.67,164.91,162.62,169.56,166.85,159.53,161.1,162.71,162.28,164.48,168.95,169.18,164.91,161.65,163.77,159.97,168.03,167.06,171.19,168.81,169.94,169.94,173.24,176.66,173.93,178.92,178.14,183.09,190.14,189.75,194.78,195.05,193.7,193.53,180.45,184.44,186.8,190.87,192.54,195.78,185.99,192.6,191.23,188.57,189.72,188.84,190.29,193.88,192.11,193.79,193.79,195.83,192.35,196.31,197.49,196.23,191.23,193.55,192.75,191.25,192.09,194.81,193.1,192.76,190.23,187.84,192.08,188.8,189.72,191.72,194.58,197.33,201.73,202.43,202.2,200.21,201.09,199.05,204.95,202.36,201.38,202.91,201.88,202.23,202,202.73,205.17,206.49,208.66,208.33,211.82,213.25,220.86,230.36,216.28,222.96,222.96,215.33,221.16,219.35,220.96,222.5,225.39,225.47,224.78,220.98,216.1,222.12,215.98,216.55,219.18,225.63,223.76,223.8,226.43,219.2,224.89,223.59,225.28,229.33,231.4,234.92,234.34,233.61,233.39,232.6,230.83,231.58,228.55,229.36,228.96,223.01,220.9,213.29,218.08,214.77,215.77,217.31,223.99,233.96,233.81,230.69,223.07,230.92,227.41,229.44,233.93,233.8,233.81,236.09,235.48,237.73,240.94,240.08,240.08,242.61,246.69,248.52,248.01,245.59,252.89,258.55,260.1,255.68,251.88,249.29,252.96,256.81,261.01,261.75,266.95,263.46,266.05,261.36,265.04,265.04,265.3,263.55,267.11,268.97,261.21,262.98,261.36,272.37,273.75,273.83,276.06,277.17,277.7,273.88,273.88,282.12,283.73,286.76,285.66,285.52,284.95,273.17,277.5,276.74,286.71,292.94,285.76,289.1,286.26,290.37,291.56,288.75,293.87,298.74,298.74,300.47,296.38,296.86,300.98,292.62,289.88,295.4,280.83,288.64,300.74,295.17,284.45,272.49,276.52,258.77,272.5,268.81,278.7,277.15,289.19,293.74,297.06,285.12,291.46,291.96,285.07,280.9,283.62,296.11,290.32,280.21,284.82,292.37,292.37,300.07,297.24,296.37,298.22,297.99,297.11,297.91,293.2,294.86,294.12,283.8,280.89,282.44,279.57,286.34,289.85,286.47,282.08,286.44,280.24,276.52,273.08,272.64,275.56,278.01,267.89,270.33,259.46,264.51,271.28,270.25,266.44,271.34,279.5,277.19,282.08,282.29,282.87,287.29,290.15,290.15,287.68,291.01,285.52,291.79,284.89,284.74,284.99,287.9,289.15,292.3,289.17,286.1,289.43,284.72,285.4,285.31,286.66,288.75,283.92,290.44,293.11,292.92,288.49,287.59,287.59,290.73,288.43,289.02,294.97,298.39,297.32,295.84,293.22,287.53,286.06,287.85,294.26,292.6,296.79,296.23,292.01,293.41,297.38,298.18,297.73,299.03,299.65,299.57,298.19,297.73,296.25,297.04,297.48,298.64,299.86,294.05,288.08,290.88,291.89,296.36,295.74,296.95,298.38,304.65,306.46,305.43,302.94,302.17,305.72,305.72,305.05,303.69,303.15,306.01,306.51,308.29,313.13,311.66,310.83,303.96,301.61,307.51,309.79,310.17,310.12,301.63,300.68,297.89,299.37,292.37,298.19,300.25,303.41,302.75,302.44,298.1,297.94,305.67,309.14,309.21,313.53,312.91,315.84,316.61,320.7,327.95,321.34,325.31,326.6,324.37,329.92,333.17,337.01,343.34,343.36,342.65,337.1,341.18,345.98,347.55,349.39,349.92,353.1,349.36,339.87,341,343.22,343.22,335.76,346.67,340.12,340.78,339.36,342.85,347.06,362.68,361.55,358.39,388.03,381.88,377.73,393.06,381.28,390.05,396.23,396.98,402.48,408.38,408.38,414.2,410.96,413.18,408.55,408.75,407.47,412.14,394.99,391.32,380.34,381.57,382.12,382.09,366.85,366.34,366.34,354.93,346.44,336.46,327.56,332.69,328.12,342.23,333.13,344.06,359.9,364.1,370.68,356.81,362.53,360.97,368.71,375.54,363.27,352.25,355.41,370.27,366.86,355.67,356.28,356.28,354.73,347.19,356.29,361.21,360.86,350.22,359.84,355.43,366.11,350.57,353.8,366.74,361.04,354.97,348.79,364.13,372.95,370.21,374.97,369.37,375.54,368.19,384.81,386.31,388.77,394.05,387.67,386.81,385.15,389.98,377.25,369.8,370.45,360.59,356.66,359.4,363.99,352.51,352.51,360.28,367.11,367.17,364.11,360.56,361.13,344.04,343.72,355.64,340.56,354.05,357.01,370.82,356.28,356.35,345.8,357.14,348.37,351.11,361.35,357.93,373.58,350.49,335.53,333.68,323.34,322.01,326.57,338.26,358.3,358.3,356.37,352.37,354.28,346.04,344.76,351.98,347.29,341.68,332.5,317.97,319.53,323.55,305.41,306.31,306.31,309.46,304.75,305.04,312.73,310.65,306.19,301.25,298.43,293.53,293.53,292.59,296.46,306.25,306.34,296.62,295.7,295.92,297.71,303.74,301.65,312.67,314.37,318,314.84,315.2,313.96,324.22,327.79,328.94,329.49,326.32,335.86,339.58,338.74,335.11,327.29,338.11,335.05,342.91,343.36,338.87,330.85,343.05,336.89,324.8,325.44,326.09,337.94,319.96,315.85,311.07,306.6,302.24,307.28,307.28,306.04,310.3,314.47,320.9,325,309.39,313.75,307.23,308.68,308.27,302.88,296.17,293.39,287.9,283.96,285.49,286.23,276.51,272.75,280.59,294.77,297.81,294.55,282.87,268.87,264.61,264.49,269.04,262.36,267.44,267.11,267.4,264.33,276.26,280.43,282.62,283.3,279.75,290.5,288.79,287.43,280.13,272.82,285.83,291.92,296.15,288.39,311.18,318.26,315.27,322.15,314.35,314.58,316.46,317.86,325.6,327.81,327.81,325.52,320.79,320.28,338.49,338.32,332.21,325.97,323.01,318.51,326.24,334.62,341.93,350.78,352.87,342.77,341.49,337.63,334.19,344.76,339.76,339.35,339.35,340.03,334.72,342.66,343.47,343.47,340,344.15,340.94,361.47,354.38,353.17,355.14,357.48,355.67,355.67,355.82,352.78,345.98,350.62,357.29,359.38,359.78,367.7,363.04,357.18,359.36,370.26,372.12,367.11,369.37,377.45,369.62,368.21,364.43,369.26,369.99,373.3,368.9,365.86,365.86,357.23,353.93,358.62,354.91,359.64,365.07,364.62,367.74,388.7,388.8,384.02,388.39,382.41,377.68,378.69,388.51,384.57,390.99,387.6,395.42,391.15,387.57,392.67,390.79,385.06,383.75,384.24,389.31,394.09,394.66,389.71,386.39,382.48,382.48,385.4,381.82,378.83,383.46,380.58,385.38,388.43,389.77,388.86,388.78,389.79,382.1,378.52,379.88,384.85,391.89,376.15,376.68,374.81,387.08,386.42,379.94,384.71,385.57,387.71,393.02,394.03,403.88,416.43,419.1,416.71,421.71,417.43,447.69,499.25,499.25,493.48,496.32,485.26,498.8,492.84,485.29,486.9,494.01,494.27,525.44,522.83,544.37,542.68,533.27,533.27,533.22,520.71,517.49,505.04,504.72,521.16,520.88,529.87,532.85,538.39,538.39,529.43,520.92,520.15,539.18,541.83,546.69,546.94,545.84,559.22,554.97,553.7,545.7,550.86,553.84,563.91,548.61,548.89,552.73,552.03,565.15,548.13,543.63,541.59,551.05,542.51,522.59,517.78,509.71,524.66,517.55,511.7,508.08,507.3,531.45,525.7,538.47,524.88,523.26,528.95,546.67,548.12,566.92,535.98,535.98,535.76,535.83,526.46,526.78,527.76,518.78,523.94,535.44,523.18,522.15,521.65,510.21,496.57,509.29,512.25,501.38,501.76,511.09,510.22,512.9,500.54,506.06,506.09,519.23,525.76,527.31,537.23,556.3,542.53,554.44,543.28,544.89,533.1,524.37,529.65,541.26,521.92,507.86,514.99,516.77,516.84,523.95,535.23,542.22,541.08,551.52,559.7,559.85,588.19,581.69,597.68,599.18,589.44,600.61,611.65,602.74,597.09,597.09,601.31,583.72,581.33,577.94,568.67,571.29,567.58,560.92,555.1,566.53,580.07,632.25,658.69,669.38,679.7,693.99,704.59,700.03,682.09,692.48,689.22,689.22,695.31,691.79,689.48,685.7,666.74,650.27,644.39,644.56,660.27,664.96,663.78,675.7,680.43,680.43,684.91,677.97,702.69,744.03,749.74,753.31,770.24,755.57,740.14,748.06,742.16,724.86,737.15,752.1,763.62,751.06,772.2,783.07,788.4,777.07,768.87,775.37,777.12,765.08,765.08,753.46,754.01,801.58,796.34,804.18,796.26,792.08,798.88,859.49,861.39,824.84,829.29,864.31,803.93,794.35,793.59,772.69,775.4,758.95,760.02,760.5,783.83,828.06,831.42,830.26,817.92,810.08,814.18,814.18,829.45,822.38,837.4,809.32,822.8,820.75,819.51,812.32,849.23,825.65,805.14,816.43,787.9,773.38,740.04,752.17,767.36,772.05,795.15,825.65,822.3,798.74,763.47,760.84,785.13,804.91,800.49,814.16,802.06,818.72,821.62,847.74,882.22,867.46,857.11,868.62,859.51,855.24,855.88,864.82,864.82,867.65,854.27,837.94,816.11,812.03,817.51,868.04,860.78,864.08,884.86,897.49,918.67,1031.38,1065.81,1123.45,1107.27,1107.27,1065.52,1018.88,978.08,971.06,977.95,974.67,986.26,1007.92,1018.17,1062.24,1062.24,1046.32,1072.46,1064.75,1071.74,1047.95,1044.7,1053.01,1040.48,958.17,986.06,966.58,989.37,1006.02,929.66,916.89,931.45,922.78,881.63,987.04,903.13,883.47,872.78,884.08,837.09,895.26,910.74,912.96,959.27,968.67,1020.52,1018,1030.22,1019.41,1018.37,997.24,1021.93,980.53,991.4,971.68,964,1000.18,1000.18,938.57,946.74,938.76,841.58,865.04,910.44,972.23,1010.87,1030.1,1007.56,998.03,993.12,1028.44,1051.05,1062.35,1074.02,1078.2,1093.99,1060.81,1059.65,1028.75,1048.34,1055.9,1085.08,1075.5,1110.2,1142.27,1140.67,1114.81,1119.91,1081.02,1086.18,1115.12,1105.04,1105.66,1101.91,1065.85,1052.58,1062.72,1056.7,1101.05,1085.08,1042.88,1037.66,1035.38,1068.25,1102.95,1129.12,1128.08,1099.02,1082.5,1066.28,1046.62,1012.59,1017.69,1015.73,1002.83,1007.06,1008.85,1012.47,1011.98,980.83,980.83,995.64,1022.85,1032.93,1047.73,1047.18,1102.83,1099.21,1055.41,1125.38,1109.77,1380.92,1535.72,1475.7,1373.67,1341.11,1356.29,1427.3,1472.33,1472.33,1507.22,1485.04,1447.14,1424.17,1425.03,1428.53,1452.24,1404.51,1408.62,1408.62,1377.91,1383.93,1380.31,1400.58,1409.24,1458.57,1458.57,1476.2,1479.88,1476.01,1503.16,1241.66,1273.79,1267.58,1324.77,1359.24,1337.49,1366.36,1425.15,1421.22,1381.35,1443.82,1443.82,1451.87,1448.49,1431.54,1431.54,1403.83,1405.06,1392.84,1343.2,1277.29,1244.18,1308.07,1215.06,1225.08,1150.99,1151.67,1176.85,1102.34,1197.62,1133.05,1167.7,1193.13,1175.5,1201.18,1194.79,1158.98,1201.36,1170.47,1177.35,1174.83,1156.46,1101.23,1056.51,1038.88,1028.5,1035.2,1057.13,946.07,898.64,946.86,958.47,1137.35,1058.42,1117.64,1095.64,1099.27,1072.61,1050.37,1050.37,1021.01,1041.71,1086.74,1155.78,1181.34,1182.32,1174.34,1182.32,1212.18,1250.94,1233,1229.13,1258.12,1276.31,1278.95,1361.14,1427.73,1425.89,1429.08,1404.32,1416.73,1423.18,1411.2,1416.12,1405,1405,1447.57,1470.79,1486.39,1487.01,1527.8,1577.8,1603.78,1596.72,1516.86,1500.58,1502.73,1553.6,1573.01,1527.74,1548.62,1531.85,1543.46,1543.46,1535.66,1558.88,1620.31,1625.71,1659.62,1654.59,1693.29,1626.27,1657.96,1690.4,1690.4,1684.26,1669.64,1707.11,1691.75,1685.48,1692.98,1725.78,1724.98,1759.63,1740.52,1770.44,1711.35,1742.67,1773.51,1782.54,1807.85,1827.02,1858.96,1804.17,1773.08,1828.86,1799.43,1853.12,1865.96,1873.4,1866.82,1921.68,1898.7,1911.85,1881.81,1878.25,1811.6,1788.62,1778.98,1806.01,1807.42,1830.64,1844.4,1896,1826.83,1826.83,1832.05,1857.55,1880.34,2057.19,2123.29,2068.12,2270.23,2209.17,2210.64,2236.56,2211.44,2126.48,2121.44,2118.93,2081.15,2082.07,2084.34,2064.62,2054.98,2014.25,2026.6,2047.98,2077.4,2078.57,2060.88,2066.53,2122.37,2119.42,1994.16,2191.17,2113.95,2158.18,2175.5,2145.89,2145.34,2104.92,2090.42,2114.93,2175.38,2224.03,2291.11,2371.03,2312.61,2270.59,2227.1,2161.93,2205.17,2184.35,2146.51,2201.55,2162.05,2182.08,2088.46,2103.69,2104.86,2091.65,2177.16,2130.47,2089.81,2321.76,2365.19,2442.23,2442.23,2475.34,2371.64,2343.94,2338.04,2340.62,2397.2,2463.91,2495.79,2536.83,2496.28,2211.01,2087.41,2096.57,2002.7,2026.41,2090.79,2097.49,2145.83,2151.36,2151.36,2163.09,2146.26,2149.09,2126.05,2135.39,2109.59,2111.74,2110.08,2042.39,2119.11,2163.59,2178.33,2087.9,2107.13,2160.51,2160.51,2043.12,2019.78,1999.45,1966.03,1995.52,2044.29,2047.05,2031.64,2035.14,2033.97,1967.75,1892.32,1907.43,2045.09,2112.78,2091.28,2105.53,2034.34,1997.48,1997.48,2042.75,2048.71,2051.66,2043.43,2029.24,1999.45,2041.34,1976.17,1962.96,1958.47,1927.88,1950.55,2044.17,2030.1,2123.9,2104.43,2098.22,2063.82,1978.99,1995.95,1973.77,1940.72,1964.74,1907.43,1981.14,1955.22,1958.41,1900.73,1847.04,1802.38,1901.28,1925.73,1932.24,1932.24,1931.51,2051.54,2153.88,2180.17,2282.39,2332.76,2339.09,2437,2447.75,2497.33,2454.88,2470.48,2596.29,2579.64,2596.97,2568.95,2456.11,2490.63,2564.22,2587.87,2558.51,2625.22,2613.43,2534.31,2641.44,2631.8,2575.71,2560.29,2701.58,2611.89,2584.37,2525.16,2566.25,2546.66,2544.01,2544.01,2592.36,2591.44,2620.43,2744.46,2825.54,2958.23,2943.85,2573.32,2369.49,2436.27,2408.99,2285.77,2368.51,2347.01,2419.93,2314.09,2413.54,2526.88,2526.88,2408.81,2335.22,2347.01,2327.6,2242.28,2287.92,2320.47,2268.81,2214.2,2214.2,2296.82,2277.66,2387.68,2463.97,2456.97,2359.17,2390.26,2422.02,2300.2,2277.97,2322.99,2374.22,2437.56,2410.9,2346.09,2354.08,2339.89,2274.83,2382.46,2391.3,2409.42,2568.71,2569.45,2583.51,2627.68,2594.75,2555.93,2555.75,2566.62,2414.09,2410.65,2334.3,2226.67,2236.19,2263.35,2203.82,2191.41,2184.35,2282.33,2265.43,2274.96,2270.9,2255.91,2193.99,2198.54,2198.54,2264.02,2238.34,2216.54,2223.66,2117.57,2084.1,2085.57,2133.42,2196.76,2227.78,2239.33,2180.66,2152.22,2167.27,2147.37,2181.34,2157.32,2110.94,2181.58,2226.86,2308.56,2312.86,2212.3,2220.9,2179.07,2194.91,2126.97,2115.18,2019.47,2055.35,2054,2075.07,1985.63,1976.04,2022.05,2102.89,2161.13,2119.29,2003.07,1979.42,2040.24,1999.39,1790.83,1804.1,1962.53,2039.31,2120.65,2238.22,2131.64,2048.04,2098.41,2174.89,2129.43,1869.96,1926.1,1849.5,1848.15,1848.15,1918.67,1992.14,2107.44],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.74,98.23,99.94,101.32,102.34,101.77,100.17,100.97,101.6,100.57,102.52,102.63,103.6,103.2,103.43,101.89,102.8,102.86,102.23,103.03,103.03,103.2,104.29,103.37,101.66,103.49,106.4,106.46,109.43,110.92,107.09,104.8,105.66,105.6,107.15,106.35,108.81,109.09,112.64,114.07,114.07,114.07,112.81,111.84,112.52,112.81,113.09,110.98,109.78,109.78,109.66,108.52,107.43,107.83,108.69,108.23,110.52,111.32,112.35,112.01,109.26,108.81,109.89,109.89,113.55,113.26,114.58,114.92,114.92,114.92,114.87,116.07,118.24,118.35,119.61,121.21,119.78,121.67,121.38,119.5,118.64,117.78,118.58,119.44,120.01,117.78,118.47,120.3,120.47,119.61,118.93,119.9,118.93,119.78,121.27,120.13,118.81,118.64,116.92,115.15,116.52,117.9,122.07,122.36,125.33,127.56,127.56,128.36,128.36,130.13,130.13,134.42,134.42,130.36,130.07,130.99,131.79,132.59,132.48,131.33,127.84,128.93,128.42,128.3,130.59,131.73,130.42,127.62,127.79,127.73,131.39,131.33,131.33,129.5,129.1,131.79,129.73,129.79,129.67,130.59,130.3,133.1,137.62,135.73,137.11,136.13,138.02,138.08,136.36,137.05,135.91,134.99,134.36,136.02,137.39,136.82,139.11,140.08,142.6,144.54,144.31,144.77,145.34,145.05,146.37,146.03,145.4,142.94,142.48,142.37,136.54,137.79,138.94,140.08,136.59,136.36,136.02,136.42,132.3,131.22,127.56,128.64,128.64,132.08,134.48,134.08,133.91,134.36,135.73,135.85,134.42,131.79,131.73,132.08,132.42,132.88,131.62,133.68,134.36,137.56,140.31,142.37,141.8,141.85,143.8,144.08,150.03,149,149.29,150.94,150.94,153.29,153.29,147.74,146.54,146.6,146.6,146.6,146.6,146.6,146.6,146.6,150.94,156.2,156.66,154.37,154.15,156.66,156.55,151.46,153.92,155.23,154.49,154.09,149.8,151.74,154.49,157.46,163.58,163.12,161.18,161.18,160.38,162.26,161.06,161.23,161.18,159.86,158.2,159.46,159.58,157.8,158.03,159.98,158.09,158.55,150.49,152.32,150.37,145.23,145.34,146.77,146.54,143,145.05,148.66,148.03,148.94,146.71,145.97,144.71,146.37,147.4,147.4,140.48,142.08,142.08,137.79,141.11,145.68,145.68,145.85,147.57,146.03,149,148.71,144.08,139.62,137.91,137.79,138.77,142.94,141.85,142.65,140.99,137.91,140.54,141.05,143.68,145.17,146.43,142.37,142.65,142.42,136.36,136.99,135.56,130.93,131.5,127.79,130.7,135.91,140.08,140.08,140.08,138.31,135.51,135.16,133.68,134.99,135.45,135.45,134.53,134.53,131.56,129.22,134.42,138.99,140.65,142.2,142.2,147.68,147.97,147.34,146.2,145.05,146.37,145.97,148.03,142.14,143.74,142.88,139.22,140.19,140.71,138.77,137.56,134.13,139.34,138.36,140.65,139.74,139.68,140.08,142.37,143.91,142.88,146.83,150.89,147.57,148.37,144.25,144.08,149.06,151.52,151.52,151.52,151.52,151.52,148.37,148.37,150.37,145.51,147.51,146.66,143.22,140.65,142.51,141.22,141.51,142.94,142.94,148.08,146.94,150.66,149.51,146.66,141.51,144.94,146.66,146.08,146.66,146.66,144.65,141.94,142.65,141.22,141.22,137.79,136.22,133.22,134.36,134.36,134.51,135.08,133.36,134.36,137.08,133.79,133.36,130.22,131.93,132.22,131.36,128.36,130.36,132.36,131.5,130.07,132.93,131.65,131.07,133.08,134.08,135.65,132.93,131.93,131.93,134.08,134.08,132.93,132.22,133.08,130.22,130.79,130.93,133.5,133.79,134.08,129.79,128.79,129.07,129.07,126.5,126.07,125.36,128.07,131.79,132.08,131.93,132.36,133.08,133.79,136.22,138.51,135.65,136.22,133.22,131.79,128.36,130.07,128.79,127.36,125.93,131.07,129.07,130.07,131.93,135.08,135.51,135.51,135.51,135.51,135.79,132.79,132.5,130.65,130.65,127.79,127.79,128.5,128.5,129.5,123.21,125.79,125.21,124.64,126.21,125.93,125.5,124.5,123.07,121.64,117.21,117.21,118.35,121.07,121.21,120.5,126.21,125.21,125.07,125.79,125.93,126.64,129.22,127.22,126.07,126.5,125.79,124.79,122.36,120.35,121.36,121.21,121.78,123.07,123.36,123.36,119.64,123.64,120.5,118.5,115.78,117.07,114.92,115.07,115.64,114.35,111.35,111.92,111.21,111.78,110.49,110.49,110.92,110.92,109.63,109.35,110.63,110.63,110.78,107.49,107.06,110.78,108.92,113.21,113.78,115.78,114.49,117.5,118.5,119.93,120.93,122.21,120.5,120.07,123.07,127.93,128.79,130.07,132.65,131.93,132.5,132.5,132.5,132.5,132.08,128.07,128.64,131.65,132.08,135.79,131.65,132.08,131.36,134.08,134.22,134.79,135.36,133.65,133.65,128.93,128.93,128.22,126.5,125.79,127.07,125.21,124.79,127.64,125.36,125.36,126.36,124.93,125.5,125.93,131.07,133.08,130.07,129.36,129.65,128.22,127.64,128.79,130.79,133.22,134.22,133.93,133.36,133.36,133.5,132.22,133.93,134.51,135.08,134.51,130.36,129.5,129.65,129.22,127.93,127.64,128.22,131.93,131.07,131.07,131.22,129.5,129.5,128.22,126.5,121.36,122.64,121.93,121.93,121.64,118.78,117.78,120.07,123.36,124.36,125.36,122.07,121.93,121.64,119.5,121.64,121.5,125.21,124.21,125.5,125.5,126.36,128.07,128.22,127.5,125.07,125.79,125.5,126.79,129.65,130.07,130.65,130.07,130.36,130.65,132.93,134.36,133.22,132.22,129.79,131.5,130.5,126.93,128.93,130.22,132.08,132.36,132.79,133.93,131.65,131.79,133.79,134.93,135.22,132.65,134.93,134.79,131.79,133.08,129.65,129.22,128.5,125.64,124.36,123.5,121.93,123.36,124.93,122.93,124.93,124.93,125.5,124.64,127.07,127.22,125.93,125.64,124.64,125.93,126.21,124.07,125.79,125.21,123.64,126.07,130.65,132.36,134.08,134.36,134.79,134.79,134.79,134.65,134.08,136.36,140.51,140.65,140.94,141.51,139.79,140.65,138.36,140.22,139.65,136.08,136.08,137.22,136.51,139.79,139.79,138.79,140.51,142.94,143.22,144.94,144.37,142.65,143.8,146.37,146.37,144.94,145.51,146.66,146.08,144.08,144.08,146.37,149.51,150.66,152.37,151.23,148.94,147.51,150.37,150.09,150.94,153.52,152.94,152.94,148.66,145.8,147.51,148.08,148.08,149.23,146.66,143.8,144.08,142.65,141.37,141.51,144.08,146.37,147.23,148.37,152.37,156.38,156.38,162.09,160.95,160.09,160.09,158.66,157.23,157.23,158.38,161.52,159.52,159.52,157.8,158.66,158.66,159.52,162.38,167.52,170.1,171.53,171.53,168.67,173.53,175.24,178.39,175.53,178.1,173.81,173.81,173.81,168.1,168.95,163.52,161.23,163.52,168.38,170.1,174.67,172.67,170.67,171.24,172.96,173.53,176.67,175.81,170.95,172.1,171.53,169.24,162.38,165.52,161.52,159.81,154.95,157.23,158.38,164.09,165.24,161.52,161.52,156.09,148.94,148.94,142.8,139.79,135.22,130.36,122.78,129.79,121.5,134.22,139.08,136.65,138.08,136.79,136.51,130.93,133.79,134.36,139.22,141.8,138.94,140.37,140.79,138.08,140.08,140.08,140.08,146.94,143.22,140.79,142.51,142.51,141.08,142.51,143.22,142.94,142.94,142.94,138.65,138.65,140.65,139.51,139.51,138.36,136.94,138.79,137.22,136.79,139.51,143.8,142.94,142.8,139.37,139.65,140.79,142.65,144.08,144.94,146.37,146.94,155.8,156.09,158.66,156.95,158.66,158.38,155.23,149.51,142.65,148.94,149.23,149.51,151.23,148.66,146.94,151.23,148.37,152.37,149.8,150.94,150.37,151.23,153.23,157.23,152.66,151.52,150.94,150.66,152.66,153.8,156.38,153.8,155.52,154.95,158.09,156.38,154.66,154.95,158.95,167.52,168.67,168.67,165.52,162.38,163.81,162.66,165.81,164.38,165.24,166.38,168.67,167.81,165.81,165.81,166.95,165.24,158.38,159.81,160.38,161.23,161.23,158.95,158.38,154.37,154.95,155.52,161.23,158.95,161.52,167.81,166.95,169.24,168.67,172.67,174.39,174.39,170.1,169.53,169.24,166.38,167.52,165.24,165.52,166.38,166.38,166.38,166.38,166.38,167.81,168.67,171.24,170.67,170.67,172.67,174.1,174.1,171.53,170.1,171.53,174.1,174.1,171.81,172.1,172.67,170.95,168.67,166.09,161.81,164.09,168.1,167.24,172.38,171.81,172.1,172.1,175.24,174.39,180.67,189.54,187.82,185.25,184.68,184.96,192.97,193.54,190.39,194.4,194.97,190.68,193.83,198.68,199.26,204.4,208.4,204.97,211.26,208.4,209.83,210.98,210.98,210.98,209.55,208.69,208.69,206.69,211.26,222.41,222.41,224.99,223.84,231.56,231.56,237.28,239.85,234.99,236.99,253.86,260.15,259.01,256.43,256.43,251.57,243,248.71,249.29,251.86,248.14,255.57,247.86,244.71,239.28,234.42,237.28,241.28,241.85,235.85,238.71,237.28,236.42,233.28,233.28,233.28,240.71,242.71,237.85,234.71,236.13,234.99,234.42,234.42,243.85,235.85,235.85,238.99,240.14,235.56,234.71,234.42,232.7,231.28,234.42,236.71,233.85,236.71,235.28,236.99,234.13,234.42,233.85,231.56,232.13,232.99,233.28,234.99,232.7,236.99,242.42,244.14,245.85,244.71,242.14,238.99,237.85,240.14,240.14,240.42,239.85,238.14,239.85,236.13,235.56,236.71,238.71,236.99,234.71,233.56,232.99,233.56,236.13,236.13,235.28,234.13,237.85,232.13,228.7,224.41,228.99,227.56,227.56,227.56,227.27,228.99,227.84,228.42,228.13,227.56,228.99,230.13,230.42,230.99,236.71,234.99,234.13,234.13,231.85,231.56,231.56,230.13,231.28,233.85,231.28,230.13,228.42,228.7,228.99,232.13,233.28,234.13,231.56,230.7,228.99,228.7,229.85,232.13,230.99,228.42,226.99,227.84,228.13,227.27,230.42,228.13,225.84,225.84,224.41,227.84,226.7,225.27,224.41,226.42,225.84,224.41,226.7,232.7,236.99,234.71,232.99,232.99,229.27,224.41,220.13,212.69,212.69,212.12,211.26,208.98,207.83,209.55,216.12,216.41,213.26,212.41,213.26,219.27,219.55,217.27,218.98,220.98,217.55,218.12,215.27,215.27,218.12,218.98,220.13,217.55,220.7,220.7,220.7,220.7,221.27,220.98,222.13,218.12,211.84,211.84,209.26,209.26,206.4,203.83,204.69,204.4,204.4,197.26,196.68,198.4,200.4,200.69,201.83,200.97,200.69,201.26,200.69,203.26,200.4,202.12,199.54,199.83,204.4,201.26,201.83,200.69,201.83,201.54,200.69,199.83,201.83,204.12,203.83,202.12,200.69,203.54,214.12,215.27,213.84,210.69,206.69,206.69,203.83,212.69,216.7,216.12,218.12,221.27,221.27,223.56,219.84,219.55,220.13,221.84,222.41,222.98,220.41,223.27,226.99,228.42,230.13,229.27,229.56,225.27,223.84,223.84,223.84,224.99,221.27,219.84,223.84,222.98,225.56,225.56,222.7,220.98,221.56,220.13,218.12,218.7,216.12,214.69,211.55,211.55,203.83,209.55,209.55,209.55,209.55,209.55,211.55,208.69,208.69,208.69,215.55,214.12,210.69,210.69,213.84,214.41,212.41,212.41,212.41,212.41,204.4,205.55,205.55,205.55,204.97,208.4,208.4,200.4,198.68,198.68,198.68,200.11,200.69,200.69,201.26,201.26,202.12,199.83,200.97,201.54,199.54,199.54,199.26,200.69,199.83,198.97,197.54,198.11,197.83,195.83,194.4,193.83,194.11,191.54,196.4,192.97,190.39,190.68,192.4,192.68,193.54,191.54,189.54,188.97,185.82,185.25,192.68,192.4,192.97,194.11,194.11,190.11,190.11,187.82,187.82,185.53,190.11,189.54,193.25,194.68,192.97,194.4,194.11,190.11,189.82,188.39,190.11,193.54,192.68,192.68,190.68,190.97,190.97,187.25,186.68,186.39,182.39,177.53,176.96,173.53,174.1,170.95,167.81,167.24,164.67,164.09,166.95,168.1,169.81,165.81,162.95,160.66,163.24,163.52,161.23,166.38,167.81,168.1,166.09,165.81,164.38,171.53,176.96,174.1,172.96,176.67,175.24,174.67,176.39,176.67,176.96,175.53,175.24,176.39,175.24,175.81,175.81,173.81,171.53,168.95,171.24,172.1,172.1,174.39,172.67,175.81,174.1,171.53,168.95,168.67,170.67,171.53,167.52,168.1,170.67,166.95,164.38,163.24,163.24,160.09,158.95,158.95,158.95,166.09,162.38,160.09,160.66,161.23,159.52,158.09,155.52,155.8,154.09,154.95,151.23,150.37,151.8,151.8,157.8,160.09,160.95,160.66,160.66,158.38,159.52,157.8,160.95,161.81,161.52,159.52,158.66,159.81,164.38,164.95,169.81,170.1,163.81,169.81,171.53,170.38,169.24,169.81,172.1,176.67,177.24,172.67,179.82,176.96,178.39,179.25,175.53,176.67,175.53,173.24,174.39,175.53,174.39,171.81,173.24,177.82,178.96,172.67,172.38,169.24,168.38,169.24,172.67,170.1,170.67,172.96,169.53,170.1,170.1,167.52,165.81,168.95,166.09,165.52,166.09,161.81,158.09,158.09,158.66,158.38,165.24,166.38,168.67,173.53,172.67,172.96,172.96,173.81,174.67,174.39,172.67,175.81,176.67,176.67,176.67,180.96,182.39,184.68,180.96,175.53,174.39,181.53,181.53,176.1,177.24,180.39,180.96,179.82,179.82,180.67,177.82,182.1,178.96,179.25,177.53,174.67,177.24,175.24,172.96,173.24,173.24,173.81,172.96,175.81,173.53,172.38,171.81,170.1,171.53,168.67,170.95,171.24,175.24,172.1,172.38,174.67,178.1,180.1,177.53,179.82,179.25,180.67,182.96,180.39,181.82,182.68,178.1,185.82,187.82,188.39,188.68,188.97,186.11,186.68,187.54,187.25,186.68,187.82,186.39,181.82,183.25,184.68,187.25,187.25,187.82,186.96,186.11,186.11,188.39,186.68,184.68,183.53,183.25,184.39,186.96,185.82,189.25,195.54,195.83,195.54,195.83,196.68,200.97,200.97,206.69,204.12,202.69,206.4,204.97,204.97,202.97,202.69,205.83,202.97,205.83,205.55,204.4,205.26,203.54,204.12,201.54,203.83,204.69,206.98,207.55,207.83,206.98,206.4,208.69,208.69,205.83,204.69,199.83,198.68,204.4,205.55,205.55,209.83,209.55,205.83,204.97,202.97,200.97,201.26,200.11,199.54,204.97,201.83,199.54,203.26,199.83,196.68,195.25,195.83,193.25,196.97,194.4,192.97,192.4,192.4,191.54,190.68,189.54,190.39,190.39,191.82,194.97,191.82,190.97,190.97,191.82,191.25,202.97,203.54,202.12,200.11,201.26,200.97,202.4,201.54,202.69,204.97,205.83,200.69,199.54,198.97,196.97,196.68,198.4,196.11,195.54,195.54,195.54,195.54,195.54,192.97,190.68,188.68,188.68,189.82,194.97,196.97,194.4,192.4,198.4,201.54,198.68,196.68,195.54,195.83,194.4,190.68,192.4,192.4,191.25,196.11,199.26,198.97,202.69,202.69,199.83,200.97,201.54,201.26,202.4,206.4,208.12,207.26,207.83,208.12,208.12,206.98,204.97,203.83,207.83,207.83,208.12,205.83,207.55,203.54,204.97,204.4,207.55,208.69,210.12,208.12,208.98,209.55,208.4,209.83,213.84,214.41,216.98,216.98,218.98,222.98,224.41,224.41,227.56,220.13,218.98,218.98,218.7,213.55,210.41,209.26,208.98,211.26,207.55,202.97,204.97,213.55,214.69,214.98,211.55,211.84,209.83,212.69,212.41,207.83,210.41,214.98,212.41,212.69,214.41,211.84,211.84,211.84,214.98,211.55,209.26,208.12,210.98,209.55,208.69,208.98,208.4,208.12,208.4,209.26,209.83,209.83,214.12,210.69,208.4,206.4,209.55,206.98,209.55,211.84,212.41,206.69,208.12,208.12,219.84,226.7,225.56,223.56,228.42,228.13,230.99,235.56,234.42,243,240.42,243.85,241.57,241.57,238.99,238.99,240.42,239.28,234.99,228.7,225.56,227.56,221.84,217.55,215.84,224.7,218.12,219.27,219.27,221.56,221.56,222.98,221.84,221.84,232.42,232.42,227.84,226.42,224.13,223.84,223.84,223.56,221.27,225.56,224.13,222.13,223.84,216.98,220.7,221.84,214.98,210.12,210.12,216.41,215.27,221.27,221.27,220.98,216.41,214.98,218.7,224.7,227.56,223.27,228.13,232.13,233.28,228.7,230.42,230.99,232.42,233.28,232.99,233.85,233.85,233.85,241.85,249,249.86,251,251,250.43,241.28,247.86,250.71,247.86,248.43,241.28,237.28,239.85,234.42,229.85,231.28,232.13,231.56,239.85,237.56,227.56,204.12,207.26,213.55,209.83,213.55,215.84,217.55,220.7,220.7,229.27,223.84,225.56,223.84,223.84,222.13,217.55,216.7,218.41,211.55,212.41,212.69,207.26,200.11,197.26,196.97,192.97,189.25,185.53,189.54,184.11,184.11,184.11,184.11,180.39,180.1,178.96,180.67,177.82,184.96,183.53,175.81,175.81,175.24,175.24,173.24,174.39,172.38,172.38,168.38,169.53,169.53,174.39,170.1,170.67,169.24,168.67,164.95,168.95,161.81,159.81,166.09,170.38,168.95,169.24,166.67,167.81,164.67,163.81,163.81,162.95,157.23,151.52,144.65,142.65,152.94,162.09,160.95,158.09,161.23,160.09,165.52,166.67,160.95,158.66,154.95,153.23,153.23,151.8,153.52,154.66,152.66,154.37,154.37,159.81,160.38,158.95,154.95,156.95,151.8,151.52,152.94,155.52,155.52,153.23,153.52,152.09,152.09,152.66,155.52,159.81,158.38,163.81,160.38,158.09,154.66,154.09,153.52,155.23,153.52,152.66,152.94,155.23,153.52,153.52,153.52,153.52,153.52,153.52,149.8,145.8,150.66,151.23,154.37,153.52,158.95,159.23,159.52,159.52,160.09,160.09,162.66,167.81,166.95,166.38,163.81,163.52,161.81,160.95,155.8,155.8,155.8,154.37,155.23,153.52,153.52,153.23,156.95,156.38,156.38,164.67,164.67,167.24,172.1,176.39,172.96,170.95,175.53,176.67,172.1,165.24,168.1,168.1,164.67,160.38,152.09,152.94,151.52,161.23,157.8,160.66,161.81,156.38,157.52,158.09,158.38,157.23,159.23,159.23,159.23,159.52,159.52,158.66,158.66,155.23,155.23,155.23,156.09,156.09,156.66,164.67,162.66,164.09,163.81,162.38,159.52,159.81,159.23,156.38,154.95,156.38,154.09,159.81,160.38,160.66,162.38,162.38,165.24,168.95,168.95,170.95,169.24,171.24,170.1,166.67,163.52,166.09,170.95,169.24,170.1,165.81,172.96,175.24,172.1,173.81,170.95,172.1,173.81,182.39,180.96,176.39,175.53,172.67,174.39,178.96,178.67,182.1,184.96,190.68,191.82,193.83,188.68,189.82,188.68,188.39,201.26,201.83,207.55,204.12,196.97,199.26,199.83,196.68,201.54,205.26,202.97,203.26,205.55,204.69,204.69,200.11,200.11,201.54,201.83,204.12,204.4,200.97,201.83,198.97,199.26,193.25,197.54,199.54,200.4,198.68,200.4,204.4,207.55,209.83,215.55,218.7,226.99,223.56,229.56,229.56,238.71,242.14,244.14,246.14,238.14,240.71,239.85,245.85,256.58,256.58,256.58,256.58,256.58,256.58,269.87,266.72,261.86,271.58,279.3,279.87,280.45,278.73,281.88,275.87,282.45,291.6,284.45,287.31,297.6,307.32,317.61,299.89,287.59,283.59,279.87,287.59,295.88,294.74,293.88,277.87,287.59,279.59,275.87,287.59,271.01,276.44,283.88,293.88,295.88,287.31,288.16,295.6,298.74,300.46,309.89,313.04,309.89,308.75,306.75,311.32,299.6,293.88,308.46,307.6,303.89,315.89,318.75,317.61,317.61,334.48,341.62,342.77,342.77,367.35,394.8,397.08,403.09,396.8,397.37,396.8,393.37,401.09,411.38,425.67,426.82,415.09,427.39,435.39,434.82,434.82,455.97,464.27,459.41,458.83,429.96,478.85,483.42,455.4,453.4,475.7,473.99,479.7,510.58,518.01,518.01,518.01,518.01,543.17,543.45,551.74,571.76,581.76,623.21,618.93,618.93,557.75,492.28,547.74,538.02,496,537.16,543.17,537.16,524.59,539.45,554.32,596.05,573.18,570.04,532.59,542.31,540.31,514.87,514.87,504,477.99,542.17,510.01,532.3,552.03,561.75,601.77,583.19,588.91,574.61,590.34,603.2,621.78,617.5,613.21,626.07,621.78,641.8,627.5,641.8,634.65,646.08,630.36,630.36,664.67,664.67,760.43,776.16,767.58,816.18,797.6,811.89,846.2,773.3,803.32,787.59,789.02,856.2,836.19,836.19,854.77,877.64,856.2,906.23,997.71,1030.59,1030.59,1004.86,940.54,844.77,920.53,864.78,854.77,921.96,963.41,980.56,990.57,1036.31,1012.01,1010.58,886.22,973.41,1024.87,970.55,923.38,954.83,899.09,817.61,884.79,909.09,846.2,793.31,794.74,814.75,727.56,751.86,799.03,728.99,728.99,697.54,740.42,744.71,771.87,713.26,726.13,628.93,596.05,591.77,750.43,684.68,686.11,703.26,658.95,660.38,657.52,684.68,730.42,766.15,784.73,784.73,767.58,707.55,774.73,804.75,734.71,734.71,747.57,760.43,734.71,743.28,746.14,716.12,714.69,730.42,771.87,770.44,770.44,769.01,741.85,711.84,710.41,724.7,721.84,746.14,783.3,790.45,816.18,816.18,816.18,771.87,779.02,767.58,789.02,789.02,789.02,777.59,767.58,749,749,716.12,663.24,663.24,600.34,616.07,623.21,604.63,638.94,613.21,616.07,608.92,634.65,691.82,663.24,643.22,654.66,627.5,623.21,576.04,539.45,542.88,568.61,588.91,594.63,588.91,562.61,544.03,556.6,562.89,523.44,507.43,541.45,487.99,489.71,512.01,548.03,548.03],"엔비디아":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.92,104.84,106.56,108.48,106.66,104.77,102.23,104.03,110.05,112.63,114.57,115.96,120,120.76,122.22,125.26,125.26,133.87,124.66,127.15,121.79,121.79,116.4,119.11,116.09,117.64,122.41,121.49,119.99,118.03,118.02,118.02,115.37,117.47,119.99,118.68,119.91,122.47,122.99,125.11,127.53,125.54,124.58,130.02,131.66,130.51,133.85,135.93,135.34,132.79,129.64,123.66,124.12,124.37,122.38,122.35,122.35,126.73,126.38,114.66,115.77,119.14,115.79,117.29,112.96,112.31,111.44,112.67,112.46,112.44,113.1,116.21,116.13,117.01,118.45,121.03,124.89,120.85,123.31,122.19,122.63,123.52,122.88,122.48,124.83,124.29,123.66,114.99,114.14,114.97,114.48,111.56,111.96,111.03,108.96,108.96,113.22,113.29,113.74,115.54,116.02,117.47,119.51,118.69,120.54,119.01,121.68,118.07,118.95,118.5,118.51,117.26,117.46,138.4,144.34,145.93,153.25,156.1,145.73,151.84,155.18,158.49,156.36,158.11,157.76,161.84,161.84,165.3,164.71,164.72,163.9,168.88,168.12,170.15,182.5,170.7,171.12,172.75,173.12,173.86,173,179.51,179.24,181.96,180.71,175.52,173.61,167.25,173.15,167.37,164.95,158.98,158.98,163.22,163.72,167.46,175.38,177.86,185.43,183.28,188.21,187.41,189.37,188.38,191.12,191.81,189.58,188.67,190.85,184.55,187.57,185.43,187.69,187.57,189.96,190.79,196.66,194.32,196.38,187.97,177.96,192.15,190.53,188.44,184.24,184.28,181.6,185.47,189.18,188.49,186.91,188.24,187.93,189.05,193.34,194.5,194.5,189.31,189.19,190.07,186.78,192.83,193.53,194.4,193.29,205.51,214,213.77,212.05,206.25,204.24,195.12,196.21,200.51,200.46,203.98,204.24,204.67,206.38,206.26,206.87,211.54,215.58,217.87,217.97,222.03,225.84,225.64,225.44,225.7,224.67,224.35,226.7,220.97,223.29,230.33,232.59,235.98,236.42,234.98,238.12,239.19,241.93,238.66,234.28,246.62,242.62,244.39,239.59,241.45,241.17,244.27,246.52,245.24,245.24,247.56,244.34,240.43,224.12,229.02,225.56,212.98,214.22,215.95,219.07,218.5,222.11,217.75,212.44,212.77,218.58,225.81,223.77,224.56,223.52,222.81,222.81,225.29,224.98,225.24,220.79,227.46,242.43,243.71,245.78,253.31,253.24,255.23,255.68,254.43,254.43,251.15,256.41,256.09,262.56,266.65,272.6,269.06,269.68,277.65,281.66,276.95,280.47,274.42,266.45,243.84,257.39,261.07,248.2,264.81,260.19,265.44,275.47,281.26,278.23,278.23,284.21,275.57,276.3,280.61,281.36,280.76,276.13,264.96,269.9,268.88,276.31,275.95,275.19,279.93,284.98,282.64,283.82,284.5,285.81,274.99,284.78,283.61,275.96,265.83,278.96,257.33,252.57,264.25,264.25,252.23,257.13,258.15,252.6,244.47,245.79,260.05,258.15,267.69,264.15,264.14,271.04,269.71,261.34,260.97,255.45,252.4,247.22,256.98,258.25,256.62,259.17,258.23,265.85,272.77,283.75,285.71,291.85,296.82,290.43,291.37,280.19,280.71,282.64,280.63,278.69,276.93,282.45,282.62,284.44,284.44,283.65,288.67,287.76,293.95,302.2,302.45,302.54,299.98,299.27,297.38,299.61,299.41,304.55,302.67,302.48,296.86,299.3,293.37,286.34,272.84,276.12,268.96,274.83,270.31,276.4,270.24,270.24,276.96,282.21,284.4,288.97,282.44,286.66,284.48,283.2,289.47,287.2,287.57,286.27,284.58,283.79,287.39,290.78,287.56,278.56,279.39,281.23,285.97,287.65,289.86,293.19,294.87,292.63,290.72,292.24,298.3,295.62,293.75,279.35,282.79,289.05,299.89,304.47,310.61,314.81,313.08,317.77,316.99,320.26,320.26,323.71,317.69,311.18,310.2,313.48,311.27,306.02,309.61,315.42,312.56,309.24,310.34,303.83,300.6,303.17,306.26,304.56,305.11,320.65,330.17,326.88,327.17,318.68,307.92,303.25,302.99,280.34,268.29,281.31,268.58,280.5,277.34,273.31,261.49,263.83,252.24,227.53,237.15,226.26,211.8,231.63,240.56,248.87,245.23,241.64,240.83,243.94,235.04,234.68,216.27,227.42,225,230.93,187.62,165.11,170.1,165.12,165.12,165.45,174.63,175.41,182.64,179.55,186.48,194.02,179.27,179.27,180.61,168.43,173.28,169.09,169.9,169.89,167.1,163.83,167.66,158.04,154.15,147.84,145,145,151.87,149.67,152.5,152.33,155.43,146.04,155.4,163.62,159.55,162.69,165.71,169.82,171.66,171.01,169.83,173.12,179.06,179.06,169.75,170.34,180.1,182.74,157.47,150.16,156.77,164.02,165.14,170.22,171.1,174.58,168.21,169.07,167.1,172.49,174.44,176.32,179.53,179.53,178.73,180.91,177.74,181.64,181.07,179.26,177.33,176.02,178.51,178.89,178.59,173.49,170.31,171.88,183.87,185.44,192.4,188.91,193.76,192.78,200.49,199,209.88,202.53,198.29,201.81,201.39,202.25,204.88,207.99,208.81,215.22,214.81,217.88,218.84,215.95,219.19,218.55,216.81,210.75,214.75,213.7,212.57,212.57,215.05,217.56,218.13,213.27,203.21,204.62,206.53,205.92,209.03,208.82,205.21,197.52,198.45,194.19,192.63,180.8,184.89,182.09,182.78,178.61,173.15,176.93,173.66,168.1,165.62,165.62,163.54,160.13,158.73,154.56,152.65,163.17,161.2,164.06,166.02,169.36,172.01,166.82,169.17,165.04,165.48,174.44,174.71,175.83,173.16,174.19,172.84,181.72,186.25,187.39,189.61,185.11,185.7,185.7,182.83,179.38,179.5,182.63,189.73,191.25,190.86,190.64,193.64,194.18,192.2,195.48,200.43,203.86,197.83,199.76,199.48,200.19,192.51,188.18,183.92,172.06,173.84,175.59,180.58,175.92,172.81,178.06,171.23,169.75,182.06,194.87,191.54,195.38,195.66,185.35,188.78,184.62,183.96,190.55,191.13,191.13,187.32,192.56,205.09,203.85,205.96,209.01,210.33,210.26,207.6,205.63,206.61,205.36,201.89,197.04,199.5,196.86,203.37,202.35,195.98,198.62,198.54,197.44,206.88,207.63,210.33,202.23,206.2,208.84,212.22,212.84,224.06,221.6,221.69,217.36,223.65,223.2,222.6,224.62,233.39,235.95,231.54,231.63,229.37,231.16,240.19,239.17,236.91,237.72,237.08,237.54,239.17,237.98,239.38,232.99,242.22,237.32,240.96,239.82,240.63,252.41,247.6,249.02,249.02,247.31,238.76,236.95,238.95,238.18,242.09,242.09,244.16,247.99,255.67,255.58,256.9,260.49,261.88,268.67,273.13,272.5,272.27,272.27,272.92,270.28,265.08,268.48,273.74,269.36,270.49,273.77,274.28,277.29,278.78,287.52,282.15,280.2,284.04,284.44,284.44,282.91,285.38,288.52,285.81,274.08,282.94,280.17,280.48,269.77,274.22,281.98,286.13,290.11,287.07,300.06,305.67,310.98,308.97,330.66,330.66,338.4,359.08,352.24,335.54,311.82,299.01,305.4,288.22,308.16,315.42,303.39,324.63,311.83,303.56,280.05,297.9,281.23,246.82,274.81,224.1,247.91,231.42,243.01,234.77,242.69,284.32,280.26,293.52,288.37,303.05,300.78,277.35,291.5,278.31,306.25,295.56,304.6,300.03,300.03,307.91,324,320.45,336.26,333.55,327.53,307.52,326.51,324.06,330.43,338.98,332.45,340.55,333.5,322.66,332.37,335.17,339.79,347.87,356.57,368.12,356.12,355.09,366.52,387.53,399.37,401.89,409.4,400.51,411.97,411.97,397.89,389.1,387.36,405.09,401.93,402.8,400.25,400.11,407.12,401.87,412.87,427.51,401.47,407.69,418.7,413.9,421.54,420.72,422.7,434.81,431.31,421.52,433.14,417.85,419.9,433.49,434.96,438.72,438.72,449.08,450.56,466.27,479.64,478.29,458.8,473.62,466.78,462.56,465.61,479.72,471.41,476.44,462.33,465.29,475.65,466.25,477.66,484.44,484.47,502.52,512.45,515.14,517.37,511.16,509.58,495.21,522.15,522.27,527.8,563.08,559.6,554.02,554.13,578.89,580.57,581.93,582.98,576.37,600.08,610.43,630.81,654.79,594.04,576.11,576.11,543.72,580.33,561.92,555.2,587.51,592.93,571.18,568.85,556.33,571.3,576.8,553.34,563.58,587.57,594.93,603.64,617.55,621.38,596.18,622.66,626.95,637.33,631.62,628.15,649.29,650.31,643.32,637.61,630.37,616.05,622.8,617.29,609.81,620.28,599.78,611.44,576.31,594.43,572.07,574.2,594.23,629.59,646.28,664.63,622.12,582.84,612.41,614.18,606.89,616.85,612.61,612.91,613.43,597.34,599.73,591.41,604.05,604.05,605.26,611.66,611.14,618.19,611.41,618.82,621.03,609.31,590.18,592.07,593.94,607.43,609.79,604.4,608.91,605.75,608.5,606.04,593.76,593.05,593.05,588.77,590.75,599.99,595.85,598.52,611.81,575.74,609.04,605.97,621.7,615.46,617.61,602.48,586.92,586.92,594.49,610.03,632.93,625.86,623.15,613.2,589.58,595.66,592.87,604.15,618.75,617.55,623.65,620.31,659,650.99,673.86,696.06,682.85,682.85,699.69,680.33,676.81,681.26,655.21,645.46,661.75,607.37,625.95,631.75,611.88,584.42,564.59,568.76,529.13,571.44,569.07,593.04,586.76,602.07,606.63,608.91,580.67,586.3,601.84,596.57,577.04,572.12,586,590.97,587.48,609.23,630.39,630.39,638.41,632.66,645.53,653.45,657.23,694.16,715.63,697.26,736.52,726.27,701.13,692.43,701.07,677.78,696.73,706.44,702.04,697.25,699.44,685.05,677.17,655.01,659.9,662.85,676.05,651.11,652.96,627.96,623.7,650.07,646.53,639.7,641.98,666.93,684.24,712.55,714.18,716.57,706.89,741.42,741.42,742.33,765.78,774.52,802.29,804.15,796.76,792.25,795.3,813.57,822.4,811.89,812.88,851.54,850.7,841.04,862.02,869.8,876.56,868.6,912.14,914.05,912.94,922.5,935.05,935.05,944.71,929.79,908.39,915.12,936.22,924.24,905.59,865.64,828.89,857.13,849.48,885.9,894.29,892.65,880.6,876.68,890.14,897.4,889.96,901.41,904.38,925.33,941.9,929.53,926.29,909.9,899.09,908.49,921.41,910.54,888.09,869.01,903.61,950.07,1002.19,994.66,1013.83,1007.21,1033.14,1035.51,1021.68,1024.24,1022.18,1042.58,1042.58,1034.32,1019.58,1012.19,1025.92,1011.05,1015.15,1019.67,1015.15,999.54,963.62,969.69,1001.41,1026.11,1007.8,988.59,944.73,936.42,945.5,946.69,900.59,933.41,944.77,961.89,950.75,944.55,943.45,955.68,992.51,997.81,1014.24,1017.34,1008.81,1035.69,1037.24,1057.33,1128.11,1115.97,1138.34,1166.91,1178.78,1204.97,1213.97,1360.16,1357.92,1405.93,1399.22,1344.55,1387.04,1387.04,1370.38,1378.5,1335.51,1445.69,1505.48,1458.51,1448.93,1491.28,1491.28,1437.84,1523.32,1491.37,1434.73,1466.27,1400.87,1370.93,1480.01,1452.58,1391.6,1378.27,1285.3,1293.34,1390.19,1295.62,1268.87,1265.13,1327.02,1341.85,1352.81,1352.81,1412.37,1383.93,1369.28,1350.34,1342.36,1374.76,1336.83,1259.88,1286.08,1243.59,1250.57,1269.6,1277.91,1212.92,1229.67,1229.67,1182.25,1144.09,1102.24,1066.82,1066.73,1018.9,1039.34,1001.55,1042.45,1117.57,1124.51,1152.08,1093.02,1109.95,1128.62,1145.96,1218.85,1178.64,1093.06,1107.58,1209.27,1210,1118.53,1079.05,1079.05,1067.55,1021.77,1083.89,1102.56,1112.96,1071.52,1105.43,1082.34,1046.83,974.53,981.93,1050.39,1034.14,1008.67,973.53,1048.52,1118.03,1130.35,1207.35,1220.17,1210.59,1169.97,1284.8,1263.9,1287.95,1307.9,1263.81,1245.37,1219.17,1248.74,1183.52,1113.97,1104.88,1055.18,1000.32,981.47,1013.37,970.24,970.24,994.2,1013.14,980.47,921.18,890.69,908.35,857.51,840.48,902.88,846.51,891.51,894.66,928.07,860.06,852.35,773.62,803.06,759.01,738.25,808.12,787.95,829.62,773.07,781.56,761.94,771.25,737.29,774.76,814.74,858.56,858.56,852.21,836.15,894.2,854.4,857.42,863.81,851.12,823.73,774.71,714.15,722.78,754.31,712.05,724.78,724.78,756.09,746.69,740.53,781.65,769.92,729.44,709.36,691.88,662.85,662.85,682.98,690.55,723.78,722.87,691.56,688.36,692.1,701.6,719.4,734.87,775.54,812.73,823.82,790.46,777,754.59,811.96,820.81,828.98,841.67,845.55,862.3,877,866.68,812.09,779.83,825.97,818.9,853.9,868.64,861.66,836.83,856.82,814.65,777.45,784.16,786.03,817.57,742.13,721.18,705.98,688.91,636.1,622.87,622.87,614.56,625.92,638.52,656.64,662.03,599.32,599.18,590.1,602.37,610.77,601.37,605.25,573.3,571.25,558.1,566.54,581.29,557.74,554.04,571.06,600.96,602.88,599.27,551.16,532.63,528.8,524.87,545.87,512.41,542.58,546.19,550.02,556.55,568.96,575.03,605.25,588.59,601.37,631.4,616.02,618.12,603.33,612.55,646.1,652.72,666.45,628.75,718.85,745.18,743.72,760.66,726.15,715.52,703.29,699.09,731.99,753.95,753.95,742.58,722.36,713.78,772.39,782.06,770.24,758.1,729.67,735.74,783.61,775.95,800.32,824.83,806.66,773.71,756.32,741.85,734.14,753.13,700.09,694.02,694.02,644.5,640.62,666.5,667,667,653.35,673.16,651.07,678.18,713.28,726.11,730.31,753.58,771.29,771.29,807.94,793.11,765.18,814.19,875.99,879.28,881.93,903.79,929.48,874.58,891.69,955.86,990.83,963.03,962.53,1012,1013.46,1019.49,970.56,994.43,1048.43,1038.98,1004.2,976.18,976.18,942.72,947.24,1080.05,1062.8,1072.62,1059.61,1035.97,1064.08,1090.37,1075.03,1062.89,1103.65,1069.65,1048.15,1048.2,1098.27,1105.8,1165.72,1174.12,1182.11,1195.76,1208.03,1241.03,1222.23,1210.91,1205.39,1231.58,1249.79,1267.78,1276.36,1252.99,1226.88,1234,1234,1258.74,1240.03,1209.27,1207.8,1221.27,1232.41,1262.76,1274.81,1237.06,1237.75,1234.23,1197.67,1230.31,1242.63,1266.5,1319.49,1287.54,1268.92,1257.96,1308.99,1330.49,1304.02,1318.35,1304.34,1293.47,1321.45,1333.32,1377.36,1445.82,1426.93,1422.91,1400.64,1393.79,1733.46,1777.54,1777.54,1830.72,1726.79,1815.15,1794.93,1787.81,1764.22,1710.41,1757.64,1769.51,1802.01,1872.3,1962.44,1946.74,1948.52,1948.52,1999.45,1964.63,1963.72,1926.47,1854.5,1911.27,1876.63,1863.17,1930.72,1935.78,1935.78,1931.4,1921.63,1939.89,1925.15,1935.42,2003.74,2098.45,2075.26,2120.54,2167.69,2148.65,2077.59,2022.32,2036.15,2084.85,2074.49,2094.93,2133.73,2132.77,2122.64,2020.49,2031.72,2039.25,2072.89,2038.52,1942.22,1934.64,1864.67,1996.94,2005.48,1984.76,1978.27,1976.22,2143.63,2084.35,2150.43,2152.58,2100.32,2137.61,2226.56,2248.47,2252.62,2214.01,2214.01,2215.79,2147.92,2110.5,2079.96,2061.98,2047.92,2075.99,2080.37,2003.65,2006.66,1986.31,1927.84,1872.07,1899.13,1927.07,1912.87,1938.29,1966.64,1985.35,2043.91,1986.17,2010.09,2039.62,2088.64,2066.32,2090.28,2136.28,2142.63,2074.9,2103.83,2005.39,1925.88,1921.54,1888.95,1961.43,1992.83,1906.85,1840.53,1848.47,1878.64,1861.25,1931.77,1985.67,2054.08,2088.13,2097.44,2125.7,2142.86,2206.07,2219.08,2266.36,2231.31,2258.33,2250.02,2300.73,2279.51,2223.46,2223.46,2180.56,2201.83,2182.61,2197.17,2134.64,2134.41,2077.13,2125.33,2076.81,2126.7,2168.23,2128.11,2175.13,2194.8,2206.75,2231.4,2285.58,2263.99,2195.85,2235.97,2228.66,2228.66,2249.16,2255.45,2260.25,2260.25,2198.45,2171.11,2190.69,2240.85,2384.89,2425.38,2480.6,2502.15,2497.03,2497.03,2573.35,2558.33,2606.44,2715.24,2722.68,2732.68,2800.64,2812.28,2785.53,2850.98,2865.08,2808.17,2876.63,3019.63,3164.4,3113.78,3199.41,3178.5,3292.24,3297.49,3292.01,3372.89,3316.2,3314.15,3314.15,3169.88,3079.51,3584.57,3597.31,3609.86,3592.01,3544.64,3610.77,3755.32,3890.32,3923.51,4048.38,4229.53,3994.89,3914.83,4195.03,4148.24,4013.87,4008.99,4037.2,4080.24,4124.69,4173.21,4303.47,4336.01,4224.6,4119.12,4123.96,4123.96,4124.28,4082.7,4060.43,3920.81,4016.8,3976.86,3895.66,3972.57,4135.83,4024.92,3925.19,3989.73,3835.46,3864.49,3477.86,3629.3,3761.89,3636.56,3771.43,4004.34,4005.34,3943.5,3790.1,3916.8,4052.44,4205.39,4133,4126.52,4050.52,4102.15,4125.92,4169.6,4319.03,4306.66,4220.86,4325.88,4353.54,4333.64,4737.52,4859.38,4859.38,5198.59,5240.76,5043.36,5003.79,5248.74,5314.33,5588.32,5522.5,5517.48,5558.65,5518.48,5714.29,5915.56,6019.17,5978.09,6188.04,6188.04,5968.96,5776.81,5390.69,5754.91,5769.06,5659.06,5638.52,5673.21,5598.81,5854.86,5854.86,5743.04,5851.21,5996.35,6157.46,5814.7,5898.68,5862.16,5767.23,5385.21,5526.7,5382.47,5638.52,5595.16,5214.51,5124.6,5160.2,5093.11,4734.37,5340.94,4984.48,4895.94,4584.66,4758.1,4514.38,4790.96,4780.92,4975.81,5300.78,5389.32,5607.49,5685.99,5933.36,5807.85,5864.9,5647.65,5904.61,5771.79,5855.77,5733,5366.96,5448.2,5448.2,4929.26,4847.56,4893.2,4693.29,4859.43,4933.82,5335.92,5437.7,5435.87,5329.99,5275.67,5174.35,5379.74,5294.39,5306.25,5516.66,5637.15,5661.34,5540.85,5542.67,5340.03,5424.46,5607.03,5701.51,5829.3,6065.27,6054.31,6152.9,6152.44,6301.69,6006.39,6194.43,6249.66,6298.49,6559.11,6553.63,6369.69,6408.49,6460.06,6413.51,6446.83,6359.65,6059.33,6179.83,6209.49,6385.67,6645.82,6795.07,6738.02,6629.85,6768.14,6675.95,6698.31,6480.15,6396.62,6709.72,6658.6,6694.2,6478.78,6208.12,6249.2,6177.09,6177.09,6309.9,6327.25,6401.64,6624.37,6620.72,6501.14,6335.46,6164.77,6358.28,6268.37,6127.34,6024.65,5951.16,5883.61,5964.4,6147.88,6374.71,6399.82,6399.82,6386.58,6253.31,6275.22,6129.16,6312.64,6593.79,6820.17,6396.17,6394.8,6394.8,6203.1,6080.78,6013.69,6218.17,6096.3,6285.26,6285.26,6427.66,6712.46,6719.31,6509.36,5404.84,5887.27,5645.82,5689.18,5480.15,5324.51,5415.34,5697.4,5873.12,5926.06,6096.3,6061.16,5985.39,6174.81,6337.29,6337.29,6362.39,6354.63,6394.8,6135.55,5946.14,5779.55,5991.78,5483.8,5701.51,5205.84,5293.93,5353.72,5046.55,5143.31,4882.7,4963.94,5282.52,5275.22,5553.17,5455.5,5268.37,5363.76,5409.86,5371.98,5541.31,5508.44,5192.15,5085.81,5005.48,4946.6,5027.38,5039.71,4646.28,4304.43,4456.41,4395.25,5218.17,4909.63,5062.98,5052.94,5120.95,4769.06,4632.13,4632.13,4423.09,4513.46,4687.81,4857.6,5066.64,4962.57,4975.81,4971.25,5094.02,5225.92,5194.89,5182.11,5342.77,5356.91,5324.05,5613.87,5930.17,6177.09,6153.81,6179.83,6187.59,6133.27,6015.52,6062.53,5992.24,5992.24,6184.39,6152.9,6352.81,6167.5,6270.2,6445.46,6477.41,6389.32,6468.28,6509.81,6570.52,6518.94,6617.98,6479.69,6603.83,6577.82,6639.89,6639.89,6565.5,6580.1,6750.34,7042.9,7075.31,7199.91,7210.86,6996.81,7177.09,7272.48,7272.48,7222.27,7302.6,7434.05,7489.73,7527.16,7488.36,7790.96,7821.54,7895.94,7869.01,7822,7623.46,7794.61,7929.71,7918.76,8067.09,8010.5,8182.11,8118.21,7928.8,8215.43,8136.01,8188.95,8250.57,8338.66,8309.45,8359.65,8288,8307.62,8235.97,8307.17,8016.43,8005.48,7986.31,8123.69,8206.75,8296.21,8288.45,8223.19,7949.79,7949.79,7794.61,7787.31,7834.78,7623,7681.88,7793.7,8093.56,8086.26,8115.93,8112.73,7981.74,7772.25,8043.82,8063.44,8380.19,8143.77,8077.13,8110,8132.82,8299.86,8515.75,8545.87,8621.18,8563.21,8468.28,8445.46,8631.22,8789.14,8359.65,8595.16,8216.8,8207.67,8298.04,8362.39,8335.92,8268.37,8228.21,8314.01,8501.14,8739.85,9175.26,9449.57,9260.16,9241.9,9442.26,9068.46,8909.63,8584.21,8587.4,9084.89,8816.07,8845.28,8528.53,8679.6,8516.66,8277.5,8513.01,8244.64,8164.31,8331.81,8115.93,8227.29,8227.29,8078.5,8211.78,8282.06,8196.71,8369.69,8325.42,8468.74,8442.26,8387.95,8257.87,7988.13,8046.1,8111.36,7801.92,7947.97,8260.61,8383.84,8635.78,8608.4,8608.4,8696.03,8590.6,8559.56,8512.09,8619.35,8586.03,8545.87,8631.22,8445.46,8437.24,8440.89,8480.6,8358.74,8537.2,8499.77,8499.77,8127.34,8366.96,8436.33,8565.5,8510.73,8604.29,8741.21,8786.4,8723.41,8471.47,8230.94,7950.25,7844.82,8462.35,8673.66,8605.2,8674.12,8532.18,8343.68,8343.68,8442.26,8579.64,8575.99,8663.62,8742.58,8801.92,8925.6,8438.61,8087.17,8328.62,8217.71,8354.18,8367.87,8115.93,8336.38,8433.14,8490.64,8358.74,8226.84,8362.39,8303.51,8233.68,8149.7,7882.25,8016.43,7996.35,8155.18,7815.61,7645.82,7538.57,7959.84,8021.45,8096.3,8096.3,8107.71,8128.71,8310.36,8393.88,8609.31,8640.35,8968.96,9076.68,9052.94,9204.93,9222.27,9122.78,9242.36,9111.82,9505.71,9886.35,9729.35,9550.43,9108.63,9057.51,9058.88,8968.51,9485.62,9653.13,9822,10015.52,10076.68,10307.17,10759.47,10283.89,10146.97,10068.92,10199.45,10018.71,9827.93,9827.93,9806.48,9703.33,9778.64,9636.7,10240.07,10169.79,9801.46,9979.92,9361.02,9522.59,9502.05,9147.42,9350.52,9365.13,9696.49,9466.45,9340.48,9616.16,9616.16,9523.05,9130.08,9082.61,8933.82,8787.31,8898.68,9132.36,9017.8,8892.29,8892.29,8925.15,8988.13,9316.29,9255.13,9628.48,9289.37,9666.82,9698.77,9466,9256.5,9277.96,9460.98,9678.69,9528.07,9440.44,8968.96,8991.78,8672.3,8901.87,9162.48,9431.31,9673.21,10005.48,9994.98,10221.82,9929.26,9926.97,10227.75,10282.98,10276.59,10269.74,10029.21,9929.71,9897.31,9800.09,9515.29,9723.87,9569.15,10405.29,9929.26,10076.68,9924.24,10242.36,10426.75,10513.92,10513.92,10302.6,10208.58,9966.23,9963.03,9628.48,9683.71,9762.67,10010.95,10144.68,10377.91,10445.91,10292.56,10250.11,10272.48,10445.46,10370.15,10423.55,10536.74,10677.77,10903.7,10919.22,10838.43,10519.4,10464.63,10329.53,10429.94,10100.41,9914.65,9773.16,9908.26,9879.96,10130.99,9685.53,9628.48,9858.51,9947.06,9830.21,9751.71,9340.03,9222.27,9433.59,9134.19,8288.45,8518.48,8154.72,7708.35,7929.26,7585.12,7432.68,7126.43,7095.39,6890,6662.71,5729.35,7533.09,7091.74,6814.24,6814.24,6868.55,6962.57,7190.55],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.77,102.71,102.18,106.2,105.72,105.66,105.8,108.95,109.24,108.63,111.33,111.46,114.8,114.2,114.61,117.3,117.3,120.7,120.82,118.03,117.49,117.49,119.3,124.8,124.67,125.91,127.16,126.39,126.31,126.23,130.72,130.72,129.52,131.05,134.02,134.56,136.86,139.99,139.91,138.83,139.08,137.8,138.51,137.04,138.31,138.18,141.73,141.57,144.1,148.01,148.03,154.28,154.49,153.82,147.87,149.68,149.68,152.51,150.38,140.75,141.3,135.38,137.45,137.46,137.72,138.32,138.12,136.68,135.73,134.65,133.98,135.35,141.85,140.6,144.08,143.78,144.01,137.83,140.21,140.08,144.69,148.57,152.55,152.51,152.8,153.01,164.13,166.98,162.19,164.23,166.34,171.76,169.73,163.21,167.14,167.14,165.74,165.08,167.98,166.32,168.02,169.36,172.53,170.54,169.69,172.68,177.5,175.33,171,162.45,169.53,168.9,176.63,178.81,177.64,178.58,173.67,174.3,168.3,172.12,170.9,170.63,167.07,170.56,174.2,178.77,178.77,184.24,187.49,187.14,186.85,190.96,194,197.74,203.43,196.46,197.39,206.7,209.29,206.37,204.2,203.32,204.66,206.95,210.36,210.83,207.55,199.24,204.11,198.35,198.82,193.88,193.88,179.84,169.8,172.21,173.77,179.91,181.17,177.82,180.22,175.7,180.47,178.83,181.39,180.56,188.32,186.72,189.05,183.89,184.23,177.85,175.7,179.18,190.83,196.23,195.28,200.8,199.87,195.4,196.76,200.02,199.21,199.53,193.49,191.04,185.76,187.68,193.96,194.05,191.36,190.05,190.98,194.18,195.68,195.4,195.4,192.21,189.43,192.77,188.81,199.96,199.44,201.36,207.63,208.82,211.68,206.23,205.58,201.5,193.03,189.68,189.82,187.47,186.72,187.54,187.78,191.41,195.19,195.37,196.22,188.55,195.51,194.96,195.56,195.5,192.76,195.6,197.74,193.43,189.74,185.3,185.47,179.15,179.33,176.42,175.98,182.28,176.53,164.54,168.29,166.47,168.27,167.36,166.59,166.59,173.41,169.73,171.16,171.82,173.22,169.75,174.74,171.87,171.87,173.49,174.19,174.59,169.09,169.81,168.53,167.8,166.98,172.23,171.12,173.26,180.84,187.5,186.4,185.78,188.83,186.32,182.04,180.88,182.35,178.8,178.8,174.45,171.34,173.39,171.18,176.23,174.43,172.98,174.06,184.96,183.47,184.08,185.81,184.86,184.86,186.97,190.87,189.45,192.45,193.29,193.97,190.17,185.64,188.5,192.18,190.14,194.8,192.02,189,183.16,183.62,189.69,173.32,170.67,173.59,177.95,177.21,183.68,184.46,184.46,184.06,183.25,190.33,193.56,196.51,192.98,188.62,181.95,184.25,183.28,180.45,182.7,180.94,179.88,189.97,187.95,179.59,179.02,176.68,172.4,170.74,174.03,169.95,165.79,167.24,153.5,141.73,146.32,146.32,138.82,147.09,157.76,168.09,164.56,159.26,167.53,165.46,161.69,165.13,160.11,158.18,161.29,164.99,159.58,155.8,155.85,154.33,156.96,161.69,161.59,164.9,165.58,156.39,161.69,166.47,166.03,168.71,167.7,165.53,160.53,156.25,157.51,156.44,152.2,156.42,151.2,153.44,152.77,153.32,153.32,156.01,160.39,156.55,160.45,163.15,160.07,175.67,173.79,174.65,182.59,188.46,189.56,196.68,196.93,203.89,193.84,199.15,191.07,183.43,183.09,188.04,189.41,192.4,188.56,184.23,170.91,170.91,169.98,169.84,175.12,177.3,175.37,174.13,175.32,170.5,177.42,178.06,176.07,172.41,166.7,163.53,169.75,168.6,163.39,159.54,163.92,165.41,192.18,191.43,188.03,208.69,203.62,193.78,195.45,195.96,191.14,186.22,184.43,167.97,169.58,176.98,176.84,176,177.49,175.54,171.46,167.7,166.68,165.86,165.86,158.87,154.35,154.47,144.73,156.97,153.64,159.74,159.15,162.3,162.11,156.67,164.41,164.03,164.45,164.77,165.49,170.21,169.08,145.57,170.83,165.5,162.08,154.95,144.02,137.76,144.49,141.24,138.68,142.28,142.73,152.07,149.43,145.1,142.95,143.47,161.72,158.62,173.11,181.93,184.1,181.38,185.46,189.29,190.46,187.71,187.52,191.42,193.2,192.71,182.14,186.24,189.14,191.58,194.8,194.34,191.05,185.94,185.94,179.15,190.24,189.09,191.26,187.58,192.7,197.1,197.77,197.77,199.62,196.82,200.76,201.65,201.56,207.16,201.07,191.57,185.3,183.07,173.4,175.81,162.41,162.41,179.29,173.81,183.57,182.98,170.51,165.14,174.67,184.17,184.38,186.13,189.67,190.93,183.86,189.37,190.26,190.96,166.19,166.19,164.35,158.12,160.28,163.32,162.95,163.55,169.77,168.8,171.66,172.03,176.68,174.41,169.07,168.13,172,171.44,169.44,167.02,169.28,169.28,168.04,166.35,160.12,162.04,164.27,163.77,173.05,175.87,162.08,156.89,152.05,151.88,152.07,156.22,159.95,155.8,158.87,159.42,151.44,148.17,147.06,150.43,150.66,145.44,143.18,147.22,151.11,153.19,153.87,158.99,157.18,160.44,147.23,151.18,150.21,149.72,151.78,147.58,147.18,146.46,150.3,149.13,150.24,150.24,144.46,145.1,142.21,136.15,129.28,132.76,131.23,128.66,134.21,140.22,140.39,135.84,134.62,133.04,131.69,124.81,127.73,127.53,125.54,116.03,112.91,112.76,105.97,107.48,104.81,104.81,103.75,104.39,103.49,101.8,98.4,106.44,108.09,113.23,112.44,117.04,119.36,115.05,117.61,118.17,123.72,123.56,124.49,120.75,121.98,122.96,120.83,120.56,122.52,122.86,124.9,123.46,129.15,129.15,128.16,126.64,126.49,131.36,131.19,134.75,139.38,138.76,140.13,139.4,141.95,140.58,143.04,145.63,125.81,125.38,129.63,133.2,132.84,128.57,128.84,125.53,126.87,128.34,131.02,129.21,125.91,129.21,120.75,118.56,120.93,124.71,124.18,121.42,122.14,116.23,118.21,117.7,118.53,121.9,124.04,124.04,123.71,121.33,126.23,125.05,127.44,129.5,135.86,135.18,134.81,133.5,134.59,133.87,135.58,132.3,132.63,122.72,125.74,133.36,133.13,132.43,134.53,133.68,128.12,127.24,130.7,131.98,134.45,134.56,136.29,141.28,141.79,142.81,144.03,141.27,139.38,140.52,140.03,164.77,180.41,180.18,173.86,173.2,173.15,172.26,174.55,174.41,179.56,184.48,185.36,189.74,192.4,190.3,192.08,193.63,192.43,197.67,193.66,195.09,183.11,184.92,180.84,182.15,182.15,181.41,184.12,184.85,183.1,181.64,184.68,186.68,191.8,193.92,197.76,197.05,209.75,208.37,216.16,222.15,223,230.49,233.81,233.81,236.94,236.63,228.01,230,236.56,243.57,248.26,257.9,270.59,264.65,262.89,288.57,295.76,285.08,282.32,280.68,280.68,300.86,313.15,314.6,310.55,306.81,311.69,319.44,352.33,357.69,428.85,487.72,403.95,411.79,411.3,424.06,425.76,421.87,442.05,439.87,439.87,471.96,504.41,494.51,495.38,458.43,439.8,428.19,373.32,367.27,408.85,409.89,412.08,398.36,386.78,334.29,354.81,348.71,308.2,300.54,244.71,236.53,198.6,235.12,235.06,238.78,277.66,296.49,290.39,282.8,276.08,288.1,264.77,249.87,263.92,283.84,299.9,301.76,315.04,315.04,357.9,390.31,401.27,409.73,414.5,410.36,377.57,402.52,387.96,398.7,439.16,422.87,440.13,429.89,385.59,418.51,422.37,430.27,428.88,450.53,446.06,445.02,434.88,441.68,439.39,447.34,444.25,448.41,455.03,449.13,449.13,450.23,450.97,443.04,459.09,493.79,484.69,485.46,475.25,486.95,522.28,517.19,563.59,534.88,514.23,544.81,539.99,545.3,551.99,550.31,546.69,550.79,528.29,542.1,527.68,554.95,593.69,615.59,664.54,664.54,754.11,764.16,750.98,766.59,849.27,823.1,833.96,850.02,825.07,825.18,903.34,862.3,875.48,831.91,779.09,846.49,811.79,824.23,817.84,786.65,816.47,817.57,816.48,818.99,798.72,779.95,755.66,854.83,891.25,907.58,1009.26,1037.55,1032.84,1100.63,1127.11,1107.43,1112.46,1183.84,1230.89,1216.96,1369.91,1305.94,1229.85,1118.87,1149.99,1149.99,907.77,1006.93,1020.84,1024.63,1153.56,1236.42,1214.43,1164.04,1215.5,1235.4,1166.24,1045.63,1066.06,1119.8,1157.91,1152.05,1179.38,1232.02,1141.11,1170.22,1138.06,1169.18,1170.88,1193.09,1215.91,1227.87,1268.14,1234,1208.68,1184.38,1159.94,1161.87,1170.52,1156.34,1155.38,1167.47,1116.18,1129.4,1066.75,1101.03,1165.33,1157.3,1204.34,1181.96,1158.07,1128.11,1146.72,1131.96,1122.99,1121.87,1214.01,1337.81,1372.53,1345.97,1434.6,1526.78,1577.96,1577.96,1610.29,1560.37,1607.54,1563.72,1631.24,1646.8,1764.24,1786.56,1661.76,1723.86,1676.9,1758.93,1740.85,1712.04,1803.11,1910.6,1786.51,1760.34,1775.84,1819.25,1819.25,1824.53,1830.85,1910,1939.93,2006.19,2020.87,2078.24,2243.35,2419.23,2230.01,2335.17,2348.83,2322.96,2271.17,2271.17,2321.72,2337.94,2322.93,2327.47,2421.38,2427.67,2375.63,2296.65,2181.47,2308.69,2399.36,2349.6,2336.68,2342.84,2373.6,2335.22,2212.5,2231.31,2243.57,2243.57,2188.86,2194.17,2164.56,2147.84,1964.21,1921.16,2039.86,1875.47,1856.99,1975.01,1887.07,1795.69,1708.38,1643.8,1547.72,1851.72,1836.54,1923.25,1907.11,1946.17,1860.79,1929.32,1795.58,1800.28,1841.87,1820.32,1732.65,1760.47,1700.87,1680.48,1747.36,1836.18,1819.19,1819.19,1899.74,1901.31,1844.54,1879.81,1861.17,1929.79,2095.67,2012.95,2031.15,2033.7,1964.56,1976.55,2045.63,1978.47,2005.17,2029.36,1937.38,1908.95,1861.12,1950.3,1882.83,1851.77,1844.46,1824.11,1848.39,1729.27,1696.72,1621.65,1571.61,1621.23,1585.74,1588.6,1548.99,1613.1,1596.88,1667.14,1662.33,1702.03,1734.25,1718.77,1718.77,1715.14,1663.51,1574.77,1646.83,1663.54,1659.31,1646.09,1677.26,1676.63,1698.07,1647.68,1662.83,1695.07,1713.52,1706.7,1714.62,1804.95,1868.87,1847.01,1893.34,1871.45,1868.54,1863.65,1866.34,1866.34,1813.23,1772.19,1794.62,1806,1885.03,1837.86,1796.18,1788.54,1771,1776.5,1815.76,1801.44,1784.86,1768.69,1807.84,1772.54,1778.59,1862.08,1889.16,1950.93,1951.12,1954.37,1964.56,1921.87,1962.17,1951.81,1945.84,1985.51,1971.55,1886.33,1830.08,1894.08,1851.41,1870.08,1941.66,1947.69,1955.14,1927.53,1957.11,2009.32,2022.54,2018.06,2013.39,2016.63,2016.63,2069.83,2072.44,2075.16,2024.05,2042.56,2046.65,2077.83,2081.02,2087.89,2007.29,2032.6,2067.13,2071.81,2128.85,2175.5,2137.56,2147.87,2131.85,2131.13,2148.48,2145.89,2151.83,2181.69,2159.36,2177.09,2214.98,2229.71,2249.62,2317.54,2391.99,2375.93,2380.14,2457.66,2500.77,2817.41,2799.73,2853.15,2960.85,3062.46,3322.49,3221.9,3336.98,3381.1,3359.61,3197,2813.67,2935.86,2923.66,2840.94,2785.88,2899.52,2993.76,3014.02,3125.85,3180.31,3048.8,3067.96,3067.96,2974.27,3125.66,3147.02,3010.23,2981.64,2790.22,2773.83,2891.33,2938.64,2759.51,2795.88,2656.72,2635.01,2683.06,2548.16,2563.7,2473.99,2580.08,2773.45,2933.25,2933.25,3007.31,2992.28,2986.01,2942.43,2905.16,3298.27,3160.3,2991.31,2926.93,2823.18,2908.84,2926.11,3041.07,2835.83,2885.45,2885.45,2832.94,2737.11,2738.81,2594.84,2556.63,2524.74,2577,2279.25,2326.67,2575.1,2560.07,2489.72,2449.8,2538.27,2494.34,2534.64,2562.13,2486.67,2364.2,2407.52,2535.82,2538.46,2409.14,2355.89,2355.89,2258.44,2100.4,2201.37,2226.39,2392.87,2376.21,2418.88,2307.26,2304.51,2211.84,2266.33,2361.36,2304.54,2186.47,2106.8,2204.45,2309.85,2396.09,2488.98,2532.33,2732.52,2746.62,2787.33,2778.32,3001.54,3022.79,3007.45,2962.39,2981.61,3148.92,2999.95,2874.86,2906.48,2819.14,2682.9,2713.19,2810.56,2707.83,2707.83,2760.86,2826.45,2686.39,2773.2,2762.95,2743.62,2409.34,2423.33,2412.33,2393.78,2482.24,2499.59,2618.81,2400.7,2379.73,2163.82,2199.36,2017.81,2001.32,2115.65,1991.34,2093.72,1951.31,1950.24,1825.1,1855.34,1726.85,1811.08,1945.6,2088.27,2088.27,2084.51,2035.33,2130.53,1934.1,1965.14,1970.15,1994.72,1976.91,1915.25,1779.22,1821.72,1921.6,1757.48,1787.66,1787.66,1954.89,1947.05,1938.67,2026.39,2019.9,1918.82,1884.4,1851.28,1874.29,1874.29,1922.15,1911.15,2016.8,2068.09,1932.68,1922.17,1954.92,1965.42,1979.88,1983.84,2024.93,2041.18,2240.82,2245.24,2213.82,2134.87,2266.49,2316.64,2450.65,2451.7,2479,2535.16,2545.36,2376.59,2395.18,2336.71,2427.62,2363.89,2474.41,2551.02,2528.29,2507.12,2497.83,2446.67,2390.97,2444.91,2450.21,2441.75,2375.93,2348.97,2290.25,2273.01,2285.79,2228.47,2228.47,2263.2,2339.73,2385.58,2471.52,2510.61,2409.25,2495.68,2505.09,2501.79,2548.96,2546.16,2480.76,2380.06,2270.7,2276.31,2333.46,2373.63,2211.98,2187.57,1999.12,2057.18,1986.01,1963.9,1839.7,1838.79,1785.52,1791.62,1828.57,1690.59,1809.02,1815.95,1831.21,1709.48,1768.53,1742.22,1834.34,1852.65,1856.36,1884.65,1876.57,1878.88,1772.98,1775.7,1711.05,1625.36,1577.69,1464.62,1572.91,1616.2,1574.8,1603.42,1541.57,1510.64,1486.06,1384.46,1401.28,1510.89,1510.89,1508.08,1508.58,1491.34,1605.73,1605.73,1607.05,1504.7,1483.01,1435.34,1430.39,1476.66,1384.04,1327.39,1293.16,1300.34,1238.98,1236.01,1136.46,1134.57,1033.79,1015.64,1015.64,899.77,929.54,1004.67,1015.89,1015.89,891.52,937.21,910,932.43,987.77,980.18,1016.22,1019.02,1009.46,1009.46,1084.42,1062.07,1048.8,1100.34,1185.53,1186.69,1191.14,1321.78,1467.18,1374.48,1428.58,1496.12,1552.7,1566.8,1606.22,1623.13,1660.08,1709.81,1623.79,1605.23,1725.73,1766.88,1666.26,1717.97,1717.97,1627.75,1656.53,1666.51,1623.71,1712.37,1696.53,1672.28,1574.39,1631.21,1598.39,1548.08,1500.99,1426.11,1430.39,1438.97,1511.38,1488.21,1518.56,1485.57,1511.3,1629.48,1576.45,1585.28,1570.35,1581.89,1560.29,1598.97,1610.51,1710.96,1606.31,1588.25,1530.02,1526.23,1526.23,1521.69,1540.49,1488.95,1533.15,1525.73,1542.56,1520.04,1489.36,1344.21,1361.45,1340.58,1325.08,1268.01,1321.12,1355.1,1334.64,1322.11,1324.58,1329.45,1402.52,1416.79,1395.01,1389.98,1419.18,1385.36,1371.92,1373.32,1433.86,1458.85,1485.65,1557.65,1532.08,1508.41,1521.36,1593.11,1593.11,1659.01,1681.85,1711.46,1764.65,1794.67,1825.19,1852.07,1936.94,2015.61,2060.4,2133.63,2117.8,2110.46,2148.72,2148.72,2263.44,2139.82,2182.29,2116.23,1987.99,2063.53,2113.26,2123.65,2158.87,2307.73,2307.73,2329.67,2280.68,2263.28,2223.53,2225.01,2243.15,2291.9,2320.6,2394.82,2419.23,2402.08,2168.19,2144.44,2218.99,2187.82,2180.15,2108.89,2197.38,2205.55,2153.1,2095.7,2138.66,2093.63,2073.76,2059.32,1997.39,2023.37,2001.18,1977.35,1921.27,1860.57,1807.95,1777.19,1907.41,1923.16,1953.43,1897.18,1967.7,1969.6,2121.01,2118.7,2128.44,2020.65,2020.65,2115.32,2077.63,2074.09,2049.43,2256.27,2205.96,2237.46,2276.56,2262.95,2187.82,2197.88,2165.63,2108.81,2019.57,2036.98,2013.31,1983.45,2031.94,2063.61,2074.99,2033.18,2153.84,2144.68,2148.64,2141.55,2174.13,2168.93,2134.95,2071.04,2094.13,2101.8,2001.43,1815.29,1748.32,1749.07,1785.68,1751.87,1696.94,1709.64,1627.67,1656.37,1696.12,1802.09,1814.05,1808.36,1832.36,1831.78,1731.75,1770.26,1844.98,1957.97,2002.75,1926.46,1932.32,1943.04,1989.22,1931.58,1931.58,1941.8,1947,2034.75,2013.47,1979.99,1969.68,1942.87,1968.77,1974.13,2001.1,2011,1977.18,1954.67,1973.47,2070.46,2090.66,2078.95,2121.34,2038.21,2098.91,2082.75,2082.75,2116.31,2156.15,2088.03,2049.26,2048.77,1966.54,1962.26,1958.63,1983.04,1937.76,1929.35,1873.93,1805.23,1805.23,1813.64,1777.68,1747.42,1749.97,1722.01,1724.82,1714.01,1506.19,1511.3,1574.64,1580.08,1544.62,1557.57,1549.73,1493.24,1526.56,1547.01,1563.34,1596.41,1551.55,1517.65,1556.33,1653.15,1649.03,1649.03,1597.98,1606.31,1628.08,1583.21,1644.49,1647.21,1666.26,1664.94,1671.21,1551.63,1490.6,1455.96,1473.36,1446.06,1466.1,1464.21,1397.73,1340.17,1348.99,1433.36,1412.91,1448.7,1425.28,1408.87,1423.71,1465.28,1483.09,1449.77,1449.77,1445.07,1374.23,1388.66,1411.18,1359.96,1426.6,1458.76,1416.54,1439.96,1410.68,1331.76,1295.72,1282.03,1236.5,1212.75,1171.51,1193.2,1337.12,1403.51,1387.92,1600.37,1511.55,1484.41,1484.58,1494.31,1523.75,1466.43,1440.95,1418.27,1389.41,1417.61,1464.29,1434.93,1441.94,1463.55,1442.85,1538.93,1485.4,1432.87,1478.23,1478.23,1457.69,1453.07,1474.52,1468.66,1453.9,1441.36,1443.26,1467.51,1463.71,1433.28,1407.47,1462.15,1504.87,1468.08,1545.85,1524.58,1524.58,1497.44,1509.32,1505.77,1545.11,1619.5,1628.16,1631.96,1730.76,1907.25,2032.03,2032.03,2074.33,2086.05,2163.49,2171.16,1987.82,2047.2,2083.57,2115.9,2049.43,2055.45,1972.73,2074.25,2031.94,1781.31,1816.44,1812.73,1914.17,1835.99,1913.93,1788.49,1712.7,1640.2,1654.72,1581.48,1639.87,1649.44,1628.74,1714.01,1660.82,1766.05,1782.38,1836.82,1823.46,1841.35,1737.35,1817.02,1758.38,1725.4,1696.86,1701.23,1765.81,1765.81,1736.86,1809.52,1898.26,1737.93,1783.62,1865.27,1881.43,1895.29,1899.25,1870.3,1879.29,1873.76,2011.66,1964.89,2061.8,2097.01,2119.69,2096.6,2148.06,2157.71,2127.94,2053.72,1984.77,2062.46,1986.17,2016.44,1987.99,1969.18,1796.24,1807.46,1810.84,1825.35,1821.72,1820.16,1804.9,1797.64,1762.01,2148.23,2220.06,2164.97,2140.31,2124.07,2060.56,2053.39,2002.75,2073.68,2379.56,2448.68,2649.16,2886.52,2709.12,2723.55,2566.36,2645.04,2793.66,2853.53,2820.79,2801.08,2907.63,2792.42,2789.45,2745.41,2745.41,2846.6,2944.99,2898.23,2951.92,3047.26,3209.97,3214.67,3307.04,3503.16,3448.15,3597.67,3818.62,3957.5,3629.84,3597.18,3472.56,3551.24,3812.51,3812.51,3745.3,3559.98,3442.46,3330.55,3128,3384.98,3390.01,3252.36,3257.15,3257.15,3255.5,3326.18,3268.86,3531.61,3412.85,3517.43,3517.43,3497.39,3423.49,3400.98,3353.14,3275.37,3283.13,3208.98,3301.19,3336.82,3164.28,3234.63,3118.84,3087.09,2982.35,2892.54,2709.2,2775.26,2935.51,2934.68,2934.68,2920.41,2973.61,2922.81,2785.9,2725.95,2497.25,2398.28,2325.3,2416.26,2347.56,2243.57,2301.79,2172.72,2166.29,1832.11,1901.64,2046.05,1984.94,2061.63,1962.92,1858.18,1945.18,1948.48,2051.16,2295.94,2376.35,2243.73,2252.56,2173.55,2137.34,2214.04,2331.98,2204.31,1974.63,1923.99,1829.72,2244.89,2081.59,2080.85,2081.18,2095.7,1992.11,1990.63,1990.63,1876.24,1962.59,2067.9,2140.23,2350.04,2357.71,2408.43,2327.03,2313.5,2368.68,2311.36,2270.87,2278.04,2348.97,2459.81,2625.74,2755.14,2867.39,2827.3,2886.35,2821.28,2835.55,2759.68,2812.62,2798.6,2798.6,2992.83,2943.42,2956.04,2857.32,2826.23,2839.26,2738.48,2347.98,2434.08,2544.92,2689.33,2692.13,2631.76,2682.9,2714.4,2609,2656.01,2656.01,2656.92,2875.63,2807.92,2701.37,2686.77,2669.04,2619.8,2480.01,2603.23,2600.75,2600.75,2424.18,2456.1,2440.18,2555.56,2585.58,2613.54,2563.06,2652.88,2634.24,2718.69,2709.12,2738.98,2742.69,2517.87,2606.61,2685.2,2649,2631.19,2542.36,2495.85,2550.53,2546.07,2638.36,2657.82,2718.69,2796.05,2810.97,2798.93,2767.59,2726.19,2764.13,2715.88,2671.27,2640.01,2804.13,2858.48,2900.29,2883.22,2853.37,2753.49,2753.49,2716.3,2755.31,2791.92,2893.45,2856.83,2861.53,2868.29,3041.65,3265.39,3381.68,3477.18,3512.15,3437.84,3513.88,3581.02,3512.07,3651.78,3491.78,3632.07,3655.24,3667.69,3789.26,3595.78,3544.89,3738.04,3571.78,3617.96,3591.98,3410.13,3594.95,3540.03,3588.77,3535.99,3623.08,3690.04,3650.21,3620.27,3702.83,3576.97,3731.2,3798.25,3806.16,3629.59,3765.34,3862.74,3663.9,3810.78,3677.51,3542.34,3671.9,3625.63,3551.24,3315.29,3334.75,3372.44,3309.19,3331.78,3259.54,3225.4,3445.51,3458.87,3518.09,3518.09,3547.7,3547.45,3540.03,3684.35,3748.6,3752.47,3625.3,3671.4,3723.2,3685.59,3785.13,3919.97,4040.14,3853.59,3986.45,3968.55,4030.65,4004.51,4003.19,4003.19,3918.99,3790.74,3747.77,3708.93,3612.85,3725.01,3570.71,3557.92,3594.13,3670.08,3702.66,3688.15,3622.17,3616.97,3608.15,3608.15,3457.64,3558.17,3705.96,3703.49,3589.18,3553.72,3558.34,3435.45,3549.68,3478.75,3479.99,3348.44,3275.87,3390.5,3441.72,3506.79,3532.03,3439.66,3442.71,3442.71,3386.55,3392.24,3395.45,3396.36,3297.48,3376.24,3442.38,3369.64,3319.58,3326.26,3236.45,3347.87,3344.65,3271.91,3287.99,3292.61,3363.37,3257.73,3226.3,3262.26,3292.86,3239.33,3136.41,3034.64,3140.94,3158.92,3183.01,3068.86,2984.08,2930.06,3065.9,3144.33,2973.86,2973.86,2909.78,2858.89,2830.85,2850.4,2877.86,2906.48,3003.63,3232.49,3207.33,3303.99,3237.02,3186.88,3195.87,3082.14,3103.42,3122.97,3101.11,3074.55,3147.38,3223.17,3237.11,3211.21,3288.4,3396.11,3532.69,3670,3574.75,3672.23,3655.98,3482.3,3381.27,3332.77,3441.23,3446.09,3513.39,3513.39,3575.9,3631.74,3646.09,3594.05,3429.84,3494.67,3494.34,3451.04,3224.65,3372.69,3271.5,3147.05,3291.87,3351.91,3390.83,3337.31,3269.02,3302.92,3302.92,3340.53,3147.21,3097.07,3093.69,3131.54,3396.53,3468.77,3507.53,3244.86,3244.86,3461.93,3322.8,3249.89,3352.9,3362.88,3255.66,3267.37,3253.19,3225.15,3140.86,3047.92,3125.11,3084.53,2636.55,2581.62,2550.2,2535.52,2460.3,2547.15,2566.61,2656.26,2699.72,2651.89,2635.23,2709.86,2728.83,2744.75,2701.04,2803.72,2822.77,2798.27,2778.23,2895.76,2846.35,2992.58,2877.86,2888.58,2852.05,2926.19,2876.21,3034.56,2936.74,2944.33,3104,2920.17,2920.17,3036.29,3033.4,2998.35,3013.86,2960.5,2940.79,2953.16,3020.12,3004.21,3095.17,3124.86,3134.92,3116.95,3068.86,2947.96,2909.94,2926.19,2920.41,3056.33,3123.46,3139.54,3115.87,3092.7,3156.2,3117.69,3094.6,3028.04,2989.11,2925.45,3035.46,3082.06,3187.29,3089.23,3069.77,3229.77,3360.4,3333.68,3326.09,3297.31,3330.38,3286.51,3176.74,2834.48,2954.31,3117.85,3132.12,3223.33,3277.85,3218.22,3131.79,3134.84,3164.61,3087.83,2852.05,3178.96,3172.53,3135.09,3135.09,3298.88,3412.11,3487.66],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1886.84]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","엔비디아":"NVDA","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
