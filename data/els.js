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
  "updatedAt": "2026-12-14T08:22:49.519Z",
  "checkedAt": "2026-12-14T08:22:49.519Z",
  "checkedCount": 40,
  "source": "live",
  "sourceNote": "미래에셋증권 홈페이지 ELS/DLS 캘린더 (청약 진행중)",
  "sourceNoteEn": "Mirae Asset Securities ELS/DLS calendar — currently on offer",
  "products": [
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
      "structureDesc": "80-80-80-80-80-80(월지급배리어:75), 원금지급형, 원화",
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
      "structureDesc": "85-85-85-85-85-85(월지급배리어:80), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098A7",
      "name": "미래에셋증권(ELS)38366e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "팔란티어 테크"
      ],
      "couponRate": 28,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009893",
      "name": "미래에셋증권(ELS)38365e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "AMD"
      ],
      "couponRate": 26.5,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "80-80-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009885",
      "name": "미래에셋증권(ELS)38364e",
      "type": "ELS",
      "shape": "주식지급형 스텝다운",
      "underlyings": [
        "마이크론 테크놀로지",
        "테슬라"
      ],
      "couponRate": 22,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00098B5",
      "name": "미래에셋증권(ELS)38367e",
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-70, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009877",
      "name": "미래에셋증권(ELS)38363e",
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
      "status": "진행중",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009844",
      "name": "미래에셋증권(ELS)38360",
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
      "status": "진행중",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 30, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009836",
      "name": "미래에셋증권(ELS)38359",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200",
        "삼성전자"
      ],
      "couponRate": 15.5,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009828",
      "name": "미래에셋증권(ELS)38358",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 15,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009810",
      "name": "미래에셋증권(ELS)38357",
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009802",
      "name": "미래에셋증권(ELS)38356",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
      ],
      "couponRate": 13,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-90-90-90-85-85-85-85-80-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097Z6",
      "name": "미래에셋증권(ELS)38355",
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097Y9",
      "name": "미래에셋증권(ELS)38354",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 12.3,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "75-75-75-75-70-65, KI 25, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097X1",
      "name": "미래에셋증권(ELS)38353",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "HSCEI",
        "KOSPI200",
        "S&P500"
      ],
      "couponRate": 11.5,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097W3",
      "name": "미래에셋증권(ELS)38352",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "<달러청약 상품> 85-85-85-80-75-70, KI 35",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009869",
      "name": "미래에셋증권(ELS)38362e",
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 35, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097V5",
      "name": "미래에셋증권(ELS)38351",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "KOSPI200"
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
      "knockIn": 40,
      "principalProtection": 0,
      "riskGrade": 1,
      "riskLabel": "매우높은위험",
      "riskCode": "11",
      "status": "진행중",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD0009851",
      "name": "미래에셋증권(ELS)38361e",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "HSCEI",
        "S&P500"
      ],
      "couponRate": 10,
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
      "status": "진행중",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "90-85-80-75-70-65, KI 40, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097T9",
      "name": "미래에셋증권(ELS)38350",
      "type": "ELS",
      "shape": "스텝다운",
      "underlyings": [
        "Nikkei225",
        "EuroStoxx50",
        "S&P500"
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
      "knockIn": 45,
      "principalProtection": 0,
      "riskGrade": 2,
      "riskLabel": "높은위험",
      "riskCode": "12",
      "status": "진행중",
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-80-75-70, KI 45, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    },
    {
      "code": "KR6MD00097R3",
      "name": "미래에셋증권(ELB)4141",
      "type": "ELB",
      "shape": "하이파이브 월지급식",
      "underlyings": [
        "삼성전자",
        "SK하이닉스"
      ],
      "couponRate": 7.02,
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
      "offerStart": "2026-12-14",
      "offerEnd": "2026-12-22",
      "issueDate": null,
      "minAmount": null,
      "structureDesc": "85-85-85-85-85-85(월지급배리어:70), 원금지급형, 원화",
      "url": "https://securities.miraeasset.com/hks/hks4022/n01.do"
    }
  ],
  "history": {"updatedAt":"2026-12-14T08:22:50.470Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.69,98.78,101.69,99.81,102.53,107.77,107.4,108.61,108.43,108.43,113.01,108.15,108.52,106.18,106.18,107.02,107.02,105.24,105.99,107.58,107.12,104.87,100.75,99.06,99.06,91.95,92.51,91.48,91.29,92.79,97.75,96.91,98.5,99.91,99.34,97.1,112.92,114.98,114.61,127.62,124.44,126.97,125.66,127.15,126.31,124.16,124.53,121.44,122.94,122.94,131.09,133.71,134.08,132.21,142.32,135.39,140.07,130.15,122,122.1,122.19,123.78,124.81,130.24,133.71,132.02,130.9,127.81,126.31,134.83,129.4,132.02,129.12,128.28,128.28,128.18,128.37,131.55,136.24,137.08,132.58,132.68,124.25,126.59,122.66,122.66,119.48,115.26,115.26,119.76,121.25,120.22,122.75,121.72,122.94,126.31,125.56,127.53,124.53,127.53,96.63,97.28,94.57,95.41,94.01,95.32,101.03,103.65,105.43,106.93,119.38,104.87,105.62,106.84,103.37,101.97,101.97,102.81,103,103,104.12,104.78,102.34,102.06,105.24,112.64,115.92,120.79,114.98,113.2,111.99,110.21,107.68,107.12,111.7,118.35,130.9,134.64,132.68,131.84,125.47,123.88,117.98,116.85,113.76,113.76,123.5,121.91,125.09,129.31,130.06,133.8,126.69,130.34,129.21,126.22,126.87,129.21,129.96,132.58,132.12,138.2,132.21,130.62,127.43,128.37,125.19,123.97,122.85,125.75,122.75,120.13,113.48,114.51,119.48,121.91,118.26,115.54,115.82,112.83,113.95,116.85,117.04,116.39,114.51,113.76,118.63,121.72,123.5,123.5,120.97,120.41,118.26,114.7,117.51,115.17,114.42,114.79,117.23,122.47,122.85,128.65,125.56,124.53,118.07,116.57,119.29,119.29,119.38,119.01,125.66,124.63,124.91,123.88,126.12,128.28,129.96,132.96,133.15,133.52,132.58,131.74,130.62,129.31,132.02,133.43,115.45,112.45,110.86,101.97,102.9,101.12,101.59,104.12,111.7,112.83,109.64,104.12,105.43,103.84,104.12,103.65,105.34,106.55,106.18,106.74,106.46,106.46,106.55,108.15,104.59,101.4,101.97,100.47,93.91,92.79,93.63,94.01,93.07,95.13,92.7,94.66,94.85,96.35,102.81,102.53,102.81,101.97,98.69,98.69,97.94,98.6,98.78,96.25,102.81,108.15,113.48,111.24,114.98,110.67,111.99,113.67,112.55,112.55,111.52,114.04,116.76,117.88,118.45,121.16,119.01,116.2,121.25,124.72,120.51,128.65,124.06,116.57,108.33,109.08,108.61,105.06,105.9,109.36,110.3,114.23,114.14,110.67,110.67,112.55,109.74,110.86,113.01,116.29,117.32,113.39,111.42,110.58,111.52,110.11,114.61,112.08,109.55,107.87,108.99,106.37,107.3,107.4,107.02,104.03,105.43,102.15,99.53,97.75,93.63,91.85,94.1,94.1,89.23,89.42,91.48,93.82,89.98,89.23,93.45,91.95,94.38,92.98,94.48,98.5,97,94.66,93.54,94.01,94.48,90.92,103.37,104.03,101.87,104.21,102.72,102.34,105.62,108.52,108.71,111.89,113.58,111.89,114.51,116.57,120.04,120.04,121.72,121.63,121.54,122.66,125.56,126.78,126.78,125.09,129.4,128.56,134.83,139.04,139.04,146.72,139.42,142.79,147.28,148.41,152.81,152.15,153,160.21,156.27,154.68,146.54,147.94,141.48,145.13,140.17,143.35,140.36,141.95,140.45,140.45,145.13,153.18,155.52,154.96,152.34,155.06,152.34,155.24,157.96,157.77,156.46,154.49,155.99,151.59,150.28,171.82,177.34,181.84,171.63,173.03,175.94,173.13,181.93,183.15,183.33,178.84,178.46,184.74,187.45,184.46,180.99,185.11,187.08,191.01,195.69,208.71,224.53,236.52,234.55,235.96,233.05,235.67,235.67,262.73,266.95,260.67,256.37,279.87,281.84,301.59,285.39,306.37,303.65,298.97,292.23,291.95,290.45,305.34,304.96,301.4,305.15,289.23,294.19,271.72,266.2,260.11,256.09,247.75,255.06,234.08,236.89,246.63,245.88,263.86,255.62,249.25,221.54,234.36,234.93,213.39,180.43,165.07,157.77,161.05,170.51,189.33,189.42,186.33,193.63,204.49,198.5,196.91,178.18,183.61,194.85,201.22,193.45,178.93,179.87,175.37,175.37,181.46,188.01,197.1,199.81,200.66,199.44,222,197.75,197.75,199.44,182.21,187.17,187.08,191.76,185.96,186.33,176.31,182.58,170.04,167.98,158.52,155.9,155.9,167.6,163.76,166.85,172.85,176.31,159.64,177.9,192.6,194.29,189.04,184.83,189.79,189.42,190.82,184.74,189.61,194.48,194.48,185.02,185.39,195.22,205.34,188.95,180.24,216.2,228.56,229.49,225.94,218.26,217.79,212.27,215.82,214.98,213.67,213.95,216.57,221.72,221.72,224.25,224.25,223.97,228.09,231.37,226.69,219.85,220.32,221.72,218.82,220.04,209.83,206.74,206.09,214.98,219.94,218.91,213.67,218.07,217.7,243.45,240.64,261.14,246.91,243.16,240.54,233.05,234.64,238.95,246.82,250.47,271.72,272.38,271.35,267.13,255.06,260.58,260.21,260.77,255.9,261.52,257.4,259.18,259.18,263.86,261.89,266.48,258.99,261.05,259.27,258.71,251.03,264.89,264.23,256.74,249.63,253.65,254.78,261.8,245.69,255.81,258.24,262.27,257.49,249.81,256.09,256.65,246.82,247.57,247.57,272,263.01,262.45,256.65,258.24,276.87,276.22,297.94,303.46,311.14,303.46,301.31,293.91,284.27,273.41,285.11,285.58,280.99,272.47,273.97,270.22,280.15,287.83,284.36,292.13,292.51,292.04,292.04,294.94,300,310.39,316.39,309.55,310.96,322,316.95,314.61,308.99,304.4,307.58,313.58,319.38,315.26,318.54,313.48,317.13,285.11,279.59,275.66,262.08,270.22,273.31,317.6,320.13,303.65,300.66,283.15,277.81,291.95,294.76,287.64,296.82,298.69,276.59,283.52,282.77,288.2,294.48,294.48,294.48,289.33,289.79,294.94,286.14,285.58,283.05,278.65,282.87,287.36,288.67,290.17,284.83,283.61,281.37,286.89,276.4,276.59,275.94,268.91,271.44,269.29,265.07,268.54,271.63,270.88,264.33,266.48,265.73,278.56,285.86,287.64,288.48,291.57,289.98,299.91,295.04,293.63,297,306.27,315.45,309.27,310.21,317.7,326.69,339.79,338.48,336.42,339.7,339.79,339.98,343.73,351.31,359.08,361.05,373.41,386.61,383.71,370.04,366.57,372.57,365.07,369.01,369.01,366.57,362.64,364.23,371.63,370.97,371.07,364.51,369.29,369.57,398.78,385.3,396.54,400.47,396.07,401.03,413.39,425.66,435.77,435.77,436.61,432.4,426.22,429.4,459.74,455.06,453.09,451.78,447.85,458.52,451.03,456.46,451.4,454.59,466.01,476.87,476.87,478,481.55,484.18,471.44,461.24,473.13,444.85,456.74,440.07,449.63,463.01,466.67,461.8,465.64,489.33,503.75,504.59,510.58,517.88,517.88,532.68,551.5,536.24,498.88,459.93,445.41,444.66,412.08,425.84,444.38,437.73,469.19,450.47,454.96,405.15,424.91,427.9,365.26,411.05,362.45,392.13,366.29,372.85,370.88,389.89,432.77,417.88,444.76,436.14,448.13,425.84,408.8,416.57,398.78,444.94,445.32,456.84,453,453,476.97,514.33,514.89,533.24,529.96,533.43,495.51,523.6,523.41,526.03,528.93,519.76,502.43,490.54,467.04,492.13,488.67,488.39,486.42,498.03,521.91,503.37,488.58,510.39,507.49,511.14,519.38,528,511.7,516.57,516.57,498.03,493.82,484.46,503.75,502.15,501.31,493.73,492.79,497.19,495.97,528,537.83,494.66,500.94,511.99,509.93,510.77,505.99,507.77,512.73,505.52,490.54,486.24,469.1,470.79,492.6,492.32,490.07,490.07,500,495.6,500.28,536.14,523.22,501.78,512.36,518.16,514.23,515.36,538.01,533.71,578.56,557.77,649.81,645.79,633.05,712.45,732.21,725,727.25,796.25,798.78,811.89,794.48,770.04,719.85,773.5,766.29,761.24,771.72,764.61,759.27,775,784.74,777.9,808.52,805.43,784.64,801.03,850.37,863.11,844.76,772.85,767.88,767.88,736.8,766.95,739.51,714.79,729.4,739.04,717.79,716.76,701.59,729.78,727.53,699.72,709.93,730.9,744.19,765.64,767.7,794.57,765.92,806.65,791.01,811.7,810.02,778.09,789.23,798.5,788.48,778.37,778.75,767.79,763.67,741.57,743.63,767.42,769.94,738.58,715.36,730.52,704.96,699.44,717.04,761.7,777.15,804.12,778.28,730.24,761.05,766.29,762.45,783.99,780.52,772.85,800.94,792.51,798.78,796.54,811.89,811.89,816.39,867.6,867.32,877.72,864.33,880.52,880.81,870.04,841.1,858.24,858.15,887.45,909.36,906.84,906.74,898.13,872.94,872.28,857.21,859.64,859.64,857.68,848.5,864.14,858.71,864.23,868.63,845.79,891.01,885.58,910.58,892.88,859.36,850.09,825.94,825.94,837.55,830.99,857.02,868.82,881.37,886.8,831.84,819.48,801.87,820.79,832.02,822.94,822.47,823.03,856.46,851.22,864.7,867.6,878,878,856.37,842.13,829.96,838.76,799.34,793.45,814.04,771.72,791.29,808.9,787.73,757.12,728,735.21,692.51,735.3,725.84,760.58,758.9,772.47,774.81,773.69,731.46,740.26,751.87,733.9,716.1,713.67,724.81,722.28,711.61,735.02,759.27,759.27,762.45,762.55,769.66,780.43,774.91,735.77,750.84,735.49,777.25,769.19,759.46,742.23,764.14,740.26,774.91,799.72,797.85,786.7,785.67,764.23,735.49,736.05,728.75,729.31,737.92,711.52,719.38,698.88,684.36,698.41,698.97,697,713.76,730.9,722.57,725.09,729.03,733.52,734.27,749.81,749.81,756.65,767.51,751.69,763.86,761.7,757.4,748.69,763.67,761.33,763.58,753.46,750.09,791.76,792.6,773.31,782.58,784.83,806.18,801.69,815.36,838.2,879.49,873.69,886.7,886.7,884.55,847.75,840.26,851.12,850.28,845.13,833.8,813.95,804.21,810.67,815.64,837.17,854.03,862.83,859.74,852.34,916.95,963.95,994.29,1017.13,1053.93,1112.08,1051.97,1030.99,1007.3,997,1008.24,997.19,1035.11,1006.37,1007.12,968.54,970.97,979.87,1018.45,1007.96,1014.04,1004.4,1043.07,1042.32,1036.7,1029.87,1022.47,1029.21,1029.21,1022,994.1,993.91,985.02,981.27,989.98,988.76,994.57,972.66,950.84,962.73,977.34,993.91,990.64,1012.73,950.56,939.61,963.48,959.27,939.51,953.28,970.41,996.72,983.71,980.15,983.52,1022.1,1048.6,1049.81,1090.17,1089.23,1089.79,1117.32,1121.91,1145.69,1151.03,1144.94,1134.46,1125.75,1172.57,1195.04,1222.19,1287.45,1276.59,1405.99,1394.38,1309.64,1367.13,1384.74,1371.63,1427.43,1417.04,1451.5,1455.15,1428.09,1403.75,1477.53,1477.53,1449.53,1516.01,1482.87,1396.16,1410.86,1348.41,1302.06,1356.27,1359.93,1293.07,1297.28,1252.81,1269.66,1371.72,1298.13,1289.79,1271.54,1350.66,1347.19,1368.35,1368.35,1445.32,1433.99,1388.2,1359.08,1347.38,1406.74,1352.25,1274.81,1275.56,1235.96,1235.96,1285.67,1287.17,1242.88,1281.65,1281.65,1235.3,1201.03,1141.29,1112.45,1091.1,1040.54,1036.61,960.67,985.39,1069.76,1093.45,1149.44,1124.34,1157.3,1157.96,1200.66,1243.91,1177.62,1059.74,1069.94,1137.36,1101.97,1052.15,1065.82,1065.82,1082.87,1027.72,1091.85,1133.52,1154.87,1065.82,1107.49,1048.5,1015.07,963.95,988.11,1039.79,996.82,976.5,957.4,1023.69,1080.24,1045.79,1062.36,1085.39,1074.72,1066.67,1128.56,1120.51,1125.84,1153.84,1116.29,1023.78,1013.01,1034.93,1000.19,970.69,971.16,945.69,911.7,890.45,915.17,871.35,871.35,879.12,907.58,880.34,841.29,825.28,849.16,797.38,795.04,839.33,800.75,841.2,853.28,930.9,878.93,892.7,808.61,830.81,823.22,815.17,890.64,882.4,959.46,901.5,905.15,875.47,890.17,853.56,867.51,924.63,957.49,957.49,953.75,947.75,1016.76,995.32,989.23,985.77,954.12,925.09,887.83,814.51,814.51,836.14,768.26,763.76,763.76,784.55,784.18,771.82,815.36,806.74,756.37,730.24,716.01,689.79,689.79,704.12,705.52,742.51,742.98,720.51,714.98,725.84,735.96,759.46,762.45,804.12,837.36,852.9,824.91,819.66,798.22,841.01,858.33,884.55,906.18,929.68,918.45,972.94,957.96,936.98,894.57,927.43,918.73,944.1,945.79,938.2,920.13,940.45,898.41,869.29,866.01,868.26,909.93,853.75,828.56,814.04,794.66,770.88,751.31,751.31,737.08,745.41,775.09,800.09,792.51,721.25,725.19,717.79,716.39,718.82,704.59,697.38,650.75,636.33,620.79,628.93,640.07,600.56,593.26,619.01,635.77,636.14,635.3,547.19,541.29,539.61,541.67,551.87,523.78,542.7,542.32,535.86,540.92,550.75,549.63,575.56,559.27,548.69,580.62,562.36,558.61,548.97,562.83,582.3,590.64,597.85,561.05,641.1,677.62,688.48,715.07,680.71,691.95,688.86,678.46,704.59,715.36,715.36,703.56,685.3,687.17,726.87,725.47,702.06,689.33,657.96,656.74,659.83,642.23,661.7,670.88,645.41,622.94,612.45,604.78,609.08,633.71,597.94,604.12,604.12,592.42,585.86,606.93,606.46,606.46,599.44,605.43,583.61,598.88,629.59,637.17,646.63,662.92,664.79,664.79,670.32,660.39,633.99,656.09,716.57,699.44,701.4,703.75,705.99,678.37,703.65,792.51,826.87,806.09,783.52,804.4,792.98,779.12,762.92,778.37,804.78,797.57,749.81,735.02,735.02,718.82,717.32,746.72,731.18,737.55,735.77,733.05,753.18,763.3,759.93,768.82,799.34,786.8,774.06,767.88,818.82,839.7,904.49,916.1,906.46,898.22,913.67,938.95,917.13,904.59,885.39,899.72,916.48,917.7,904.12,897.66,866.67,865.82,865.82,894.01,880.43,864.51,862.27,859.08,841.48,840.64,842.13,843.73,828,819.94,784.64,804.68,818.73,836.8,839.79,841.85,764.23,810.96,841.2,889.89,890.07,908.43,909.18,891.95,911.99,950.19,971.44,1010.58,990.82,1011.24,1012.36,1013.76,1126.87,1189.42,1189.42,1172.94,1106.84,1118.63,1103.56,1104.21,1163.2,1103.28,1133.43,1169.66,1209.64,1166.01,1192.23,1163.3,1124.34,1124.34,1113.58,1049.72,1036.52,1030.06,1006.65,1033.61,1031.55,1041.57,1066.57,1084.46,1084.46,1066.95,1062.55,1059.64,1063.48,1042.32,1072.85,1085.39,1085.58,1107.87,1104.21,1090.17,1032.3,1038.86,1035.67,1058.05,1030.81,1040.26,1057.68,1071.16,1101.12,1023.88,1059.46,1084.46,1093.73,1060.21,1034.36,1032.12,1007.21,1048.5,1042.6,1003.65,977.9,987.36,1013.3,989.33,1024.63,953.18,957.4,960.77,991.76,998.03,989.89,1024.81,1024.81,1037.27,1023.22,998.03,993.35,986.14,986.05,1008.52,998.41,950.28,958.52,951.4,939.51,899.91,900.75,911.8,898.5,918.26,962.17,962.73,966.95,937.08,974.44,963.58,1004.12,1001.59,1020.69,1014.14,1018.63,983.99,996.82,984.46,956.65,958.8,953.28,936.42,951.97,899.44,877.06,902.9,900.56,922.28,1011.61,1009.64,1051.03,1046.35,1062.27,1063.58,1062.64,1110.39,1093.54,1122.47,1104.87,1122,1129.4,1137.92,1115.73,1147.1,1147.1,1145.22,1148.41,1142.42,1159.64,1134.46,1136.61,1110.21,1108.43,1093.82,1201.97,1207.12,1258.52,1288.48,1293.91,1292.13,1302.9,1300.56,1312.27,1268.45,1310.02,1307.12,1307.12,1342.79,1367.7,1392.88,1380.24,1297.57,1267.04,1273.5,1297.57,1368.73,1397.57,1390.82,1385.96,1372.28,1372.28,1486.33,1499.72,1523.13,1631.37,1574.72,1576.97,1669.38,1688.48,1659.64,1665.07,1611.05,1570.13,1596.25,1663.48,1631.37,1571.91,1600.56,1585.67,1614.98,1609.64,1606.18,1673.22,1655.06,1628,1628,1551.4,1538.3,1702.81,1652.81,1648.03,1666.67,1653,1802.72,1897.38,1922.85,1920.69,1972.19,1979.21,1941.85,1857.58,1898.5,1823.88,1751.5,1788.95,1785.11,1698.69,1682.87,1673.03,1682.12,1672.57,1665.45,1681.55,1689.98,1689.98,1716.67,1673.22,1692.6,1552.72,1595.69,1590.82,1599.06,1564.98,1596.44,1528.84,1501.12,1530.52,1442.13,1452.06,1373.03,1391.76,1425.75,1420.79,1439.7,1473.78,1500,1482.96,1350.84,1368.54,1410.11,1458.61,1445.97,1438.39,1426.87,1422.47,1409.74,1434.08,1495.04,1522.66,1539.98,1557.4,1541.76,1549.81,1502.15,1557.68,1557.68,1606.84,1546.25,1561.33,1562.73,1531.37,1498.03,1555.9,1561.61,1571.82,1501.31,1488.39,1500.37,1497.19,1494.66,1483.15,1447.85,1447.85,1514.79,1509.64,1500.47,1500.47,1475.09,1493.16,1518.82,1476.5,1538.48,1534.64,1534.64,1609.55,1673.13,1658.24,1722.47,1703.56,1700.47,1683.8,1662.45,1492.79,1458.52,1419.29,1459.46,1441.95,1354.21,1295.13,1310.77,1308.52,1296.25,1352.81,1241.01,1240.64,1262.36,1218.91,1204.78,1276.4,1257.21,1280.62,1321.44,1317.88,1379.78,1391.01,1453.93,1464.42,1477.62,1420.41,1451.12,1404.4,1409.18,1370.41,1362.27,1391.01,1391.01,1282.21,1319.01,1305.62,1257.96,1293.54,1337.45,1403.18,1411.7,1426.12,1423.97,1412.17,1388.48,1467.6,1460.21,1467.7,1482.4,1517.04,1568.26,1538.86,1536.33,1495.79,1496.07,1524.81,1600.19,1600.84,1617.98,1601.31,1537.27,1572,1547.47,1466.67,1461.89,1463.01,1460.39,1478.46,1442.79,1431.74,1436.7,1462.83,1497.38,1556.65,1391.39,1348.97,1328.28,1317.51,1326.4,1358.61,1402.81,1385.3,1379.68,1344.85,1304.31,1300,1263.11,1300.84,1305.15,1288.39,1287.36,1295.41,1321.44,1289.51,1275.66,1275.66,1284.46,1330.15,1329.4,1348.22,1323.6,1297.66,1225.37,1196.07,1218.63,1222.85,1188.3,1186.24,1170.6,1136.8,1113.11,1116.2,1166.67,1182.49,1182.49,1170.97,1172.19,1146.44,1130.99,1129.49,1173.88,1213.01,1192.23,1140.82,1140.82,1086.52,1098.5,1086.98,1123.22,1108.99,1137.27,1137.27,1144.94,1158.71,1152.06,1150.19,1076.87,1069.01,1098.78,1112.92,1085.67,1069.94,1118.91,1048.78,1031.46,1007.12,1034.46,1040.26,1046.07,1046.91,1058.99,1058.99,1070.04,1073.88,1069.01,1037.83,1012.27,973.41,980.71,931.74,935.02,919.76,943.35,951.97,925.56,939.23,904.78,905.99,943.73,918.63,945.41,979.31,969.19,994.66,1003.18,996.63,1066.01,1075,1031.74,998.6,966.48,961.98,962.36,964.04,878.28,803,783.15,732.3,906.74,830.52,874.53,884.83,892.23,826.69,819.29,819.29,801.12,807.68,846.35,884.55,904.96,902.53,899.44,911.52,904.96,925.09,941.85,923.41,939.7,952.25,962.92,1012.36,1053,1102.25,1076.69,1097.1,1074.34,1062.83,1049.25,1036.61,1032.87,1032.87,1072.66,1056.74,1058.33,1036.8,1073.31,1098.41,1110.3,1083.24,1087.92,1139.79,1153.93,1134.27,1109.55,1087.64,1183.43,1190.07,1187.17,1187.17,1200.75,1213.3,1296.16,1342.7,1345.32,1346.54,1328.65,1274.44,1297,1291.29,1291.29,1262.17,1290.45,1295.97,1349.81,1370.97,1369.29,1457.02,1498.88,1501.97,1469.94,1470.04,1448.69,1485.49,1517.98,1558.71,1626.03,1661.42,1680.81,1650.84,1607.68,1655.24,1632.12,1527.34,1614.23,1617.6,1613.11,1638.11,1726.78,1694.29,1662.08,1649.25,1559.46,1546.82,1532.87,1570.79,1529.59,1560.11,1564.89,1578.46,1522.75,1522.75,1519.85,1518.07,1514.89,1415.17,1417.7,1458.99,1493.82,1457.58,1484.74,1508.99,1502.43,1490.26,1478.65,1473.69,1496.16,1506.55,1506.37,1510.02,1493.07,1510.86,1514.89,1535.67,1589.23,1541.85,1907.4,1980.43,2205.62,2180.62,2012.17,2026.4,2042.04,2234.08,2196.25,2182.4,2252.43,2228.75,2155.71,2200.28,2368.16,2431.37,2415.82,2475,2386.14,2398.13,2431.18,2341.29,2400.09,2225.66,2186.7,2284.46,2223.97,2424.06,2321.72,2310.95,2252.06,2156.27,2093.16,1929.03,1908.05,2013.58,1930.06,2005.99,2005.99,2036.8,2057.68,2015.36,2037.45,2022.28,2040.92,2070.32,2075.09,2073.22,2073.31,1973.6,1943.63,1958.52,1854.96,1882.58,1998.41,2012.64,2012.17,2013.48,2013.48,2013.01,2018.82,2016.29,2005.24,2092.42,2070.04,2007.02,1966.48,1916.48,1902.34,1944.66,2069.01,2093.63,2134.08,2170.69,2170.69,2171.54,2338.95,2375.75,2431.46,2353.09,2359.83,2366.48,2361.24,2216.57,2305.9,2266.95,1874.44,1802.43,1951.69,2022.47,1999.72,1999.81,1928.28,1941.2,1941.2,1901.5,1873.78,1904.21,1874.06,1840.82,2002.25,1974.34,1907.12,1874.63,1859.74,1787.92,1892.04,1867.51,1801.78,1897.75,1902.9,1917.88,1851.5,1810.77,1840.64,1838.11,1867.6,1922,1885.11,1897.75,1922.94,2062.45,1907.96,1891.29,1835.58,1904.78,1968.26,2036.52,2036.52,2061.61,2074.25,2170.6,2215.73,2294.38,2311.14,2388.3,2416.85,2605.43,2606.65,2574.44,2663.76,2841.39,2858.89,3256.65,3133.24,3026.31,3156.46,3319.19,3375.84,3197.94,3326.4,3945.6,3824.53,4262.08,4295.79,4197.47,4171.35,4210.67,3970.97,3941.85,3876.87,4190.82,4209.64,4377.43,4377.43,4718.07,4639.89,4851.03,4832.4,4776.5,4883.33,5079.78,4898.88,4366.85,4591.1,4452.34,4235.95,4573.5,4789.98,5124.16,4749.91,4798.5,5031.55,5031.55,5165.07,4867.51,4866.48,4986.61,4883.71,5051.4,5439.23,5064.42,4848.5,4848.5,5169.01,4832.49,4844.66,5119.1,5223.69,5003.65,5132.3,4954.49,4690.45,4641.95,4715.07,5097.66,5171.63,5053.28,4887.17,4634.36,4256.74,4022.1,4544.85,4458.33,4537.83,4855.62,4513.58,4581.27,4525.84,4396.63,4441.2,4521.82,4522.57,4816.39,4737.83,4535.49,4367.23,4395.69,4431.18,4276.69,4486.7,4503.09,4463.2,4359.36,4407.49,4303.46,4279.59,4271.16,4471.63,4471.63,4735.39,4879.21,4715.36,4832.68,4619.94,4720.97,4798.69,5103.84,5241.76,5763.3,5840.54,5754.77,5891.95,5904.78,5691.67,5688.86,5728.09,5765.26,5935.49,5915.26,6080.71,6047.38,5811.61,5693.82,5564.04,5669.76,5344.76,5264.33,4950.84,5037.92,5006.93,5175.28,4755.9,4838.86,4974.53,5245.88,5416.1,5303.56,4726.59,4371.16,4530.9,4576.59,3786.52,4204.49,4761.98,4824.06,5176.97,5480.34,5000.56,4721.72,4713.58,4963.86,4580.43,3973.69,4245.88,3869.57,3801.78,3801.78,3975.09,4005.43,4341.76,4286.05,4592.04,4224.16,4013.95,3922.85,4099.72,3815.07,3935.21,3935.21],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.18,101.48,101.44,102.11,101.84,101.8,101.94,101.94,102.08,102.09,101.87,102.45,102.45,103.22,103.29,103.26,103.41,103.03,102.94,103,102.33,103.51,102.58,102.28,102.56,102.45,102.73,101.91,102.17,103.56,103.34,102.85,101.59,100.59,101.47,101.3,101.91,100.83,100.75,100.82,102.06,101.84,102.91,103.03,103.49,103.09,103.02,103.13,103.97,103.97,103.81,102.88,103.04,103.36,105.56,105.39,105.97,105.47,105.4,105.54,106.17,106.37,106.34,105.84,106.15,107.11,107.37,107.03,106.78,106.51,107.49,107.24,107.02,107.89,108.21,108.4,109.01,108.13,108.41,108.12,108.65,108.85,108.37,108.04,108,107.37,107.37,107.37,106.17,106.52,107.11,107.12,111.39,111.57,111.43,110.95,110.83,110.83,111.41,111.66,112.96,113.92,113.4,113.62,113.51,112.82,113.26,113.39,113.39,111.62,110.91,111.69,111.36,111.94,111.67,111.67,111.44,111.43,110.88,110.68,111.06,111.84,111.84,110.66,110.5,110.97,111.66,110.34,110.78,110.44,109.77,110.34,111.45,110.86,110.67,110.71,110.34,110.9,110.17,110.09,108.08,107.17,108.72,108.34,108.3,107.79,107.85,108.29,107.87,109.45,109.84,109.78,109.49,108.31,108.98,108.96,107.47,107.52,108.15,108.7,108.76,107.97,107.4,107.4,107.71,107.93,109.21,109.16,109.46,107.99,106.91,106.06,107.44,107.79,108.5,107.79,107.3,106.6,107.59,107.07,107.26,107.06,106.52,105.5,105.98,106.53,107.23,106.81,106.51,106.92,107.35,107.35,108.83,109.37,109.7,109.8,109.46,109.81,109.95,109.77,110.21,110.27,110.15,110.11,110.69,110.96,111.93,112.17,112.27,111.93,112.51,112.19,112.42,112.05,112.32,112.26,112.23,112.29,112.33,112.7,112.15,112.25,112.37,112.42,111.82,113.25,113.72,114.03,114.39,115.12,114.85,114.89,114.65,113.92,113.8,112.48,111.9,111.3,110.73,110.4,110.99,110.45,110.89,111.45,110.93,111.22,111.51,110.97,111.58,111.78,111.15,109.83,111.35,111.17,110.89,111.25,111.82,111.54,112.1,111.52,110.73,110.86,112.38,111.54,110.62,111.18,110.64,110.64,110.64,110.54,109.73,109.1,109.1,109.28,111.12,112.33,112.6,112.8,112.4,111.94,112.48,112.46,112.78,112.49,112.74,113.62,114.12,114.34,113.44,113.03,113.57,113.43,112.3,112.38,111.38,109.7,108.32,105.7,107.56,105.16,103.56,104.87,104.02,104.92,105.54,106.7,106.11,106.95,106.8,106.86,107.15,107.83,107.67,107.08,105.84,103.52,104.47,104.55,105.16,106.28,106.5,106.78,105.78,105.58,106.3,107.03,105.7,106.24,105.89,104.25,102.69,102.09,103.28,103.72,104.66,104.66,104.66,104.21,104.01,106.8,106.11,106.32,107.07,106.48,107.23,107.36,107.14,108.29,108.69,108.56,108.8,109.38,109.31,108.54,109.16,109.56,110.11,110.11,110.65,109.88,110.55,110.97,110.78,111.15,111.15,111.02,111.02,110.98,110.93,111.85,111.27,111.27,111.69,110.28,109.65,109.45,108.44,106.74,107.15,106.07,107.53,108.03,107.63,107.76,107.72,107.34,108.36,108.22,108.34,109.82,109.13,107.94,106.96,107.1,105.97,107.16,104.9,104.89,105.77,104.79,105.73,105,106.06,106.24,107.14,107.37,107.74,108.15,106.56,107.28,107.56,107.39,107.65,108.51,108.09,107.73,107.55,108.46,107.99,109.26,109.82,109.36,109.77,109.77,108.02,108.43,108.46,109.11,108.78,108.79,106.68,106.16,106.16,104.59,105.16,105.02,105.67,106.23,106.49,106.46,106.72,107.61,107.34,107.61,106.83,105.64,105.71,104.6,103.24,102.62,102.54,103.04,103.11,103.58,103.8,104.14,104.18,104.57,104.88,105.96,106.82,106.19,106.48,106.89,107.41,105.84,106.3,105.52,106.03,105.09,104.17,103.05,103.43,101.72,99.92,99.46,99.96,101.42,100.98,100,99.97,99.33,97.8,97.47,98.53,97.61,98.23,97.99,99.56,99.77,100.08,100.18,99.87,101.07,100.81,100.55,99.45,100.41,99.8,99.33,99.04,98.4,97.02,98.2,97.35,97.68,98.79,98.59,98.65,98.83,98.8,100.1,99.3,98.09,94.84,95.23,93.94,95.13,96.77,96.9,96.29,95.39,94.66,95.01,93.41,93.43,93.43,93.43,93.43,91.46,92.99,92.99,92.99,92,94.71,94.46,95.12,95.6,95.77,95.59,95.13,95.53,95.81,95.57,97.61,97.3,96.92,96.9,97.34,98.49,97.68,98.19,98.44,98.37,98.74,98.55,100.1,100.03,98.1,97.63,98.56,99.35,99.71,99.1,100.92,101.03,100.86,101.49,101.62,101.83,102.13,102.42,102.21,102.69,103.13,103.28,103.6,103.52,103.02,102.24,102.89,102.87,103.48,104.06,105.43,105.49,106.14,105,104.85,102.93,102.76,103.36,103.44,103.38,104.36,105.41,105.73,106.97,107.17,107.34,107.05,106.4,106.63,106.96,107.35,107.43,107.84,108.28,108.95,108.95,108.95,109.1,109.06,108.72,108.99,109.04,109.43,109.43,108.63,109.05,107.82,105.9,106.4,104.33,104.65,103.4,104.75,105.42,107.06,106.66,104.92,105.44,105.45,103.6,104.33,104.74,104.27,102.68,102.68,102.14,102.76,103.79,103.99,103.94,105.19,105.19,105.9,105.45,105.57,105.21,105.34,107.51,107.57,107.98,107.95,107.59,107.24,107.2,107.18,108.16,108.9,109.22,110.24,110.35,109.85,109.72,109.28,109.02,108.87,108.9,109.05,109.64,109.03,108.44,108.36,108.66,110,110,109.29,109.74,109.71,107.82,107.94,107.94,105.12,103.09,102.49,103.06,105.1,103.8,103.58,104.53,102.4,102.21,103.65,104.9,104.31,105.7,105.04,103.82,104.27,104.94,104.78,106.22,106.7,106.88,106.51,107.45,108.5,108.83,108.82,108.94,109.5,110.19,110.54,109.55,109.64,109.85,110.62,111.2,110.13,109.97,109.38,109.98,110.4,111.14,109.54,106.28,106.4,107.32,108.08,106.88,107.8,108.79,111.15,110.73,112.05,112.07,111.74,111.45,112.09,112.24,112.3,112.76,112.86,112.89,112.78,112.72,112.23,112.83,114.12,114.47,114.85,115.41,115.19,115.1,115.58,115.19,114.86,115.56,115.36,115.1,114.7,114.57,114.81,115.44,115.38,115.6,115.34,115.31,112.92,112.43,113.96,113.59,114.96,114.34,114.32,114.81,115.4,116.17,117.47,116.61,116.42,116.42,117.59,117.59,117.59,117.59,117.59,117.76,116.71,116.71,116.71,117.49,116.84,117.05,117.46,118.19,117.99,117.68,117.53,117.35,117.51,118.57,118.29,117.98,117.38,116.35,117.67,114.51,115.8,116.34,114.92,113.36,114,116.21,117.63,118.49,118.27,118.1,119.12,120.01,119.77,119.59,119.98,119.45,120.35,119.03,118.33,113.58,111.23,111.39,107.6,103.67,103.96,104.99,106.5,104.73,100.63,92.13,90.61,90.47,79.25,80.52,76.29,78.79,74.29,76.41,79.35,77.39,84.54,87.19,88.67,84.96,86.11,86.77,83.45,83.71,82.92,87.06,88.98,88.78,90.07,90.07,90.07,90.85,87.44,87.57,89.93,90.59,86.91,88.27,88.81,87.46,89.74,91.29,93.29,91.16,91.16,87.69,89.54,88.54,89.69,90.55,89.79,89.8,87.51,85.94,86.27,90.66,90.37,91.61,91.61,90.46,92.52,93.38,95,96.35,94.97,94.97,98.36,101.8,101.56,105.37,104.81,103.39,102.55,97.91,98.2,97.66,100.96,101.73,101.19,101.79,100.93,102.71,99.51,100.22,99.77,100.63,100.7,100.52,103.37,102.57,104.31,103.42,102.32,101.54,102.63,104.31,103.42,105.18,104.78,104.79,105.5,106.03,104.95,104.98,103.09,102.84,102.86,102.75,99.89,98.84,101.14,101.33,101.76,100.89,101.27,101.49,103.75,104.72,104.08,102.91,102.93,102.43,103.3,101.94,101.5,103.74,103.67,104.52,103.72,103.23,101.89,102.05,103.93,102.88,101.52,103.19,101.73,103.52,103.15,103.24,103.27,103.75,103.96,103.26,102.24,98.42,98.52,99.02,98.38,97.68,100.36,100.08,99.44,99.45,99.35,100.26,100.67,100.68,101.37,101.91,102.69,102.1,101.92,99.41,101.05,100.96,100.5,99.03,98.75,99.6,96.69,95.61,92.27,92.16,92.11,94.02,96.48,98.42,100.12,99.76,106.11,107.19,107.96,106.74,106.86,107.92,107.99,108.42,107.48,107.97,107.83,109.22,109.35,109.32,109.84,108.74,109.76,109.64,109.51,110.2,109.91,109.78,109.88,109.67,108.54,109.1,109.65,110.32,110.87,110.4,107.38,108.9,110.2,110.2,110.2,111.32,111.51,111.21,111.21,110.98,110.47,112.43,112.79,113.49,112.73,112.47,112.6,113.38,112.08,112.17,111.95,112.84,112.66,112.16,110.63,111.87,110.11,110.75,108.4,109.94,111.79,112.39,113.4,113.83,114.13,113.99,113.6,114.32,115.07,116.27,116.03,115.2,114.61,115.62,115.2,114.86,115.39,114.75,113.22,115.41,115.44,115.6,115.35,114.26,117.17,117.88,118.94,119.74,119.36,119.25,119.9,119.87,120.42,119.47,119.37,119.16,119.33,119.33,120.39,120.9,122.25,122.03,122.86,122.86,122.86,123.62,123.2,123.85,123.89,123.36,123.52,123.81,124.34,125.57,125.16,122.69,123.81,125.01,124.96,125.19,124.92,125.01,124.45,123.76,124.55,122.2,124.63,124.53,125.61,125.27,122.86,122.91,122.91,125.09,124.76,124.71,122.57,124.54,125.35,125.35,125.67,125.53,125.77,126.74,125.77,126.78,127.3,127.01,127.33,127.58,127.53,127.56,127.54,128.49,128.68,129.01,129.27,129.47,127.14,128.04,128.38,126.91,128.36,128.3,127.34,127.89,126.55,127,127.17,127.26,126.18,126.99,124.28,126.66,127.45,127.49,127.64,126.3,125.66,122.32,123.18,125.37,126.38,127.94,127.74,126.56,127.75,128.18,127.32,128.18,128.22,129.06,129.56,129.98,130.06,130.39,130.97,131.59,131.7,130.85,130.66,130.44,128.43,129.14,130.04,130.09,130.18,129.83,130.49,130.73,130.66,131.62,131.77,130.83,132.21,131.55,130.06,130.06,129.85,130.45,130.51,129.09,129.83,128.62,125.9,127.58,129.22,130.61,129.48,129.7,126.38,127.04,126.04,125.64,124.43,126.58,124.94,127.61,126.83,126.8,126.26,127.14,129.19,130.24,129.26,129.74,129.9,129.39,130.42,130.41,131.52,131.42,131.83,132.35,133.28,133.77,134.18,134.92,135.85,135.52,135.27,135.41,135.69,136.07,136.57,137.05,137.02,136.49,135.64,135.09,133.38,133.15,133.67,127.33,127.95,126.51,130.12,127.91,127.04,128.81,133.14,131.8,131.03,130.75,130.24,129.04,129.52,130.83,129.57,127.88,129.99,131.3,132.82,132.82,133.51,134.26,133.41,134.07,134.07,134.88,135.99,136.75,134.66,134.07,132,133.31,134.4,134.38,133.02,133.95,132.57,132.9,133.87,131.69,126.24,126.98,129.67,130.3,128.81,129.98,131.53,131.46,128.94,127.24,128.3,128.57,130.9,130.68,129.38,126.55,129.02,128.82,128.07,126.86,124.1,124.09,123.72,119.23,123.63,122.19,117.25,118.96,116.5,110.72,109.36,109.14,117.26,113.69,114.79,116.48,116.39,121.11,120.97,121.51,120.86,122.24,120.47,120.29,120.43,121.03,124.61,123.27,121.51,122.01,123.02,121.99,119.09,118.38,120.13,119.55,119.3,119.19,119.83,119.83,119.83,119.27,121.33,122.3,119.56,117,115.87,116.28,117.6,118.41,116.21,117.11,115.98,115.1,113,109.81,110.68,113.58,112.51,115.31,114.75,116.5,114.92,113.13,113.87,115.46,113.57,114.49,114.49,118.59,119.61,117.98,117.06,118.17,117.81,117.81,118.53,117.97,115.96,112.06,109.05,108.2,109.98,106.73,107.06,108.04,108.79,107.88,106.99,110.01,110.19,110.51,109.42,107.57,107.37,107.49,104.61,106.54,108.62,109.18,108.09,108.57,107.54,105.76,108.27,109.35,111.7,111.63,111.98,111.98,112.22,111.32,112.33,113.72,115.46,115.46,114.72,116.22,116.9,115.99,116.99,115.68,116.74,116.98,117.59,117.99,118.48,116.95,117.61,116.15,113.9,113.73,114.19,114.41,112.2,111.17,110.9,109.51,107.63,110.36,108.67,108.98,109.04,109.36,111.16,113.54,111.66,111.08,110.28,108.99,108.96,107.95,108.72,106.71,104.26,104.07,103.64,103.85,102.1,103.32,104.06,108.49,107.35,106.9,105.1,104.52,104.01,103.73,104.69,105.29,107.16,107.85,108.08,108.75,108.25,109.84,111.64,112.26,112.23,112.5,112.64,113.68,112.78,111.88,114.84,115.48,116.43,116.08,119.77,120.45,121.04,121.9,120.89,120.76,122.2,121.72,122.36,122.88,123.36,123.37,122.54,122.5,123.45,124.06,123.86,123.19,122.65,122.08,122.09,122.76,122.11,124.13,123.77,119.43,118.44,118.67,118.39,120.56,119.04,118.85,118.85,119.34,118.59,119.88,118.12,118.12,120.88,123.73,123.28,125.1,126.68,126.33,127.65,128.49,129.24,129.43,129.97,129.97,127.48,128.28,129.24,129.31,129.16,129.96,130.09,129.48,129.63,129.88,132.05,132.58,130.94,131.06,131.06,132.33,130.71,132.06,131.98,133.26,133.8,133.1,132.99,132.34,132.11,132.58,130.11,132.27,131.97,131.26,132.04,133.72,134.31,133.23,133.53,133.45,131.69,127.55,130.13,125.63,128.19,126.57,128.26,130.2,130.64,130.99,128.61,129.67,129.78,131.75,133.43,134.35,134.23,134.36,133.83,134.18,134.18,134.18,134.92,134.94,135.85,136.71,135.99,136.81,136.8,136.53,137.27,137.05,136.31,135.37,135.69,135.73,135.73,133.72,134.2,133.48,135.14,135.4,134.6,134.1,134.19,134.44,134.4,134.37,134.61,134.61,136.85,136.55,135.2,132.76,132.94,135.05,135.05,133.62,131.33,132.57,134.62,133.67,133.74,133.63,133.81,133.57,134.4,135.37,136.25,135.91,136.84,135.83,135.23,134.59,134.02,133,133.28,134.05,135.28,135.59,136.97,136.94,136.72,135.46,131.49,131.91,132.53,133.47,135.77,136.74,137,135.65,136.06,135.82,136.18,136.73,136.47,136.73,135.32,138.48,139.07,139.22,139.22,135.02,134.03,134.91,135.05,133.54,134.42,136.5,134.55,134.83,133.53,133.4,131.64,131.17,131.55,132.65,132.85,131.77,131.9,133.69,134.71,134.36,133.8,133.34,133.26,132.92,131.96,131.43,131.93,132.46,132.09,131.5,133.25,133.73,132.2,132.1,133.14,131.16,130.99,129.76,128.57,128.64,129.57,129.98,128.83,127.52,127.65,127.65,129.04,128.05,130.93,130.8,130.72,128.78,129.21,129.29,127.84,127.36,125.31,125.84,126.58,126.83,126.08,124.99,125.43,126.45,127.4,129.83,129.98,129.48,129.32,130.1,131.68,130.69,131.77,133.63,134.37,133.96,135.15,135.21,134.88,135.5,135.79,136.13,135.58,135.38,136.08,136.45,137.57,137.46,138.64,139.59,139.3,140.84,141.36,141.25,141.05,141.33,141.65,140.77,141.21,141.17,140.89,140.78,140.78,140.78,141,140.56,140.79,140.79,138.5,139.3,138.98,139.66,139.09,139.15,138.32,139.49,138.7,138.45,137.09,138.65,138.52,139.5,139.05,142.11,142.67,144.33,144.45,145.18,144.73,144.43,144.92,144.95,146.06,145.68,146.68,146.83,147.78,146.01,146.63,147.68,148.38,148.3,148.22,148.68,151.18,151.71,151.45,152.12,152.06,151.87,152.41,152.97,152.35,153.05,154.88,154.47,153.51,155.16,155.7,155.47,155.25,155.14,155.93,155.69,157.31,156.65,157.06,157.68,158.23,158.28,158.28,158.28,156.99,157.84,157.88,156.14,157.11,155.4,155.71,154.64,154.28,155.2,153.1,153.01,153.71,153.13,153.71,155.93,155.37,153.78,155.89,155.09,153.23,153.23,152.27,153.24,154.34,156.18,156.87,156.87,158.33,158.14,158.18,158.82,157.94,157.68,157.68,157.14,156.46,156.85,156.78,157.52,156.63,154.53,155.13,155.17,155.79,154.23,156.79,157.83,157.28,156.19,154.59,156.75,153.67,150.67,151.96,153.05,152.11,154.05,152.79,154.15,153.69,153.06,152.65,152.38,153.5,152.76,154.62,155.29,155.04,154.74,152.68,154.4,154.94,157.02,155.15,154.06,152.3,151.64,150.3,152.49,153.09,151.38,149.8,151.4,149.93,150.73,151.72,151.72,144.43,142.34,142.45,145.35,145.37,145.57,145.46,146.18,147.2,149.7,150.71,151.68,151.25,152.11,152.1,152.85,152.46,152.53,152.97,154.63,154.37,154.84,152.96,150.95,149.92,147.52,148.79,147.81,148.32,149.89,150.82,150.31,151.35,150.55,153.92,151.68,152.12,153.83,153.09,156.7,157.78,155.69,154.25,154.54,153.23,154.28,154.74,154.09,155.14,154.76,155.8,156.96,154.02,152.84,154.04,155.25,153.85,153.79,153.27,153.67,153.91,154.74,154.12,152.12,150.31,151.87,151.08,151.64,149.47,151.07,149.54,151.14,147.73,147.6,150.5,149.29,149.15,147.93,147.26,148.08,149.11,149.45,148.27,147.37,148.17,149.59,150.91,151.9,153.16,154.17,154.99,155.23,154.18,154.41,154.61,154.68,154.03,153.89,154.35,151.91,151.39,151.1,151.1,151.1,151.1,152.53,151.61,151.61,151.61,151.68,155.26,156.05,155.57,156.24,154.97,154.25,155.07,156.69,159.01,160.3,160.8,160.85,162.09,162.45,162.51,161.55,161.77,162.86,164.47,164.61,162.47,163.92,164.12,166.78,165.81,166.84,167.85,168.31,171.26,171.04,171.87,172.3,170.04,170.03,170.47,169.81,169.63,172.12,170.39,170.11,172.52,167.74,170.91,171.89,170.26,167.73,165.33,166.87,165.91,168.26,169.55,170.78,171.48,169.72,168.88,168.63,170.47,168.5,167.55,166,163.41,165.65,165.14,159.21,151.89,144.98,148.63,143.92,150.04,149.06,152.92,154.76,154.64,153.67,153.67,153.67,154.48,158.75,159.26,160.48,160.99,160.72,160.67,160.67,164.56,164.49,163.88,162.85,164.68,165.32,167.9,168.64,168.24,168.51,168.99,168.98,169.84,169.83,168.9,165.84,167.99,168.62,167.46,167.46,167.09,166.75,167.38,168.3,168.46,169.07,169.07,168.61,167.92,166.91,164.72,166.25,164.67,163.99,161.82,162.95,162.59,164.93,163.53,163.28,165.82,165.12,164.47,165.6,166.36,164.67,166.31,167.26,169.56,169.33,167.62,167.23,166.71,164.96,167.42,166.87,166.36,164.72,166.4,166.74,166.65,166.19,167.49,167.92,165.64,165.64,163.23,163.45,163.88,166.02,166.51,166.01,166.14,167.77,169.22,169.65,169.21,170.73,170.39,170.07,170.88,169.5,167.63,167.92,168.03,166.63,167.11,164.74,165.8,166.48,165.59,166.98,167.16,166.94,167.72,167.85,169.39,167.27,167.19,169.9,169.95,169.44,170.39,170.14,169.53,171.24,171.46,172.18,173.78,175.79,175.97,175.26,174.79,175.91,175.16,172.22,173.37,172.87,174.52,175.98,174.59,176.88,177.07,175.58,176.49,176.68,177.82,177.61,177.66,177.45,176.29,176.83,176.24,176.51,174.71,173.32,176.37,178.28,180.19,178.81,177.28,175.64,172.33,172.56,173.43,171.72,172.14,173.55,176.09,176.02,176.48,176.46,177.04,177.31,178.04,178.22,178.27,178.05,177.73,179.16,178.12,179.11,178.03,176.9,178.77,179.35,178.84,179.01,179.01,179.01,179.01,179.09,180.47,180.47,180.47,184.44,184.69,184.44,183.84,186.74,187.32,187.75,186.97,188.1,187.73,184.51,183.46,183.17,185.45,185.2,185.5,186.65,184.74,183.45,185.19,187.05,186.67,185.9,184.5,186.77,188.65,188.28,187.93,187.17,186.36,186.16,187.5,190.03,188.67,190.9,190.36,190.45,192.21,191.85,191.13,186.41,179.71,182.8,180.06,178.1,177.01,181.75,180.42,179,177.99,178.69,179.63,178.62,174.79,171.29,173.56,173.78,175.9,173.3,171.43,172.55,173.42,178.49,177.25,177.25,177.25,175.4,184.12,183.59,184.52,183.86,186.33,184.96,184.74,188.61,186.28,184.64,183.9,183.54,183.19,182.47,181.71,181.1,183.13,183.13,179.46,182.76,187.66,185.96,184.06,183.56,180.85,182.49,182.49,181.45,182.11,182.18,186.07,185.58,187.42,187.42,188.81,189.01,188.53,188.39,187.9,190.17,188.48,190.03,188.75,188.76,188.37,187.13,188.59,192.66,193.96,194.83,196.16,196.88,195.94,196.51,193.99,193.5,195.15,193.71,194.03,197.03,195.61,198.04,199.67,199.21,196.78,193.2,195.67,195.22,195.25,195.54,195.09,195.65,194,193.9,195.71,196.69,193.36,195.56,195.6,195.83,194.56,197.54,197.96,200.1,201.97,201.67,202.46,203.13,203.49,203.98,203.44,203.8,203.62,203.33,201.39,200.66,199.96,201.21,200.76,201,201.47,200.04,201.94,199.9,198.3,198.09,198.73,199.05,199.4,199.68,196.52,195.19,196.94,194.92,194.18,195.11,196.87,194.17,196.72,196.93,196.15,195.3,196.24,196.2,196.79,195.19,192.28,194.24,194.36,195.29,192.43,190.76,192.21,193.08,192.02,192.74,192.06,193.18,191.33,190.6,193.28,189.53,188.94,190.44,191.94,192.04,193.26,190.9,192.3,191.32,195.09,194.03,192.12,195.86,197.02,199.06,199.24,198.86,197.66,193.42,191.62,190.36,185.01,189.14,186.93,183.53,187.28,189.59,189.68,191.09,193.37,193.7,193.09,192.68,192.23,193.36,190.58,189.16,189.68],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,97.66,97.57,96.61,95.64,96.14,94.79,94.6,94.6,94.6,95.82,95.95,96.79,96.79,97.46,97.27,98.89,99.02,98.93,99.57,100.29,100.17,100.84,99.59,99.96,101,100.89,100.1,100.21,100.55,100.37,101.53,101.01,101.01,101.01,100.52,99.9,99.76,101.38,101.44,102.57,103.8,104.32,105.68,105.65,107.52,107.72,106.74,107.62,107.24,108.57,108.4,107.34,106.44,106.1,105.99,105.57,104.52,104.79,105.39,105.92,104.01,103.74,105.69,106.28,105.84,108.45,108.32,109.04,109.66,107.74,108.05,107.95,106.76,107.42,107.54,106.69,105.85,106.27,106.27,106.79,105.88,105.85,105.64,104.74,105.17,105.13,105.13,105.13,103.48,102.86,103.61,103.54,104.14,105.83,106.3,105.72,105.29,105.29,104.82,104.82,103.93,102.27,102.85,104.36,105.37,105.68,105.94,107.67,107.5,106.97,105.82,105.78,106.88,107.1,107.05,108.92,109,109.41,109.41,109.24,109.41,109.89,109.18,109.27,109.33,109.72,109.13,108.03,108.44,108.33,106.59,106.99,108.39,107.85,107.08,107.18,107.46,108.49,108.16,107.23,107.48,106.79,107.28,106.18,106.95,106.6,105.62,105.24,107.32,108.36,110.01,110.53,111.1,110.81,111.89,111.75,111.14,111.49,111.09,111.59,111.87,110.82,111.56,113.58,113.9,113.35,113.36,113.89,114.15,112.94,111.09,108.93,110.31,110.63,111.45,111.28,110.17,110.77,112.87,112.87,113.86,116.3,116.85,116.38,117.19,116.37,116.27,115.21,115.3,114.66,114.35,114.87,115.61,115.82,115.26,114.37,114.03,115.35,114.63,115.12,115.37,114.45,112.43,113,113.7,112.04,112.4,112.4,116.48,117.42,117.42,118.06,117.3,117.64,117.57,118.49,118.69,119.54,119.19,119.74,117.01,119.08,118.39,117.51,118.41,117.93,119.96,119.13,118.56,119.89,119.49,119.54,118.74,119.98,119.27,121,121.01,120.38,119.53,117.58,118.83,119.6,118.88,122.34,123.21,120.92,122.69,121.29,120.6,120.01,118.23,117.96,118.67,118.32,115.01,114.88,116.31,117.78,116.55,118.69,118.81,117.1,117.61,118.91,118.54,119.48,120.06,120.06,120.06,119.69,120.38,120.64,124.34,124.55,125.73,125.81,126.06,126.27,126.61,126.68,128.46,128.48,131.74,132.58,134.91,135.79,136.04,138.99,140.33,137.93,141.39,140.73,137.95,139.72,138.41,139.49,138.88,130.71,128.1,127.55,122.62,122.61,123.68,126.32,129.15,129.15,129.15,127.72,130.71,129.08,131.21,132.23,130.29,127.57,128.05,125.73,123.55,126.84,125.49,127.08,128.08,130.82,131.33,130.69,131.05,130.57,130.44,129.79,129.01,128.04,124.95,125.67,126.74,123.64,123.62,123.62,123.62,125.04,122.16,122.16,123.3,124.39,126.97,126.98,126.61,126.32,123.72,122.61,123.49,126.1,124.19,123.63,126.16,124.6,123.11,124.32,127.05,127.05,125.63,123.83,122.51,123.29,125.12,125.54,126.04,127.19,129.24,128.17,128.17,126.5,127.29,127.23,127.23,124.57,125.21,124.12,124.82,123.21,121.25,123.41,123.84,126.2,126.3,126.55,127.83,125.34,125.41,125.76,124,123.13,122.3,122.3,118.41,118.54,117.09,116.83,115.48,114.56,112.09,111.97,114.08,114.08,112.01,110.37,109.29,109.44,110.94,111.53,109.81,110.78,110.72,110.28,109.12,108.99,108.42,110.06,110.56,113.06,114.09,113.55,113.82,113.81,113.58,113.05,110.58,110.18,110.26,111.95,112.31,113.54,112.74,110.92,110.7,108.54,107.97,108.32,109.54,110.63,111.79,111.42,111.06,113.84,114.34,114.19,113,112.05,111.41,112.2,109.68,108.99,108.79,107.49,106.46,105.49,108.21,108.95,107.79,108.77,110.67,111.19,113.61,111.55,111.55,113.18,112.7,113.51,113.51,110.8,111.13,108.67,108.49,107.08,107.36,107.59,103.98,106.11,104.51,105.07,105.07,104.44,105.32,108.08,105.45,105.36,104.85,103.63,103.16,103.02,104.46,105.91,110.11,108.64,109.55,109.64,110.28,107.47,107.56,107.96,107.2,108.75,109.04,109.54,107.83,108.04,107.63,107.03,108.4,108.34,109.57,109.05,109.43,112.12,112.38,110.83,107.98,106.83,105.84,105.55,107.33,108.76,106.73,106.65,105.4,105.04,103.96,104.07,103.68,103.68,103.68,102.94,102.95,104.31,101.31,101.33,103.33,104.3,104.41,106.72,107.09,107.71,106.04,108.21,108.75,108.3,109.59,110.37,109.35,109.53,110.15,112.03,112.12,111.96,112.27,113.7,113.99,113.71,113.71,113.71,113.71,112.88,113.5,113.79,115.38,115.09,112.68,114.87,114.53,115.69,116.48,117.73,119.83,118.93,118.04,117.12,118.55,119.26,119.33,119.43,118.07,114.95,116.18,118.13,117.51,117.94,118.57,120.28,120.4,119.77,118.94,118.66,115.72,115.72,116.48,116.37,117.24,119.08,118.96,120.6,120.46,120.46,121.51,121.73,121.2,119.7,120.13,119.84,121.79,122.08,121.25,121.25,121.25,120.86,120.17,118.5,118.59,119.91,118.92,118.92,119.07,119.25,115.74,116.02,114.33,111.73,112.62,112.62,110.9,111.31,111.39,110.12,109.55,109.57,109.26,107.16,107.62,107.18,107.32,107.05,107.66,107.02,107.46,106.54,106.58,106.47,106.47,108.46,109.42,108.13,107.89,107.35,107.44,108.26,110.91,112.53,112.52,112.85,110.68,110.92,112.27,112.11,112.11,113.14,112.53,112.44,112.25,110.5,109.73,110.26,111.1,111.15,111.67,111.94,111.76,111.11,112.4,110.96,111.37,111.88,112.61,111.82,111.07,111.46,109.99,109.43,106.62,103.87,103.15,102.96,103.46,102.96,103.01,101.45,101.65,102.03,102.66,104.15,104.4,104.85,104.29,105.03,103.17,102.99,102.83,102.95,103.88,104.09,103.4,106,106.99,107.46,107.33,107.18,108.85,109.13,110.11,109.5,108.2,107.96,107,106.9,105.99,105.82,104.77,105.21,104.56,105.1,105.1,104.91,105.3,104.55,104.55,105.1,104.77,105.28,107.69,108.26,108.18,108.51,109.09,108.59,108.63,108.46,107.68,108.52,107.83,108.9,108.66,107.96,108.52,109.44,111.41,112.07,111.9,112.67,112.12,109.35,110.15,108.38,107.43,107.4,108.76,110.2,109.41,107.67,108.24,109.51,109.39,109.42,108.82,106.14,106.78,106.69,105.65,106.34,107.22,107.23,107.1,108.2,109.36,111.66,111.05,112.97,113.58,113.18,113.64,113.87,113.7,113.7,113.7,115.33,115.65,115.06,116.63,115.94,115.03,115.38,114.15,116.23,116.09,117.42,116.99,116.37,116.71,117.66,116.75,113.02,115.13,112.84,113.08,113.08,113.08,109.4,106.38,105.51,105.79,107.51,108.12,110.9,110.29,109.77,111.36,112.14,111.63,111.92,112.9,111.32,112.39,112.44,111.18,108.88,109,108.2,109.14,106.14,108.03,108.03,108.4,110.53,107.74,102.87,104.61,103.75,100.2,99.42,95.07,94.95,90.67,88.19,93.95,90.17,94.62,98.18,97.34,97.93,96.87,98.85,96.9,98.15,97.78,99.45,101.45,99.75,101.08,101.08,101.08,101.46,100.19,99.65,101.12,101.22,99.06,99.63,99.98,99.49,101.75,102.86,103.45,103.45,103.45,98.9,99.92,101.05,100.6,101.67,102.93,101.3,101.33,99.8,99.67,100.21,101.83,101.98,101.48,97.12,97.53,98.86,98.57,98.41,98.5,101.32,101.75,102.69,102.7,103.71,103.12,104.28,104.51,102.46,101.3,99.48,101.66,102.1,102.17,102.77,101.78,102.96,102.37,102.37,101.51,100.53,100.54,100.54,103.61,105.53,110.52,109.21,110.74,111.08,108.6,108.96,107.2,107.05,104.41,105.12,106.07,107.62,105.54,106.38,103.86,103.8,104.59,104.93,104.03,103.44,103.37,105.13,105.67,105.11,103.68,102.93,104.61,105.25,105.55,105.77,107,107.41,106.26,104.63,105.21,106.5,106.03,106.12,105.11,104.91,102.94,103.16,103.04,102.41,101.83,100.6,101.28,100.23,99.77,100.48,101.04,101.27,101.44,100.27,101,99.32,98.67,98.48,96.55,95.84,96.67,95.63,96.82,96.82,96.82,97.34,98.25,99.21,99.16,99.09,101.78,101.78,102.21,100.58,102.15,102.8,102.91,103.83,103.91,104.32,104.32,103.06,102.65,102.57,100.56,102.37,103.76,104.05,107.96,108.16,109.55,109.07,108.6,109,108.65,108.99,108.7,109.62,108.75,108.73,109.89,109.34,108.77,110.25,111.17,108.66,109.82,108.94,109.07,109.46,107.9,107.25,108.06,107.31,107.69,107.59,107.14,107.79,108.65,108.01,107.17,106.99,108,107.46,107.46,106.24,107.66,109.86,110.64,110.48,111,112.3,111.24,112.87,113.94,115.57,115.24,116.41,116.63,118.1,120.9,123.11,122.49,120.31,123.23,120.5,120.04,116.77,115.48,118.01,119.6,120.05,119.14,119.11,119.1,119.54,121.68,122.4,122.4,122.4,124.01,125.99,124.06,124.73,122.54,122.7,118.58,120.72,115.88,118,117.05,120.19,116.68,116.34,113.48,113.05,113.94,116.84,115.11,114.81,116.72,117.03,118.18,116.26,116.49,114.48,111.76,110.7,112.98,112.74,113.55,113.04,115.57,115.57,115.57,115.57,114.06,114.46,113.1,112.04,111.79,113.32,112.36,113.61,114.29,114.21,112.18,112.7,114.03,113.14,113.16,113.48,113.84,111.53,110.37,110.92,110.46,110.82,110.23,109.74,107.47,108.76,106.53,107.2,108.22,109.77,109.77,109.65,110.27,109.64,111.19,111.84,111.77,111.2,112.19,113.23,112.83,111.55,111.33,110.74,110.54,110.29,110.41,110.76,110.76,109.92,108.83,109.1,109.69,108.67,107.87,109.97,110.01,112.08,111.92,110.83,109.86,109.86,107.31,105.85,105.81,104.57,101.2,101.85,102.47,104.19,103.7,104.82,104.6,102.6,101.63,101.29,103.1,101.37,96.38,91.48,93.46,97.01,95.13,96.19,96.03,97.04,95.78,95.54,95.96,97.87,98.37,97.52,96.62,95.46,93.32,94.27,91.86,90.07,90.82,93.74,93.51,92.08,92.29,92.68,94.62,95.52,96.24,95.73,96.55,97.55,97.35,94.62,96.71,95.19,93.57,92.07,90.72,92.11,89,89.02,89.02,89.98,88.66,88.44,89.84,90.26,89.91,89.91,87.79,87.73,86.67,89.77,90.41,92.72,91.17,91.17,91.17,92.38,92.43,94.13,95.58,95.54,96.4,96.04,95.4,93.69,93.27,92.33,91.69,91.32,91.25,92.24,90.88,90.6,90.73,91.81,93.22,93.9,93.61,95.05,94.72,93.1,92.42,92,90.95,90.61,90.76,88.36,87.56,86.22,86.81,87.64,87.11,85.25,87.85,87.81,89.2,88.38,88.1,86.73,85.95,86.02,84.67,82.86,83.88,84.43,84.53,84.5,84.5,84.43,83.44,83.42,84.86,84.37,84.28,82.58,83.13,84.8,86.19,86.22,88.74,88.63,88.14,87.2,87.05,86.97,90.27,90.53,89.2,87.61,87.7,85.42,84.59,86.03,86.03,86.03,86.03,88.44,88.5,87.71,89.87,90.56,90.5,88.79,87.86,89.42,89.75,87.96,87.12,85.21,85.69,82.74,82.34,82.67,82.97,81.48,81.39,79.2,76.37,74.57,74.07,74.75,72.74,67.54,63.09,70.98,76.32,75.89,74.64,77.67,78.66,77.56,75.04,76.2,77.4,78.4,77.54,77.65,80.06,80.06,78.39,77.22,77.17,74.27,74.84,75.36,76.09,76.09,76.09,73.85,73.13,71.73,71.83,68.87,69.52,69.91,71.28,75.2,75.2,74.87,73.54,73.33,70.16,70.16,68.6,69.75,67.94,70.13,70.33,72.91,73.04,71.08,73.37,72.35,70.92,71.07,70.85,72.97,74.75,76.41,75.68,74.88,74.88,77.27,76.94,79.12,78.37,78.4,75.63,75.56,76.79,74.79,75.91,76.24,77.78,75.57,76.89,78.6,80.54,81.33,79.28,78.99,78.99,78.79,78.74,77.74,77.67,77.8,75.43,74.09,73.62,73.42,71.69,73.86,73.12,73.96,73.14,73.22,72.91,74.03,73.06,72.97,70.94,70.85,69.05,69.41,70.88,71.11,70.28,70,68.45,70.3,70.65,70.21,69.32,69.6,69.03,69.23,68.98,68.5,67.64,70.56,71.31,70.8,70.47,70.73,69.46,68.74,67.77,67.54,67.1,66.31,68.29,68.29,68.34,66.67,67.06,66.15,65.3,65.99,64.57,63.83,63,63.24,63.37,61.39,60.91,60.93,60.34,60.34,64.13,63.73,62.59,60.59,59.03,58.65,57.29,58,58.04,59.31,57.67,56.79,56.84,52.69,53.37,53.75,54.02,51.81,50.88,53.67,55.17,53.27,56.49,58.07,57.72,57.02,55.81,60.45,61.61,64.59,64.14,63.26,63.11,61.84,60.8,61.25,61.74,61.52,60.5,64.26,65.67,65.78,65.62,69.09,68.54,66.28,68.69,70.41,68.29,68.56,69.05,67.91,68.36,68.05,66.68,66.97,69.2,68.44,68.44,68.44,69.78,68.98,69.08,69.08,70.41,72.79,73.9,73.6,75.07,74.84,75.32,75.33,76.15,75.73,75.35,75.63,75.34,77.1,77.1,77.1,77.1,79.4,80.09,77.23,76.5,77.89,77.33,76.11,74.07,74.51,74.07,75.35,73.42,73.61,73.26,72.31,73.05,72.03,72.78,71.35,70.4,70.68,69.06,68.72,67.81,71.24,70.65,71.5,71.48,71.22,69.31,68.51,66.41,67.9,66.34,67.58,66.79,68.16,66.66,67.48,68.41,70.43,70.01,68.5,69.34,70.87,71.32,71.8,71.51,70.84,70.84,71.03,71.03,71.03,71.61,70.74,70.84,71.24,72.7,72.15,70.98,71.04,69.69,69.37,68.01,68.56,68.77,69.05,69.05,68.82,67.89,69.22,70.04,71.07,69.39,68.86,68.98,68.65,69.85,69.95,68.38,69.19,67.94,68.96,68.03,66.74,65.25,65.25,64.4,64.74,63.5,63.36,66.23,66.6,66.76,67.39,67.38,67.89,67.85,68.19,67.76,69.78,70.4,69.82,68.56,67.03,67.03,65.88,65.65,67.02,67.19,66.21,66.19,67.9,68.14,66.86,64.58,63.87,64.24,64.86,65.71,67.42,67.57,67.57,65.94,65.75,65.57,66.09,64.61,68.04,67.47,68.73,70.15,71.08,70.62,68.71,68.54,69.36,69.38,67.87,68.13,68.29,67.39,66.18,65.59,64.63,64.83,63.33,62.13,62.82,63.02,64.58,63.62,64.35,65.8,65.49,65.24,65.24,67.31,65.9,65.98,65.06,65.06,64.89,64.5,64.24,64.65,65.01,63.98,64.24,63.69,62.84,64.52,63.16,62.13,62.54,61.72,63.34,63.34,61.29,60.61,60.66,61.55,61.8,62.36,63.19,64.57,63.01,62.33,62.77,62.6,61.04,60.49,60.49,59.75,60.31,60.37,61.6,61.41,60.39,60.37,60.9,62.36,63.69,62.71,62.23,62.13,60.79,61.7,61.45,63.92,63.02,61.55,62.88,62.61,62.59,63.58,62.24,62.08,61.37,59.95,60.35,59.36,58.76,57.79,58.35,57.86,57.68,57,57.84,57.19,57.42,58.73,58.05,57.62,57.83,57.9,56.55,56.55,56.55,57.73,59.39,59.43,58.44,57.99,58.2,57.77,56.47,56.15,55.85,56.61,56.48,56.11,55.05,52.88,53.29,52.82,51.53,52.97,55.15,56.34,55.23,55.73,54.35,53.51,53.82,53.77,53.75,56.39,55.86,55.22,54.67,54.67,54.67,55.49,55.75,57.27,56.51,56.86,58.14,59.33,59.4,58.97,59.83,58.61,58.5,59.02,58.86,57.31,58.45,57.84,58.28,59.23,61.3,61.12,60.86,59.97,60.25,59.55,59.8,60.84,59.32,59.29,60.02,59.02,59.87,59.87,59.87,61.41,60.53,60.53,60.41,60.47,60.74,61.99,61.86,60.58,60.34,59.18,59.24,59.8,59.21,60.08,61.35,62.85,63.06,64.6,64.73,64.64,64.64,66.32,67.46,67.71,67.24,66.52,67.59,69.22,69.66,69.46,69.46,70.79,71.45,71.76,70.27,70.24,69.05,68.05,68.91,68.89,67.56,66.59,65.86,67.3,67.53,67.41,67.54,67.07,67.07,66.47,65.52,66.16,65.68,65.66,65.61,67.87,67.55,66.35,66.36,66.6,66.73,65.16,65.24,65.24,65.68,66.51,66.67,65.75,64.75,64.66,64.4,65.65,67.3,66.16,65.08,64.88,64.98,63.52,64.43,63.82,63.28,61.99,61.93,62.65,61.68,62.92,62.71,61.56,60.55,60.3,61.13,61.21,62,62.12,62.33,62.08,62.18,63.48,64.14,63.83,63.28,64.13,64.08,64.69,64.97,64.14,64.36,65.23,64,63.91,63.2,62.9,62.9,61.85,62.09,61.64,62,62.55,62.75,63.63,63.63,64.96,65.75,65.83,69.18,69.7,73.01,75.21,77.37,77.37,82.85,81.54,84.03,85.83,77.1,75.89,78.51,78.51,78.09,74.98,74.88,73.97,76.98,75.63,75.86,77.05,75.82,76.09,76.15,76.42,75.07,74.84,75.65,75.91,77.85,75.86,77.75,76.87,75.78,73.43,73.47,71.84,71.91,72.71,72.97,73.06,72.48,70.96,70.7,70.59,72.4,71.34,71.57,72.21,72.86,72.99,72.26,73.53,75.84,75.27,74.69,75.83,74.04,73.49,73.21,73.98,73.69,73.6,74.32,75.25,75.25,75.25,75.27,75.01,75.11,73.05,73.76,73.52,72.63,72.02,71.9,71.07,70.51,71.99,72.24,73.14,73.24,74.55,75.43,73.94,73.81,75.34,76.06,76.06,76.06,76.06,76.06,76.08,78.75,77.95,79.23,80.2,81.87,80.8,83.02,82.45,85.84,85.76,87.32,87.19,85.75,89.29,88.8,87.56,90.59,89.99,86.72,86.75,86.21,88.92,92.09,91.84,89.89,90.2,89.45,89.02,91.47,91.99,94.56,94.41,92.21,90.07,91.19,88.77,89.16,89.4,88.67,87.74,87.96,87.9,86.75,86.75,74.83,76.56,77.64,79.01,80.38,82.07,82.25,80.15,81.37,81.37,81.37,81.91,83.62,83.01,83.25,83.25,83.12,83.21,83.21,84.8,84.8,85.12,84.92,85.52,85.6,88.18,86.4,88.53,87.67,87.25,87.17,88.49,89.23,88.17,88.44,86.93,87.26,87,88.19,86.87,86.12,87.78,88.36,89.48,88.91,90.46,90.33,91.34,89.94,89.17,89.94,89.58,88.54,86.66,87.85,88.58,90.26,91.28,90.7,90.28,89.41,89.41,89.89,89.1,88.7,88.69,89.72,88.58,89.31,89.51,89.97,91.46,91.3,91.21,92.59,93.14,93.5,95.21,95.38,94.28,94.55,94.23,93.12,91.52,90.71,91.63,92.22,92.03,92.54,91.65,91.57,91.87,94.27,94.05,93.13,93.07,92.79,92.86,92.46,93.55,95.28,94.26,92.93,91.87,92.19,93.98,93.84,93.24,92.08,93.31,93.98,95.22,96.11,95.41,96.48,96.69,96.71,98.87,97.43,97.59,96.54,95.72,97.29,97.3,95.85,97.4,98.45,98.45,100.19,99.51,98.63,98.63,98.12,98.19,96.42,95.02,93.54,95.31,95.4,92.85,95.12,95.84,95.03,95.82,96.47,97.54,96.6,96.6,96.3,94.46,95.39,94.51,94.41,96.39,95.48,97.29,97.48,98.28,98.9,96.82,96.11,94.53,94.28,94.2,91.9,93.54,94.36,94.4,94.42,94.07,94.51,94.61,93.02,93.82,94.77,93.59,92.07,92.26,92.05,93.54,91.88,90.23,91.11,91.09,91.71,92.1,91.84,91.85,91.85,91.85,91.61,92.63,91.84,94.47,94.25,95.24,94.15,93.13,93.22,94.99,95.67,95.98,95.47,95,94.11,93.7,93.99,93.9,94.38,94.24,95.25,98,98.42,95.99,93.55,93.27,93.22,93.69,93.05,94.46,95.23,95.49,94.53,93.06,93.45,93.45,93.45,93.45,92.31,94.76,92.81,93.08,90.81,91.28,89.65,88.69,87.41,87.07,88.89,88.41,89.74,89.68,89.63,89.34,90.83,90.94,91.03,89.59,88.34,85.59,87.57,88.43,86.44,87.1,86.53,86.28,87.62,87.13,87.13,87.13,87.13,89.4,88.73,89.17,88.62,89.34,89.82,91.75,91.13,91.68,92.14,90.68,89.97,90.41,90.21,89.07,90.72,89.45,89.45,90.4,89.95,90.67,91.9,91.58,91.53,91.51,91.45,91.27,89.54,88.58,89.02,88.66,87.32,88.1,88.1,88.37,87.19,86.18,86.81,87.65,90.28,88.57,87.59,86.92,85.94,85.77,85.71,84.66,86.28,86.29,84.9,83.91,82.18,82.18,81.54,79.94,80,78.39,76.87,78.36,77.87,77.87,78.43,79.33,80.49,80.06,83.29,82.39,82.83,83.1,83.48,84.32,85.7,83.83,86.36,86.14,85.01,86.06,85.21,86.19,86.92,88.85,89.06,88.73,89.14,88.34,88.64,87.56,87.9,88.83,87.86,87.02,86.82,85.93,86.95,87.09,87.28,88.07,88.96,87.28,87.01,87.92,87.47,87.47,87.71,87.19,87.06,86.39,88.14,86.85,86.52,86.22,85.25,84.96,85.35,84.53,84.55,84.23,84.74,85.92,86.16,85.24,85.16,84.13,84.66,84.26,84.69,84.69,82.74,82.95,83.75,83.27,82.53,83.95,84.16,84.22,84.31,83.49,83.74,83.74,82.73,81.84,79.22,79.91,80.38,80.02,80.28,79.9,81,81.45,81.84,83.02,86.22,85.25,85.1,85.16,84.19,83.01,81.78,82.23,81.44,80.74,79.23,77.83,77.56,76.78,76.09,77.2,78.76,79.42,79.09,78.36,77.6,76.85,77.22,77.81,77.47,77.7,77.61,78.12],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.1,100.77,100.72,101.25,100.99,100.9,100.9,100.74,100.78,100.77,99.44,99.28,99.28,99.28,101.77,101.39,101.04,101.04,100.25,100.58,99.38,100.17,99.18,97.71,98.13,99.06,99.4,98.12,97.58,98.98,100.77,101.11,100.6,98.9,99.45,98.24,98.26,98.56,98.22,98.72,98.2,100.65,101.07,99.92,100.96,100.49,99.9,99.99,100.66,100.66,100.61,100.16,99.24,99.3,100.73,101.62,101.12,100.65,100.47,100,100.34,101.82,101.97,101.85,101.68,101.75,101.39,101.39,101.05,98.9,99.13,100.05,98.61,99.74,99.81,99.01,98.21,98.6,97.7,97.96,96.59,96.94,97.63,97.37,96.36,95.71,95.23,95.33,95.66,95.73,95.72,96.71,98.04,99.09,100.19,99.99,99.7,100.3,101,101,101,101,103.33,103.06,103.36,103.68,103.27,103.2,103.46,102.92,101.56,101.75,102.21,101.87,102.54,102.91,102.25,102.23,102.2,102.06,103.15,104.8,104.76,103.77,103.8,103.41,103.95,103.4,103.35,103.27,103,103.58,104.23,105.07,104.6,104.45,104.57,104.67,105.05,104.55,105.02,104.05,104.17,104.04,104.3,103.85,103.51,104.3,104.89,104.39,104.4,104.49,104.49,103.88,103.98,104.63,104.39,103.75,103.64,104.14,104.29,103.67,103.49,103.8,104.29,104.03,103.63,104.17,103.86,102.52,102.47,102.47,101.47,102.6,102.47,102.33,101.13,100.72,100.68,100.94,100.52,101.03,101.02,100.57,101.31,102.04,102.27,101.32,100.69,100.54,100.74,100.11,101.52,102.72,103.18,102.88,103.41,103.41,105.43,105.49,105.68,105.42,105.94,105.59,105.26,105.76,105.73,105.96,107.07,107.13,107.14,107.46,107.46,108.15,108.45,108.84,109.88,110.4,110.82,110.96,111.4,111.45,112.69,113.25,112.75,112.91,114.31,114.32,114.32,116.45,117.06,117.06,117.11,119.13,119.01,118.78,117.8,116.24,116.24,114.41,116.09,116.33,115.62,116.43,116.98,116.98,117.13,116.84,116.79,117.37,118.03,118.52,117.94,117.5,115.18,116.85,118.48,119.14,118.76,118.2,117.87,117.14,118.95,118.77,118.9,118.76,118.95,119.14,118.9,119,118.34,118.24,118.24,118.24,122.09,123.17,123.17,123.87,123.55,123.15,122.85,123.17,124.4,123.97,123.42,123.66,123.7,125.3,124.34,122.94,122.74,122.73,120.97,119.97,121.98,120.88,117.81,112.24,112.42,113.7,111.06,111.06,110.34,109.87,111.49,112.81,115.04,113.88,114.11,112.9,113.71,115.06,116.29,114.62,112.83,110.01,109.29,111.24,110.38,110.98,111.51,113.35,114.1,113.11,113.25,112.58,111.57,111.05,111.05,112.15,107.09,107.86,110.72,109.23,109.9,111.43,111.09,110.59,110.73,112.42,112.02,112.59,113.2,112.64,112.5,113.12,113.41,113.47,115.09,115.26,115.11,114.72,115.71,115.38,115.92,116.69,116.69,116.9,116.72,116.72,116.72,116.69,116.91,116.39,116.85,118.2,118.76,118.51,117.99,118.62,119.1,119.47,119.25,117.85,116.53,116.61,116.76,116.13,114.36,115.31,115.15,116.74,117.07,117.51,118.54,117.87,118.44,118.83,119.28,118.1,118.69,117.8,115.71,117.15,117.86,116.95,116.02,116.04,115.68,115.67,115.85,113.29,113.15,112.79,111.91,113.16,114.54,115.29,113.91,115.24,117.37,117.37,117.89,118.39,118.24,117.89,116.33,116.92,117.45,117.31,117.97,117.09,117.14,118.14,116.93,116.99,116.9,117.71,117.61,117.37,115.81,113.52,116.11,115.32,115.26,115.67,115.3,115.41,116.15,116.4,117.39,118.42,118.49,118.67,118.78,118.76,117.94,117.88,117.28,116.8,115.86,116.2,117.72,117.4,118.53,119.95,119.95,121.64,122.95,122.96,123.98,123.98,124.34,124.83,123.6,125.28,125.93,126.06,125.23,124.53,123.53,123.53,121.9,122.09,117.33,117.87,115.67,117.12,118.63,117.68,117.03,117.46,114.32,114.74,110.47,110.03,109.85,111.45,113.85,112.64,115.53,113.74,115.03,114.71,116.79,115.56,115.67,113.28,113.47,113.24,112.6,113.34,112.1,111.71,112.43,112.43,113.29,114.02,115.18,115.63,116.09,117.25,114.45,113.85,111.68,112.6,110.21,109.84,112.2,113.31,111.02,111.7,109.67,109.01,105.92,104.74,104.74,99.49,100.38,104.28,103.95,103.95,103.95,103.95,101.6,104.08,104.94,106.09,104.73,105.74,105.74,106.76,106.18,105.97,107.34,107.61,107.11,106.96,106.86,107.89,107.25,107.33,106.77,107.89,107.97,108.47,108.26,108.42,107.78,105.61,105.61,108.37,109.82,109.8,108.55,110.53,110.64,111.31,111.48,111.28,111.81,111.4,111.96,111.07,112.2,113.34,112.84,112.17,111.44,109.2,109.72,111.69,110.58,110.56,111.41,112.11,112.01,112.23,112.23,112.33,108.95,111.3,111.04,109.25,110.14,111.71,111.69,112.77,112.84,113.26,113.03,113.24,112.64,112.77,113.59,115.14,115.42,115.71,114.73,115.31,115.4,115.61,115.3,115.86,115.61,115.61,115.61,115.61,115.61,115.61,115.61,113.87,112.2,111.16,110.86,110.06,109.42,110.05,109.4,110.37,110.64,110.49,110.54,109.86,109.68,110.02,110.42,109.09,108.77,107,106.01,106,107.91,107.9,108.47,109.77,110.13,109.74,109.24,109.68,109.71,108.93,110.8,111.47,110.41,110.56,110.08,109.52,110.83,110.5,112.86,112.99,112.38,112.72,112.95,111.85,112.01,111.84,112.41,112.63,112.63,111.85,111.51,109.31,111.5,111.24,112.3,112.76,113,112.49,112.27,112.75,111.78,111.88,109.52,107.62,106.92,106.56,106.96,107.43,107.43,106.24,107.28,105.98,106.05,106.8,107.39,107.09,107.14,107.57,105.23,106.25,106.37,106.27,107.54,107.1,107.12,107.25,109.52,110.11,110.72,111.11,112.18,113.02,114.2,114.2,114.27,114.06,114.5,114.68,114.68,114.78,114.37,114.51,113.64,113,113.67,113.11,110.85,111.2,111.02,112.12,111.44,111.94,113.22,113.22,115.34,116.72,116.61,116.82,117.12,117.12,117.51,118.16,118.42,118.77,119.32,118.64,119.08,118.68,118.68,120.77,121.04,121.17,121.49,121.18,122.16,121.12,120.19,121.03,121.62,120.98,120.23,119.66,120.04,120.98,121.4,121.73,121.58,120.98,122.21,121.43,120.16,121.02,121.3,121.7,121.59,121.49,121.66,124.77,124.4,125,124.31,123.95,123.7,123.72,123.77,123.52,124.26,123.81,122.87,122.87,122.87,122.87,120.52,122.45,120.52,123.3,123.88,123.88,124.78,124.22,124.3,124.87,125.09,123.95,124.81,123.59,123.75,121.24,120.58,121.43,119.34,120.52,119.31,119.9,121.12,124,123.76,123.02,123.02,123.93,123.76,123.03,122.18,120.46,121.54,121.95,121.47,121.47,117.41,116.48,114,109.81,110.86,109.5,109.59,110.78,107.77,102.31,103.19,100.84,96.4,90.53,88.31,88.36,86.87,85.97,85.97,87.71,93.97,101.52,96.94,100.71,99.12,98.25,93.83,92.55,92.56,96.48,98.42,100.52,100.48,101.27,98.91,102,101.54,100.19,103.34,102.16,100.14,99.4,100.91,100.04,102.75,102.69,102.69,104.88,101.9,101.9,101.9,101.9,102.19,104.81,105.91,105.78,105.26,103.43,104.07,104.57,106.13,106.97,106.75,105.89,107.73,110.48,111.25,113.83,113.63,114.59,115.96,117.45,117.88,118.75,120.38,119.93,120.11,116.72,115.85,111.83,117.29,116.63,116.11,116.75,116.54,117.12,117.04,115.61,116.92,114.24,115.76,114.9,115.02,115.86,117.97,117.46,116.54,117.01,115.77,118.34,117.31,119.18,118.27,117.88,117.99,118.86,118.17,118.17,118.17,117.98,117.68,116.33,116.03,112.76,115.28,117.24,116.94,116.44,115.98,115.98,118.16,118.65,120.75,120.96,119.96,119.72,120.03,118.84,119.04,119.38,121,120.97,120.54,118.85,120.18,120.18,120.74,121.88,120.53,119.93,120.88,119.63,120.68,121.57,122.36,121.82,121.93,121.12,121.33,121.33,121.33,121.26,119.91,120.52,122.12,122.26,120.42,120.42,119.61,121.08,121.71,121.65,122.82,122.68,122.36,122.58,122.71,122.09,121.59,122.94,122.4,122.78,121.92,122.14,122.03,121.98,121.63,121.18,119.34,120.99,120.99,123.07,125.2,126.34,129.01,129.36,131.66,132.55,131.85,134.56,135.12,133.63,133.14,132.58,132.58,135.9,136.58,137.83,138.39,137.29,139.13,139.2,139.24,138.94,137.88,137.47,139.29,138.97,138.43,138.84,138.61,138.97,139.23,139,138.75,137.31,137.77,138.51,138.45,139.48,143.18,142.54,142.54,141.58,141.06,140.52,142.78,146.15,146.15,146.28,147.8,149.05,148.12,146.69,148.72,148.15,149.36,148.71,149.7,148.26,148.73,146.45,143.68,145.9,147.31,148.79,147.2,149.47,152.64,153.25,153.54,153.54,153.32,156.25,158.24,157.33,157.04,155.91,156.63,156.63,154.11,156.69,150.44,154.07,152.74,153.52,150.26,149.92,149.29,150.77,150.81,151.72,154.35,154.6,155.41,155.37,156.94,154.73,151.53,150.6,147.53,149.22,151.54,152.62,152.87,151.55,152.64,155.06,156.28,154.24,154.42,154.3,154.61,153.42,154.52,153.85,153.96,154.17,154.18,151.14,148.07,151.6,150.73,151.28,150.58,150.9,150.9,149.65,149.65,149.65,149.65,152.34,152.48,153.31,148.59,146.19,142.56,145.87,144.52,147.54,145.66,145.94,147.08,147.32,148.3,148.76,148.28,151.4,149.89,149.66,150.34,150.92,150.32,150.72,150.43,149.9,150.41,150.35,151.46,152.91,152.13,150.72,150.43,145.48,150.02,149.97,149.97,150.96,150.87,149.65,149.54,149.1,149.5,148.53,148.77,147.33,146.04,145.12,148.38,149.16,148.59,146.88,145.44,143.62,142.25,143.08,143.08,143.08,144.56,145.27,143.25,144.3,141.71,144.29,143.57,143.27,144.02,144.49,144.49,144.85,145.79,145.51,145.31,142.95,142.44,143.28,141.69,140.3,142.8,144.04,144,144.09,143.56,144.33,145.89,147.77,148.25,151.29,154.05,155.38,156.76,155.86,157.8,158.14,159.3,158.47,157.49,158.41,158.41,154.98,153.94,153.94,157.11,157.06,156.77,153.45,152.97,149.43,147.74,144.5,142.98,143.76,145.68,148.01,146.63,146.16,148.29,150.98,150.75,151.74,151.95,149.11,149.61,148.55,151.17,151.13,149.69,150.06,153.98,153.33,153.33,154.75,153.8,153.25,152.1,151.18,152.06,153.79,154.66,154.82,154.2,153.73,154.5,154.64,154.64,152.19,153.21,149.33,146.9,144.5,145.09,144.15,145.58,145.05,147.79,149.9,149.2,147.7,148.75,147.67,147.81,150.97,148.26,145.1,148.12,148.35,149.57,149.49,148.94,150.98,150.14,149.54,149.54,149.54,152.19,152.35,147.96,147.91,147.91,146.58,149.4,147.97,146.07,147.16,146.76,142.66,144.25,142.95,143.29,140.92,140.29,135.92,138.77,140.24,140.64,143,141.49,142.52,141.53,141.71,143.25,143.85,143.85,140.65,139.53,142.62,141.44,140.87,139.77,137.37,137.37,134.89,137.51,137.78,139.43,137.08,138.04,134.96,131,128.76,128.38,133.43,130.69,131.44,131.65,133.8,138.43,139.34,139.34,141.4,145.64,146,146.21,145.14,146.74,145.57,144.5,143.69,144.06,144.33,142.05,139.65,140.16,139.31,136.78,139.42,141.13,140.72,139.19,140.16,141.36,143.11,140.78,138.11,138.68,137.05,139.44,139.44,139.29,139.29,139.29,139.29,140.25,136.7,135.91,136.15,133.73,137.26,137.88,138.47,139.77,137.13,138.88,140.24,138.93,138.56,138.18,139.1,142.15,141.69,142.61,142.38,144.19,144.99,145.14,146.64,146.71,144.51,140.17,138.31,136.73,137.28,134.85,133.85,136.32,135.82,135.93,137.59,139.56,140.49,139.22,137.08,134.71,135.84,137.24,135.6,137.59,137.73,139.26,136.79,137.53,138.38,139.13,139.13,140.03,143.77,144.4,144.98,143.87,143.64,143.95,144.47,144.4,145.39,143.32,144.09,145.08,146.34,146.72,145.43,144.49,144.49,148.27,149.96,149.94,151.78,150.32,150.26,149.55,147.78,147.06,147.92,148.76,144.8,146.44,145.9,143.67,143.61,143.45,143.49,142.47,145.77,146.54,148.24,148.62,144.49,144.78,143.18,143.18,143.81,141.86,141.03,141.03,137.28,138.01,135.94,137.23,134.71,136.16,140.19,140.86,141.85,140.84,140.84,137.12,137.1,136.27,140.7,139.07,141.04,141.57,140.27,139.67,140.1,141.53,142.48,142.03,140.78,143.28,143.76,143.68,143.68,141.27,142.97,144.76,143.95,142.55,146.8,145.24,145.38,145.57,145.07,144.91,145.14,146.03,146.03,147.42,146.9,146.27,145.57,145.27,146.6,144.27,144.49,144.83,143.8,143.22,144.91,144.61,145.19,146.24,145.7,142.97,141.47,137.99,137.05,137.68,136.26,137.15,137.37,136.81,135.53,135.53,135.53,135.53,133.57,134.11,134.9,134.9,135.95,137.36,137.38,135.66,134.12,135.76,139.15,137.14,137.91,139.75,141.79,142.29,142.12,142.22,142.48,141.93,142.04,142.32,142.88,143.84,143.79,143.38,143.27,143.72,142.45,143.36,142.84,143.85,142.9,143,142.69,140.78,140.78,142.59,142.44,142.55,142.92,142.82,145.05,146.66,147.03,147.73,148.66,146.18,144.56,141.39,141.43,140.29,141.97,139.95,139.95,142.66,142.41,142.23,142.71,142.93,144.82,144.3,145.64,146.4,146.92,144.46,142.69,142.93,143.52,145.03,145.86,146.24,147.99,148.1,148.85,148.58,148.84,148.36,148.51,148.65,147.59,147.8,149.88,151.26,151.44,151.44,151.44,151.44,150.36,151.88,151.26,151.28,152.64,153.87,155,156.3,158.8,160.01,161.46,160.79,159.36,159.98,160.57,162.22,162.71,160.43,161.78,163.73,167.33,168.83,165.75,164.34,167.58,168.46,171.49,174.01,173.92,175.06,173.32,173.42,174.38,172.77,170.26,169.83,169,172.4,172.61,172.38,175.31,173.59,173.16,170.22,168.22,167.19,167.26,165.91,168.38,168.23,168.23,168.77,170.86,168.75,167.78,169.84,169.75,169.67,170.83,170.15,172.29,173.87,169.88,167.03,167.2,167.52,168.16,167.26,168.66,168.66,166.51,167.44,164.99,164.26,163.35,163.95,165.46,166.26,167.69,164.25,167.09,167.38,167.93,169.42,169.89,171.08,171.59,172.65,171.35,169.35,168.63,170.23,169.87,172.27,174.17,174.17,172.66,171.52,169.17,168.29,169.73,167.84,168.13,165.54,165.46,164.96,162.24,158.55,161.4,160.98,160.98,164.89,165.87,168.77,167.84,164.43,166.41,166.42,163.25,162.36,161.01,161.33,162.41,158.94,160.97,159.43,160.28,164.13,165.94,165.94,169.88,167.61,167.07,169.56,169.15,169.24,169.82,174.1,173.6,174.44,173.41,173.24,173.74,173.74,174.65,173.72,173.52,173.06,173.93,173.64,172.6,170.23,173.71,170.66,167.8,170.32,170.58,171.01,169.77,171.24,170.14,172.54,174.91,172.13,172.27,172.72,172.98,174.93,174.2,173.81,173.81,173.81,172.89,173.36,173.36,175.36,178.88,182.04,184.78,186.47,185,184.27,184.21,186.79,189.82,189.67,188.15,188.21,185.69,187.12,187.32,188.47,187.04,187.8,188.82,187.81,187.6,191.46,191.64,191.64,197.18,195.82,198.19,199.9,199.81,199.25,198.73,203.07,203.07,203.77,203.8,203.64,203.42,207.29,208.32,208.26,208.22,205.67,206.14,201.63,201.51,200.98,201.56,201.04,206.41,207.77,207.77,211.99,212.37,209.9,209.82,211.71,208.63,209.67,206.73,206.92,204.91,206.57,202.52,204.36,206.57,205.58,204.86,205.28,203.77,199.81,197.17,197.78,192.53,194.45,195.04,199.76,195.44,197.03,197.03,199.47,198.79,198.59,198.59,198.59,201.7,198.42,197.75,198.56,198.3,199.21,199.37,202.15,201.46,202.92,202.28,200.57,203.1,200.72,202.04,201.81,200.26,197.65,199.9,202.16,201.72,199.91,201.02,200.92,202.76,203.26,201.92,201.11,201.6,197.9,199.87,200.33,200.65,200.46,201.54,203.46,206.02,204.33,205.59,205.84,208.14,210.77,212.5,212.49,211.81,215.96,217.27,219.3,213.94,213.94,214.38,213.45,208.41,208.08,205.67,205.65,203.36,196.69,195.64,199.8,200.1,203.09,198.02,186.51,163.39,180.1,182.25,180.91,181.91,181.91,188.19,189.28,190.75,197.69,194.19,197.69,197.12,198.46,199.26,197.94,198.86,199.3,199.25,200.73,201.01,200.93,192.42,190.39,189.01,188.1,187.8,185,191.31,190,190,188.03,188.95,192.98,195.93,195.93,197.06,196.69,202.17,206.87,196.95,200.75,196.37,200.23,200.67,204.29,202.24,204,204.54,205.71,205.71,207.29,203.5,202.1,202.46,202.32,199.51,197.91,198.11,196.92,200.51,202.06,204,202.98,197.64,197.64,199.83,205.06,204.54,205.16,205.33,204.51,201.11,200.15,200.7,198.51,199.52,199.2,197.5,198.84,201.42,199.66,198.07,199.18,198.45,200.03,203.85,203.99,204.61,203.03,203.39,204.47,204.49,206.97,205,204.94,204.45,202.98,201.59,201.01,203.4,202.75,203.24,205.51,209.21,207.21,207.21,207.21,207.21,204.15,208.19,207.65,205.7,203.55,203.55,199.83,199.67,200.34,199.71,202.05,202.7,205.92,207.54,207.4,205.5,202.65,204.71,205.23,205.53,200.07,201.51,201.68,202.9,201.45,201.53,201.53,202.37,204.96,203.34,203.46,203.96,203.41,200.89,201.4,201.4,198.6,198.11,198.7,192.98,196.25,193.89,194.34,195.83,191.59,192.32,191.1,191.23,191.08,192.45,194.23,196.56,196.08,196.08,195.69,195.33,196.23,197.51,196.33,192.8,184.99,185.03,185.55,180.41,175.45,161.72,171.46,164.72,179.75,174.44,176.5,177.98,176.18,178.55,180.38,178.04,177.74,181.1,181.99,185.45,186.15,186.15,187.21,189.33,191.29,191.29,191.29,191.03,191.8,194.79,195.52,198.32,198.03,196.1,196.09,194.76,194.92,193.72,192.1,193.01,194.93,195.93,195.92,199.61,197.18,194.62,194.49,196.05,195.05,196.02,197.83,198.46,199.55,198.26,196.5,198.98,200.15,201.96,199.9,199.46,199.2,201.47,202.26,205.6,208.54,210.28,207.68,206.52,206.64,206.77,205.61,206.14,206.83,205.92,205.52,204.95,206.08,206.01,207.24,206.81,206.81,206.58,213.84,217.24,215.32,212.94,211.26,211.15,213.31,211.91,209.26,210.61,211.88,213.25,217.21,217.21,221.87,224.76,221.51,225.3,227.04,226.17,222.76,221.31,221.43,222.34,220.19,220.84,222.45,221.87,219.12,219.75,217.82,221.15,223.43,226.68,225.72,227.69,230.46,232.52,232.52,233.21,232.63,235.3,233.96,236.29,236.29,237,237.64,235.57,233.95,233.37,231.39,233.39,237.72,249.02,249.05,247.93,252.32,249.77,249.77,243.32,247.6,250.75,247.13,255.46,256.14,256.1,252.64,256.05,262.35,260.83,266.48,266.58,272.22,272.22,267.47,260.79,264.28,261.13,264.43,264.07,265.21,266.35,261.65,261.37,252.96,252.1,258.78,252.55,252.55,252.73,257.4,260.56,261.01,256.07,256.07,258.99,265.03,262.25,262.71,263.09,262.82,260.46,264.04,260.56,256.49,257.16,254.51,257.13,261.78,261.84,261.48,261.81,263.59,262.43,261.45,261.45,261.45,269.21,272.77,269.88,265.49,269.77,269.77,278.13,282.24,281.04,280.14,278.3,275.23,274.1,278.85,279.67,274.68,277.01,277.14,277.22,276.95,273.48,284.21,281.99,279.52,281.78,292.74,299.43,299.43,299.37,295.75,295.04,293.8,296.8,298.48,295.14,295.14,297.72,304.27,305.16,305.66,301.54,292.3,281.74,287.1,288.89,273.86,281.76,285.79,282.82,279.53,279.17,278.91,286.9,277.21,277.21,267.56,271.39,279.17,278.41,277.21,269.49,265.22,279.11,272.49,275.91,277.42,277.5,292.46,290.31,295.65,293.47,300.61,301.94,309.13,303.71,305.53,308.25,309.48,307.16,310.16,314.42,311.2,311.2,307.92,309.1,309.1,309.1,309.1,326.35,325.72,324.19,325.87,328.62,325.41,318.95,315.87,314.49,310.61,320.38,328.97,338.42,337.58,337.6,336.01,344.5,347.65,346.61,355.27,350.43,345.85,332.53,339.76,333.34,333.53,342.9,360.02,360.48,363.06,369.04,370.06,375.79,362.47,359.28,375.86,360.25,360.81,363.89,366.04,356.99,362.24,362.21,354.52,347.05,351.85,356.08,349.25,351.85,357.08,347.13,333.14,333.14,344,343.39,344.99,335.58,337.24,323.91,319.08,321.33,334.29,331.13,332.18,344.35,341.15,340.75,347.83,347.83,350.71,354.78,356.89,359.52,350.38,339.29,343.92,342.88,340.34,342.05,344.15,343.48,344.9,344.41,343.91,334.1,333.52,337.71,344.87,339,338.34,339.01,332.46,329.77,329.73,332.01,333.11,337.7,337.7,337.7,337.7,340.27,344.68,342.16,340.1,346.71,358.15,354.79,363.29,367.12,363.75,358.59,358.53,358.53,352.03,351.85,334.62,339.28,337.17,332.8,335.63,326.73,325.62,323,328.61,332.17,335.83,328.72,327.64,327.64,323,317.23,298.31,305.27,314.02,318.11,315.89,317.56,309.87,305.71,306.56,308.74,293.12,293.12,304.59,296.11,298.64,304.94,312,313.48,314.92,319.99,311.34,309.67,311.69,308.28,310.66,298.98,304.79],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.65,99.84,100.22,100.05,100.25,100.61,100.36,100.18,100.3,100.3,100.53,99.69,99.66,99.2,99.2,100.04,100.61,100.53,100.89,100.53,100.53,100.81,100.6,100.78,100.78,100.48,100.66,100.3,100.64,100.37,101.02,101.83,101.76,101.67,101.06,100.97,101,101.06,101.79,101.58,101.6,101.67,102.26,102.62,103.16,103.57,104.09,104,104.17,104.17,104.8,104.69,104.73,104.89,105,104.73,106.16,105.54,105.59,105.24,104.94,104.7,104.78,105.12,105.16,104.81,105.68,105.51,105.37,105.16,103.86,104.05,103.94,103.86,103.75,104.5,104.62,104.92,104.69,104.51,104.57,104.25,104.45,104.37,104.44,104.29,103.9,103.19,103.19,104.08,103.78,103.6,104.38,104.06,105.19,105.83,105.78,105.84,105.64,105.82,105.95,105.81,105.87,106.31,106.31,106.2,106.32,106.09,105.93,106.44,106.37,104.43,104.82,105.53,106.07,106.27,106.53,107.01,107.04,107.04,106.91,106.86,107.67,108.07,107.94,107.64,107.81,107.83,107.75,107.64,108.13,108.02,107.78,107.81,108.71,107.98,107.92,107.87,108.03,108.07,107.2,108.14,107.21,107.37,107.62,107.62,107.78,106.77,107.45,107.55,107.47,108.25,108.46,108.96,108.96,109.02,109.61,109.59,109.55,109.44,109.76,109.79,109.68,109.53,109.45,109.72,109.77,109.53,109.74,109.92,109.66,109.62,108.03,108.17,109.25,109.2,109.36,107.67,107.47,107.59,108.66,108.29,108.06,108.25,108.3,108.39,108.89,109.51,109.73,109.73,108.9,109.24,109.22,109.06,110.24,110.61,110.7,110.57,110.78,110.94,111.06,111.13,110.8,110.87,110.62,110.63,111.08,111.21,111.63,112.06,112.3,112.44,113.08,112.95,112.75,113.01,113.22,113.03,113.12,113.32,113.4,113.48,113.52,114.1,113.65,113.83,113.3,113.44,114.36,114,114.1,114.28,114.31,114.66,114.81,114.78,114.95,114.52,114.41,114.53,114.26,113.63,114.56,114.26,114.41,115.16,115.07,115.07,115.31,115.26,116.4,116.35,117.31,117.07,116.95,116.51,116.5,116.84,117.48,117.86,118.04,117.98,117.5,118.56,119.19,118.81,118.71,118.95,118.89,118.89,118.77,118.86,119.08,118.46,119.44,120.21,120.69,121.54,121.74,121.9,121.77,122.62,123.45,123.45,123.02,124.17,123.97,124.52,125.52,125.79,125.72,125.8,127.29,126.43,125.05,125.12,125.03,122.38,117.37,119.41,118.82,114.36,116.07,117.68,117.99,119.57,121.01,121.06,121.06,120.35,119.69,119.81,121.73,123.16,121.59,120.24,118.64,119.24,120.56,120.88,120.82,121.36,123.47,123.31,122.52,121.82,121.73,121.93,120.2,120.38,120.16,117.13,114.68,117.79,115.76,115.42,117.01,117.01,114.4,115.84,117.18,117.98,115.4,115.78,117.72,117.07,118.03,117.69,118.65,119.91,120.01,119.33,118.31,118.31,116.73,116.94,118.17,118.3,117.33,117.63,116.78,116.52,118.01,118.42,118.39,119.53,120.65,120.86,120.96,120.14,120.63,120.52,120.2,121.09,120.71,121.1,120.86,120.58,120.58,119.18,120.69,119.86,121.16,121.71,121.79,122.84,122.75,123.13,123.26,123.48,122.98,123.28,123.16,122.9,122.4,122.61,121.83,122.06,120.39,120.65,119.61,120.35,120.44,120.81,120.22,120.22,121.25,122.28,123.36,123.79,122.91,123.98,124.12,123.99,124.48,124.75,124.26,124.14,124.37,124.96,126.1,125.72,124.89,124.18,124.78,124.65,125.27,125.85,126.29,126.65,126.62,126.43,125.54,125.03,125.83,124.87,125.86,126.28,126.59,126.85,126.8,126.59,127.37,128.35,128.38,129.11,128.54,128.56,128.56,128.35,127.99,127.52,127.24,127.48,127.95,128,128.68,128.71,128,128.68,128.84,129.85,129.81,129.35,129.18,128.76,129.11,129.11,129.58,129.53,129.62,128.56,127.85,127.8,127.62,123.43,120.89,122.6,121.88,124.5,124.47,122.68,122.63,122.11,121.43,117.68,119.88,117.8,117.03,118.86,120.15,121.42,120.65,121.33,122.09,124.68,124.36,123.22,120.79,120.61,119.7,120.97,121.24,119.22,117.06,117.41,117.41,116.64,118.45,118.84,121.57,121.3,122.3,123.63,119.63,119.63,119.45,116.66,116.87,116.83,117.46,117.44,115.2,112.8,112.81,111.08,109.32,107.07,104.17,104.17,109.34,110.27,110.14,111.07,111.21,108.46,112.18,112.97,114.07,114.53,115.05,115.03,114.43,115.66,115.91,116.79,118.33,118.33,116.66,116.91,117.07,118.07,117.14,116.97,118.79,119.81,119.92,120.73,121.3,121.03,119.9,119.98,120.06,121.61,121.98,121.66,122.98,122.98,123.16,123.38,122.95,123.74,123.89,123.79,123.72,123.37,124.22,123.74,123.6,122.8,121.8,121.54,123.32,123.68,124.54,124.44,125.06,125.52,125.5,125.13,126.49,124.09,123.99,124.88,124.3,124.74,125.58,127.04,127.04,127.31,127.58,128.17,128.3,127.53,127.97,127.97,128.82,128.74,128.8,128.51,128.71,128.71,128.84,129.98,129.7,129.65,130.26,130.4,130.52,129.54,129.27,130.51,129.93,127.78,127.58,127.19,127.67,124.59,125.59,126.32,127.44,126.7,125.84,126.91,126.55,125.05,125.22,125.22,124.17,123.31,123.57,121.94,121.6,124.21,125.22,125.99,127.31,127.9,127.86,127.6,128.12,127.91,128.03,129.28,129.66,130.89,130.73,130.5,129.26,129.1,129.6,130.34,131.34,131.73,132.74,132.74,132.5,131.86,132.02,132.62,132.92,133.53,133.56,133.1,132.23,132.71,131.89,132.26,133.16,133.79,133.08,134.07,133.85,133.51,132.05,130.86,129.91,126.04,127.68,127.78,130.18,129.32,127.72,129.66,125.86,126.17,127.99,129.54,128.51,129.57,129.51,126.15,127.53,127.12,127.96,129.58,129.66,129.66,128.77,130.17,131.86,131.98,131.97,132.01,132.96,133.35,133.25,132.83,133.17,133.22,133.22,132.57,132.56,131.44,132.25,131.93,131.23,131.89,130.27,127.94,128.96,130.8,130.21,128.18,129.35,130.18,131.6,131.42,132.73,132.47,132.83,132.31,133.22,132.74,133.12,133.38,133.92,134.67,134.56,134.99,134.59,135.89,136.39,136.23,136.32,136.7,137.05,136.78,136.99,137.09,137.2,138.26,138.33,138.25,137.73,137.51,137.81,138.84,139.15,139.73,139.73,139.17,137.97,137.05,137.92,138.13,139.39,138.95,138.79,139.2,140.39,140.4,141.4,141.45,141.39,142.02,142.72,142.85,142.82,142.82,143.55,143.56,142.73,143.15,144.35,143.33,143.83,143.43,144.13,145.09,144.68,145.69,145.47,145.74,146.96,147.53,147.53,147.14,147.18,147.35,146.01,143.72,145.16,145.04,145.49,142.91,143.95,146.11,147.75,148.24,147.44,148.52,148.77,149.73,149.49,149.77,149.77,149.33,150.03,149.46,147.89,142.93,138.6,138.08,131.98,130.89,136.92,133.07,138.69,133.98,131.7,121.69,127.7,121.46,109.91,120.12,105.72,112.06,106.25,106.75,102.12,99.13,108.43,109.69,116.53,112.61,116.38,114.52,109.46,111.96,110.27,118.02,117.83,121.84,123.61,123.61,122.36,126.1,123.32,124.04,127.36,125.09,121.25,124.03,123.96,125.69,127.54,126.87,130.24,129.04,125.42,125.95,127.09,126.21,127.66,129.81,129.83,127.17,124.95,126.39,126.88,130.88,129.51,131.66,130.64,130.95,130.95,132.56,134.52,134.24,134.89,135.39,136.5,138.37,137.9,141.51,143.22,142.1,141.35,133.02,134.75,135.87,138.45,137.95,138.03,137.25,138.14,138.74,135.15,136.63,133.32,135.28,137.37,138.06,138.68,138.68,140.89,139.36,140.45,139.66,141.12,139.8,141.67,142.96,142.47,142.88,144.08,144.32,145.15,143.36,142.48,143.53,142.6,144.37,143.83,144.93,145.98,146.5,147.44,148.39,148.49,148.89,147.71,149.77,149.47,149.44,149.85,150.19,149.53,150,150.52,152.03,152.58,154.13,154.39,155.43,155.09,156.26,158.66,153.08,151.84,151.84,147.63,150.6,147.95,148.03,149.92,150.7,150,148.74,147.08,145.38,146.9,143.42,143.85,146.15,148.5,147.79,149.01,149.79,148.36,151.03,148.92,151.51,152.72,154.06,156.59,155.6,154.57,154.34,154.36,151.84,152.56,152.22,153.02,153.54,150.69,150.23,144.93,146.66,144.88,146.67,149.28,152.57,155.54,155.49,157.31,157.09,158.3,156.72,158.85,160.7,159.93,158.08,158.7,157.63,158.51,161.08,160.82,160.82,161.21,160.46,162.27,162.56,162.46,163.9,163.58,164.04,162.73,162.52,162.32,161.61,163.7,163.99,164.93,164.35,163.71,163.37,163.49,164.07,164.07,165.5,165.14,165.36,166.42,163.97,165.13,166.07,168.54,169.46,168.35,168.42,168.8,168.17,166.96,166.96,168.32,170.67,170.72,170.21,170.82,170.57,166.19,167.81,164.57,167.21,169.53,169.7,171.55,172.22,173.49,173.3,173.24,173.52,174.34,174.34,174.24,174.19,173.42,173.1,171.76,171.97,173.93,169.67,168.86,172.88,171.48,169.24,166.97,170.23,169.31,171.71,172.75,174.54,174.72,175.85,175.58,176.08,173.48,173.38,174.6,173.26,172.32,173.22,176.1,175.95,175.39,176.03,178.11,178.11,180.68,180.51,180.77,181.53,182.94,182.9,183.5,182.75,184.78,185.45,184.46,183.21,184.91,183.21,185.21,185.54,185.5,185.35,186.6,185.26,185.77,184.53,184.66,186.16,187.54,185.58,183.97,180.02,182.21,184.93,184.46,182.89,182.36,184.28,184.14,185.96,185.57,185.91,186.13,186.27,186.27,186.18,186.45,185.77,187.42,187.27,187.3,186.96,187.83,188.19,188.53,188.16,187.14,187.06,184.6,187.19,188.15,187.94,189.04,189.67,190.11,190.16,190.41,191.41,192.84,192.84,192.45,193.1,191.44,193.6,194.27,193.59,193.81,193.18,191.73,188.68,191.54,193.12,193.51,195.47,195.94,195.02,194.98,195.8,194.74,194.38,195.98,195.07,196.24,196.57,196.39,196.58,196.83,197.65,197.97,198.48,197.08,194.96,195.21,196.8,198.48,198.77,199.21,198.05,199.8,200.66,200.39,200.45,201.02,200.95,200.95,200.27,200.01,199.09,197.55,198,196.86,198.53,198.22,196.41,193.08,192.92,194.76,197.12,197.41,196.86,192.85,193.16,190.86,193.05,190.54,192.55,193.34,194.94,194.57,193.23,192.77,193.35,196.65,198.11,198.78,200.25,200.99,201.59,201.37,202.33,202.7,201.67,203.66,204.05,204.42,205.17,206.5,207.36,208.14,208.32,207.59,205.88,206,207.48,207.48,208.28,207.74,208.45,208.15,207.49,207.83,208.31,208.31,203.58,206.26,202.35,199.96,202.8,201.09,203.44,207.66,208.3,206.8,208.78,206.87,205.32,208.68,206.86,204.73,202.4,206,208.09,209.39,209.39,212.29,212.07,212.37,211.73,211.18,212.52,212.39,208.27,208.07,207.23,206.93,208.82,209.41,206.43,206.6,206.6,202.8,200.83,198.62,194.86,195.4,193.02,192.73,191.7,196.36,200.07,201.45,203.34,198.38,199.41,198.67,200.34,203.25,199.56,195.78,195.03,198.1,198.28,194.08,192.69,192.69,190.73,187.22,190.02,194.27,193.8,190.8,194.36,193.33,191.8,186.14,184.79,189.54,188.73,186.28,184.9,188.86,193.09,195.47,197.75,197.66,199.9,197.44,200.28,201.29,202.73,205.21,203.92,200.73,201.42,203.04,200.5,198.55,199.39,198.86,195.51,194.84,197.02,194.62,194.62,194.58,197.71,197.59,194.67,189.27,190.35,184.99,185.38,189.97,183.08,184.11,185,190.53,183.74,182.69,176.84,177.28,174.36,174.13,178.29,177.58,181.17,173.85,172.83,172.86,176.07,174.64,176.29,179.79,184.24,184.24,183.08,181.71,185.06,182.04,182.61,184.35,182.36,178.02,172.84,166.14,165.51,167.92,162.47,162.82,162.82,166.81,166.59,168.18,173.32,172.8,169.32,169.2,167.72,169.49,169.49,169.76,170.37,172.91,172.77,170.78,169.2,168.45,167.94,171.17,169.73,174.42,175.45,177.18,175.53,175.76,173.73,178.28,180.44,183,182.49,181.27,184.1,183.96,183.66,183.44,182.66,186.54,186.41,189.64,190.4,190.75,189.37,189.8,187.35,183.34,182.93,183.47,186.05,179.78,178.59,176.62,175.24,175.76,173.87,173.87,173.16,176.34,177.5,180.21,182.12,174.25,174.84,172.86,171.62,172.79,170.85,167.92,166.51,163.64,161.95,161.6,164.78,161.3,158.87,162.98,167.97,167.63,165.91,161.26,160.06,159.01,158.49,162.6,158.76,162.96,164.82,163.72,162.42,166.27,168.25,170.99,169.72,168.69,172.85,171.56,170.85,166.58,164.82,167.06,168.67,169.61,166.09,175.3,176.92,175.34,176.86,175.4,174.86,175.69,175.01,177.39,178.44,178.44,178.39,175.63,175.35,180.78,180.62,180.41,177.18,174.63,174.3,175.61,174.32,176.81,178.1,177.02,172.61,170.69,169.15,169.33,171.84,169.36,170.35,170.35,169.66,167.62,170.55,170.12,170.12,169.44,170.72,168.73,172.58,172.45,173.65,175.88,176.48,177.19,177.19,176.83,174.08,172.75,176.02,178.11,177.98,177.95,179.91,180.36,178.02,180.62,182.51,185.19,183.28,182.15,184.5,182.45,180.84,181.24,183.31,183.26,183.77,181.24,180.73,180.73,177.11,176.83,177.78,175.9,176.44,175.91,175.08,176.4,179.25,179.37,176.63,176.88,173.61,171.1,170.84,173.65,172.44,175.47,173.54,175.08,177.36,174.44,174.96,175.94,176.23,175.96,178.46,179.48,182.07,182.75,181.69,181.23,181.88,181.88,182.06,182.06,181.3,183.71,183.33,183.93,184.09,184.08,182.98,183.15,183.3,180.4,179.71,183.23,184.74,184.67,182.53,181.25,179.94,183.27,183.35,182.51,183.33,183.02,182.73,183.27,182.1,184.26,186,185.74,185.76,183.68,182.34,183.93,186.33,186.33,186.34,185.2,187.02,189.74,189.36,189.81,189.08,190.25,190.47,192.25,193.58,193.74,196.1,195.38,195.38,194.45,193.43,194.15,192.66,191.8,194,193.93,194.79,197.18,197.42,197.42,197.03,195.47,194.91,195.37,196.69,198.15,199.83,199.62,200.39,201.82,202.3,200.93,200.99,201.8,202.37,202.34,201.04,203.03,203.32,202.78,199.98,199.47,198.41,200.2,199.36,197.95,198,197.79,198.93,196.63,195.14,193.64,193.61,194.94,194.4,196.55,193.9,195.21,196.43,199.28,200.04,199.72,200.08,200.08,199.24,197.85,197.22,197.5,198.83,197.7,197.94,199.61,197.18,197.32,196.9,195.05,191.85,191.41,192.18,189.35,189.39,190.51,189.99,190.01,187.4,188.92,188.67,190.9,192.1,193.1,193.93,192.72,191.75,193.78,193.77,191.17,189.55,187.16,186.85,188.2,185.5,183.31,182.43,184.62,185.82,187.77,191.31,193.11,193.45,193.99,194.19,192.62,195.63,195.46,199.19,199.51,199.75,200,201.48,201.08,201.89,201.89,202.01,201.62,201.82,201.62,202.39,203.58,202.48,202.36,201.57,203.18,204.01,204.81,205.75,208.56,209.11,209.09,210.04,211.27,208.17,210.32,210.67,210.67,211.56,211.86,211.94,211.34,210.14,208.46,207.74,208.12,211.06,210.75,211.94,211.8,211.96,211.96,211.17,209.98,211.83,214.44,214.91,215.54,215.71,216.85,216.71,218.34,218.21,214.7,217.38,219.7,219,219.51,221.32,221.44,222.72,222.5,219.46,221.56,222.85,221.78,221.78,220.45,220.73,225.39,225.47,224.62,225,224.63,225.8,227.61,227.34,225.02,226.18,228.51,227.02,226.76,229.3,228.86,228.2,226.72,228.16,229.45,231.49,232.24,231.91,231.2,230.56,232.55,232.81,232.81,232.34,230.66,230.91,228.06,230.59,230.5,230.84,228.65,230.36,227,224.28,223.81,222.52,222.03,220.08,222.01,224.66,224.71,223.68,225.97,226.68,223.12,222.35,224.38,227.2,229.55,229.85,229.85,231.02,231.4,231.35,232.47,235.19,234.7,234.97,235.19,235.78,235.14,233.4,235.04,235.04,235.1,233.36,231.97,233.83,234.09,234.45,237.22,237.18,236.91,237.52,238.17,240.19,240.75,240.66,242.5,243.12,243.12,242.5,242.12,241.38,242.33,242.71,242.93,241.94,242.59,244.09,245.33,245.33,246.67,246.92,247.1,249.62,247.44,248.8,249.5,251.1,247.6,245.67,243.91,246.54,246.16,240.46,239.23,241.88,242.08,240.87,244.68,241.33,236.89,229.79,232.17,230.38,235.68,236.79,236.8,240.79,241.71,245.61,246.09,248.49,247.99,249.05,246.82,249.65,248.87,249.26,247.77,247.77,250.27,250.27,244.97,244.58,243.84,239.63,242.41,243.49,246.09,247.93,249.27,249.59,249.65,248.93,253.16,252.67,253.37,254.01,253.54,254.56,254.24,255.32,252.94,252.97,252.55,254.81,252.37,254.82,256.63,256.1,257.65,259.63,257.66,258.86,258.82,259.85,259.37,259.25,256.87,257.42,257.34,258.02,258.44,257.59,252.79,253.83,253.11,256.22,262.7,264.65,265.65,265.9,265.13,265.2,263.59,260.11,261.13,262.17,262.17,263.57,264.49,265.28,266.8,265.79,265.79,267.28,267.93,268.05,269.68,269.17,269.84,268.19,267.39,269.57,268.12,268.11,269.13,268.09,260.18,259.95,262.78,264.7,267.62,267.62,267.51,264.55,261.72,260.6,260.02,263.3,264.75,261.81,262.22,262.22,258.18,258.59,258.88,263.62,263.07,265.7,265.7,268.03,269.67,271.1,270.33,266.39,268.84,267.59,269,267.64,265.6,267.52,268.57,269.55,267,268.79,268.88,268.15,270.94,270.92,270.92,271.59,272.23,271.05,266.43,265.1,263.86,263.9,259.71,263.83,259.19,256.01,258.87,254.26,255.66,248.77,246.88,248.09,244.64,249.85,251.45,248.77,251.46,250.91,251.11,255.55,255.95,253.09,252.26,247.28,248.65,249.59,251.27,239.11,224.82,224.3,220.77,241.78,233.41,237.64,239.52,239.11,233.75,234.06,234.06,228.55,234.29,238.19,243.02,244.81,244.96,246.39,246.75,248.3,251.96,250.35,248.43,249.51,250.95,250.78,258.94,260.82,261.08,262.16,264,264.23,263.21,258.96,258.84,257.11,257.11,262.37,260.91,261.95,261.93,263.01,264.53,264.55,263.15,265.86,266.1,267.56,266.83,267.85,264.82,267.31,265.08,265,265,264.42,266.96,269.93,269.93,272.09,273.51,274.93,274.62,275.92,278.22,278.22,276.03,275.84,277.51,278.27,277.35,277.74,276.64,277.53,279.02,278.99,279.38,279.56,281.75,281.94,283.06,283.11,282.28,281.92,280.88,276.39,280.46,279.1,281.13,280.91,283.1,282.39,285.59,286.52,286.6,285.77,285.74,284.07,283.38,282.25,286.53,285.31,286.49,287.17,288.08,286.24,286.24,284.26,285.71,288.09,287.18,287.78,288.56,289.42,291.87,291.73,293.11,292.73,292.44,293.84,295.28,296.58,294.95,294.11,292.64,294.37,295.14,296.35,297.36,297.54,297.56,298.64,297.51,299.24,298.42,290.32,294.85,294.39,295.58,293.72,295.26,298.42,298.43,296.83,298.56,300.92,304.62,305.32,305.3,302.28,303.07,303.59,300.03,301.13,297.76,298.14,302.73,303.36,303.55,298.52,298.37,295.64,293.2,294.3,289.72,292.56,297.09,299.78,301.85,301.85,303.47,301.85,302.59,303.49,303.82,304.41,303.35,303.09,305.13,305.77,302.5,302.02,301.3,297.81,300.17,302.82,304.77,306.15,307.14,307.14,307.05,305.98,305.55,303.31,303.88,305.81,307.71,306.65,306.67,308.66,309.14,308.55,306.9,307.69,307.49,307.49,301.15,304.64,306.31,306.41,307.95,309.2,309.18,308.78,307.45,309.11,306.51,304.96,301.22,307.15,308.59,307.57,307.56,302.74,302.89,302.89,303.21,304.89,304.03,306.14,302.96,305.28,307.76,306.11,304.79,304.91,302.03,304.37,302.65,298.63,301.11,300.47,300.22,295.65,293.86,296.83,297.57,293.52,292.72,288.29,291.59,290.5,292.07,286.99,282.19,281.07,289.26,291.34,291.66,291.66,292.95,293.18,300.53,302.38,302.04,305.11,308.71,311.17,311.98,315.74,314.99,312.99,316.26,314.95,317.47,317.86,316.3,316.18,319.41,320.35,319.05,321.64,326.33,325.09,327.83,328.44,327.92,329.84,332.36,328.25,328.01,325.82,329.34,329.9,331.13,331.13,333.15,333.21,335.12,335.85,336.73,337.17,334.68,336.04,327.15,328.13,327.28,321.98,327.62,329.27,334.71,332.81,328.77,332.33,332.33,331.1,326.34,326.02,325.99,325.84,329.67,332.28,331.56,331.56,331.56,333.96,332.48,331.54,334.24,335.65,332.99,334.24,335.51,333.8,330.43,329.79,332.71,332.26,328.24,328.41,328.46,329.15,324.16,329.54,331.85,336.76,342.78,342.21,341.61,343.72,343.52,342.42,343.32,345.55,344.97,343.16,340.8,341.52,338.56,340.03,339.08,340.16,340.09,342.54,341.69,340.55,338.13,339.69,343.28,341.99,341.99,339.99,338.35,336.37,339.26,337.62,336.1,334.6,338.41,338.97,344.03,344.03,341.43,341.35,343.09,340.44,339.87,339.02,339.68,342.17,344.44,346.44,345.68,344.06,346.11,345.92,345.84,342.01,343.12,339.37,340.76,341.72,343.7,339.55,337.79,340.14,342.17,343.12,342.07,335.85,334.14,335.36,340.66,325.82,326.85,334.52,333.23,337.59,336.4,335.04,328.61,325.24,324.49,317.94,306.18,320.66,319.06,318.25,318.25,323.33,325.43,328.06,327.93,328.14,323.31,320.01,321.54,321.59,312.22,313.08,313.08],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.45,101.2,98.47,98.47,98.15,99.24,100.98,99.56,99.56,98.91,97.49,97.49,99.89,103.05,101.42,102.4,104.69,108.07,108.51,112.54,110.36,109.71,107.52,107.52,106.54,108.18,107.2,110.8,112.54,112.76,116.25,116.25,116.25,117.12,117.78,115.16,117.12,117.12,116.25,119.08,114.94,109.05,110.58,105.67,104.47,108.18,109.92,108.83,111.01,110.36,109.49,103.6,100.33,101.85,101.85,104.03,102.73,107.63,106.43,104.69,104.69,107.31,111.23,109.71,106.43,107.2,101.96,103.82,103.71,106.11,105.67,107.96,110.58,110.8,111.89,111.01,110.14,112.98,111.23,109.71,107.74,108.62,106.87,106.54,106.87,108.51,108.62,107.31,109.49,108.72,112.1,113.41,114.29,114.29,117.12,116.9,117.78,117.78,120.83,120.83,121.92,121.92,124.1,124.1,121.26,123.01,120.61,121.26,120.61,119.3,121.48,118.21,122.14,120.17,121.7,121.7,124.54,126.28,125.19,124.32,123.01,124.54,122.36,122.36,123.23,123.66,127.15,125.41,128.24,129.33,132.17,131.95,136.97,139.59,141.33,141.77,141.77,147.22,150.93,146.56,149.4,147,144.6,143.51,148.31,148.53,145.26,146.78,150.49,150.27,153.98,155.07,155.29,154.42,154.85,155.51,155.29,159.21,153.54,145.69,149.18,140.89,143.95,142.86,148.31,142.86,139.59,139.8,144.6,140.02,140.46,133.91,141.98,141.98,144.17,144.82,146.13,146.56,148.75,148.31,148.53,149.18,148.09,147.44,149.4,149.62,149.84,148.53,152.45,156.38,155.73,158.34,160.96,162.92,165.1,167.5,168.38,173.83,172.74,176.01,181.24,181.24,188.22,188.22,179.72,181.46,180.81,180.81,180.81,180.81,180.81,180.81,180.81,193.46,194.33,193.02,187.79,183.64,182.12,176.44,172.3,177.1,184.73,178.41,178.19,171.65,170.99,174.05,179.28,186.04,181.9,184.08,182.12,179.72,181.46,179.72,178.84,179.5,181.9,178.84,179.93,181.03,179.06,185.39,189.31,184.73,185.61,181.24,180.15,179.72,167.5,168.81,172.52,169.9,169.03,165.76,171.65,171.65,169.68,167.5,165.76,165.1,168.38,174.92,174.92,167.94,167.28,167.28,161.4,163.79,166.85,166.85,167.07,169.47,168.16,172.96,170.56,167.72,159,158.34,162.27,158.56,162.27,161.61,164.01,159.87,155.07,155.51,157.91,165.32,164.67,164.23,159.43,160.31,162.27,157.47,153.11,153.11,155.07,161.18,160.09,162.49,169.47,169.25,169.25,169.25,166.85,164.67,167.72,165.54,168.59,169.03,171.65,167.5,167.5,168.81,170.77,179.72,180.37,182.12,181.68,185.17,196.29,197.82,195.42,195.86,196.07,195.42,192.8,193.24,181.24,183.21,177.54,175.14,175.14,177.32,177.32,178.41,175.35,180.81,175.14,175.79,175.35,177.1,183.21,183.64,183.21,180.59,184.51,191.71,184.08,184.08,179.06,179.72,188.66,189.97,184.3,184.3,181.24,180.81,181.03,181.03,182.12,181.9,187.13,187.79,186.26,184.51,189.75,189.09,191.71,194.33,194.33,207.85,206.32,207.63,206.11,206.76,207.2,203.71,199.35,195.86,198.47,198.47,198.26,192.8,194.55,192.8,192.8,188.22,189.75,183.21,183.42,191.49,193.02,195.2,184.95,183.86,185.82,182.12,186.91,182.55,187.79,185.39,188,186.04,191.06,190.4,189.31,186.7,193.68,194.77,193.24,194.77,196.95,191.71,178.19,182.33,175.57,181.24,187.79,187.35,188.22,186.7,181.46,181.68,173.17,176.01,174.05,170.12,163.79,164.45,165.54,165.54,162.92,162.49,162.92,170.99,174.05,176.88,178.41,182.12,179.72,180.59,180.37,181.03,175.79,177.1,174.48,171.86,165.54,166.85,167.07,163.79,162.49,169.47,168.38,170.12,171.86,172.52,167.28,167.28,167.28,167.28,163.58,159.43,160.74,156.38,156.38,152.67,153.33,155.29,155.29,153.33,150.49,157.91,153.33,152.02,153.54,149.84,154.42,152.67,150.71,145.47,141.11,146.13,145.69,148.75,148.75,148.96,158.34,153.76,152.89,154.42,159,159,162.49,156.82,153.54,156.6,152.89,152.24,147.22,148.53,151.15,151.15,154.63,154.42,156.82,155.94,151.8,153.76,150.49,148.75,143.95,145.69,142.86,141.55,144.38,142.86,134.79,135.66,133.26,131.52,127.81,130.86,131.73,131.73,131.08,134.35,131.95,131.95,132.17,125.85,127.15,128.03,129.12,138.71,142.42,141.98,135.44,139.59,141.33,141.55,140.89,146.13,145.26,145.69,153.76,162.7,156.6,160.09,165.54,161.18,165.54,165.54,165.54,165.54,167.28,160.31,161.61,165.54,166.19,168.81,160.96,162.92,160.74,165.1,167.28,167.28,164.45,164.01,160.74,152.67,152.67,152.89,152.02,148.53,148.53,145.47,145.26,147.66,145.69,146.78,148.53,147.87,148.31,153.76,165.54,165.98,159,158.56,160.09,157.69,161.83,167.07,166.63,174.26,170.99,172.3,169.9,169.68,171.43,170.99,170.34,173.83,175.35,174.92,172.74,178.41,175.57,176.66,171.21,174.92,171.43,174.48,172.3,172.3,176.01,175.35,175.35,174.26,175.14,165.76,162.27,160.31,162.7,162.49,156.82,156.16,154.63,153.33,150.27,148.31,147.44,145.91,143.73,144.17,143.73,142.42,145.26,141.98,141.98,141.98,142.64,145.69,146.56,143.29,138.5,137.62,138.93,138.28,146.56,146.78,143.73,145.91,145.47,150.27,153.11,151.58,152.67,155.73,150.71,153.11,149.18,147,152.24,159,164.67,162.92,166.19,165.98,162.7,162.92,167.5,170.99,171.86,169.25,172.74,174.05,167.94,172.08,167.72,169.47,165.98,164.45,157.03,159.87,157.69,159.87,162.49,162.49,167.72,167.72,166.63,163.79,166.63,165.32,160.96,162.27,156.6,159.21,159.87,159.87,168.81,169.25,167.94,174.48,181.03,178.63,183.86,181.24,180.15,180.15,180.15,173.39,173.17,174.92,180.37,179.28,180.59,181.9,178.63,181.68,177.54,179.28,178.84,173.39,173.39,175.14,175.14,176.44,176.44,172.3,174.48,175.57,177.1,179.72,176.66,168.81,169.03,172.52,169.47,174.48,180.81,180.81,181.03,177.75,178.84,181.24,184.73,185.61,182.12,182.33,179.5,177.32,181.46,181.9,181.9,185.82,186.48,186.04,180.37,176.44,178.19,178.19,179.5,180.37,180.59,176.44,175.57,171.65,169.47,171.86,175.79,176.01,176.01,175.79,181.9,191.71,193.24,202.4,202.84,204.14,207.2,206.32,204.58,204.58,206.76,209.38,205.23,205.23,206.54,206.11,205.67,205.02,212.43,215.92,215.7,219.19,219.19,214.18,216.36,215.92,217.88,216.58,220.28,215.27,215.27,215.27,210.03,213.52,205.02,203.93,206.54,211.78,213.09,219.19,216.58,215.49,217.67,218.1,222.46,227.92,229.01,222.46,225.74,226.83,224.65,217.01,213.74,206.32,202.4,191.71,200.87,202.4,205.67,206.98,201.96,201.96,194.33,186.48,180.59,179.93,175.79,175.35,159.43,150.49,163.14,151.36,171.65,184.3,176.01,181.68,182.55,181.68,170.99,174.48,173.61,181.24,187.13,184.3,185.39,183.42,177.54,179.5,179.5,177.32,183.42,178.84,177.32,182.99,180.15,177.54,180.15,181.9,182.55,182.55,182.55,176.66,176.66,179.72,179.72,185.39,184.3,186.91,182.33,175.79,178.63,176.88,180.37,183.42,181.9,177.32,177.54,178.63,177.54,182.99,177.75,182.33,181.68,193.46,191.28,197.16,198.47,195.86,198.04,193.02,185.82,178.84,186.26,189.31,188,186.26,185.17,183.42,187.57,183.86,184.51,182.33,185.61,186.04,184.08,186.26,187.57,184.95,182.55,181.03,180.59,181.03,180.81,181.03,180.37,180.81,179.28,183.42,181.46,179.72,182.55,180.59,181.24,181.46,186.04,180.59,178.41,177.97,176.01,176.88,175.79,177.54,177.32,176.66,176.01,174.92,174.92,170.34,163.58,156.6,162.49,164.67,167.94,171.86,172.52,169.68,163.79,164.01,164.67,171.65,171.65,170.99,173.17,168.59,167.07,170.99,174.48,178.63,177.75,179.28,182.55,184.3,177.32,182.33,183.86,180.81,179.93,183.21,183.21,183.21,183.21,181.46,181.03,181.9,180.81,180.81,186.48,192.37,188.66,189.97,186.04,189.09,185.82,182.77,181.68,182.99,181.46,180.15,180.81,178.19,174.26,173.61,177.54,181.46,187.79,188.22,187.57,188.66,189.75,192.15,195.64,213.74,213.96,213.74,214.18,211.12,218.1,215.05,212,216.79,215.49,212.65,219.19,237.73,243.18,250.82,257.36,250.82,262.81,254.09,251.91,255.18,256.27,256.27,260.63,258.45,253,245.37,253,257.36,257.36,251.91,253,258.45,258.45,274.81,284.62,285.71,293.35,300.98,290.08,281.35,290.08,284.62,278.08,283.53,284.62,284.62,286.8,280.26,294.44,281.35,280.26,268.27,267.18,272.63,283.53,283.53,272.63,278.08,272.63,273.72,274.81,274.81,274.81,287.9,288.99,283.53,274.81,290.08,297.71,302.07,296.62,323.88,308.62,308.62,315.16,320.61,309.71,305.34,295.53,297.71,290.08,298.8,305.34,297.71,306.43,305.34,309.71,300.98,300.98,294.44,291.17,290.08,294.44,287.9,293.35,288.99,306.43,307.52,311.89,311.89,312.98,314.07,305.34,299.89,304.25,298.8,299.89,299.89,300.98,302.07,288.99,290.08,288.99,286.8,294.44,283.53,283.53,279.17,286.8,287.9,287.9,281.35,282.44,283.53,268.27,260.63,256.27,258.45,256.27,263.9,263.9,267.18,267.18,260.63,268.27,268.27,273.72,272.63,276.99,280.26,274.81,281.35,280.26,280.26,278.08,267.18,268.27,279.17,276.99,280.26,282.44,275.9,271.54,266.09,266.09,270.45,274.81,280.26,274.81,272.63,278.08,271.54,267.18,268.27,272.63,269.36,264.99,260.63,261.72,268.27,269.36,269.36,264.99,259.54,258.45,255.18,260.63,258.45,255.18,253,248.64,248.64,245.37,253,261.72,263.9,261.72,257.36,253,245.37,230.1,219.19,221.37,221.37,221.37,226.83,223.56,223.56,224.65,229.01,225.74,226.83,225.74,225.74,232.28,235.55,232.28,233.37,231.19,227.92,231.19,224.65,229.01,232.28,234.46,234.46,226.83,233.37,233.37,233.37,233.37,230.1,226.83,227.92,225.74,218.1,224.65,218.1,218.1,213.52,210.47,208.72,205.02,205.02,199.56,200.65,204.58,214.61,211.78,213.09,213.52,210.03,214.83,218.1,222.46,221.37,232.28,224.65,232.28,234.46,230.1,231.19,233.37,234.46,237.73,236.64,234.46,232.28,242.09,244.27,241,239.91,243.18,260.63,259.54,260.63,256.27,251.91,253,248.64,254.09,261.72,257.36,258.45,264.99,261.72,269.36,262.81,264.99,263.9,269.36,270.45,266.09,262.81,271.54,276.99,278.08,279.17,274.81,278.08,276.99,285.71,285.71,285.71,280.26,273.72,272.63,276.99,271.54,279.17,280.26,282.44,280.26,276.99,275.9,276.99,272.63,259.54,259.54,257.36,257.36,247.55,262.81,262.81,262.81,262.81,270.45,271.54,268.27,268.27,268.27,282.44,287.9,288.99,276.99,284.62,290.08,286.8,286.8,286.8,286.8,267.18,268.27,268.27,268.27,272.63,281.35,281.35,260.63,257.36,257.36,257.36,257.36,253,253,253,253,270.45,270.45,269.36,269.36,262.81,257.36,257.36,261.72,263.9,257.36,253,255.18,254.09,246.46,247.55,244.27,243.18,242.09,246.46,239.91,235.55,237.73,245.37,245.37,246.46,241,235.55,242.09,236.64,238.82,245.37,241,239.91,238.82,238.82,234.46,234.46,239.91,241,237.73,245.37,241,245.37,247.55,242.09,245.37,246.46,236.64,235.55,224.65,231.19,233.37,235.55,235.55,233.37,233.37,233.37,226.83,231.19,230.1,225.74,215.92,216.14,213.52,212.43,210.25,206.11,207.63,201.09,196.73,199.78,207.2,207.85,205.02,198.47,190.84,194.33,201.74,200.87,204.8,206.76,204.36,203.49,205.02,205.02,215.27,220.28,218.1,222.46,223.56,218.1,218.1,219.19,218.1,216.79,213.52,211.78,210.47,212.65,212.65,214.83,210.03,207.42,200.22,203.49,203.49,203.49,210.91,211.78,208.72,210.25,207.63,204.14,203.27,205.23,207.42,201.74,203.27,207.63,201.53,200,198.69,200.22,197.16,197.16,197.16,197.16,206.76,202.84,200.65,198.91,196.29,191.93,191.93,187.57,182.12,179.93,178.84,177.1,176.23,181.24,181.24,188,195.86,196.07,198.91,198.91,196.73,205.02,206.98,208.29,207.63,208.94,202.62,196.73,197.38,200.22,203.93,204.8,196.29,181.9,180.37,182.99,184.3,180.37,184.3,188.66,191.28,194.55,194.33,203.93,198.26,199.78,199.56,191.28,192.8,188.22,185.82,185.82,189.53,185.61,181.24,182.55,185.39,184.73,178.63,176.66,176.66,172.08,171.86,177.75,176.88,179.5,178.41,174.92,170.99,172.3,170.77,170.12,172.74,169.68,167.94,167.94,165.76,163.58,163.58,165.1,164.89,176.66,177.54,181.24,187.57,188.66,190.4,189.31,186.91,187.13,187.57,185.61,186.48,191.06,191.06,191.06,199.35,199.35,199.56,197.82,193.02,199.35,199.35,201.09,194.33,198.04,206.98,206.98,203.93,197.6,203.71,200,202.62,200.65,201.74,198.91,194.33,202.18,198.47,196.29,194.98,194.98,192.15,190.4,195.64,193.89,189.31,186.7,181.68,183.86,176.88,172.52,172.3,183.21,182.55,182.33,189.53,193.02,190.4,186.48,192.8,189.53,193.68,193.24,190.19,184.3,184.51,182.77,194.33,197.82,200.22,196.95,193.46,194.77,193.02,191.06,192.37,191.28,194.33,190.19,186.48,190.62,193.68,195.2,195.2,196.73,195.86,193.46,193.46,193.46,190.4,189.53,188.22,190.19,188.44,197.16,200.44,204.14,212.21,214.18,213.52,213.09,225.74,238.17,238.17,240.57,236.86,240.57,240.57,237.08,237.08,235.55,239.26,251.69,250.38,260.63,259.11,259.54,259.32,250.38,253.22,251.04,248.64,247.76,247.55,246.46,249.29,253.44,251.25,256.49,257.14,254.53,248.2,243.84,240.57,247.33,251.69,248.85,257.36,255.62,256.92,256.27,254.96,251.04,248.64,247.33,246.46,270.45,279.17,269.14,272.85,260.63,261.72,261.94,265.87,258.67,258.45,258.45,251.47,250.6,250.6,252.56,250.38,255.62,253.87,254.09,253,263.69,254.09,252.78,258.67,260.41,265.65,261.72,259.98,260.41,257.8,258.45,247.98,252.78,254.53,258.45,266.52,266.96,259.54,259.98,257.36,254.09,255.83,255.18,250.82,250.16,250.16,250.16,250.16,250.16,251.69,262.16,262.6,262.6,260.63,259.98,270.88,271.97,270.67,283.53,283.53,274.15,275.25,270.45,276.55,278.08,261.72,259.76,259.76,253.65,262.38,273.28,274.37,290.08,284.41,278.3,279.17,284.62,287.46,283.53,292.48,288.55,283.32,286.59,287.9,286.37,283.75,279.17,285.06,286.59,284.41,292.04,289.2,285.93,274.59,273.94,273.94,278.08,281.13,285.71,286.15,298.15,305.34,305.34,301.42,306.43,306.43,306.65,306.65,307.31,306.22,308.62,308.62,310.58,298.36,297.49,299.89,296.62,299.67,291.17,296.62,292.48,292.48,288.11,285.71,297.06,308.18,311.01,307.09,308.62,299.67,296.62,294.44,298.58,293.78,289.42,294.22,288.55,300.98,300.98,311.45,311.45,311.45,327.15,324.32,324.75,320.17,329.99,326.28,324.97,341.33,352.02,352.89,335.44,344.6,340.68,340.68,363.14,361.61,355.29,359.65,374.92,363.36,361.4,356.82,353.11,351.58,358.34,349.4,341.33,370.77,370.34,369.47,385.17,395.2,388.66,399.13,404.58,406.32,390.84,410.03,398.69,395.2,398.91,398.91,410.91,408.72,410.47,390.62,389.75,397.6,377.97,374.26,372.96,392.15,372.08,387.79,383.64,379.93,379.93,378.63,377.75,377.75,391.71,388.22,382.55,392.37,400.87,404.14,404.14,420.94,414.18,414.61,418.76,431.19,436.21,433.15,439.48,441.66,441.66,426.83,412.65,423.56,421.59,422.46,422.46,452.56,453.65,463.47,468.92,484.19,482.01,486.37,511.45,509.27,517.99,510.36,486.37,490.73,516.9,515.81,515.81,513.63,506,514.72,501.64,514.72,509.27,520.17,521.26,525.63,508.18,501.64,508.18,480.92,463.47,456.92,447.11,447.11,454.74,414.39,418.32,426.61,412,424.43,421.59,377.75,340.46,357.03,369.25,356.38,374.05,386.04,396.73,407.2,407.2,435.55,422.9,435.55,420.07,416.79,404.58,391.71,381.68,391.06,370.12,378.84,379.5,367.07,337.62,347.66,341.11,342.42,339.15,342.86,368.16,355.07,355.07,355.07,355.07,333.26,342.64,353.33,356.6,360.52,394.55,400.87,380.81,380.81,368.81,368.81,379.72,403.27,388.22,388.22,407.2,405.67,405.67,420.72,411.56,427.48,408.51,416.36,409.6,427.48,432.28,438.39,427.48,415.05,425.3,406.32,397.38,423.12,421.37,427.04,427.04,437.3,420.07,405.23,398.91,377.32,388.66,374.48,372.08,372.08,368.16,385.39,386.04,386.26,367.07,351.36,348.75,346.35,359.65,366.41,377.32,364.45,368.38,371.65,374.7,384.08,382.77,391.06,401.31,400.22,381.68,367.5,369.9,367.5,367.5,370.99,380.59,379.28,379.28,373.39,396.73,435.77,425.3,424.65,447.11,443.84,423.77,425.3,432.28,458.02,467.83,462.38,475.46,491.82,478.74,482.01,482.01,482.01,482.01,482.01,434.46,416.36,416.79,433.59,443.84,442.75,432.06,435.55,433.81,454.74,458.02,462.38,458.02,476.55,462.38,456.92,447.11,437.3,442.75,434.46,414.83,414.83,405.89,421.16,419.63,419.63,409.81,409.6,433.81,435.55,446.02,449.29,442.75,448.2,458.02,470.01,461.29,453.65,466.74,451.47,434.68,415.92,429.66,431.62,424.43,397.38,359.43,369.68,359.87,399.56,394.33,393.02,393.89,379.5,381.68,381.68,385.17,379.06,394.77,388.88,402.18,396.95,394.33,387.13,387.13,405.67,405.67,405.67,416.14,415.05,414.61,425.3,432.93,449.29,437.3,446.02,434.9,440.57,437.3,429.44,436.21,442.75,441.66,453.65,462.38,446.02,452.56,452.56,474.37,489.64,489.64,499.45,502.73,523.45,513.63,513.63,540.89,543.08,537.62,536.53,560.52,565.98,607.42,623.77,639.04,619.41,636.86,622.68,608.51,607.42,589.97,591.06,615.05,612.87,647.76,642.31,654.31,651.04,645.58,587.79,586.7,594.33,585.61,586.7,587.79,580.15,571.43,572.52,574.7,596.51,562.7,562.7,574.7,563.79,571.43,559.43,582.33,586.7,606.32,603.05,603.05,583.42,573.61,557.25,534.35,547.44,565.98,570.34,567.07,585.61,586.7,558.34,568.16,572.52,579.06,596.51,604.14,628.14,663.03,669.57,716.47,721.92,759,727.37,775.35,775.35,765.54,787.35,779.72,777.54,733.91,761.18,757.91,785.17,862.6,862.6,862.6,862.6,862.6,862.6,933.48,905.13,897.49,921.48,986.91,1015.27,1058.89,1044.71,1050.16,1043.62,1112.32,1166.85,1136.31,1217.01,1238.82,1219.19,1352.24,1278.08,1262.81,1293.35,1264.99,1321.7,1350.05,1345.69,1334.79,1221.37,1321.7,1243.18,1225.74,1245.37,1136.31,1134.13,1131.95,1142.86,1186.48,1155.94,1173.39,1217.01,1203.93,1182.12,1186.48,1258.45,1234.46,1280.26,1232.28,1245.37,1208.29,1155.94,1201.74,1203.93,1193.02,1264.99,1273.72,1282.44,1282.44,1306.43,1395.86,1419.85,1419.85,1476.55,1517.99,1583.42,1618.32,1648.85,1622.68,1633.59,1609.6,1618.32,1633.59,1648.85,1666.3,1620.5,1613.96,1646.67,1672.85,1605.23,1744.82,1834.24,1877.86,1982.55,1810.25,1978.19,1962.92,1836.42,1829.88,1934.57,1910.58,1875.68,1936.75,1919.3,1919.3,1919.3,1919.3,1949.84,2069.79,2074.15,2191.93,2220.28,2396.95,2314.07,2314.07,2047.98,1851.69,2052.34,2015.27,1823.34,2045.8,2082.88,2028.35,1984.73,2124.32,2115.59,2303.16,2209.38,2196.29,2034.9,2150.49,2170.12,2034.9,2034.9,1904.03,1760.09,1956.38,1810.25,1910.58,1932.39,1997.82,2253,2176.66,2239.91,2268.27,2405.67,2477.64,2519.08,2460.2,2543.08,2669.57,2667.39,2671.76,2665.21,2817.88,2835.33,2820.07,2804.8,2804.8,3155.94,3155.94,3491.82,3607.42,3677.21,4100.33,4002.18,4309.71,4296.62,3967.28,4013.09,3805.89,3805.89,4231.19,4233.37,4233.37,4475.46,4892.04,4992.37,5088.33,5153.76,5147.22,5147.22,5012,4514.72,4167.94,4830.97,4466.74,4582.33,4689.2,4990.19,5195.2,5498.36,5856.05,6028.35,6366.41,5572.52,5716.47,6362.05,5829.88,5731.73,5779.72,5583.42,4769.9,5288.99,5110.14,4800.44,4527.81,4767.72,4754.63,4023.99,4172.3,4540.89,4017.45,4017.45,3847.33,4004.36,3991.28,4185.39,3836.42,3960.74,3380.59,3055.62,2883.32,3747,3417.67,3439.48,3637.95,3260.63,3101.42,3097.06,3107.96,3280.26,3474.37,3587.79,3587.79,3624.86,3271.54,3688.11,3773.17,3644.49,3659.76,3681.57,3773.17,3605.23,3651.04,3692.48,3517.99,3480.92,3592.15,3888.77,3910.58,4047.98,4041.44,3952.02,3701.2,3685.93,3836.42,3805.89,4050.16,4074.15,4013.09,4061.07,4061.07,4061.07,3856.05,3849.51,3873.5,3997.82,4015.27,4015.27,3866.96,3757.91,3666.3,3666.3,3500.55,3147.22,3094.87,2752.45,2774.26,2785.17,2667.39,2822.25,2667.39,2785.17,2780.81,2924.75,3243.18,3328.24,3092.69,3210.47,3049.07,3044.71,2756.82,2468.92,2477.64,2643.4,2785.17,2735.01,2652.13,2442.75,2394.77,2495.09,2580.15,2427.48,2366.41,2525.63,2246.46,2296.62,2420.94,2697.93,2748.09,2815.7,2916.03,2732.82,2691.38,2769.9,2680.48,2765.54,2540.89,2597.6],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.55,100,101.35,101.25,101.65,103.15,102.8,115.83,116.18,116.18,116.38,113.79,111.24,109.49,109.49,112.64,111.69,110.44,110.09,111.59,112.29,113.84,111.44,110.79,110.79,108.59,111.49,108.44,109.69,109.34,114.14,117.68,117.48,119.73,120.78,120.43,123.63,123.83,122.88,121.58,122.88,120.93,122.13,120.13,119.38,115.48,114.99,114.79,116.63,116.63,118.73,118.63,117.28,116.08,118.68,117.08,122.63,123.38,127.72,128.42,128.07,126.77,125.62,125.77,128.37,127.77,130.47,130.07,128.87,130.92,127.47,130.17,132.22,142.01,143.66,143.31,142.36,144.71,144.36,143.06,142.81,141.16,142.96,142.46,138.06,135.76,133.32,133.57,133.57,135.51,135.56,136.16,139.66,136.46,132.72,134.82,133.82,138.01,138.21,141.31,138.71,139.86,138.81,140.86,140.16,143.91,146.45,145,144.51,144.01,144.96,134.87,137.26,138.96,140.16,141.31,144.81,147,148.65,148.65,153.35,153.7,153.65,155.89,155.89,157.69,162.34,162.09,152.85,155.84,157.54,155.14,152.65,149.15,155.84,154,159.89,159.29,158.49,162.34,158.14,161.04,157.19,149.15,145.55,145.55,152.4,150.35,150.85,152.35,156.69,157.09,155.49,158.79,158.44,159.34,158.94,159.84,159.89,158.19,149.35,148.9,151.05,146.25,140.46,141.56,143.01,139.01,139.46,142.81,144.06,142.76,137.31,139.91,146.05,148.25,153.3,147.95,151.75,147.65,152.1,152.1,150.95,151.3,155.24,157.24,157.89,159.69,162.84,162.84,160.19,161.09,163.79,162.09,167.03,171.28,172.78,172.73,173.08,176.97,179.57,179.67,179.37,180.17,174.18,170.73,185.26,189.61,196.45,199.85,201.65,197.6,196.65,198.15,204.6,209.69,207.84,202.7,201.8,207.24,201.75,208.04,206.34,207.29,207.59,207.79,205.09,202.8,204.05,208.04,221.33,221.68,221.48,218.33,216.03,219.53,220.23,217.28,223.68,227.77,228.77,226.57,230.67,230.57,237.96,246.75,245.45,245.45,248.15,240.01,239.41,218.48,211.74,209.74,199.3,205.84,207.69,215.78,215.83,214.84,209.09,210.04,210.99,211.79,218.33,219.68,228.52,221.88,220.38,220.38,211.04,212.19,208.84,205.39,218.13,224.68,234.17,228.77,227.52,214.64,216.33,213.89,213.84,213.84,214.39,221.08,219.73,213.54,214.19,219.53,215.18,214.84,218.13,216.23,208.14,218.38,212.24,203.9,196.8,219.18,209.84,199.8,201.85,210.74,212.94,217.03,217.28,220.83,220.83,224.28,222.48,221.03,232.42,239.66,242.66,243.81,237.86,245.3,259.89,268.43,269.58,275.82,272.68,296.55,296.85,298.6,293.91,302.6,300.4,305.44,305.04,294.31,270.78,277.52,261.74,257.19,260.44,260.44,250.05,257.49,266.68,248.95,242.06,239.56,252.15,252.15,262.69,260.89,257.99,261.04,269.78,256.84,252.85,244.86,235.31,237.76,250.45,237.36,229.67,233.72,229.22,232.87,237.66,242.16,242.61,254.8,263.04,258.84,264.74,269.78,282.22,273.23,266.68,277.12,294.86,299.55,307.14,306.44,306.44,312.79,312.54,287.66,293.41,295.2,296.75,296.8,297.85,306.64,306.64,302.45,299.95,295.6,290.86,291.96,295.95,294.46,296.9,285.21,265.53,272.68,261.04,265.43,261.94,272.13,257.14,257.14,263.94,265.88,271.28,278.42,270.63,276.97,281.47,280.47,284.52,286.96,280.82,274.83,271.18,265.58,266.68,268.53,269.53,264.79,263.69,261.19,266.73,263.79,263.09,264.94,266.68,261.04,256.59,256.44,252.85,237.21,235.26,235.31,240.11,249.45,250.95,248.25,253.25,260.09,261.44,258.89,263.54,262.34,262.34,259.39,247.45,223.03,224.08,224.28,217.78,208.49,217.88,221.28,217.68,226.42,225.07,230.07,223.48,225.57,222.98,221.53,224.73,225.92,225.52,228.57,225.52,220.58,217.68,215.13,211.14,207.84,209.64,212.14,211.49,215.83,211.54,206.29,202.05,198.6,193.21,176.97,183.72,176.82,173.13,179.87,188.41,200.4,201.4,199.4,198.8,204.45,202,195.35,187.01,189.06,189.96,199.35,197,183.97,180.42,181.72,181.72,181.82,182.67,184.82,193.36,189.36,192.61,199.95,184.22,184.22,188.16,176.37,173.83,175.87,179.97,174.93,170.83,169.23,170.38,156.89,156.24,151.45,144.96,144.96,154.3,159.49,157.69,158.49,163.59,154.85,163.34,169.83,168.53,177.02,179.37,179.87,173.18,169.78,167.73,169.23,178.62,178.62,169.18,171.03,182.77,194.61,190.21,186.76,191.01,190.91,197.8,197.15,196.65,207.39,196.7,192.71,192.71,201.8,208.19,210.94,209.74,209.74,209.59,210.84,207.44,212.64,213.54,214.59,206.39,204.2,207.69,205.09,199.75,189.46,188.96,193.06,194.96,196.05,193.96,191.86,197.5,197.85,201.65,200.45,219.73,207.89,202.55,201.4,195.95,196.5,206.44,211.04,211.99,219.28,214.24,216.38,214.29,208.39,210.64,211.19,209.84,208.89,213.59,215.53,216.78,216.78,216.78,213.64,214.94,213.54,210.29,210.34,210.09,209.29,212.59,216.43,210.44,201.1,198.55,196.15,194.51,186.71,192.36,191.86,186.36,180.12,172.93,178.02,173.48,168.93,169.83,169.83,164.54,166.28,166.43,162.89,163.29,172.28,166.53,167.18,169.78,174.53,174.03,164.64,166.73,163.14,161.99,171.28,169.53,170.58,166.08,165.78,163.24,185.01,190.16,192.76,200.35,197.8,197.75,197.75,196.9,201.85,206.54,214.29,217.18,222.33,221.78,215.08,216.63,223.13,227.37,235.71,234.52,239.71,238.61,237.21,233.87,237.06,224.23,217.78,220.18,209.49,212.89,208.54,212.94,207.39,210.44,220.63,209.99,210.99,217.53,224.83,220.93,220.63,223.68,214.59,216.93,211.99,215.53,223.13,226.12,226.12,224.73,233.82,244.91,244.61,245.4,246.7,252.15,251.95,252.25,250.5,253.95,252.15,248.85,245.55,247.75,242.31,247.1,242.76,215.83,214.04,211.29,209.69,217.08,222.53,220.58,212.99,214.19,216.18,225.27,224.08,232.07,225.57,227.27,217.13,225.87,223.08,223.08,235.26,239.91,243.21,240.31,239.16,237.51,241.66,247.7,243.16,238.16,241.76,235.71,231.07,234.27,231.27,233.77,238.31,238.86,232.67,227.62,227.52,229.12,237.36,233.37,240.56,240.56,237.31,231.72,225.92,231.27,232.87,239.41,232.02,237.06,246.05,254.6,255.74,264.44,264.74,264.94,272.38,275.02,276.72,276.82,276.82,275.27,269.88,265.78,268.63,276.67,272.38,267.58,291.06,287.31,286.26,283.07,286.96,287.31,280.57,288.11,288.01,288.01,294.56,295.55,295.7,288.51,276.77,282.07,276.22,274.88,265.18,268.63,277.22,283.57,293.11,284.12,286.36,285.96,296.05,296.35,292.21,292.21,288.46,299.65,294.71,284.67,274.78,260.24,261.59,252.65,262.54,272.68,258.74,276.17,268.33,257.09,229.62,239.06,218.38,193.86,214.74,172.18,186.71,173.28,181.27,180.37,191.06,216.13,212.29,223.73,217.18,222.38,210.09,199.25,205.24,205.89,231.62,232.47,241.21,230.42,230.42,230.62,237.86,231.92,227.42,228.27,216.78,206.84,219.33,218.63,220.58,226.17,226.32,248.9,239.21,225.07,222.08,226.82,230.17,232.72,241.01,240.76,228.22,217.43,228.42,221.83,229.37,225.37,232.97,225.87,224.48,224.48,228.77,247,232.12,239.31,231.47,233.87,244.36,255.84,268.33,268.23,265.48,262.09,242.36,243.21,245.95,254.85,254.55,252.15,253.9,255.49,248.95,241.21,245.7,242.21,245.5,257.34,248.25,248.9,248.9,254.35,245.2,248.3,249.65,253.25,247.05,248.3,252.3,250.25,247.1,255.79,257.34,257.99,262.94,249.85,257.69,250.2,251.7,253.45,250.05,251.7,256.24,254.99,243.26,243.51,245.5,238.56,242.16,230.47,227.77,225.87,221.78,220.03,214.74,213.09,218.58,225.27,224.58,222.88,228.22,227.32,228.57,238.91,231.42,232.17,232.17,224.93,225.52,224.13,230.22,244.91,245,250.8,254.65,253.45,245.5,248.25,249,247.1,245.45,248.35,253.3,234.57,239.36,232.52,237.76,236.36,241.81,249.25,249.2,253.15,258.99,257.89,259.44,257.79,262.89,267.38,266.28,271.63,263.99,260.44,259.54,249.75,252.15,251.45,248.3,255.14,259.54,272.63,275.52,279.52,276.77,281.52,280.97,289.36,308.99,309.64,303.4,308.84,306.69,320.58,319.43,316.83,316.83,320.83,320.13,335.06,345.2,349.15,366.33,362.69,365.58,356.69,356.04,352.3,357.34,365.38,364.59,360.94,356.94,356.99,351.85,349.4,352.55,352.55,352.95,350.7,359.24,375.52,369.88,385.91,385.16,395.15,386.71,392.96,396.9,399.15,406.09,403.2,403.2,427.07,417.08,424.63,410.99,405.99,397.15,375.07,391.56,390.96,401.75,407.69,395.15,405.84,405.09,419.63,416.18,411.34,431.97,439.61,439.61,438.26,429.82,442.26,454.35,430.97,440.71,462.14,440.16,457.19,473.33,454.99,445.1,421.23,444.21,424.83,446.05,426.62,446.1,438.41,443.81,456.69,473.33,448.65,452.1,455.94,426.57,414.59,420.03,439.51,432.52,432.27,440.61,461.59,461.59,468.28,466.98,469.33,475.97,476.02,477.47,460.29,452.9,450.9,452.85,441.61,436.96,447,423.13,429.72,438.76,446.85,429.72,439.86,429.92,424.68,421.63,425.32,423.58,429.47,403.85,403,383.62,385.56,398.1,401.55,394.01,399.25,405.24,403.2,414.09,405.74,410.79,419.23,420.28,420.28,420.33,421.28,409.74,418.38,419.78,402.25,392.91,396,396.3,402.05,410.49,402.05,402.8,384.37,384.97,387.91,394.71,402.5,409.74,416.48,414.24,424.48,400.15,401.25,401.25,405,390.71,385.16,393.31,397.4,391.86,392.06,384.22,374.68,372.53,376.57,385.56,377.27,379.32,381.12,370.73,377.37,385.01,387.51,387.81,403.9,409.49,407.04,409.59,400.65,379.17,374.78,350.9,354.25,354.3,353.55,352.75,351.05,350.8,358.34,359.54,369.83,363.49,369.63,365.43,368.13,368.23,369.58,368.68,368.68,367.83,360.99,363.99,367.13,371.38,367.08,368.73,372.78,371.13,361.49,360.34,369.48,369.83,369.88,375.52,365.13,357.84,354.55,354.6,352.75,352.15,349.35,352.35,350.25,345.75,333.27,331.57,338.66,338.06,335.96,337.51,341.01,342.86,337.21,343.46,344.36,340.86,347.55,345.15,353.15,353.45,355.89,360.84,364.24,372.43,377.57,366.68,372.38,386.11,383.52,383.67,376.92,384.72,414.74,418.88,426.62,430.62,430.62,416.68,430.27,419.58,425.32,413.99,407.69,411.84,428.72,429.67,424.23,427.27,421.33,416.03,427.87,413.04,414.59,409.74,452.95,451.25,471.63,471.63,471.68,464.24,480.37,468.98,465.28,478.27,481.22,471.53,477.77,471.78,468.98,470.53,475.07,477.62,486.31,486.31,463.89,449.55,424.93,409.24,414.34,403.2,409.44,393.21,395.95,410.94,406.84,422.13,409.44,405.44,403.95,420.18,440.16,454.65,448.35,448.85,479.52,479.82,468.18,453.55,453.55,452.4,436.11,443.71,450.05,443.86,430.87,466.03,445.45,409.14,378.12,385.41,396.8,378.22,363.74,346.65,365.18,397.95,402.2,396.65,391.36,395.2,377.87,390.66,390.11,398.9,409.84,395.4,389.06,380.52,387.96,372.68,368.53,366.03,360.34,359.79,359.44,361.54,350.3,350.3,355.39,363.29,365.63,354.25,346.7,350.25,335.06,332.02,350.55,340.61,352.65,355.94,367.73,356.09,351.4,339.31,344.21,334.47,338.21,359.24,352,372.03,354.9,346.65,344.16,347.6,332.77,339.01,352.65,366.23,366.23,368.83,367.38,376.47,349.35,351.9,353.45,342.66,329.77,312.79,293.91,293.21,295.3,274.78,278.47,278.47,283.72,281.42,280.82,291.91,293.61,289.01,279.82,276.12,267.98,267.98,283.37,286.56,293.96,295.4,288.76,295.6,294.01,296.45,307.34,301.95,311.69,316.18,317.88,306.14,300.45,298,309.14,310.04,308.99,312.39,312.04,320.93,323.93,311.99,306.94,295.45,306.69,311.29,324.88,323.18,318.98,307.79,314.59,302.25,291.26,289.01,291.26,305.69,287.86,284.77,281.22,282.37,286.26,281.37,281.37,275.87,274.73,276.67,286.91,289.41,267.83,265.28,263.19,263.99,260.24,253.75,250.25,248.05,250.25,244.16,252.65,254.75,249.8,250.25,258.34,269.53,273.38,272.83,264.29,256.64,268.28,263.49,274.03,263.34,267.23,262.49,264.89,268.23,279.97,280.92,279.07,276.97,260.79,269.93,270.23,274.03,266.98,267.13,280.52,282.52,287.16,279.57,301.05,312.29,308.59,315.18,294.06,293.41,292.61,285.51,292.81,294.36,294.36,291.76,278.47,275.32,287.96,277.17,273.13,269.93,268.13,268.83,275.72,274.08,276.47,275.92,272.68,259.94,260.09,258.34,253.15,255.69,246.9,250.75,250.75,249.85,245.35,253,249.65,249.65,251.6,270.73,273.28,283.57,281.52,285.76,290.01,286.06,284.37,284.37,283.97,282.27,281.52,292.01,308.79,305.99,307.39,313.69,319.03,308.24,301.2,312.69,315.53,311.74,299.6,310.34,300.95,300.6,298.8,300.3,310.04,308.89,299.95,294.76,294.76,287.71,284.62,293.46,290.61,289.21,288.81,286.41,281.87,283.62,283.87,277.52,284.17,277.72,274.38,269.23,271.08,270.38,282.57,283.02,287.91,292.86,290.56,306.39,305.49,298.65,296.1,317.38,315.13,301.4,297.75,286.06,284.82,292.51,292.51,316.03,317.53,309.49,314.69,312.84,312.39,309.34,302.95,306.99,305.34,297.25,290.41,304.8,309.19,321.48,311.44,309.19,304.25,302.25,305.84,304.05,304.35,299.65,307.74,304.3,322.88,318.33,324.28,337.51,340.51,330.82,329.72,332.32,347.7,369.28,369.28,358.09,340.66,345.1,345.5,338.51,337.36,334.97,326.27,326.82,336.91,339.01,345.25,343.76,337.96,337.96,334.17,328.67,330.92,326.07,326.92,333.62,335.01,321.33,315.23,319.18,319.18,309.99,305.84,302.95,312.09,317.68,318.63,322.33,320.08,325.47,324.38,324.48,323.13,327.92,327.07,328.07,336.56,354.99,355.64,356.59,353.45,340.51,345.55,349.2,346.55,337.91,333.17,326.87,321.53,341.06,326.32,320.78,317.48,317.63,319.48,316.73,325.62,318.13,318.28,326.22,333.07,340.11,349.35,351.6,351.6,351.1,351.7,349,350.55,349.8,351.2,353.9,358.59,349.05,352.15,353.2,348.05,339.16,344.06,342.56,339.36,340.71,325.67,339.81,339.46,338.81,340.21,344.91,349.45,347.05,345,350.7,348.4,345.7,345.05,344.66,345.35,337.31,335.76,334.07,340.01,332.17,322.33,327.92,330.02,334.02,346.65,351.85,362.54,364.24,363.64,361.04,367.48,376.42,373.53,385.46,385.31,382.97,387.41,392.71,383.17,385.11,385.11,383.97,387.16,380.22,383.07,380.22,379.27,371.08,368.08,365.28,367.88,374.43,388.56,390.41,398.55,410.54,406.64,407.39,410.44,393.06,426.97,432.02,432.02,434.87,432.87,429.57,426.27,411.29,410.89,413.14,416.83,424.33,416.23,411.49,416.53,411.54,411.54,422.63,415.98,423.68,437.11,445.75,437.21,439.96,445.55,439.81,444.91,430.37,428.32,427.62,431.97,434.47,422.58,425.42,423.98,427.37,428.07,407.24,408.74,407.74,397.1,397.1,403.15,407.04,429.12,429.57,446.85,458.79,448.1,452.6,475.27,478.37,471.88,477.32,494.41,487.61,472.08,486.61,470.33,456.69,465.78,468.43,469.53,480.77,548.7,550.5,585.06,593.41,595.65,588.86,588.86,620.88,613.14,639.41,619.83,617.28,614.14,612.54,610.39,636.91,611.99,606.24,608.24,581.07,559.09,533.32,545.05,561.74,558.34,557.34,573.63,571.23,564.24,547.95,561.09,572.93,600.05,595.45,596,588.46,605.59,614.39,623.43,638.41,638.81,625.82,644.36,636.86,630.77,630.72,646.8,646.8,662.69,657.24,630.82,624.38,640.21,632.57,667.88,649.7,654.05,673.43,674.68,703.05,714.98,706.09,738.41,766.48,766.48,720.23,697,694.36,704.9,711.09,660.49,656.99,656.94,662.29,683.42,683.42,657.34,652.8,655.04,681.27,650.5,667.08,653.7,636.81,596.9,586.66,570.73,575.82,570.68,550.85,536.71,546.5,538.71,512.29,548.55,507.04,463.04,451.65,444.56,433.57,459.89,464.94,472.73,486.71,501.55,534.22,539.41,542.61,539.41,541.11,520.78,513.74,494.06,488.81,473.83,477.37,480.72,480.72,442.46,446,446.5,431.47,430.92,433.82,452.8,435.61,455.64,435.46,443.21,436.31,445.8,454.05,467.38,469.53,478.37,548.85,536.96,518.03,501.05,498.75,508.59,510.74,514.04,512.19,507.99,527.92,534.07,541.16,521.08,545.65,559.69,555.19,544.86,538.56,524.73,533.72,539.01,531.42,540.36,519.88,497.75,498.15,508.14,526.92,558.59,566.48,558.94,542.71,519.98,499.1,495.4,481.22,487.06,488.16,491.36,513.29,512.69,521.88,508.49,490.51,490.51,489.26,492.26,498.7,515.48,503.85,505.34,513.59,490.01,509.79,490.71,511.99,540.76,542.46,518.98,435.01,450.15,448.15,445.95,445.95,448.65,442.71,426.12,420.38,436.21,448.9,495.8,509.04,496.55,496.55,496.2,474.83,486.31,515.43,512.49,528.22,528.22,546.35,545.6,523.68,515.43,455.09,440.81,444.61,462.04,455.74,449.15,452.85,467.53,472.23,461.04,479.17,469.93,457.94,477.82,497.1,497.1,533.42,521.28,515.38,493.71,476.57,465.63,488.06,458.64,467.68,452.25,455.54,471.23,445.9,464.34,434.97,444.81,477.72,473.93,503.45,515.03,508.09,509.79,514.49,473.13,484.22,470.43,460.19,455.34,441.76,434.02,443.11,442.56,371.33,323.28,341.51,327.37,388.96,349.9,347.4,354.75,354.85,346.3,343.66,343.66,333.37,350.7,364.29,386.71,398.5,392.41,384.02,384.37,388.46,403.2,401.7,402.15,412.69,425.32,428.87,460.99,484.17,476.12,476.77,489.51,492.76,490.01,478.72,473.68,466.38,466.38,481.42,480.42,483.52,471.83,490.41,510.74,515.73,530.92,542.26,554.2,570.13,579.57,580.32,577.42,598.6,601.1,608.49,608.49,617.38,609.79,638.91,635.61,629.37,623.18,615.63,603.85,608.09,610.84,610.84,599,621.48,610.59,614.94,622.03,592.46,599.95,581.57,565.73,571.38,565.58,545.55,548.6,558.09,555.74,555.69,559.24,573.13,545.15,523.88,538.31,544.76,543.36,558.79,593.86,617.98,638.11,620.73,625.82,603.75,617.13,609.64,585.46,578.37,587.81,581.52,581.92,588.16,609.39,594.46,594.46,591.81,593.01,620.43,656.19,656.64,675.52,699.3,752.1,785.36,788.06,793.31,799.15,843.61,812.84,822.28,831.22,807.74,783.37,785.56,818.68,835.76,909.84,917.83,938.21,953.85,927.52,981.72,960.69,907.09,962.89,934.37,958.74,1011.64,1010.89,1032.82,1010.44,991.36,1032.52,1094.01,1099.4,1108.44,1132.02,1118.93,1117.73,1172.33,1089.06,1186.31,1190.46,1188.41,1265.23,1204.35,1223.28,1183.57,1232.92,1208.54,1141.36,1128.47,1005.84,1035.81,1118.53,1121.53,1150.15,1150.15,1181.22,1201.1,1196.25,1169.63,1132.12,1184.92,1233.37,1260.84,1317.23,1291.01,1204.5,1186.31,1161.39,1126.47,1241.51,1328.27,1381.57,1379.97,1431.97,1431.97,1422.53,1470.38,1461.69,1425.62,1575.52,1559.19,1715.43,1696.05,1633.47,1723.73,1727.62,1688.96,1665.08,1681.47,1811.94,1811.94,1823.18,1943.61,1985.91,1996.25,1943.51,2049.15,2174.23,2176.77,2072.33,2186.81,2095.1,1895.1,1912.54,1971.48,1915.58,1864.39,2049.65,2067.78,2056.24,2056.24,1996.9,2102.65,2084.67,2138.71,2102.75,2087.96,2142.86,2075.72,2059.79,2061.29,1896.5,2001.85,1983.27,1849.65,1944.66,2013.54,2091.36,2024.73,2128.52,2206.79,2306.14,2306.34,2219.13,2112.39,2019.73,1975.67,1908.54,1775.52,1784.32,1607.39,1687.51,1837.41,1829.37,1829.37,1886.91,1886.01,2031.62,2105.44,2100.85,2130.67,2325.97,2278.87,2283.87,2273.08,2239.86,2244.66,2434.97,2406.19,2481.12,2620.18,2518.93,2589.71,2583.22,2708.34,2879.37,3197.8,3329.62,3229.92,3730.32,3972.68,3829.07,4014.14,3876.17,3619.68,3404.3,3490.21,3656.29,3806.69,3751.25,3751.25,4474.92,4637.41,4612.99,4850.15,5172.33,5315.18,5392.46,4975.02,4315.73,4741.66,4674.78,4454.94,4974.38,4903.15,5434.52,5098.7,5210.74,5664.29,5664.29,6050.85,5253.6,5237.31,6061.74,5655.99,5720.68,5765.68,5156.24,4872.93,4872.93,4918.83,4687.21,4739.26,4953.25,4891.61,4680.32,4910.69,4516.88,4261.74,4240.51,4322.98,4849.25,4792.61,4946.1,4600.15,4496.5,4098.55,3691.31,4368.93,4111.04,4143.36,4458.89,4461.49,4402.95,4383.47,4300.7,4338.26,4551.9,4744.41,4853.45,5053.7,4699.1,4680.87,4866.78,4829.07,4547.6,4660.19,4687.31,4672.28,4659.64,4788.86,4662.54,4775.62,4786.01,5077.87,5077.87,4996.3,5133.72,4882.17,4871.43,4615.53,4633.37,4628.12,4882.62,5073.93,5214.59,5475.32,5354.05,5397.25,5405.99,5264.64,5320.08,5320.23,5481.47,5369.08,5314.49,5222.58,5434.57,5174.03,5139.86,4940.26,4761.19,4566.08,4651.55,4389.81,4519.98,4475.87,4563.79,4278.17,4383.37,4513.99,4639.16,4911.24,4666.68,4419.28,4163.79,4271.23,3972.18,3278.67,3446.55,3662.09,3621.93,4052.45,3988.21,3887.66,3591.51,3558.54,3522.83,3448.75,2969.58,3534.97,3145.8,3003.25,3003.25,3231.52,3448.85,3654.25,3593.96,3801.7,3631.77,3387.21,3322.43,3691.71,3545.3,3779.97,3779.97],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.99,100.9,101.01,101.97,101.58,101.8,100.28,101.18,101.24,100.62,101.41,101.41,101.58,102.64,101.74,100.06,101.86,104.73,104.78,107.71,109.17,105.4,103.15,104,103.94,105.46,104.67,107.09,107.37,110.86,112.27,112.27,112.27,111.03,110.07,110.75,111.03,111.31,109.23,108.05,108.05,107.93,106.81,105.74,106.13,106.98,106.53,108.78,109.57,110.58,110.24,107.54,107.09,108.16,108.16,111.76,111.48,112.77,113.11,113.11,113.11,113.06,114.24,116.38,116.49,117.73,119.3,117.9,119.75,119.47,117.61,116.77,115.93,116.71,117.56,118.12,115.93,116.6,118.4,118.57,117.73,117.05,118.01,117.05,117.9,119.36,118.23,116.94,116.77,115.08,113.34,114.69,116.04,120.15,120.43,123.35,125.55,125.55,126.34,126.34,128.08,128.08,132.3,132.3,128.31,128.02,128.93,129.71,130.5,130.39,129.26,125.83,126.9,126.39,126.28,128.53,129.66,128.36,125.6,125.77,125.72,129.32,129.26,129.26,127.46,127.07,129.71,127.69,127.74,127.63,128.53,128.25,131.01,135.45,133.6,134.95,133.99,135.85,135.9,134.21,134.89,133.76,132.86,132.25,133.88,135.23,134.67,136.92,137.87,140.35,142.26,142.04,142.49,143.05,142.77,144.06,143.73,143.11,140.69,140.24,140.12,134.38,135.62,136.75,137.87,134.44,134.21,133.88,134.27,130.22,129.15,125.55,126.62,126.62,129.99,132.36,131.96,131.8,132.25,133.6,133.71,132.3,129.71,129.66,129.99,130.33,130.78,129.54,131.57,132.25,135.4,138.1,140.12,139.56,139.62,141.53,141.81,147.66,146.65,146.93,148.56,148.56,150.87,150.87,145.41,144.23,144.29,144.29,144.29,144.29,144.29,144.29,144.29,148.56,153.74,154.19,151.94,151.72,154.19,154.08,149.07,151.49,152.79,152.05,151.66,147.44,149.35,152.05,154.98,161,160.55,158.64,158.64,157.85,159.71,158.53,158.69,158.64,157.34,155.71,156.95,157.06,155.32,155.54,157.46,155.6,156.05,148.11,149.92,148,142.94,143.05,144.46,144.23,140.74,142.77,146.31,145.69,146.6,144.4,143.67,142.43,144.06,145.08,145.08,138.27,139.84,139.84,135.62,138.89,143.39,143.39,143.56,145.24,143.73,146.65,146.37,141.81,137.42,135.73,135.62,136.58,140.69,139.62,140.41,138.77,135.73,138.32,138.83,141.42,142.88,144.12,140.12,140.41,140.18,134.21,134.83,133.43,128.87,129.43,125.77,128.64,133.76,137.87,137.87,137.87,136.13,133.37,133.03,131.57,132.86,133.31,133.31,132.41,132.41,129.49,127.18,132.3,136.8,138.44,139.95,139.95,145.36,145.64,145.02,143.89,142.77,144.06,143.67,145.69,139.9,141.47,140.63,137.03,137.99,138.49,136.58,135.4,132.02,137.14,136.18,138.44,137.54,137.48,137.87,140.12,141.64,140.63,144.51,148.51,145.24,146.03,141.98,141.81,146.71,149.13,149.13,149.13,149.13,149.13,146.03,146.03,148,143.22,145.19,144.34,140.97,138.44,140.26,139,139.28,140.69,140.69,145.75,144.63,148.28,147.16,144.34,139.28,142.66,144.34,143.78,144.34,144.34,142.37,139.7,140.41,139,139,135.62,134.07,131.12,132.25,132.25,132.39,132.95,131.26,132.25,134.92,131.68,131.26,128.17,129.85,130.14,129.29,126.34,128.31,130.28,129.43,128.02,130.84,129.57,129.01,130.98,131.96,133.51,130.84,129.85,129.85,131.96,131.96,130.84,130.14,130.98,128.17,128.73,128.87,131.4,131.68,131.96,127.74,126.76,127.04,127.04,124.51,124.09,123.38,126.06,129.71,129.99,129.85,130.28,130.98,131.68,134.07,136.33,133.51,134.07,131.12,129.71,126.34,128.02,126.76,125.35,123.94,129.01,127.04,128.02,129.85,132.95,133.37,133.37,133.37,133.37,133.65,130.7,130.42,128.59,128.59,125.77,125.77,126.48,126.48,127.46,121.27,123.8,123.24,122.68,124.23,123.94,123.52,122.54,121.13,119.72,115.36,115.36,116.49,119.16,119.3,118.6,124.23,123.24,123.1,123.8,123.94,124.65,127.18,125.21,124.09,124.51,123.8,122.82,120.43,118.46,119.44,119.3,119.86,121.13,121.41,121.41,117.75,121.69,118.6,116.63,113.96,115.22,113.11,113.25,113.82,112.55,109.59,110.16,109.45,110.02,108.75,108.75,109.17,109.17,107.91,107.63,108.89,108.89,109.03,105.8,105.37,109.03,107.2,111.42,111.99,113.96,112.69,115.64,116.63,118.04,119.02,120.29,118.6,118.18,121.13,125.91,126.76,128.02,130.56,129.85,130.42,130.42,130.42,130.42,129.99,126.06,126.62,129.57,129.99,133.65,129.57,129.99,129.29,131.96,132.1,132.67,133.23,131.54,131.54,126.9,126.9,126.2,124.51,123.8,125.07,123.24,122.82,125.63,123.38,123.38,124.37,122.96,123.52,123.94,129.01,130.98,128.02,127.32,127.6,126.2,125.63,126.76,128.73,131.12,132.1,131.82,131.26,131.26,131.4,130.14,131.82,132.39,132.95,132.39,128.31,127.46,127.6,127.18,125.91,125.63,126.2,129.85,129.01,129.01,129.15,127.46,127.46,126.2,124.51,119.44,120.71,120.01,120.01,119.72,116.91,115.93,118.18,121.41,122.4,123.38,120.15,120.01,119.72,117.61,119.72,119.58,123.24,122.26,123.52,123.52,124.37,126.06,126.2,125.49,123.1,123.8,123.52,124.79,127.6,128.02,128.59,128.02,128.31,128.59,130.84,132.25,131.12,130.14,127.74,129.43,128.45,124.93,126.9,128.17,129.99,130.28,130.7,131.82,129.57,129.71,131.68,132.81,133.09,130.56,132.81,132.67,129.71,130.98,127.6,127.18,126.48,123.66,122.4,121.55,120.01,121.41,122.96,120.99,122.96,122.96,123.52,122.68,125.07,125.21,123.94,123.66,122.68,123.94,124.23,122.12,123.8,123.24,121.69,124.09,128.59,130.28,131.96,132.25,132.67,132.67,132.67,132.53,131.96,134.21,138.29,138.44,138.72,139.28,137.59,138.44,136.18,138.01,137.45,133.93,133.93,135.06,134.36,137.59,137.59,136.61,138.29,140.69,140.97,142.66,142.09,140.41,141.53,144.06,144.06,142.66,143.22,144.34,143.78,141.81,141.81,144.06,147.16,148.28,149.97,148.85,146.6,145.19,148,147.72,148.56,151.1,150.53,150.53,146.31,143.5,145.19,145.75,145.75,146.88,144.34,141.53,141.81,140.41,139.14,139.28,141.81,144.06,144.91,146.03,149.97,153.91,153.91,159.54,158.41,157.57,157.57,156.16,154.76,154.76,155.88,158.98,157.01,157.01,155.32,156.16,156.16,157.01,159.82,164.88,167.42,168.82,168.82,166.01,170.79,172.48,175.58,172.76,175.3,171.07,171.07,171.07,165.45,166.29,160.95,158.69,160.95,165.73,167.42,171.92,169.95,167.98,168.54,170.23,170.79,173.89,173.04,168.26,169.39,168.82,166.57,159.82,162.92,158.98,157.29,152.5,154.76,155.88,161.51,162.63,158.98,158.98,153.63,146.6,146.6,140.55,137.59,133.09,128.31,120.85,127.74,119.58,132.1,136.89,134.5,135.9,134.64,134.36,128.87,131.68,132.25,137.03,139.56,136.75,138.15,138.58,135.9,137.87,137.87,137.87,144.63,140.97,138.58,140.26,140.26,138.86,140.26,140.97,140.69,140.69,140.69,136.47,136.47,138.44,137.31,137.31,136.18,134.78,136.61,135.06,134.64,137.31,141.53,140.69,140.55,137.17,137.45,138.58,140.41,141.81,142.66,144.06,144.63,153.35,153.63,156.16,154.47,156.16,155.88,152.79,147.16,140.41,146.6,146.88,147.16,148.85,146.31,144.63,148.85,146.03,149.97,147.44,148.56,148,148.85,150.82,154.76,150.25,149.13,148.56,148.28,150.25,151.38,153.91,151.38,153.07,152.5,155.6,153.91,152.22,152.5,156.44,164.88,166.01,166.01,162.92,159.82,161.23,160.1,163.2,161.79,162.63,163.76,166.01,165.17,163.2,163.2,164.32,162.63,155.88,157.29,157.85,158.69,158.69,156.44,155.88,151.94,152.5,153.07,158.69,156.44,158.98,165.17,164.32,166.57,166.01,169.95,171.64,171.64,167.42,166.85,166.57,163.76,164.88,162.63,162.92,163.76,163.76,163.76,163.76,163.76,165.17,166.01,168.54,167.98,167.98,169.95,171.36,171.36,168.82,167.42,168.82,171.36,171.36,169.11,169.39,169.95,168.26,166.01,163.48,159.26,161.51,165.45,164.6,169.67,169.11,169.39,169.39,172.48,171.64,177.83,186.55,184.86,182.33,181.77,182.05,189.93,190.49,187.39,191.33,191.9,187.68,190.77,195.55,196.12,201.18,205.12,201.74,207.93,205.12,206.53,207.65,207.65,207.65,206.25,205.4,205.4,203.43,207.93,218.91,218.91,221.44,220.32,227.91,227.91,233.54,236.07,231.29,233.26,249.86,256.05,254.92,252.39,252.39,247.61,239.17,244.79,245.36,247.89,244.23,251.55,243.95,240.86,235.51,230.73,233.54,237.48,238.04,232.13,234.95,233.54,232.7,229.6,229.6,229.6,236.92,238.89,234.1,231.01,232.41,231.29,230.73,230.73,240.01,232.13,232.13,235.23,236.35,231.85,231.01,230.73,229.04,227.63,230.73,232.98,230.16,232.98,231.57,233.26,230.44,230.73,230.16,227.91,228.47,229.32,229.6,231.29,229.04,233.26,238.6,240.29,241.98,240.86,238.32,235.23,234.1,236.35,236.35,236.63,236.07,234.38,236.07,232.41,231.85,232.98,234.95,233.26,231.01,229.88,229.32,229.88,232.41,232.41,231.57,230.44,234.1,228.47,225.1,220.88,225.38,223.97,223.97,223.97,223.69,225.38,224.25,224.82,224.54,223.97,225.38,226.51,226.79,227.35,232.98,231.29,230.44,230.44,228.19,227.91,227.91,226.51,227.63,230.16,227.63,226.51,224.82,225.1,225.38,228.47,229.6,230.44,227.91,227.07,225.38,225.1,226.22,228.47,227.35,224.82,223.41,224.25,224.54,223.69,226.79,224.54,222.28,222.28,220.88,224.25,223.13,221.72,220.88,222.85,222.28,220.88,223.13,229.04,233.26,231.01,229.32,229.32,225.66,220.88,216.66,209.34,209.34,208.78,207.93,205.68,204.56,206.25,212.72,213,209.9,209.06,209.9,215.81,216.09,213.84,215.53,217.5,214.12,214.69,211.87,211.87,214.69,215.53,216.66,214.12,217.22,217.22,217.22,217.22,217.78,217.5,218.63,214.69,208.5,208.5,205.97,205.97,203.15,200.62,201.46,201.18,201.18,194.15,193.58,195.27,197.24,197.52,198.65,197.81,197.52,198.09,197.52,200.06,197.24,198.93,196.4,196.68,201.18,198.09,198.65,197.52,198.65,198.37,197.52,196.68,198.65,200.9,200.62,198.93,197.52,200.34,210.75,211.87,210.47,207.37,203.43,203.43,200.62,209.34,213.28,212.72,214.69,217.78,217.78,220.03,216.38,216.09,216.66,218.35,218.91,219.47,216.94,219.75,223.41,224.82,226.51,225.66,225.94,221.72,220.32,220.32,220.32,221.44,217.78,216.38,220.32,219.47,222,222,219.19,217.5,218.06,216.66,214.69,215.25,212.72,211.31,208.22,208.22,200.62,206.25,206.25,206.25,206.25,206.25,208.22,205.4,205.4,205.4,212.16,210.75,207.37,207.37,210.47,211.03,209.06,209.06,209.06,209.06,201.18,202.31,202.31,202.31,201.74,205.12,205.12,197.24,195.55,195.55,195.55,196.96,197.52,197.52,198.09,198.09,198.93,196.68,197.81,198.37,196.4,196.4,196.12,197.52,196.68,195.84,194.43,194.99,194.71,192.74,191.33,190.77,191.05,188.52,193.3,189.93,187.39,187.68,189.36,189.65,190.49,188.52,186.55,185.99,182.89,182.33,189.65,189.36,189.93,191.05,191.05,187.11,187.11,184.86,184.86,182.61,187.11,186.55,190.21,191.62,189.93,191.33,191.05,187.11,186.83,185.42,187.11,190.49,189.65,189.65,187.68,187.96,187.96,184.3,183.74,183.46,179.52,174.73,174.17,170.79,171.36,168.26,165.17,164.6,162.07,161.51,164.32,165.45,167.14,163.2,160.38,158.13,160.66,160.95,158.69,163.76,165.17,165.45,163.48,163.2,161.79,168.82,174.17,171.36,170.23,173.89,172.48,171.92,173.61,173.89,174.17,172.76,172.48,173.61,172.48,173.04,173.04,171.07,168.82,166.29,168.54,169.39,169.39,171.64,169.95,173.04,171.36,168.82,166.29,166.01,167.98,168.82,164.88,165.45,167.98,164.32,161.79,160.66,160.66,157.57,156.44,156.44,156.44,163.48,159.82,157.57,158.13,158.69,157.01,155.6,153.07,153.35,151.66,152.5,148.85,148,149.41,149.41,155.32,157.57,158.41,158.13,158.13,155.88,157.01,155.32,158.41,159.26,158.98,157.01,156.16,157.29,161.79,162.35,167.14,167.42,161.23,167.14,168.82,167.7,166.57,167.14,169.39,173.89,174.45,169.95,176.98,174.17,175.58,176.42,172.76,173.89,172.76,170.51,171.64,172.76,171.64,169.11,170.51,175.01,176.14,169.95,169.67,166.57,165.73,166.57,169.95,167.42,167.98,170.23,166.85,167.42,167.42,164.88,163.2,166.29,163.48,162.92,163.48,159.26,155.6,155.6,156.16,155.88,162.63,163.76,166.01,170.79,169.95,170.23,170.23,171.07,171.92,171.64,169.95,173.04,173.89,173.89,173.89,178.11,179.52,181.77,178.11,172.76,171.64,178.67,178.67,173.33,174.45,177.55,178.11,176.98,176.98,177.83,175.01,179.23,176.14,176.42,174.73,171.92,174.45,172.48,170.23,170.51,170.51,171.07,170.23,173.04,170.79,169.67,169.11,167.42,168.82,166.01,168.26,168.54,172.48,169.39,169.67,171.92,175.3,177.27,174.73,176.98,176.42,177.83,180.08,177.55,178.95,179.8,175.3,182.89,184.86,185.42,185.71,185.99,183.17,183.74,184.58,184.3,183.74,184.86,183.46,178.95,180.36,181.77,184.3,184.3,184.86,184.02,183.17,183.17,185.42,183.74,181.77,180.64,180.36,181.49,184.02,182.89,186.27,192.46,192.74,192.46,192.74,193.58,197.81,197.81,203.43,200.9,199.49,203.15,201.74,201.74,199.77,199.49,202.59,199.77,202.59,202.31,201.18,202.03,200.34,200.9,198.37,200.62,201.46,203.71,204.28,204.56,203.71,203.15,205.4,205.4,202.59,201.46,196.68,195.55,201.18,202.31,202.31,206.53,206.25,202.59,201.74,199.77,197.81,198.09,196.96,196.4,201.74,198.65,196.4,200.06,196.68,193.58,192.18,192.74,190.21,193.87,191.33,189.93,189.36,189.36,188.52,187.68,186.55,187.39,187.39,188.8,191.9,188.8,187.96,187.96,188.8,188.24,199.77,200.34,198.93,196.96,198.09,197.81,199.21,198.37,199.49,201.74,202.59,197.52,196.4,195.84,193.87,193.58,195.27,193.02,192.46,192.46,192.46,192.46,192.46,189.93,187.68,185.71,185.71,186.83,191.9,193.87,191.33,189.36,195.27,198.37,195.55,193.58,192.46,192.74,191.33,187.68,189.36,189.36,188.24,193.02,196.12,195.84,199.49,199.49,196.68,197.81,198.37,198.09,199.21,203.15,204.84,204,204.56,204.84,204.84,203.71,201.74,200.62,204.56,204.56,204.84,202.59,204.28,200.34,201.74,201.18,204.28,205.4,206.81,204.84,205.68,206.25,205.12,206.53,210.47,211.03,213.56,213.56,215.53,219.47,220.88,220.88,223.97,216.66,215.53,215.53,215.25,210.19,207.09,205.97,205.68,207.93,204.28,199.77,201.74,210.19,211.31,211.59,208.22,208.5,206.53,209.34,209.06,204.56,207.09,211.59,209.06,209.34,211.03,208.5,208.5,208.5,211.59,208.22,205.97,204.84,207.65,206.25,205.4,205.68,205.12,204.84,205.12,205.97,206.53,206.53,210.75,207.37,205.12,203.15,206.25,203.71,206.25,208.5,209.06,203.43,204.84,204.84,216.38,223.13,222,220.03,224.82,224.54,227.35,231.85,230.73,239.17,236.63,240.01,237.76,237.76,235.23,235.23,236.63,235.51,231.29,225.1,222,223.97,218.35,214.12,212.44,221.16,214.69,215.81,215.81,218.06,218.06,219.47,218.35,218.35,228.76,228.76,224.25,222.85,220.6,220.32,220.32,220.03,217.78,222,220.6,218.63,220.32,213.56,217.22,218.35,211.59,206.81,206.81,213,211.87,217.78,217.78,217.5,213,211.59,215.25,221.16,223.97,219.75,224.54,228.47,229.6,225.1,226.79,227.35,228.76,229.6,229.32,230.16,230.16,230.16,238.04,245.08,245.92,247.05,247.05,246.48,237.48,243.95,246.76,243.95,244.51,237.48,233.54,236.07,230.73,226.22,227.63,228.47,227.91,236.07,233.82,223.97,200.9,204,210.19,206.53,210.19,212.44,214.12,217.22,217.22,225.66,220.32,222,220.32,220.32,218.63,214.12,213.28,214.97,208.22,209.06,209.34,204,196.96,194.15,193.87,189.93,186.27,182.61,186.55,181.2,181.2,181.2,181.2,177.55,177.27,176.14,177.83,175.01,182.05,180.64,173.04,173.04,172.48,172.48,170.51,171.64,169.67,169.67,165.73,166.85,166.85,171.64,167.42,167.98,166.57,166.01,162.35,166.29,159.26,157.29,163.48,167.7,166.29,166.57,164.04,165.17,162.07,161.23,161.23,160.38,154.76,149.13,142.37,140.41,150.53,159.54,158.41,155.6,158.69,157.57,162.92,164.04,158.41,156.16,152.5,150.82,150.82,149.41,151.1,152.22,150.25,151.94,151.94,157.29,157.85,156.44,152.5,154.47,149.41,149.13,150.53,153.07,153.07,150.82,151.1,149.69,149.69,150.25,153.07,157.29,155.88,161.23,157.85,155.6,152.22,151.66,151.1,152.79,151.1,150.25,150.53,152.79,151.1,151.1,151.1,151.1,151.1,151.1,147.44,143.5,148.28,148.85,151.94,151.1,156.44,156.72,157.01,157.01,157.57,157.57,160.1,165.17,164.32,163.76,161.23,160.95,159.26,158.41,153.35,153.35,153.35,151.94,152.79,151.1,151.1,150.82,154.47,153.91,153.91,162.07,162.07,164.6,169.39,173.61,170.23,168.26,172.76,173.89,169.39,162.63,165.45,165.45,162.07,157.85,149.69,150.53,149.13,158.69,155.32,158.13,159.26,153.91,155.04,155.6,155.88,154.76,156.72,156.72,156.72,157.01,157.01,156.16,156.16,152.79,152.79,152.79,153.63,153.63,154.19,162.07,160.1,161.51,161.23,159.82,157.01,157.29,156.72,153.91,152.5,153.91,151.66,157.29,157.85,158.13,159.82,159.82,162.63,166.29,166.29,168.26,166.57,168.54,167.42,164.04,160.95,163.48,168.26,166.57,167.42,163.2,170.23,172.48,169.39,171.07,168.26,169.39,171.07,179.52,178.11,173.61,172.76,169.95,171.64,176.14,175.86,179.23,182.05,187.68,188.8,190.77,185.71,186.83,185.71,185.42,198.09,198.65,204.28,200.9,193.87,196.12,196.68,193.58,198.37,202.03,199.77,200.06,202.31,201.46,201.46,196.96,196.96,198.37,198.65,200.9,201.18,197.81,198.65,195.84,196.12,190.21,194.43,196.4,197.24,195.55,197.24,201.18,204.28,206.53,212.16,215.25,223.41,220.03,225.94,225.94,234.95,238.32,240.29,242.26,234.38,236.92,236.07,241.98,252.53,252.53,252.53,252.53,252.53,252.53,265.62,262.52,257.74,267.3,274.9,275.46,276.03,274.34,277.43,271.53,278,287,279.97,282.78,292.91,302.48,312.61,295.16,283.06,279.12,275.46,283.06,291.22,290.1,289.25,273.49,283.06,275.18,271.53,283.06,266.74,272.09,279.4,289.25,291.22,282.78,283.62,290.94,294.03,295.72,305.01,308.1,305.01,303.88,301.91,306.42,294.88,289.25,303.6,302.76,299.1,310.92,313.73,312.61,312.61,329.21,336.24,337.37,337.37,361.56,388.58,390.83,396.74,390.55,391.11,390.55,387.17,394.77,404.9,418.96,420.09,408.55,420.65,428.53,427.97,427.97,448.79,456.95,452.17,451.6,423.19,471.3,475.8,448.23,446.26,468.2,466.52,472.14,502.53,509.85,509.85,509.85,509.85,534.61,534.89,543.05,562.75,572.59,613.39,609.17,609.17,548.96,484.52,539.11,529.54,488.18,528.7,534.61,528.7,516.32,530.95,545.58,586.66,564.15,561.06,524.2,533.76,531.8,506.75,506.75,496.06,470.46,533.62,501.97,523.92,543.33,552.9,592.29,574,579.63,565.56,581.04,593.7,611.99,607.77,603.55,616.21,611.99,631.68,617.61,631.68,624.65,635.9,620.43,620.43,654.19,654.19,748.45,763.93,755.49,803.32,785.03,799.1,832.86,761.11,790.66,775.18,776.59,842.71,823.02,823.02,841.31,863.82,842.71,891.95,981.99,1014.35,1014.35,989.03,925.72,831.46,906.02,851.15,841.31,907.43,948.23,965.11,974.96,1019.98,996.06,994.65,872.26,958.08,1008.72,955.26,908.84,939.79,884.92,804.73,870.85,894.77,832.86,780.81,782.22,801.91,716.09,740.01,786.44,717.5,717.5,686.55,728.76,732.98,759.71,702.03,714.69,619.02,586.66,582.44,738.6,673.89,675.3,692.18,648.56,649.97,647.16,673.89,718.91,754.08,772.37,772.37,755.49,696.4,762.52,792.07,723.13,723.13,735.79,748.45,723.13,731.57,734.38,704.84,703.43,718.91,759.71,758.3,758.3,756.89,730.16,700.62,699.21,713.28,710.47,734.38,770.96,778,803.32,803.32,803.32,759.71,766.74,755.49,776.59,776.59,776.59,765.33,755.49,737.2,737.2,704.84,652.79,652.79,590.88,606.36,613.39,595.1,628.87,603.55,606.36,599.32,624.65,680.92,652.79,633.09,644.34,617.61,613.39,566.97,530.95,534.33,559.65,579.63,585.26,579.63,553.74,535.45,547.83,554.02,515.19,499.44,532.92,480.3,481.99,503.94,539.39,543.61,550.08,565.56,531.23,521.95,526.17,513.22,525.89,494.94,493.81],"어플라이드 머티어리얼즈":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.09,100.44,103.31,101.59,101.37,101.91,101.81,103.16,102.81,102.81,104.16,102.81,102.06,100.84,100.84,99.81,100.75,100.31,100.13,102.44,103.53,104.59,104.09,105.59,105.59,104.06,105.28,105.47,105.75,105.47,106.34,107.56,106.19,109.5,107.31,107.03,109.47,109.19,110.34,109.94,111.06,111.25,110.66,110.37,110.81,110.09,110.91,109.94,111.47,111.47,114.31,114.09,113,113.44,113.84,113.19,115.16,114.03,115.22,115.19,115.53,116.22,116.81,119.12,120.12,119.59,121.62,122.03,122.75,123.66,120.56,121.31,121.41,121.78,121.44,121.31,121.47,121.53,121.56,121.53,121.88,119.94,120.56,121.66,121.44,119.38,118.03,117.25,117.25,118.81,118.91,122.66,124.66,124.34,126.37,127.47,127.22,129.16,126.91,130.31,130.34,129.84,130.06,130.72,129.81,131.38,133.97,135.87,135.75,138.5,140.84,133.62,137.22,137.75,139.78,140.34,139.47,140.69,142.19,142.19,142.38,143.38,143.75,146.25,146,145.53,147.69,148.22,139.81,138.56,140.16,137.44,134.87,134.72,138.41,135.5,136.31,135.44,137.78,135.16,130.91,133.41,129.5,129.09,128.16,128.16,131.62,131.59,136.06,138.16,141.88,141.5,141.56,144.12,144.22,145.69,147.44,147.66,146.28,146.19,145,148.28,143.88,141.41,138.47,137.81,133.53,133.44,133.81,137.37,137.19,136.91,131.34,134.63,136.81,137.13,138.94,134.75,138.44,135.34,138.91,137.56,136.63,135.34,136.34,137.56,142.09,141,140.94,140.94,139,139.78,141.31,138.59,142.44,142.66,144.12,147.03,147.31,150.16,150.81,147.75,147.34,149.28,144.78,143.5,152.63,158.19,162.78,162.75,162,161.25,160.72,163.75,164.66,164.34,166.34,166.59,168.56,172,172.28,172.94,172.91,175.28,176.16,176.19,172.81,174.78,177.16,174.69,176.34,174.09,175.81,176.72,176.03,176.47,177.87,173.37,176.13,178.22,176.31,174.28,180.75,176.53,180.06,183.75,180.25,180.25,180.97,177.94,179.16,165.34,164.91,162.22,155.53,156.5,159.41,163.44,160.72,161.31,157.72,158.62,160.34,164.19,166.88,165.5,166.53,162.16,162.69,162.69,159.53,161.5,161.63,159.75,165.75,168.69,169.66,170.62,174.75,171.44,166.56,166.25,167.03,167.03,170.31,179.19,179.38,179.38,179.56,180.59,177.75,174.25,178.5,172.91,166.81,167.59,166.5,158.38,150.97,157.03,152.16,142.97,150.25,154.69,154.84,162.37,168.72,171.97,171.97,177.06,175.41,175.22,178.16,183.78,180.12,179.97,178.34,181.34,180.09,187.47,185.69,185.53,192.53,190.53,186.53,188.22,188.37,185.75,182.81,185.09,189.94,184.25,173.06,182.72,173.25,168.94,173.78,173.78,165.28,168.69,173.63,169.66,163.56,165.69,171.25,171.72,176.34,175.22,177.72,180.81,171.03,159.97,159.66,156.81,152.25,153.56,157.78,154.38,155.22,159.09,157.91,158.47,164.25,164.34,167.03,169.16,173.53,171.38,172.69,169.03,172.41,168.62,154.72,156.25,157.03,157.31,158.66,158.91,158.91,162.56,161.22,158.69,163.25,163.41,165.34,164.16,160.16,159.84,155.91,158.94,159.31,155.28,154.09,151,151.72,151.81,153.09,149.87,145.97,145.84,141.41,141.53,144.34,142.75,140,140,142,144.16,145.38,146.06,141.25,142.75,144.16,144.72,147.81,150.87,145.84,146.12,145.09,143.47,143.62,147.41,150.94,149.72,151.97,149.91,150.34,152.63,154.62,155.09,156.81,153.62,150.41,150.78,151.19,148.47,148.22,136.78,136.03,136.75,134.34,133.72,133.53,136.72,135.63,134.69,134.81,134.44,134.44,133.19,132.81,125.84,124.53,123.75,122.44,119.97,121.53,122.19,120.94,122.47,122,123.09,123.84,122.19,120.56,119.56,119.84,120.78,119.81,121.56,121.62,118.41,116.38,114.34,111.63,107.59,102.47,105.28,104.47,108.62,109.25,106,107.16,104.78,104.75,99.41,102,101.13,97.25,101.31,102.75,110.47,110.22,107.25,108.97,110.16,109.19,107.12,101.94,104.66,104.94,109.44,110.63,107.56,111.78,109.97,109.97,109.53,112.53,112.5,115.97,114.19,116.5,119.81,110.72,110.72,108.41,105.12,106.78,106.31,106.88,105.34,102.03,102.09,104,98.53,96.56,94.72,90.59,90.59,95.75,98.59,101.19,102.31,104.62,98.56,105.31,107.19,102.84,107.19,108.62,108.69,105.81,105.47,105.12,107.94,111.59,111.59,107.62,107.22,118.19,122.47,120.94,119.38,123.75,122.13,122.84,121.56,122.25,125.87,124.75,124.31,124.69,127.16,127.66,127.22,122.19,122.19,122.81,121.88,121.34,123.22,123.94,123.69,121.19,119.81,120.5,122.13,121.66,118.97,117.41,117.94,120.34,120.97,120.62,121.66,126.22,125,126.16,123.66,129.16,124.56,123.13,123.84,121.66,120.34,123.94,128.53,128.09,132.59,133.19,134.5,134.12,131.28,131.78,132.72,134.34,133.47,136.63,137.16,137.34,137.34,136.84,136.97,138.94,138.91,139.56,138.25,137.72,135.56,136.56,137.37,134.72,131.41,129.94,127.94,127.5,122.16,125.03,129.69,130.19,133.44,126.09,128.97,126.53,124.81,123.44,123.44,121.91,123.03,124.22,120.91,121.19,126.31,126.84,129.31,129.72,134.81,136.72,129.69,130.16,128.84,126.56,132.22,132.91,135.03,134.25,132.28,131.19,136.19,139.66,140.34,142.75,139.56,139.59,139.59,137.44,135.78,137.41,139.75,141.5,145.34,144.62,143.78,144.44,150.53,149.41,158.53,159.47,162.94,158.81,158.56,158.34,158.53,154.28,151.47,148.59,142.06,144.78,145.88,149.56,147.34,145.19,150.19,145.97,147.37,145.72,147.19,146.03,146.34,146.97,141,142.53,142.22,143.44,147.84,150.06,150.06,148.78,154.72,157.34,156.56,158.31,156.84,161.13,160.16,160.47,159.12,160,162.78,161.5,159.25,161.75,159.87,162.28,162.97,154.47,155.94,156.31,154.56,155.12,159,158.28,154.09,158.88,159.41,161.72,162.31,165.34,161.13,162.94,161.5,164.5,162.44,157.91,172.09,174.13,177.97,173.5,172.53,169.56,173.31,174.19,174.63,174.44,174.81,175.09,176.84,176.31,178.5,178,193.94,194.84,190.44,186.41,176.37,174.81,182.12,179.91,182.16,182.16,180.94,177.19,172.94,175.28,174.5,176.87,176.87,176.94,184.5,188.63,187.09,187.37,189.97,188.69,189.59,193.16,190.88,192.19,192.19,191.59,191.16,190.41,190.75,194.38,191.28,187.16,192.56,192.44,193.66,192.09,193.16,194.84,193.53,197.53,196.41,196.41,197.5,199.66,199.66,193.75,184.53,188.09,186.94,188.28,181.22,186.63,196.91,199.37,197.47,192.84,196.62,201.41,204.28,210.53,208.91,208.91,203.63,210.66,207.5,200.84,190.88,183.94,186.91,178.13,181.62,188,181.38,189.13,184.78,180.59,162.72,175.53,164.03,140.97,159.03,126.66,140.19,122.44,125.59,118.72,125.53,141.06,139.78,153.75,140.78,147.81,143.19,135.31,135.13,132.12,144.22,148.63,160.81,154.97,154.97,155.88,163.97,157.41,163.22,166.25,158.22,151.03,162.84,159.06,161.69,159.47,157.56,169.81,155.25,146.53,148.69,152.66,157.81,160.16,168.16,168.78,163.53,160.91,170.09,162.63,169.88,173.34,177.75,171.94,169.97,169.97,172.31,176.25,170.84,175.56,174.03,174.34,180.66,181.66,188.09,187.19,186.84,187.06,173.16,176.72,178.28,182.94,187.5,188.69,190.47,191.47,190.13,187.41,187.44,182.44,184.56,188.91,186.5,190.63,190.63,198.31,194.31,196.16,198.41,195.59,192.22,195.44,194.06,194.81,194.69,199.16,199.41,200.69,198.84,189.44,196.91,194.69,197.66,201.31,201.03,203.16,202.66,202.72,198.78,198.66,203.87,201.44,207.81,203.34,211.31,209.19,207.59,205.84,199.34,194.59,199.19,200.16,199.25,193.84,197.09,192.5,193.41,203.38,192.06,190.5,190.5,173.84,172.5,172.25,171.88,176.44,178.75,176.47,176.06,175.47,179.12,180.91,178.91,180.59,181.97,185.5,186.41,185.78,189.53,181.91,189.37,188.75,191,195.62,197.78,202.13,202.16,199.94,198.47,196.88,193.91,194.56,194.09,192.81,190.47,185.97,183.84,179.12,185.94,185.09,188.53,193.22,202.69,218.59,220.41,222.81,216.84,222.38,218.13,227.53,232.75,232.41,236.59,241.41,239.75,251.56,259.22,253.56,253.56,258.31,257.75,263.34,266.53,269.06,277.62,278.56,280.47,274.44,274.66,275.94,276.56,276.47,276.72,273.44,269.03,270.03,267.62,262.59,266.66,266.66,265.22,263.34,271.81,269.69,271.47,280,283.84,295.5,298.62,306.12,312.53,306.41,330.63,322.31,322.31,341.31,337,337.41,332.28,337.88,329.78,308.06,316.09,302.13,316.28,323.72,312.09,322.62,314.72,331.84,329.31,330.87,353.13,364.69,364.69,369.84,361.59,354.47,373.31,360.09,362.94,383.78,356.03,369.34,382.03,367.19,360.75,338.25,354.53,330.25,356.94,352.13,366.22,357.16,359,370.31,374.69,357.12,358.94,372.91,363.69,378.44,374.13,402,392.84,396.13,417.5,442.25,442.25,447.03,436.06,434.81,435.47,434.09,421.88,422.19,419.19,420.03,417.91,409.03,401.84,422.03,411.72,421.44,429.06,427.44,424.03,423.09,414.72,415.16,402.25,407.16,411.66,415.47,389.66,386.09,359,374.75,390.09,386.16,380.66,390,407.22,402.06,420.56,429.69,427.81,430.69,431.66,431.66,431.91,434.41,426.19,437.03,434.28,424.56,420.78,428.63,427.56,434.47,433.25,428.06,429.13,410.09,415.78,417,423.44,432.06,425.59,440.59,443.5,445,431.09,431.75,431.75,427.44,421.47,414.16,421.56,427.5,425.91,423.91,416.25,400.56,401.94,412.41,431.25,428.69,432.59,432.75,421.56,428.78,429.69,437.28,443.78,444.25,446.12,444.59,445.78,443.75,431.44,421.31,403.81,405.94,411.53,402.5,398.03,403.75,397.5,410.91,410.75,415.06,414.03,426.72,425.16,422.28,417.06,420.16,424.47,424.47,426.53,417.37,421.88,427.62,435.75,437.94,441.34,450.28,440,423.53,422.44,431.56,440.97,443.5,446.06,415.28,400.84,402.28,403.53,391.25,400.22,395.37,399.62,394.44,398.44,396.13,400.66,412.72,411.22,416.5,420.63,418.69,416.69,424.78,424.25,412.5,413,425.06,427.03,435.97,441.28,446.09,469.16,479.03,478,488.41,470,480.94,490.06,488.34,493.31,487.44,496.06,468.84,461.09,465.37,465.66,465.66,447.78,472.56,459.97,473.97,457.78,455.72,460.56,490.28,491.53,477.03,477.28,459.69,461.66,480.19,458.44,456.72,453.16,473.19,476,485.91,485.91,508.5,498.87,503.06,493.69,491.75,499.78,494.88,480.44,488.56,471.28,467.47,476.41,498.59,491.19,521.88,521.88,476.13,447.09,434.84,422.06,435.28,415.59,423.69,406.72,413.91,431.81,433.16,439.87,426.59,423.66,425.41,433.59,450.62,436.78,414.03,412.06,437,440.5,426.47,416.72,416.72,407.06,399.56,416.94,424.13,419.37,405.03,416.19,408.25,392.94,372.56,387.97,401.94,390.53,386.37,375.41,388.78,407.75,412.47,422.31,419.37,423.37,410.69,433.09,428.31,430.19,442,424.38,411.88,398.16,404.5,380.34,372.91,382.5,374.87,363.25,358,365.19,354.25,354.25,358.97,365.81,368.41,361.53,352.5,357.72,340.37,340.03,358.22,344.84,353.03,355.63,371.28,354.59,351.56,330.47,334.94,324.75,333.63,349.56,345.25,365.12,347.94,346.06,332.69,343.53,333.09,339.16,359.59,373.38,373.38,366.53,357.69,366.66,359.25,359.38,361.47,351.44,335.12,318.37,301,301.94,304.44,279.97,280.72,280.72,297.41,293.56,291.5,304.25,305.03,296.94,287.31,284.31,269.59,269.59,268.75,270.5,283.59,284.97,276.94,277.28,278.38,286.47,295.22,291.06,306.97,319.47,324.5,317.72,315.63,309.09,323.31,328.63,331.19,332.5,328.09,340.66,347.06,342.56,336.97,311.44,328.28,329.78,344.94,343.06,339.03,331.25,338.34,326.97,315.03,318.53,317.13,328.13,308.75,301.69,295.37,293.97,286.91,285.12,285.12,282.16,287.31,293.09,301.59,300.94,282.47,283.25,277.87,277.72,280.38,275.38,272.16,265.75,263.41,259.19,262.97,268.75,263.81,256.03,269.53,279.41,278.81,275.38,258.12,247.47,238.44,237.53,248.19,233.81,232.53,235.09,241.44,245.81,257.56,265.44,273.53,275.44,270.44,280.38,275.91,280.59,274.25,269.69,286.56,297,304.56,294.94,327.47,345.41,336.28,345.19,325.69,326.41,327.19,328.56,334.5,336.47,336.47,330.69,323.34,322.66,342.5,334.41,333.47,332.59,327.22,331.59,339.41,335.44,341.78,349.59,342.62,326.75,327.28,324.97,323.44,330.94,305,303.81,303.81,297.94,294.47,303.56,304.31,304.31,302.28,310.34,306,325.84,332.78,337.63,343.94,344.37,343.66,343.66,341.91,342.81,331.75,342.66,356.75,353.09,356.09,361.19,351.56,338.12,348.41,371.91,388.31,374.94,367.78,376.62,362.34,362.75,358.66,364.16,370.13,373.31,360.59,360.75,360.75,347.75,345.03,352.84,347.84,350.22,362.97,366.44,370.16,371.75,370.44,363.66,370.78,365.75,357.47,362,376.06,370.25,383.84,383.12,387.63,376.25,371.44,383.69,373.53,371.47,363.75,374.53,381.59,383.84,382.25,375.38,366.62,357.66,357.66,364.06,363.69,353.63,354.59,352.81,349.34,347.72,344.81,357.47,354.56,355.03,345.66,344.72,349,353.22,352.97,350.5,354.03,351.41,362.69,361.72,355.75,360.66,360.81,362.78,378.47,377.87,392.81,406,396.72,395.47,389.03,380.41,407.72,425.19,425.19,426.78,416.56,421.34,420.72,417.91,418.56,421.91,425.62,425.37,437.53,443.09,441.16,437.84,434.16,434.16,432.88,427.09,434.12,425.22,436.88,457.97,450.09,450.72,451.69,454.59,454.59,444.56,438.69,436.16,439.25,429.87,434.03,445.78,446.06,454.69,451.59,443.06,418.87,426.25,432.34,437.69,434.44,456.69,474.78,473.72,476.97,460.41,461.91,455.19,469.94,462.53,453.63,451.91,433.84,443.41,437.75,432.03,429.97,445.81,464.91,462.03,462.5,445.38,451.13,454.44,468.69,471.72,477.37,481.22,481.22,480.03,478.69,463.22,461.03,458.47,449.91,451.81,451.78,432.03,438.34,430.34,428.03,422.47,425.53,426.84,419,422.06,431.94,432.66,435.97,427.25,435.31,435.25,438.41,437.97,441.87,444.31,453.13,441.06,440.63,446,442.03,420.09,419.12,419.47,421.56,406.59,408.87,410.31,409.47,413.59,422.78,432.84,436.72,438.63,442.94,450.72,447.41,470.87,467.94,481.5,485.53,483.78,464.34,476.78,466.41,467.12,467.12,469.81,471.28,462.69,466.75,468.06,473.72,463.34,456.72,452.19,463.72,461.63,484.81,491.31,490.59,505.44,506.09,501.13,507.28,490.37,504.34,506.41,506.41,513.37,513.16,509.75,506.47,482.41,473.28,466.59,465.63,473.62,471.97,468.16,474.84,472.66,472.66,480.5,479.28,501.06,524.81,525.94,522.03,544.19,539.47,521.56,526.5,519.5,513.44,521.78,525.56,534.66,527.19,534.06,543.41,580.75,579.81,563.47,581.84,586.44,623.66,623.66,591.06,594.78,624.16,616.13,636.09,633.94,617.31,630.06,657.03,654.66,648.09,663.03,664.41,642.37,629.28,640.44,626.75,627.34,620.78,627.28,629.19,640.81,658.75,657.03,651.44,645.84,650,644.47,644.47,652.16,644.09,648.06,635.59,649.53,653.25,657.53,653.91,665.56,649.56,642.75,654.62,624.66,607.25,593.03,592.06,603.88,612.69,617.19,635.56,641.44,620.78,606.22,618.47,637.78,652.69,647.88,648,644.78,655.41,645.72,655.69,679.66,668.84,662.75,687.34,686.88,681.72,681.09,690.28,690.28,691.63,684.53,676.69,672.13,669.41,663.19,698.03,692.97,692.91,713,718.66,742.66,742.34,740.72,758.94,774.47,774.47,749.97,735.66,718.25,732.09,725.53,726.66,737.47,741.91,752.69,760.34,760.34,758.09,769.66,785.84,796.78,753.94,760.62,767.34,768.25,687.72,680.16,657.06,698.34,686.41,645.41,632.25,645.22,642.41,614.81,663.12,613.44,568.16,568.41,572.84,557.84,595.47,597.44,603.41,627.5,630.09,661.97,649.69,659.19,644.25,653.5,625.62,633.34,613.22,611.78,602.78,603.06,616.44,616.44,573.03,569.94,563.25,546.09,554.84,556.41,581.06,572.53,588.97,586.19,589.34,581.69,614.72,600.5,606.37,614.94,616.59,655.03,640.37,631.41,616.25,628.59,623.72,631.16,625.41,627.75,640.81,637.38,640.81,668.41,596.94,576.84,572.63,582.38,576.44,571.88,570.94,574.22,582.88,579.19,594.12,579.06,567.44,573.06,568.19,582.75,586,606.53,600.09,589.25,583.16,571.22,581.25,527.75,533.53,529.09,532.78,549.22,546.5,545.47,541.25,535.38,535.38,545.97,572.72,572.38,566.13,537.59,540.69,537.06,525.53,534.78,528.38,529.22,529.41,532.31,517.03,504.5,511.22,523.31,526.16,526.16,523.59,521.34,511.37,508.22,512.09,531.44,554.62,555.69,553.09,553.09,536.41,533.94,542.66,557.44,582.75,600.16,600.16,602.72,610.97,595.94,583.59,545.53,540.16,547.75,567.88,563.59,558.75,558,564.59,571.25,562.5,573.94,572.5,565.28,575.84,528.75,528.75,537.5,543.94,550.03,537.44,526.78,517.31,526.59,489.5,493.97,475.41,477.72,485.38,473.56,486.5,468.72,459.34,465.81,468.59,486.44,485.81,479.72,482.69,482.44,475.37,484.22,480.12,470.87,461.5,453.31,453.5,455.19,461.72,423.47,396.72,415.16,403,467.91,432,452.94,451.66,454.53,431.84,429.56,429.56,423.62,432.19,448.69,469.28,473.59,471.22,467.34,470.97,465.5,484.69,483.16,478.22,486.91,487.5,486.28,524.97,540.72,544.19,546.09,517.41,518.56,517.91,506.97,501.63,492.22,492.22,505.72,504.97,498.37,489.84,491.47,505.44,506.03,513.09,521.06,530.59,543.03,539.97,546.88,533.09,551.72,544.03,540.12,540.12,529.56,537.38,563.06,572.09,573.5,572.53,572.09,574.25,593.78,597.03,597.03,596.19,609.34,610.59,618.84,618.53,615.94,622.78,608.78,601.63,595.13,601.91,584.81,584.41,587.87,580.28,594.59,588.78,591.84,562.69,562.47,571.31,559.84,556.69,572.34,577.72,576.19,588.91,593.84,588.25,505.5,511.03,506.94,503,499.5,507.78,506.22,514.09,513.72,516.47,502.37,502.37,492.41,488.28,494.5,508.59,506.41,510.94,510.69,531.72,524.38,534.16,542.31,556.66,593,594.06,626.63,627.72,629.5,623.75,637.25,640.47,639.81,680.44,698.72,679.78,699.72,661.12,679.72,688.44,656.09,685.87,681.84,711.19,711.63,703.09,712.91,706.25,689.25,713.97,714.84,722.91,711.37,736.72,726.72,728.44,742.84,719.34,752.78,729.78,718.97,734.63,714.59,721.03,697.59,706.28,714.72,703.5,734.78,688.22,700.03,721.59,757.69,781.16,781.16,788.28,796.09,829.16,839.47,842,837.5,838,834.81,859.84,844.09,810.03,816.47,808.87,775.84,792.19,801.28,809.41,813.22,814.94,814.94,818.44,822.03,812.41,803.09,840.22,888.5,925.03,913.13,880.13,941.19,960.12,952.72,943.41,997.12,1021.91,1021.91,994.47,1016.37,996.22,1007.44,998.31,1039.72,1052.34,1066.69,1007.25,1026.25,995.84,930,949.97,1007.84,1033.03,1028.34,1062.13,1026.22,1109.09,1109.09,1122.28,1154.06,1155.72,1173.06,1167.34,1181.03,1234.22,1174.13,1163.44,1163.06,1097.88,1118,1082.91,1014.81,1059.19,1080.88,1097.09,1053.97,1067.28,1081.81,1101.44,1092.09,1116.28,1115.81,1130.59,1168.72,1154.19,1057.97,1053.66,1009.75,1068.09,1105.62,1088.97,1088.97,1101.94,1107.22,1205.38,1243.16,1248.41,1236.66,1236.38,1232.06,1218.44,1240.44,1223.81,1232.28,1260.88,1262.22,1303.25,1265.19,1190.97,1195.59,1232.78,1215.87,1223.06,1283.81,1339.44,1283.25,1360.75,1386.31,1347.5,1364.41,1376.75,1364.44,1292.41,1271.59,1333.91,1335.5,1350.5,1350.5,1421.53,1400.78,1405.25,1406.44,1431.78,1531.41,1564.91,1567.81,1415.66,1538.03,1560.03,1553.16,1727,1772.66,1830.56,1775.72,1852.87,1928.47,1928.47,2000.56,1830.88,1840.53,2087.5,1958.88,2170.75,2259.38,2034.09,1884.5,1884.5,1852.47,1732.81,1782.81,1839.56,1882.81,1798.09,1861.56,1810.72,1752.91,1655.19,1642.81,1764.22,1731,1758.75,1675.78,1615.28,1488.94,1363.91,1568.03,1586.47,1619.41,1708.19,1669.5,1648.37,1684.81,1631.62,1642.53,1712.97,1670.44,1584.94,1672.84,1607.28,1550.53,1550.66,1538.5,1513.09,1500.13,1499.25,1507.37,1442.72,1432.47,1380.78,1370.19,1362.22,1420.97,1420.97,1477.47,1465.16,1418.78,1426.53,1325.66,1316.16,1298.06,1304.37,1389.28,1450.75,1476.44,1482.44,1482.03,1515.63,1521.13,1600.03,1598.06,1654.06,1687.62,1694.63,1657.09,1627.03,1592.41,1584.47,1554.78,1450.75,1395.72,1343.78,1279.03,1290.97,1265.56,1277.94,1173.69,1178.87,1211.22,1237.28,1300,1317.69,1219.03,1170.41,1193.5,1154.37,997.66,1039.75,1157.97,1164.16,1234.62,1190.47,1157.81,1094.53,1091.34,1100.94,1059.16,945.72,1083.97,1011.75,972.44,972.44,1006.38,1036.34,1079.87,1035.09,1075.25,1005,975.19,988.69,1018.69,927.81,968.34,968.34],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,102.97,103.25,102.68,105.23,105.35,108.5,107.94,108.33,110.87,110.87,114.08,114.19,111.56,111.05,111.05,112.76,117.96,117.84,119.01,120.19,119.46,119.38,119.31,123.55,123.55,122.42,123.87,126.67,127.18,129.36,132.31,132.24,131.22,131.45,130.24,130.92,129.52,130.72,130.61,133.96,133.8,136.19,139.9,139.91,145.82,146.02,145.38,139.77,141.47,141.47,144.15,142.13,133.03,133.56,127.96,129.91,129.93,130.17,130.73,130.55,129.18,128.29,127.27,126.64,127.93,134.07,132.9,136.18,135.89,136.11,130.27,132.52,132.4,136.76,140.43,144.18,144.15,144.43,144.62,155.13,157.82,153.3,155.23,157.22,162.34,160.43,154.26,157.98,157.98,156.65,156.03,158.77,157.21,158.81,160.07,163.07,161.19,160.39,163.21,167.76,165.72,161.63,153.54,160.24,159.64,166.95,169.01,167.91,168.79,164.15,164.74,159.08,162.69,161.53,161.28,157.91,161.21,164.65,168.97,168.97,174.14,177.21,176.88,176.61,180.49,183.37,186.9,192.28,185.69,186.57,195.37,197.82,195.05,193.01,192.17,193.44,195.6,198.83,199.27,196.17,188.31,192.92,187.47,187.92,183.25,183.25,169.98,160.49,162.77,164.24,170.05,171.24,168.07,170.34,166.07,170.58,169.03,171.45,170.66,178,176.48,178.69,173.81,174.13,168.1,166.07,169.36,180.37,185.48,184.57,189.79,188.92,184.69,185.97,189.06,188.29,188.59,182.88,180.56,175.58,177.39,183.32,183.41,180.87,179.63,180.51,183.54,184.95,184.69,184.69,181.67,179.04,182.2,178.45,189,188.51,190.32,196.25,197.38,200.07,194.93,194.31,190.45,182.45,179.28,179.42,177.19,176.48,177.26,177.48,180.92,184.49,184.65,185.46,178.22,184.79,184.27,184.84,184.78,182.2,184.87,186.9,182.82,179.34,175.14,175.31,169.33,169.5,166.75,166.34,172.29,166.86,155.52,159.07,157.35,159.04,158.18,157.45,157.45,163.9,160.42,161.77,162.4,163.72,160.44,165.16,162.45,162.45,163.98,164.64,165.02,159.82,160.5,159.29,158.6,157.82,162.79,161.74,163.76,170.92,177.22,176.18,175.59,178.48,176.1,172.06,170.96,172.35,169,169,164.89,161.95,163.88,161.8,166.57,164.87,163.5,164.52,174.82,173.41,173.99,175.62,174.72,174.72,176.72,180.41,179.06,181.89,182.69,183.33,179.75,175.46,178.17,181.64,179.71,184.12,181.49,178.64,173.12,173.55,179.29,163.82,161.32,164.08,168.2,167.49,173.61,174.34,174.34,173.97,173.21,179.89,182.95,185.74,182.4,178.28,171.97,174.15,173.23,170.56,172.69,171.02,170.02,179.55,177.64,169.74,169.2,167,162.95,161.38,164.49,160.63,156.7,158.07,145.08,133.96,138.3,138.3,131.21,139.03,149.11,158.87,155.54,150.53,158.34,156.38,152.82,156.08,151.33,149.5,152.45,155.94,150.83,147.26,147.31,145.87,148.36,152.82,152.73,155.86,156.5,147.82,152.83,157.34,156.92,159.46,158.51,156.45,151.73,147.68,148.87,147.87,143.85,147.84,142.91,145.02,144.39,144.91,144.91,147.46,151.6,147.97,151.65,154.21,151.29,166.03,164.26,165.08,172.58,178.13,179.17,185.9,186.13,192.71,183.21,188.23,180.59,173.38,173.06,177.73,179.03,181.85,178.22,174.13,161.54,161.54,160.66,160.53,165.52,167.58,165.75,164.58,165.71,161.15,167.69,168.29,166.41,162.96,157.56,154.57,160.44,159.36,154.44,150.79,154.93,156.34,181.65,180.93,177.72,197.25,192.45,183.16,184.74,185.22,180.66,176.01,174.32,158.76,160.29,167.28,167.15,166.35,167.76,165.91,162.06,158.5,157.54,156.76,156.76,150.16,145.89,146,136.8,148.37,145.22,150.98,150.42,153.41,153.22,148.09,155.39,155.03,155.43,155.73,156.42,160.88,159.81,137.59,161.46,156.43,153.2,146.46,136.13,130.21,136.57,133.49,131.08,134.48,134.9,143.74,141.24,137.15,135.11,135.61,152.86,149.92,163.62,171.96,174.01,171.44,175.29,178.91,180.02,177.42,177.24,180.93,182.61,182.15,172.16,176.03,178.77,181.07,184.12,183.69,180.58,175.75,175.75,169.32,179.81,178.72,180.78,177.3,182.13,186.3,186.93,186.93,188.67,186.03,189.76,190.59,190.51,195.81,190.05,181.06,175.14,173.03,163.89,166.17,153.51,153.51,169.46,164.28,173.5,172.95,161.16,156.09,165.09,174.07,174.27,175.92,179.27,180.46,173.78,178.99,179.83,180.49,157.08,157.08,155.34,149.45,151.49,154.36,154.02,154.58,160.46,159.55,162.25,162.6,167,164.85,159.8,158.91,162.57,162.04,160.15,157.86,160,160,158.83,157.23,151.34,153.15,155.26,154.79,163.56,166.23,153.19,148.29,143.71,143.55,143.74,147.66,151.18,147.25,150.16,150.68,143.13,140.05,139,142.18,142.4,137.47,135.33,139.15,142.82,144.79,145.43,150.28,148.56,151.64,139.16,142.89,141.97,141.51,143.46,139.49,139.12,138.43,142.06,140.95,142,142,136.54,137.14,134.42,128.69,122.2,125.48,124.04,121.61,126.85,132.53,132.69,128.39,127.24,125.75,124.47,117.97,120.72,120.54,118.66,109.67,106.72,106.57,100.16,101.59,99.06,99.06,98.06,98.66,97.81,96.22,93.01,100.61,102.16,107.03,106.27,110.63,112.82,108.75,111.16,111.69,116.94,116.79,117.67,114.13,115.29,116.22,114.2,113.95,115.8,116.13,118.05,116.69,122.07,122.07,121.13,119.7,119.56,124.16,123.99,127.36,131.74,131.15,132.44,131.76,134.17,132.87,135.2,137.65,118.91,118.51,122.52,125.9,125.56,121.52,121.78,118.65,119.91,121.3,123.84,122.13,119.01,122.12,114.13,112.06,114.3,117.88,117.37,114.76,115.44,109.86,111.73,111.25,112.04,115.22,117.24,117.24,116.93,114.68,119.31,118.2,120.45,122.4,128.41,127.77,127.42,126.18,127.21,126.53,128.15,125.04,125.36,116,118.85,126.05,125.83,125.17,127.16,126.35,121.1,120.27,123.54,124.75,127.07,127.18,128.82,133.53,134.02,134.98,136.14,133.53,131.74,132.82,132.35,155.73,170.52,170.3,164.33,163.7,163.65,162.82,164.98,164.85,169.71,174.37,175.2,179.33,181.85,179.86,181.55,183.01,181.88,186.83,183.04,184.39,173.07,174.79,170.93,172.16,172.16,171.46,174.02,174.71,173.07,171.68,174.55,176.44,181.28,183.29,186.91,186.24,198.25,196.95,204.31,209.97,210.77,217.86,220.99,220.99,223.95,223.66,215.51,217.39,223.59,230.22,234.65,243.76,255.75,250.14,248.48,272.75,279.54,269.45,266.85,265.29,265.29,284.36,295.98,297.35,293.52,289.99,294.6,301.92,333.01,338.08,405.34,460.98,381.8,389.21,388.75,400.81,402.42,398.74,417.81,415.75,415.75,446.08,476.76,467.4,468.22,433.3,415.69,404.72,352.86,347.13,386.44,387.42,389.49,376.52,365.58,315.96,335.36,329.59,291.3,284.06,231.29,223.56,187.72,222.23,222.17,225.69,262.43,280.23,274.47,267.3,260.94,272.31,250.25,236.17,249.45,268.27,283.45,285.22,297.77,297.77,338.28,368.91,379.27,387.26,391.77,387.86,356.87,380.46,366.69,376.84,415.09,399.69,416,406.32,364.45,395.57,399.22,406.68,405.36,425.83,421.6,420.63,411.04,417.47,415.3,422.82,419.9,423.82,430.08,424.51,424.51,425.54,426.25,418.75,433.92,466.72,458.12,458.85,449.19,460.25,493.64,488.84,532.69,505.56,486.04,514.94,510.38,515.4,521.73,520.14,516.72,520.59,499.32,512.38,498.75,524.53,561.14,581.84,628.1,628.1,712.77,722.27,709.81,724.56,802.71,777.98,788.23,803.41,779.84,779.94,853.82,815.03,827.49,786.3,736.37,800.08,767.29,779.04,773,743.52,771.71,772.75,771.72,774.09,754.93,737.19,714.23,807.96,842.38,857.82,953.93,980.66,976.21,1040.29,1065.31,1046.72,1051.47,1118.94,1163.41,1150.24,1294.81,1234.35,1162.42,1057.53,1086.94,1086.94,858,951.72,964.87,968.46,1090.32,1168.63,1147.85,1100.22,1148.86,1167.67,1102.3,988.31,1007.61,1058.41,1094.42,1088.89,1114.72,1164.48,1078.55,1106.06,1075.66,1105.08,1106.69,1127.68,1149.25,1160.55,1198.62,1166.35,1142.42,1119.45,1096.35,1098.17,1106.35,1092.94,1092.03,1103.47,1054.98,1067.48,1008.26,1040.66,1101.44,1093.85,1138.31,1117.16,1094.58,1066.26,1083.85,1069.9,1061.42,1060.36,1147.46,1264.46,1297.28,1272.18,1355.95,1443.07,1491.45,1491.45,1522.01,1474.82,1519.41,1477.99,1541.81,1556.51,1667.52,1688.61,1570.65,1629.35,1584.97,1662.5,1645.4,1618.17,1704.26,1805.85,1688.56,1663.83,1678.48,1719.51,1719.51,1724.5,1730.47,1805.28,1833.58,1896.2,1910.07,1964.3,2120.36,2286.6,2107.75,2207.14,2220.05,2195.6,2146.65,2146.65,2194.43,2209.76,2195.58,2199.86,2288.62,2294.57,2245.39,2170.74,2061.87,2182.12,2267.81,2220.78,2208.57,2214.39,2243.47,2207.19,2091.2,2108.97,2120.56,2120.56,2068.86,2073.87,2045.89,2030.09,1856.52,1815.83,1928.03,1772.64,1755.18,1866.73,1783.61,1697.24,1614.72,1553.68,1462.87,1750.19,1735.85,1817.8,1802.55,1839.47,1758.77,1823.55,1697.14,1701.58,1740.89,1720.52,1637.66,1663.96,1607.62,1588.34,1651.56,1735.51,1719.46,1719.46,1795.59,1797.07,1743.41,1776.75,1759.13,1823.99,1980.77,1902.59,1919.79,1922.21,1856.86,1868.19,1933.48,1870,1895.23,1918.1,1831.16,1804.29,1759.08,1843.37,1779.61,1750.25,1743.34,1724.11,1747.05,1634.46,1603.7,1532.74,1485.45,1532.35,1498.8,1501.51,1464.06,1524.66,1509.33,1575.74,1571.19,1608.71,1639.17,1624.54,1624.54,1621.11,1572.31,1488.44,1556.54,1572.34,1568.34,1555.84,1585.3,1584.71,1604.97,1557.35,1571.66,1602.14,1619.58,1613.13,1620.62,1706,1766.41,1745.75,1789.53,1768.85,1766.1,1761.47,1764.02,1764.02,1713.82,1675.02,1696.23,1706.98,1781.69,1737.1,1697.71,1690.48,1673.91,1679.1,1716.21,1702.67,1687,1671.72,1708.73,1675.36,1681.08,1759.99,1785.58,1843.97,1844.15,1847.22,1856.86,1816.5,1854.6,1844.8,1839.16,1876.66,1863.46,1782.91,1729.75,1790.24,1749.91,1767.55,1835.21,1840.9,1847.94,1821.86,1849.82,1899.16,1911.66,1907.42,1903,1906.07,1906.07,1956.35,1958.82,1961.39,1913.09,1930.57,1934.44,1963.91,1966.92,1973.42,1897.24,1921.17,1953.8,1958.22,2012.13,2056.23,2020.37,2030.11,2014.97,2014.29,2030.69,2028.24,2033.86,2062.07,2040.98,2057.74,2093.54,2107.47,2126.28,2190.48,2260.85,2245.67,2249.65,2322.92,2363.66,2662.94,2646.23,2696.72,2798.52,2894.56,3140.34,3045.26,3154.03,3195.73,3175.41,3021.72,2659.41,2774.91,2763.37,2685.18,2633.14,2740.55,2829.63,2848.78,2954.48,3005.95,2881.65,2899.76,2899.76,2811.2,2954.3,2974.48,2845.19,2818.17,2637.24,2621.76,2732.81,2777.53,2608.22,2642.6,2511.07,2490.54,2535.96,2408.46,2423.14,2338.36,2438.63,2621.39,2772.44,2772.44,2842.44,2828.22,2822.3,2781.12,2745.88,3117.45,2987.03,2827.31,2766.46,2668.4,2749.36,2765.68,2874.34,2680.35,2727.25,2727.25,2677.62,2587.04,2588.66,2452.58,2416.46,2386.32,2435.72,2154.29,2199.11,2433.92,2419.71,2353.22,2315.49,2399.11,2357.58,2395.68,2421.66,2350.34,2234.58,2275.53,2396.79,2399.29,2277.06,2226.73,2226.73,2134.62,1985.24,2080.68,2104.32,2261.68,2245.93,2286.26,2180.77,2178.17,2090.58,2142.08,2231.9,2178.19,2066.6,1991.3,2083.59,2183.21,2264.72,2352.52,2393.49,2582.71,2596.04,2634.52,2625.99,2836.98,2857.07,2842.57,2799.98,2818.14,2976.28,2835.47,2717.25,2747.13,2664.58,2535.81,2564.44,2656.47,2559.37,2559.37,2609.49,2671.49,2539.11,2621.16,2611.47,2593.2,2277.24,2290.47,2280.08,2262.54,2346.15,2362.55,2475.24,2269.08,2249.26,2045.19,2078.78,1907.19,1891.6,1999.66,1882.16,1978.93,1844.33,1843.32,1725.04,1753.62,1632.18,1711.79,1838.93,1973.78,1973.78,1970.22,1923.74,2013.72,1828.07,1857.4,1862.13,1885.36,1868.52,1810.24,1681.68,1721.85,1816.24,1661.12,1689.65,1689.65,1847.71,1840.31,1832.38,1915.29,1909.16,1813.62,1781.09,1749.78,1771.53,1771.53,1816.76,1806.37,1906.23,1954.71,1826.72,1816.79,1847.74,1857.66,1871.33,1875.07,1913.92,1929.27,2117.96,2122.15,2092.45,2017.82,2142.23,2189.63,2316.3,2317.28,2343.09,2396.17,2405.81,2246.3,2263.86,2208.6,2294.52,2234.29,2338.75,2411.16,2389.67,2369.67,2360.88,2312.53,2259.89,2310.87,2315.88,2307.88,2245.67,2220.18,2164.68,2148.39,2160.47,2106.3,2106.3,2139.12,2211.45,2254.79,2336.02,2372.97,2277.17,2358.86,2367.74,2364.63,2409.21,2406.56,2344.75,2249.57,2146.21,2151.51,2205.53,2243.49,2090.71,2067.63,1889.52,1944.4,1877.12,1856.23,1738.84,1737.98,1687.63,1693.4,1728.32,1597.91,1709.84,1716.39,1730.81,1615.76,1671.57,1646.7,1733.77,1751.08,1754.59,1781.32,1773.68,1775.87,1675.78,1678.35,1617.24,1536.25,1491.19,1384.32,1486.67,1527.59,1488.46,1515.51,1457.05,1427.82,1404.59,1308.55,1324.46,1428.05,1428.05,1425.4,1425.87,1409.58,1517.69,1517.69,1518.94,1422.21,1401.7,1356.65,1351.97,1395.7,1308.16,1254.61,1222.26,1229.04,1171.05,1168.24,1074.16,1072.36,977.11,959.96,959.96,850.44,878.58,949.59,960.19,960.19,842.64,885.83,860.1,881.31,933.61,926.44,960.51,963.16,954.11,954.11,1024.97,1003.85,991.3,1040.01,1120.54,1121.63,1125.84,1249.31,1386.74,1299.12,1350.26,1414.1,1467.57,1480.9,1518.16,1534.14,1569.06,1616.07,1534.77,1517.23,1631.11,1670.01,1574.91,1623.79,1623.79,1538.51,1565.71,1575.14,1534.69,1618.48,1603.52,1580.6,1488.07,1541.78,1510.76,1463.21,1418.7,1347.92,1351.97,1360.08,1428.52,1406.62,1435.3,1404.12,1428.44,1540.14,1490.02,1498.36,1484.25,1495.17,1474.74,1511.3,1522.22,1617.16,1518.24,1501.17,1446.14,1442.55,1442.55,1438.26,1456.04,1407.32,1449.1,1442.08,1457.98,1436.7,1407.71,1270.51,1286.81,1267.08,1252.43,1198.49,1248.69,1280.8,1261.47,1249.62,1251.96,1256.56,1325.62,1339.11,1318.53,1313.78,1341.37,1309.41,1296.71,1298.03,1355.25,1378.87,1404.2,1472.25,1448.09,1425.71,1437.95,1505.77,1505.77,1568.05,1589.64,1617.63,1667.91,1696.28,1725.12,1750.53,1830.74,1905.11,1947.44,2016.66,2001.69,1994.75,2030.92,2030.92,2139.35,2022.5,2062.65,2000.21,1878.99,1950.4,1997.4,2007.22,2040.51,2181.21,2181.21,2201.94,2155.64,2139.19,2101.62,2103.02,2120.17,2166.24,2193.37,2263.52,2286.6,2270.38,2049.32,2026.87,2097.33,2067.87,2060.62,1993.27,2076.91,2084.63,2035.05,1980.8,2021.41,1978.85,1960.06,1946.42,1887.88,1912.44,1891.47,1868.94,1815.93,1758.56,1708.83,1679.75,1802.84,1817.73,1846.33,1793.17,1859.82,1861.61,2004.73,2002.55,2011.74,1909.86,1909.86,1999.35,1963.73,1960.38,1937.07,2132.57,2085.02,2114.79,2151.74,2138.88,2067.87,2077.38,2046.9,1993.19,1908.85,1925.3,1902.93,1874.71,1920.54,1950.48,1961.23,1921.71,2035.75,2027.1,2030.84,2024.14,2054.93,2050.02,2017.9,1957.49,1979.32,1986.57,1891.7,1715.77,1652.47,1653.17,1687.78,1655.82,1603.91,1615.91,1538.43,1565.56,1603.13,1703.29,1714.6,1709.22,1731.9,1731.36,1636.8,1673.21,1743.83,1850.62,1892.95,1820.84,1826.38,1836.51,1880.16,1825.68,1825.68,1835.34,1840.25,1923.19,1903.08,1871.43,1861.69,1836.36,1860.83,1865.9,1891.39,1900.74,1868.78,1847.5,1865.28,1956.95,1976.04,1964.97,2005.04,1926.47,1983.84,1968.56,1968.56,2000.29,2037.94,1973.55,1936.91,1936.44,1858.73,1854.67,1851.24,1874.32,1831.52,1823.57,1771.19,1706.26,1706.26,1714.21,1680.22,1651.61,1654.03,1627.6,1630.26,1620.04,1423.61,1428.44,1488.31,1493.45,1459.93,1472.17,1464.77,1411.37,1442.86,1462.19,1477.63,1508.89,1466.48,1434.44,1471,1562.52,1558.62,1558.62,1510.37,1518.24,1538.82,1496.41,1554.33,1556.9,1574.91,1573.66,1579.59,1466.56,1408.88,1376.14,1392.58,1366.78,1385.72,1383.93,1321.1,1266.69,1275.04,1354.78,1335.45,1369.28,1347.14,1331.63,1345.66,1384.95,1401.78,1370.29,1370.29,1365.85,1298.89,1312.53,1333.81,1285.4,1348.39,1378.79,1338.88,1361.01,1333.34,1258.74,1224.68,1211.74,1168.71,1146.26,1107.29,1127.79,1263.81,1326.56,1311.83,1512.63,1428.68,1403.03,1403.19,1412.38,1440.21,1386.04,1361.95,1340.51,1313.23,1339.89,1384.01,1356.26,1362.89,1383.31,1363.74,1454.55,1403.97,1354.31,1397.18,1397.18,1377.77,1373.41,1393.68,1388.14,1374.19,1362.34,1364.13,1387.05,1383.46,1354.7,1330.3,1381.98,1422.36,1387.6,1461.1,1440.99,1440.99,1415.35,1426.57,1423.22,1460.4,1530.71,1538.9,1542.48,1635.87,1802.68,1920.62,1920.62,1960.61,1971.68,2044.87,2052.12,1878.84,1934.96,1969.34,1999.9,1937.07,1942.76,1864.57,1960.53,1920.54,1683.65,1716.86,1713.35,1809.23,1735.33,1809,1690.43,1618.8,1550.28,1564,1494.78,1549.97,1559.01,1539.44,1620.04,1569.77,1669.23,1684.66,1736.11,1723.48,1740.4,1642.1,1717.4,1661.98,1630.8,1603.83,1607.96,1669,1669,1641.64,1710.31,1794.18,1642.65,1685.83,1763,1778.28,1791.38,1795.12,1767.76,1776.26,1771.03,1901.37,1857.17,1948.76,1982.05,2003.48,1981.66,2030.3,2039.42,2011.28,1941.12,1875.95,1949.38,1877.28,1905.89,1878.99,1861.22,1697.76,1708.36,1711.56,1725.28,1721.85,1720.37,1705.95,1699.09,1665.41,2030.45,2098.35,2046.28,2022.97,2007.61,1947.59,1940.81,1892.95,1959.99,2249.1,2314.43,2503.92,2728.26,2560.59,2574.23,2425.66,2500.03,2640.49,2697.08,2666.14,2647.51,2748.22,2639.32,2636.52,2594.89,2594.89,2690.54,2783.53,2739.33,2790.08,2880.19,3033.99,3038.43,3125.73,3311.1,3259.11,3400.43,3609.26,3740.53,3430.83,3399.96,3282.18,3356.55,3603.49,3603.49,3539.96,3364.81,3253.73,3147.95,2956.5,3199.4,3204.15,3074.05,3078.57,3078.57,3077.01,3143.82,3089.64,3337.99,3225.74,3324.59,3324.59,3305.64,3235.8,3214.52,3169.31,3095.8,3103.13,3033.05,3120.2,3153.87,2990.8,3057.29,2947.85,2917.84,2818.84,2733.96,2560.67,2623.11,2774.57,2773.79,2773.79,2760.3,2810.58,2762.56,2633.17,2576.5,2360.34,2266.8,2197.81,2283.79,2218.86,2120.56,2175.6,2053.6,2047.52,1731.67,1797.38,1933.87,1876.11,1948.6,1855.3,1756.3,1838.54,1841.66,1938.71,2170.06,2246.06,2120.72,2129.06,2054.38,2020.16,2092.66,2204.13,2083.46,1866.37,1818.51,1729.41,2121.81,1967.47,1966.77,1967.08,1980.8,1882.89,1881.49,1881.49,1773.37,1854.99,1954.53,2022.89,2221.2,2228.45,2276.39,2199.45,2186.67,2238.81,2184.64,2146.36,2153.15,2220.18,2324.95,2481.79,2604.09,2710.18,2672.3,2728.11,2666.61,2680.09,2608.38,2658.42,2645.17,2645.17,2828.74,2782.05,2793.98,2700.67,2671.28,2683.6,2588.34,2219.25,2300.63,2405.39,2541.89,2544.54,2487.48,2535.81,2565.58,2465.96,2510.39,2510.39,2511.25,2717.98,2653.98,2553.27,2539.47,2522.71,2476.17,2344.05,2460.51,2458.17,2458.17,2291.27,2321.44,2306.4,2415.45,2443.82,2470.25,2422.54,2507.43,2489.81,2569.64,2560.59,2588.81,2592.32,2379.83,2463.7,2537.99,2503.77,2486.93,2402.98,2359.01,2410.69,2406.49,2493.71,2512.11,2569.64,2642.75,2656.86,2645.48,2615.86,2576.73,2612.59,2566.99,2524.81,2495.27,2650.39,2701.76,2741.28,2725.15,2696.93,2602.53,2602.53,2567.38,2604.25,2638.86,2734.81,2700.2,2704.65,2711.04,2874.89,3086.37,3196.28,3286.55,3319.6,3249.36,3321.23,3384.69,3319.52,3451.57,3300.34,3432.94,3454.84,3466.61,3581.51,3398.64,3350.54,3533.1,3375.95,3419.61,3395.05,3223.17,3397.86,3345.94,3392.01,3342.12,3424.44,3487.74,3450.09,3421.79,3499.82,3380.87,3526.63,3590.01,3597.49,3430.6,3558.9,3650.96,3463.03,3601.86,3475.89,3348.13,3470.59,3426.86,3356.55,3133.53,3151.93,3187.55,3127.76,3149.12,3080.83,3048.56,3256.61,3269.24,3325.21,3325.21,3353.19,3352.96,3345.94,3482.36,3543.08,3546.74,3426.54,3470.12,3519.07,3483.53,3577.61,3705.06,3818.64,3642.31,3767.89,3750.97,3809.67,3784.96,3783.71,3783.71,3704.13,3582.91,3542.3,3505.59,3414.77,3520.79,3374.94,3362.86,3397.08,3468.87,3499.66,3485.94,3423.58,3418.67,3410.33,3410.33,3268.07,3363.09,3502.78,3500.44,3392.4,3358.88,3363.25,3247.1,3355.06,3288.03,3289.2,3164.87,3096.27,3204.62,3253.03,3314.53,3338.38,3251.08,3253.96,3253.96,3200.88,3206.26,3209.3,3210.15,3116.69,3191.13,3253.65,3184.9,3137.58,3143.9,3059.01,3164.32,3161.28,3092.53,3107.73,3112.09,3178.97,3079.12,3049.42,3083.41,3112.33,3061.74,2964.45,2868.26,2968.74,2985.74,3008.5,2900.61,2820.48,2769.42,2897.81,2971.94,2810.81,2810.81,2750.25,2702.15,2675.65,2694.12,2720.08,2747.13,2838.95,3055.27,3031.49,3122.85,3059.55,3012.16,3020.66,2913.16,2933.27,2951.75,2931.09,2905.99,2974.82,3046.46,3059.63,3035.16,3108.12,3209.92,3339.01,3468.79,3378.76,3470.9,3455.54,3291.38,3195.89,3150.05,3252.56,3257.16,3320.77,3320.77,3379.85,3432.62,3446.19,3397,3241.8,3303.07,3302.76,3261.84,3047.86,3187.78,3092.14,2974.51,3111.39,3168.14,3204.93,3154.34,3089.8,3121.84,3121.84,3157.38,2974.67,2927.27,2924.08,2959.86,3210.31,3278.59,3315.23,3066.96,3066.96,3272.12,3140.62,3071.71,3169.07,3178.51,3077.17,3088.24,3074.83,3048.33,2968.66,2880.81,2953.78,2915.42,2492,2440.08,2410.38,2396.51,2325.42,2407.5,2425.9,2510.63,2551.71,2506.5,2490.75,2561.29,2579.22,2594.27,2552.95,2650,2668.01,2644.86,2625.92,2737,2690.3,2828.51,2720.08,2730.21,2695.68,2765.76,2718.52,2868.19,2775.74,2782.91,2933.82,2760.07,2760.07,2869.82,2867.09,2833.97,2848.62,2798.19,2779.56,2791.25,2854.54,2839.5,2925.48,2953.54,2963.05,2946.06,2900.61,2786.34,2750.4,2765.76,2760.3,2888.76,2952.22,2967.42,2945.04,2923.14,2983.16,2946.76,2924.93,2862.03,2825.24,2765.06,2869.04,2913.09,3012.55,2919.87,2901.47,3052.69,3176.17,3150.91,3143.74,3116.54,3147.79,3106.32,3002.57,2679.08,2792.34,2946.92,2960.4,3046.61,3098.14,3041.78,2960.09,2962.97,2991.11,2918.54,2695.68,3004.68,2998.6,2963.21,2963.21,3118.02,3225.04,3308.68,3309.7,3311.02,3201.03,2869.51,2842.85,2720.63,2711.66,2721.8,2721.8],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1892.95]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
