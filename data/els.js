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
  "updatedAt": "2026-12-02T05:42:49.744Z",
  "checkedAt": "2026-12-02T05:42:49.744Z",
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
  "history": {"updatedAt":"2026-12-02T05:42:51.268Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202],"series":{"AMD":[null,100,101.76,110.79,112.08,121.22,121.22,125.21,123.56,123.68,127.32,124.97,128.37,134.94,134.47,135.99,135.76,135.76,141.5,135.4,135.87,132.94,132.94,134,134,131.77,132.71,134.7,134.11,131.3,126.14,124.03,124.03,115.12,115.83,114.54,114.3,116.18,122.39,121.34,123.33,125.09,124.38,121.57,141.38,143.96,143.49,159.79,155.8,158.97,157.33,159.2,158.15,155.45,155.92,152.05,153.93,153.93,164.13,167.41,167.88,165.53,178.19,169.52,175.38,162.95,152.75,152.87,152.99,154.98,156.27,163.07,167.41,165.3,163.89,160.02,158.15,168.82,162.02,165.3,161.66,160.61,160.61,160.49,160.73,164.71,170.57,171.63,166,166.12,155.57,158.5,153.58,153.58,149.59,144.31,144.31,149.94,151.82,150.53,153.69,152.4,153.93,158.15,157.21,159.67,155.92,159.67,120.98,121.81,118.41,119.46,117.7,119.34,126.49,129.78,132,133.88,149.47,131.3,132.24,133.76,129.43,127.67,127.67,128.72,128.96,128.96,130.36,131.18,128.14,127.78,131.77,141.03,145.13,151.23,143.96,141.74,140.21,137.98,134.82,134.11,139.86,148.18,163.89,168.58,166.12,165.06,157.09,155.1,147.71,146.31,142.44,142.44,154.63,152.64,156.62,161.9,162.84,167.53,158.62,163.19,161.78,158.03,158.85,161.78,162.72,166,165.42,173.04,165.53,163.54,159.55,160.73,156.74,155.22,153.81,157.44,153.69,150.41,142.09,143.38,149.59,152.64,148.07,144.67,145.02,141.27,142.67,146.31,146.54,145.72,143.38,142.44,148.53,152.4,154.63,154.63,151.47,150.76,148.07,143.61,147.13,144.2,143.26,143.73,146.78,153.34,153.81,161.08,157.21,155.92,147.83,145.96,149.36,149.36,149.47,149,157.33,156.04,156.39,155.1,157.91,160.61,162.72,166.47,166.71,167.17,166,164.95,163.54,161.9,165.3,167.06,144.55,140.8,138.8,127.67,128.84,126.61,127.2,130.36,139.86,141.27,137.28,130.36,132,130.01,130.36,129.78,131.89,133.41,132.94,133.65,133.29,133.29,133.41,135.4,130.95,126.96,127.67,125.79,117.58,116.18,117.23,117.7,116.53,119.11,116.06,118.52,118.76,120.63,128.72,128.37,128.72,127.67,123.56,123.56,122.63,123.45,123.68,120.52,128.72,135.4,142.09,139.27,143.96,138.57,140.21,142.32,140.91,140.91,139.62,142.79,146.19,147.6,148.3,151.7,149,145.49,151.82,156.15,150.88,161.08,155.33,145.96,135.64,136.58,135.99,131.54,132.59,136.93,138.1,143.02,142.91,138.57,138.57,140.91,137.4,138.8,141.5,145.6,146.89,141.97,139.51,138.45,139.62,137.87,143.49,140.33,137.16,135.05,136.46,133.18,134.35,134.47,134,130.25,132,127.9,124.62,122.39,117.23,115.01,117.82,117.82,111.72,111.96,114.54,117.47,112.66,111.72,117,115.12,118.17,116.41,118.29,123.33,121.45,118.52,117.12,117.7,118.29,113.83,129.43,130.25,127.55,130.48,128.6,128.14,132.24,135.87,136.11,140.09,142.2,140.09,143.38,145.96,150.29,150.29,152.4,152.29,152.17,153.58,157.21,158.73,158.73,156.62,162.02,160.96,168.82,174.09,174.09,183.7,174.56,178.78,184.41,185.81,191.32,190.5,191.56,200.59,195.66,193.67,183.47,185.23,177.14,181.71,175.5,179.48,175.73,177.73,175.85,175.85,181.71,191.79,194.72,194.02,190.74,194.14,190.74,194.37,197.77,197.54,195.9,193.43,195.31,189.8,188.16,215.12,222.04,227.67,214.89,216.65,220.28,216.76,227.78,229.31,229.54,223.92,223.45,231.3,234.7,230.95,226.61,231.77,234.23,239.16,245.02,261.31,281.13,296.13,293.67,295.43,291.79,295.08,295.08,328.96,334.23,326.38,320.98,350.41,352.87,377.61,357.33,383.59,380.19,374.33,365.89,365.53,363.66,382.3,381.83,377.37,382.06,362.13,368.35,340.21,333.29,325.67,320.63,310.2,319.34,293.08,296.6,308.79,307.85,330.36,320.05,312.08,277.37,293.43,294.14,267.17,225.91,206.68,197.54,201.64,213.48,237.05,237.16,233.29,242.44,256.04,248.53,246.54,223.09,229.89,243.96,251.93,242.2,224.03,225.21,219.58,219.58,227.2,235.4,246.78,250.18,251.23,249.71,277.96,247.6,247.6,249.71,228.14,234.35,234.23,240.09,232.83,233.29,220.75,228.6,212.9,210.32,198.48,195.19,195.19,209.85,205.04,208.91,216.41,220.75,199.88,222.74,241.15,243.26,236.69,231.42,237.63,237.16,238.92,231.3,237.4,243.49,243.49,231.65,232.12,244.43,257.09,236.58,225.67,270.69,286.17,287.34,282.88,273.27,272.68,265.77,270.22,269.17,267.53,267.88,271.16,277.61,277.61,280.77,280.77,280.42,285.58,289.68,283.82,275.26,275.85,277.61,273.97,275.5,262.72,258.85,258.03,269.17,275.38,274.09,267.53,273.04,272.57,304.81,301.29,326.96,309.14,304.45,301.17,291.79,293.79,299.18,309.03,313.6,340.21,341.03,339.74,334.47,319.34,326.26,325.79,326.49,320.4,327.43,322.27,324.5,324.5,330.36,327.9,333.65,324.27,326.85,324.62,323.92,314.3,331.65,330.83,321.45,312.54,317.59,318.99,327.78,307.62,320.28,323.33,328.37,322.39,312.78,320.63,321.34,309.03,309.96,309.96,340.56,329.31,328.6,321.34,323.33,346.66,345.84,373.04,379.95,389.57,379.95,377.26,368,355.92,342.32,356.98,357.56,351.82,341.15,343.02,338.34,350.76,360.38,356.04,365.77,366.24,365.65,365.65,369.28,375.62,388.63,396.13,387.57,389.33,403.17,396.83,393.9,386.87,381.13,385.11,392.61,399.88,394.72,398.83,392.5,397.07,356.98,350.06,345.13,328.14,338.34,342.2,397.66,400.82,380.19,376.44,354.51,347.83,365.53,369.05,360.14,371.63,373.97,346.31,354.98,354.04,360.84,368.7,368.7,368.7,362.25,362.84,369.28,358.26,357.56,354.4,348.89,354.16,359.79,361.43,363.31,356.62,355.1,352.29,359.2,346.07,346.31,345.49,336.69,339.86,337.16,331.89,336.23,340.09,339.16,330.95,333.65,332.71,348.77,357.91,360.14,361.2,365.06,363.07,375.5,369.4,367.64,371.86,383.47,394.96,387.22,388.39,397.77,409.03,425.44,423.8,421.22,425.32,425.44,425.67,430.36,439.86,449.59,452.05,467.53,484.06,480.42,463.31,458.97,466.47,457.09,462.02,462.02,458.97,454.04,456.04,465.3,464.48,464.6,456.39,462.37,462.72,499.3,482.42,496.48,501.41,495.9,502.11,517.59,532.94,545.6,545.6,546.66,541.38,533.65,537.63,575.62,569.75,567.29,565.65,560.73,574.09,564.71,571.51,565.18,569.17,583.47,597.07,597.07,598.48,602.93,606.21,590.27,577.49,592.38,556.98,571.86,551,562.95,579.72,584.29,578.19,583,612.66,630.72,631.77,639.27,648.42,648.42,666.94,690.5,671.4,624.62,575.85,557.68,556.74,515.94,533.18,556.39,548.07,587.46,564.01,569.64,507.27,532,535.76,457.33,514.65,453.81,490.97,458.62,466.82,464.36,488.16,541.85,523.21,556.86,546.07,561.08,533.18,511.84,521.57,499.3,557.09,557.56,571.98,567.17,567.17,597.19,643.96,644.67,667.64,663.54,667.88,620.4,655.57,655.33,658.62,662.25,650.76,629.07,614.19,584.76,616.18,611.84,611.49,609.03,623.56,653.46,630.25,611.72,639.04,635.4,639.98,650.29,661.08,640.68,646.78,646.78,623.56,618.29,606.57,630.72,628.72,627.67,618.17,617,622.51,620.98,661.08,673.39,619.34,627.2,641.03,638.45,639.51,633.53,635.76,641.97,632.94,614.19,608.79,587.34,589.45,616.76,616.41,613.6,613.6,626.03,620.52,626.38,671.28,655.1,628.25,641.5,648.77,643.85,645.25,673.62,668.23,724.38,698.36,813.6,808.56,792.61,892.03,916.76,907.74,910.55,996.95,1000.12,1016.53,994.72,964.13,901.29,968.46,959.44,953.11,966.24,957.33,950.64,970.34,982.53,973.97,1012.31,1008.44,982.42,1002.93,1064.71,1080.66,1057.68,967.64,961.43,961.43,922.51,960.26,925.91,894.96,913.25,925.32,898.71,897.42,878.43,913.72,910.9,876.08,888.86,915.12,931.77,958.62,961.2,994.84,958.97,1009.96,990.39,1016.3,1014.19,974.21,988.16,999.77,987.22,974.56,975.03,961.31,956.15,928.49,931.07,960.84,964.01,924.74,895.66,914.65,882.65,875.73,897.77,953.69,973.04,1006.8,974.44,914.3,952.87,959.44,954.63,981.59,977.26,967.64,1002.81,992.26,1000.12,997.3,1016.53,1016.53,1022.16,1086.28,1085.93,1098.94,1082.18,1102.46,1102.81,1089.33,1053.11,1074.56,1074.44,1111.14,1138.57,1135.4,1135.29,1124.5,1092.97,1092.15,1073.27,1076.32,1076.32,1073.86,1062.37,1081.95,1075.15,1082.06,1087.57,1058.97,1115.59,1108.79,1140.09,1117.94,1075.97,1064.36,1034.11,1034.11,1048.65,1040.45,1073.04,1087.81,1103.52,1110.32,1041.5,1026.03,1003.99,1027.67,1041.74,1030.36,1029.78,1030.48,1072.33,1065.77,1082.65,1086.28,1099.3,1099.3,1072.22,1054.4,1039.16,1050.18,1000.82,993.43,1019.23,966.24,990.74,1012.78,986.28,947.95,911.49,920.52,867.06,920.63,908.79,952.29,950.18,967.17,970.11,968.7,915.83,926.85,941.38,918.87,896.6,893.55,907.5,904.34,890.97,920.28,950.64,950.64,954.63,954.75,963.66,977.14,970.22,921.22,940.09,920.87,973.15,963.07,950.88,929.31,956.74,926.85,970.22,1001.29,998.94,984.99,983.7,956.86,920.87,921.57,912.43,913.13,923.92,890.86,900.7,875.03,856.86,874.44,875.15,872.68,893.67,915.12,904.69,907.85,912.78,918.41,919.34,938.8,938.8,947.36,960.96,941.15,956.39,953.69,948.3,937.4,956.15,953.22,956.04,943.38,939.16,991.32,992.38,968.23,979.84,982.65,1009.38,1003.75,1020.87,1049.47,1101.17,1093.9,1110.2,1110.2,1107.5,1061.43,1052.05,1065.65,1064.6,1058.15,1043.96,1019.11,1006.92,1015.01,1021.22,1048.18,1069.28,1080.3,1076.44,1067.17,1148.07,1206.92,1244.9,1273.51,1319.58,1392.38,1317.12,1290.86,1261.2,1248.3,1262.37,1248.53,1296.01,1260.02,1260.96,1212.66,1215.71,1226.85,1275.15,1262.02,1269.64,1257.56,1305.98,1305.04,1298.01,1289.45,1280.19,1288.63,1288.63,1279.6,1244.67,1244.43,1233.29,1228.6,1239.51,1237.98,1245.25,1217.82,1190.5,1205.39,1223.68,1244.43,1240.33,1268,1190.15,1176.44,1206.33,1201.06,1176.32,1193.55,1215.01,1247.95,1231.65,1227.2,1231.42,1279.72,1312.9,1314.42,1364.95,1363.77,1364.48,1398.94,1404.69,1434.47,1441.15,1433.53,1420.4,1409.5,1468.11,1496.25,1530.25,1611.96,1598.36,1760.38,1745.84,1639.74,1711.72,1733.76,1717.35,1787.22,1774.21,1817.35,1821.92,1788.04,1757.56,1849.94,1849.94,1814.89,1898.12,1856.62,1748.07,1766.47,1688.28,1630.25,1698.12,1702.7,1618.99,1624.27,1568.58,1589.68,1717.47,1625.32,1614.89,1592.03,1691.09,1686.75,1713.25,1713.25,1809.61,1795.43,1738.1,1701.64,1686.99,1761.31,1693.08,1596.13,1597.07,1547.48,1547.48,1609.73,1611.61,1556.15,1604.69,1604.69,1546.66,1503.75,1428.96,1392.85,1366.12,1302.81,1297.89,1202.81,1233.76,1339.39,1369.05,1439.16,1407.74,1449,1449.82,1503.28,1557.44,1474.44,1326.85,1339.62,1424.03,1379.72,1317.35,1334.47,1334.47,1355.8,1286.75,1367.06,1419.23,1445.96,1334.47,1386.64,1312.78,1270.93,1206.92,1237.16,1301.88,1248.07,1222.63,1198.71,1281.71,1352.52,1309.38,1330.13,1358.97,1345.6,1335.52,1413.01,1402.93,1409.61,1444.67,1397.66,1281.83,1268.35,1295.78,1252.29,1215.36,1215.94,1184.06,1141.5,1114.89,1145.84,1090.97,1090.97,1100.7,1136.34,1102.23,1053.34,1033.29,1063.19,998.36,995.43,1050.88,1002.58,1053.22,1068.35,1165.53,1100.47,1117.7,1012.43,1040.21,1030.72,1020.63,1115.12,1104.81,1201.29,1128.72,1133.29,1096.13,1114.54,1068.7,1086.17,1157.68,1198.83,1198.83,1194.14,1186.64,1273.04,1246.19,1238.57,1234.23,1194.61,1158.27,1111.61,1019.81,1019.81,1046.89,961.9,956.27,956.27,982.3,981.83,966.35,1020.87,1010.08,947.01,914.3,896.48,863.66,863.66,881.59,883.35,929.66,930.25,902.11,895.19,908.79,921.45,950.88,954.63,1006.8,1048.42,1067.88,1032.83,1026.26,999.41,1052.99,1074.68,1107.5,1134.58,1164.01,1149.94,1218.17,1199.41,1173.15,1120.05,1161.2,1150.29,1182.06,1184.17,1174.68,1152.05,1177.49,1124.85,1088.39,1084.29,1087.1,1139.27,1068.93,1037.4,1019.23,994.96,965.18,940.68,940.68,922.86,933.29,970.46,1001.76,992.26,903.05,907.97,898.71,896.95,900,882.18,873.15,814.77,796.72,777.26,787.46,801.41,751.93,742.79,775.03,796.01,796.48,795.43,685.11,677.73,675.62,678.19,690.97,655.8,679.48,679.02,670.93,677.26,689.57,688.16,720.63,700.23,686.99,726.96,704.1,699.41,687.34,704.69,729.07,739.51,748.53,702.46,802.7,848.42,862.02,895.31,852.29,866.35,862.49,849.47,882.18,895.66,895.66,880.89,858.03,860.38,910.08,908.32,879.02,863.07,823.8,822.27,826.14,804.1,828.49,839.98,808.09,779.95,766.82,757.21,762.6,793.43,748.65,756.39,756.39,741.74,733.53,759.91,759.32,759.32,750.53,758.03,730.72,749.82,788.28,797.77,809.61,830.01,832.36,832.36,839.27,826.85,793.79,821.45,897.19,875.73,878.19,881.13,883.94,849.36,881.01,992.26,1035.29,1009.26,981.01,1007.15,992.85,975.5,955.22,974.56,1007.62,998.59,938.8,920.28,920.28,900,898.12,934.94,915.47,923.45,921.22,917.82,943.02,955.69,951.47,962.6,1000.82,985.11,969.17,961.43,1025.21,1051.35,1132.47,1147.01,1134.94,1124.62,1143.96,1175.62,1148.3,1132.59,1108.56,1126.49,1147.48,1149,1132,1123.92,1085.11,1084.06,1084.06,1119.34,1102.34,1082.42,1079.6,1075.62,1053.58,1052.52,1054.4,1056.39,1036.69,1026.61,982.42,1007.5,1025.09,1047.71,1051.47,1054.04,956.86,1015.36,1053.22,1114.19,1114.42,1137.4,1138.34,1116.76,1141.85,1189.68,1216.3,1265.3,1240.56,1266.12,1267.53,1269.28,1410.9,1489.21,1489.21,1468.58,1385.81,1400.59,1381.71,1382.53,1456.39,1381.36,1419.11,1464.48,1514.54,1459.91,1492.73,1456.51,1407.74,1407.74,1394.26,1314.3,1297.77,1289.68,1260.38,1294.14,1291.56,1304.1,1335.4,1357.8,1357.8,1335.87,1330.36,1326.73,1331.54,1305.04,1343.26,1358.97,1359.2,1387.1,1382.53,1364.95,1292.5,1300.7,1296.72,1324.74,1290.62,1302.46,1324.27,1341.15,1378.66,1281.95,1326.49,1357.8,1369.4,1327.43,1295.08,1292.26,1261.08,1312.78,1305.39,1256.62,1224.38,1236.23,1268.7,1238.69,1282.88,1193.44,1198.71,1202.93,1241.74,1249.59,1239.39,1283.12,1283.12,1298.71,1281.13,1249.59,1243.73,1234.7,1234.58,1262.72,1250.06,1189.8,1200.12,1191.21,1176.32,1126.73,1127.78,1141.62,1124.97,1149.71,1204.69,1205.39,1210.67,1173.27,1220.05,1206.45,1257.21,1254.04,1277.96,1269.75,1275.38,1232,1248.07,1232.59,1197.77,1200.47,1193.55,1172.45,1191.91,1126.14,1098.12,1130.48,1127.55,1154.75,1266.59,1264.13,1315.94,1310.08,1330.01,1331.65,1330.48,1390.27,1369.17,1405.39,1383.35,1404.81,1414.07,1424.74,1396.95,1436.23,1436.23,1433.88,1437.87,1430.36,1451.93,1420.4,1423.09,1390.04,1387.81,1369.52,1504.92,1511.37,1575.73,1613.25,1620.05,1617.82,1631.3,1628.37,1643.02,1588.16,1640.21,1636.58,1636.58,1681.24,1712.43,1743.96,1728.14,1624.62,1586.4,1594.49,1624.62,1713.72,1749.82,1741.38,1735.29,1718.17,1718.17,1860.96,1877.73,1907.03,2042.56,1971.63,1974.44,2090.15,2114.07,2077.96,2084.76,2017.12,1965.89,1998.59,2082.77,2042.56,1968.11,2003.99,1985.35,2022.04,2015.36,2011.02,2094.96,2072.22,2038.34,2038.34,1942.44,1926.03,2132,2069.4,2063.42,2086.75,2069.64,2257.09,2375.62,2407.5,2404.81,2469.29,2478.08,2431.3,2325.79,2377.02,2283.59,2192.97,2239.86,2235.05,2126.85,2107.03,2094.72,2106.1,2094.14,2085.23,2105.39,2115.94,2115.94,2149.36,2094.96,2119.23,1944.08,1997.89,1991.79,2002.11,1959.44,1998.83,1914.19,1879.48,1916.3,1805.63,1818.05,1719.11,1742.56,1785.11,1778.9,1802.58,1845.25,1878.08,1856.74,1691.32,1713.48,1765.53,1826.26,1810.43,1800.94,1786.52,1781.01,1765.06,1795.55,1871.86,1906.45,1928.14,1949.94,1930.36,1940.45,1880.77,1950.29,1950.29,2011.84,1935.99,1954.87,1956.62,1917.35,1875.62,1948.07,1955.22,1968,1879.72,1863.54,1878.55,1874.56,1871.4,1856.98,1812.78,1812.78,1896.6,1890.15,1878.66,1878.66,1846.89,1869.52,1901.64,1848.65,1926.26,1921.45,1921.45,2015.24,2094.84,2076.2,2156.62,2132.94,2129.07,2108.21,2081.48,1869.05,1826.14,1777.02,1827.32,1805.39,1695.55,1621.57,1641.15,1638.34,1622.98,1693.79,1553.81,1553.34,1580.54,1526.14,1508.44,1598.12,1574.09,1603.4,1654.51,1650.06,1727.55,1741.62,1820.4,1833.53,1850.06,1778.43,1816.88,1758.38,1764.36,1715.83,1705.63,1741.62,1741.62,1605.39,1651.47,1634.7,1575.03,1619.58,1674.56,1756.86,1767.53,1785.58,1782.88,1768.11,1738.45,1837.51,1828.25,1837.63,1856.04,1899.41,1963.54,1926.73,1923.56,1872.8,1873.15,1909.14,2003.52,2004.34,2025.79,2004.92,1924.74,1968.23,1937.51,1836.34,1830.36,1831.77,1828.49,1851.11,1806.45,1792.61,1798.83,1831.54,1874.79,1949,1742.09,1688.98,1663.07,1649.59,1660.73,1701.06,1756.39,1734.47,1727.43,1683.82,1633.06,1627.67,1581.48,1628.72,1634.11,1613.13,1611.84,1621.92,1654.51,1614.54,1597.19,1597.19,1608.21,1665.42,1664.48,1688.04,1657.21,1624.74,1534.23,1497.54,1525.79,1531.07,1487.81,1485.23,1465.65,1423.33,1393.67,1397.54,1460.73,1480.54,1480.54,1466.12,1467.64,1435.4,1416.06,1414.19,1469.75,1518.76,1492.73,1428.37,1428.37,1360.38,1375.38,1360.96,1406.33,1388.51,1423.92,1423.92,1433.53,1450.76,1442.44,1440.09,1348.3,1338.45,1375.73,1393.43,1359.32,1339.62,1400.94,1313.13,1291.44,1260.96,1295.19,1302.46,1309.73,1310.79,1325.91,1325.91,1339.74,1344.55,1338.45,1299.41,1267.41,1218.76,1227.9,1166.59,1170.69,1151.58,1181.13,1191.91,1158.85,1175.97,1132.83,1134.35,1181.59,1150.18,1183.7,1226.14,1213.48,1245.37,1256.04,1247.83,1334.7,1345.96,1291.79,1250.29,1210.08,1204.45,1204.92,1207.03,1099.65,1005.39,980.54,916.88,1135.29,1039.86,1094.96,1107.85,1117.12,1035.05,1025.79,1025.79,1003.05,1011.25,1059.67,1107.5,1133.06,1130.01,1126.14,1141.27,1133.06,1158.27,1179.25,1156.15,1176.55,1192.26,1205.63,1267.53,1318.41,1380.07,1348.07,1373.62,1345.13,1330.72,1313.72,1297.89,1293.2,1293.2,1343.02,1323.1,1325.09,1298.12,1343.85,1375.26,1390.15,1356.27,1362.13,1427.08,1444.78,1420.16,1389.21,1361.78,1481.71,1490.04,1486.4,1486.4,1503.4,1519.11,1622.86,1681.13,1684.41,1685.93,1663.54,1595.66,1623.92,1616.76,1616.76,1580.3,1615.71,1622.63,1690.04,1716.53,1714.42,1824.27,1876.67,1880.54,1840.45,1840.56,1813.83,1859.91,1900.59,1951.58,2035.87,2080.19,2104.45,2066.94,2012.9,2072.45,2043.49,1912.31,2021.1,2025.32,2019.7,2051,2162.02,2121.34,2081.01,2064.95,1952.52,1936.69,1919.23,1966.71,1915.12,1953.34,1959.32,1976.32,1906.57,1906.57,1902.93,1900.7,1896.72,1771.86,1775.03,1826.73,1870.34,1824.97,1858.97,1889.33,1881.13,1865.89,1851.35,1845.13,1873.27,1886.28,1886.05,1890.62,1869.4,1891.68,1896.72,1922.74,1989.8,1930.48,2388.16,2479.6,2761.55,2730.25,2519.34,2537.16,2556.74,2797.19,2749.82,2732.47,2820.16,2790.5,2699.06,2754.87,2965.06,3044.2,3024.74,3098.83,2987.57,3002.58,3043.96,2931.42,3005.04,2786.64,2737.87,2860.26,2784.53,3035.05,2906.92,2893.43,2819.7,2699.77,2620.75,2415.24,2388.98,2521.1,2416.53,2511.61,2511.61,2550.18,2576.32,2523.33,2551,2532,2555.33,2592.15,2598.12,2595.78,2595.9,2471.04,2433.53,2452.17,2322.51,2357.09,2502.11,2519.93,2519.34,2520.98,2520.98,2520.4,2527.67,2524.5,2510.67,2619.81,2591.79,2512.9,2462.13,2399.53,2381.83,2434.82,2590.5,2621.34,2671.98,2717.82,2717.82,2718.87,2928.49,2974.56,3044.31,2946.19,2954.63,2962.95,2956.39,2775.26,2887.1,2838.34,2346.89,2256.74,2443.61,2532.24,2503.75,2503.87,2414.3,2430.48,2430.48,2380.77,2346.07,2384.17,2346.42,2304.81,2506.92,2471.98,2387.81,2347.13,2328.49,2238.57,2368.93,2338.22,2255.92,2376.08,2382.53,2401.29,2318.17,2267.17,2304.57,2301.41,2338.34,2406.45,2360.26,2376.08,2407.62,2582.3,2388.86,2368,2298.24,2384.88,2464.36,2549.82,2549.82,2581.24,2597.07,2717.7,2774.21,2872.68,2893.67,2990.27,3026.03,3262.13,3263.66,3223.33,3335.17,3557.56,3579.48,4077.49,3922.98,3789.1,3952.05,4155.8,4226.73,4003.99,4164.83,4940.09,4788.51,5336.34,5378.55,5255.45,5222.74,5271.98,4971.86,4935.4,4854.04,5247.13,5270.69,5480.77,5480.77,5907.27,5809.38,6073.74,6050.41,5980.42,6114.19,6360.14,6133.65,5467.53,5748.3,5574.56,5303.63,5726.26,5997.3,6415.71,5947.13,6007.97,6299.77,6299.77,6466.94,6094.37,6093.08,6243.49,6114.65,6324.62,6810.2,6340.91,6070.57,6070.57,6471.86,6050.53,6065.77,6409.38,6540.33,6264.83,6425.91,6203.28,5872.68,5811.96,5903.52,6382.53,6475.15,6326.96,6118.99,5802.46,5329.66,5035.87,5690.39,5582.06,5681.59,6079.48,5651.23,5735.99,5666.59,5504.81,5560.61,5661.55,5662.49,6030.36,5932,5678.66,5468,5503.63,5548.07,5354.63,5617.59,5638.1,5588.16,5458.15,5518.41,5388.16,5358.27,5347.71,5598.71,5598.71,5928.96,6109.03,5903.87,6050.76,5784.41,5910.9,6008.21,6390.27,6562.95,7215.94,7312.66,7205.28,7377.02,7393.08,7126.26,7122.74,7171.86,7218.41,7431.54,7406.21,7613.36,7571.63,7276.44,7128.96,6966.47,7098.83,6691.91,6591.21,6198.71,6307.74,6268.93,6479.72,5954.63,6058.5,6228.37,6568.11,6781.24,6640.33,5917.94,5472.92,5672.92,5730.13,4740.91,5264.24,5962.25,6039.98,6481.83,6861.66,6260.96,5911.84,5901.64,6215.01,5734.94,4975.26,5316.06,4844.9,4760.02,4760.02,4977.02,5015.01,5436.11,5436.11],"EuroStoxx50":[100,99.48,100.72,102.3,103.67,105.11,105.5,105.55,106.79,105.96,107.22,107.53,107.49,108.2,107.91,107.87,108.02,108.02,108.17,108.17,107.94,108.56,108.56,109.37,109.45,109.42,109.57,109.17,109.08,109.14,108.44,109.68,108.7,108.38,108.68,108.56,108.86,107.99,108.27,109.74,109.51,108.99,107.65,106.59,107.52,107.35,107.99,106.84,106.75,106.83,108.14,107.91,109.05,109.17,109.66,109.24,109.17,109.28,110.17,110.17,110,109.01,109.18,109.52,111.85,111.67,112.29,111.76,111.68,111.83,112.5,112.71,112.69,112.16,112.48,113.49,113.77,113.41,113.15,112.86,113.9,113.63,113.4,114.32,114.66,114.87,115.5,114.58,114.87,114.57,115.13,115.34,114.83,114.49,114.44,113.77,113.77,113.77,112.5,112.87,113.5,113.5,118.03,118.22,118.07,117.56,117.44,117.44,118.05,118.32,119.69,120.71,120.16,120.39,120.28,119.55,120.01,120.16,120.16,118.27,117.53,118.34,118,118.61,118.33,118.33,118.08,118.08,117.49,117.28,117.69,118.5,118.5,117.26,117.09,117.58,118.31,116.92,117.38,117.03,116.31,116.92,118.1,117.48,117.27,117.31,116.92,117.51,116.74,116.65,114.53,113.56,115.2,114.8,114.76,114.22,114.28,114.75,114.3,115.98,116.39,116.33,116.01,114.77,115.48,115.46,113.88,113.93,114.6,115.18,115.25,114.41,113.8,113.8,114.13,114.36,115.72,115.67,115.99,114.43,113.28,112.38,113.85,114.22,114.97,114.22,113.69,112.95,114.01,113.45,113.65,113.45,112.87,111.79,112.3,112.88,113.62,113.18,112.86,113.29,113.75,113.75,115.32,115.89,116.24,116.35,115.99,116.36,116.5,116.32,116.78,116.84,116.72,116.67,117.29,117.57,118.6,118.86,118.96,118.61,119.22,118.88,119.12,118.73,119.02,118.96,118.92,118.98,119.03,119.42,118.84,118.94,119.07,119.13,118.49,120,120.5,120.82,121.21,121.99,121.7,121.74,121.49,120.71,120.59,119.19,118.57,117.93,117.33,116.98,117.61,117.04,117.5,118.09,117.54,117.85,118.15,117.59,118.23,118.44,117.78,116.38,117.99,117.8,117.51,117.89,118.49,118.19,118.79,118.17,117.33,117.47,119.08,118.19,117.21,117.81,117.24,117.24,117.24,117.13,116.28,115.6,115.6,115.8,117.75,119.03,119.32,119.53,119.1,118.62,119.19,119.16,119.5,119.2,119.46,120.39,120.93,121.16,120.2,119.77,120.34,120.19,119,119.08,118.03,116.24,114.77,112.01,113.97,111.43,109.73,111.13,110.23,111.18,111.83,113.06,112.43,113.33,113.17,113.23,113.54,114.26,114.09,113.46,112.15,109.69,110.7,110.78,111.43,112.61,112.85,113.15,112.09,111.88,112.64,113.41,112,112.57,112.21,110.47,108.81,108.17,109.43,109.91,110.9,110.9,110.9,110.42,110.21,113.16,112.44,112.66,113.45,112.83,113.63,113.76,113.53,114.75,115.17,115.03,115.28,115.91,115.83,115.01,115.67,116.09,116.68,116.68,117.25,116.43,117.14,117.59,117.38,117.78,117.78,117.64,117.64,117.6,117.55,118.52,117.91,117.91,118.35,116.85,116.19,115.98,114.9,113.1,113.53,112.39,113.94,114.47,114.05,114.18,114.15,113.74,114.82,114.67,114.8,116.37,115.64,114.37,113.34,113.48,112.29,113.55,111.16,111.14,112.08,111.04,112.03,111.26,112.38,112.57,113.52,113.77,114.17,114.59,112.91,113.68,113.97,113.79,114.07,114.98,114.54,114.16,113.96,114.92,114.43,115.78,116.37,115.88,116.32,116.32,114.46,114.89,114.92,115.62,115.26,115.28,113.04,112.49,112.49,110.82,111.43,111.28,111.97,112.56,112.84,112.81,113.08,114.02,113.74,114.03,113.2,111.94,112.01,110.83,109.39,108.74,108.66,109.18,109.26,109.75,109.99,110.35,110.4,110.8,111.14,112.28,113.19,112.52,112.83,113.27,113.82,112.15,112.64,111.81,112.36,111.35,110.38,109.2,109.59,107.78,105.88,105.39,105.92,107.47,107,105.96,105.93,105.25,103.63,103.28,104.4,103.43,104.09,103.83,105.49,105.72,106.05,106.15,105.82,107.1,106.82,106.55,105.38,106.4,105.75,105.26,104.94,104.27,102.81,104.06,103.16,103.5,104.68,104.47,104.53,104.72,104.69,106.07,105.22,103.94,100.49,100.91,99.54,100.8,102.54,102.68,102.03,101.08,100.3,100.67,98.98,99,99,99,99,96.91,98.53,98.53,98.53,97.48,100.36,100.09,100.79,101.3,101.48,101.29,100.8,101.22,101.53,101.27,103.43,103.1,102.7,102.68,103.15,104.36,103.51,104.04,104.31,104.24,104.62,104.43,106.07,106,103.95,103.45,104.44,105.27,105.65,105,106.94,107.05,106.88,107.54,107.68,107.9,108.22,108.52,108.31,108.82,109.27,109.44,109.77,109.69,109.17,108.33,109.02,109.01,109.65,110.26,111.72,111.78,112.47,111.26,111.1,109.06,108.89,109.52,109.6,109.55,110.58,111.69,112.03,113.35,113.56,113.74,113.43,112.74,112.99,113.34,113.75,113.84,114.27,114.74,115.45,115.45,115.45,115.6,115.56,115.21,115.49,115.54,115.96,115.96,115.11,115.56,114.25,112.21,112.74,110.55,110.89,109.56,111,111.71,113.45,113.02,111.18,111.73,111.74,109.77,110.55,110.99,110.49,108.8,108.8,108.23,108.88,109.98,110.19,110.14,111.46,111.46,112.21,111.73,111.86,111.49,111.62,113.92,113.98,114.42,114.38,114.01,113.64,113.59,113.57,114.61,115.39,115.74,116.81,116.93,116.4,116.26,115.8,115.52,115.37,115.4,115.55,116.18,115.53,114.91,114.82,115.14,116.56,116.56,115.81,116.28,116.25,114.25,114.38,114.38,111.39,109.24,108.6,109.21,111.36,109.99,109.75,110.76,108.5,108.31,109.84,111.16,110.53,112.01,111.31,110.01,110.49,111.2,111.03,112.55,113.06,113.25,112.86,113.85,114.97,115.32,115.31,115.44,116.03,116.76,117.13,116.08,116.18,116.4,117.21,117.83,116.69,116.53,115.9,116.54,116.99,117.77,116.08,112.61,112.75,113.72,114.53,113.26,114.22,115.27,117.78,117.33,118.73,118.75,118.4,118.09,118.78,118.93,119,119.48,119.59,119.62,119.5,119.44,118.92,119.56,120.92,121.3,121.7,122.29,122.06,121.97,122.48,122.06,121.7,122.46,122.24,121.96,121.54,121.4,121.65,122.33,122.26,122.5,122.22,122.19,119.65,119.14,120.75,120.36,121.82,121.15,121.14,121.66,122.28,123.1,124.47,123.57,123.36,123.37,124.6,124.6,124.6,124.6,124.6,124.79,123.67,123.67,123.67,124.49,123.81,124.03,124.47,125.24,125.03,124.7,124.54,124.35,124.52,125.64,125.34,125.01,124.38,123.29,124.68,121.34,122.71,123.27,121.77,120.12,120.79,123.14,124.64,125.55,125.32,125.15,126.22,127.17,126.91,126.72,127.13,126.58,127.52,126.13,125.38,120.36,117.87,118.04,114.02,109.85,110.16,111.25,112.85,110.97,106.63,97.63,96.01,95.86,83.97,85.32,80.84,83.49,78.71,80.97,84.08,82,89.58,92.38,93.96,90.03,91.25,91.95,88.43,88.7,87.86,92.25,94.28,94.07,95.44,95.44,95.44,96.26,92.65,92.79,95.29,95.99,92.09,93.53,94.11,92.68,95.09,96.74,98.85,96.6,96.6,92.92,94.88,93.82,95.04,95.95,95.14,95.16,92.73,91.07,91.41,96.07,95.76,97.08,97.08,95.86,98.03,98.95,100.66,102.09,100.63,100.63,104.22,107.87,107.61,111.66,111.06,109.56,108.67,103.75,104.05,103.48,106.98,107.8,107.22,107.86,106.95,108.84,105.45,106.2,105.71,106.63,106.7,106.52,109.54,108.69,110.53,109.59,108.42,107.59,108.75,110.53,109.58,111.46,111.03,111.04,111.79,112.35,111.21,111.24,109.23,108.97,108.99,108.88,105.85,104.73,107.17,107.37,107.83,106.91,107.31,107.55,109.94,110.96,110.29,109.04,109.07,108.53,109.46,108.02,107.55,109.92,109.86,110.75,109.9,109.39,107.97,108.14,110.12,109.01,107.58,109.34,107.8,109.69,109.3,109.4,109.43,109.94,110.16,109.42,108.34,104.29,104.39,104.92,104.24,103.5,106.34,106.05,105.37,105.38,105.28,106.24,106.68,106.68,107.42,107.99,108.81,108.19,107.99,105.34,107.08,106.98,106.5,104.94,104.63,105.54,102.45,101.31,97.77,97.66,97.6,99.62,102.23,104.29,106.09,105.71,112.44,113.58,114.4,113.11,113.23,114.36,114.43,114.89,113.89,114.41,114.25,115.74,115.87,115.84,116.39,115.23,116.31,116.18,116.04,116.77,116.47,116.33,116.43,116.21,115.01,115.6,116.18,116.89,117.48,116.98,113.78,115.39,116.77,116.77,116.77,117.96,118.16,117.84,117.84,117.6,117.05,119.14,119.51,120.26,119.45,119.17,119.32,120.14,118.76,118.86,118.62,119.57,119.38,118.85,117.23,118.54,116.67,117.36,114.86,116.49,118.46,119.1,120.16,120.61,120.93,120.79,120.37,121.14,121.93,123.2,122.94,122.07,121.45,122.52,122.07,121.71,122.27,121.59,119.98,122.29,122.33,122.49,122.23,121.07,124.16,124.91,126.03,126.88,126.47,126.36,127.05,127.01,127.6,126.59,126.49,126.26,126.45,126.45,127.57,128.11,129.54,129.31,130.19,130.19,130.19,130.99,130.54,131.24,131.27,130.71,130.88,131.19,131.75,133.06,132.63,130.01,131.19,132.46,132.41,132.66,132.36,132.47,131.87,131.14,131.98,129.49,132.06,131.95,133.1,132.74,130.19,130.24,130.24,132.55,132.2,132.15,129.88,131.97,132.82,132.82,133.16,133.02,133.26,134.3,133.27,134.34,134.89,134.58,134.92,135.19,135.14,135.17,135.14,136.15,136.35,136.71,136.98,137.19,134.72,135.68,136.03,134.48,136.01,135.95,134.94,135.52,134.09,134.57,134.75,134.85,133.71,134.56,131.7,134.22,135.05,135.09,135.25,133.83,133.15,129.61,130.53,132.85,133.92,135.57,135.36,134.11,135.37,135.82,134.92,135.82,135.86,136.75,137.28,137.73,137.82,138.17,138.78,139.44,139.55,138.65,138.45,138.22,136.09,136.84,137.79,137.85,137.95,137.57,138.27,138.53,138.45,139.47,139.63,138.63,140.09,139.39,137.82,137.81,137.59,138.22,138.29,136.79,137.57,136.29,133.41,135.19,136.93,138.4,137.2,137.43,133.91,134.62,133.56,133.14,131.85,134.13,132.39,135.22,134.39,134.36,133.79,134.72,136.89,138.01,136.97,137.47,137.65,137.11,138.2,138.18,139.36,139.26,139.69,140.24,141.22,141.74,142.19,142.97,143.95,143.6,143.34,143.48,143.78,144.19,144.71,145.22,145.19,144.63,143.73,143.14,141.33,141.08,141.65,134.93,135.58,134.05,137.88,135.53,134.61,136.49,141.08,139.66,138.84,138.54,138.01,136.74,137.24,138.63,137.29,135.51,137.74,139.13,140.74,140.74,141.47,142.26,141.37,142.07,142.07,142.92,144.1,144.91,142.69,142.06,139.87,141.26,142.41,142.39,140.95,141.94,140.48,140.82,141.86,139.54,133.76,134.55,137.4,138.07,136.49,137.73,139.38,139.3,136.62,134.83,135.95,136.23,138.7,138.47,137.09,134.1,136.71,136.5,135.7,134.42,131.5,131.49,131.09,126.34,131,129.47,124.25,126.05,123.45,117.32,115.88,115.65,124.25,120.47,121.64,123.43,123.33,128.33,128.19,128.75,128.07,129.53,127.66,127.46,127.61,128.25,132.04,130.62,128.75,129.29,130.36,129.26,126.19,125.44,127.3,126.68,126.41,126.29,126.98,126.98,126.98,126.39,128.57,129.6,126.69,123.97,122.78,123.22,124.61,125.47,123.14,124.09,122.9,121.96,119.74,116.36,117.28,120.35,119.22,122.19,121.59,123.44,121.77,119.87,120.66,122.35,120.34,121.32,121.32,125.66,126.75,125.02,124.04,125.21,124.83,124.83,125.59,125.01,122.88,118.75,115.56,114.66,116.54,113.1,113.44,114.48,115.28,114.31,113.37,116.57,116.76,117.1,115.95,113.98,113.77,113.9,110.85,112.9,115.09,115.69,114.54,115.05,113.96,112.06,114.72,115.87,118.36,118.29,118.66,118.66,118.91,117.96,119.03,120.5,122.34,122.34,121.57,123.15,123.87,122.91,123.96,122.58,123.7,123.95,124.61,125.03,125.54,123.92,124.63,123.07,120.69,120.51,121,121.23,118.89,117.8,117.52,116.04,114.05,116.94,115.14,115.48,115.54,115.88,117.79,120.31,118.32,117.7,116.85,115.49,115.46,114.39,115.21,113.07,110.48,110.28,109.82,110.04,108.18,109.48,110.27,114.96,113.75,113.28,111.37,110.75,110.21,109.92,110.93,111.57,113.55,114.28,114.53,115.24,114.7,116.39,118.3,118.95,118.92,119.2,119.35,120.46,119.5,118.55,121.69,122.36,123.37,123,126.91,127.63,128.26,129.17,128.1,127.96,129.49,128.98,129.66,130.2,130.72,130.73,129.84,129.81,130.81,131.46,131.24,130.54,129.96,129.36,129.37,130.08,129.39,131.54,131.15,126.55,125.5,125.74,125.45,127.75,126.14,125.93,125.93,126.46,125.66,127.02,125.16,125.16,128.09,131.11,130.63,132.56,134.23,133.87,135.26,136.15,136.95,137.15,137.72,137.72,135.08,135.93,136.95,137.02,136.86,137.71,137.84,137.2,137.36,137.63,139.93,140.48,138.75,138.88,138.87,140.22,138.5,139.93,139.85,141.21,141.78,141.04,140.92,140.23,139.98,140.49,137.87,140.15,139.84,139.09,139.91,141.7,142.32,141.17,141.49,141.41,139.54,135.16,137.89,133.12,135.83,134.11,135.91,137.96,138.43,138.8,136.28,137.4,137.52,139.6,141.39,142.36,142.23,142.37,141.81,142.18,142.18,142.18,142.97,142.99,143.95,144.86,144.1,144.97,144.96,144.67,145.45,145.23,144.44,143.44,143.78,143.83,143.83,141.7,142.2,141.44,143.2,143.47,142.63,142.09,142.19,142.46,142.41,142.38,142.63,142.63,145.01,144.69,143.27,140.67,140.87,143.11,143.11,141.59,139.16,140.47,142.64,141.65,141.71,141.6,141.79,141.53,142.41,143.44,144.38,144.02,145,143.93,143.29,142.62,142.02,140.93,141.23,142.04,143.34,143.67,145.14,145.11,144.87,143.54,139.33,139.78,140.43,141.42,143.86,144.9,145.17,143.74,144.17,143.92,144.3,144.88,144.61,144.88,143.39,146.73,147.36,147.52,147.52,143.07,142.02,142.95,143.11,141.5,142.44,144.64,142.57,142.87,141.49,141.35,139.49,139,139.39,140.56,140.77,139.63,139.77,141.66,142.74,142.37,141.77,141.3,141.2,140.85,139.83,139.26,139.8,140.36,139.96,139.34,141.2,141.7,140.08,139.98,141.08,138.98,138.81,137.49,136.23,136.31,137.3,137.73,136.51,135.12,135.26,135.26,136.74,135.68,138.74,138.6,138.51,136.46,136.91,137,135.46,134.95,132.78,133.35,134.13,134.39,133.6,132.44,132.9,133.99,135,137.57,137.73,137.2,137.03,137.86,139.53,138.48,139.63,141.6,142.38,141.95,143.21,143.27,142.92,143.58,143.89,144.25,143.66,143.45,144.2,144.59,145.78,145.66,146.91,147.91,147.6,149.24,149.79,149.67,149.46,149.76,150.1,149.16,149.63,149.58,149.29,149.18,149.18,149.18,149.4,148.94,149.18,149.18,146.76,147.61,147.26,147.99,147.38,147.44,146.56,147.81,146.97,146.7,145.27,146.92,146.78,147.82,147.34,150.58,151.18,152.94,153.06,153.83,153.36,153.04,153.57,153.59,154.76,154.37,155.42,155.59,156.59,154.71,155.37,156.49,157.23,157.15,157.05,157.55,160.19,160.76,160.49,161.19,161.13,160.93,161.49,162.09,161.44,162.17,164.11,163.68,162.67,164.41,164.98,164.74,164.5,164.39,165.22,164.97,166.69,165.99,166.42,167.08,167.66,167.72,167.72,167.72,166.35,167.25,167.3,165.45,166.48,164.66,164.99,163.86,163.48,164.45,162.22,162.13,162.87,162.26,162.88,165.23,164.63,162.95,165.19,164.34,162.36,162.36,161.35,162.37,163.54,165.49,166.22,166.22,167.77,167.57,167.61,168.29,167.35,167.08,167.08,166.51,165.79,166.2,166.13,166.92,165.96,163.75,164.38,164.42,165.08,163.42,166.14,167.24,166.66,165.51,163.81,166.1,162.84,159.66,161.02,162.17,161.18,163.24,161.9,163.35,162.85,162.19,161.75,161.47,162.65,161.87,163.83,164.55,164.28,163.97,161.78,163.61,164.18,166.38,164.41,163.24,161.38,160.68,159.26,161.58,162.22,160.41,158.74,160.43,158.87,159.72,160.77,160.77,153.04,150.83,150.95,154.01,154.03,154.25,154.14,154.9,155.98,158.62,159.7,160.72,160.26,161.18,161.17,161.97,161.55,161.62,162.09,163.85,163.58,164.07,162.08,159.95,158.86,156.32,157.66,156.62,157.16,158.83,159.82,159.28,160.37,159.53,163.1,160.72,161.19,163.01,162.22,166.04,167.19,164.98,163.45,163.75,162.37,163.48,163.96,163.28,164.39,163.98,165.09,166.32,163.21,161.95,163.22,164.51,163.02,162.96,162.41,162.83,163.09,163.97,163.31,161.19,159.28,160.93,160.08,160.68,158.39,160.08,158.46,160.15,156.54,156.4,159.47,158.19,158.05,156.76,156.05,156.91,158,158.36,157.11,156.16,157,158.51,159.91,160.95,162.29,163.37,164.23,164.48,163.37,163.62,163.83,163.91,163.22,163.07,163.55,160.97,160.42,160.11,160.11,160.11,160.11,161.63,160.65,160.65,160.65,160.72,164.52,165.35,164.84,165.55,164.21,163.45,164.32,166.03,168.49,169.86,170.39,170.44,171.75,172.14,172.2,171.18,171.42,172.57,174.27,174.43,172.15,173.69,173.91,176.73,175.7,176.78,177.86,178.35,181.48,181.24,182.11,182.58,180.18,180.17,180.63,179.93,179.74,182.38,180.55,180.26,182.8,177.74,181.1,182.13,180.42,177.73,175.19,176.82,175.8,178.3,179.66,180.96,181.7,179.84,178.95,178.68,180.64,178.55,177.54,175.9,173.16,175.53,174.99,168.7,160.95,153.63,157.5,152.5,158.99,157.94,162.04,163.99,163.86,162.83,162.83,162.83,163.69,168.22,168.76,170.05,170.59,170.3,170.25,170.25,174.37,174.3,173.65,172.56,174.5,175.18,177.91,178.7,178.27,178.56,179.07,179.06,179.96,179.96,178.97,175.73,178.01,178.67,177.45,177.45,177.06,176.69,177.36,178.33,178.51,179.16,179.16,178.67,177.93,176.87,174.55,176.17,174.49,173.77,171.46,172.67,172.28,174.76,173.28,173.01,175.71,174.97,174.28,175.48,176.28,174.49,176.23,177.23,179.67,179.42,177.62,177.2,176.65,174.8,177.41,176.82,176.28,174.55,176.32,176.68,176.58,176.1,177.47,177.94,175.52,175.52,172.96,173.2,173.65,175.92,176.44,175.91,176.05,177.77,179.31,179.76,179.3,180.91,180.55,180.21,181.07,179.61,177.62,177.93,178.05,176.57,177.07,174.57,175.69,176.4,175.46,176.93,177.13,176.89,177.72,177.85,179.49,177.25,177.16,180.03,180.09,179.55,180.55,180.29,179.64,181.45,181.69,182.45,184.14,186.27,186.46,185.71,185.21,186.4,185.6,182.49,183.71,183.18,184.92,186.47,185,187.43,187.62,186.05,187.01,187.22,188.42,188.2,188.25,188.03,186.81,187.37,186.74,187.04,185.13,183.65,186.89,188.91,190.94,189.47,187.85,186.11,182.6,182.85,183.77,181.96,182.41,183.9,186.59,186.51,187.01,186.99,187.6,187.88,188.65,188.85,188.9,188.66,188.33,189.84,188.74,189.79,188.65,187.45,189.43,190.05,189.5,189.68,189.68,189.68,189.68,189.76,191.23,191.23,191.23,195.44,195.71,195.43,194.8,197.87,198.49,198.94,198.12,199.31,198.93,195.51,194.4,194.09,196.51,196.25,196.56,197.78,195.75,194.39,196.23,198.2,197.8,196.98,195.5,197.9,199.9,199.51,199.13,198.33,197.47,197.26,198.68,201.37,199.92,202.29,201.71,201.8,203.67,203.29,202.52,197.52,190.42,193.7,190.79,188.71,187.57,192.58,191.18,189.67,188.61,189.35,190.34,189.27,185.22,181.5,183.91,184.14,186.39,183.63,181.65,182.84,183.76,189.14,187.82,187.82,187.82,185.85,195.1,194.53,195.52,194.82,197.44,195.99,195.75,199.86,197.38,195.65,194.86,194.48,194.11,193.35,192.55,191.9,194.05,194.05,190.16,193.65,198.85,197.05,195.04,194.51,191.64,193.37,193.37,192.27,192.97,193.05,197.17,196.65,198.6,198.6,200.07,200.28,199.77,199.62,199.11,201.51,199.72,201.36,200,200.01,199.6,198.28,199.84,204.15,205.53,206.45,207.86,208.62,207.63,208.23,205.56,205.04,206.78,205.27,205.6,208.78,207.28,209.85,211.57,211.09,208.51,204.72,207.33,206.86,206.9,207.2,206.72,207.31,205.57,205.46,207.38,208.41,204.89,207.22,207.27,207.51,206.17,209.32,209.77,212.03,214.01,213.69,214.54,215.24,215.63,216.14,215.57,215.95,215.76,215.46,213.4,212.62,211.88,213.21,212.74,212.99,213.49,211.97,213.98,211.82,210.13,209.9,210.58,210.92,211.28,211.59,208.23,206.83,208.68,206.55,205.76,206.75,208.61,205.75,208.45,208.67,207.85,206.95,207.95,207.9,208.52,206.83,203.74,205.82,205.94,206.94,203.9,202.14,203.68,204.59,203.47,204.24,203.51,204.69,202.73,201.97,204.8,200.83,200.21,201.79,203.39,203.49,204.79,202.29,203.76,202.73,206.72,205.59,203.58,207.54,208.77,210.93,211.12,210.72,209.45,204.95,203.05,201.71,196.04,200.41,198.08,194.47,198.44,200.9,200.99,202.49,202.49],"HSCEI":[null,100,99.29,99.87,100.49,101.18,100.89,99.16,99.37,99.23,96.91,96.82,95.87,94.91,95.4,94.06,93.87,93.87,93.87,95.09,95.21,96.05,96.05,96.71,96.52,98.13,98.26,98.17,98.8,99.52,99.41,100.06,98.82,99.19,100.22,100.11,99.33,99.44,99.78,99.6,100.75,100.23,100.23,100.23,99.75,99.13,99,100.6,100.66,101.78,103.01,103.52,104.87,104.84,106.69,106.89,105.92,106.79,106.41,107.73,107.57,106.52,105.62,105.28,105.18,104.76,103.71,103.99,104.58,105.1,103.22,102.94,104.88,105.46,105.03,107.62,107.49,108.21,108.82,106.91,107.22,107.12,105.94,106.59,106.71,105.87,105.03,105.45,105.45,105.97,105.06,105.04,104.83,103.93,104.37,104.33,104.33,104.33,102.68,102.07,102.81,102.75,103.34,105.02,105.48,104.91,104.48,104.48,104.01,104.01,103.14,101.48,102.06,103.56,104.56,104.87,105.13,106.84,106.67,106.15,105.01,104.97,106.06,106.28,106.23,108.08,108.16,108.57,108.57,108.4,108.57,109.05,108.34,108.43,108.49,108.88,108.29,107.2,107.61,107.5,105.78,106.17,107.56,107.03,106.26,106.35,106.63,107.66,107.33,106.41,106.65,105.97,106.45,105.36,106.13,105.78,104.81,104.43,106.49,107.53,109.16,109.68,110.24,109.96,111.03,110.89,110.28,110.63,110.24,110.74,111.01,109.97,110.7,112.71,113.03,112.48,112.49,113.02,113.28,112.08,110.23,108.09,109.47,109.78,110.6,110.43,109.33,109.92,112,112,112.98,115.41,115.96,115.49,116.29,115.48,115.38,114.33,114.42,113.78,113.47,113.99,114.72,114.94,114.37,113.49,113.15,114.46,113.75,114.23,114.49,113.57,111.57,112.14,112.83,111.18,111.54,111.54,115.58,116.52,116.52,117.15,116.4,116.74,116.67,117.58,117.77,118.62,118.27,118.82,116.11,118.17,117.48,116.61,117.5,117.02,119.04,118.22,117.65,118.97,118.58,118.62,117.82,119.06,118.35,120.07,120.09,119.46,118.61,116.68,117.92,118.68,117.96,121.4,122.26,120,121.75,120.36,119.67,119.09,117.32,117.06,117.76,117.42,114.12,114,115.42,116.87,115.66,117.77,117.9,116.2,116.7,118,117.63,118.56,119.14,119.14,119.14,118.78,119.45,119.71,123.39,123.59,124.76,124.85,125.09,125.3,125.64,125.71,127.48,127.49,130.73,131.57,133.88,134.74,135,137.92,139.26,136.88,140.31,139.65,136.89,138.65,137.35,138.41,137.81,129.7,127.11,126.57,121.68,121.66,122.73,125.35,128.16,128.16,128.16,126.74,129.71,128.09,130.2,131.21,129.29,126.59,127.07,124.77,122.6,125.87,124.53,126.11,127.09,129.81,130.32,129.68,130.04,129.57,129.44,128.79,128.02,127.06,124,124.71,125.77,122.7,122.67,122.67,122.67,124.08,121.23,121.23,122.35,123.43,126,126,125.64,125.35,122.77,121.67,122.54,125.14,123.24,122.69,125.19,123.65,122.17,123.36,126.07,126.07,124.66,122.88,121.57,122.34,124.16,124.58,125.08,126.21,128.25,127.19,127.18,125.53,126.31,126.26,126.26,123.61,124.24,123.17,123.86,122.27,120.32,122.46,122.89,125.24,125.34,125.58,126.85,124.38,124.44,124.8,123.05,122.18,121.36,121.36,117.5,117.63,116.19,115.94,114.6,113.68,111.22,111.12,113.21,113.21,111.15,109.52,108.45,108.6,110.09,110.67,108.97,109.93,109.87,109.44,108.29,108.15,107.59,109.22,109.71,112.19,113.22,112.68,112.95,112.93,112.71,112.18,109.73,109.33,109.41,111.09,111.45,112.66,111.88,110.07,109.85,107.71,107.14,107.49,108.7,109.78,110.93,110.56,110.21,112.96,113.46,113.31,112.13,111.19,110.55,111.34,108.84,108.15,107.96,106.67,105.64,104.68,107.38,108.12,106.96,107.93,109.82,110.34,112.74,110.7,110.7,112.31,111.84,112.64,112.64,109.95,110.27,107.84,107.66,106.26,106.54,106.76,103.18,105.29,103.71,104.26,104.26,103.63,104.51,107.25,104.64,104.55,104.04,102.84,102.37,102.23,103.65,105.09,109.27,107.81,108.7,108.79,109.43,106.65,106.74,107.13,106.38,107.92,108.2,108.69,107,107.21,106.8,106.21,107.57,107.5,108.73,108.22,108.59,111.26,111.52,109.98,107.15,106.01,105.03,104.74,106.5,107.93,105.91,105.83,104.59,104.24,103.16,103.27,102.88,102.88,102.88,102.15,102.16,103.51,100.54,100.55,102.54,103.5,103.6,105.9,106.27,106.89,105.23,107.38,107.92,107.47,108.75,109.53,108.51,108.69,109.3,111.17,111.26,111.1,111.41,112.83,113.11,112.83,112.83,112.83,112.83,112.02,112.63,112.92,114.5,114.2,111.82,113.98,113.66,114.81,115.59,116.83,118.91,118.02,117.14,116.22,117.64,118.34,118.42,118.51,117.16,114.06,115.29,117.23,116.61,117.03,117.66,119.36,119.48,118.85,118.02,117.75,114.83,114.83,115.58,115.47,116.34,118.16,118.05,119.67,119.54,119.54,120.57,120.79,120.27,118.78,119.21,118.92,120.86,121.14,120.32,120.32,120.32,119.93,119.25,117.59,117.68,118.98,118,118,118.15,118.34,114.85,115.13,113.46,110.88,111.76,111.76,110.05,110.46,110.53,109.28,108.71,108.72,108.42,106.34,106.79,106.35,106.5,106.23,106.84,106.19,106.64,105.72,105.76,105.65,105.65,107.62,108.58,107.3,107.07,106.53,106.62,107.43,110.05,111.67,111.66,111.98,109.83,110.07,111.41,111.25,111.25,112.27,111.67,111.57,111.39,109.65,108.89,109.41,110.25,110.3,110.81,111.09,110.91,110.26,111.53,110.11,110.52,111.02,111.75,110.96,110.22,110.6,109.14,108.59,105.8,103.07,102.36,102.17,102.66,102.17,102.22,100.67,100.87,101.25,101.87,103.35,103.59,104.05,103.49,104.23,102.37,102.2,102.04,102.16,103.09,103.29,102.6,105.18,106.16,106.64,106.5,106.36,108.01,108.29,109.27,108.66,107.37,107.13,106.18,106.08,105.18,105.01,103.96,104.41,103.76,104.29,104.29,104.11,104.5,103.74,103.74,104.3,103.97,104.47,106.86,107.43,107.35,107.68,108.25,107.76,107.79,107.62,106.85,107.68,107,108.06,107.83,107.13,107.69,108.6,110.55,111.21,111.04,111.8,111.26,108.51,109.3,107.54,106.61,106.58,107.93,109.36,108.57,106.84,107.41,108.67,108.55,108.58,107.98,105.32,105.96,105.88,104.83,105.53,106.4,106.41,106.28,107.37,108.52,110.81,110.2,112.1,112.71,112.32,112.77,113,112.83,112.83,112.83,114.45,114.76,114.18,115.74,115.05,114.15,114.49,113.28,115.34,115.19,116.52,116.09,115.48,115.82,116.75,115.85,112.15,114.25,111.97,112.22,112.22,112.22,108.56,105.56,104.7,104.98,106.69,107.29,110.05,109.45,108.93,110.5,111.28,110.78,111.06,112.03,110.47,111.53,111.58,110.32,108.05,108.17,107.37,108.3,105.33,107.2,107.2,107.57,109.68,106.91,102.08,103.8,102.96,99.43,98.66,94.34,94.22,89.97,87.51,93.23,89.48,93.9,97.43,96.59,97.18,96.12,98.09,96.15,97.4,97.03,98.68,100.67,98.98,100.31,100.31,100.31,100.68,99.42,98.89,100.35,100.44,98.3,98.86,99.21,98.72,100.96,102.07,102.65,102.65,102.65,98.14,99.15,100.27,99.83,100.89,102.14,100.52,100.56,99.04,98.91,99.44,101.04,101.19,100.7,96.38,96.78,98.1,97.81,97.65,97.75,100.54,100.97,101.9,101.91,102.91,102.33,103.48,103.7,101.67,100.52,98.72,100.88,101.31,101.38,101.98,101,102.17,101.59,101.59,100.74,99.76,99.77,99.77,102.82,104.72,109.67,108.38,109.89,110.23,107.77,108.12,106.38,106.23,103.61,104.32,105.26,106.79,104.73,105.56,103.06,103.01,103.79,104.12,103.23,102.65,102.58,104.32,104.86,104.31,102.89,102.14,103.8,104.44,104.74,104.96,106.18,106.59,105.44,103.83,104.41,105.68,105.22,105.31,104.3,104.11,102.15,102.37,102.25,101.62,101.05,99.83,100.5,99.46,99,99.71,100.26,100.49,100.66,99.5,100.22,98.56,97.91,97.73,95.81,95.11,95.93,94.89,96.08,96.08,96.08,96.59,97.5,98.45,98.4,98.33,101,101,101.43,99.81,101.37,102.01,102.12,103.03,103.11,103.52,103.52,102.27,101.86,101.78,99.79,101.59,102.97,103.25,107.13,107.33,108.71,108.24,107.77,108.16,107.81,108.16,107.86,108.78,107.91,107.89,109.05,108.5,107.94,109.41,110.32,107.82,108.98,108.1,108.23,108.62,107.08,106.42,107.23,106.49,106.86,106.77,106.32,106.96,107.82,107.18,106.34,106.16,107.17,106.64,106.64,105.42,106.83,109.01,109.79,109.63,110.15,111.44,110.38,112.01,113.07,114.69,114.35,115.52,115.74,117.19,119.97,122.17,121.55,119.39,122.28,119.57,119.12,115.88,114.59,117.1,118.69,119.12,118.22,118.2,118.19,118.62,120.74,121.46,121.46,121.46,123.05,125.02,123.11,123.78,121.6,121.76,117.67,119.79,114.99,117.1,116.15,119.27,115.79,115.45,112.61,112.19,113.07,115.94,114.23,113.93,115.83,116.13,117.27,115.36,115.6,113.6,110.91,109.85,112.11,111.88,112.67,112.17,114.68,114.68,114.68,114.68,113.18,113.58,112.23,111.18,110.93,112.45,111.5,112.74,113.41,113.34,111.32,111.84,113.15,112.27,112.29,112.61,112.97,110.67,109.53,110.07,109.62,109.97,109.38,108.89,106.65,107.93,105.71,106.38,107.39,108.93,108.93,108.81,109.42,108.79,110.34,110.98,110.91,110.35,111.33,112.37,111.97,110.69,110.47,109.89,109.69,109.44,109.56,109.91,109.91,109.08,107.99,108.27,108.85,107.84,107.04,109.13,109.16,111.22,111.07,109.98,109.02,109.02,106.49,105.04,104.99,103.77,100.42,101.07,101.68,103.4,102.9,104.02,103.8,101.81,100.85,100.51,102.3,100.59,95.64,90.78,92.74,96.26,94.4,95.45,95.29,96.3,95.04,94.81,95.22,97.12,97.62,96.77,95.88,94.72,92.6,93.55,91.15,89.38,90.13,93.02,92.79,91.37,91.58,91.97,93.89,94.79,95.5,95,95.81,96.8,96.61,93.89,95.97,94.46,92.85,91.36,90.03,91.4,88.32,88.34,88.34,89.29,87.97,87.76,89.15,89.56,89.22,89.22,87.12,87.06,86.01,89.08,89.72,92.01,90.47,90.47,90.47,91.67,91.72,93.4,94.84,94.81,95.66,95.31,94.67,92.97,92.55,91.62,90.98,90.62,90.55,91.53,90.18,89.9,90.03,91.1,92.51,93.18,92.89,94.32,93.99,92.38,91.71,91.3,90.25,89.92,90.07,87.68,86.88,85.56,86.15,86.97,86.45,84.6,87.18,87.14,88.51,87.7,87.42,86.07,85.3,85.36,84.02,82.23,83.24,83.79,83.88,83.85,83.85,83.78,82.8,82.78,84.21,83.72,83.63,81.95,82.49,84.15,85.52,85.56,88.05,87.95,87.46,86.53,86.38,86.3,89.58,89.84,88.52,86.94,87.03,84.77,83.94,85.37,85.37,85.37,85.37,87.76,87.82,87.04,89.18,89.87,89.81,88.11,87.19,88.73,89.06,87.29,86.45,84.56,85.03,82.11,81.7,82.03,82.33,80.85,80.77,78.59,75.78,74,73.5,74.18,72.19,67.02,62.61,70.44,75.73,75.31,74.07,77.07,78.06,76.97,74.47,75.62,76.81,77.8,76.94,77.06,79.45,79.45,77.79,76.63,76.58,73.7,74.27,74.78,75.51,75.51,75.51,73.28,72.57,71.18,71.28,68.34,68.98,69.38,70.73,74.62,74.62,74.3,72.97,72.77,69.62,69.62,68.07,69.21,67.42,69.59,69.79,72.35,72.48,70.53,72.8,71.8,70.37,70.53,70.31,72.41,74.17,75.83,75.1,74.3,74.3,76.68,76.35,78.51,77.76,77.8,75.05,74.98,76.2,74.22,75.32,75.65,77.18,74.99,76.3,78,79.92,80.7,78.67,78.38,78.38,78.19,78.13,77.15,77.08,77.21,74.85,73.52,73.06,72.85,71.14,73.29,72.56,73.4,72.58,72.66,72.35,73.46,72.5,72.41,70.39,70.31,68.52,68.88,70.34,70.57,69.74,69.47,67.93,69.76,70.11,69.67,68.78,69.06,68.5,68.7,68.45,67.98,67.13,70.02,70.76,70.26,69.93,70.19,68.93,68.22,67.25,67.02,66.59,65.81,67.76,67.76,67.81,66.15,66.55,65.64,64.8,65.49,64.07,63.34,62.51,62.75,62.88,60.92,60.44,60.46,59.88,59.88,63.64,63.24,62.11,60.12,58.58,58.2,56.85,57.55,57.59,58.85,57.23,56.36,56.41,52.29,52.96,53.34,53.6,51.41,50.49,53.26,54.75,52.86,56.05,57.62,57.28,56.59,55.38,59.99,61.14,64.1,63.65,62.78,62.62,61.36,60.33,60.78,61.26,61.05,60.04,63.76,65.17,65.28,65.11,68.56,68.02,65.77,68.16,69.87,67.77,68.04,68.52,67.39,67.83,67.52,66.17,66.46,68.67,67.91,67.91,67.91,69.24,68.45,68.55,68.55,69.87,72.24,73.33,73.03,74.49,74.26,74.74,74.75,75.56,75.15,74.78,75.05,74.76,76.51,76.51,76.51,76.51,78.79,79.47,76.64,75.91,77.29,76.74,75.52,73.5,73.94,73.5,74.77,72.86,73.04,72.69,71.75,72.49,71.48,72.22,70.8,69.86,70.13,68.53,68.19,67.29,70.69,70.11,70.95,70.93,70.67,68.78,67.98,65.9,67.38,65.83,67.07,66.27,67.64,66.14,66.96,67.89,69.89,69.47,67.97,68.8,70.33,70.77,71.25,70.96,70.29,70.29,70.48,70.48,70.48,71.06,70.2,70.29,70.69,72.14,71.6,70.43,70.5,69.15,68.84,67.49,68.03,68.25,68.52,68.52,68.3,67.37,68.69,69.5,70.52,68.86,68.33,68.45,68.13,69.32,69.41,67.85,68.66,67.41,68.43,67.51,66.23,64.75,64.75,63.91,64.24,63.01,62.87,65.72,66.08,66.25,66.87,66.86,67.37,67.33,67.66,67.24,69.24,69.86,69.28,68.04,66.51,66.51,65.38,65.15,66.5,66.67,65.7,65.69,67.38,67.61,66.35,64.09,63.38,63.75,64.37,65.21,66.9,67.06,67.06,65.43,65.25,65.06,65.59,64.11,67.52,66.96,68.2,69.61,70.54,70.08,68.19,68.01,68.83,68.85,67.35,67.61,67.77,66.87,65.68,65.09,64.13,64.33,62.84,61.66,62.34,62.54,64.08,63.13,63.86,65.3,64.99,64.74,64.74,66.8,65.4,65.47,64.56,64.56,64.4,64,63.75,64.16,64.51,63.48,63.75,63.2,62.36,64.03,62.67,61.66,62.06,61.25,62.86,62.86,60.82,60.14,60.2,61.08,61.32,61.88,62.7,64.08,62.53,61.85,62.29,62.12,60.57,60.03,60.03,59.29,59.85,59.91,61.13,60.94,59.93,59.91,60.43,61.88,63.2,62.23,61.75,61.65,60.33,61.23,60.98,63.43,62.54,61.08,62.4,62.13,62.11,63.09,61.76,61.6,60.9,59.49,59.89,58.91,58.31,57.35,57.91,57.41,57.23,56.56,57.4,56.75,56.98,58.28,57.6,57.18,57.38,57.46,56.12,56.12,56.12,57.29,58.94,58.98,57.99,57.55,57.76,57.32,56.03,55.72,55.42,56.17,56.05,55.68,54.63,52.48,52.88,52.42,51.14,52.56,54.73,55.91,54.8,55.3,53.93,53.1,53.4,53.36,53.34,55.96,55.43,54.8,54.25,54.25,54.25,55.07,55.32,56.83,56.08,56.43,57.69,58.87,58.94,58.51,59.37,58.16,58.05,58.57,58.41,56.87,58,57.39,57.83,58.77,60.83,60.65,60.39,59.51,59.79,59.09,59.34,60.37,58.86,58.83,59.56,58.56,59.41,59.41,59.41,60.94,60.06,60.06,59.95,60,60.27,61.51,61.38,60.11,59.87,58.72,58.78,59.34,58.75,59.62,60.88,62.37,62.57,64.1,64.23,64.14,64.14,65.81,66.94,67.19,66.73,66.01,67.07,68.69,69.13,68.92,68.92,70.25,70.9,71.21,69.74,69.7,68.52,67.53,68.38,68.36,67.04,66.08,65.36,66.78,67.01,66.89,67.02,66.56,66.56,65.96,65.02,65.65,65.17,65.16,65.11,67.35,67.03,65.84,65.85,66.09,66.22,64.65,64.73,64.73,65.17,66,66.16,65.25,64.25,64.16,63.91,65.14,66.79,65.65,64.58,64.38,64.48,63.03,63.94,63.33,62.8,61.51,61.45,62.17,61.21,62.44,62.23,61.08,60.08,59.84,60.66,60.74,61.52,61.65,61.85,61.6,61.7,63,63.65,63.34,62.79,63.63,63.58,64.19,64.47,63.65,63.87,64.73,63.51,63.42,62.71,62.42,62.42,61.37,61.61,61.16,61.52,62.07,62.26,63.14,63.14,64.47,65.24,65.32,68.65,69.17,72.45,74.63,76.78,76.78,82.21,80.91,83.39,85.17,76.51,75.3,77.91,77.91,77.49,74.41,74.31,73.4,76.39,75.05,75.28,76.45,75.24,75.5,75.57,75.83,74.49,74.27,75.07,75.32,77.26,75.28,77.16,76.28,75.2,72.87,72.9,71.29,71.36,72.15,72.41,72.49,71.92,70.41,70.16,70.05,71.85,70.79,71.02,71.66,72.3,72.43,71.71,72.96,75.25,74.7,74.12,75.25,73.47,72.92,72.64,73.41,73.12,73.04,73.75,74.67,74.67,74.67,74.69,74.43,74.53,72.49,73.19,72.95,72.07,71.47,71.35,70.52,69.97,71.44,71.68,72.58,72.68,73.98,74.85,73.38,73.24,74.76,75.48,75.47,75.47,75.47,75.47,75.49,78.15,77.35,78.62,79.58,81.25,80.18,82.38,81.82,85.18,85.1,86.65,86.52,85.09,88.61,88.12,86.89,89.9,89.3,86.06,86.08,85.55,88.23,91.38,91.13,89.2,89.51,88.76,88.34,90.77,91.28,93.83,93.69,91.5,89.38,90.49,88.09,88.48,88.72,87.99,87.07,87.28,87.22,86.08,86.08,74.25,75.97,77.04,78.4,79.76,81.44,81.61,79.53,80.74,80.74,80.74,81.29,82.98,82.37,82.61,82.61,82.48,82.57,82.57,84.15,84.15,84.46,84.27,84.86,84.95,87.51,85.74,87.85,87,86.58,86.5,87.81,88.55,87.49,87.76,86.26,86.59,86.33,87.51,86.21,85.46,87.1,87.69,88.79,88.23,89.77,89.63,90.64,89.25,88.49,89.25,88.89,87.86,85.99,87.18,87.9,89.56,90.57,90.01,89.58,88.72,88.72,89.2,88.42,88.02,88.01,89.03,87.9,88.62,88.82,89.28,90.76,90.6,90.51,91.87,92.42,92.79,94.48,94.65,93.55,93.82,93.5,92.4,90.82,90.01,90.92,91.51,91.32,91.83,90.94,90.87,91.16,93.55,93.33,92.41,92.36,92.08,92.15,91.76,92.83,94.55,93.53,92.22,91.16,91.48,93.26,93.12,92.52,91.37,92.6,93.26,94.49,95.37,94.67,95.74,95.95,95.96,98.11,96.68,96.84,95.8,94.98,96.54,96.55,95.11,96.66,97.69,97.69,99.42,98.74,97.88,97.88,97.37,97.43,95.68,94.29,92.82,94.58,94.67,92.14,94.39,95.11,94.3,95.09,95.73,96.79,95.85,95.85,95.56,93.74,94.66,93.78,93.68,95.65,94.75,96.54,96.73,97.52,98.14,96.08,95.37,93.8,93.56,93.48,91.19,92.82,93.63,93.67,93.7,93.34,93.78,93.88,92.3,93.1,94.04,92.87,91.36,91.55,91.34,92.82,91.17,89.54,90.41,90.39,91,91.4,91.13,91.15,91.15,91.15,90.91,91.92,91.13,93.74,93.53,94.51,93.43,92.42,92.51,94.26,94.93,95.24,94.74,94.27,93.39,92.98,93.27,93.18,93.66,93.52,94.52,97.25,97.66,95.25,92.83,92.56,92.51,92.97,92.33,93.73,94.49,94.75,93.8,92.35,92.73,92.73,92.73,92.73,91.6,94.03,92.09,92.37,90.11,90.58,88.97,88.01,86.74,86.4,88.21,87.73,89.05,88.99,88.94,88.65,90.14,90.24,90.33,88.9,87.66,84.94,86.9,87.75,85.78,86.43,85.87,85.62,86.95,86.46,86.46,86.46,86.46,88.71,88.04,88.49,87.94,88.66,89.13,91.04,90.43,90.98,91.44,89.99,89.28,89.72,89.52,88.38,90.03,88.76,88.76,89.71,89.26,89.98,91.19,90.88,90.83,90.81,90.75,90.57,88.85,87.9,88.33,87.98,86.65,87.42,87.42,87.69,86.52,85.51,86.14,86.98,89.59,87.89,86.92,86.25,85.28,85.11,85.05,84.01,85.62,85.63,84.24,83.26,81.54,81.54,80.92,79.33,79.39,77.79,76.28,77.75,77.27,77.27,77.83,78.72,79.87,79.44,82.65,81.76,82.19,82.46,82.84,83.67,85.04,83.19,85.69,85.48,84.36,85.39,84.56,85.52,86.25,88.16,88.38,88.05,88.46,87.66,87.96,86.89,87.22,88.15,87.19,86.35,86.15,85.27,86.29,86.42,86.61,87.39,88.27,86.61,86.34,87.25,86.8,86.8,87.04,86.52,86.39,85.73,87.46,86.18,85.85,85.56,84.6,84.31,84.7,83.88,83.9,83.58,84.09,85.26,85.5,84.59,84.51,83.48,84.01,83.62,84.04,84.04,82.1,82.32,83.11,82.63,81.9,83.3,83.51,83.58,83.66,82.85,83.1,83.1,82.1,81.21,78.61,79.3,79.77,79.41,79.66,79.29,80.38,80.83,81.21,82.38,85.56,84.59,84.45,84.51,83.54,82.37,81.15,81.6,80.81,80.12,78.62,77.23,76.96,76.19,75.5,76.61,78.15,78.81,78.48,77.72],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[null,100,99.18,99.64,100.38,101.84,103.1,103.96,104.47,104.49,104.6,105.29,105.24,105.8,105.53,105.44,105.44,105.27,105.3,105.29,103.9,103.74,103.74,103.74,106.34,105.94,105.58,105.58,104.75,105.09,103.85,104.67,103.63,102.1,102.54,103.51,103.86,102.52,101.96,103.43,105.3,105.65,105.12,103.34,103.92,102.65,102.67,102.99,102.63,103.16,102.61,105.17,105.61,104.41,105.49,105,104.39,104.48,105.18,105.18,105.13,104.65,103.7,103.76,105.25,106.18,105.66,105.17,104.98,104.49,104.84,106.4,106.55,106.42,106.25,106.32,105.95,105.95,105.59,103.34,103.58,104.54,103.04,104.22,104.3,103.46,102.62,103.02,102.08,102.36,100.93,101.29,102.02,101.75,100.69,100,99.51,99.62,99.96,100.03,100.02,101.06,102.44,103.55,104.69,104.48,104.18,104.8,105.53,105.53,105.53,105.53,107.98,107.69,108,108.33,107.91,107.84,108.11,107.54,106.12,106.32,106.8,106.44,107.15,107.53,106.84,106.82,106.79,106.65,107.78,109.5,109.47,108.43,108.46,108.05,108.61,108.05,107.99,107.91,107.63,108.23,108.91,109.79,109.3,109.14,109.26,109.37,109.76,109.25,109.74,108.72,108.84,108.72,108.98,108.51,108.16,108.98,109.6,109.08,109.08,109.19,109.19,108.54,108.66,109.33,109.08,108.41,108.3,108.81,108.97,108.32,108.14,108.46,108.98,108.7,108.28,108.85,108.52,107.12,107.08,107.08,106.03,107.2,107.07,106.93,105.67,105.25,105.2,105.47,105.03,105.57,105.56,105.08,105.86,106.62,106.87,105.87,105.21,105.06,105.27,104.61,106.08,107.33,107.81,107.5,108.05,108.05,110.17,110.23,110.43,110.15,110.7,110.33,109.99,110.51,110.48,110.72,111.87,111.94,111.95,112.29,112.29,113.01,113.32,113.72,114.81,115.36,115.79,115.94,116.4,116.45,117.75,118.34,117.81,117.98,119.44,119.46,119.46,121.68,122.32,122.32,122.37,124.48,124.36,124.11,123.09,121.46,121.46,119.55,121.3,121.55,120.82,121.66,122.24,122.24,122.39,122.09,122.03,122.64,123.33,123.84,123.23,122.77,120.36,122.1,123.8,124.49,124.1,123.51,123.16,122.4,124.29,124.11,124.24,124.1,124.3,124.49,124.24,124.34,123.65,123.55,123.55,123.55,127.57,128.7,128.7,129.44,129.1,128.68,128.37,128.7,129.99,129.54,128.97,129.21,129.25,130.92,129.93,128.46,128.25,128.24,126.41,125.36,127.46,126.31,123.1,117.28,117.47,118.8,116.05,116.05,115.3,114.81,116.49,117.88,120.21,118.99,119.24,117.97,118.81,120.23,121.51,119.77,117.9,114.95,114.2,116.24,115.34,115.97,116.52,118.44,119.22,118.19,118.33,117.64,116.58,116.04,116.04,117.18,111.89,112.7,115.69,114.14,114.83,116.43,116.08,115.56,115.7,117.47,117.05,117.65,118.28,117.7,117.55,118.2,118.5,118.57,120.25,120.43,120.28,119.87,120.91,120.56,121.13,121.94,121.94,122.15,121.96,121.96,121.96,121.93,122.16,121.62,122.09,123.51,124.1,123.84,123.29,123.95,124.45,124.84,124.61,123.14,121.77,121.84,122.01,121.34,119.5,120.49,120.33,121.98,122.32,122.79,123.86,123.17,123.76,124.16,124.64,123.4,124.02,123.09,120.91,122.41,123.16,122.2,121.23,121.25,120.87,120.86,121.05,118.38,118.23,117.86,116.94,118.25,119.68,120.46,119.03,120.42,122.64,122.64,123.18,123.71,123.55,123.18,121.55,122.17,122.73,122.58,123.26,122.35,122.4,123.45,122.18,122.25,122.15,122.99,122.89,122.64,121.01,118.62,121.33,120.5,120.44,120.86,120.48,120.59,121.36,121.63,122.66,123.74,123.81,124,124.11,124.09,123.24,123.18,122.55,122.04,121.06,121.42,123,122.68,123.85,125.34,125.34,127.11,128.47,128.49,129.54,129.54,129.93,130.43,129.15,130.9,131.58,131.72,130.85,130.12,129.08,129.08,127.37,127.57,122.6,123.17,120.87,122.38,123.96,122.97,122.28,122.73,119.45,119.89,115.43,114.97,114.78,116.45,118.96,117.7,120.72,118.85,120.2,119.86,122.04,120.75,120.86,118.37,118.56,118.33,117.66,118.43,117.13,116.72,117.48,117.48,118.38,119.14,120.36,120.82,121.3,122.52,119.59,118.96,116.69,117.65,115.16,114.77,117.24,118.4,116,116.72,114.6,113.9,110.67,109.44,109.44,103.96,104.89,108.96,108.62,108.62,108.62,108.62,106.16,108.75,109.65,110.86,109.43,110.49,110.49,111.56,110.94,110.72,112.16,112.45,111.92,111.76,111.66,112.74,112.06,112.15,111.56,112.74,112.82,113.34,113.12,113.29,112.62,110.35,110.35,113.23,114.75,114.73,113.43,115.5,115.61,116.31,116.49,116.28,116.84,116.41,116.99,116.06,117.24,118.43,117.91,117.21,116.44,114.11,114.65,116.7,115.54,115.53,116.42,117.14,117.05,117.27,117.27,117.37,113.84,116.29,116.02,114.15,115.09,116.73,116.71,117.84,117.9,118.35,118.1,118.32,117.7,117.83,118.69,120.31,120.6,120.9,119.89,120.48,120.58,120.81,120.48,121.07,120.8,120.8,120.8,120.8,120.8,120.8,120.8,118.98,117.24,116.15,115.84,115.01,114.33,114.99,114.31,115.33,115.61,115.45,115.51,114.79,114.61,114.96,115.38,113.99,113.66,111.8,110.77,110.76,112.75,112.74,113.34,114.7,115.08,114.67,114.14,114.6,114.64,113.82,115.78,116.48,115.37,115.52,115.02,114.44,115.8,115.47,117.93,118.06,117.43,117.78,118.02,116.87,117.04,116.86,117.46,117.69,117.69,116.87,116.52,114.22,116.5,116.23,117.34,117.82,118.07,117.54,117.32,117.82,116.8,116.9,114.44,112.45,111.72,111.35,111.76,112.26,112.26,111.01,112.1,110.74,110.81,111.6,112.22,111.9,111.95,112.4,109.96,111.02,111.14,111.04,112.36,111.91,111.93,112.06,114.44,115.05,115.7,116.1,117.21,118.09,119.33,119.33,119.4,119.18,119.64,119.83,119.83,119.93,119.51,119.66,118.74,118.07,118.77,118.19,115.82,116.2,116.01,117.16,116.45,116.96,118.3,118.3,120.52,121.96,121.85,122.07,122.37,122.37,122.79,123.47,123.74,124.1,124.68,123.97,124.43,124.01,124.01,126.19,126.47,126.62,126.95,126.62,127.65,126.56,125.59,126.47,127.08,126.41,125.63,125.03,125.44,126.41,126.85,127.2,127.04,126.42,127.7,126.88,125.56,126.45,126.75,127.16,127.05,126.95,127.13,130.38,129.99,130.61,129.89,129.52,129.26,129.28,129.33,129.07,129.84,129.37,128.39,128.39,128.39,128.39,125.93,127.95,125.93,128.84,129.44,129.44,130.39,129.8,129.89,130.47,130.7,129.52,130.42,129.14,129.31,126.69,125.99,126.88,124.7,125.94,124.67,125.28,126.56,129.56,129.32,128.55,128.55,129.5,129.32,128.55,127.66,125.87,127,127.42,126.92,126.92,122.68,121.71,119.12,114.74,115.84,114.42,114.51,115.76,112.61,106.91,107.82,105.37,100.72,94.6,92.27,92.32,90.78,89.83,89.83,91.65,98.19,106.08,101.29,105.23,103.58,102.66,98.04,96.7,96.71,100.82,102.84,105.03,104.99,105.82,103.35,106.58,106.1,104.69,107.98,106.75,104.64,103.86,105.45,104.54,107.37,107.3,107.3,109.59,106.48,106.48,106.48,106.48,106.78,109.51,110.66,110.53,109.99,108.08,108.75,109.27,110.89,111.77,111.54,110.65,112.57,115.44,116.24,118.94,118.73,119.73,121.16,122.73,123.17,124.08,125.79,125.32,125.5,121.96,121.05,116.85,122.56,121.87,121.33,121.99,121.77,122.38,122.3,120.81,122.18,119.37,120.96,120.06,120.19,121.06,123.27,122.73,121.78,122.27,120.97,123.65,122.58,124.53,123.58,123.18,123.29,124.19,123.48,123.48,123.48,123.28,122.96,121.55,121.24,117.82,120.46,122.51,122.19,121.67,121.19,121.19,123.47,123.98,126.18,126.39,125.35,125.1,125.42,124.18,124.39,124.74,126.43,126.4,125.96,124.19,125.58,125.57,126.16,127.35,125.94,125.31,126.31,125,126.1,127.03,127.86,127.29,127.4,126.56,126.78,126.78,126.78,126.7,125.3,125.93,127.6,127.75,125.83,125.83,124.99,126.52,127.18,127.12,128.33,128.19,127.86,128.09,128.22,127.58,127.05,128.47,127.9,128.29,127.4,127.63,127.51,127.46,127.09,126.62,124.7,126.43,126.43,128.6,130.82,132.02,134.81,135.16,137.57,138.5,137.77,140.6,141.18,139.63,139.12,138.54,138.54,142,142.72,144.02,144.6,143.46,145.38,145.45,145.5,145.18,144.08,143.64,145.54,145.21,144.65,145.08,144.84,145.21,145.48,145.25,144.98,143.47,143.95,144.73,144.67,145.74,149.61,148.94,148.94,147.93,147.39,146.84,149.19,152.71,152.71,152.85,154.44,155.75,154.78,153.27,155.4,154.8,156.07,155.39,156.42,154.92,155.41,153.03,150.13,152.45,153.92,155.47,153.81,156.19,159.49,160.13,160.44,160.44,160.21,163.27,165.35,164.4,164.09,162.91,163.66,163.66,161.03,163.73,157.2,160.99,159.6,160.42,157.01,156.65,155.99,157.54,157.58,158.53,161.28,161.55,162.38,162.35,163.99,161.68,158.33,157.36,154.16,155.92,158.34,159.47,159.73,158.36,159.5,162.02,163.3,161.17,161.35,161.23,161.55,160.31,161.46,160.76,160.87,161.09,161.11,157.93,154.72,158.41,157.5,158.07,157.34,157.68,157.68,156.37,156.37,156.37,156.37,159.18,159.33,160.2,155.26,152.76,148.96,152.42,151.01,154.17,152.2,152.49,153.68,153.94,154.97,155.44,154.94,158.2,156.63,156.38,157.09,157.7,157.07,157.49,157.19,156.63,157.16,157.11,158.26,159.78,158.96,157.49,157.19,152.02,156.76,156.71,156.71,157.74,157.65,156.37,156.25,155.8,156.21,155.2,155.45,153.95,152.6,151.64,155.05,155.86,155.26,153.47,151.98,150.07,148.64,149.51,149.51,149.51,151.05,151.8,149.69,150.78,148.07,150.77,150.01,149.7,150.48,150.98,150.98,151.35,152.34,152.04,151.83,149.37,148.84,149.71,148.06,146.6,149.21,150.5,150.46,150.56,150.01,150.81,152.44,154.41,154.91,158.08,160.97,162.36,163.8,162.86,164.88,165.24,166.45,165.59,164.57,165.53,165.53,161.94,160.86,160.86,164.16,164.12,163.81,160.34,159.84,156.14,154.37,150.99,149.4,150.21,152.22,154.66,153.21,152.72,154.95,157.76,157.52,158.56,158.77,155.8,156.33,155.22,157.96,157.92,156.41,156.8,160.9,160.21,160.21,161.7,160.7,160.14,158.93,157.97,158.89,160.7,161.6,161.77,161.12,160.63,161.43,161.59,161.59,159.03,160.1,156.04,153.5,150.99,151.61,150.62,152.12,151.56,154.43,156.63,155.9,154.33,155.43,154.31,154.45,157.75,154.92,151.62,154.77,155.01,156.29,156.21,155.63,157.76,156.88,156.26,156.26,156.26,159.02,159.19,154.61,154.56,154.56,153.17,156.11,154.61,152.63,153.77,153.35,149.07,150.73,149.37,149.72,147.24,146.59,142.03,145,146.54,146.96,149.43,147.84,148.92,147.88,148.08,149.68,150.31,150.31,146.96,145.8,149.03,147.8,147.19,146.05,143.54,143.54,140.95,143.69,143.96,145.69,143.24,144.24,141.03,136.88,134.54,134.14,139.42,136.56,137.35,137.56,139.81,144.65,145.59,145.59,147.75,152.18,152.56,152.77,151.65,153.33,152.11,150.99,150.15,150.53,150.81,148.43,145.93,146.45,145.56,142.92,145.68,147.46,147.04,145.44,146.45,147.71,149.53,147.1,144.31,144.9,143.2,145.71,145.71,145.55,145.55,145.55,145.55,146.55,142.84,142.01,142.26,139.74,143.43,144.07,144.68,146.05,143.29,145.12,146.54,145.16,144.78,144.39,145.35,148.54,148.05,149.02,148.78,150.66,151.5,151.65,153.23,153.3,151,146.46,144.52,142.87,143.44,140.9,139.86,142.44,141.92,142.03,143.77,145.83,146.8,145.47,143.24,140.75,141.94,143.4,141.69,143.77,143.91,145.51,142.93,143.7,144.6,145.38,145.38,146.32,150.22,150.89,151.5,150.33,150.09,150.42,150.96,150.88,151.92,149.76,150.56,151.59,152.91,153.31,151.96,150.98,150.98,154.93,156.69,156.67,158.59,157.07,157.01,156.27,154.42,153.66,154.56,155.44,151.3,153.02,152.46,150.12,150.06,149.89,149.93,148.87,152.31,153.12,154.9,155.29,150.97,151.29,149.61,149.61,150.27,148.23,147.37,147.37,143.45,144.21,142.05,143.39,140.76,142.28,146.49,147.19,148.22,147.16,147.16,143.28,143.26,142.39,147.02,145.31,147.38,147.93,146.57,145.94,146.4,147.89,148.88,148.41,147.1,149.72,150.22,150.13,150.13,147.62,149.39,151.26,150.42,148.95,153.39,151.76,151.91,152.11,151.58,151.41,151.66,152.59,152.59,154.04,153.49,152.84,152.11,151.79,153.19,150.75,150.98,151.34,150.26,149.65,151.42,151.1,151.71,152.81,152.24,149.39,147.82,144.19,143.21,143.86,142.38,143.31,143.53,142.95,141.61,141.62,141.62,141.62,139.57,140.13,140.96,140.96,142.06,143.52,143.55,141.75,140.14,141.86,145.4,143.3,144.11,146.02,148.16,148.68,148.5,148.61,148.88,148.31,148.41,148.71,149.3,150.3,150.25,149.82,149.7,150.17,148.85,149.8,149.26,150.31,149.32,149.42,149.1,147.1,147.1,148.99,148.83,148.95,149.33,149.24,151.56,153.25,153.64,154.37,155.34,152.74,151.05,147.74,147.78,146.59,148.34,146.24,146.24,149.06,148.81,148.62,149.12,149.34,151.33,150.78,152.18,152.98,153.52,150.95,149.1,149.34,149.97,151.54,152.41,152.81,154.64,154.75,155.53,155.25,155.53,155.02,155.18,155.32,154.22,154.44,156.61,158.05,158.24,158.24,158.24,158.24,157.11,158.7,158.05,158.07,159.49,160.78,161.96,163.32,165.93,167.2,168.71,168.01,166.52,167.16,167.79,169.51,170.02,167.63,169.04,171.08,174.85,176.42,173.2,171.72,175.11,176.02,179.2,181.82,181.73,182.93,181.1,181.2,182.22,180.53,177.91,177.46,176.59,180.15,180.36,180.12,183.18,181.39,180.93,177.86,175.77,174.7,174.77,173.36,175.94,175.79,175.79,176.35,178.53,176.33,175.32,177.47,177.37,177.29,178.5,177.79,180.03,181.68,177.51,174.53,174.71,175.05,175.71,174.78,176.24,176.24,173.99,174.96,172.4,171.64,170.69,171.31,172.89,173.72,175.23,171.63,174.59,174.9,175.48,177.03,177.52,178.76,179.29,180.4,179.05,176.96,176.21,177.88,177.5,180.01,181.99,181.99,180.41,179.22,176.77,175.85,177.35,175.38,175.69,172.98,172.89,172.36,169.53,165.67,168.65,168.21,168.21,172.29,173.32,176.35,175.38,171.82,173.89,173.9,170.58,169.65,168.24,168.58,169.7,166.08,168.19,166.6,167.47,171.51,173.39,173.39,177.51,175.14,174.57,177.18,176.75,176.84,177.44,181.91,181.4,182.27,181.2,181.02,181.55,181.55,182.49,181.52,181.31,180.84,181.74,181.44,180.35,177.88,181.51,178.33,175.34,177.96,178.25,178.69,177.39,178.93,177.79,180.28,182.76,179.86,180.01,180.47,180.75,182.79,182.02,181.61,181.61,181.61,180.66,181.14,181.14,183.24,186.92,190.22,193.08,194.84,193.31,192.54,192.48,195.18,198.34,198.18,196.6,196.66,194.02,195.52,195.73,196.93,195.44,196.23,197.3,196.25,196.03,200.06,200.25,200.25,206.03,204.62,207.09,208.87,208.78,208.2,207.65,212.19,212.19,212.92,212.96,212.79,212.56,216.6,217.68,217.61,217.58,214.91,215.4,210.68,210.56,210.01,210.61,210.07,215.67,217.1,217.1,221.51,221.91,219.33,219.24,221.22,218,219.09,216.01,216.21,214.11,215.85,211.61,213.54,215.85,214.81,214.06,214.5,212.92,208.79,206.02,206.66,201.17,203.18,203.8,208.73,204.21,205.88,205.88,208.43,207.72,207.51,207.51,207.51,210.76,207.33,206.63,207.47,207.2,208.16,208.32,211.22,210.5,212.03,211.37,209.58,212.22,209.74,211.11,210.87,209.25,206.52,208.88,211.24,210.77,208.89,210.05,209.94,211.86,212.39,210.99,210.14,210.65,206.79,208.85,209.33,209.66,209.47,210.6,212.6,215.28,213.51,214.82,215.08,217.49,220.24,222.04,222.04,221.32,225.66,227.03,229.15,223.55,223.55,224,223.04,217.77,217.43,214.91,214.88,212.5,205.52,204.42,208.77,209.08,212.21,206.92,194.89,170.73,188.19,190.43,189.03,190.08,190.08,196.64,197.78,199.32,206.57,202.91,206.57,205.97,207.37,208.21,206.83,207.8,208.25,208.2,209.74,210.03,209.95,201.06,198.94,197.5,196.55,196.24,193.31,199.9,198.53,198.53,196.48,197.44,201.65,204.73,204.73,205.91,205.53,211.25,216.16,205.79,209.77,205.19,209.23,209.68,213.46,211.32,213.17,213.72,214.94,214.94,216.6,212.64,211.17,211.56,211.41,208.47,206.8,207.01,205.76,209.52,211.13,213.16,212.1,206.52,206.52,208.81,214.27,213.73,214.37,214.55,213.7,210.15,209.14,209.72,207.43,208.48,208.14,206.37,207.77,210.46,208.63,206.96,208.12,207.36,209.01,213.01,213.16,213.8,212.15,212.53,213.65,213.68,216.26,214.21,214.14,213.64,212.1,210.64,210.04,212.53,211.86,212.36,214.74,218.61,216.51,216.51,216.51,216.51,213.32,217.54,216.98,214.94,212.69,212.69,208.8,208.64,209.34,208.68,211.13,211.81,215.16,216.86,216.71,214.73,211.75,213.91,214.45,214.76,209.05,210.56,210.74,212.02,210.5,210.58,210.58,211.46,214.16,212.47,212.6,213.12,212.55,209.91,210.45,210.45,207.52,207,207.62,201.65,205.07,202.6,203.07,204.63,200.19,200.96,199.68,199.82,199.66,201.09,202.95,205.39,204.88,204.88,204.48,204.1,205.04,206.38,205.14,201.46,193.3,193.34,193.89,188.52,183.33,168.98,179.16,172.11,187.83,182.27,184.43,185.97,184.09,186.57,188.48,186.04,185.72,189.24,190.16,193.78,194.51,194.51,195.62,197.83,199.88,199.88,199.88,199.61,200.42,203.53,204.3,207.22,206.92,204.9,204.89,203.51,203.68,202.42,200.73,201.67,203.69,204.73,204.72,208.58,206.04,203.36,203.23,204.86,203.81,204.83,206.71,207.38,208.52,207.17,205.33,207.92,209.14,211.03,208.88,208.42,208.15,210.52,211.34,214.83,217.9,219.73,217.01,215.79,215.92,216.06,214.85,215.39,216.11,215.16,214.75,214.15,215.34,215.26,216.55,216.1,216.1,215.86,223.44,227,224.99,222.5,220.74,220.64,222.89,221.42,218.66,220.07,221.4,222.83,226.96,226.96,231.84,234.86,231.46,235.42,237.24,236.33,232.76,231.25,231.37,232.32,230.08,230.76,232.44,231.84,228.96,229.62,227.61,231.09,233.47,236.86,235.86,237.91,240.81,242.96,242.96,243.69,243.08,245.87,244.47,246.9,246.9,247.64,248.32,246.15,244.46,243.85,241.78,243.88,248.4,260.2,260.23,259.06,263.65,260.98,260.98,254.24,258.72,262.01,258.23,266.93,267.64,267.6,263.98,267.55,274.13,272.54,278.45,278.55,284.44,284.44,279.48,272.51,276.15,272.85,276.3,275.93,277.13,278.31,273.4,273.11,264.32,263.42,270.4,263.9,263.9,264.08,268.96,272.26,272.73,267.57,267.57,270.62,276.94,274.02,274.51,274.91,274.63,272.16,275.89,272.27,268.01,268.71,265.94,268.68,273.54,273.6,273.22,273.57,275.43,274.21,273.2,273.2,273.2,281.3,285.02,282,277.42,281.88,281.88,290.62,294.91,293.66,292.72,290.8,287.59,286.41,291.37,292.23,287.01,289.45,289.58,289.67,289.39,285.76,296.97,294.65,292.08,294.44,305.89,312.87,312.87,312.82,309.03,308.29,306.99,310.12,311.88,308.4,308.4,311.09,317.94,318.86,319.39,315.08,305.43,294.4,300,301.86,286.16,294.41,298.63,295.52,292.08,291.71,291.44,299.79,289.66,289.66,279.58,283.58,291.7,290.91,289.66,281.59,277.13,291.65,284.72,288.31,289.88,289.97,305.59,303.35,308.93,306.65,314.11,315.5,323.01,317.35,319.25,322.09,323.38,320.96,324.09,328.54,325.18,325.18,321.74,322.98,322.98,322.98,322.98,341,340.35,338.75,340.51,343.38,340.03,333.27,330.05,328.61,324.56,334.77,343.75,353.62,352.74,352.76,351.1,359.98,363.26,362.17,371.22,366.17,361.38,347.47,355.02,348.31,348.51,358.3,376.19,376.66,379.37,385.61,386.68,392.67,378.75,375.42,392.74,376.43,377.01,380.23,382.47,373.02,378.51,378.47,370.44,362.63,367.65,372.07,364.93,367.65,373.12,362.72,348.1,348.1,359.45,358.82,360.48,350.65,352.39,338.46,333.41,335.76,349.3,346,347.1,359.82,356.47,356.05,363.45,363.45,366.46,370.72,372.92,375.66,366.12,354.53,359.36,358.28,355.63,357.41,359.61,358.9,360.39,359.88,359.36,349.1,348.5,352.87,360.36,354.22,353.54,354.23,347.4,344.58,344.53,346.92,348.07,352.86,352.86,352.86,352.86,355.55,360.16,357.52,355.37,362.28,374.23,370.72,379.61,383.61,380.09,374.7,374.64,374.64,367.83,367.65,349.65,354.52,352.31,347.74,350.71,341.41,340.24,337.51,343.36,347.09,350.91,343.48,342.35,342.35,337.5,331.48,311.7,318.98,328.12,332.4,330.07,331.83,323.79,319.44,320.33,322.61,306.29,306.29,318.27,309.41,312.05,318.63,326.01,327.56,329.71],"S&P500":[null,100,100.58,100.93,102.25,102.47,103.08,102.97,103.64,102.8,103.2,103.02,103.22,103.6,103.34,103.15,103.28,103.28,103.51,102.64,102.61,102.14,102.14,103.01,103.59,103.52,103.88,103.51,103.51,103.8,103.58,103.77,103.77,103.46,103.65,103.27,103.62,103.34,104.02,104.86,104.78,104.69,104.06,103.97,104,104.06,104.81,104.59,104.61,104.69,105.29,105.66,106.22,106.64,107.18,107.08,107.26,107.26,107.91,107.8,107.84,108,108.11,107.83,109.31,108.67,108.72,108.37,108.05,107.8,107.89,108.24,108.28,107.92,108.82,108.64,108.5,108.28,106.94,107.14,107.03,106.94,106.83,107.6,107.72,108.03,107.79,107.61,107.67,107.35,107.55,107.46,107.54,107.38,106.98,106.25,106.25,107.17,106.85,106.67,107.48,107.15,108.31,108.97,108.92,108.98,108.77,108.96,109.09,108.95,109.01,109.46,109.46,109.35,109.47,109.24,109.08,109.6,109.52,107.53,107.93,108.66,109.22,109.42,109.69,110.18,110.21,110.21,110.08,110.03,110.86,111.27,111.14,110.83,111,111.03,110.94,110.83,111.33,111.22,110.97,111,111.93,111.18,111.12,111.07,111.24,111.27,110.38,111.35,110.39,110.56,110.82,110.82,110.98,109.94,110.64,110.74,110.66,111.46,111.67,112.2,112.19,112.26,112.86,112.84,112.8,112.68,113.01,113.04,112.93,112.78,112.7,112.97,113.03,112.78,113,113.18,112.91,112.87,111.23,111.38,112.5,112.44,112.6,110.86,110.66,110.79,111.89,111.5,111.27,111.46,111.51,111.6,112.12,112.76,112.98,112.98,112.13,112.48,112.46,112.29,113.51,113.89,113.98,113.85,114.06,114.23,114.36,114.43,114.08,114.15,113.9,113.91,114.37,114.51,114.94,115.38,115.63,115.78,116.43,116.3,116.09,116.36,116.57,116.38,116.48,116.68,116.76,116.85,116.89,117.48,117.02,117.21,116.66,116.81,117.75,117.38,117.49,117.67,117.7,118.06,118.21,118.19,118.36,117.91,117.81,117.92,117.65,117,117.96,117.65,117.8,118.57,118.48,118.48,118.73,118.68,119.85,119.81,120.79,120.54,120.42,119.96,119.95,120.3,120.97,121.35,121.54,121.48,120.99,122.07,122.73,122.33,122.23,122.47,122.42,122.42,122.29,122.39,122.61,121.97,122.99,123.77,124.27,125.15,125.35,125.52,125.38,126.26,127.11,127.11,126.66,127.86,127.65,128.21,129.24,129.53,129.45,129.53,131.06,130.18,128.76,128.83,128.74,126.01,120.85,122.96,122.34,117.75,119.51,121.17,121.49,123.12,124.6,124.65,124.65,123.92,123.24,123.36,125.34,126.81,125.2,123.81,122.16,122.78,124.13,124.46,124.4,124.96,127.13,126.97,126.16,125.44,125.34,125.55,123.77,123.95,123.72,120.61,118.08,121.29,119.19,118.84,120.48,120.48,117.79,119.28,120.65,121.48,118.82,119.22,121.21,120.54,121.54,121.18,122.17,123.47,123.57,122.86,121.82,121.82,120.19,120.41,121.67,121.81,120.81,121.12,120.24,119.97,121.51,121.93,121.9,123.08,124.23,124.44,124.55,123.7,124.2,124.1,123.77,124.68,124.29,124.7,124.44,124.15,124.15,122.72,124.27,123.42,124.76,125.32,125.4,126.48,126.39,126.78,126.92,127.14,126.63,126.94,126.81,126.54,126.03,126.25,125.45,125.68,123.96,124.23,123.16,123.92,124.02,124.4,123.78,123.78,124.85,125.91,127.02,127.46,126.55,127.66,127.8,127.67,128.18,128.45,127.94,127.82,128.06,128.67,129.84,129.45,128.6,127.86,128.48,128.35,128.98,129.58,130.04,130.41,130.37,130.18,129.26,128.74,129.56,128.58,129.6,130.03,130.34,130.61,130.56,130.34,131.15,132.15,132.19,132.94,132.35,132.37,132.37,132.15,131.78,131.3,131.01,131.26,131.75,131.8,132.49,132.53,131.79,132.5,132.66,133.71,133.66,133.19,133.01,132.57,132.94,132.94,133.42,133.37,133.47,132.38,131.64,131.59,131.41,127.09,124.47,126.24,125.5,128.19,128.16,126.32,126.27,125.73,125.03,121.18,123.43,121.29,120.5,122.39,123.71,125.02,124.23,124.93,125.71,128.37,128.05,126.87,124.37,124.19,123.25,124.56,124.83,122.76,120.53,120.89,120.89,120.1,121.97,122.36,125.18,124.9,125.92,127.3,123.18,123.18,122.99,120.13,120.34,120.29,120.95,120.92,118.61,116.15,116.16,114.37,112.57,110.25,107.26,107.26,112.58,113.54,113.4,114.37,114.51,111.68,115.51,116.32,117.45,117.93,118.46,118.45,117.82,119.09,119.35,120.26,121.84,121.84,120.12,120.38,120.55,121.57,120.62,120.44,122.31,123.37,123.48,124.31,124.9,124.62,123.45,123.54,123.63,125.22,125.6,125.26,126.63,126.63,126.82,127.04,126.59,127.41,127.56,127.46,127.39,127.03,127.91,127.41,127.27,126.44,125.41,125.14,126.98,127.35,128.24,128.13,128.77,129.24,129.23,128.85,130.24,127.77,127.67,128.58,127.99,128.44,129.31,130.81,130.81,131.09,131.36,131.97,132.11,131.31,131.76,131.77,132.64,132.56,132.62,132.32,132.53,132.53,132.67,133.84,133.55,133.5,134.12,134.27,134.39,133.38,133.1,134.38,133.78,131.57,131.36,130.97,131.45,128.28,129.31,130.07,131.22,130.46,129.58,130.68,130.31,128.75,128.93,128.93,127.85,126.97,127.23,125.55,125.21,127.89,128.93,129.72,131.09,131.7,131.65,131.38,131.92,131.71,131.83,133.11,133.51,134.77,134.6,134.37,133.1,132.93,133.44,134.21,135.24,135.63,136.67,136.67,136.43,135.77,135.94,136.55,136.86,137.49,137.52,137.05,136.15,136.64,135.8,136.18,137.11,137.76,137.03,138.04,137.82,137.47,135.97,134.75,133.76,129.78,131.47,131.57,134.04,133.15,131.51,133.5,129.59,129.91,131.79,133.38,132.33,133.42,133.35,129.89,131.32,130.9,131.75,133.42,133.51,133.51,132.59,134.03,135.77,135.89,135.88,135.92,136.91,137.3,137.2,136.77,137.12,137.17,137.17,136.5,136.49,135.34,136.17,135.84,135.12,135.8,134.14,131.74,132.79,134.68,134.07,131.99,133.19,134.04,135.51,135.32,136.67,136.39,136.77,136.23,137.17,136.68,137.07,137.33,137.89,138.66,138.55,139,138.58,139.92,140.44,140.27,140.37,140.75,141.11,140.83,141.05,141.15,141.27,142.36,142.43,142.35,141.81,141.59,141.9,142.96,143.28,143.87,143.87,143.3,142.06,141.12,142.01,142.22,143.52,143.07,142.91,143.33,144.55,144.57,145.6,145.65,145.58,146.23,146.96,147.08,147.06,147.06,147.81,147.81,146.96,147.39,148.63,147.58,148.1,147.68,148.41,149.4,148.97,150.01,149.78,150.06,151.32,151.9,151.9,151.5,151.54,151.72,150.34,147.98,149.47,149.34,149.81,147.15,148.22,150.44,152.13,152.64,151.82,152.93,153.19,154.18,153.92,154.21,154.21,153.76,154.48,153.89,152.27,147.17,142.71,142.17,135.9,134.78,140.98,137.02,142.8,137.96,135.6,125.3,131.49,125.07,113.17,123.68,108.86,115.39,109.4,109.92,105.15,102.07,111.65,112.94,119.99,115.95,119.83,117.91,112.71,115.28,113.54,121.52,121.33,125.46,127.28,127.28,125.99,129.84,126.98,127.72,131.14,128.8,124.85,127.71,127.64,129.42,131.32,130.63,134.1,132.87,129.14,129.69,130.86,129.95,131.44,133.66,133.68,130.94,128.65,130.14,130.65,134.76,133.35,135.57,134.52,134.83,134.83,136.49,138.51,138.22,138.89,139.41,140.55,142.47,141.99,145.71,147.47,146.32,145.54,136.96,138.75,139.9,142.56,142.04,142.13,141.32,142.24,142.85,139.16,140.69,137.28,139.29,141.44,142.15,142.8,142.8,145.06,143.49,144.62,143.8,145.31,143.95,145.88,147.2,146.7,147.12,148.35,148.6,149.46,147.62,146.7,147.79,146.83,148.65,148.1,149.23,150.3,150.85,151.82,152.79,152.89,153.31,152.09,154.22,153.9,153.87,154.29,154.65,153.97,154.45,154.98,156.54,157.1,158.7,158.97,160.04,159.69,160.89,163.36,157.62,156.34,156.34,152,155.07,152.34,152.42,154.36,155.17,154.45,153.15,151.44,149.69,151.26,147.67,148.11,150.48,152.9,152.17,153.43,154.24,152.76,155.51,153.33,156,157.25,158.63,161.24,160.22,159.16,158.92,158.94,156.34,157.08,156.74,157.55,158.1,155.16,154.69,149.23,151.01,149.18,151.02,153.71,157.09,160.15,160.11,161.98,161.75,162.99,161.36,163.56,165.46,164.67,162.77,163.41,162.3,163.21,165.85,165.59,165.59,165.99,165.22,167.09,167.39,167.28,168.76,168.43,168.9,167.56,167.34,167.13,166.4,168.55,168.85,169.83,169.23,168.57,168.22,168.34,168.94,168.94,170.41,170.03,170.26,171.36,168.83,170.02,171,173.53,174.49,173.34,173.42,173.81,173.16,171.91,171.91,173.31,175.73,175.78,175.25,175.89,175.63,171.12,172.79,169.45,172.17,174.56,174.74,176.63,177.32,178.64,178.44,178.37,178.67,179.51,179.51,179.41,179.35,178.56,178.23,176.85,177.07,179.08,174.7,173.87,178.01,176.57,174.26,171.92,175.27,174.34,176.8,177.87,179.72,179.9,181.07,180.78,181.31,178.63,178.52,179.78,178.4,177.43,178.36,181.32,181.17,180.59,181.25,183.39,183.39,186.04,185.86,186.13,186.92,188.36,188.33,188.95,188.17,190.26,190.95,189.93,188.64,190.4,188.64,190.71,191.05,191,190.84,192.13,190.75,191.28,190,190.13,191.68,193.1,191.08,189.42,185.36,187.62,190.42,189.94,188.32,187.76,189.75,189.6,191.48,191.07,191.43,191.65,191.8,191.8,191.7,191.98,191.28,192.97,192.82,192.85,192.5,193.4,193.77,194.13,193.74,192.69,192.61,190.08,192.74,193.73,193.52,194.64,195.29,195.74,195.8,196.06,197.08,198.56,198.56,198.16,198.82,197.12,199.35,200.03,199.33,199.56,198.91,197.41,194.28,197.22,198.85,199.25,201.27,201.75,200.8,200.76,201.61,200.52,200.15,201.79,200.86,202.06,202.4,202.21,202.41,202.67,203.51,203.84,204.37,202.93,200.75,201,202.64,204.36,204.67,205.12,203.93,205.72,206.61,206.33,206.4,206.98,206.91,206.91,206.21,205.94,204.99,203.41,203.87,202.7,204.42,204.1,202.24,198.81,198.64,200.54,202.97,203.27,202.7,198.57,198.89,196.52,198.77,196.19,198.26,199.07,200.72,200.34,198.96,198.48,199.08,202.48,203.99,204.68,206.19,206.95,207.57,207.35,208.33,208.71,207.65,209.7,210.1,210.48,211.26,212.62,213.51,214.31,214.5,213.75,211.99,212.11,213.64,213.64,214.46,213.9,214.63,214.33,213.64,214,214.49,214.49,209.61,212.38,208.35,205.89,208.81,207.05,209.48,213.82,214.48,212.94,214.97,213.01,211.41,214.87,212.99,210.8,208.4,212.1,214.26,215.6,215.6,218.58,218.36,218.67,218.01,217.44,218.83,218.69,214.45,214.24,213.37,213.07,215.02,215.62,212.55,212.73,212.73,208.81,206.79,204.51,200.64,201.2,198.75,198.45,197.38,202.19,206.01,207.42,209.37,204.27,205.32,204.56,206.28,209.27,205.48,201.58,200.81,203.98,204.16,199.83,198.4,198.4,196.39,192.77,195.66,200.03,199.55,196.46,200.12,199.07,197.49,191.66,190.27,195.16,194.33,191.81,190.38,194.46,198.81,201.27,203.61,203.53,205.83,203.3,206.22,207.26,208.74,211.3,209.97,206.68,207.39,209.07,206.44,204.44,205.31,204.76,201.31,200.62,202.86,200.4,200.4,200.36,203.57,203.45,200.45,194.88,196,190.48,190.88,195.6,188.5,189.57,190.49,196.18,189.19,188.11,182.09,182.53,179.53,179.3,183.58,182.85,186.54,179,177.96,177.99,181.29,179.82,181.52,185.12,189.71,189.71,188.51,187.1,190.55,187.44,188.03,189.82,187.77,183.3,177.96,171.06,170.42,172.9,167.28,167.65,167.65,171.76,171.53,173.17,178.46,177.93,174.34,174.22,172.69,174.52,174.52,174.79,175.42,178.04,177.9,175.84,174.22,173.44,172.92,176.24,174.77,179.6,180.66,182.44,180.74,180.97,178.88,183.56,185.79,188.43,187.9,186.65,189.56,189.42,189.11,188.88,188.07,192.08,191.94,195.27,196.04,196.41,194.99,195.43,192.91,188.78,188.36,188.91,191.57,185.12,183.88,181.85,180.43,180.97,179.03,179.03,178.3,181.57,182.77,185.56,187.52,179.42,180.02,177.99,176.71,177.92,175.91,172.9,171.45,168.49,166.75,166.39,169.67,166.08,163.58,167.82,172.95,172.6,170.83,166.05,164.8,163.73,163.19,167.43,163.46,167.79,169.71,168.58,167.24,171.21,173.24,176.06,174.76,173.69,177.97,176.65,175.92,171.52,169.71,172.02,173.67,174.64,171.02,180.5,182.16,180.54,182.11,180.61,180.05,180.9,180.2,182.65,183.73,183.73,183.68,180.84,180.55,186.14,185.98,185.76,182.43,179.81,179.47,180.82,179.49,182.06,183.38,182.27,177.73,175.75,174.17,174.35,176.94,174.38,175.41,175.41,174.7,172.6,175.61,175.16,175.16,174.46,175.78,173.73,177.7,177.56,178.8,181.1,181.72,182.44,182.44,182.07,179.24,177.87,181.24,183.39,183.26,183.23,185.24,185.7,183.3,185.98,187.92,190.69,188.71,187.55,189.97,187.86,186.2,186.61,188.75,188.7,189.22,186.61,186.09,186.09,182.36,182.08,183.05,181.12,181.68,181.12,180.27,181.64,184.57,184.69,181.86,182.12,178.76,176.17,175.91,178.8,177.56,180.67,178.68,180.28,182.62,179.61,180.15,181.16,181.46,181.18,183.75,184.8,187.47,188.17,187.08,186.61,187.28,187.28,187.46,187.46,186.68,189.16,188.77,189.39,189.55,189.54,188.41,188.58,188.74,185.75,185.04,188.66,190.22,190.14,187.94,186.63,185.28,188.7,188.79,187.92,188.77,188.45,188.15,188.7,187.5,189.73,191.52,191.24,191.27,189.13,187.74,189.39,191.86,191.86,191.86,190.69,192.57,195.37,194.98,195.44,194.69,195.9,196.12,197.95,199.32,199.48,201.91,201.17,201.17,200.22,199.17,199.91,198.38,197.49,199.75,199.68,200.57,203.03,203.27,203.27,202.87,201.26,200.69,201.17,202.53,204.03,205.75,205.54,206.34,207.8,208.29,206.89,206.95,207.79,208.37,208.34,207,209.05,209.36,208.8,205.91,205.38,204.29,206.14,205.27,203.82,203.87,203.66,204.83,202.46,200.93,199.38,199.35,200.72,200.17,202.38,199.65,201,202.25,205.19,205.98,205.65,206.02,206.02,205.15,203.72,203.07,203.36,204.72,203.56,203.81,205.53,203.03,203.18,202.74,200.83,197.54,197.09,197.88,194.96,195.01,196.16,195.63,195.64,192.95,194.52,194.26,196.56,197.8,198.83,199.68,198.44,197.44,199.53,199.51,196.84,195.17,192.71,192.39,193.79,191.01,188.75,187.84,190.1,191.33,193.34,196.98,198.83,199.18,199.75,199.95,198.33,201.43,201.26,205.1,205.43,205.67,205.94,207.46,207.04,207.88,207.88,208,207.6,207.8,207.6,208.39,209.61,208.48,208.36,207.55,209.2,210.06,210.88,211.85,214.74,215.31,215.3,216.27,217.54,214.35,216.55,216.91,216.91,217.83,218.14,218.22,217.61,216.37,214.64,213.9,214.3,217.32,217,218.23,218.08,218.25,218.25,217.43,216.21,218.11,220.8,221.28,221.93,222.11,223.28,223.13,224.82,224.68,221.07,223.83,226.22,225.5,226.02,227.88,228.01,229.32,229.1,225.97,228.14,229.46,228.36,228.36,226.99,227.28,232.08,232.16,231.28,231.67,231.29,232.5,234.36,234.08,231.7,232.89,235.29,233.75,233.49,236.1,235.65,234.97,233.45,234.92,236.25,238.35,239.13,238.79,238.06,237.4,239.44,239.71,239.71,239.23,237.5,237.76,234.82,237.43,237.34,237.68,235.44,237.19,233.74,230.93,230.45,229.12,228.61,226.61,228.59,231.33,231.38,230.32,232.67,233.41,229.74,228.95,231.04,233.94,236.35,236.67,236.67,237.87,238.27,238.21,239.36,242.17,241.66,241.94,242.16,242.77,242.11,240.33,242.01,242.01,242.07,240.29,238.85,240.77,241.04,241.4,244.26,244.21,243.94,244.57,245.23,247.32,247.9,247.8,249.7,250.33,250.33,249.69,249.3,248.54,249.52,249.91,250.14,249.12,249.78,251.33,252.61,252.61,253.98,254.24,254.43,257.03,254.77,256.18,256.9,258.55,254.95,252.95,251.15,253.86,253.46,247.59,246.32,249.05,249.25,248.02,251.94,248.49,243.92,236.61,239.06,237.21,242.67,243.81,243.82,247.93,248.87,252.89,253.39,255.86,255.35,256.43,254.14,257.06,256.25,256.66,255.12,255.11,257.69,257.69,252.24,251.83,251.07,246.74,249.6,250.71,253.39,255.29,256.67,256.99,257.06,256.31,260.66,260.16,260.89,261.54,261.06,262.11,261.78,262.89,260.44,260.48,260.04,262.37,259.86,262.38,264.24,263.69,265.29,267.34,265.3,266.54,266.5,267.55,267.07,266.94,264.49,265.05,264.98,265.68,266.11,265.23,260.29,261.36,260.62,263.82,270.49,272.5,273.53,273.79,273,273.06,271.41,267.83,268.88,269.94,269.95,271.39,272.33,273.15,274.72,273.67,273.67,275.21,275.88,276,277.67,277.16,277.85,276.14,275.32,277.57,276.07,276.06,277.11,276.04,267.9,267.66,270.57,272.55,275.56,275.56,275.44,272.4,269.48,268.33,267.73,271.1,272.61,269.58,270,270,265.84,266.26,266.56,271.44,270.87,273.58,273.58,275.98,277.67,279.14,278.35,274.29,276.82,275.52,276.98,275.58,273.48,275.46,276.53,277.54,274.91,276.76,276.85,276.1,278.98,278.96,278.96,279.64,280.31,279.09,274.33,272.96,271.69,271.72,267.41,271.65,266.87,263.61,266.55,261.8,263.25,256.14,254.21,255.45,251.9,257.26,258.91,256.15,258.92,258.35,258.56,263.13,263.54,260.6,259.74,254.61,256.02,256.99,258.72,246.2,231.49,230.95,227.32,248.95,240.34,244.68,246.63,246.2,240.69,241,241,235.32,241.24,245.25,250.22,252.07,252.23,253.69,254.07,255.67,259.43,257.78,255.8,256.91,258.4,258.21,266.62,268.55,268.83,269.94,271.83,272.07,271.01,266.64,266.52,264.73,264.73,270.15,268.64,269.72,269.7,270.81,272.38,272.4,270.96,273.75,274,275.5,274.74,275.79,272.68,275.24,272.94,272.86,272.86,272.26,274.88,277.93,277.93,280.16,281.62,283.08,282.76,284.1,286.47,286.47,284.22,284.02,285.74,286.52,285.58,285.98,284.85,285.76,287.29,287.27,287.67,287.85,290.1,290.31,291.46,291.51,290.65,290.28,289.21,284.59,288.78,287.38,289.47,289.24,291.5,290.77,294.07,295.01,295.1,294.25,294.22,292.5,291.78,290.62,295.03,293.77,294.99,295.69,296.62,294.73,294.73,292.69,294.18,296.63,295.7,296.32,297.11,298,300.53,300.39,301.8,301.41,301.12,302.56,304.04,305.38,303.7,302.83,301.32,303.1,303.89,305.14,306.17,306.36,306.38,307.5,306.33,308.11,307.27,298.94,303.6,303.12,304.34,302.43,304.02,307.27,307.28,305.64,307.42,309.85,313.65,314.37,314.36,311.25,312.06,312.6,308.93,310.06,306.59,306.98,311.71,312.35,312.55,307.37,307.22,304.41,301.89,303.03,298.31,301.24,305.9,308.67,310.8,310.8,312.47,310.8,311.57,312.49,312.83,313.44,312.35,312.07,314.18,314.83,311.48,310.98,310.24,306.64,309.07,311.8,313.81,315.23,316.25,316.25,316.15,315.05,314.62,312.3,312.89,314.88,316.83,315.74,315.77,317.81,318.31,317.7,316,316.82,316.61,316.61,310.08,313.68,315.4,315.5,317.08,318.37,318.35,317.94,316.57,318.28,315.6,314,310.15,316.26,317.75,316.7,316.68,311.72,311.88,311.88,312.2,313.94,313.05,315.22,311.95,314.34,316.89,315.19,313.82,313.95,310.98,313.4,311.63,307.49,310.04,309.38,309.12,304.41,302.57,305.64,306.4,302.23,301.4,296.84,300.23,299.11,300.73,295.5,290.56,289.41,297.84,299.98,300.31,300.31,301.64,301.87,309.44,311.35,311,314.16,317.86,320.4,321.23,325.1,324.33,322.27,325.64,324.3,326.88,327.28,325.68,325.55,328.89,329.85,328.51,331.18,336.01,334.73,337.55,338.18,337.64,339.62,342.22,337.99,337.74,335.48,339.1,339.68,340.95,340.95,343.03,343.09,345.06,345.81,346.72,347.17,344.61,346.01,336.86,337.86,336.99,331.53,337.34,339.03,344.64,342.68,338.52,342.19,342.19,340.92,336.02,335.69,335.66,335.5,339.44,342.13,341.4,341.4,341.4,343.87,342.34,341.37,344.15,345.6,342.86,344.15,345.46,343.7,340.23,339.57,342.58,342.11,337.98,338.15,338.2,338.91,333.77,339.32,341.69,346.75,352.95,352.36,351.74,353.92,353.71,352.57,353.5,355.8,355.2,353.34,350.91,351.65,348.6,350.12,349.13,350.25,350.18,352.7,351.82,350.65,348.16,349.76,353.46,352.13,352.13,350.08,348.38,346.34,349.32,347.63,346.07,344.52,348.45,349.03,354.24,354.23,351.56,351.47,353.27,350.54,349.96,349.07,349.75,352.32,354.66,356.71,355.93,354.27,356.37,356.18,356.1,352.15,353.3,349.43,350.86,351.86,353.89,349.62,347.8,350.23,352.32,353.29,352.22,345.81,344.05,345.31,350.77,335.49,336.54,344.44,343.12,347.61,346.38,344.97,338.36,334.89,334.11,327.37,315.26,330.17,328.52,327.69,327.69,332.92,335.08,337.79,337.79],"SK하이닉스":[null,100,100,101.8,101.91,104.17,102.48,102.03,101.24,103.27,102.7,104.5,101.69,101.69,101.35,102.48,104.28,102.82,102.82,102.14,100.68,100.68,103.15,106.42,104.73,105.74,108.11,111.6,112.05,116.22,113.96,113.29,111.04,111.04,110.02,111.71,110.7,114.41,116.22,116.44,120.05,120.05,120.05,120.95,121.62,118.92,120.95,120.95,120.05,122.97,118.69,112.61,114.19,109.12,107.88,111.71,113.51,112.39,114.64,113.96,113.06,106.98,103.6,105.18,105.18,107.43,106.08,111.15,109.91,108.11,108.11,110.81,114.86,113.29,109.91,110.7,105.29,107.21,107.09,109.57,109.12,111.49,114.19,114.41,115.54,114.64,113.74,116.67,114.86,113.29,111.26,112.16,110.36,110.02,110.36,112.05,112.16,110.81,113.06,112.27,115.77,117.12,118.02,118.02,120.95,120.72,121.62,121.62,124.77,124.77,125.9,125.9,128.15,128.15,125.23,127.03,124.55,125.23,124.55,123.2,125.45,122.07,126.13,124.1,125.68,125.68,128.6,130.41,129.28,128.38,127.03,128.6,126.35,126.35,127.25,127.7,131.31,129.5,132.43,133.56,136.49,136.26,141.44,144.14,145.95,146.4,146.4,152.03,155.86,151.35,154.28,151.8,149.32,148.2,153.15,153.38,150,151.58,155.41,155.18,159.01,160.14,160.36,159.46,159.91,160.59,160.36,164.41,158.56,150.45,154.05,145.5,148.65,147.52,153.15,147.52,144.14,144.37,149.32,144.59,145.05,138.29,146.62,146.62,148.87,149.55,150.9,151.35,153.6,153.15,153.38,154.05,152.93,152.25,154.28,154.5,154.73,153.38,157.43,161.49,160.81,163.51,166.22,168.24,170.5,172.97,173.87,179.5,178.38,181.76,187.16,187.16,194.37,194.37,185.59,187.39,186.71,186.71,186.71,186.71,186.71,186.71,186.71,199.77,200.68,199.32,193.92,189.64,188.06,182.21,177.93,182.88,190.77,184.23,184.01,177.25,176.58,179.73,185.14,192.12,187.84,190.09,188.06,185.59,187.39,185.59,184.68,185.36,187.84,184.68,185.81,186.94,184.91,191.44,195.5,190.77,191.67,187.16,186.04,185.59,172.97,174.32,178.15,175.45,174.55,171.17,177.25,177.25,175.23,172.97,171.17,170.5,173.87,180.63,180.63,173.42,172.75,172.75,166.67,169.14,172.3,172.3,172.52,175,173.65,178.6,176.13,173.2,164.19,163.51,167.57,163.74,167.57,166.89,169.37,165.09,160.14,160.59,163.06,170.72,170.05,169.59,164.64,165.54,167.57,162.61,158.11,158.11,160.14,166.44,165.32,167.79,175,174.77,174.77,174.77,172.3,170.05,173.2,170.95,174.1,174.55,177.25,172.97,172.97,174.32,176.35,185.59,186.26,188.06,187.61,191.22,202.7,204.28,201.8,202.25,202.48,201.8,199.1,199.55,187.16,189.19,183.33,180.86,180.86,183.11,183.11,184.23,181.08,186.71,180.86,181.53,181.08,182.88,189.19,189.64,189.19,186.49,190.54,197.97,190.09,190.09,184.91,185.59,194.82,196.17,190.32,190.32,187.16,186.71,186.94,186.94,188.06,187.84,193.24,193.92,192.34,190.54,195.95,195.27,197.97,200.68,200.68,214.64,213.06,214.41,212.84,213.51,213.96,210.36,205.86,202.25,204.95,204.95,204.73,199.1,200.9,199.1,199.1,194.37,195.95,189.19,189.41,197.75,199.32,201.58,190.99,189.86,191.89,188.06,193.02,188.51,193.92,191.44,194.14,192.12,197.3,196.62,195.5,192.79,200,201.13,199.55,201.13,203.38,197.97,184.01,188.29,181.31,187.16,193.92,193.47,194.37,192.79,187.39,187.61,178.83,181.76,179.73,175.68,169.14,169.82,170.95,170.95,168.24,167.79,168.24,176.58,179.73,182.66,184.23,188.06,185.59,186.49,186.26,186.94,181.53,182.88,180.18,177.48,170.95,172.3,172.52,169.14,167.79,175,173.87,175.68,177.48,178.15,172.75,172.75,172.75,172.75,168.92,164.64,165.99,161.49,161.49,157.66,158.33,160.36,160.36,158.33,155.41,163.06,158.33,156.98,158.56,154.73,159.46,157.66,155.63,150.23,145.72,150.9,150.45,153.6,153.6,153.83,163.51,158.78,157.88,159.46,164.19,164.19,167.79,161.94,158.56,161.71,157.88,157.21,152.03,153.38,156.08,156.08,159.68,159.46,161.94,161.04,156.76,158.78,155.41,153.6,148.65,150.45,147.52,146.17,149.1,147.52,139.19,140.09,137.61,135.81,131.98,135.14,136.04,136.04,135.36,138.74,136.26,136.26,136.49,129.95,131.31,132.21,133.33,143.24,147.07,146.62,139.86,144.14,145.95,146.17,145.5,150.9,150,150.45,158.78,168.02,161.71,165.32,170.95,166.44,170.95,170.95,170.95,170.95,172.75,165.54,166.89,170.95,171.62,174.32,166.22,168.24,165.99,170.5,172.75,172.75,169.82,169.37,165.99,157.66,157.66,157.88,156.98,153.38,153.38,150.23,150,152.48,150.45,151.58,153.38,152.7,153.15,158.78,170.95,171.4,164.19,163.74,165.32,162.84,167.12,172.52,172.07,179.95,176.58,177.93,175.45,175.23,177.03,176.58,175.9,179.5,181.08,180.63,178.38,184.23,181.31,182.43,176.8,180.63,177.03,180.18,177.93,177.93,181.76,181.08,181.08,179.95,180.86,171.17,167.57,165.54,168.02,167.79,161.94,161.26,159.68,158.33,155.18,153.15,152.25,150.68,148.42,148.87,148.42,147.07,150,146.62,146.62,146.62,147.3,150.45,151.35,147.97,143.02,142.12,143.47,142.79,151.35,151.58,148.42,150.68,150.23,155.18,158.11,156.53,157.66,160.81,155.63,158.11,154.05,151.8,157.21,164.19,170.05,168.24,171.62,171.4,168.02,168.24,172.97,176.58,177.48,174.77,178.38,179.73,173.42,177.7,173.2,175,171.4,169.82,162.16,165.09,162.84,165.09,167.79,167.79,173.2,173.2,172.07,169.14,172.07,170.72,166.22,167.57,161.71,164.41,165.09,165.09,174.32,174.77,173.42,180.18,186.94,184.46,189.86,187.16,186.04,186.04,186.04,179.05,178.83,180.63,186.26,185.14,186.49,187.84,184.46,187.61,183.33,185.14,184.68,179.05,179.05,180.86,180.86,182.21,182.21,177.93,180.18,181.31,182.88,185.59,182.43,174.32,174.55,178.15,175,180.18,186.71,186.71,186.94,183.56,184.68,187.16,190.77,191.67,188.06,188.29,185.36,183.11,187.39,187.84,187.84,191.89,192.57,192.12,186.26,182.21,184.01,184.01,185.36,186.26,186.49,182.21,181.31,177.25,175,177.48,181.53,181.76,181.76,181.53,187.84,197.97,199.55,209.01,209.46,210.81,213.96,213.06,211.26,211.26,213.51,216.22,211.94,211.94,213.29,212.84,212.39,211.71,219.37,222.97,222.75,226.35,226.35,221.17,223.42,222.97,225,223.65,227.48,222.3,222.3,222.3,216.89,220.5,211.71,210.59,213.29,218.69,220.05,226.35,223.65,222.52,224.77,225.23,229.73,235.36,236.49,229.73,233.11,234.23,231.98,224.1,220.72,213.06,209.01,197.97,207.43,209.01,212.39,213.74,208.56,208.56,200.68,192.57,186.49,185.81,181.53,181.08,164.64,155.41,168.47,156.31,177.25,190.32,181.76,187.61,188.51,187.61,176.58,180.18,179.28,187.16,193.24,190.32,191.44,189.41,183.33,185.36,185.36,183.11,189.41,184.68,183.11,188.96,186.04,183.33,186.04,187.84,188.51,188.51,188.51,182.43,182.43,185.59,185.59,191.44,190.32,193.02,188.29,181.53,184.46,182.66,186.26,189.41,187.84,183.11,183.33,184.46,183.33,188.96,183.56,188.29,187.61,199.77,197.52,203.6,204.95,202.25,204.5,199.32,191.89,184.68,192.34,195.5,194.14,192.34,191.22,189.41,193.69,189.86,190.54,188.29,191.67,192.12,190.09,192.34,193.69,190.99,188.51,186.94,186.49,186.94,186.71,186.94,186.26,186.71,185.14,189.41,187.39,185.59,188.51,186.49,187.16,187.39,192.12,186.49,184.23,183.78,181.76,182.66,181.53,183.33,183.11,182.43,181.76,180.63,180.63,175.9,168.92,161.71,167.79,170.05,173.42,177.48,178.15,175.23,169.14,169.37,170.05,177.25,177.25,176.58,178.83,174.1,172.52,176.58,180.18,184.46,183.56,185.14,188.51,190.32,183.11,188.29,189.86,186.71,185.81,189.19,189.19,189.19,189.19,187.39,186.94,187.84,186.71,186.71,192.57,198.65,194.82,196.17,192.12,195.27,191.89,188.74,187.61,188.96,187.39,186.04,186.71,184.01,179.95,179.28,183.33,187.39,193.92,194.37,193.69,194.82,195.95,198.42,202.03,220.72,220.95,220.72,221.17,218.02,225.23,222.07,218.92,223.87,222.52,219.59,226.35,245.5,251.13,259.01,265.77,259.01,271.4,262.39,260.14,263.51,264.64,264.64,269.14,266.89,261.26,253.38,261.26,265.77,265.77,260.14,261.26,266.89,266.89,283.78,293.92,295.05,302.93,310.81,299.55,290.54,299.55,293.92,287.16,292.79,293.92,293.92,296.17,289.41,304.05,290.54,289.41,277.03,275.9,281.53,292.79,292.79,281.53,287.16,281.53,282.66,283.78,283.78,283.78,297.3,298.42,292.79,283.78,299.55,307.43,311.94,306.31,334.46,318.69,318.69,325.45,331.08,319.82,315.32,305.18,307.43,299.55,308.56,315.32,307.43,316.44,315.32,319.82,310.81,310.81,304.05,300.68,299.55,304.05,297.3,302.93,298.42,316.44,317.57,322.07,322.07,323.2,324.32,315.32,309.68,314.19,308.56,309.68,309.68,310.81,311.94,298.42,299.55,298.42,296.17,304.05,292.79,292.79,288.29,296.17,297.3,297.3,290.54,291.67,292.79,277.03,269.14,264.64,266.89,264.64,272.52,272.52,275.9,275.9,269.14,277.03,277.03,282.66,281.53,286.04,289.41,283.78,290.54,289.41,289.41,287.16,275.9,277.03,288.29,286.04,289.41,291.67,284.91,280.41,274.77,274.77,279.28,283.78,289.41,283.78,281.53,287.16,280.41,275.9,277.03,281.53,278.15,273.65,269.14,270.27,277.03,278.15,278.15,273.65,268.02,266.89,263.51,269.14,266.89,263.51,261.26,256.76,256.76,253.38,261.26,270.27,272.52,270.27,265.77,261.26,253.38,237.61,226.35,228.6,228.6,228.6,234.23,230.86,230.86,231.98,236.49,233.11,234.23,233.11,233.11,239.86,243.24,239.86,240.99,238.74,235.36,238.74,231.98,236.49,239.86,242.12,242.12,234.23,240.99,240.99,240.99,240.99,237.61,234.23,235.36,233.11,225.23,231.98,225.23,225.23,220.5,217.34,215.54,211.71,211.71,206.08,207.21,211.26,221.62,218.69,220.05,220.5,216.89,221.85,225.23,229.73,228.6,239.86,231.98,239.86,242.12,237.61,238.74,240.99,242.12,245.5,244.37,242.12,239.86,250,252.25,248.87,247.75,251.13,269.14,268.02,269.14,264.64,260.14,261.26,256.76,262.39,270.27,265.77,266.89,273.65,270.27,278.15,271.4,273.65,272.52,278.15,279.28,274.77,271.4,280.41,286.04,287.16,288.29,283.78,287.16,286.04,295.05,295.05,295.05,289.41,282.66,281.53,286.04,280.41,288.29,289.41,291.67,289.41,286.04,284.91,286.04,281.53,268.02,268.02,265.77,265.77,255.63,271.4,271.4,271.4,271.4,279.28,280.41,277.03,277.03,277.03,291.67,297.3,298.42,286.04,293.92,299.55,296.17,296.17,296.17,296.17,275.9,277.03,277.03,277.03,281.53,290.54,290.54,269.14,265.77,265.77,265.77,265.77,261.26,261.26,261.26,261.26,279.28,279.28,278.15,278.15,271.4,265.77,265.77,270.27,272.52,265.77,261.26,263.51,262.39,254.5,255.63,252.25,251.13,250,254.5,247.75,243.24,245.5,253.38,253.38,254.5,248.87,243.24,250,244.37,246.62,253.38,248.87,247.75,246.62,246.62,242.12,242.12,247.75,248.87,245.5,253.38,248.87,253.38,255.63,250,253.38,254.5,244.37,243.24,231.98,238.74,240.99,243.24,243.24,240.99,240.99,240.99,234.23,238.74,237.61,233.11,222.97,223.2,220.5,219.37,217.12,212.84,214.41,207.66,203.15,206.31,213.96,214.64,211.71,204.95,197.07,200.68,208.33,207.43,211.49,213.51,211.04,210.14,211.71,211.71,222.3,227.48,225.23,229.73,230.86,225.23,225.23,226.35,225.23,223.87,220.5,218.69,217.34,219.59,219.59,221.85,216.89,214.19,206.76,210.14,210.14,210.14,217.79,218.69,215.54,217.12,214.41,210.81,209.91,211.94,214.19,208.33,209.91,214.41,208.11,206.53,205.18,206.76,203.6,203.6,203.6,203.6,213.51,209.46,207.21,205.41,202.7,198.2,198.2,193.69,188.06,185.81,184.68,182.88,181.98,187.16,187.16,194.14,202.25,202.48,205.41,205.41,203.15,211.71,213.74,215.09,214.41,215.77,209.23,203.15,203.83,206.76,210.59,211.49,202.7,187.84,186.26,188.96,190.32,186.26,190.32,194.82,197.52,200.9,200.68,210.59,204.73,206.31,206.08,197.52,199.1,194.37,191.89,191.89,195.72,191.67,187.16,188.51,191.44,190.77,184.46,182.43,182.43,177.7,177.48,183.56,182.66,185.36,184.23,180.63,176.58,177.93,176.35,175.68,178.38,175.23,173.42,173.42,171.17,168.92,168.92,170.5,170.27,182.43,183.33,187.16,193.69,194.82,196.62,195.5,193.02,193.24,193.69,191.67,192.57,197.3,197.3,197.3,205.86,205.86,206.08,204.28,199.32,205.86,205.86,207.66,200.68,204.5,213.74,213.74,210.59,204.05,210.36,206.53,209.23,207.21,208.33,205.41,200.68,208.78,204.95,202.7,201.35,201.35,198.42,196.62,202.03,200.23,195.5,192.79,187.61,189.86,182.66,178.15,177.93,189.19,188.51,188.29,195.72,199.32,196.62,192.57,199.1,195.72,200,199.55,196.4,190.32,190.54,188.74,200.68,204.28,206.76,203.38,199.77,201.13,199.32,197.3,198.65,197.52,200.68,196.4,192.57,196.85,200,201.58,201.58,203.15,202.25,199.77,199.77,199.77,196.62,195.72,194.37,196.4,194.59,203.6,206.98,210.81,219.14,221.17,220.5,220.05,233.11,245.95,245.95,248.42,244.59,248.42,248.42,244.82,244.82,243.24,247.07,259.91,258.56,269.14,267.57,268.02,267.79,258.56,261.49,259.23,256.76,255.86,255.63,254.5,257.43,261.71,259.46,264.86,265.54,262.84,256.31,251.8,248.42,255.41,259.91,256.98,265.77,263.96,265.32,264.64,263.29,259.23,256.76,255.41,254.5,279.28,288.29,277.93,281.76,269.14,270.27,270.5,274.55,267.12,266.89,266.89,259.68,258.78,258.78,260.81,258.56,263.96,262.16,262.39,261.26,272.3,262.39,261.04,267.12,268.92,274.32,270.27,268.47,268.92,266.22,266.89,256.08,261.04,262.84,266.89,275.23,275.68,268.02,268.47,265.77,262.39,264.19,263.51,259.01,258.33,258.33,258.33,258.33,258.33,259.91,270.72,271.17,271.17,269.14,268.47,279.73,280.86,279.5,292.79,292.79,283.11,284.23,279.28,285.59,287.16,270.27,268.24,268.24,261.94,270.95,282.21,283.33,299.55,293.69,287.39,288.29,293.92,296.85,292.79,302.03,297.97,292.57,295.95,297.3,295.72,293.02,288.29,294.37,295.95,293.69,301.58,298.65,295.27,283.56,282.88,282.88,287.16,290.32,295.05,295.5,307.88,315.32,315.32,311.26,316.44,316.44,316.67,316.67,317.34,316.22,318.69,318.69,320.72,308.11,307.21,309.68,306.31,309.46,300.68,306.31,302.03,302.03,297.52,295.05,306.76,318.24,321.17,317.12,318.69,309.46,306.31,304.05,308.33,303.38,298.87,303.83,297.97,310.81,310.81,321.62,321.62,321.62,337.84,334.91,335.36,330.63,340.77,336.94,335.59,352.48,363.51,364.41,346.4,355.86,351.8,351.8,375,373.42,366.89,371.4,387.16,375.23,373.2,368.47,364.64,363.06,370.05,360.81,352.48,382.88,382.43,381.53,397.75,408.11,401.35,412.16,417.79,419.59,403.6,423.42,411.71,408.11,411.94,411.94,424.32,422.07,423.87,403.38,402.48,410.59,390.32,386.49,385.14,404.95,384.23,400.45,396.17,392.34,392.34,390.99,390.09,390.09,404.5,400.9,395.05,405.18,413.96,417.34,417.34,434.68,427.7,428.15,432.43,445.27,450.45,447.3,453.83,456.08,456.08,440.77,426.13,437.39,435.36,436.26,436.26,467.34,468.47,478.6,484.23,500,497.75,502.25,528.15,525.9,534.91,527.03,502.25,506.76,533.78,532.66,532.66,530.41,522.52,531.53,518.02,531.53,525.9,537.16,538.29,542.79,524.77,518.02,524.77,496.62,478.6,471.85,461.71,461.71,469.59,427.93,431.98,440.54,425.45,438.29,435.36,390.09,351.58,368.69,381.31,368.02,386.26,398.65,409.68,420.5,420.5,449.77,436.71,449.77,433.78,430.41,417.79,404.5,394.14,403.83,382.21,391.22,391.89,379.05,348.65,359.01,352.25,353.6,350.23,354.05,380.18,366.67,366.67,366.67,366.67,344.14,353.83,364.86,368.24,372.3,407.43,413.96,393.24,393.24,380.86,380.86,392.12,416.44,400.9,400.9,420.5,418.92,418.92,434.46,425,441.44,421.85,429.95,422.97,441.44,446.4,452.7,441.44,428.6,439.19,419.59,410.36,436.94,435.14,440.99,440.99,451.58,433.78,418.47,411.94,389.64,401.35,386.71,384.23,384.23,380.18,397.97,398.65,398.87,379.05,362.84,360.14,357.66,371.4,378.38,389.64,376.35,380.41,383.78,386.94,396.62,395.27,403.83,414.41,413.29,394.14,379.5,381.98,379.5,379.5,383.11,393.02,391.67,391.67,385.59,409.68,450,439.19,438.51,461.71,458.33,437.61,439.19,446.4,472.97,483.11,477.48,490.99,507.88,494.37,497.75,497.75,497.75,497.75,497.75,448.65,429.95,430.41,447.75,458.33,457.21,446.17,449.77,447.97,469.59,472.97,477.48,472.97,492.12,477.48,471.85,461.71,451.58,457.21,448.65,428.38,428.38,419.14,434.91,433.33,433.33,423.2,422.97,447.97,449.77,460.59,463.96,457.21,462.84,472.97,485.36,476.35,468.47,481.98,466.22,448.87,429.5,443.69,445.72,438.29,410.36,371.17,381.76,371.62,412.61,407.21,405.86,406.76,391.89,394.14,394.14,397.75,391.44,407.66,401.58,415.32,409.91,407.21,399.77,399.77,418.92,418.92,418.92,429.73,428.6,428.15,439.19,447.07,463.96,451.58,460.59,449.1,454.95,451.58,443.47,450.45,457.21,456.08,468.47,477.48,460.59,467.34,467.34,489.86,505.63,505.63,515.77,519.14,540.54,530.41,530.41,558.56,560.81,555.18,554.05,578.83,584.46,627.25,644.14,659.91,639.64,657.66,643.02,628.38,627.25,609.23,610.36,635.14,632.88,668.92,663.29,675.68,672.3,666.67,606.98,605.86,613.74,604.73,605.86,606.98,599.1,590.09,591.22,593.47,615.99,581.08,581.08,593.47,582.21,590.09,577.7,601.35,605.86,626.13,622.75,622.75,602.48,592.34,575.45,551.8,565.32,584.46,588.96,585.59,604.73,605.86,576.58,586.71,591.22,597.97,615.99,623.87,648.65,684.68,691.44,739.86,745.5,783.78,751.13,800.68,800.68,790.54,813.06,805.18,802.93,757.88,786.04,782.66,810.81,890.77,890.77,890.77,890.77,890.77,890.77,963.96,934.68,926.8,951.58,1019.14,1048.42,1093.47,1078.83,1084.46,1077.7,1148.65,1204.95,1173.42,1256.76,1279.28,1259.01,1396.4,1319.82,1304.05,1335.59,1306.31,1364.86,1394.14,1389.64,1378.38,1261.26,1364.86,1283.78,1265.77,1286.04,1173.42,1171.17,1168.92,1180.18,1225.23,1193.69,1211.71,1256.76,1243.24,1220.72,1225.23,1299.55,1274.77,1322.07,1272.52,1286.04,1247.75,1193.69,1240.99,1243.24,1231.98,1306.31,1315.32,1324.32,1324.32,1349.1,1441.44,1466.22,1466.22,1524.77,1567.57,1635.14,1671.17,1702.7,1675.68,1686.94,1662.16,1671.17,1686.94,1702.7,1720.72,1673.42,1666.67,1700.45,1727.48,1657.66,1801.8,1894.14,1939.19,2047.3,1869.37,2042.79,2027.03,1896.4,1889.64,1997.75,1972.97,1936.94,2000,1981.98,1981.98,1981.98,1981.98,2013.51,2137.39,2141.89,2263.51,2292.79,2475.23,2389.64,2389.64,2114.86,1912.16,2119.37,2081.08,1882.88,2112.61,2150.9,2094.59,2049.55,2193.69,2184.68,2378.38,2281.53,2268.02,2101.35,2220.72,2240.99,2101.35,2101.35,1966.22,1817.57,2020.27,1869.37,1972.97,1995.5,2063.06,2326.58,2247.75,2313.06,2342.34,2484.23,2558.56,2601.35,2540.54,2626.13,2756.76,2754.5,2759.01,2752.25,2909.91,2927.93,2912.16,2896.4,2896.4,3259.01,3259.01,3605.86,3725.23,3797.3,4234.23,4132.88,4450.45,4436.94,4096.85,4144.14,3930.18,3930.18,4369.37,4371.62,4371.62,4621.62,5051.8,5155.41,5254.5,5322.07,5315.32,5315.32,5175.68,4662.16,4304.05,4988.74,4612.61,4731.98,4842.34,5153.15,5364.86,5677.93,6047.3,6225.23,6574.32,5754.5,5903.15,6569.82,6020.27,5918.92,5968.47,5765.77,4925.68,5461.71,5277.03,4957.21,4675.68,4923.42,4909.91,4155.41,4308.56,4689.19,4148.65,4148.65,3972.97,4135.14,4121.62,4322.07,3961.71,4090.09,3490.99,3155.41,2977.48,3869.37,3529.28,3551.8,3756.76,3367.12,3202.7,3198.2,3209.46,3387.39,3587.84,3704.95,3704.95,3743.24,3378.38,3808.56,3896.4,3763.51,3779.28,3801.8,3896.4,3722.97,3770.27,3813.06,3632.88,3594.59,3709.46,4015.77,4038.29,4180.18,4173.42,4081.08,3822.07,3806.31,3961.71,3930.18,4182.43,4207.21,4144.14,4193.69,4193.69,4193.69,3981.98,3975.23,4000,4128.38,4146.4,4146.4,3993.24,3880.63,3786.04,3786.04,3614.86,3250,3195.95,2842.34,2864.86,2876.13,2754.5,2914.41,2754.5,2876.13,2871.62,3020.27,3349.1,3436.94,3193.69,3315.32,3148.65,3144.14,2846.85,2549.55,2558.56,2729.73,2876.13,2824.32,2738.74,2522.52,2472.97,2576.58,2664.41,2506.76,2443.69,2608.11,2319.82,2371.62,2500,2786.04,2837.84,2916.67],"마이크론 테크놀로지":[null,100,99.04,101.44,108.78,109.95,109.1,106.55,107.13,106.55,107.98,107.88,108.3,109.9,109.53,123.42,123.79,123.79,124,121.23,118.52,116.66,116.66,120.01,119,117.67,117.3,118.89,119.64,121.29,118.73,118.04,118.04,115.7,118.79,115.54,116.87,116.5,121.61,125.39,125.17,127.57,128.69,128.31,131.72,131.93,130.92,129.54,130.92,128.85,130.12,127.99,127.2,123.04,122.51,122.3,124.27,124.27,126.5,126.4,124.96,123.68,126.45,124.75,130.65,131.45,136.08,136.83,136.46,135.07,133.85,134.01,136.77,136.14,139.01,138.58,137.31,139.49,135.82,138.69,140.87,151.3,153.06,152.69,151.68,154.18,153.81,152.42,152.16,150.4,152.32,151.78,147.1,144.65,142.04,142.31,142.31,144.39,144.44,145.08,148.8,145.4,141.4,143.64,142.58,147.05,147.26,150.56,147.79,149.02,147.9,150.08,149.33,153.33,156.04,154.5,153.96,153.43,154.44,143.69,146.25,148.06,149.33,150.56,154.28,156.63,158.38,158.38,163.38,163.76,163.7,166.1,166.1,168.01,172.96,172.7,162.85,166.05,167.86,165.3,162.64,158.91,166.05,164.08,170.36,169.72,168.87,172.96,168.49,171.58,167.48,158.91,155.08,155.08,162.37,160.19,160.72,162.32,166.95,167.38,165.67,169.19,168.81,169.77,169.35,170.3,170.36,168.55,159.13,158.65,160.94,155.83,149.65,150.82,152.37,148.11,148.59,152.16,153.49,152.1,146.3,149.07,155.61,157.96,163.33,157.64,161.68,157.32,162.05,162.05,160.83,161.2,165.41,167.54,168.23,170.14,173.5,173.5,170.68,171.63,174.51,172.7,177.97,182.49,184.09,184.03,184.41,188.56,191.33,191.43,191.11,191.96,185.58,181.91,197.39,202.02,209.31,212.93,214.85,210.54,209.53,211.12,217.99,223.42,221.45,215.97,215.01,220.81,214.95,221.66,219.85,220.86,221.18,221.39,218.52,216.07,217.4,221.66,235.82,236.19,235.98,232.62,230.18,233.9,234.65,231.51,238.32,242.68,243.75,241.4,245.77,245.66,253.54,262.91,261.52,261.52,264.4,255.72,255.08,232.78,225.6,223.47,212.35,219.32,221.29,229.91,229.96,228.9,222.78,223.79,224.8,225.65,232.62,234.06,243.48,236.4,234.81,234.81,224.85,226.08,222.51,218.84,232.41,239.38,249.49,243.75,242.42,228.69,230.49,227.89,227.83,227.83,228.42,235.55,234.11,227.51,228.21,233.9,229.27,228.9,232.41,230.39,221.77,232.68,226.13,217.24,209.69,233.53,223.58,212.88,215.06,224.53,226.88,231.24,231.51,235.28,235.28,238.96,237.04,235.5,247.63,255.35,258.54,259.77,253.43,261.36,276.9,286,287.23,293.88,290.53,315.97,316.29,318.15,313.15,322.41,320.06,325.44,325.01,313.57,288.5,295.69,278.87,274.03,277.49,277.49,266.42,274.35,284.14,265.25,257.9,255.24,268.65,268.65,279.88,277.97,274.88,278.13,287.44,273.66,269.4,260.88,250.72,253.33,266.84,252.9,244.7,249.02,244.23,248.11,253.22,258.01,258.49,271.47,280.26,275.78,282.06,287.44,300.69,291.11,284.14,295.26,314.16,319.16,327.25,326.5,326.5,333.26,333,306.49,312.61,314.53,316.18,316.23,317.35,326.72,326.72,322.25,319.58,314.95,309.9,311.07,315.33,313.73,316.34,303.89,282.92,290.53,278.13,282.81,279.08,289.94,273.98,273.98,281.21,283.29,289.04,296.65,288.34,295.1,299.89,298.83,303.14,305.75,299.2,292.82,288.93,282.97,284.14,286.11,287.17,282.12,280.95,278.29,284.19,281.05,280.31,282.28,284.14,278.13,273.39,273.23,269.4,252.74,250.67,250.72,255.83,265.78,267.38,264.5,269.82,277.12,278.55,275.84,280.79,279.51,279.51,276.37,263.65,237.63,238.74,238.96,232.04,222.14,232.14,235.76,231.93,241.25,239.81,245.13,238.11,240.34,237.57,236.03,239.44,240.71,240.29,243.53,240.29,235.02,231.93,229.22,224.96,221.45,223.36,226.02,225.33,229.96,225.39,219.8,215.27,211.6,205.85,188.56,195.74,188.4,184.46,191.64,200.75,213.52,214.58,212.45,211.81,217.83,215.22,208.14,199.25,201.44,202.39,212.4,209.9,196.01,192.23,193.61,193.61,193.72,194.62,196.91,206.01,201.76,205.22,213.04,196.27,196.27,200.48,187.92,185.2,187.39,191.75,186.38,182.01,180.31,181.53,167.16,166.47,161.36,154.44,154.44,164.4,169.93,168.01,168.87,174.29,164.98,174.03,180.95,179.56,188.61,191.11,191.64,184.51,180.89,178.71,180.31,190.31,190.31,180.26,182.22,194.73,207.34,202.66,198.99,203.51,203.41,210.75,210.06,209.53,220.97,209.58,205.32,205.32,215.01,221.82,224.75,223.47,223.47,223.31,224.64,221.02,226.56,227.51,228.63,219.9,217.56,221.29,218.52,212.83,201.86,201.33,205.69,207.72,208.89,206.65,204.42,210.43,210.8,214.85,213.57,234.11,221.5,215.81,214.58,208.78,209.37,219.96,224.85,225.86,233.63,228.26,230.55,228.31,222.03,224.43,225.01,223.58,222.57,227.57,229.64,230.97,230.97,230.97,227.62,229,227.51,224.06,224.11,223.84,222.99,226.5,230.6,224.22,214.26,211.55,208.99,207.24,198.94,204.95,204.42,198.56,191.91,184.25,189.68,184.83,179.99,180.95,180.95,175.31,177.17,177.33,173.55,173.98,183.56,177.43,178.13,180.89,185.95,185.42,175.41,177.65,173.82,172.59,182.49,180.63,181.75,176.96,176.64,173.92,197.13,202.61,205.38,213.46,210.75,210.7,210.7,209.79,215.06,220.06,228.31,231.4,236.88,236.3,229.16,230.81,237.73,242.26,251.14,249.87,255.4,254.23,252.74,249.18,252.58,238.9,232.04,234.59,223.2,226.82,222.19,226.88,220.97,224.22,235.07,223.74,224.8,231.77,239.54,235.39,235.07,238.32,228.63,231.13,225.86,229.64,237.73,240.93,240.93,239.44,249.12,260.94,260.62,261.47,262.85,268.65,268.44,268.76,266.9,270.57,268.65,265.14,261.63,263.97,258.17,263.28,258.65,229.96,228.05,225.12,223.42,231.29,237.09,235.02,226.93,228.21,230.34,240.02,238.74,247.26,240.34,242.15,231.35,240.66,237.68,237.68,250.67,255.61,259.13,256.04,254.82,253.06,257.48,263.92,259.07,253.75,257.58,251.14,246.19,249.6,246.41,249.07,253.91,254.5,247.9,242.52,242.42,244.12,252.9,248.64,256.31,256.31,252.85,246.89,240.71,246.41,248.11,255.08,247.21,252.58,262.16,271.26,272.49,281.75,282.06,282.28,290.21,293.03,294.84,294.94,294.94,293.29,287.55,283.18,286.22,294.78,290.21,285.1,310.11,306.12,305,301.6,305.75,306.12,298.94,306.97,306.87,306.87,313.84,314.9,315.06,307.4,294.89,300.53,294.31,292.87,282.54,286.22,295.37,302.13,312.29,302.71,305.11,304.68,315.43,315.75,311.34,311.34,307.34,319.27,314,303.3,292.76,277.28,278.71,269.19,279.72,290.53,275.68,294.25,285.9,273.92,244.65,254.71,232.68,206.55,228.79,183.45,198.94,184.62,193.13,192.18,203.57,230.28,226.18,238.37,231.4,236.93,223.84,212.29,218.68,219.37,246.78,247.68,257,245.5,245.5,245.72,253.43,247.1,242.31,243.21,230.97,220.38,233.69,232.94,235.02,240.98,241.14,265.19,254.87,239.81,236.62,241.67,245.24,247.95,256.79,256.52,243.16,231.67,243.37,236.35,244.39,240.13,248.22,240.66,239.17,239.17,243.75,263.17,247.31,254.98,246.62,249.18,260.35,272.59,285.9,285.79,282.86,279.24,258.22,259.13,262.05,271.53,271.21,268.65,270.52,272.22,265.25,257,261.79,258.06,261.58,274.19,264.5,265.19,265.19,271,261.26,264.56,265.99,269.82,263.23,264.56,268.81,266.63,263.28,272.54,274.19,274.88,280.15,266.21,274.56,266.58,268.17,270.04,266.42,268.17,273.02,271.69,259.18,259.45,261.58,254.18,258.01,245.56,242.68,240.66,236.3,234.43,228.79,227.04,232.89,240.02,239.28,237.47,243.16,242.2,243.53,254.55,246.57,247.37,247.37,239.65,240.29,238.8,245.29,260.94,261.04,267.22,271.31,270.04,261.58,264.5,265.3,263.28,261.52,264.61,269.88,249.92,255.03,247.74,253.33,251.84,257.64,265.57,265.51,269.72,275.94,274.77,276.42,274.67,280.1,284.89,283.71,289.41,281.27,277.49,276.53,266.1,268.65,267.91,264.56,271.85,276.53,290.47,293.56,297.82,294.89,299.95,299.36,308.3,329.22,329.91,323.26,329.06,326.77,341.56,340.34,337.57,337.57,341.83,341.09,357,367.8,372.01,390.31,386.43,389.52,380.04,379.35,375.36,380.73,389.3,388.45,384.57,380.31,380.36,374.88,372.27,375.63,375.63,376.05,373.66,382.76,400.11,394.09,411.18,410.38,421.02,412.03,418.68,422.88,425.28,432.68,429.59,429.59,455.03,444.39,452.42,437.89,432.57,423.15,399.63,417.19,416.55,428.05,434.38,421.02,432.41,431.61,447.1,443.43,438.27,460.24,468.39,468.39,466.95,457.96,471.21,484.09,459.18,469.56,492.39,468.97,487.12,504.31,484.78,474.24,448.8,473.28,452.63,475.25,454.55,475.31,467.11,472.86,486.59,504.31,478.02,481.69,485.79,454.5,441.72,447.53,468.28,460.83,460.56,469.45,491.8,491.8,498.94,497.55,500.05,507.13,507.18,508.73,490.42,482.54,480.42,482.49,470.52,465.57,476.26,450.82,457.85,467.48,476.1,457.85,468.65,458.06,452.47,449.23,453.17,451.3,457.58,430.28,429.38,408.73,410.8,424.16,427.83,419.8,425.39,431.77,429.59,441.19,432.3,437.68,446.67,447.79,447.79,447.84,448.86,436.56,445.77,447.26,428.58,418.63,421.93,422.25,428.37,437.36,428.37,429.16,409.53,410.16,413.3,420.54,428.85,436.56,443.75,441.35,452.26,426.34,427.51,427.51,431.51,416.29,410.38,419.05,423.42,417.51,417.72,409.37,399.2,396.91,401.22,410.8,401.97,404.15,406.07,395,402.08,410.22,412.88,413.2,430.34,436.3,433.69,436.4,426.88,403.99,399.31,373.87,377.43,377.49,376.69,375.84,374.03,373.76,381.8,383.08,394.04,387.28,393.83,389.36,392.23,392.34,393.77,392.82,392.82,391.91,384.62,387.81,391.17,395.69,391.11,392.87,397.18,395.42,385.15,383.93,393.67,394.04,394.09,400.11,389.04,381.27,377.75,377.81,375.84,375.2,372.22,375.41,373.18,368.39,355.08,353.27,360.83,360.19,357.96,359.61,363.33,365.3,359.29,365.94,366.9,363.17,370.3,367.75,376.26,376.58,379.19,384.46,388.08,396.81,402.29,390.69,396.75,411.39,408.62,408.78,401.6,409.9,441.88,446.3,454.55,458.81,458.81,443.96,458.44,447.05,453.17,441.09,434.38,438.8,456.79,457.8,452,455.24,448.91,443.27,455.88,440.07,441.72,436.56,482.6,480.79,502.5,502.5,502.55,494.62,511.81,499.68,495.74,509.58,512.72,502.39,509.05,502.66,499.68,501.33,506.17,508.89,518.15,518.15,494.25,478.98,452.74,436.03,441.46,429.59,436.24,418.95,421.87,437.84,433.48,449.76,436.24,431.99,430.39,447.68,468.97,484.41,477.7,478.23,510.91,511.23,498.83,483.24,483.24,482.01,464.66,472.75,479.51,472.91,459.07,496.54,474.61,435.92,402.87,410.64,422.78,402.98,387.55,369.35,389.09,424,428.53,422.62,416.98,421.08,402.61,416.23,415.65,425.01,436.67,421.29,414.53,405.43,413.36,397.07,392.66,389.99,383.93,383.34,382.97,385.2,373.23,373.23,378.66,387.07,389.57,377.43,369.4,373.18,357,353.75,373.5,362.91,375.73,379.24,391.8,379.4,374.4,361.52,366.74,356.36,360.35,382.76,375.04,396.38,378.13,369.35,366.68,370.36,354.55,361.2,375.73,390.21,390.21,392.97,391.43,401.12,372.22,374.93,376.58,365.09,351.36,333.26,313.15,312.4,314.64,292.76,296.7,296.7,302.29,299.84,299.2,311.02,312.83,307.93,298.14,294.2,285.52,285.52,301.92,305.32,313.2,314.74,307.66,314.95,313.25,315.86,327.46,321.71,332.09,336.88,338.69,326.18,320.12,317.51,329.38,330.34,329.22,332.84,332.46,341.94,345.13,332.41,327.04,314.8,326.77,331.67,346.14,344.33,339.86,327.94,335.18,322.03,310.32,307.93,310.32,325.71,306.71,303.41,299.63,300.85,305,299.79,299.79,293.93,292.71,294.78,305.69,308.36,285.36,282.65,280.42,281.27,277.28,270.36,266.63,264.29,266.63,260.14,269.19,271.42,266.15,266.63,275.25,287.17,291.27,290.69,281.59,273.44,285.84,280.73,291.96,280.57,284.73,279.67,282.22,285.79,298.3,299.31,297.34,295.1,277.86,287.6,287.92,291.96,284.46,284.62,298.88,301.01,305.96,297.87,320.76,332.73,328.79,335.82,313.3,312.61,311.76,304.2,311.97,313.62,313.62,310.86,296.7,293.35,306.81,295.32,291.01,287.6,285.68,286.43,293.77,292.02,294.57,293.99,290.53,276.96,277.12,275.25,269.72,272.43,263.07,267.16,267.16,266.21,261.42,269.56,265.99,265.99,268.07,288.45,291.17,302.13,299.95,304.47,308.99,304.79,302.98,302.98,302.55,300.75,299.95,311.12,329,326.02,327.51,334.22,339.91,328.42,320.92,333.16,336.19,332.14,319.21,330.65,320.65,320.28,318.36,319.96,330.34,329.11,319.58,314.05,314.05,306.55,303.25,312.67,309.63,308.14,307.72,305.16,300.32,302.18,302.45,295.69,302.77,295.9,292.34,286.85,288.82,288.08,301.06,301.54,306.76,312.03,309.58,326.45,325.49,318.2,315.49,338.16,335.76,321.13,317.24,304.79,303.46,311.66,311.66,336.72,338.32,329.75,335.28,333.32,332.84,329.59,322.78,327.09,325.33,316.71,309.42,324.75,329.43,342.52,331.83,329.43,324.16,322.03,325.86,323.95,324.27,319.27,327.89,324.21,344.01,339.17,345.5,359.61,362.8,352.47,351.3,354.07,370.46,393.45,393.45,381.53,362.96,367.7,368.12,360.67,359.45,356.89,347.63,348.22,358.97,361.2,367.86,366.26,360.09,360.09,356.04,350.19,352.58,347.42,348.32,355.46,356.95,342.36,335.87,340.07,340.07,330.28,325.86,322.78,332.52,338.48,339.49,343.43,341.03,346.78,345.61,345.72,344.28,349.39,348.48,349.55,358.59,378.23,378.92,379.94,376.58,362.8,368.17,372.06,369.24,360.03,354.98,348.27,342.58,363.38,347.68,341.78,338.27,338.42,340.39,337.47,346.94,338.96,339.12,347.58,354.87,362.37,372.22,374.61,374.61,374.08,374.72,371.85,373.5,372.7,374.19,377.06,382.06,371.9,375.2,376.32,370.84,361.36,366.58,364.98,361.58,363.01,346.99,362.05,361.68,360.99,362.48,367.48,372.33,369.77,367.59,373.66,371.21,368.33,367.64,367.22,367.96,359.39,357.74,355.93,362.27,353.91,343.43,349.39,351.62,355.88,369.35,374.88,386.27,388.08,387.44,384.67,391.54,401.06,397.98,410.7,410.54,408.04,412.77,418.41,408.25,410.32,410.32,409.1,412.51,405.11,408.14,405.11,404.1,395.37,392.18,389.2,391.96,398.94,414,415.97,424.64,437.41,433.26,434.06,437.31,418.79,454.92,460.3,460.3,463.33,461.2,457.69,454.18,438.21,437.79,440.18,444.12,452.1,443.48,438.42,443.8,438.48,438.48,450.29,443.21,451.41,465.73,474.93,465.83,468.76,474.72,468.6,474.03,458.54,456.36,455.61,460.24,462.91,450.24,453.27,451.73,455.35,456.09,433.9,435.5,434.43,423.1,423.1,429.54,433.69,457.21,457.69,476.1,488.82,477.43,482.22,506.39,509.69,502.77,508.57,526.77,519.53,502.98,518.47,501.12,486.59,496.27,499.1,500.27,512.24,584.62,586.54,623.36,632.25,634.65,627.41,627.41,661.52,653.27,681.27,660.4,657.69,654.34,652.63,650.35,678.61,652.05,645.93,648.06,619.11,595.69,568.23,580.73,598.51,594.89,593.83,611.18,608.62,601.17,583.82,597.82,610.43,639.33,634.43,635.02,626.98,645.24,654.6,664.24,680.2,680.63,666.79,686.54,678.55,672.06,672.01,689.14,689.14,706.07,700.27,672.11,665.25,682.12,673.98,711.6,692.23,696.86,717.51,718.84,749.07,761.79,752.32,786.75,816.66,816.66,767.38,742.63,739.81,751.04,757.64,703.73,700,699.95,705.64,728.15,728.15,700.37,695.53,697.92,725.86,693.08,710.75,696.49,678.5,635.98,625.07,608.09,613.52,608.04,586.91,571.85,582.28,573.98,545.82,584.46,540.23,493.35,481.21,473.66,461.95,489.99,495.37,503.67,518.57,534.38,569.19,574.72,578.13,574.72,576.53,554.87,547.37,526.4,520.81,504.84,508.62,512.19,512.19,471.42,475.2,475.73,459.71,459.13,462.21,482.44,464.13,485.47,463.97,472.22,464.87,474.99,483.77,497.98,500.27,509.69,584.78,572.11,551.94,533.85,531.4,541.88,544.17,547.68,545.72,541.25,562.48,569.03,576.58,555.19,581.37,596.33,591.54,580.52,573.82,559.07,568.65,574.29,566.21,575.73,553.91,530.34,530.76,541.4,561.42,595.16,603.57,595.53,578.23,554.02,531.77,527.83,512.72,518.95,520.12,523.52,546.89,546.25,556.04,541.78,522.62,522.62,521.29,524.48,531.35,549.23,536.83,538.42,547.21,522.09,543.16,522.83,545.5,576.16,577.97,552.95,463.49,479.62,477.49,475.15,475.15,478.02,471.69,454.02,447.9,464.77,478.29,528.26,542.36,529.06,529.06,528.69,505.91,518.15,549.18,546.04,562.8,562.8,582.12,581.32,557.96,549.18,484.89,469.66,473.71,492.28,485.58,478.55,482.49,498.14,503.14,491.22,510.54,500.69,487.92,509.1,529.64,529.64,568.33,555.4,549.12,526.02,507.77,496.11,520.01,488.66,498.3,481.85,485.36,502.08,475.09,494.73,463.44,473.92,508.99,504.95,536.4,548.75,541.35,543.16,548.16,504.1,515.91,501.22,490.31,485.15,470.68,462.43,472.11,471.53,395.64,344.44,363.86,348.8,414.42,372.8,370.14,377.97,378.07,368.97,366.15,366.15,355.19,373.66,388.13,412.03,424.59,418.09,409.15,409.53,413.89,429.59,427.99,428.47,439.7,453.17,456.95,491.17,515.86,507.29,507.98,521.55,525.01,522.09,510.06,504.68,496.91,496.91,512.93,511.87,515.17,502.71,522.51,544.17,549.49,565.67,577.75,590.47,607.45,617.51,618.31,615.22,637.79,640.45,648.32,648.32,657.8,649.71,680.73,677.22,670.57,663.97,655.93,643.37,647.9,650.82,650.82,638.21,662.16,650.56,655.19,662.75,631.24,639.22,619.64,602.77,608.78,602.61,581.27,584.51,594.62,592.12,592.07,595.85,610.64,580.84,558.17,573.55,580.42,578.92,595.37,632.73,658.44,679.88,661.36,666.79,643.27,657.53,649.55,623.79,616.23,626.29,619.58,620.01,626.66,649.28,633.37,633.37,630.55,631.83,661.04,699.15,699.63,719.74,745.08,801.33,836.77,839.65,845.24,851.46,898.83,866.05,876.1,885.63,860.62,834.65,836.99,872.27,890.47,969.4,977.91,999.63,1016.29,988.24,1045.98,1023.58,966.47,1025.92,995.53,1021.5,1077.86,1077.06,1100.43,1076.58,1056.25,1100.11,1165.62,1171.37,1181,1206.12,1192.18,1190.9,1249.07,1160.35,1263.97,1268.39,1266.21,1348.06,1283.18,1303.35,1261.04,1313.62,1287.65,1216.07,1202.34,1071.69,1103.62,1191.75,1194.94,1225.44,1225.44,1258.54,1279.72,1274.56,1246.19,1206.23,1262.48,1314.1,1343.37,1403.46,1375.52,1283.34,1263.97,1237.41,1200.21,1322.78,1415.22,1472.01,1470.3,1525.71,1525.71,1515.65,1566.63,1557.37,1518.95,1678.66,1661.26,1827.73,1807.08,1740.39,1836.56,1840.71,1799.52,1774.08,1791.54,1930.55,1930.55,1942.52,2070.84,2115.91,2126.93,2070.73,2183.29,2316.55,2319.27,2207.98,2329.96,2232.25,2019.16,2037.73,2100.53,2040.98,1986.43,2183.82,2203.14,2190.85,2190.85,2127.62,2240.29,2221.13,2278.71,2240.39,2224.64,2283.13,2211.6,2194.62,2196.22,2020.65,2132.89,2113.09,1970.73,2071.95,2145.34,2228.26,2157.26,2267.86,2351.25,2457.1,2457.32,2364.4,2250.67,2151.94,2105,2033.48,1891.75,1901.12,1712.61,1797.98,1957.69,1949.12,1949.12,2010.43,2009.47,2164.61,2243.27,2238.37,2270.14,2478.23,2428.05,2433.37,2421.87,2386.48,2391.59,2594.36,2563.7,2643.53,2791.7,2683.82,2759.23,2752.31,2885.63,3067.86,3407.13,3547.58,3441.35,3974.51,4232.73,4079.72,4276.9,4129.91,3856.63,3627.14,3718.68,3895.64,4055.88,3996.81,3996.81,4767.86,4940.98,4914.95,5167.64,5510.91,5663.12,5745.45,5300.69,4598.24,5052.05,4980.79,4746.57,5300,5224.11,5790.26,5432.46,5551.84,6035.07,6035.07,6446.94,5597.5,5580.15,6458.54,6026.24,6095.16,6143.11,5493.77,5191.91,5191.91,5240.82,4994.04,5049.49,5277.49,5211.81,4986.69,5232.14,4812.56,4540.71,4518.09,4605.96,5166.68,5106.33,5269.88,4901.28,4790.85,4366.84,3932.94,4654.92,4380.15,4414.58,4750.77,4753.54,4691.17,4670.41,4582.22,4622.25,4849.87,5054.98,5171.15,5384.51,5006.71,4987.28,5185.36,5145.18,4845.29,4965.25,4994.15,4978.13,4964.66,5102.34,4967.75,5088.24,5099.31,5410.27,5410.27,5323.36,5469.77,5201.76,5190.31,4917.67,4936.67,4931.08,5202.23,5406.07,5555.93,5833.74,5704.52,5750.56,5759.87,5609.26,5668.33,5668.49,5840.29,5720.54,5662.37,5564.45,5790.31,5512.72,5476.32,5263.65,5072.86,4864.98,4956.04,4677.17,4815.86,4768.87,4862.53,4558.22,4670.3,4809.47,4942.84,5232.73,4972.17,4708.57,4436.35,4550.82,4232.2,3493.29,3672.17,3901.81,3859.02,4317.72,4249.28,4142.15,3826.61,3791.48,3753.43,3674.51,3163.97,3766.36,3351.73,3199.84,3199.84,3443.05,3674.61,3893.45,3893.45],"브로드컴":[null,100,101.16,100.33,102.64,103.95,109.05,108.49,109.27,108.16,109.62,108.65,109.89,110.87,111,109.97,110.79,110.79,111.02,109.72,109.53,107.64,107.64,108.6,107.82,106.13,107.53,107.76,109.96,109.26,108.91,109.88,109.88,109.07,112.67,112.99,116.36,116.31,120.42,123.3,124.33,125.26,123.75,121.48,124.03,124.25,125.54,125.78,125.39,125.98,125.04,125.15,125.87,125.03,125.44,126.77,128.13,128.13,129.55,130.41,128.23,128.1,129.87,128.44,131.01,132.32,132.94,132.71,133.51,133.74,135.19,137.83,137.89,136.62,137.58,135.4,134.69,134.72,131.54,132.4,132.05,133.34,133.39,134.55,134.76,133.99,133.33,133.24,133.33,132.22,132.44,132.9,132.76,132.47,127.39,128.68,128.68,130.23,129.76,130.09,132.88,132.54,134.72,135.92,134.99,135.85,134.46,134.77,137.29,136.95,136.04,137.89,137.06,139.12,140.87,140.72,143.69,145.55,146.56,140.77,144.72,142.55,145.16,144.04,145.9,146.67,146.88,146.88,146.04,145.83,142.85,154.99,153.58,154.59,154.84,155.25,148.18,147.77,147.94,146.47,144.92,143.86,146.85,146.14,149.26,148.61,149.35,147.82,143.3,146.78,142.52,141.91,139.91,139.91,141.04,143.13,145.91,147.22,146.69,150.05,150.6,152.41,151.64,152.77,154.91,154.32,154.13,154.08,154.85,156.5,152.81,152.46,150.2,151.25,154.28,152.41,151.73,153.72,153.06,151.73,146.58,148.68,152.79,154.48,154.32,150.38,151.85,152,155.4,156.45,155.31,149.55,148.12,147.2,149.81,153.5,153.9,153.9,151.66,151.86,150.13,148.65,150.86,150.49,149.95,150.38,152.57,152.13,152.09,147.92,146.38,145.68,143.41,144.48,146.5,147.94,147.69,146.43,145.84,147.36,148.38,149.64,150.05,149.79,152.48,151.47,150.99,150.21,147.74,148.58,148.76,148.73,148.75,150.82,149.69,148.44,154,159.07,160.71,157.89,158.02,166.62,168.99,165.22,165.88,161.76,161.34,161.37,160.31,161.73,165.7,165.55,167.39,168.43,167.68,167.68,171.95,173.32,168.92,165.33,169.25,165.36,160.52,159.33,160.69,160.69,158.27,158.29,157.53,159.56,157.92,161.81,161,160.58,161.76,159.26,159.76,159.76,157.17,157.79,158.58,156.44,162.59,164.37,164.43,165.4,165.8,163.5,160.05,160.46,160.94,160.94,160.3,161.86,164.29,162.22,159.61,160.09,156.41,150.58,152.72,149.48,146.74,151.04,145.41,143.39,138.9,146.38,144.55,139.79,143.41,148.82,149.71,150.81,153.35,151.56,151.56,152,151.39,151.84,154.49,154.03,153.34,150.08,148.16,152.76,150.4,152.82,150.44,150.38,154.54,160.05,159.07,158.68,163.05,155.2,149.16,147.58,149.8,148.32,147.66,150.85,148.81,144.12,143.5,143.5,138.64,144.18,144.31,143.9,139.37,142.94,145.99,146.34,145.8,150.37,151.85,153.29,151.99,147.89,144.39,142.16,139.08,139.45,140.31,141.75,139.7,140.29,139.29,137.16,140.37,143.69,145.45,144.96,148.28,148.2,149.04,147.11,146.46,145.81,143.7,145.57,145.23,146.49,148.29,152.25,152.25,152.05,151.87,153.5,156.1,157.33,157.87,160.47,161.17,157.09,158.83,159.19,160.5,163.48,164.55,161.06,158.9,159.07,158.11,158.15,153.71,153.17,150.47,149.13,147.75,147.39,145.71,145.71,149.43,150.82,150.67,152.58,148.24,127.87,123.29,123.77,126.85,127.13,128.1,128.08,131.97,132.35,137.6,135.9,134.61,137.13,135.04,132.02,131.74,132.63,132.11,134.16,133.64,131.88,129.24,128.53,126.23,125.79,127.08,127.43,125.88,128.19,126.38,125.19,127.27,129.69,130.57,130.92,131.93,133.38,133.38,133.62,134.83,131.51,141.63,146.52,141.61,139.99,143.36,143.92,143,145.98,147.24,149.15,151.08,151.9,150.8,149.45,150.07,150.24,151.94,151.08,151.88,151.12,148.72,146.98,149.01,141.17,139.39,141.85,141.56,145.12,144.42,138.85,139.01,139.22,139.48,133.18,135.33,129.8,128.79,134.58,136.09,139.98,134.44,134.02,138.99,142.74,146.3,145.53,136.18,136.91,137.74,143.92,144.69,139.53,138.66,140.06,140.06,140,143.29,143.61,143.23,143.58,144.57,147.41,141.3,141.3,138.38,139.18,145.69,150.31,155.27,157.29,155.18,154.75,152.03,148.51,147.3,149.14,142.37,142.37,151.1,152.75,154.42,154.84,154.37,140.64,142.02,144.92,143.75,149.97,151.94,152.58,152.76,156.19,153.27,155.48,158.82,158.82,157.28,156.81,160.49,163.16,162.96,162.17,164.91,163.35,162.47,165.7,164.41,168.2,163.86,166.89,167.9,170.13,171.31,171.42,171.68,171.68,171.51,172.59,171.08,168.37,169.65,167.46,165.32,167.68,166.09,167.39,168.68,165.24,161.68,160.88,163.84,164.19,165.15,163.32,176.77,178.93,182.26,177.22,180.73,178.21,177.91,180.87,180.23,182.12,183.11,186.21,184.54,185.24,183.9,185.29,185.41,184.78,187.25,188.41,193.05,192.67,193.95,195.18,194.02,194.02,191.82,192.21,191.41,189.88,189.02,190.43,193.89,194.19,192.32,192.25,189.73,187.12,184.75,185.15,185.09,178.65,183.9,185.34,181.03,176.53,165.99,167.66,163.94,158.38,155.85,155.85,154.96,154.74,156.27,153.23,154.17,161.8,161.81,166.11,167.38,170.63,172.62,170.34,171.48,161.94,161.96,169.32,168.97,169.92,166.84,170.02,168.38,171.38,173.98,175.29,182.89,179.84,173.48,173.48,172.12,167.43,167.78,167.15,168.1,173.79,175.58,173.02,173.6,176.46,176.59,180.34,183.16,184.98,182.92,183.24,183.74,182.41,176.59,173.75,169.61,162.99,162.25,164.44,165.01,167.9,167.85,172.76,165.36,163.59,166.72,169.76,170.73,175.07,175.14,165.71,168.81,167.81,168.1,172.56,172.11,172.11,166.88,172.34,177.21,177.76,178.18,179.3,181.47,183.03,176.79,175.78,175.88,175.22,176.98,173.1,173.83,171.91,167.93,168.62,166.93,168.11,167.37,164.46,167.11,171.37,168.12,164.61,166.33,167.12,171.06,171.51,176.79,175.67,176.25,174.6,176.33,175.05,170.7,171.91,176.48,177.54,175.47,176.74,178.33,180.61,185.73,191.23,190.7,189.83,190.85,190.45,192.14,191.01,188.14,190.54,189.42,193.46,189.79,191.97,191.77,194.63,192.59,193.91,193.91,192.55,189.21,186.65,188.6,189.5,192.46,191.44,191.85,194.69,199.61,192.07,196.77,197.17,199.39,197.36,194.25,194.57,195.17,195.17,193.63,192.75,190.88,192.44,196.32,191.32,191.04,190.38,188,186.49,182.21,183.4,187.66,184.59,186.97,188.03,188.03,187.6,190.58,194.65,197.3,188.18,193.83,193.34,191.94,185.82,185.87,189.75,193.27,194.67,191.96,191.33,194.96,197.72,197.28,193.5,193.5,189.23,192.24,188.31,185.42,177.57,172.13,174.08,166.82,166.01,173.53,167,173.82,166.87,164.08,150.85,160.09,149.78,133.22,142.63,114.22,121.49,102.22,118.41,117.05,117.81,129.56,132.47,148.08,140.48,146.21,144.38,136.18,144.36,142.65,153.72,154.23,158.99,154.85,154.85,158.28,162.97,156.77,157.28,161.9,157.28,150.8,158.31,157.67,161.25,163.47,161.2,168.08,165.4,158.14,159.7,161.29,160.87,163.04,167.48,167.7,163.47,160.24,162.34,158.57,166.56,165.6,169.7,167.34,168.46,168.46,171.73,175.12,172.42,177.37,176.59,181.5,188.48,188.1,193.08,193.35,192.01,191.84,178.88,182.83,185.17,189.21,190.87,194.08,184.37,190.93,189.56,186.93,188.07,187.19,188.64,192.19,190.43,192.1,192.1,194.12,190.67,194.6,195.77,194.52,189.57,191.86,191.07,189.59,190.42,193.11,191.41,191.09,188.57,186.21,190.4,187.16,188.07,190.05,192.88,195.61,199.97,200.67,200.44,198.47,199.34,197.31,203.17,200.6,199.62,201.14,200.12,200.47,200.24,200.96,203.39,204.69,206.84,206.52,209.97,211.39,218.94,228.36,214.4,221.01,221.01,213.46,219.24,217.44,219.04,220.56,223.43,223.51,222.82,219.05,214.22,220.19,214.1,214.66,217.27,223.66,221.81,221.85,224.45,217.29,222.93,221.64,223.32,227.34,229.39,232.88,232.3,231.58,231.35,230.57,228.82,229.56,226.56,227.36,226.96,221.07,218.97,211.43,216.18,212.9,213.89,215.42,222.04,231.93,231.77,228.68,221.12,228.91,225.43,227.44,231.89,231.76,231.77,234.03,233.42,235.66,238.84,237.99,237.99,240.5,244.54,246.36,245.85,243.45,250.69,256.3,257.83,253.45,249.69,247.12,250.76,254.57,258.74,259.47,264.62,261.16,263.73,259.08,262.73,262.73,262.99,261.26,264.79,266.62,258.93,260.69,259.08,270,271.37,271.44,273.65,274.76,275.28,271.5,271.5,279.67,281.26,284.26,283.17,283.03,282.47,270.8,275.08,274.33,284.22,290.39,283.27,286.59,283.77,287.85,289.02,286.23,291.31,296.14,296.14,297.85,293.8,294.28,298.36,290.07,287.36,292.83,278.38,286.12,298.12,292.6,281.98,270.12,274.11,256.52,270.13,266.47,276.27,274.74,286.67,291.18,294.48,282.64,288.92,289.42,282.58,278.45,281.15,293.53,287.8,277.77,282.34,289.82,289.82,297.45,294.65,293.79,295.63,295.39,294.53,295.31,290.65,292.29,291.55,281.33,278.44,279.98,277.13,283.84,287.33,283.98,279.62,283.94,277.8,274.11,270.7,270.27,273.16,275.59,265.56,267.98,257.2,262.21,268.92,267.9,264.12,268.98,277.07,274.78,279.62,279.83,280.41,284.79,287.62,287.62,285.17,288.47,283.03,289.25,282.41,282.26,282.51,285.39,286.63,289.75,286.65,283.61,286.91,282.24,282.92,282.82,284.17,286.24,281.45,287.91,290.56,290.37,285.98,285.09,285.09,288.2,285.92,286.51,292.4,295.79,294.73,293.26,290.67,285.03,283.56,285.34,291.69,290.06,294.21,293.65,289.47,290.86,294.79,295.58,295.14,296.43,297.04,296.96,295.6,295.14,293.67,294.45,294.88,296.04,297.25,291.49,285.57,288.35,289.35,293.78,293.16,294.37,295.79,302,303.79,302.77,300.3,299.54,303.06,303.06,302.39,301.05,300.51,303.34,303.84,305.61,310.4,308.95,308.12,301.32,298.98,304.83,307.09,307.47,307.42,299,298.06,295.29,296.77,289.82,295.59,297.64,300.77,300.12,299.81,295.51,295.34,303.01,306.45,306.52,310.8,310.19,313.09,313.85,317.91,325.09,318.54,322.48,323.75,321.55,327.04,330.27,334.08,340.35,340.37,339.67,334.17,338.2,342.97,344.52,346.35,346.88,350.02,346.32,336.91,338.03,340.23,340.23,332.84,343.65,337.16,337.82,336.41,339.86,344.04,359.52,358.4,355.27,384.65,378.55,374.44,389.64,377.96,386.65,392.78,393.52,398.98,404.82,404.82,410.6,407.38,409.58,404.99,405.19,403.92,408.55,391.55,387.91,377.02,378.25,378.79,378.76,363.65,363.15,363.15,351.84,343.42,333.53,324.7,329.79,325.26,339.25,330.23,341.07,356.77,360.93,367.45,353.7,359.37,357.83,365.5,372.27,360.1,349.18,352.32,367.05,363.66,352.58,353.18,353.18,351.64,344.17,353.18,358.06,357.72,347.17,356.7,352.33,362.92,347.52,350.72,363.55,357.89,351.88,345.76,360.95,369.7,366.99,371.7,366.15,372.27,364.99,381.46,382.94,385.39,390.62,384.3,383.44,381.79,386.59,373.96,366.58,367.22,357.45,353.56,356.27,360.82,349.44,349.44,357.14,363.91,363.98,360.94,357.42,357.98,341.05,340.73,352.54,337.59,350.96,353.9,367.59,353.18,353.25,342.78,354.03,345.34,348.05,358.2,354.81,370.33,347.44,332.61,330.77,320.52,319.21,323.73,335.32,355.18,355.18,353.26,349.3,351.2,343.03,341.75,348.92,344.27,338.7,329.6,315.2,316.75,320.73,302.75,303.65,303.65,306.77,302.09,302.39,310,307.95,303.53,298.63,295.83,290.98,290.98,290.04,293.88,303.58,303.67,294.03,293.13,293.34,295.12,301.1,299.03,309.95,311.64,315.24,312.09,312.45,311.22,321.39,324.94,326.07,326.62,323.47,332.93,336.62,335.79,332.19,324.44,335.17,332.13,339.93,340.37,335.92,327.97,340.06,333.96,321.98,322.6,323.25,335,317.17,313.1,308.36,303.93,299.6,304.6,304.6,303.37,307.59,311.73,318.11,322.17,306.69,311.02,304.55,305.99,305.59,300.24,293.59,290.84,285.4,281.49,283,283.74,274.1,270.38,278.15,292.21,295.21,291.99,280.4,266.53,262.31,262.19,266.7,260.08,265.11,264.79,265.07,262.03,273.86,277.99,280.15,280.83,277.31,287.97,286.27,284.92,277.69,270.44,283.34,289.38,293.58,285.88,308.47,315.49,312.52,319.34,311.61,311.84,313.7,315.09,322.77,324.95,324.95,322.68,317.99,317.49,335.54,335.37,329.31,323.13,320.19,315.73,323.4,331.7,338.95,347.73,349.8,339.79,338.52,334.69,331.28,341.75,336.8,336.4,336.4,337.07,331.8,339.67,340.48,340.48,337.04,341.15,337.97,358.32,351.29,350.1,352.05,354.37,352.58,352.58,352.72,349.71,342.97,347.57,354.18,356.25,356.64,364.5,359.88,354.07,356.24,367.04,368.88,363.91,366.16,374.16,366.4,365,361.25,366.05,366.77,370.05,365.69,362.68,362.68,354.12,350.85,355.5,351.81,356.5,361.89,361.45,364.54,385.31,385.41,380.68,385.01,379.08,374.39,375.39,385.13,381.22,387.59,384.22,391.98,387.74,384.19,389.25,387.39,381.71,380.4,380.89,385.92,390.66,391.23,386.32,383.03,379.15,379.15,382.04,378.5,375.53,380.12,377.26,382.02,385.04,386.37,385.47,385.4,386.4,378.77,375.22,376.57,381.5,388.47,372.88,373.4,371.55,383.7,383.06,376.63,381.36,382.21,384.33,389.6,390.6,400.36,412.8,415.45,413.09,418.04,413.79,443.79,494.9,494.9,489.19,492,481.03,494.46,488.55,481.06,482.66,489.71,489.96,520.86,518.28,539.63,537.96,528.63,528.63,528.58,516.17,512.99,500.64,500.32,516.62,516.34,525.25,528.21,533.7,533.7,524.82,516.38,515.62,534.48,537.11,541.93,542.18,541.09,554.35,550.13,548.88,540.95,546.07,549.01,559,543.84,544.11,547.92,547.22,560.22,543.36,538.9,536.87,546.26,537.79,518.04,513.27,505.27,520.09,513.04,507.24,503.65,502.89,526.82,521.12,533.78,520.31,518.71,524.35,541.91,543.34,561.98,531.31,531.31,531.1,531.16,521.88,522.2,523.16,514.26,519.38,530.78,518.62,517.6,517.11,505.77,492.24,504.86,507.79,497.01,497.39,506.64,505.77,508.43,496.18,501.65,501.68,514.71,521.18,522.72,532.55,551.46,537.8,549.61,538.55,540.15,528.46,519.81,525.04,536.54,517.37,503.44,510.51,512.27,512.34,519.39,530.57,537.5,536.37,546.72,554.82,554.98,583.07,576.62,592.47,593.96,584.31,595.38,606.33,597.49,591.89,591.89,596.07,578.64,576.27,572.91,563.71,566.31,562.64,556.03,550.26,561.6,575.02,626.74,652.95,663.55,673.79,687.94,698.45,693.93,676.15,686.45,683.22,683.22,689.25,685.77,683.48,679.73,660.93,644.61,638.78,638.95,654.52,659.17,658,669.82,674.51,674.51,678.94,672.07,696.57,737.55,743.21,746.75,763.53,749,733.7,741.55,735.7,718.55,730.73,745.55,756.97,744.52,765.47,776.25,781.54,770.31,762.18,768.62,770.35,758.42,758.42,746.89,747.44,794.6,789.41,797.18,789.33,785.18,791.92,852.01,853.89,817.65,822.07,856.78,796.93,787.43,786.68,765.97,768.65,752.34,753.4,753.87,777.01,820.85,824.18,823.03,810.8,803.03,807.09,807.09,822.23,815.22,830.11,802.28,815.63,813.6,812.37,805.24,841.83,818.46,798.13,809.32,781.04,766.65,733.6,745.62,760.68,765.33,788.22,818.46,815.14,791.79,756.83,754.21,778.29,797.9,793.51,807.07,795.07,811.59,814.46,840.35,874.54,859.9,849.65,861.06,852.03,847.79,848.43,857.29,857.29,860.1,846.83,830.64,809.01,804.96,810.39,860.49,853.29,856.56,877.16,889.68,910.67,1022.4,1056.53,1113.67,1097.63,1097.63,1056.24,1010,969.56,962.6,969.43,966.18,977.67,999.15,1009.3,1052.99,1052.99,1037.21,1063.12,1055.48,1062.41,1038.82,1035.6,1043.84,1031.42,949.82,977.47,958.17,980.76,997.26,921.57,908.9,923.33,914.75,873.95,978.44,895.26,875.78,865.18,876.39,829.8,887.47,902.81,905.01,950.92,960.24,1011.63,1009.13,1021.25,1010.53,1009.5,988.55,1013.03,971.99,982.77,963.22,955.61,991.47,991.47,930.4,938.5,930.58,834.25,857.51,902.51,963.77,1002.07,1021.13,998.78,989.34,984.47,1019.49,1041.89,1053.1,1064.67,1068.81,1084.46,1051.58,1050.42,1019.79,1039.22,1046.71,1075.63,1066.13,1100.54,1132.32,1130.74,1105.1,1110.16,1071.61,1076.73,1105.41,1095.42,1096.03,1092.32,1056.57,1043.42,1053.46,1047.5,1091.46,1075.63,1033.8,1028.62,1026.37,1058.95,1093.35,1119.29,1118.26,1089.45,1073.07,1057,1037.51,1003.78,1008.83,1006.88,994.09,998.29,1000.06,1003.65,1003.17,972.29,972.29,986.97,1013.94,1023.93,1038.61,1038.06,1093.23,1089.64,1046.22,1115.58,1100.11,1368.9,1522.35,1462.85,1361.71,1329.44,1344.48,1414.87,1459.51,1459.51,1494.09,1472.11,1434.54,1411.76,1412.62,1416.09,1439.59,1392.28,1396.36,1396.36,1365.91,1371.88,1368.29,1388.38,1396.97,1445.87,1445.87,1463.34,1467,1463.16,1490.07,1230.85,1262.7,1256.55,1313.24,1347.4,1325.84,1354.46,1412.74,1408.84,1369.32,1431.25,1431.25,1439.23,1435.88,1419.07,1419.07,1391.61,1392.83,1380.71,1331.51,1266.17,1233.35,1296.68,1204.48,1214.41,1140.97,1141.64,1166.61,1092.74,1187.19,1123.19,1157.53,1182.74,1165.27,1190.72,1184.39,1148.89,1190.9,1160.27,1167.09,1164.6,1146.39,1091.65,1047.31,1029.84,1019.55,1026.18,1047.92,937.83,890.82,938.62,950.13,1127.45,1049.2,1107.9,1086.1,1089.7,1063.27,1041.23,1041.23,1012.12,1032.64,1077.27,1145.72,1171.05,1172.03,1164.11,1172.03,1201.62,1240.04,1222.26,1218.43,1247.17,1265.19,1267.81,1349.29,1415.3,1413.47,1416.64,1392.1,1404.4,1410.79,1398.92,1403.79,1392.77,1392.77,1434.97,1457.98,1473.45,1474.06,1514.49,1564.06,1589.82,1582.82,1503.65,1487.52,1489.65,1540.07,1559.31,1514.43,1535.14,1518.51,1530.02,1530.02,1522.29,1545.31,1606.2,1611.56,1645.17,1640.18,1678.54,1612.11,1643.53,1675.68,1675.68,1669.59,1655.1,1692.24,1677.02,1670.81,1678.24,1710.75,1709.96,1744.31,1725.37,1755.02,1696.44,1727.5,1758.07,1767.02,1792.11,1811.11,1842.77,1788.45,1757.64,1812.93,1783.77,1836.99,1849.71,1857.08,1850.57,1904.94,1882.17,1895.2,1865.42,1861.89,1795.82,1773.05,1763.49,1790.28,1791.68,1814.7,1828.34,1879.49,1810.92,1810.92,1816.1,1841.37,1863.96,2039.28,2104.8,2050.12,2250.46,2189.93,2191.39,2217.09,2192.18,2107.96,2102.97,2100.47,2063.03,2063.94,2066.19,2046.64,2037.08,1996.71,2008.95,2030.14,2059.31,2060.47,2042.93,2048.53,2103.88,2100.96,1976.8,2172.09,2095.54,2139.39,2156.56,2127.21,2126.66,2086.59,2072.22,2096.52,2156.44,2204.66,2271.16,2350.38,2292.47,2250.82,2207.71,2143.1,2185.97,2165.33,2127.82,2182.38,2143.22,2163.07,2070.27,2085.37,2086.53,2073.44,2158.2,2111.92,2071.61,2301.55,2344.6,2420.96,2420.96,2453.78,2350.99,2323.53,2317.68,2320.24,2376.32,2442.46,2474.06,2514.74,2474.55,2191.75,2069.24,2078.31,1985.26,2008.77,2072.59,2079.22,2127.15,2132.63,2132.63,2144.26,2127.57,2130.37,2107.54,2116.79,2091.22,2093.35,2091.71,2024.6,2100.66,2144.74,2159.36,2069.72,2088.78,2141.7,2141.7,2025.33,2002.19,1982.04,1948.91,1978.14,2026.49,2029.23,2013.94,2017.42,2016.26,1950.61,1875.84,1890.82,2027.28,2094.39,2073.07,2087.2,2016.62,1980.09,1980.09,2024.97,2030.87,2033.8,2025.64,2011.57,1982.04,2023.57,1958.96,1945.87,1941.42,1911.09,1933.56,2026.37,2012.42,2105.41,2086.1,2079.95,2045.85,1961.76,1978.57,1956.58,1923.82,1947.63,1890.82,1963.89,1938.19,1941.36,1884.18,1830.96,1786.69,1884.73,1908.96,1915.42,1915.42,1914.69,2033.67,2135.12,2161.19,2262.51,2312.45,2318.72,2415.78,2426.44,2475.58,2433.5,2448.97,2573.68,2557.18,2574.35,2546.58,2434.72,2468.94,2541.89,2565.34,2536.23,2602.36,2590.67,2512.24,2618.44,2608.88,2553.28,2538,2678.05,2589.15,2561.87,2503.17,2543.9,2524.48,2521.86,2521.86,2569.78,2568.87,2597.61,2720.56,2800.94,2932.47,2918.22,2550.91,2348.86,2415.05,2388.02,2265.86,2347.89,2326.57,2398.86,2293.93,2392.52,2504.87,2504.87,2387.83,2314.88,2326.57,2307.33,2222.75,2267.99,2300.27,2249.06,2194.92,2194.92,2276.82,2257.82,2366.89,2442.52,2435.57,2338.63,2369.44,2400.93,2280.17,2258.13,2302.76,2353.55,2416.33,2389.9,2325.66,2333.58,2319.51,2255.02,2361.71,2370.48,2388.44,2546.34,2547.07,2561.02,2604.8,2572.16,2533.67,2533.49,2544.27,2393.07,2389.66,2313.97,2207.28,2216.72,2243.64,2184.63,2172.33,2165.33,2262.45,2245.71,2255.15,2251.13,2236.27,2174.89,2179.39,2179.39,2244.31,2218.85,2197.24,2204.3,2099.14,2065.95,2067.41,2114.85,2177.63,2208.38,2219.83,2161.67,2133.48,2148.4,2128.67,2162.34,2138.53,2092.56,2162.59,2207.47,2288.45,2292.72,2193.03,2201.56,2160.09,2175.8,2108.45,2096.76,2001.89,2037.45,2036.11,2057,1968.33,1958.84,2004.45,2084.58,2142.31,2100.84,1985.63,1962.18,2022.47,1981.98,1775.24,1788.39,1945.44,2021.56,2102.18,2218.73,2113.08,2030.2,2080.14,2155.95,2110.89,1853.67,1909.33,1833.39,1832.05,1832.05,1901.96,1974.79,2081.72,2081.72],"삼성전자":[null,100,99.48,101.22,102.61,103.65,103.07,101.45,102.26,102.9,101.85,103.82,103.94,104.92,104.52,104.75,103.18,104.11,104.17,103.53,104.34,104.34,104.52,105.62,104.69,102.95,104.81,107.76,107.82,110.83,112.33,108.45,106.14,107.01,106.95,108.51,107.7,110.19,110.48,114.07,115.52,115.52,115.52,114.24,113.26,113.95,114.24,114.53,112.39,111.18,111.18,111.06,109.9,108.8,109.21,110.08,109.61,111.93,112.74,113.78,113.43,110.65,110.19,111.29,111.29,115,114.71,116.04,116.39,116.39,116.39,116.33,117.54,119.75,119.86,121.13,122.76,121.31,123.22,122.93,121.02,120.15,119.28,120.09,120.96,121.54,119.28,119.98,121.83,122,121.13,120.44,121.42,120.44,121.31,122.81,121.66,120.32,120.15,118.41,116.62,118.01,119.4,123.62,123.91,126.93,129.18,129.18,129.99,129.99,131.79,131.79,136.13,136.13,132.02,131.73,132.66,133.47,134.28,134.16,133.01,129.47,130.57,130.05,129.94,132.25,133.41,132.08,129.24,129.42,129.36,133.06,133.01,133.01,131.15,130.75,133.47,131.38,131.44,131.33,132.25,131.96,134.8,139.37,137.46,138.85,137.87,139.78,139.84,138.1,138.8,137.64,136.71,136.07,137.75,139.14,138.56,140.88,141.86,144.41,146.38,146.15,146.61,147.19,146.9,148.23,147.89,147.25,144.76,144.3,144.18,138.27,139.55,140.71,141.86,138.33,138.1,137.75,138.16,133.99,132.89,129.18,130.28,130.28,133.76,136.19,135.78,135.61,136.07,137.46,137.58,136.13,133.47,133.41,133.76,134.11,134.57,133.29,135.38,136.07,139.32,142.1,144.18,143.6,143.66,145.63,145.92,151.94,150.9,151.19,152.87,152.87,155.24,155.24,149.62,148.41,148.47,148.47,148.47,148.47,148.47,148.47,148.47,152.87,158.19,158.66,156.34,156.11,158.66,158.54,153.39,155.88,157.21,156.46,156.05,151.71,153.68,156.46,159.47,165.66,165.2,163.23,163.23,162.42,164.33,163.12,163.29,163.23,161.9,160.22,161.49,161.61,159.81,160.05,162.02,160.1,160.57,152.4,154.26,152.29,147.08,147.19,148.64,148.41,144.82,146.9,150.55,149.91,150.84,148.58,147.83,146.55,148.23,149.28,149.28,142.27,143.89,143.89,139.55,142.91,147.54,147.54,147.71,149.45,147.89,150.9,150.61,145.92,141.4,139.66,139.55,140.53,144.76,143.66,144.47,142.79,139.66,142.33,142.85,145.51,147.02,148.29,144.18,144.47,144.24,138.1,138.74,137.29,132.6,133.18,129.42,132.37,137.64,141.86,141.86,141.86,140.07,137.23,136.88,135.38,136.71,137.17,137.17,136.25,136.25,133.24,130.86,136.13,140.76,142.44,144.01,144.01,149.57,149.86,149.22,148.06,146.9,148.23,147.83,149.91,143.95,145.57,144.7,141,141.98,142.5,140.53,139.32,135.84,141.11,140.13,142.44,141.52,141.46,141.86,144.18,145.74,144.7,148.7,152.81,149.45,150.26,146.09,145.92,150.96,153.45,153.45,153.45,153.45,153.45,150.26,150.26,152.29,147.37,149.39,148.52,145.05,142.44,144.33,143.02,143.31,144.76,144.76,149.97,148.81,152.58,151.42,148.52,143.31,146.79,148.52,147.94,148.52,148.52,146.5,143.75,144.47,143.02,143.02,139.55,137.96,134.92,136.07,136.07,136.22,136.8,135.06,136.07,138.82,135.5,135.06,131.88,133.61,133.9,133.03,129.99,132.02,134.05,133.18,131.73,134.63,133.32,132.74,134.77,135.78,137.38,134.63,133.61,133.61,135.78,135.78,134.63,133.9,134.77,131.88,132.46,132.6,135.21,135.5,135.78,131.44,130.43,130.72,130.72,128.11,127.68,126.95,129.7,133.47,133.76,133.61,134.05,134.77,135.5,137.96,140.27,137.38,137.96,134.92,133.47,129.99,131.73,130.43,128.98,127.53,132.74,130.72,131.73,133.61,136.8,137.23,137.23,137.23,137.23,137.52,134.48,134.19,132.31,132.31,129.42,129.42,130.14,130.14,131.15,124.78,127.39,126.81,126.23,127.82,127.53,127.1,126.09,124.64,123.19,118.7,118.7,119.86,122.61,122.76,122.03,127.82,126.81,126.66,127.39,127.53,128.26,130.86,128.84,127.68,128.11,127.39,126.38,123.91,121.89,122.9,122.76,123.34,124.64,124.93,124.93,121.16,125.22,122.03,120.01,117.26,118.56,116.39,116.53,117.11,115.81,112.77,113.35,112.62,113.2,111.9,111.9,112.33,112.33,111.03,110.74,112.04,112.04,112.19,108.86,108.43,112.19,110.31,114.65,115.23,117.26,115.95,118.99,120.01,121.45,122.47,123.77,122.03,121.6,124.64,129.56,130.43,131.73,134.34,133.61,134.19,134.19,134.19,134.19,133.76,129.7,130.28,133.32,133.76,137.52,133.32,133.76,133.03,135.78,135.93,136.51,137.09,135.35,135.35,130.57,130.57,129.85,128.11,127.39,128.69,126.81,126.38,129.27,126.95,126.95,127.97,126.52,127.1,127.53,132.74,134.77,131.73,131.01,131.3,129.85,129.27,130.43,132.46,134.92,135.93,135.64,135.06,135.06,135.21,133.9,135.64,136.22,136.8,136.22,132.02,131.15,131.3,130.86,129.56,129.27,129.85,133.61,132.74,132.74,132.89,131.15,131.15,129.85,128.11,122.9,124.2,123.48,123.48,123.19,120.3,119.28,121.6,124.93,125.94,126.95,123.62,123.48,123.19,121.02,123.19,123.05,126.81,125.8,127.1,127.1,127.97,129.7,129.85,129.13,126.66,127.39,127.1,128.4,131.3,131.73,132.31,131.73,132.02,132.31,134.63,136.07,134.92,133.9,131.44,133.18,132.17,128.55,130.57,131.88,133.76,134.05,134.48,135.64,133.32,133.47,135.5,136.65,136.94,134.34,136.65,136.51,133.47,134.77,131.3,130.86,130.14,127.24,125.94,125.07,123.48,124.93,126.52,124.49,126.52,126.52,127.1,126.23,128.69,128.84,127.53,127.24,126.23,127.53,127.82,125.65,127.39,126.81,125.22,127.68,132.31,134.05,135.78,136.07,136.51,136.51,136.51,136.36,135.78,138.1,142.3,142.44,142.73,143.31,141.57,142.44,140.13,142.01,141.43,137.81,137.81,138.97,138.25,141.57,141.57,140.56,142.3,144.76,145.05,146.79,146.21,144.47,145.63,148.23,148.23,146.79,147.37,148.52,147.94,145.92,145.92,148.23,151.42,152.58,154.31,153.16,150.84,149.39,152.29,152,152.87,155.47,154.89,154.89,150.55,147.65,149.39,149.97,149.97,151.13,148.52,145.63,145.92,144.47,143.17,143.31,145.92,148.23,149.1,150.26,154.31,158.37,158.37,164.16,163,162.13,162.13,160.68,159.24,159.24,160.39,163.58,161.55,161.55,159.81,160.68,160.68,161.55,164.45,169.66,172.26,173.71,173.71,170.82,175.74,177.48,180.66,177.76,180.37,176.03,176.03,176.03,170.24,171.11,165.61,163.29,165.61,170.53,172.26,176.9,174.87,172.84,173.42,175.16,175.74,178.92,178.05,173.13,174.29,173.71,171.4,164.45,167.63,163.58,161.84,156.92,159.24,160.39,166.18,167.34,163.58,163.58,158.08,150.84,150.84,144.61,141.57,136.94,132.02,124.35,131.44,123.05,135.93,140.85,138.39,139.84,138.54,138.25,132.6,135.5,136.07,141,143.6,140.71,142.15,142.59,139.84,141.86,141.86,141.86,148.81,145.05,142.59,144.33,144.33,142.88,144.33,145.05,144.76,144.76,144.76,140.42,140.42,142.44,141.29,141.29,140.13,138.68,140.56,138.97,138.54,141.29,145.63,144.76,144.61,141.14,141.43,142.59,144.47,145.92,146.79,148.23,148.81,157.79,158.08,160.68,158.95,160.68,160.39,157.21,151.42,144.47,150.84,151.13,151.42,153.16,150.55,148.81,153.16,150.26,154.31,151.71,152.87,152.29,153.16,155.18,159.24,154.6,153.45,152.87,152.58,154.6,155.76,158.37,155.76,157.5,156.92,160.1,158.37,156.63,156.92,160.97,169.66,170.82,170.82,167.63,164.45,165.89,164.74,167.92,166.47,167.34,168.5,170.82,169.95,167.92,167.92,169.08,167.34,160.39,161.84,162.42,163.29,163.29,160.97,160.39,156.34,156.92,157.5,163.29,160.97,163.58,169.95,169.08,171.4,170.82,174.87,176.61,176.61,172.26,171.69,171.4,168.5,169.66,167.34,167.63,168.5,168.5,168.5,168.5,168.5,169.95,170.82,173.42,172.84,172.84,174.87,176.32,176.32,173.71,172.26,173.71,176.32,176.32,174,174.29,174.87,173.13,170.82,168.21,163.87,166.18,170.24,169.37,174.58,174,174.29,174.29,177.48,176.61,182.98,191.95,190.21,187.61,187.03,187.32,195.43,196,192.82,196.87,197.45,193.11,196.29,201.22,201.8,207.01,211.06,207.59,213.95,211.06,212.51,213.67,213.67,213.67,212.22,211.35,211.35,209.32,213.95,225.25,225.25,227.85,226.69,234.51,234.51,240.3,242.91,237.98,240.01,257.09,263.46,262.3,259.7,259.7,254.78,246.09,251.88,252.46,255.07,251.3,258.83,251.01,247.83,242.33,237.41,240.3,244.35,244.93,238.85,241.75,240.3,239.43,236.25,236.25,236.25,243.78,245.8,240.88,237.7,239.14,237.98,237.41,237.41,246.96,238.85,238.85,242.04,243.2,238.56,237.7,237.41,235.67,234.22,237.41,239.72,236.83,239.72,238.27,240.01,237.12,237.41,236.83,234.51,235.09,235.96,236.25,237.98,235.67,240.01,245.51,247.25,248.99,247.83,245.22,242.04,240.88,243.2,243.2,243.49,242.91,241.17,242.91,239.14,238.56,239.72,241.75,240.01,237.7,236.54,235.96,236.54,239.14,239.14,238.27,237.12,240.88,235.09,231.62,227.27,231.91,230.46,230.46,230.46,230.17,231.91,230.75,231.33,231.04,230.46,231.91,233.06,233.35,233.93,239.72,237.98,237.12,237.12,234.8,234.51,234.51,233.06,234.22,236.83,234.22,233.06,231.33,231.62,231.91,235.09,236.25,237.12,234.51,233.64,231.91,231.62,232.77,235.09,233.93,231.33,229.88,230.75,231.04,230.17,233.35,231.04,228.72,228.72,227.27,230.75,229.59,228.14,227.27,229.3,228.72,227.27,229.59,235.67,240.01,237.7,235.96,235.96,232.19,227.27,222.93,215.4,215.4,214.82,213.95,211.64,210.48,212.22,218.88,219.17,215.98,215.11,215.98,222.06,222.35,220.03,221.77,223.8,220.32,220.9,218.01,218.01,220.9,221.77,222.93,220.32,223.51,223.51,223.51,223.51,224.09,223.8,224.96,220.9,214.53,214.53,211.93,211.93,209.03,206.43,207.3,207.01,207.01,199.77,199.19,200.93,202.95,203.24,204.4,203.53,203.24,203.82,203.24,205.85,202.95,204.69,202.08,202.37,207.01,203.82,204.4,203.24,204.4,204.11,203.24,202.37,204.4,206.72,206.43,204.69,203.24,206.14,216.85,218.01,216.56,213.38,209.32,209.32,206.43,215.4,219.46,218.88,220.9,224.09,224.09,226.4,222.64,222.35,222.93,224.67,225.25,225.83,223.22,226.11,229.88,231.33,233.06,232.19,232.48,228.14,226.69,226.69,226.69,227.85,224.09,222.64,226.69,225.83,228.43,228.43,225.54,223.8,224.38,222.93,220.9,221.48,218.88,217.43,214.24,214.24,206.43,212.22,212.22,212.22,212.22,212.22,214.24,211.35,211.35,211.35,218.3,216.85,213.38,213.38,216.56,217.14,215.11,215.11,215.11,215.11,207.01,208.16,208.16,208.16,207.59,211.06,211.06,202.95,201.22,201.22,201.22,202.66,203.24,203.24,203.82,203.82,204.69,202.37,203.53,204.11,202.08,202.08,201.8,203.24,202.37,201.51,200.06,200.64,200.35,198.32,196.87,196.29,196.58,193.98,198.9,195.43,192.82,193.11,194.85,195.14,196,193.98,191.95,191.37,188.19,187.61,195.14,194.85,195.43,196.58,196.58,192.53,192.53,190.21,190.21,187.9,192.53,191.95,195.72,197.16,195.43,196.87,196.58,192.53,192.24,190.79,192.53,196,195.14,195.14,193.11,193.4,193.4,189.64,189.06,188.77,184.71,179.79,179.21,175.74,176.32,173.13,169.95,169.37,166.76,166.18,169.08,170.24,171.97,167.92,165.03,162.71,165.32,165.61,163.29,168.5,169.95,170.24,168.21,167.92,166.47,173.71,179.21,176.32,175.16,178.92,177.48,176.9,178.63,178.92,179.21,177.76,177.48,178.63,177.48,178.05,178.05,176.03,173.71,171.11,173.42,174.29,174.29,176.61,174.87,178.05,176.32,173.71,171.11,170.82,172.84,173.71,169.66,170.24,172.84,169.08,166.47,165.32,165.32,162.13,160.97,160.97,160.97,168.21,164.45,162.13,162.71,163.29,161.55,160.1,157.5,157.79,156.05,156.92,153.16,152.29,153.73,153.73,159.81,162.13,163,162.71,162.71,160.39,161.55,159.81,163,163.87,163.58,161.55,160.68,161.84,166.47,167.05,171.97,172.26,165.89,171.97,173.71,172.55,171.4,171.97,174.29,178.92,179.5,174.87,182.11,179.21,180.66,181.53,177.76,178.92,177.76,175.45,176.61,177.76,176.61,174,175.45,180.08,181.24,174.87,174.58,171.4,170.53,171.4,174.87,172.26,172.84,175.16,171.69,172.26,172.26,169.66,167.92,171.11,168.21,167.63,168.21,163.87,160.1,160.1,160.68,160.39,167.34,168.5,170.82,175.74,174.87,175.16,175.16,176.03,176.9,176.61,174.87,178.05,178.92,178.92,178.92,183.27,184.71,187.03,183.27,177.76,176.61,183.84,183.84,178.34,179.5,182.69,183.27,182.11,182.11,182.98,180.08,184.42,181.24,181.53,179.79,176.9,179.5,177.48,175.16,175.45,175.45,176.03,175.16,178.05,175.74,174.58,174,172.26,173.71,170.82,173.13,173.42,177.48,174.29,174.58,176.9,180.37,182.4,179.79,182.11,181.53,182.98,185.29,182.69,184.13,185,180.37,188.19,190.21,190.79,191.08,191.37,188.48,189.06,189.92,189.64,189.06,190.21,188.77,184.13,185.58,187.03,189.64,189.64,190.21,189.35,188.48,188.48,190.79,189.06,187.03,185.87,185.58,186.74,189.35,188.19,191.66,198.03,198.32,198.03,198.32,199.19,203.53,203.53,209.32,206.72,205.27,209.03,207.59,207.59,205.56,205.27,208.45,205.56,208.45,208.16,207.01,207.87,206.14,206.72,204.11,206.43,207.3,209.61,210.19,210.48,209.61,209.03,211.35,211.35,208.45,207.3,202.37,201.22,207.01,208.16,208.16,212.51,212.22,208.45,207.59,205.56,203.53,203.82,202.66,202.08,207.59,204.4,202.08,205.85,202.37,199.19,197.74,198.32,195.72,199.48,196.87,195.43,194.85,194.85,193.98,193.11,191.95,192.82,192.82,194.27,197.45,194.27,193.4,193.4,194.27,193.69,205.56,206.14,204.69,202.66,203.82,203.53,204.98,204.11,205.27,207.59,208.45,203.24,202.08,201.51,199.48,199.19,200.93,198.61,198.03,198.03,198.03,198.03,198.03,195.43,193.11,191.08,191.08,192.24,197.45,199.48,196.87,194.85,200.93,204.11,201.22,199.19,198.03,198.32,196.87,193.11,194.85,194.85,193.69,198.61,201.8,201.51,205.27,205.27,202.37,203.53,204.11,203.82,204.98,209.03,210.77,209.9,210.48,210.77,210.77,209.61,207.59,206.43,210.48,210.48,210.77,208.45,210.19,206.14,207.59,207.01,210.19,211.35,212.8,210.77,211.64,212.22,211.06,212.51,216.56,217.14,219.75,219.75,221.77,225.83,227.27,227.27,230.46,222.93,221.77,221.77,221.48,216.27,213.09,211.93,211.64,213.95,210.19,205.56,207.59,216.27,217.43,217.72,214.24,214.53,212.51,215.4,215.11,210.48,213.09,217.72,215.11,215.4,217.14,214.53,214.53,214.53,217.72,214.24,211.93,210.77,213.67,212.22,211.35,211.64,211.06,210.77,211.06,211.93,212.51,212.51,216.85,213.38,211.06,209.03,212.22,209.61,212.22,214.53,215.11,209.32,210.77,210.77,222.64,229.59,228.43,226.4,231.33,231.04,233.93,238.56,237.41,246.09,243.49,246.96,244.64,244.64,242.04,242.04,243.49,242.33,237.98,231.62,228.43,230.46,224.67,220.32,218.59,227.56,220.9,222.06,222.06,224.38,224.38,225.83,224.67,224.67,235.38,235.38,230.75,229.3,226.98,226.69,226.69,226.4,224.09,228.43,226.98,224.96,226.69,219.75,223.51,224.67,217.72,212.8,212.8,219.17,218.01,224.09,224.09,223.8,219.17,217.72,221.48,227.56,230.46,226.11,231.04,235.09,236.25,231.62,233.35,233.93,235.38,236.25,235.96,236.83,236.83,236.83,244.93,252.17,253.04,254.2,254.2,253.62,244.35,251.01,253.91,251.01,251.59,244.35,240.3,242.91,237.41,232.77,234.22,235.09,234.51,242.91,240.59,230.46,206.72,209.9,216.27,212.51,216.27,218.59,220.32,223.51,223.51,232.19,226.69,228.43,226.69,226.69,224.96,220.32,219.46,221.19,214.24,215.11,215.4,209.9,202.66,199.77,199.48,195.43,191.66,187.9,191.95,186.45,186.45,186.45,186.45,182.69,182.4,181.24,182.98,180.08,187.32,185.87,178.05,178.05,177.48,177.48,175.45,176.61,174.58,174.58,170.53,171.69,171.69,176.61,172.26,172.84,171.4,170.82,167.05,171.11,163.87,161.84,168.21,172.55,171.11,171.4,168.79,169.95,166.76,165.89,165.89,165.03,159.24,153.45,146.5,144.47,154.89,164.16,163,160.1,163.29,162.13,167.63,168.79,163,160.68,156.92,155.18,155.18,153.73,155.47,156.63,154.6,156.34,156.34,161.84,162.42,160.97,156.92,158.95,153.73,153.45,154.89,157.5,157.5,155.18,155.47,154.02,154.02,154.6,157.5,161.84,160.39,165.89,162.42,160.1,156.63,156.05,155.47,157.21,155.47,154.6,154.89,157.21,155.47,155.47,155.47,155.47,155.47,155.47,151.71,147.65,152.58,153.16,156.34,155.47,160.97,161.26,161.55,161.55,162.13,162.13,164.74,169.95,169.08,168.5,165.89,165.61,163.87,163,157.79,157.79,157.79,156.34,157.21,155.47,155.47,155.18,158.95,158.37,158.37,166.76,166.76,169.37,174.29,178.63,175.16,173.13,177.76,178.92,174.29,167.34,170.24,170.24,166.76,162.42,154.02,154.89,153.45,163.29,159.81,162.71,163.87,158.37,159.53,160.1,160.39,159.24,161.26,161.26,161.26,161.55,161.55,160.68,160.68,157.21,157.21,157.21,158.08,158.08,158.66,166.76,164.74,166.18,165.89,164.45,161.55,161.84,161.26,158.37,156.92,158.37,156.05,161.84,162.42,162.71,164.45,164.45,167.34,171.11,171.11,173.13,171.4,173.42,172.26,168.79,165.61,168.21,173.13,171.4,172.26,167.92,175.16,177.48,174.29,176.03,173.13,174.29,176.03,184.71,183.27,178.63,177.76,174.87,176.61,181.24,180.95,184.42,187.32,193.11,194.27,196.29,191.08,192.24,191.08,190.79,203.82,204.4,210.19,206.72,199.48,201.8,202.37,199.19,204.11,207.87,205.56,205.85,208.16,207.3,207.3,202.66,202.66,204.11,204.4,206.72,207.01,203.53,204.4,201.51,201.8,195.72,200.06,202.08,202.95,201.22,202.95,207.01,210.19,212.51,218.3,221.48,229.88,226.4,232.48,232.48,241.75,245.22,247.25,249.28,241.17,243.78,242.91,248.99,259.84,259.84,259.84,259.84,259.84,259.84,273.31,270.12,265.2,275.04,282.86,283.44,284.02,282.28,285.47,279.39,286.05,295.31,288.07,290.97,301.39,311.23,321.66,303.71,291.26,287.2,283.44,291.26,299.65,298.49,297.63,281.41,291.26,283.15,279.39,291.26,274.46,279.97,287.49,297.63,299.65,290.97,291.84,299.36,302.55,304.28,313.84,317.02,313.84,312.68,310.65,315.29,303.42,297.63,312.39,311.52,307.76,319.92,322.81,321.66,321.66,338.74,345.98,347.13,347.13,372.03,399.83,402.14,408.22,401.85,402.43,401.85,398.38,406.2,416.62,431.09,432.25,420.38,432.83,440.94,440.36,440.36,461.78,470.18,465.26,464.68,435.44,484.94,489.58,461.2,459.18,481.76,480.02,485.81,517.08,524.61,524.61,524.61,524.61,550.09,550.38,558.77,579.04,589.17,631.15,626.81,626.81,564.85,498.55,554.72,544.88,502.32,544.01,550.09,544.01,531.27,546.32,561.38,603.65,580.49,577.3,539.37,549.22,547.19,521.42,521.42,510.42,484.08,549.07,516.5,539.09,559.06,568.91,609.44,590.62,596.41,581.93,597.86,610.89,629.7,625.36,621.02,634.05,629.7,649.97,635.5,649.97,642.73,654.31,638.39,638.39,673.13,673.13,770.12,786.05,777.36,826.58,807.76,822.24,856.98,783.15,813.55,797.63,799.07,867.11,846.84,846.84,865.66,888.82,867.11,917.78,1010.42,1043.72,1043.72,1017.66,952.52,855.53,932.25,875.8,865.66,933.7,975.68,993.05,1003.18,1049.51,1024.9,1023.45,897.51,985.81,1037.93,982.92,935.15,966.99,910.54,828.03,896.06,920.67,856.98,803.42,804.86,825.13,736.83,761.44,809.21,738.27,738.27,706.43,749.86,754.2,781.7,722.35,735.38,636.94,603.65,599.31,759.99,693.4,694.85,712.22,667.34,668.79,665.89,693.4,739.72,775.91,794.73,794.73,777.36,716.56,784.6,815,744.06,744.06,757.09,770.12,744.06,752.75,755.65,725.25,723.8,739.72,781.7,780.25,780.25,778.81,751.3,720.9,719.46,733.93,731.04,755.65,793.28,800.52,826.58,826.58,826.58,781.7,788.94,777.36,799.07,799.07,799.07,787.49,777.36,758.54,758.54,725.25,671.69,671.69,607.99,623.91,631.15,612.33,647.08,621.02,623.91,616.68,642.73,700.64,671.69,651.42,663,635.5,631.15,583.38,546.32,549.8,575.85,596.41,602.2,596.41,569.77,550.96,563.69,570.06,530.11,513.9,548.35,494.21,495.95,518.53,555.01,559.35,562.83],"엔비디아":[null,100,103.88,105.59,107.48,105.69,103.81,101.29,103.08,109.04,111.6,113.52,114.9,118.9,119.65,121.1,124.12,124.12,132.64,123.52,125.98,120.68,120.68,115.33,118.02,115.03,116.56,121.29,120.37,118.89,116.95,116.94,116.94,114.31,116.39,118.89,117.59,118.81,121.35,121.87,123.97,126.37,124.39,123.44,128.83,130.46,129.32,132.63,134.69,134.1,131.58,128.46,122.53,122.98,123.23,121.25,121.23,121.23,125.57,125.22,113.61,114.71,118.04,114.73,116.21,111.93,111.28,110.42,111.63,111.43,111.41,112.06,115.15,115.07,115.94,117.37,119.92,123.74,119.74,122.18,121.07,121.5,122.39,121.75,121.36,123.69,123.15,122.53,113.94,113.09,113.92,113.43,110.54,110.93,110.02,107.96,107.96,112.19,112.26,112.7,114.48,114.96,116.39,118.42,117.6,119.43,117.92,120.57,116.99,117.86,117.41,117.42,116.19,116.38,137.13,143.02,144.59,151.85,154.67,144.4,150.45,153.76,157.04,154.92,156.66,156.31,160.36,160.36,163.79,163.2,163.21,162.4,167.34,166.58,168.59,180.83,169.14,169.55,171.17,171.53,172.27,171.42,177.86,177.6,180.29,179.05,173.92,172.02,165.72,171.57,165.83,163.44,157.52,157.52,161.73,162.22,165.92,173.77,176.24,183.73,181.61,186.49,185.7,187.63,186.66,189.37,190.05,187.85,186.94,189.1,182.86,185.86,183.73,185.97,185.86,188.22,189.04,194.86,192.54,194.58,186.25,176.33,190.39,188.78,186.72,182.56,182.59,179.93,183.78,187.45,186.76,185.2,186.51,186.21,187.31,191.57,192.72,192.72,187.57,187.46,188.33,185.06,191.07,191.76,192.62,191.52,203.63,212.04,211.81,210.11,204.36,202.37,193.33,194.41,198.68,198.62,202.11,202.37,202.79,204.49,204.38,204.97,209.6,213.6,215.87,215.98,220,223.78,223.57,223.38,223.63,222.61,222.3,224.62,218.95,221.24,228.22,230.46,233.82,234.26,232.83,235.94,237,239.72,236.47,232.13,244.36,240.4,242.15,237.4,239.24,238.96,242.04,244.26,243,243,245.29,242.1,238.22,222.07,226.92,223.49,211.03,212.26,213.97,217.06,216.5,220.08,215.76,210.49,210.82,216.57,223.74,221.72,222.5,221.47,220.77,220.77,223.22,222.92,223.18,218.77,225.38,240.21,241.48,243.53,250.99,250.92,252.89,253.34,252.1,252.1,248.85,254.06,253.75,260.16,264.21,270.11,266.59,267.21,275.1,279.08,274.41,277.9,271.91,264.01,241.61,255.04,258.68,245.92,262.39,257.81,263.01,272.95,278.69,275.68,275.68,281.61,273.05,273.77,278.04,278.78,278.19,273.6,262.53,267.43,266.42,273.78,273.42,272.67,277.37,282.37,280.06,281.22,281.9,283.19,272.47,282.17,281.02,273.43,263.39,276.4,254.97,250.25,261.83,261.83,249.92,254.78,255.78,250.29,242.23,243.54,257.67,255.78,265.23,261.73,261.72,268.56,267.24,258.95,258.58,253.11,250.08,244.95,254.63,255.88,254.27,256.8,255.86,263.41,270.28,281.15,283.1,289.18,294.1,287.77,288.71,277.63,278.13,280.06,278.06,276.13,274.39,279.86,280.03,281.83,281.83,281.05,286.03,285.12,291.26,299.43,299.68,299.77,297.23,296.53,294.65,296.87,296.66,301.76,299.9,299.71,294.14,296.56,290.68,283.72,270.34,273.59,266.5,272.31,267.83,273.87,267.77,267.77,274.43,279.63,281.8,286.32,279.85,284.04,281.88,280.61,286.82,284.57,284.94,283.65,281.98,281.19,284.76,288.12,284.93,276.01,276.83,278.65,283.35,285.02,287.2,290.5,292.17,289.95,288.06,289.56,295.57,292.91,291.06,276.79,280.2,286.4,297.14,301.68,307.77,311.93,310.21,314.86,314.09,317.33,317.33,320.75,314.78,308.33,307.36,310.6,308.42,303.22,306.77,312.53,309.7,306.41,307.5,301.05,297.85,300.4,303.46,301.77,302.32,317.72,327.15,323.89,324.17,315.76,305.1,300.47,300.21,277.77,265.83,278.73,266.12,277.93,274.8,270.81,259.1,261.41,249.93,225.45,234.98,224.18,209.86,229.51,238.36,246.59,242.98,239.42,238.62,241.71,232.89,232.53,214.29,225.34,222.94,228.82,185.9,163.6,168.55,163.61,163.61,163.93,173.04,173.8,180.97,177.91,184.77,192.24,177.63,177.63,178.96,166.89,171.69,167.54,168.34,168.33,165.57,162.33,166.13,156.6,152.74,146.49,143.67,143.67,150.48,148.3,151.1,150.93,154.01,144.7,153.97,162.13,158.09,161.2,164.19,168.26,170.08,169.44,168.28,171.53,177.42,177.42,168.2,168.78,178.45,181.06,156.03,148.78,155.33,162.52,163.63,168.66,169.53,172.98,166.67,167.52,165.57,170.91,172.84,174.71,177.89,177.89,177.09,179.25,176.11,179.98,179.41,177.61,175.7,174.4,176.88,177.25,176.96,171.91,168.75,170.31,182.18,183.74,190.64,187.18,191.98,191.01,198.65,197.17,207.96,200.68,196.47,199.97,199.55,200.4,203.01,206.08,206.9,213.25,212.84,215.88,216.83,213.97,217.18,216.55,214.82,208.82,212.79,211.75,210.63,210.63,213.08,215.57,216.13,211.32,201.35,202.75,204.64,204.04,207.11,206.91,203.34,195.72,196.63,192.41,190.86,179.14,183.2,180.42,181.11,176.97,171.57,175.31,172.07,166.56,164.1,164.1,162.05,158.67,157.28,153.15,151.25,161.67,159.73,162.56,164.5,167.81,170.44,165.29,167.62,163.53,163.97,172.84,173.11,174.22,171.58,172.59,171.26,180.06,184.54,185.68,187.87,183.41,184,184,181.15,177.74,177.85,180.96,187.99,189.5,189.11,188.9,191.87,192.4,190.44,193.69,198.6,201.99,196.02,197.93,197.65,198.36,190.75,186.46,182.24,170.48,172.24,173.99,178.93,174.31,171.23,176.43,169.67,168.2,180.4,193.08,189.79,193.59,193.87,183.65,187.05,182.93,182.27,188.81,189.38,189.38,185.61,190.8,203.21,201.98,204.07,207.1,208.4,208.33,205.7,203.74,204.71,203.48,200.05,195.24,197.67,195.06,201.5,200.5,194.19,196.8,196.72,195.64,204.99,205.73,208.4,200.37,204.31,206.93,210.28,210.89,222.01,219.57,219.66,215.36,221.61,221.15,220.57,222.57,231.25,233.79,229.42,229.51,227.27,229.04,237.99,236.98,234.74,235.55,234.91,235.36,236.98,235.81,237.18,230.85,240,235.15,238.76,237.63,238.43,250.1,245.34,246.74,246.74,245.04,236.57,234.78,236.77,236,239.88,239.88,241.92,245.72,253.33,253.24,254.55,258.1,259.48,266.21,270.63,270.01,269.78,269.78,270.42,267.8,262.66,266.03,271.24,266.9,268.02,271.26,271.77,274.75,276.22,284.88,279.57,277.64,281.44,281.83,281.83,280.32,282.77,285.88,283.19,271.57,280.35,277.6,277.91,267.3,271.71,279.4,283.5,287.45,284.44,297.31,302.87,308.13,306.14,327.63,327.63,335.3,355.79,349.01,332.47,308.97,296.27,302.6,285.59,305.34,312.53,300.61,321.66,308.98,300.78,277.49,295.17,278.65,244.56,272.29,222.05,245.64,229.3,240.78,232.62,240.46,281.72,277.69,290.83,285.73,300.27,298.02,274.81,288.83,275.76,303.45,292.85,301.81,297.29,297.29,305.09,321.03,317.51,333.18,330.49,324.53,304.7,323.52,321.1,327.41,335.87,329.41,337.43,330.45,319.71,329.33,332.1,336.68,344.68,353.31,364.75,352.85,351.84,363.17,383.98,395.72,398.21,405.65,396.85,408.2,408.2,394.25,385.54,383.81,401.38,398.25,399.11,396.59,396.45,403.39,398.19,409.09,423.6,397.8,403.96,414.87,410.11,417.68,416.87,418.82,430.83,427.36,417.66,429.17,414.02,416.05,429.52,430.98,434.7,434.7,444.96,446.43,462,475.25,473.91,454.6,469.28,462.51,458.33,461.35,475.33,467.09,472.07,458.1,461.03,471.29,461.98,473.28,480,480.03,497.92,507.76,510.42,512.63,506.48,504.92,490.67,517.37,517.49,522.96,557.92,554.47,548.94,549.06,573.59,575.25,576.6,577.64,571.09,594.58,604.84,625.03,648.8,588.6,570.83,570.83,538.75,575.01,556.78,550.12,582.13,587.5,565.95,563.64,551.24,566.07,571.52,548.28,558.42,582.19,589.49,598.11,611.89,615.69,590.72,616.96,621.21,631.5,625.83,622.4,643.35,644.35,637.43,631.77,624.6,610.41,617.09,611.63,604.23,614.6,594.29,605.85,571.03,588.99,566.83,568.94,588.78,623.82,640.36,658.54,616.43,577.5,606.81,608.56,601.33,611.2,607,607.29,607.81,591.87,594.23,585.99,598.52,598.52,599.72,606.06,605.54,612.53,605.81,613.15,615.34,603.73,584.77,586.65,588.5,601.87,604.21,598.87,603.34,600.2,602.93,600.49,588.32,587.62,587.62,583.38,585.34,594.49,590.39,593.04,606.21,570.47,603.46,600.42,616.01,609.82,611.95,596.96,581.55,581.55,589.04,604.44,627.13,620.12,617.44,607.59,584.18,590.21,587.44,598.62,613.08,611.89,617.94,614.63,652.97,645.03,667.69,689.69,676.6,676.6,693.28,674.1,670.62,675.03,649.21,639.55,655.69,601.81,620.21,625.97,606.27,579.07,559.42,563.55,524.28,566.21,563.86,587.61,581.39,596.55,601.07,603.34,575.35,580.93,596.33,591.1,571.76,566.89,580.63,585.56,582.1,603.65,624.61,624.61,632.56,626.86,639.62,647.46,651.22,687.8,709.08,690.88,729.78,719.62,694.71,686.09,694.65,671.58,690.34,699.97,695.61,690.86,693.04,678.78,670.97,649.01,653.86,656.78,669.86,645.14,646.98,622.2,617.99,644.12,640.61,633.84,636.1,660.83,677.98,706.03,707.64,710.01,700.42,734.63,734.63,735.53,758.77,767.43,794.95,796.79,789.46,785,788.02,806.12,814.87,804.45,805.44,843.74,842.91,833.34,854.12,861.83,868.54,860.64,903.79,905.68,904.58,914.05,926.49,926.49,936.05,921.28,900.07,906.74,927.64,915.77,897.3,857.72,821.3,849.28,841.7,877.78,886.11,884.48,872.54,868.65,881.99,889.18,881.81,893.16,896.1,916.86,933.27,921.02,917.81,901.57,890.85,900.17,912.97,902.2,879.95,861.05,895.33,941.37,993.01,985.55,1004.54,997.99,1023.67,1026.03,1012.32,1014.86,1012.82,1033.04,1033.04,1024.85,1010.24,1002.92,1016.53,1001.79,1005.86,1010.33,1005.86,990.39,954.8,960.81,992.24,1016.71,998.58,979.54,936.08,927.85,936.85,938.02,892.35,924.86,936.12,953.08,942.05,935.9,934.81,946.93,983.43,988.67,1004.95,1008.03,999.57,1026.21,1027.74,1047.64,1117.78,1105.75,1127.91,1156.22,1167.98,1193.94,1202.85,1347.7,1345.48,1393.06,1386.41,1332.23,1374.34,1374.34,1357.83,1365.88,1323.28,1432.45,1491.69,1445.16,1435.66,1477.63,1477.63,1424.67,1509.37,1477.72,1421.59,1452.84,1388.04,1358.37,1466.46,1439.28,1378.86,1365.65,1273.53,1281.49,1377.46,1283.75,1257.25,1253.54,1314.87,1329.56,1340.42,1340.42,1399.43,1371.26,1356.74,1337.98,1330.06,1362.17,1324.59,1248.34,1274.3,1232.2,1239.12,1257.98,1266.21,1201.81,1218.41,1218.41,1171.42,1133.61,1092.14,1057.05,1056.96,1009.56,1029.82,992.38,1032.9,1107.34,1114.21,1141.53,1083.01,1099.79,1118.28,1135.47,1207.69,1167.85,1083.05,1097.43,1198.19,1198.91,1108.29,1069.17,1069.17,1057.77,1012.41,1073.96,1092.46,1102.77,1061.71,1095.31,1072.43,1037.24,965.61,972.93,1040.77,1024.67,999.43,964.61,1038.91,1107.79,1120,1196.29,1209,1199.5,1159.25,1273.04,1252.32,1276.16,1295.92,1252.23,1233.96,1208,1237.31,1172.69,1103.76,1094.77,1045.52,991.16,972.48,1004.09,961.36,961.36,985.1,1003.87,971.49,912.74,882.53,900.03,849.66,832.79,894.61,838.76,883.35,886.47,919.57,852.19,844.54,766.53,795.7,752.06,731.49,800.72,780.73,822.02,765.99,774.4,754.96,764.18,730.54,767.67,807.28,850.7,850.7,844.41,828.49,886.01,846.58,849.56,855.9,843.32,816.19,767.62,707.61,716.16,747.41,705.53,718.15,718.15,749.17,739.85,733.75,774.49,762.87,722.76,702.86,685.54,656.78,656.78,676.72,684.23,717.15,716.25,685.22,682.06,685.77,695.17,712.81,728.14,768.43,805.29,816.28,783.22,769.88,747.68,804.52,813.3,821.39,833.96,837.81,854.4,868.97,858.75,804.66,772.69,818.41,811.4,846.08,860.69,853.77,829.17,848.98,807.19,770.33,776.98,778.84,810.08,735.33,714.57,699.51,682.6,630.28,617.16,617.16,608.93,620.19,632.67,650.63,655.96,593.83,593.69,584.69,596.86,605.18,595.86,599.71,568.05,566.01,552.99,561.36,575.96,552.63,548.97,565.83,595.46,597.35,593.78,546.12,527.76,523.96,520.07,540.87,507.72,537.61,541.19,544.99,551.45,563.75,569.77,599.71,583.2,595.86,625.62,610.38,612.46,597.81,606.94,640.18,646.74,660.35,623,712.27,738.36,736.91,753.69,719.5,708.97,696.85,692.69,725.29,747.04,747.04,735.78,715.75,707.25,765.31,774.9,763.19,751.16,722.98,729,776.44,768.84,792.99,817.28,799.28,766.63,749.4,735.06,727.42,746.23,693.68,687.67,687.67,638.6,634.75,660.4,660.89,660.89,647.37,667,645.11,671.97,706.75,719.46,723.62,746.68,764.23,764.23,800.54,785.85,758.17,806.74,867.97,871.23,873.85,895.51,920.97,866.57,883.53,947.11,981.75,954.21,953.71,1002.74,1004.18,1010.15,961.67,985.33,1038.82,1029.46,995,967.24,967.24,934.09,938.56,1070.16,1053.07,1062.79,1049.9,1026.48,1054.34,1080.38,1065.19,1053.16,1093.54,1059.85,1038.55,1038.6,1088.21,1095.67,1155.05,1163.37,1171.28,1184.8,1196.97,1229.67,1211.03,1199.82,1194.35,1220.31,1238.35,1256.17,1264.67,1241.51,1215.65,1222.7,1222.7,1247.21,1228.67,1198.19,1196.74,1210.08,1221.12,1251.19,1263.13,1225.73,1226.41,1222.93,1186.7,1219.04,1231.25,1254.9,1307.41,1275.75,1257.3,1246.44,1297,1318.3,1292.07,1306.27,1292.39,1281.63,1309.35,1321.11,1364.75,1432.58,1413.86,1409.88,1387.81,1381.03,1717.58,1761.27,1761.27,1813.95,1710.98,1798.53,1778.5,1771.44,1748.06,1694.74,1741.55,1753.31,1785.51,1855.15,1944.47,1928.91,1930.67,1930.67,1981.14,1946.64,1945.73,1908.83,1837.51,1893.77,1859.45,1846.11,1913.04,1918.06,1918.06,1913.71,1904.04,1922.13,1907.52,1917.69,1985.39,2079.23,2056.26,2101.12,2147.83,2128.98,2058.56,2003.8,2017.5,2065.75,2055.49,2075.75,2114.19,2113.24,2103.2,2001.99,2013.11,2020.58,2053.91,2019.85,1924.43,1916.92,1847.6,1978.65,1987.11,1966.58,1960.16,1958.12,2124,2065.26,2130.74,2132.87,2081.09,2118.03,2206.17,2227.88,2232,2193.74,2193.74,2195.5,2128.25,2091.17,2060.92,2043.1,2029.17,2056.98,2061.32,1985.3,1988.29,1968.12,1910.19,1854.92,1881.74,1909.42,1895.35,1920.54,1948.63,1967.17,2025.19,1967.98,1991.68,2020.94,2069.51,2047.39,2071.14,2116.72,2123.01,2055.9,2084.57,1987.02,1908.24,1903.95,1871.66,1943.47,1974.58,1889.38,1823.67,1831.54,1861.44,1844.21,1914.08,1967.48,2035.27,2069.01,2078.24,2106.23,2123.23,2185.87,2198.76,2245.61,2210.88,2237.65,2229.42,2279.66,2258.63,2203.1,2203.1,2160.59,2181.66,2162.62,2177.05,2115.09,2114.87,2058.11,2105.87,2057.8,2107.22,2148.38,2108.63,2155.21,2174.7,2186.55,2210.97,2264.65,2243.26,2175.74,2215.49,2208.25,2208.25,2228.56,2234.8,2239.55,2239.55,2178.32,2151.23,2170.63,2220.33,2363.05,2403.17,2457.89,2479.23,2474.17,2474.17,2549.78,2534.9,2582.57,2690.38,2697.75,2707.65,2774.99,2786.52,2760.02,2824.87,2838.85,2782.45,2850.29,2991.97,3135.42,3085.27,3170.11,3149.39,3262.09,3267.29,3261.87,3342,3285.83,3283.8,3283.8,3140.85,3051.31,3551.75,3564.36,3576.8,3559.12,3512.18,3577.7,3720.93,3854.7,3887.57,4011.31,4190.8,3958.3,3878.98,4156.61,4110.25,3977.12,3972.28,4000.23,4042.87,4086.92,4134.99,4264.06,4296.3,4185.91,4081.4,4086.2,4086.2,4086.51,4045.31,4023.24,3884.91,3980.01,3940.44,3859.99,3936.19,4097.95,3988.06,3889.25,3953.19,3800.34,3829.1,3446.01,3596.07,3727.44,3603.26,3736.89,3967.67,3968.66,3907.38,3755.39,3880.93,4015.33,4166.87,4095.15,4088.73,4013.43,4064.58,4088.14,4131.42,4279.48,4267.22,4182.2,4286.26,4313.67,4293.95,4694.13,4814.88,4814.88,5150.98,5192.76,4997.17,4957.96,5200.68,5265.66,5537.14,5471.93,5466.95,5507.74,5467.95,5661.96,5861.39,5964.05,5923.35,6131.37,6131.37,5914.3,5723.91,5341.32,5702.2,5716.22,5607.24,5586.89,5621.25,5547.54,5801.24,5801.24,5690.45,5797.63,5941.44,6101.07,5761.45,5844.66,5808.48,5714.41,5335.9,5476.09,5333.18,5586.89,5543.92,5166.76,5077.67,5112.94,5046.47,4691.01,5292.03,4938.84,4851.1,4542.68,4714.53,4473.04,4747.09,4737.14,4930.24,5252.23,5339.97,5556.13,5633.92,5879.03,5754.66,5811.19,5595.93,5850.54,5718.94,5802.15,5680.5,5317.81,5398.3,5398.3,4884.12,4803.17,4848.39,4650.31,4814.92,4888.64,5287.05,5387.9,5386.09,5281.18,5227.36,5126.96,5330.47,5245.9,5257.66,5466.14,5585.53,5609.5,5490.11,5491.92,5291.12,5374.79,5555.68,5649.29,5775.92,6009.72,5998.87,6096.55,6096.1,6243.98,5951.39,6137.7,6192.42,6240.81,6499.04,6493.61,6311.36,6349.8,6400.9,6354.78,6387.79,6301.41,6003.84,6123.23,6152.63,6327.19,6584.96,6732.84,6676.31,6569.13,6706.16,6614.81,6636.97,6420.8,6338.04,6648.28,6597.63,6632.9,6419.45,6151.27,6191.97,6120.52,6120.52,6252.12,6269.3,6343.02,6563.71,6560.09,6441.61,6277.44,6108.31,6300.06,6210.97,6071.23,5969.47,5896.66,5829.73,5909.78,6091.58,6316.34,6341.21,6341.21,6328.09,6196.04,6217.75,6073.04,6254.83,6533.41,6757.72,6337.59,6336.23,6336.23,6146.3,6025.1,5958.62,6161.22,6040.47,6227.7,6227.7,6368.8,6650.99,6657.77,6449.75,5355.34,5833.35,5594.12,5637.08,5429.96,5275.75,5365.74,5645.22,5819.33,5871.79,6040.47,6005.65,5930.58,6118.26,6279.25,6279.25,6304.13,6296.44,6336.23,6079.37,5891.69,5726.62,5936.91,5433.58,5649.29,5158.17,5245.45,5304.69,5000.34,5096.21,4837.99,4918.48,5234.14,5226.91,5502.32,5405.54,5220.12,5314.64,5360.32,5322.78,5490.56,5458,5144.6,5039.23,4959.64,4901.3,4981.35,4993.56,4603.73,4265.01,4415.6,4355,5170.38,4864.67,5016.62,5006.67,5074.05,4725.38,4589.71,4589.71,4382.59,4472.13,4644.88,4813.11,5020.24,4917.13,4930.24,4925.72,5047.37,5178.07,5147.31,5134.65,5293.84,5307.86,5275.3,5562.46,5875.86,6120.52,6097.46,6123.23,6130.92,6077.11,5960.43,6007.01,5937.37,5937.37,6127.76,6096.55,6294.63,6111.02,6212.78,6386.43,6418.09,6330.81,6409.04,6450.2,6510.34,6459.24,6557.38,6420.35,6543.36,6517.58,6579.08,6579.08,6505.37,6519.84,6688.52,6978.41,7010.51,7133.97,7144.83,6932.73,7111.36,7205.88,7205.88,7156.13,7235.73,7365.97,7421.14,7458.22,7419.79,7719.62,7749.91,7823.63,7796.95,7750.37,7553.65,7723.23,7857.09,7846.24,7993.22,7937.14,8107.18,8043.87,7856.19,8140.19,8061.5,8113.96,8175.01,8262.29,8233.35,8283.1,8212.1,8231.54,8160.54,8231.09,7943.02,7932.16,7913.17,8049.29,8131.6,8220.24,8212.55,8147.88,7876.99,7876.99,7723.23,7716,7763.03,7553.19,7611.53,7722.33,8019.45,8012.21,8041.61,8038.44,7908.65,7701.07,7970.15,7989.6,8303.45,8069.19,8003.17,8035.73,8058.34,8223.86,8437.76,8467.61,8542.23,8484.79,8390.73,8368.12,8552.18,8708.65,8283.1,8516.45,8141.55,8132.5,8222.05,8285.81,8259.58,8192.65,8152.85,8237.87,8423.29,8659.81,9091.24,9363.03,9175.35,9157.26,9355.79,8985.42,8828.04,8505.6,8508.76,9001.7,8735.33,8764.27,8450.42,8600.11,8438.67,8201.7,8435.05,8169.13,8089.54,8255.51,8041.61,8151.95,8151.95,8004.52,8136.57,8206.22,8121.65,8293.05,8249.18,8391.18,8364.95,8311.14,8182.25,7914.98,7972.41,8037.08,7730.47,7875.18,8184.96,8307.07,8556.7,8529.56,8529.56,8616.39,8511.93,8481.18,8434.14,8540.42,8507.4,8467.61,8552.18,8368.12,8359.98,8363.6,8402.94,8282.19,8459.02,8421.93,8421.93,8052.91,8290.33,8359.07,8487.05,8432.79,8525.49,8661.16,8705.94,8643.53,8393.89,8155.57,7877.44,7772.98,8384.85,8594.23,8526.4,8594.69,8454.04,8267.27,8267.27,8364.95,8501.07,8497.46,8584.28,8662.52,8721.31,8843.87,8361.33,8013.11,8252.35,8142.45,8277.67,8291.24,8041.61,8260.03,8355.91,8412.89,8282.19,8151.5,8285.81,8227.47,8158.28,8075.07,7810.06,7943.02,7923.12,8080.5,7744.04,7575.81,7469.53,7886.94,7947.99,8022.16,8022.16,8033.46,8054.27,8234.26,8317.02,8530.47,8561.22,8886.83,8993.56,8970.04,9120.63,9137.82,9039.23,9157.72,9028.38,9418.65,9795.82,9640.25,9462.97,9025.21,8974.56,8975.92,8886.38,9398.76,9564.73,9732.05,9923.8,9984.4,10212.78,10660.94,10189.71,10054.04,9976.71,10106.05,9926.96,9737.93,9737.93,9716.68,9614.47,9689.09,9548.45,10146.3,10076.65,9711.7,9888.52,9275.3,9435.39,9415.04,9063.65,9264.89,9279.37,9607.69,9379.76,9254.95,9528.09,9528.09,9435.84,9046.47,8999.43,8852.01,8706.84,8817.18,9048.73,8935.22,8810.85,8810.85,8843.41,8905.82,9230.98,9170.38,9540.31,9204.3,9578.29,9609.95,9379.31,9171.74,9192.99,9374.34,9590.05,9440.81,9353.98,8886.83,8909.44,8592.88,8820.35,9078.58,9344.94,9584.62,9913.85,9903.45,10128.21,9838.33,9836.07,10134.09,10188.81,10182.48,10175.69,9937.37,9838.78,9806.67,9710.34,9428.15,9634.82,9481.51,10310.01,9838.33,9984.4,9833.35,10148.56,10331.26,10417.64,10417.64,10208.25,10115.09,9874.96,9871.79,9540.31,9595.03,9673.26,9919.28,10051.78,10282.87,10350.25,10198.3,10156.25,10178.41,10349.8,10275.18,10328.09,10440.25,10579.99,10803.84,10819.22,10739.17,10423.06,10368.8,10234.94,10334.43,10007.91,9823.85,9683.66,9817.52,9789.49,10038.21,9596.83,9540.31,9768.23,9855.96,9740.19,9662.41,9254.49,9137.82,9347.2,9050.54,8212.55,8440.47,8080.04,7637.76,7856.64,7515.66,7364.61,7061.16,7030.41,6826.91,6601.7,5676.88,7464.1,7026.79,6751.84,6751.84,6805.65,6898.81,7085.13,7085.13],"테슬라":[null,100,102.94,102.41,106.44,105.96,105.9,106.04,109.19,109.49,108.88,111.58,111.72,115.05,114.45,114.87,117.56,117.56,120.97,121.09,118.3,117.76,117.76,119.57,125.08,124.95,126.2,127.45,126.67,126.59,126.52,131.01,131.01,129.82,131.35,134.33,134.86,137.17,140.3,140.23,139.15,139.39,138.11,138.83,137.35,138.62,138.5,142.05,141.89,144.42,148.34,148.36,154.63,154.84,154.16,148.21,150.01,150.01,152.86,150.72,141.06,141.62,135.69,137.76,137.77,138.03,138.63,138.43,136.99,136.04,134.95,134.29,135.65,142.17,140.92,144.4,144.1,144.33,138.14,140.52,140.4,145.02,148.91,152.89,152.85,153.15,153.36,164.5,167.36,162.56,164.6,166.72,172.14,170.12,163.58,167.52,167.52,166.11,165.45,168.36,166.7,168.4,169.74,172.92,170.92,170.07,173.07,177.9,175.73,171.39,162.81,169.92,169.28,177.03,179.21,178.05,178.99,174.07,174.69,168.68,172.51,171.28,171.02,167.44,170.95,174.59,179.17,179.17,184.66,187.92,187.56,187.28,191.39,194.44,198.19,203.89,196.9,197.83,207.17,209.76,206.83,204.66,203.78,205.12,207.42,210.84,211.3,208.02,199.69,204.57,198.79,199.27,194.31,194.31,180.24,170.18,172.6,174.16,180.32,181.58,178.22,180.62,176.1,180.88,179.24,181.8,180.97,188.75,187.14,189.48,184.31,184.64,178.25,176.1,179.58,191.27,196.68,195.72,201.26,200.33,195.85,197.21,200.47,199.66,199.98,193.93,191.47,186.18,188.1,194.4,194.48,191.79,190.48,191.41,194.62,196.12,195.85,195.85,192.64,189.86,193.21,189.23,200.41,199.9,201.81,208.1,209.3,212.16,206.7,206.05,201.95,193.47,190.11,190.25,187.89,187.14,187.96,188.2,191.84,195.63,195.81,196.66,188.98,195.95,195.4,196,195.94,193.2,196.04,198.19,193.87,190.17,185.72,185.89,179.56,179.74,176.82,176.38,182.69,176.93,164.91,168.67,166.85,168.65,167.74,166.96,166.96,173.8,170.11,171.54,172.2,173.61,170.13,175.13,172.26,172.26,173.89,174.58,174.99,169.47,170.19,168.91,168.18,167.36,172.62,171.51,173.65,181.25,187.93,186.82,186.2,189.26,186.74,182.45,181.29,182.76,179.2,179.2,174.84,171.73,173.78,171.57,176.63,174.82,173.37,174.45,185.38,183.88,184.49,186.23,185.28,185.28,187.39,191.3,189.88,192.88,193.73,194.41,190.6,186.06,188.93,192.61,190.57,195.24,192.46,189.43,183.57,184.04,190.11,173.71,171.06,173.98,178.35,177.61,184.09,184.87,184.87,184.48,183.67,190.76,194,196.96,193.41,189.05,182.36,184.67,183.69,180.86,183.12,181.35,180.29,190.4,188.37,179.99,179.42,177.08,172.79,171.13,174.43,170.33,166.17,167.62,153.84,142.05,146.65,146.65,139.13,147.42,158.12,168.47,164.93,159.62,167.91,165.83,162.05,165.5,160.47,158.53,161.65,165.36,159.94,156.15,156.2,154.68,157.32,162.05,161.96,165.27,165.95,156.75,162.06,166.84,166.4,169.09,168.08,165.9,160.89,156.6,157.87,156.8,152.54,156.77,151.55,153.78,153.11,153.66,153.66,156.37,160.75,156.9,160.81,163.52,160.43,176.06,174.18,175.05,183.01,188.89,189.99,197.12,197.37,204.35,194.27,199.6,191.5,183.85,183.51,188.46,189.84,192.83,188.98,184.64,171.3,171.3,170.36,170.22,175.52,177.7,175.76,174.52,175.71,170.88,177.82,178.46,176.46,172.8,167.08,163.9,170.13,168.98,163.76,159.9,164.29,165.78,192.62,191.86,188.46,209.16,204.08,194.22,195.89,196.4,191.57,186.64,184.85,168.35,169.97,177.38,177.24,176.39,177.89,175.94,171.85,168.08,167.05,166.23,166.23,159.23,154.7,154.82,145.06,157.33,153.99,160.1,159.51,162.67,162.47,157.03,164.78,164.4,164.82,165.14,165.86,170.6,169.46,145.9,171.21,165.88,162.45,155.3,144.35,138.07,144.82,141.56,138.99,142.6,143.05,152.42,149.77,145.43,143.27,143.8,162.09,158.98,173.51,182.34,184.52,181.79,185.88,189.72,190.89,188.13,187.94,191.86,193.64,193.15,182.55,186.66,189.56,192.01,195.24,194.78,191.49,186.36,186.36,179.55,190.67,189.52,191.7,188,193.13,197.55,198.21,198.21,200.07,197.26,201.22,202.11,202.02,207.63,201.53,192,185.72,183.48,173.79,176.21,162.78,162.78,179.69,174.21,183.98,183.39,170.89,165.51,175.06,184.58,184.8,186.55,190.1,191.36,184.27,189.8,190.69,191.39,166.56,166.56,164.72,158.48,160.64,163.69,163.32,163.92,170.15,169.18,172.04,172.42,177.08,174.81,169.46,168.51,172.39,171.82,169.82,167.39,169.66,169.66,168.42,166.73,160.48,162.4,164.64,164.14,173.44,176.27,162.45,157.25,152.39,152.22,152.42,156.58,160.31,156.15,159.23,159.78,151.78,148.5,147.39,150.77,151,145.77,143.51,147.56,151.45,153.54,154.22,159.35,157.54,160.8,147.56,151.52,150.55,150.06,152.12,147.91,147.52,146.79,150.64,149.46,150.58,150.58,144.79,145.42,142.54,136.46,129.58,133.06,131.53,128.95,134.51,140.54,140.71,136.14,134.92,133.34,131.99,125.1,128.02,127.82,125.82,116.29,113.16,113.01,106.2,107.73,105.05,105.05,103.98,104.62,103.72,102.03,98.62,106.68,108.33,113.49,112.69,117.31,119.63,115.31,117.88,118.43,124,123.84,124.78,121.02,122.26,123.24,121.1,120.83,122.8,123.14,125.18,123.74,129.44,129.44,128.45,126.93,126.78,131.66,131.48,135.05,139.69,139.08,140.44,139.71,142.27,140.89,143.37,145.96,126.09,125.66,129.92,133.5,133.14,128.86,129.13,125.82,127.16,128.63,131.32,129.5,126.2,129.5,121.02,118.83,121.2,125,124.46,121.69,122.42,116.49,118.48,117.97,118.8,122.17,124.32,124.32,123.99,121.61,126.51,125.34,127.73,129.8,136.17,135.49,135.12,133.8,134.89,134.18,135.89,132.59,132.93,123,126.03,133.66,133.43,132.73,134.84,133.98,128.41,127.53,131,132.28,134.75,134.87,136.6,141.6,142.11,143.14,144.36,141.59,139.69,140.84,140.34,165.14,180.82,180.59,174.25,173.59,173.54,172.65,174.94,174.81,179.96,184.9,185.78,190.16,192.83,190.73,192.51,194.07,192.86,198.12,194.09,195.53,183.52,185.34,181.25,182.56,182.56,181.82,184.53,185.26,183.52,182.05,185.09,187.1,192.23,194.36,198.2,197.49,210.23,208.84,216.65,222.65,223.5,231.01,234.34,234.34,237.47,237.16,228.52,230.52,237.1,244.12,248.82,258.48,271.2,265.24,263.49,289.23,296.42,285.72,282.96,281.31,281.31,301.54,313.86,315.31,311.25,307.5,312.39,320.16,353.12,358.5,429.82,488.82,404.86,412.72,412.23,425.02,426.73,422.82,443.05,440.86,440.86,473.03,505.55,495.62,496.5,459.46,440.79,429.16,374.17,368.1,409.78,410.82,413.02,399.26,387.66,335.04,355.61,349.5,308.89,301.22,245.26,237.06,199.05,235.65,235.59,239.32,278.28,297.16,291.05,283.44,276.7,288.75,265.37,250.44,264.51,284.48,300.57,302.44,315.75,315.75,358.71,391.19,402.18,410.65,415.44,411.29,378.42,403.43,388.84,399.6,440.16,423.83,441.13,430.86,386.47,419.46,423.33,431.24,429.85,451.55,447.07,446.03,435.86,442.68,440.39,448.36,445.26,449.42,456.05,450.15,450.15,451.24,451.99,444.05,460.13,494.9,485.79,486.56,476.32,488.05,523.46,518.36,564.86,536.09,515.39,546.04,541.21,546.53,553.24,551.55,547.93,552.04,529.48,543.33,528.87,556.21,595.04,616.98,666.04,666.04,755.82,765.89,752.68,768.33,851.19,824.96,835.84,851.94,826.94,827.05,905.38,864.25,877.46,833.79,780.85,848.4,813.63,826.09,819.69,788.43,818.32,819.42,818.33,820.84,800.52,781.71,757.36,856.76,893.26,909.63,1011.54,1039.89,1035.17,1103.12,1129.65,1109.94,1114.97,1186.52,1233.68,1219.71,1373.01,1308.89,1232.63,1121.4,1152.59,1152.59,909.82,1009.2,1023.14,1026.95,1156.17,1239.21,1217.17,1166.67,1218.25,1238.19,1168.87,1048,1068.47,1122.33,1160.52,1154.65,1182.04,1234.8,1143.69,1172.87,1140.63,1171.82,1173.53,1195.79,1218.66,1230.64,1271.01,1236.79,1211.41,1187.06,1162.56,1164.49,1173.17,1158.95,1157.99,1170.11,1118.7,1131.95,1069.16,1103.52,1167.96,1159.92,1207.06,1184.63,1160.69,1130.66,1149.31,1134.51,1125.53,1124.4,1216.76,1340.83,1375.63,1349.01,1437.84,1530.23,1581.53,1581.53,1613.93,1563.89,1611.18,1567.26,1634.93,1650.52,1768.23,1790.6,1665.51,1727.75,1680.69,1762.91,1744.78,1715.9,1807.19,1914.92,1790.54,1764.31,1779.85,1823.36,1823.36,1828.65,1834.99,1914.31,1944.32,2010.72,2025.43,2082.93,2248.42,2424.7,2235.05,2340.44,2354.14,2328.21,2276.3,2276.3,2326.97,2343.22,2328.18,2332.73,2426.85,2433.16,2381,2301.84,2186.39,2313.91,2404.78,2354.91,2341.96,2348.13,2378.96,2340.5,2217.5,2236.35,2248.64,2248.64,2193.81,2199.12,2169.45,2152.7,1968.65,1925.5,2044.47,1879.7,1861.19,1979.47,1891.33,1799.75,1712.24,1647.52,1551.22,1855.9,1840.69,1927.59,1911.42,1950.57,1864.99,1933.68,1799.64,1804.35,1846.04,1824.43,1736.57,1764.45,1704.72,1684.27,1751.31,1840.33,1823.3,1823.3,1904.03,1905.6,1848.71,1884.06,1865.38,1934.15,2100.4,2017.5,2035.74,2038.3,1969,1981.02,2050.26,1982.94,2009.7,2033.95,1941.75,1913.26,1865.32,1954.7,1887.09,1855.95,1848.63,1828.24,1852.57,1733.18,1700.56,1625.31,1575.16,1624.9,1589.33,1592.19,1552.49,1616.74,1600.48,1670.91,1666.09,1705.87,1738.17,1722.65,1722.65,1719.02,1667.27,1578.33,1650.55,1667.3,1663.06,1649.8,1681.05,1680.42,1701.91,1651.4,1666.58,1698.9,1717.39,1710.56,1718.49,1809.03,1873.09,1851.19,1897.61,1875.68,1872.76,1867.86,1870.56,1870.56,1817.33,1776.19,1798.67,1810.08,1889.29,1842.01,1800.24,1792.58,1775,1780.51,1819.86,1805.51,1788.89,1772.69,1811.92,1776.55,1782.61,1866.29,1893.43,1955.34,1955.53,1958.78,1969,1926.21,1966.61,1956.22,1950.24,1990,1976,1890.59,1834.22,1898.36,1855.6,1874.3,1946.05,1952.09,1959.55,1931.89,1961.54,2013.86,2027.11,2022.62,2017.94,2021.19,2021.19,2074.5,2077.12,2079.85,2028.63,2047.17,2051.28,2082.52,2085.72,2092.6,2011.82,2037.2,2071.8,2076.49,2133.66,2180.42,2142.39,2152.73,2136.66,2135.95,2153.33,2150.74,2156.69,2186.62,2164.24,2182.01,2219.98,2234.75,2254.7,2322.78,2397.39,2381.3,2385.52,2463.22,2506.42,2823.77,2806.06,2859.59,2967.54,3069.38,3330,3229.18,3344.52,3388.74,3367.2,3204.22,2820.03,2942.5,2930.26,2847.36,2792.17,2906.07,3000.52,3020.83,3132.91,3187.5,3055.68,3074.89,3074.89,2980.99,3132.72,3154.13,3017.03,2988.37,2796.52,2780.1,2897.86,2945.28,2765.75,2802.2,2662.73,2640.96,2689.12,2553.92,2569.49,2479.58,2585.91,2779.72,2939.88,2939.88,3014.11,2999.04,2992.75,2949.08,2911.72,3305.73,3167.44,2998.07,2933.54,2829.56,2915.41,2932.72,3047.94,2842.23,2891.97,2891.97,2839.34,2743.29,2745,2600.71,2562.41,2530.45,2582.82,2284.4,2331.93,2580.92,2565.85,2495.34,2455.34,2544,2499.97,2540.36,2567.92,2492.29,2369.54,2412.96,2541.55,2544.19,2414.59,2361.22,2361.22,2263.54,2105.14,2206.34,2231.42,2398.28,2381.58,2424.34,2312.48,2309.72,2216.84,2271.45,2366.7,2309.75,2191.41,2111.56,2209.43,2315.07,2401.5,2494.6,2538.05,2738.69,2752.82,2793.63,2784.59,3008.32,3029.62,3014.24,2969.09,2988.35,3156.03,3006.72,2881.36,2913.04,2825.51,2688.96,2719.32,2816.91,2713.95,2713.95,2767.1,2832.84,2692.46,2779.47,2769.19,2749.82,2414.78,2428.8,2417.78,2399.18,2487.85,2505.24,2624.73,2406.13,2385.1,2168.71,2204.33,2022.37,2005.84,2120.43,1995.84,2098.45,1955.72,1954.65,1829.23,1859.54,1730.75,1815.18,1949.99,2092.99,2092.99,2089.22,2039.92,2135.34,1938.47,1969.58,1974.6,1999.23,1981.37,1919.57,1783.24,1825.84,1925.94,1761.45,1791.7,1791.7,1959.3,1951.45,1943.05,2030.97,2024.47,1923.16,1888.66,1855.46,1878.52,1878.52,1926.49,1915.47,2021.35,2072.77,1937.04,1926.52,1959.33,1969.86,1984.35,1988.32,2029.51,2045.79,2245.88,2250.32,2218.82,2139.69,2271.62,2321.87,2456.19,2457.24,2484.6,2540.89,2551.11,2381.96,2400.59,2341.99,2433.1,2369.23,2480,2556.79,2534,2512.78,2503.47,2452.2,2396.37,2450.43,2455.75,2447.26,2381.3,2354.27,2295.42,2278.15,2290.96,2233.51,2233.51,2268.31,2345.02,2390.97,2477.1,2516.28,2414.7,2501.32,2510.75,2507.44,2554.72,2551.91,2486.36,2385.44,2275.83,2281.45,2338.73,2378.99,2216.98,2192.51,2003.64,2061.83,1990.49,1968.34,1843.86,1842.95,1789.55,1795.67,1832.7,1694.41,1813.11,1820.05,1835.34,1713.34,1772.52,1746.16,1838.49,1856.84,1860.56,1888.91,1880.81,1883.12,1776.99,1779.72,1714.91,1629.03,1581.25,1467.93,1576.46,1619.85,1578.36,1607.04,1545.05,1514.05,1489.42,1387.58,1404.45,1514.3,1514.3,1511.49,1511.99,1494.71,1609.36,1609.36,1610.68,1508.1,1486.36,1438.58,1433.63,1480,1387.17,1330.39,1296.08,1303.27,1241.78,1238.8,1139.03,1137.13,1036.12,1017.94,1017.94,901.8,931.64,1006.94,1018.18,1018.18,893.54,939.33,912.05,934.53,990,982.39,1018.52,1021.33,1011.74,1011.74,1086.87,1064.47,1051.17,1102.83,1188.21,1189.37,1193.83,1324.76,1470.49,1377.58,1431.81,1499.5,1556.21,1570.34,1609.85,1626.8,1663.83,1713.67,1627.46,1608.86,1729.62,1770.87,1670.03,1721.85,1721.85,1631.43,1660.27,1670.28,1627.38,1716.23,1700.36,1676.06,1577.95,1634.9,1602,1551.58,1504.38,1429.33,1433.63,1442.22,1514.8,1491.57,1521.99,1488.92,1514.71,1633.16,1580.01,1588.86,1573.9,1585.47,1563.81,1602.58,1614.15,1714.83,1609.94,1591.83,1533.48,1529.67,1529.67,1525.13,1543.97,1492.31,1536.62,1529.18,1546.04,1523.47,1492.73,1347.25,1364.52,1343.61,1328.07,1270.87,1324.1,1358.16,1337.66,1325.1,1327.57,1332.45,1405.69,1419.99,1398.16,1393.12,1422.38,1388.49,1375.02,1376.43,1437.1,1462.14,1489.01,1561.17,1535.54,1511.82,1524.8,1596.71,1596.71,1662.75,1685.65,1715.32,1768.64,1798.73,1829.31,1856.26,1941.31,2020.17,2065.05,2138.45,2122.58,2115.23,2153.58,2153.58,2268.56,2144.65,2187.22,2121.01,1992.48,2068.19,2118.04,2128.45,2163.75,2312.94,2312.94,2334.93,2285.83,2268.39,2228.55,2230.04,2248.22,2297.07,2325.84,2400.23,2424.7,2407.51,2173.09,2149.28,2224,2192.76,2185.07,2113.66,2202.35,2210.53,2157.96,2100.43,2143.49,2098.36,2078.44,2063.98,2001.9,2027.94,2005.7,1981.82,1925.61,1864.77,1812.04,1781.2,1911.72,1927.51,1957.84,1901.47,1972.14,1974.05,2125.81,2123.49,2133.25,2025.21,2025.21,2120.1,2082.33,2078.77,2054.06,2261.37,2210.94,2242.52,2281.7,2268.06,2192.76,2202.84,2170.52,2113.57,2024.14,2041.58,2017.85,1987.93,2036.54,2068.28,2079.68,2037.77,2158.7,2149.53,2153.5,2146.39,2179.04,2173.83,2139.78,2075.72,2098.86,2106.55,2005.95,1819.39,1752.27,1753.02,1789.72,1755.83,1700.78,1713.51,1631.34,1660.11,1699.95,1806.17,1818.15,1812.45,1836.5,1835.92,1735.66,1774.26,1849.15,1962.39,2007.27,1930.82,1936.68,1947.43,1993.72,1935.94,1935.94,1946.19,1951.4,2039.35,2018.02,1984.46,1974.13,1947.26,1973.22,1978.59,2005.62,2015.54,1981.65,1959.08,1977.93,2075.14,2095.39,2083.65,2126.14,2042.82,2103.65,2087.45,2087.45,2121.09,2161.02,2092.74,2053.89,2053.4,1970.99,1966.69,1963.05,1987.52,1942.14,1933.71,1878.16,1809.31,1809.31,1817.74,1781.7,1751.36,1753.93,1725.91,1728.72,1717.89,1509.59,1514.71,1578.19,1583.65,1548.11,1561.08,1553.23,1496.61,1530.01,1550.5,1566.87,1600.02,1555.05,1521.08,1559.84,1656.89,1652.75,1652.75,1601.59,1609.94,1631.76,1586.79,1648.21,1650.93,1670.03,1668.71,1674.99,1555.13,1493.97,1459.25,1476.69,1449.33,1469.42,1467.52,1400.89,1343.2,1352.04,1436.6,1416.1,1451.98,1428.5,1412.05,1426.93,1468.59,1486.44,1453.05,1453.05,1448.34,1377.34,1391.8,1414.37,1363.04,1429.82,1462.06,1419.74,1443.21,1413.87,1334.77,1298.64,1284.92,1239.3,1215.49,1174.16,1195.9,1340.14,1406.68,1391.06,1603.98,1514.96,1487.77,1487.93,1497.69,1527.19,1469.75,1444.21,1421.47,1392.54,1420.81,1467.6,1438.17,1445.2,1466.85,1446.11,1542.4,1488.76,1436.11,1481.57,1481.57,1460.99,1456.36,1477.85,1471.98,1457.18,1444.62,1446.52,1470.82,1467.02,1436.52,1410.65,1465.45,1508.27,1471.4,1549.35,1528.02,1528.02,1500.83,1512.73,1509.18,1548.6,1623.16,1631.84,1635.64,1734.67,1911.56,2036.62,2036.62,2079.02,2090.76,2168.37,2176.06,1992.31,2051.83,2088.28,2120.68,2054.06,2060.09,1977.19,2078.94,2036.54,1785.34,1820.55,1816.83,1918.5,1840.14,1918.25,1792.53,1716.56,1643.91,1658.46,1585.06,1643.58,1653.17,1632.42,1717.89,1664.57,1770.04,1786.41,1840.97,1827.57,1845.51,1741.28,1821.13,1762.36,1729.29,1700.69,1705.08,1769.8,1769.8,1740.78,1813.61,1902.55,1741.86,1787.65,1869.48,1885.68,1899.57,1903.54,1874.52,1883.53,1878,2016.2,1969.33,2066.46,2101.75,2124.48,2101.34,2152.92,2162.59,2132.75,2058.36,1989.25,2067.12,1990.66,2021,1992.48,1973.63,1800.3,1811.54,1814.93,1829.48,1825.84,1824.27,1808.98,1801.7,1765.99,2153.08,2225.08,2169.86,2145.15,2128.86,2065.22,2058.03,2007.27,2078.36,2384.94,2454.21,2655.15,2893.04,2715.24,2729.71,2572.16,2651.02,2799.97,2859.98,2827.16,2807.41,2914.2,2798.73,2795.75,2751.61,2751.61,2853.03,2951.64,2904.78,2958.59,3054.14,3217.23,3221.94,3314.51,3511.08,3455.94,3605.8,3827.24,3966.44,3638.04,3605.31,3480.41,3559.27,3821.13,3821.13,3753.76,3568.03,3450.24,3338.07,3135.06,3392.63,3397.67,3259.71,3264.51,3264.51,3262.85,3333.69,3276.24,3539.59,3420.57,3525.38,3525.38,3505.29,3431.23,3408.66,3360.72,3282.77,3290.54,3216.23,3308.65,3344.35,3171.43,3241.94,3125.89,3094.07,2989.09,2899.07,2715.32,2781.53,2942.14,2941.31,2941.31,2927.01,2980.33,2929.41,2792.2,2732.1,2502.89,2403.7,2330.55,2421.72,2352.87,2248.64,2306.99,2177.63,2171.19,1836.25,1905.93,2050.67,1989.42,2066.29,1967.35,1862.37,1949.58,1952.88,2055.79,2301.12,2381.72,2248.8,2257.65,2178.46,2142.17,2219.04,2337.25,2209.29,1979.09,1928.34,1833.86,2249.96,2086.3,2085.55,2085.88,2100.43,1996.61,1995.12,1995.12,1880.48,1967.02,2072.57,2145.07,2355.35,2363.04,2413.87,2332.29,2318.73,2374.03,2316.58,2276,2283.19,2354.27,2465.37,2631.67,2761.37,2873.86,2833.69,2892.88,2827.66,2841.96,2765.91,2818.98,2804.93,2804.93,2999.59,2950.07,2962.72,2863.78,2832.62,2845.68,2744.67,2353.28,2439.58,2550.67,2695.4,2698.21,2637.71,2688.96,2720.53,2614.9,2662.01,2662.01,2662.92,2882.13,2814.27,2707.47,2692.84,2675.07,2625.72,2485.62,2609.11,2606.63,2606.63,2429.66,2461.65,2445.69,2561.33,2591.42,2619.44,2568.85,2658.87,2640.19,2724.83,2715.24,2745.16,2748.88,2523.56,2612.5,2691.27,2654.98,2637.13,2548.11,2501.49,2556.29,2551.83,2644.32,2663.83,2724.83,2802.36,2817.33,2805.26,2773.85,2732.35,2770.38,2722.02,2677.3,2645.97,2810.46,2864.94,2906.84,2889.73,2859.81,2759.71,2759.71,2722.43,2761.53,2798.23,2899.98,2863.28,2867.99,2874.77,3048.52,3272.77,3389.32,3485.04,3520.09,3445.61,3521.82,3589.11,3520,3660.03,3499.67,3640.27,3663.5,3675.98,3797.82,3603.9,3552.9,3746.49,3579.85,3626.14,3600.1,3417.84,3603.07,3548.02,3596.88,3543.97,3631.26,3698.38,3658.46,3628.45,3711.19,3585.06,3739.63,3806.83,3814.76,3637.79,3773.85,3871.47,3672.18,3819.39,3685.82,3550.34,3680.2,3633.82,3559.27,3322.78,3342.29,3380.06,3316.66,3339.31,3266.9,3232.68,3453.3,3466.69,3526.04,3526.04,3555.71,3555.46,3548.02,3692.68,3757.07,3760.95,3633.49,3679.7,3731.61,3693.92,3793.68,3928.83,4049.26,3862.29,3995.45,3977.52,4039.76,4013.56,4012.23,4012.23,3927.84,3799.31,3756.24,3717.31,3621.01,3733.43,3578.77,3565.96,3602.25,3678.38,3711.03,3696.48,3630.35,3625.14,3616.3,3616.3,3465.45,3566.21,3714.33,3711.85,3597.29,3561.75,3566.37,3443.21,3557.7,3486.61,3487.85,3356.01,3283.27,3398.16,3449.5,3514.71,3540.01,3447.43,3450.49,3450.49,3394.2,3399.9,3403.12,3404.03,3304.93,3383.87,3450.16,3377.25,3327.08,3333.77,3243.76,3355.43,3352.21,3279.3,3295.42,3300.05,3370.97,3265.09,3233.59,3269.63,3300.3,3246.65,3143.49,3041.49,3148.04,3166.06,3190.2,3075.8,2990.82,2936.68,3072.82,3151.43,2980.58,2980.58,2916.35,2865.35,2837.25,2856.84,2884.36,2913.04,3010.42,3239.79,3214.58,3311.46,3244.34,3194.08,3203.09,3089.11,3110.43,3130.02,3108.12,3081.5,3154.49,3230.45,3244.42,3218.47,3295.83,3403.79,3540.67,3678.29,3582.82,3680.53,3664.24,3490.16,3388.91,3340.3,3449,3453.88,3521.33,3521.33,3583.98,3639.94,3654.32,3602.17,3437.59,3502.56,3502.23,3458.84,3231.94,3380.31,3278.89,3154.16,3299.31,3359.48,3398.5,3344.85,3276.41,3310.38,3310.38,3348.07,3154.32,3104.07,3100.68,3138.62,3404.2,3476.61,3515.46,3252.19,3252.19,3469.75,3330.3,3257.23,3360.47,3370.47,3263.02,3274.76,3260.54,3232.44,3147.96,3054.8,3132.17,3091.5,2642.5,2587.45,2555.96,2541.25,2465.86,2552.9,2572.41,2662.26,2705.82,2657.88,2641.18,2715.99,2735,2750.95,2707.14,2810.05,2829.15,2804.6,2784.51,2902.3,2852.79,2999.34,2884.36,2895.11,2858.49,2932.8,2882.71,3041.41,2943.38,2950.98,3111.01,2926.76,2926.76,3043.15,3040.25,3005.12,3020.66,2967.18,2947.43,2959.83,3026.95,3010.99,3102.17,3131.92,3142.01,3123.99,3075.8,2954.62,2916.52,2932.8,2927.01,3063.23,3130.52,3146.64,3122.91,3099.69,3163.33,3124.73,3101.59,3034.88,2995.87,2932.05,3042.32,3089.02,3194.5,3096.21,3076.71,3237.06,3367.99,3341.21,3333.61,3304.76,3337.91,3293.93,3183.91,2840.88,2960.99,3124.9,3139.2,3230.62,3285.25,3225.49,3138.87,3141.92,3171.76,3094.81,2858.49,3186.15,3179.7,3142.17,3142.17,3306.33,3419.82,3508.51,3508.51],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1900.53]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","브로드컴":"AVGO","삼성전자":"005930.KS","엔비디아":"NVDA","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
