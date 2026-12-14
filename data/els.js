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
  "updatedAt": "2026-12-14T23:42:01.411Z",
  "checkedAt": "2026-12-14T23:42:01.411Z",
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
  "history": {"updatedAt":"2026-12-14T23:42:03.858Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214],"series":{"AMD":[null,100,98.16,100.83,105.99,105.62,106.81,106.63,106.63,111.14,106.35,106.72,104.42,104.42,105.25,105.25,103.5,104.24,105.8,105.34,103.13,99.08,97.42,97.42,90.42,90.98,89.96,89.78,91.25,96.13,95.3,96.87,98.25,97.7,95.49,111.05,113.08,112.71,125.51,122.38,124.86,123.57,125.05,124.22,122.1,122.47,119.43,120.9,120.9,128.91,131.49,131.86,130.02,139.96,133.15,137.75,127.99,119.98,120.07,120.17,121.73,122.74,128.08,131.49,129.83,128.73,125.69,124.22,132.6,127.26,129.83,126.98,126.15,126.15,126.06,126.24,129.37,133.98,134.81,130.39,130.48,122.19,124.49,120.63,120.63,117.5,113.35,113.35,117.77,119.24,118.23,120.72,119.71,120.9,124.22,123.48,125.41,122.47,125.41,95.03,95.67,93,93.83,92.45,93.74,99.36,101.93,103.68,105.16,117.4,103.13,103.87,105.06,101.66,100.28,100.28,101.1,101.29,101.29,102.39,103.04,100.64,100.37,103.5,110.77,114,118.78,113.08,111.33,110.13,108.38,105.89,105.34,109.85,116.39,128.73,132.41,130.48,129.65,123.39,121.82,116.02,114.92,111.88,111.88,121.45,119.89,123.02,127.16,127.9,131.58,124.59,128.18,127.07,124.13,124.77,127.07,127.81,130.39,129.93,135.91,130.02,128.45,125.32,126.24,123.11,121.92,120.81,123.66,120.72,118.14,111.6,112.62,117.5,119.89,116.3,113.63,113.9,110.96,112.06,114.92,115.1,114.46,112.62,111.88,116.67,119.71,121.45,121.45,118.97,118.42,116.3,112.8,115.56,113.26,112.52,112.89,115.29,120.44,120.81,126.52,123.48,122.47,116.11,114.64,117.31,117.31,117.4,117.03,123.57,122.56,122.84,121.82,124.03,126.15,127.81,130.76,130.94,131.31,130.39,129.56,128.45,127.16,129.83,131.22,113.54,110.59,109.02,100.28,101.2,99.45,99.91,102.39,109.85,110.96,107.83,102.39,103.68,102.12,102.39,101.93,103.59,104.79,104.42,104.97,104.7,104.7,104.79,106.35,102.85,99.72,100.28,98.8,92.36,91.25,92.08,92.45,91.53,93.55,91.16,93.09,93.28,94.75,101.1,100.83,101.1,100.28,97.05,97.05,96.32,96.96,97.15,94.66,101.1,106.35,111.6,109.39,113.08,108.84,110.13,111.79,110.68,110.68,109.67,112.15,114.83,115.93,116.48,119.15,117.03,114.27,119.24,122.65,118.51,126.52,122.01,114.64,106.54,107.27,106.81,103.31,104.14,107.55,108.47,112.34,112.25,108.84,108.84,110.68,107.92,109.02,111.14,114.36,115.38,111.51,109.58,108.75,109.67,108.29,112.71,110.22,107.73,106.08,107.18,104.6,105.52,105.62,105.25,102.3,103.68,100.46,97.88,96.13,92.08,90.33,92.54,92.54,87.75,87.94,89.96,92.27,88.49,87.75,91.9,90.42,92.82,91.44,92.91,96.87,95.4,93.09,91.99,92.45,92.91,89.41,101.66,102.3,100.18,102.49,101.01,100.64,103.87,106.72,106.91,110.04,111.69,110.04,112.62,114.64,118.05,118.05,119.71,119.61,119.52,120.63,123.48,124.68,124.68,123.02,127.26,126.43,132.6,136.74,136.74,144.29,137.11,140.42,144.84,145.95,150.28,149.63,150.46,157.55,153.68,152.12,144.11,145.49,139.13,142.73,137.85,140.98,138.03,139.59,138.12,138.12,142.73,150.64,152.95,152.39,149.82,152.49,149.82,152.67,155.34,155.16,153.87,151.93,153.41,149.08,147.79,168.97,174.4,178.82,168.78,170.17,173.02,170.26,178.91,180.11,180.29,175.87,175.51,181.68,184.35,181.4,177.99,182.04,183.98,187.85,192.45,205.25,220.81,232.6,230.66,232.04,229.19,231.77,231.77,258.38,262.52,256.35,252.12,275.23,277.16,296.59,280.66,301.29,298.62,294.01,287.38,287.11,285.64,300.28,299.91,296.41,300.09,284.44,289.32,267.22,261.79,255.8,251.84,243.65,250.83,230.2,232.97,242.54,241.8,259.48,251.38,245.12,217.86,230.48,231.03,209.85,177.44,162.34,155.16,158.38,167.68,186.19,186.28,183.24,190.42,201.1,195.21,193.65,175.23,180.57,191.62,197.88,190.24,175.97,176.89,172.47,172.47,178.45,184.9,193.83,196.5,197.33,196.13,218.32,194.48,194.48,196.13,179.19,184.07,183.98,188.58,182.87,183.24,173.39,179.56,167.22,165.19,155.89,153.31,153.31,164.83,161.05,164.09,169.98,173.39,157,174.95,189.41,191.07,185.91,181.77,186.65,186.28,187.66,181.68,186.46,191.25,191.25,181.95,182.32,191.99,201.93,185.82,177.26,212.62,224.77,225.69,222.19,214.64,214.18,208.75,212.25,211.42,210.13,210.41,212.98,218.05,218.05,220.53,220.53,220.26,224.31,227.53,222.93,216.21,216.67,218.05,215.19,216.39,206.35,203.31,202.67,211.42,216.3,215.29,210.13,214.46,214.09,239.41,236.65,256.81,242.82,239.13,236.56,229.19,230.76,234.99,242.73,246.32,267.22,267.86,266.85,262.71,250.83,256.26,255.89,256.45,251.66,257.18,253.13,254.88,254.88,259.48,257.55,262.06,254.7,256.72,254.97,254.42,246.87,260.5,259.85,252.49,245.49,249.45,250.55,257.46,241.62,251.57,253.96,257.92,253.22,245.67,251.84,252.39,242.73,243.46,243.46,267.5,258.66,258.1,252.39,253.96,272.28,271.64,293,298.43,305.99,298.43,296.32,289.04,279.56,268.88,280.39,280.85,276.34,267.96,269.43,265.75,275.51,283.06,279.65,287.29,287.66,287.2,287.2,290.06,295.03,305.25,311.14,304.42,305.8,316.67,311.69,309.39,303.87,299.36,302.49,308.38,314.09,310.04,313.26,308.29,311.88,280.39,274.95,271.09,257.73,265.75,268.78,312.34,314.83,298.62,295.67,278.45,273.2,287.11,289.87,282.87,291.9,293.74,272.01,278.82,278.08,283.43,289.59,289.59,289.59,284.53,284.99,290.06,281.4,280.85,278.36,274.03,278.18,282.6,283.89,285.36,280.11,278.91,276.7,282.14,271.82,272.01,271.36,264.46,266.94,264.83,260.68,264.09,267.13,266.39,259.94,262.06,261.33,273.94,281.12,282.87,283.7,286.74,285.17,294.94,290.15,288.77,292.08,301.2,310.22,304.14,305.06,312.43,321.27,334.16,332.87,330.85,334.07,334.16,334.35,338.03,345.49,353.13,355.06,367.22,380.2,377.35,363.9,360.5,366.39,359.02,362.89,362.89,360.5,356.63,358.2,365.47,364.83,364.92,358.47,363.17,363.44,392.17,378.91,389.96,393.83,389.5,394.38,406.54,418.6,428.55,428.55,429.37,425.23,419.15,422.28,452.12,447.51,445.58,444.29,440.42,450.92,443.55,448.9,443.92,447.05,458.29,468.97,468.97,470.07,473.57,476.15,463.63,453.59,465.29,437.48,449.17,432.78,442.17,455.34,458.93,454.14,457.92,481.22,495.4,496.22,502.12,509.3,509.3,523.85,542.36,527.35,490.61,452.3,438.03,437.29,405.25,418.78,437.02,430.48,461.42,443,447.42,398.43,417.86,420.81,359.21,404.24,356.45,385.64,360.22,366.67,364.73,383.43,425.6,410.96,437.38,428.91,440.7,418.78,402.03,409.67,392.17,437.57,437.94,449.26,445.49,445.49,469.06,505.8,506.35,524.4,521.18,524.59,487.29,514.92,514.73,517.31,520.17,511.14,494.11,482.41,459.3,483.98,480.57,480.29,478.36,489.78,513.26,495.03,480.48,501.93,499.08,502.67,510.77,519.24,503.22,508.01,508.01,489.78,485.64,476.43,495.4,493.83,493,485.54,484.62,488.95,487.75,519.24,528.91,486.46,492.63,503.5,501.47,502.3,497.61,499.36,504.24,497.15,482.41,478.18,461.33,462.98,484.44,484.16,481.95,481.95,491.71,487.38,491.99,527.26,514.55,493.46,503.87,509.58,505.71,506.81,529.1,524.86,568.97,548.53,639.04,635.08,622.56,700.64,720.07,712.98,715.19,783.06,785.54,798.43,781.31,757.27,707.92,760.68,753.59,748.62,758.93,751.93,746.69,762.15,771.73,765.01,795.12,792.08,771.64,787.75,836.28,848.8,830.76,760.04,755.16,755.16,724.59,754.24,727.26,702.95,717.31,726.8,705.89,704.88,689.96,717.68,715.47,688.12,698.16,718.78,731.86,752.95,754.97,781.4,753.22,793.28,777.9,798.25,796.59,765.19,776.15,785.27,775.41,765.47,765.84,755.06,751.01,729.28,731.31,754.7,757.18,726.34,703.5,718.42,693.28,687.85,705.16,749.08,764.27,790.79,765.38,718.14,748.43,753.59,749.82,770.99,767.59,760.04,787.66,779.37,785.54,783.33,798.43,798.43,802.85,853.22,852.95,863.17,850,865.93,866.21,855.62,827.16,844.01,843.92,872.74,894.29,891.8,891.71,883.24,858.47,857.83,843,845.4,845.4,843.46,834.44,849.82,844.48,849.91,854.24,831.77,876.24,870.9,895.49,878.08,845.12,836,812.25,812.25,823.66,817.22,842.82,854.42,866.76,872.1,818.05,805.89,788.58,807.18,818.23,809.3,808.84,809.39,842.27,837.11,850.37,853.22,863.44,863.44,842.17,828.18,816.21,824.86,786.1,780.29,800.55,758.93,778.18,795.49,774.68,744.57,715.93,723.02,681.03,723.11,713.81,747.97,746.32,759.67,761.97,760.87,719.34,727.99,739.41,721.73,704.24,701.84,712.8,710.31,699.82,722.84,746.69,746.69,749.82,749.91,756.91,767.5,762.06,723.57,738.4,723.3,764.36,756.45,746.87,729.93,751.47,727.99,762.06,786.46,784.62,773.66,772.65,751.57,723.3,723.85,716.67,717.22,725.69,699.72,707.46,687.29,673.02,686.83,687.38,685.45,701.93,718.78,710.59,713.08,716.94,721.36,722.1,737.38,737.38,744.11,754.79,739.23,751.2,749.08,744.84,736.28,751.01,748.71,750.92,740.98,737.66,778.64,779.47,760.5,769.61,771.82,792.82,788.4,801.84,824.31,864.92,859.21,872.01,872.01,869.89,833.7,826.34,837.02,836.19,831.12,819.98,800.46,790.88,797.24,802.12,823.3,839.87,848.53,845.49,838.21,901.75,947.97,977.81,1000.28,1036.46,1093.65,1034.53,1013.9,990.61,980.48,991.53,980.66,1017.96,989.69,990.42,952.49,954.88,963.63,1001.57,991.25,997.24,987.75,1025.78,1025.05,1019.52,1012.8,1005.52,1012.15,1012.15,1005.06,977.62,977.44,968.69,965.01,973.57,972.38,978.08,956.54,935.08,946.78,961.14,977.44,974.22,995.95,934.81,924.03,947.51,943.37,923.94,937.48,954.33,980.2,967.4,963.9,967.22,1005.16,1031.22,1032.41,1072.1,1071.18,1071.73,1098.8,1103.31,1126.7,1131.95,1125.97,1115.65,1107.09,1153.13,1175.23,1201.93,1266.11,1255.43,1382.69,1371.27,1287.94,1344.48,1361.79,1348.9,1403.78,1393.55,1427.44,1431.03,1404.42,1380.48,1453.04,1453.04,1425.51,1490.88,1458.29,1373.02,1387.48,1326.06,1280.48,1333.79,1337.38,1271.64,1275.78,1232.04,1248.62,1348.99,1276.61,1268.42,1250.46,1328.27,1324.86,1345.67,1345.67,1421.36,1410.22,1365.19,1336.56,1325.05,1383.43,1329.83,1253.68,1254.42,1215.47,1215.47,1264.36,1265.84,1222.28,1260.41,1260.41,1214.83,1181.12,1122.38,1094.01,1073.02,1023.3,1019.43,944.75,969.06,1052.03,1075.32,1130.39,1105.71,1138.12,1138.77,1180.76,1223.3,1158.1,1042.17,1052.21,1118.51,1083.7,1034.71,1048.16,1048.16,1064.92,1010.68,1073.76,1114.73,1135.73,1048.16,1089.13,1031.12,998.25,947.97,971.73,1022.56,980.29,960.31,941.53,1006.72,1062.34,1028.45,1044.75,1067.4,1056.91,1048.99,1109.85,1101.93,1107.18,1134.71,1097.79,1006.81,996.22,1017.77,983.61,954.6,955.06,930.02,896.59,875.69,900,856.91,856.91,864.55,892.54,865.75,827.35,811.6,835.08,784.16,781.86,825.41,787.48,827.26,839.13,915.47,864.36,877.9,795.21,817.04,809.58,801.66,875.87,867.77,943.55,886.56,890.15,860.96,875.41,839.41,853.13,909.3,941.62,941.62,937.94,932.04,999.91,978.82,972.84,969.43,938.31,909.76,873.11,801.01,801.01,822.28,755.52,751.1,751.1,771.55,771.18,759.02,801.84,793.37,743.83,718.14,704.14,678.36,678.36,692.45,693.83,730.2,730.66,708.56,703.13,713.81,723.76,746.87,749.82,790.79,823.48,838.77,811.23,806.08,784.99,827.07,844.11,869.89,891.16,914.27,903.22,956.81,942.08,921.45,879.74,912.06,903.5,928.45,930.11,922.65,904.88,924.86,883.52,854.88,851.66,853.87,894.84,839.59,814.83,800.55,781.49,758.1,738.86,738.86,724.86,733.06,762.25,786.83,779.37,709.3,713.17,705.89,704.51,706.91,692.91,685.82,639.96,625.78,610.5,618.51,629.47,590.61,583.43,608.75,625.23,625.6,624.77,538.12,532.32,530.66,532.69,542.73,515.1,533.7,533.33,526.98,531.95,541.62,540.52,566.02,550,539.59,570.99,553.04,549.36,539.87,553.5,572.65,580.85,587.94,551.75,630.48,666.39,677.07,703.22,669.43,680.48,677.44,667.22,692.91,703.5,703.5,691.9,673.94,675.78,714.83,713.44,690.42,677.9,647.05,645.86,648.9,631.58,650.74,659.76,634.71,612.62,602.3,594.75,598.99,623.2,588.03,594.11,594.11,582.6,576.15,596.87,596.41,596.41,589.5,595.4,573.94,588.95,619.15,626.61,635.91,651.93,653.78,653.78,659.21,649.45,623.48,645.21,704.7,687.85,689.78,692.08,694.29,667.13,691.99,779.37,813.17,792.73,770.53,791.07,779.83,766.21,750.28,765.47,791.44,784.35,737.38,722.84,722.84,706.91,705.43,734.35,719.06,725.32,723.57,720.9,740.7,750.64,747.33,756.08,786.1,773.76,761.23,755.16,805.25,825.78,889.5,900.92,891.44,883.33,898.53,923.39,901.93,889.59,870.72,884.81,901.29,902.49,889.13,882.78,852.3,851.47,851.47,879.19,865.84,850.18,847.97,844.84,827.53,826.7,828.18,829.74,814.27,806.35,771.64,791.34,805.16,822.93,825.87,827.9,751.57,797.51,827.26,875.14,875.32,893.37,894.11,877.16,896.87,934.44,955.34,993.83,974.4,994.48,995.58,996.96,1108.2,1169.71,1169.71,1153.5,1088.49,1100.09,1085.27,1085.91,1143.92,1084.99,1114.64,1150.28,1189.59,1146.69,1172.47,1144.01,1105.71,1105.71,1095.12,1032.32,1019.34,1012.98,989.96,1016.48,1014.46,1024.31,1048.9,1066.48,1066.48,1049.26,1044.94,1042.08,1045.86,1025.05,1055.06,1067.4,1067.59,1089.5,1085.91,1072.1,1015.19,1021.64,1018.51,1040.52,1013.72,1023.02,1040.15,1053.41,1082.87,1006.91,1041.9,1066.48,1075.6,1042.63,1017.22,1015.01,990.52,1031.12,1025.32,987.02,961.69,970.99,996.5,972.93,1007.64,937.38,941.53,944.84,975.32,981.49,973.48,1007.83,1007.83,1020.07,1006.26,981.49,976.89,969.8,969.71,991.8,981.86,934.53,942.63,935.64,923.94,884.99,885.82,896.69,883.61,903.04,946.22,946.78,950.92,921.55,958.29,947.61,987.48,984.99,1003.78,997.33,1001.75,967.68,980.29,968.14,940.79,942.91,937.48,920.9,936.19,884.53,862.52,887.94,885.64,907,994.84,992.91,1033.61,1029.01,1044.66,1045.95,1045.03,1091.99,1075.41,1103.87,1086.56,1103.41,1110.68,1119.06,1097.24,1128.08,1128.08,1126.24,1129.37,1123.48,1140.42,1115.65,1117.77,1091.8,1090.06,1075.69,1182.04,1187.11,1237.66,1267.13,1272.47,1270.72,1281.31,1279.01,1290.52,1247.42,1288.31,1285.45,1285.45,1320.53,1345.03,1369.8,1357.37,1276.06,1246.04,1252.39,1276.06,1346.04,1374.4,1367.77,1362.98,1349.54,1349.54,1461.69,1474.86,1497.88,1604.33,1548.62,1550.83,1641.71,1660.5,1632.14,1637.48,1584.35,1544.11,1569.8,1635.91,1604.33,1545.86,1574.03,1559.39,1588.21,1582.97,1579.56,1645.49,1627.62,1601.01,1601.01,1525.69,1512.8,1674.59,1625.41,1620.72,1639.04,1625.6,1772.84,1865.93,1890.98,1888.86,1939.5,1946.41,1909.67,1826.8,1867.03,1793.65,1722.47,1759.3,1755.52,1670.53,1654.97,1645.3,1654.24,1644.84,1637.85,1653.68,1661.97,1661.97,1688.21,1645.49,1664.55,1526.98,1569.24,1564.46,1572.56,1539.04,1569.98,1503.5,1476.24,1505.16,1418.23,1427.99,1350.28,1368.69,1402.12,1397.24,1415.84,1449.36,1475.14,1458.38,1328.45,1345.86,1386.74,1434.44,1422.01,1414.55,1403.22,1398.9,1386.37,1410.31,1470.26,1497.42,1514.46,1531.58,1516.21,1524.13,1477.26,1531.86,1531.86,1580.2,1520.63,1535.45,1536.83,1505.99,1473.2,1530.11,1535.73,1545.76,1476.43,1463.72,1475.51,1472.38,1469.89,1458.56,1423.85,1423.85,1489.69,1484.62,1475.6,1475.6,1450.64,1468.42,1493.65,1452.03,1512.98,1509.21,1509.21,1582.87,1645.4,1630.76,1693.92,1675.32,1672.28,1655.89,1634.9,1468.05,1434.35,1395.76,1435.27,1418.05,1331.77,1273.66,1289.04,1286.83,1274.77,1330.39,1220.44,1220.07,1241.44,1198.71,1184.81,1255.25,1236.37,1259.39,1299.54,1296.04,1356.91,1367.96,1429.83,1440.15,1453.13,1396.87,1427.07,1381.12,1385.82,1347.7,1339.69,1367.96,1367.96,1260.96,1297.15,1283.98,1237.11,1272.1,1315.29,1379.93,1388.31,1402.49,1400.37,1388.77,1365.47,1443.28,1436,1443.37,1457.83,1491.9,1542.27,1513.35,1510.87,1470.99,1471.27,1499.54,1573.66,1574.31,1591.16,1574.77,1511.79,1545.95,1521.82,1442.36,1437.66,1438.77,1436.19,1453.96,1418.88,1408.01,1412.89,1438.58,1472.56,1530.85,1368.32,1326.61,1306.26,1295.67,1304.42,1336.1,1379.56,1362.34,1356.81,1322.56,1282.69,1278.45,1242.17,1279.28,1283.52,1267.04,1266.02,1273.94,1299.54,1268.14,1254.51,1254.51,1263.17,1308.1,1307.37,1325.87,1301.66,1276.15,1205.06,1176.24,1198.43,1202.58,1168.6,1166.57,1151.2,1117.96,1094.66,1097.7,1147.33,1162.89,1162.89,1151.57,1152.76,1127.44,1112.25,1110.77,1154.42,1192.91,1172.47,1121.92,1121.92,1068.51,1080.29,1068.97,1104.6,1090.61,1118.42,1118.42,1125.97,1139.5,1132.97,1131.12,1059.02,1051.29,1080.57,1094.48,1067.68,1052.21,1100.37,1031.4,1014.36,990.42,1017.31,1023.02,1028.73,1029.56,1041.44,1041.44,1052.3,1056.08,1051.29,1020.63,995.49,957.27,964.46,916.3,919.52,904.51,927.72,936.19,910.22,923.66,889.78,890.98,928.08,903.41,929.74,963.08,953.13,978.18,986.56,980.11,1048.34,1057.18,1014.64,982.04,950.46,946.04,946.41,948.07,863.72,789.69,770.17,720.17,891.71,816.76,860.04,870.17,877.44,812.98,805.71,805.71,787.85,794.29,832.32,869.89,889.96,887.57,884.53,896.41,889.96,909.76,926.24,908.1,924.13,936.46,946.96,995.58,1035.54,1083.98,1058.84,1078.91,1056.54,1045.21,1031.86,1019.43,1015.75,1015.75,1054.88,1039.23,1040.79,1019.61,1055.52,1080.2,1091.9,1065.29,1069.89,1120.9,1134.81,1115.47,1091.16,1069.61,1163.81,1170.35,1167.5,1167.5,1180.85,1193.19,1274.68,1320.44,1323.02,1324.22,1306.63,1253.31,1275.51,1269.89,1269.89,1241.25,1269.06,1274.49,1327.44,1348.25,1346.59,1432.87,1474.03,1477.07,1445.58,1445.67,1424.68,1460.87,1492.82,1532.87,1599.08,1633.89,1652.95,1623.48,1581.03,1627.81,1605.06,1502.03,1587.48,1590.79,1586.37,1610.96,1698.16,1666.21,1634.53,1621.92,1533.61,1521.18,1507.46,1544.75,1504.24,1534.25,1538.95,1552.3,1497.51,1497.51,1494.66,1492.91,1489.78,1391.71,1394.2,1434.81,1469.06,1433.43,1460.13,1483.98,1477.53,1465.56,1454.14,1449.26,1471.36,1481.58,1481.4,1484.99,1468.32,1485.82,1489.78,1510.22,1562.89,1516.3,1875.78,1947.61,2169.06,2144.48,1978.82,1992.82,2008.2,2197.05,2159.85,2146.22,2215.1,2191.8,2119.98,2163.81,2328.91,2391.07,2375.78,2433.98,2346.59,2358.38,2390.88,2302.49,2360.31,2188.77,2150.46,2246.59,2187.11,2383.89,2283.24,2272.65,2214.73,2120.53,2058.47,1897.05,1876.43,1980.2,1898.07,1972.74,1972.74,2003.04,2023.57,1981.95,2003.68,1988.77,2007.09,2036,2040.7,2038.86,2038.95,1940.88,1911.42,1926.06,1824.22,1851.38,1965.29,1979.28,1978.82,1980.11,1980.11,1979.65,1985.36,1982.87,1972.01,2057.73,2035.73,1973.76,1933.89,1884.71,1870.81,1912.43,2034.71,2058.93,2098.71,2134.71,2134.71,2135.54,2300.18,2336.37,2391.16,2314.09,2320.72,2327.26,2322.1,2179.83,2267.68,2229.37,1843.37,1772.56,1919.34,1988.95,1966.57,1966.67,1896.32,1909.02,1909.02,1869.98,1842.73,1872.65,1843,1810.31,1969.06,1941.62,1875.51,1843.55,1828.91,1758.29,1860.68,1836.56,1771.92,1866.3,1871.36,1886.1,1820.81,1780.76,1810.13,1807.64,1836.65,1890.15,1853.87,1866.3,1891.07,2028.27,1876.34,1859.94,1805.16,1873.2,1935.64,2002.76,2002.76,2027.44,2039.87,2134.62,2179.01,2256.35,2272.84,2348.71,2376.8,2562.25,2563.44,2531.77,2619.61,2794.29,2811.51,3202.67,3081.31,2976.15,3104.14,3264.18,3319.89,3144.94,3271.27,3880.2,3761.14,4191.44,4224.59,4127.9,4102.21,4140.88,3905.16,3876.52,3812.62,4121.36,4139.87,4304.88,4304.88,4639.87,4562.98,4770.63,4752.3,4697.33,4802.39,4995.58,4817.68,4294.48,4515.01,4378.55,4165.75,4497.7,4710.59,5039.23,4671.18,4718.97,4948.16,4948.16,5079.47,4786.83,4785.82,4903.96,4802.76,4967.68,5349.08,4980.48,4768.14,4768.14,5083.33,4752.39,4764.36,5034.25,5137.11,4920.72,5047.24,4872.38,4612.71,4565.01,4636.92,5013.17,5085.91,4969.52,4806.17,4557.55,4186.19,3955.43,4469.52,4384.44,4462.62,4775.14,4438.77,4505.34,4450.83,4323.76,4367.59,4446.87,4447.61,4736.56,4659.3,4460.31,4294.84,4322.84,4357.73,4205.8,4412.34,4428.45,4389.23,4287.11,4334.44,4232.14,4208.66,4200.37,4397.51,4397.51,4656.91,4798.34,4637.2,4752.58,4543.37,4642.73,4719.15,5019.25,5154.88,5667.77,5743.74,5659.39,5794.29,5806.91,5597.33,5594.57,5633.15,5669.71,5837.11,5817.22,5979.93,5947.15,5715.29,5599.45,5471.82,5575.78,5256.17,5177.07,4868.78,4954.42,4923.94,5089.5,4677.07,4758.66,4892.08,5158.93,5326.34,5215.65,4648.25,4298.71,4455.8,4500.74,3723.76,4134.81,4683.06,4744.11,5091.16,5389.5,4917.68,4643.46,4635.45,4881.58,4504.51,3907.83,4175.51,3805.43,3738.77,3738.77,3909.21,3939.04,4269.8,4215.01,4515.93,4154.14,3947.42,3857.83,4031.77,3751.84,3869.98,3761.51],"EuroStoxx50":[100,101.18,101.48,101.44,102.11,101.84,101.8,101.94,101.94,102.08,102.09,101.87,102.45,102.45,103.22,103.29,103.26,103.41,103.03,102.94,103,102.33,103.51,102.58,102.28,102.56,102.45,102.73,101.91,102.17,103.56,103.34,102.85,101.59,100.59,101.47,101.3,101.91,100.83,100.75,100.82,102.06,101.84,102.91,103.03,103.49,103.09,103.02,103.13,103.97,103.97,103.81,102.88,103.04,103.36,105.56,105.39,105.97,105.47,105.4,105.54,106.17,106.37,106.34,105.84,106.15,107.11,107.37,107.03,106.78,106.51,107.49,107.24,107.02,107.89,108.21,108.4,109.01,108.13,108.41,108.12,108.65,108.85,108.37,108.04,108,107.37,107.37,107.37,106.17,106.52,107.11,107.12,111.39,111.57,111.43,110.95,110.83,110.83,111.41,111.66,112.96,113.92,113.4,113.62,113.51,112.82,113.26,113.39,113.39,111.62,110.91,111.69,111.36,111.94,111.67,111.67,111.44,111.43,110.88,110.68,111.06,111.84,111.84,110.66,110.5,110.97,111.66,110.34,110.78,110.44,109.77,110.34,111.45,110.86,110.67,110.71,110.34,110.9,110.17,110.09,108.08,107.17,108.72,108.34,108.3,107.79,107.85,108.29,107.87,109.45,109.84,109.78,109.49,108.31,108.98,108.96,107.47,107.52,108.15,108.7,108.76,107.97,107.4,107.4,107.71,107.93,109.21,109.16,109.46,107.99,106.91,106.06,107.44,107.79,108.5,107.79,107.3,106.6,107.59,107.07,107.26,107.06,106.52,105.5,105.98,106.53,107.23,106.81,106.51,106.92,107.35,107.35,108.83,109.37,109.7,109.8,109.46,109.81,109.95,109.77,110.21,110.27,110.15,110.11,110.69,110.96,111.93,112.17,112.27,111.93,112.51,112.19,112.42,112.05,112.32,112.26,112.23,112.29,112.33,112.7,112.15,112.25,112.37,112.42,111.82,113.25,113.72,114.03,114.39,115.12,114.85,114.89,114.65,113.92,113.8,112.48,111.9,111.3,110.73,110.4,110.99,110.45,110.89,111.45,110.93,111.22,111.51,110.97,111.58,111.78,111.15,109.83,111.35,111.17,110.89,111.25,111.82,111.54,112.1,111.52,110.73,110.86,112.38,111.54,110.62,111.18,110.64,110.64,110.64,110.54,109.73,109.1,109.1,109.28,111.12,112.33,112.6,112.8,112.4,111.94,112.48,112.46,112.78,112.49,112.74,113.62,114.12,114.34,113.44,113.03,113.57,113.43,112.3,112.38,111.38,109.7,108.32,105.7,107.56,105.16,103.56,104.87,104.02,104.92,105.54,106.7,106.11,106.95,106.8,106.86,107.15,107.83,107.67,107.08,105.84,103.52,104.47,104.55,105.16,106.28,106.5,106.78,105.78,105.58,106.3,107.03,105.7,106.24,105.89,104.25,102.69,102.09,103.28,103.72,104.66,104.66,104.66,104.21,104.01,106.8,106.11,106.32,107.07,106.48,107.23,107.36,107.14,108.29,108.69,108.56,108.8,109.38,109.31,108.54,109.16,109.56,110.11,110.11,110.65,109.88,110.55,110.97,110.78,111.15,111.15,111.02,111.02,110.98,110.93,111.85,111.27,111.27,111.69,110.28,109.65,109.45,108.44,106.74,107.15,106.07,107.53,108.03,107.63,107.76,107.72,107.34,108.36,108.22,108.34,109.82,109.13,107.94,106.96,107.1,105.97,107.16,104.9,104.89,105.77,104.79,105.73,105,106.06,106.24,107.14,107.37,107.74,108.15,106.56,107.28,107.56,107.39,107.65,108.51,108.09,107.73,107.55,108.46,107.99,109.26,109.82,109.36,109.77,109.77,108.02,108.43,108.46,109.11,108.78,108.79,106.68,106.16,106.16,104.59,105.16,105.02,105.67,106.23,106.49,106.46,106.72,107.61,107.34,107.61,106.83,105.64,105.71,104.6,103.24,102.62,102.54,103.04,103.11,103.58,103.8,104.14,104.18,104.57,104.88,105.96,106.82,106.19,106.48,106.89,107.41,105.84,106.3,105.52,106.03,105.09,104.17,103.05,103.43,101.72,99.92,99.46,99.96,101.42,100.98,100,99.97,99.33,97.8,97.47,98.53,97.61,98.23,97.99,99.56,99.77,100.08,100.18,99.87,101.07,100.81,100.55,99.45,100.41,99.8,99.33,99.04,98.4,97.02,98.2,97.35,97.68,98.79,98.59,98.65,98.83,98.8,100.1,99.3,98.09,94.84,95.23,93.94,95.13,96.77,96.9,96.29,95.39,94.66,95.01,93.41,93.43,93.43,93.43,93.43,91.46,92.99,92.99,92.99,92,94.71,94.46,95.12,95.6,95.77,95.59,95.13,95.53,95.81,95.57,97.61,97.3,96.92,96.9,97.34,98.49,97.68,98.19,98.44,98.37,98.74,98.55,100.1,100.03,98.1,97.63,98.56,99.35,99.71,99.1,100.92,101.03,100.86,101.49,101.62,101.83,102.13,102.42,102.21,102.69,103.13,103.28,103.6,103.52,103.02,102.24,102.89,102.87,103.48,104.06,105.43,105.49,106.14,105,104.85,102.93,102.76,103.36,103.44,103.38,104.36,105.41,105.73,106.97,107.17,107.34,107.05,106.4,106.63,106.96,107.35,107.43,107.84,108.28,108.95,108.95,108.95,109.1,109.06,108.72,108.99,109.04,109.43,109.43,108.63,109.05,107.82,105.9,106.4,104.33,104.65,103.4,104.75,105.42,107.06,106.66,104.92,105.44,105.45,103.6,104.33,104.74,104.27,102.68,102.68,102.14,102.76,103.79,103.99,103.94,105.19,105.19,105.9,105.45,105.57,105.21,105.34,107.51,107.57,107.98,107.95,107.59,107.24,107.2,107.18,108.16,108.9,109.22,110.24,110.35,109.85,109.72,109.28,109.02,108.87,108.9,109.05,109.64,109.03,108.44,108.36,108.66,110,110,109.29,109.74,109.71,107.82,107.94,107.94,105.12,103.09,102.49,103.06,105.1,103.8,103.58,104.53,102.4,102.21,103.65,104.9,104.31,105.7,105.04,103.82,104.27,104.94,104.78,106.22,106.7,106.88,106.51,107.45,108.5,108.83,108.82,108.94,109.5,110.19,110.54,109.55,109.64,109.85,110.62,111.2,110.13,109.97,109.38,109.98,110.4,111.14,109.54,106.28,106.4,107.32,108.08,106.88,107.8,108.79,111.15,110.73,112.05,112.07,111.74,111.45,112.09,112.24,112.3,112.76,112.86,112.89,112.78,112.72,112.23,112.83,114.12,114.47,114.85,115.41,115.19,115.1,115.58,115.19,114.86,115.56,115.36,115.1,114.7,114.57,114.81,115.44,115.38,115.6,115.34,115.31,112.92,112.43,113.96,113.59,114.96,114.34,114.32,114.81,115.4,116.17,117.47,116.61,116.42,116.42,117.59,117.59,117.59,117.59,117.59,117.76,116.71,116.71,116.71,117.49,116.84,117.05,117.46,118.19,117.99,117.68,117.53,117.35,117.51,118.57,118.29,117.98,117.38,116.35,117.67,114.51,115.8,116.34,114.92,113.36,114,116.21,117.63,118.49,118.27,118.1,119.12,120.01,119.77,119.59,119.98,119.45,120.35,119.03,118.33,113.58,111.23,111.39,107.6,103.67,103.96,104.99,106.5,104.73,100.63,92.13,90.61,90.47,79.25,80.52,76.29,78.79,74.29,76.41,79.35,77.39,84.54,87.19,88.67,84.96,86.11,86.77,83.45,83.71,82.92,87.06,88.98,88.78,90.07,90.07,90.07,90.85,87.44,87.57,89.93,90.59,86.91,88.27,88.81,87.46,89.74,91.29,93.29,91.16,91.16,87.69,89.54,88.54,89.69,90.55,89.79,89.8,87.51,85.94,86.27,90.66,90.37,91.61,91.61,90.46,92.52,93.38,95,96.35,94.97,94.97,98.36,101.8,101.56,105.37,104.81,103.39,102.55,97.91,98.2,97.66,100.96,101.73,101.19,101.79,100.93,102.71,99.51,100.22,99.77,100.63,100.7,100.52,103.37,102.57,104.31,103.42,102.32,101.54,102.63,104.31,103.42,105.18,104.78,104.79,105.5,106.03,104.95,104.98,103.09,102.84,102.86,102.75,99.89,98.84,101.14,101.33,101.76,100.89,101.27,101.49,103.75,104.72,104.08,102.91,102.93,102.43,103.3,101.94,101.5,103.74,103.67,104.52,103.72,103.23,101.89,102.05,103.93,102.88,101.52,103.19,101.73,103.52,103.15,103.24,103.27,103.75,103.96,103.26,102.24,98.42,98.52,99.02,98.38,97.68,100.36,100.08,99.44,99.45,99.35,100.26,100.67,100.68,101.37,101.91,102.69,102.1,101.92,99.41,101.05,100.96,100.5,99.03,98.75,99.6,96.69,95.61,92.27,92.16,92.11,94.02,96.48,98.42,100.12,99.76,106.11,107.19,107.96,106.74,106.86,107.92,107.99,108.42,107.48,107.97,107.83,109.22,109.35,109.32,109.84,108.74,109.76,109.64,109.51,110.2,109.91,109.78,109.88,109.67,108.54,109.1,109.65,110.32,110.87,110.4,107.38,108.9,110.2,110.2,110.2,111.32,111.51,111.21,111.21,110.98,110.47,112.43,112.79,113.49,112.73,112.47,112.6,113.38,112.08,112.17,111.95,112.84,112.66,112.16,110.63,111.87,110.11,110.75,108.4,109.94,111.79,112.39,113.4,113.83,114.13,113.99,113.6,114.32,115.07,116.27,116.03,115.2,114.61,115.62,115.2,114.86,115.39,114.75,113.22,115.41,115.44,115.6,115.35,114.26,117.17,117.88,118.94,119.74,119.36,119.25,119.9,119.87,120.42,119.47,119.37,119.16,119.33,119.33,120.39,120.9,122.25,122.03,122.86,122.86,122.86,123.62,123.2,123.85,123.89,123.36,123.52,123.81,124.34,125.57,125.16,122.69,123.81,125.01,124.96,125.19,124.92,125.01,124.45,123.76,124.55,122.2,124.63,124.53,125.61,125.27,122.86,122.91,122.91,125.09,124.76,124.71,122.57,124.54,125.35,125.35,125.67,125.53,125.77,126.74,125.77,126.78,127.3,127.01,127.33,127.58,127.53,127.56,127.54,128.49,128.68,129.01,129.27,129.47,127.14,128.04,128.38,126.91,128.36,128.3,127.34,127.89,126.55,127,127.17,127.26,126.18,126.99,124.28,126.66,127.45,127.49,127.64,126.3,125.66,122.32,123.18,125.37,126.38,127.94,127.74,126.56,127.75,128.18,127.32,128.18,128.22,129.06,129.56,129.98,130.06,130.39,130.97,131.59,131.7,130.85,130.66,130.44,128.43,129.14,130.04,130.09,130.18,129.83,130.49,130.73,130.66,131.62,131.77,130.83,132.21,131.55,130.06,130.06,129.85,130.45,130.51,129.09,129.83,128.62,125.9,127.58,129.22,130.61,129.48,129.7,126.38,127.04,126.04,125.64,124.43,126.58,124.94,127.61,126.83,126.8,126.26,127.14,129.19,130.24,129.26,129.74,129.9,129.39,130.42,130.41,131.52,131.42,131.83,132.35,133.28,133.77,134.18,134.92,135.85,135.52,135.27,135.41,135.69,136.07,136.57,137.05,137.02,136.49,135.64,135.09,133.38,133.15,133.67,127.33,127.95,126.51,130.12,127.91,127.04,128.81,133.14,131.8,131.03,130.75,130.24,129.04,129.52,130.83,129.57,127.88,129.99,131.3,132.82,132.82,133.51,134.26,133.41,134.07,134.07,134.88,135.99,136.75,134.66,134.07,132,133.31,134.4,134.38,133.02,133.95,132.57,132.9,133.87,131.69,126.24,126.98,129.67,130.3,128.81,129.98,131.53,131.46,128.94,127.24,128.3,128.57,130.9,130.68,129.38,126.55,129.02,128.82,128.07,126.86,124.1,124.09,123.72,119.23,123.63,122.19,117.25,118.96,116.5,110.72,109.36,109.14,117.26,113.69,114.79,116.48,116.39,121.11,120.97,121.51,120.86,122.24,120.47,120.29,120.43,121.03,124.61,123.27,121.51,122.01,123.02,121.99,119.09,118.38,120.13,119.55,119.3,119.19,119.83,119.83,119.83,119.27,121.33,122.3,119.56,117,115.87,116.28,117.6,118.41,116.21,117.11,115.98,115.1,113,109.81,110.68,113.58,112.51,115.31,114.75,116.5,114.92,113.13,113.87,115.46,113.57,114.49,114.49,118.59,119.61,117.98,117.06,118.17,117.81,117.81,118.53,117.97,115.96,112.06,109.05,108.2,109.98,106.73,107.06,108.04,108.79,107.88,106.99,110.01,110.19,110.51,109.42,107.57,107.37,107.49,104.61,106.54,108.62,109.18,108.09,108.57,107.54,105.76,108.27,109.35,111.7,111.63,111.98,111.98,112.22,111.32,112.33,113.72,115.46,115.46,114.72,116.22,116.9,115.99,116.99,115.68,116.74,116.98,117.59,117.99,118.48,116.95,117.61,116.15,113.9,113.73,114.19,114.41,112.2,111.17,110.9,109.51,107.63,110.36,108.67,108.98,109.04,109.36,111.16,113.54,111.66,111.08,110.28,108.99,108.96,107.95,108.72,106.71,104.26,104.07,103.64,103.85,102.1,103.32,104.06,108.49,107.35,106.9,105.1,104.52,104.01,103.73,104.69,105.29,107.16,107.85,108.08,108.75,108.25,109.84,111.64,112.26,112.23,112.5,112.64,113.68,112.78,111.88,114.84,115.48,116.43,116.08,119.77,120.45,121.04,121.9,120.89,120.76,122.2,121.72,122.36,122.88,123.36,123.37,122.54,122.5,123.45,124.06,123.86,123.19,122.65,122.08,122.09,122.76,122.11,124.13,123.77,119.43,118.44,118.67,118.39,120.56,119.04,118.85,118.85,119.34,118.59,119.88,118.12,118.12,120.88,123.73,123.28,125.1,126.68,126.33,127.65,128.49,129.24,129.43,129.97,129.97,127.48,128.28,129.24,129.31,129.16,129.96,130.09,129.48,129.63,129.88,132.05,132.58,130.94,131.06,131.06,132.33,130.71,132.06,131.98,133.26,133.8,133.1,132.99,132.34,132.11,132.58,130.11,132.27,131.97,131.26,132.04,133.72,134.31,133.23,133.53,133.45,131.69,127.55,130.13,125.63,128.19,126.57,128.26,130.2,130.64,130.99,128.61,129.67,129.78,131.75,133.43,134.35,134.23,134.36,133.83,134.18,134.18,134.18,134.92,134.94,135.85,136.71,135.99,136.81,136.8,136.53,137.27,137.05,136.31,135.37,135.69,135.73,135.73,133.72,134.2,133.48,135.14,135.4,134.6,134.1,134.19,134.44,134.4,134.37,134.61,134.61,136.85,136.55,135.2,132.76,132.94,135.05,135.05,133.62,131.33,132.57,134.62,133.67,133.74,133.63,133.81,133.57,134.4,135.37,136.25,135.91,136.84,135.83,135.23,134.59,134.02,133,133.28,134.05,135.28,135.59,136.97,136.94,136.72,135.46,131.49,131.91,132.53,133.47,135.77,136.74,137,135.65,136.06,135.82,136.18,136.73,136.47,136.73,135.32,138.48,139.07,139.22,139.22,135.02,134.03,134.91,135.05,133.54,134.42,136.5,134.55,134.83,133.53,133.4,131.64,131.17,131.55,132.65,132.85,131.77,131.9,133.69,134.71,134.36,133.8,133.34,133.26,132.92,131.96,131.43,131.93,132.46,132.09,131.5,133.25,133.73,132.2,132.1,133.14,131.16,130.99,129.76,128.57,128.64,129.57,129.98,128.83,127.52,127.65,127.65,129.04,128.05,130.93,130.8,130.72,128.78,129.21,129.29,127.84,127.36,125.31,125.84,126.58,126.83,126.08,124.99,125.43,126.45,127.4,129.83,129.98,129.48,129.32,130.1,131.68,130.69,131.77,133.63,134.37,133.96,135.15,135.21,134.88,135.5,135.79,136.13,135.58,135.38,136.08,136.45,137.57,137.46,138.64,139.59,139.3,140.84,141.36,141.25,141.05,141.33,141.65,140.77,141.21,141.17,140.89,140.78,140.78,140.78,141,140.56,140.79,140.79,138.5,139.3,138.98,139.66,139.09,139.15,138.32,139.49,138.7,138.45,137.09,138.65,138.52,139.5,139.05,142.11,142.67,144.33,144.45,145.18,144.73,144.43,144.92,144.95,146.06,145.68,146.68,146.83,147.78,146.01,146.63,147.68,148.38,148.3,148.22,148.68,151.18,151.71,151.45,152.12,152.06,151.87,152.41,152.97,152.35,153.05,154.88,154.47,153.51,155.16,155.7,155.47,155.25,155.14,155.93,155.69,157.31,156.65,157.06,157.68,158.23,158.28,158.28,158.28,156.99,157.84,157.88,156.14,157.11,155.4,155.71,154.64,154.28,155.2,153.1,153.01,153.71,153.13,153.71,155.93,155.37,153.78,155.89,155.09,153.23,153.23,152.27,153.24,154.34,156.18,156.87,156.87,158.33,158.14,158.18,158.82,157.94,157.68,157.68,157.14,156.46,156.85,156.78,157.52,156.63,154.53,155.13,155.17,155.79,154.23,156.79,157.83,157.28,156.19,154.59,156.75,153.67,150.67,151.96,153.05,152.11,154.05,152.79,154.15,153.69,153.06,152.65,152.38,153.5,152.76,154.62,155.29,155.04,154.74,152.68,154.4,154.94,157.02,155.15,154.06,152.3,151.64,150.3,152.49,153.09,151.38,149.8,151.4,149.93,150.73,151.72,151.72,144.43,142.34,142.45,145.35,145.37,145.57,145.46,146.18,147.2,149.7,150.71,151.68,151.25,152.11,152.1,152.85,152.46,152.53,152.97,154.63,154.37,154.84,152.96,150.95,149.92,147.52,148.79,147.81,148.32,149.89,150.82,150.31,151.35,150.55,153.92,151.68,152.12,153.83,153.09,156.7,157.78,155.69,154.25,154.54,153.23,154.28,154.74,154.09,155.14,154.76,155.8,156.96,154.02,152.84,154.04,155.25,153.85,153.79,153.27,153.67,153.91,154.74,154.12,152.12,150.31,151.87,151.08,151.64,149.47,151.07,149.54,151.14,147.73,147.6,150.5,149.29,149.15,147.93,147.26,148.08,149.11,149.45,148.27,147.37,148.17,149.59,150.91,151.9,153.16,154.17,154.99,155.23,154.18,154.41,154.61,154.68,154.03,153.89,154.35,151.91,151.39,151.1,151.1,151.1,151.1,152.53,151.61,151.61,151.61,151.68,155.26,156.05,155.57,156.24,154.97,154.25,155.07,156.69,159.01,160.3,160.8,160.85,162.09,162.45,162.51,161.55,161.77,162.86,164.47,164.61,162.47,163.92,164.12,166.78,165.81,166.84,167.85,168.31,171.26,171.04,171.87,172.3,170.04,170.03,170.47,169.81,169.63,172.12,170.39,170.11,172.52,167.74,170.91,171.89,170.26,167.73,165.33,166.87,165.91,168.26,169.55,170.78,171.48,169.72,168.88,168.63,170.47,168.5,167.55,166,163.41,165.65,165.14,159.21,151.89,144.98,148.63,143.92,150.04,149.06,152.92,154.76,154.64,153.67,153.67,153.67,154.48,158.75,159.26,160.48,160.99,160.72,160.67,160.67,164.56,164.49,163.88,162.85,164.68,165.32,167.9,168.64,168.24,168.51,168.99,168.98,169.84,169.83,168.9,165.84,167.99,168.62,167.46,167.46,167.09,166.75,167.38,168.3,168.46,169.07,169.07,168.61,167.92,166.91,164.72,166.25,164.67,163.99,161.82,162.95,162.59,164.93,163.53,163.28,165.82,165.12,164.47,165.6,166.36,164.67,166.31,167.26,169.56,169.33,167.62,167.23,166.71,164.96,167.42,166.87,166.36,164.72,166.4,166.74,166.65,166.19,167.49,167.92,165.64,165.64,163.23,163.45,163.88,166.02,166.51,166.01,166.14,167.77,169.22,169.65,169.21,170.73,170.39,170.07,170.88,169.5,167.63,167.92,168.03,166.63,167.11,164.74,165.8,166.48,165.59,166.98,167.16,166.94,167.72,167.85,169.39,167.27,167.19,169.9,169.95,169.44,170.39,170.14,169.53,171.24,171.46,172.18,173.78,175.79,175.97,175.26,174.79,175.91,175.16,172.22,173.37,172.87,174.52,175.98,174.59,176.88,177.07,175.58,176.49,176.68,177.82,177.61,177.66,177.45,176.29,176.83,176.24,176.51,174.71,173.32,176.37,178.28,180.19,178.81,177.28,175.64,172.33,172.56,173.43,171.72,172.14,173.55,176.09,176.02,176.48,176.46,177.04,177.31,178.04,178.22,178.27,178.05,177.73,179.16,178.12,179.11,178.03,176.9,178.77,179.35,178.84,179.01,179.01,179.01,179.01,179.09,180.47,180.47,180.47,184.44,184.69,184.44,183.84,186.74,187.32,187.75,186.97,188.1,187.73,184.51,183.46,183.17,185.45,185.2,185.5,186.65,184.74,183.45,185.19,187.05,186.67,185.9,184.5,186.77,188.65,188.28,187.93,187.17,186.36,186.16,187.5,190.03,188.67,190.9,190.36,190.45,192.21,191.85,191.13,186.41,179.71,182.8,180.06,178.1,177.01,181.75,180.42,179,177.99,178.69,179.63,178.62,174.79,171.29,173.56,173.78,175.9,173.3,171.43,172.55,173.42,178.49,177.25,177.25,177.25,175.4,184.12,183.59,184.52,183.86,186.33,184.96,184.74,188.61,186.28,184.64,183.9,183.54,183.19,182.47,181.71,181.1,183.13,183.13,179.46,182.76,187.66,185.96,184.06,183.56,180.85,182.49,182.49,181.45,182.11,182.18,186.07,185.58,187.42,187.42,188.81,189.01,188.53,188.39,187.9,190.17,188.48,190.03,188.75,188.76,188.37,187.13,188.59,192.66,193.96,194.83,196.16,196.88,195.94,196.51,193.99,193.5,195.15,193.71,194.03,197.03,195.61,198.04,199.67,199.21,196.78,193.2,195.67,195.22,195.25,195.54,195.09,195.65,194,193.9,195.71,196.69,193.36,195.56,195.6,195.83,194.56,197.54,197.96,200.1,201.97,201.67,202.46,203.13,203.49,203.98,203.44,203.8,203.62,203.33,201.39,200.66,199.96,201.21,200.76,201,201.47,200.04,201.94,199.9,198.3,198.09,198.73,199.05,199.4,199.68,196.52,195.19,196.94,194.92,194.18,195.11,196.87,194.17,196.72,196.93,196.15,195.3,196.24,196.2,196.79,195.19,192.28,194.24,194.36,195.29,192.43,190.76,192.21,193.08,192.02,192.74,192.06,193.18,191.33,190.6,193.28,189.53,188.94,190.44,191.94,192.04,193.26,190.9,192.3,191.32,195.09,194.03,192.12,195.86,197.02,199.06,199.24,198.86,197.66,193.42,191.62,190.36,185.01,189.14,186.93,183.53,187.28,189.59,189.68,191.09,193.37,193.7,193.09,192.68,192.23,193.36,190.58,189.16,189.16],"HSCEI":[100,97.66,97.57,96.61,95.64,96.14,94.79,94.6,94.6,94.6,95.82,95.95,96.79,96.79,97.46,97.27,98.89,99.02,98.93,99.57,100.29,100.17,100.84,99.59,99.96,101,100.89,100.1,100.21,100.55,100.37,101.53,101.01,101.01,101.01,100.52,99.9,99.76,101.38,101.44,102.57,103.8,104.32,105.68,105.65,107.52,107.72,106.74,107.62,107.24,108.57,108.4,107.34,106.44,106.1,105.99,105.57,104.52,104.79,105.39,105.92,104.01,103.74,105.69,106.28,105.84,108.45,108.32,109.04,109.66,107.74,108.05,107.95,106.76,107.42,107.54,106.69,105.85,106.27,106.27,106.79,105.88,105.85,105.64,104.74,105.17,105.13,105.13,105.13,103.48,102.86,103.61,103.54,104.14,105.83,106.3,105.72,105.29,105.29,104.82,104.82,103.93,102.27,102.85,104.36,105.37,105.68,105.94,107.67,107.5,106.97,105.82,105.78,106.88,107.1,107.05,108.92,109,109.41,109.41,109.24,109.41,109.89,109.18,109.27,109.33,109.72,109.13,108.03,108.44,108.33,106.59,106.99,108.39,107.85,107.08,107.18,107.46,108.49,108.16,107.23,107.48,106.79,107.28,106.18,106.95,106.6,105.62,105.24,107.32,108.36,110.01,110.53,111.1,110.81,111.89,111.75,111.14,111.49,111.09,111.59,111.87,110.82,111.56,113.58,113.9,113.35,113.36,113.89,114.15,112.94,111.09,108.93,110.31,110.63,111.45,111.28,110.17,110.77,112.87,112.87,113.86,116.3,116.85,116.38,117.19,116.37,116.27,115.21,115.3,114.66,114.35,114.87,115.61,115.82,115.26,114.37,114.03,115.35,114.63,115.12,115.37,114.45,112.43,113,113.7,112.04,112.4,112.4,116.48,117.42,117.42,118.06,117.3,117.64,117.57,118.49,118.69,119.54,119.19,119.74,117.01,119.08,118.39,117.51,118.41,117.93,119.96,119.13,118.56,119.89,119.49,119.54,118.74,119.98,119.27,121,121.01,120.38,119.53,117.58,118.83,119.6,118.88,122.34,123.21,120.92,122.69,121.29,120.6,120.01,118.23,117.96,118.67,118.32,115.01,114.88,116.31,117.78,116.55,118.69,118.81,117.1,117.61,118.91,118.54,119.48,120.06,120.06,120.06,119.69,120.38,120.64,124.34,124.55,125.73,125.81,126.06,126.27,126.61,126.68,128.46,128.48,131.74,132.58,134.91,135.79,136.04,138.99,140.33,137.93,141.39,140.73,137.95,139.72,138.41,139.49,138.88,130.71,128.1,127.55,122.62,122.61,123.68,126.32,129.15,129.15,129.15,127.72,130.71,129.08,131.21,132.23,130.29,127.57,128.05,125.73,123.55,126.84,125.49,127.08,128.08,130.82,131.33,130.69,131.05,130.57,130.44,129.79,129.01,128.04,124.95,125.67,126.74,123.64,123.62,123.62,123.62,125.04,122.16,122.16,123.3,124.39,126.97,126.98,126.61,126.32,123.72,122.61,123.49,126.1,124.19,123.63,126.16,124.6,123.11,124.32,127.05,127.05,125.63,123.83,122.51,123.29,125.12,125.54,126.04,127.19,129.24,128.17,128.17,126.5,127.29,127.23,127.23,124.57,125.21,124.12,124.82,123.21,121.25,123.41,123.84,126.2,126.3,126.55,127.83,125.34,125.41,125.76,124,123.13,122.3,122.3,118.41,118.54,117.09,116.83,115.48,114.56,112.09,111.97,114.08,114.08,112.01,110.37,109.29,109.44,110.94,111.53,109.81,110.78,110.72,110.28,109.12,108.99,108.42,110.06,110.56,113.06,114.09,113.55,113.82,113.81,113.58,113.05,110.58,110.18,110.26,111.95,112.31,113.54,112.74,110.92,110.7,108.54,107.97,108.32,109.54,110.63,111.79,111.42,111.06,113.84,114.34,114.19,113,112.05,111.41,112.2,109.68,108.99,108.79,107.49,106.46,105.49,108.21,108.95,107.79,108.77,110.67,111.19,113.61,111.55,111.55,113.18,112.7,113.51,113.51,110.8,111.13,108.67,108.49,107.08,107.36,107.59,103.98,106.11,104.51,105.07,105.07,104.44,105.32,108.08,105.45,105.36,104.85,103.63,103.16,103.02,104.46,105.91,110.11,108.64,109.55,109.64,110.28,107.47,107.56,107.96,107.2,108.75,109.04,109.54,107.83,108.04,107.63,107.03,108.4,108.34,109.57,109.05,109.43,112.12,112.38,110.83,107.98,106.83,105.84,105.55,107.33,108.76,106.73,106.65,105.4,105.04,103.96,104.07,103.68,103.68,103.68,102.94,102.95,104.31,101.31,101.33,103.33,104.3,104.41,106.72,107.09,107.71,106.04,108.21,108.75,108.3,109.59,110.37,109.35,109.53,110.15,112.03,112.12,111.96,112.27,113.7,113.99,113.71,113.71,113.71,113.71,112.88,113.5,113.79,115.38,115.09,112.68,114.87,114.53,115.69,116.48,117.73,119.83,118.93,118.04,117.12,118.55,119.26,119.33,119.43,118.07,114.95,116.18,118.13,117.51,117.94,118.57,120.28,120.4,119.77,118.94,118.66,115.72,115.72,116.48,116.37,117.24,119.08,118.96,120.6,120.46,120.46,121.51,121.73,121.2,119.7,120.13,119.84,121.79,122.08,121.25,121.25,121.25,120.86,120.17,118.5,118.59,119.91,118.92,118.92,119.07,119.25,115.74,116.02,114.33,111.73,112.62,112.62,110.9,111.31,111.39,110.12,109.55,109.57,109.26,107.16,107.62,107.18,107.32,107.05,107.66,107.02,107.46,106.54,106.58,106.47,106.47,108.46,109.42,108.13,107.89,107.35,107.44,108.26,110.91,112.53,112.52,112.85,110.68,110.92,112.27,112.11,112.11,113.14,112.53,112.44,112.25,110.5,109.73,110.26,111.1,111.15,111.67,111.94,111.76,111.11,112.4,110.96,111.37,111.88,112.61,111.82,111.07,111.46,109.99,109.43,106.62,103.87,103.15,102.96,103.46,102.96,103.01,101.45,101.65,102.03,102.66,104.15,104.4,104.85,104.29,105.03,103.17,102.99,102.83,102.95,103.88,104.09,103.4,106,106.99,107.46,107.33,107.18,108.85,109.13,110.11,109.5,108.2,107.96,107,106.9,105.99,105.82,104.77,105.21,104.56,105.1,105.1,104.91,105.3,104.55,104.55,105.1,104.77,105.28,107.69,108.26,108.18,108.51,109.09,108.59,108.63,108.46,107.68,108.52,107.83,108.9,108.66,107.96,108.52,109.44,111.41,112.07,111.9,112.67,112.12,109.35,110.15,108.38,107.43,107.4,108.76,110.2,109.41,107.67,108.24,109.51,109.39,109.42,108.82,106.14,106.78,106.69,105.65,106.34,107.22,107.23,107.1,108.2,109.36,111.66,111.05,112.97,113.58,113.18,113.64,113.87,113.7,113.7,113.7,115.33,115.65,115.06,116.63,115.94,115.03,115.38,114.15,116.23,116.09,117.42,116.99,116.37,116.71,117.66,116.75,113.02,115.13,112.84,113.08,113.08,113.08,109.4,106.38,105.51,105.79,107.51,108.12,110.9,110.29,109.77,111.36,112.14,111.63,111.92,112.9,111.32,112.39,112.44,111.18,108.88,109,108.2,109.14,106.14,108.03,108.03,108.4,110.53,107.74,102.87,104.61,103.75,100.2,99.42,95.07,94.95,90.67,88.19,93.95,90.17,94.62,98.18,97.34,97.93,96.87,98.85,96.9,98.15,97.78,99.45,101.45,99.75,101.08,101.08,101.08,101.46,100.19,99.65,101.12,101.22,99.06,99.63,99.98,99.49,101.75,102.86,103.45,103.45,103.45,98.9,99.92,101.05,100.6,101.67,102.93,101.3,101.33,99.8,99.67,100.21,101.83,101.98,101.48,97.12,97.53,98.86,98.57,98.41,98.5,101.32,101.75,102.69,102.7,103.71,103.12,104.28,104.51,102.46,101.3,99.48,101.66,102.1,102.17,102.77,101.78,102.96,102.37,102.37,101.51,100.53,100.54,100.54,103.61,105.53,110.52,109.21,110.74,111.08,108.6,108.96,107.2,107.05,104.41,105.12,106.07,107.62,105.54,106.38,103.86,103.8,104.59,104.93,104.03,103.44,103.37,105.13,105.67,105.11,103.68,102.93,104.61,105.25,105.55,105.77,107,107.41,106.26,104.63,105.21,106.5,106.03,106.12,105.11,104.91,102.94,103.16,103.04,102.41,101.83,100.6,101.28,100.23,99.77,100.48,101.04,101.27,101.44,100.27,101,99.32,98.67,98.48,96.55,95.84,96.67,95.63,96.82,96.82,96.82,97.34,98.25,99.21,99.16,99.09,101.78,101.78,102.21,100.58,102.15,102.8,102.91,103.83,103.91,104.32,104.32,103.06,102.65,102.57,100.56,102.37,103.76,104.05,107.96,108.16,109.55,109.07,108.6,109,108.65,108.99,108.7,109.62,108.75,108.73,109.89,109.34,108.77,110.25,111.17,108.66,109.82,108.94,109.07,109.46,107.9,107.25,108.06,107.31,107.69,107.59,107.14,107.79,108.65,108.01,107.17,106.99,108,107.46,107.46,106.24,107.66,109.86,110.64,110.48,111,112.3,111.24,112.87,113.94,115.57,115.24,116.41,116.63,118.1,120.9,123.11,122.49,120.31,123.23,120.5,120.04,116.77,115.48,118.01,119.6,120.05,119.14,119.11,119.1,119.54,121.68,122.4,122.4,122.4,124.01,125.99,124.06,124.73,122.54,122.7,118.58,120.72,115.88,118,117.05,120.19,116.68,116.34,113.48,113.05,113.94,116.84,115.11,114.81,116.72,117.03,118.18,116.26,116.49,114.48,111.76,110.7,112.98,112.74,113.55,113.04,115.57,115.57,115.57,115.57,114.06,114.46,113.1,112.04,111.79,113.32,112.36,113.61,114.29,114.21,112.18,112.7,114.03,113.14,113.16,113.48,113.84,111.53,110.37,110.92,110.46,110.82,110.23,109.74,107.47,108.76,106.53,107.2,108.22,109.77,109.77,109.65,110.27,109.64,111.19,111.84,111.77,111.2,112.19,113.23,112.83,111.55,111.33,110.74,110.54,110.29,110.41,110.76,110.76,109.92,108.83,109.1,109.69,108.67,107.87,109.97,110.01,112.08,111.92,110.83,109.86,109.86,107.31,105.85,105.81,104.57,101.2,101.85,102.47,104.19,103.7,104.82,104.6,102.6,101.63,101.29,103.1,101.37,96.38,91.48,93.46,97.01,95.13,96.19,96.03,97.04,95.78,95.54,95.96,97.87,98.37,97.52,96.62,95.46,93.32,94.27,91.86,90.07,90.82,93.74,93.51,92.08,92.29,92.68,94.62,95.52,96.24,95.73,96.55,97.55,97.35,94.62,96.71,95.19,93.57,92.07,90.72,92.11,89,89.02,89.02,89.98,88.66,88.44,89.84,90.26,89.91,89.91,87.79,87.73,86.67,89.77,90.41,92.72,91.17,91.17,91.17,92.38,92.43,94.13,95.58,95.54,96.4,96.04,95.4,93.69,93.27,92.33,91.69,91.32,91.25,92.24,90.88,90.6,90.73,91.81,93.22,93.9,93.61,95.05,94.72,93.1,92.42,92,90.95,90.61,90.76,88.36,87.56,86.22,86.81,87.64,87.11,85.25,87.85,87.81,89.2,88.38,88.1,86.73,85.95,86.02,84.67,82.86,83.88,84.43,84.53,84.5,84.5,84.43,83.44,83.42,84.86,84.37,84.28,82.58,83.13,84.8,86.19,86.22,88.74,88.63,88.14,87.2,87.05,86.97,90.27,90.53,89.2,87.61,87.7,85.42,84.59,86.03,86.03,86.03,86.03,88.44,88.5,87.71,89.87,90.56,90.5,88.79,87.86,89.42,89.75,87.96,87.12,85.21,85.69,82.74,82.34,82.67,82.97,81.48,81.39,79.2,76.37,74.57,74.07,74.75,72.74,67.54,63.09,70.98,76.32,75.89,74.64,77.67,78.66,77.56,75.04,76.2,77.4,78.4,77.54,77.65,80.06,80.06,78.39,77.22,77.17,74.27,74.84,75.36,76.09,76.09,76.09,73.85,73.13,71.73,71.83,68.87,69.52,69.91,71.28,75.2,75.2,74.87,73.54,73.33,70.16,70.16,68.6,69.75,67.94,70.13,70.33,72.91,73.04,71.08,73.37,72.35,70.92,71.07,70.85,72.97,74.75,76.41,75.68,74.88,74.88,77.27,76.94,79.12,78.37,78.4,75.63,75.56,76.79,74.79,75.91,76.24,77.78,75.57,76.89,78.6,80.54,81.33,79.28,78.99,78.99,78.79,78.74,77.74,77.67,77.8,75.43,74.09,73.62,73.42,71.69,73.86,73.12,73.96,73.14,73.22,72.91,74.03,73.06,72.97,70.94,70.85,69.05,69.41,70.88,71.11,70.28,70,68.45,70.3,70.65,70.21,69.32,69.6,69.03,69.23,68.98,68.5,67.64,70.56,71.31,70.8,70.47,70.73,69.46,68.74,67.77,67.54,67.1,66.31,68.29,68.29,68.34,66.67,67.06,66.15,65.3,65.99,64.57,63.83,63,63.24,63.37,61.39,60.91,60.93,60.34,60.34,64.13,63.73,62.59,60.59,59.03,58.65,57.29,58,58.04,59.31,57.67,56.79,56.84,52.69,53.37,53.75,54.02,51.81,50.88,53.67,55.17,53.27,56.49,58.07,57.72,57.02,55.81,60.45,61.61,64.59,64.14,63.26,63.11,61.84,60.8,61.25,61.74,61.52,60.5,64.26,65.67,65.78,65.62,69.09,68.54,66.28,68.69,70.41,68.29,68.56,69.05,67.91,68.36,68.05,66.68,66.97,69.2,68.44,68.44,68.44,69.78,68.98,69.08,69.08,70.41,72.79,73.9,73.6,75.07,74.84,75.32,75.33,76.15,75.73,75.35,75.63,75.34,77.1,77.1,77.1,77.1,79.4,80.09,77.23,76.5,77.89,77.33,76.11,74.07,74.51,74.07,75.35,73.42,73.61,73.26,72.31,73.05,72.03,72.78,71.35,70.4,70.68,69.06,68.72,67.81,71.24,70.65,71.5,71.48,71.22,69.31,68.51,66.41,67.9,66.34,67.58,66.79,68.16,66.66,67.48,68.41,70.43,70.01,68.5,69.34,70.87,71.32,71.8,71.51,70.84,70.84,71.03,71.03,71.03,71.61,70.74,70.84,71.24,72.7,72.15,70.98,71.04,69.69,69.37,68.01,68.56,68.77,69.05,69.05,68.82,67.89,69.22,70.04,71.07,69.39,68.86,68.98,68.65,69.85,69.95,68.38,69.19,67.94,68.96,68.03,66.74,65.25,65.25,64.4,64.74,63.5,63.36,66.23,66.6,66.76,67.39,67.38,67.89,67.85,68.19,67.76,69.78,70.4,69.82,68.56,67.03,67.03,65.88,65.65,67.02,67.19,66.21,66.19,67.9,68.14,66.86,64.58,63.87,64.24,64.86,65.71,67.42,67.57,67.57,65.94,65.75,65.57,66.09,64.61,68.04,67.47,68.73,70.15,71.08,70.62,68.71,68.54,69.36,69.38,67.87,68.13,68.29,67.39,66.18,65.59,64.63,64.83,63.33,62.13,62.82,63.02,64.58,63.62,64.35,65.8,65.49,65.24,65.24,67.31,65.9,65.98,65.06,65.06,64.89,64.5,64.24,64.65,65.01,63.98,64.24,63.69,62.84,64.52,63.16,62.13,62.54,61.72,63.34,63.34,61.29,60.61,60.66,61.55,61.8,62.36,63.19,64.57,63.01,62.33,62.77,62.6,61.04,60.49,60.49,59.75,60.31,60.37,61.6,61.41,60.39,60.37,60.9,62.36,63.69,62.71,62.23,62.13,60.79,61.7,61.45,63.92,63.02,61.55,62.88,62.61,62.59,63.58,62.24,62.08,61.37,59.95,60.35,59.36,58.76,57.79,58.35,57.86,57.68,57,57.84,57.19,57.42,58.73,58.05,57.62,57.83,57.9,56.55,56.55,56.55,57.73,59.39,59.43,58.44,57.99,58.2,57.77,56.47,56.15,55.85,56.61,56.48,56.11,55.05,52.88,53.29,52.82,51.53,52.97,55.15,56.34,55.23,55.73,54.35,53.51,53.82,53.77,53.75,56.39,55.86,55.22,54.67,54.67,54.67,55.49,55.75,57.27,56.51,56.86,58.14,59.33,59.4,58.97,59.83,58.61,58.5,59.02,58.86,57.31,58.45,57.84,58.28,59.23,61.3,61.12,60.86,59.97,60.25,59.55,59.8,60.84,59.32,59.29,60.02,59.02,59.87,59.87,59.87,61.41,60.53,60.53,60.41,60.47,60.74,61.99,61.86,60.58,60.34,59.18,59.24,59.8,59.21,60.08,61.35,62.85,63.06,64.6,64.73,64.64,64.64,66.32,67.46,67.71,67.24,66.52,67.59,69.22,69.66,69.46,69.46,70.79,71.45,71.76,70.27,70.24,69.05,68.05,68.91,68.89,67.56,66.59,65.86,67.3,67.53,67.41,67.54,67.07,67.07,66.47,65.52,66.16,65.68,65.66,65.61,67.87,67.55,66.35,66.36,66.6,66.73,65.16,65.24,65.24,65.68,66.51,66.67,65.75,64.75,64.66,64.4,65.65,67.3,66.16,65.08,64.88,64.98,63.52,64.43,63.82,63.28,61.99,61.93,62.65,61.68,62.92,62.71,61.56,60.55,60.3,61.13,61.21,62,62.12,62.33,62.08,62.18,63.48,64.14,63.83,63.28,64.13,64.08,64.69,64.97,64.14,64.36,65.23,64,63.91,63.2,62.9,62.9,61.85,62.09,61.64,62,62.55,62.75,63.63,63.63,64.96,65.75,65.83,69.18,69.7,73.01,75.21,77.37,77.37,82.85,81.54,84.03,85.83,77.1,75.89,78.51,78.51,78.09,74.98,74.88,73.97,76.98,75.63,75.86,77.05,75.82,76.09,76.15,76.42,75.07,74.84,75.65,75.91,77.85,75.86,77.75,76.87,75.78,73.43,73.47,71.84,71.91,72.71,72.97,73.06,72.48,70.96,70.7,70.59,72.4,71.34,71.57,72.21,72.86,72.99,72.26,73.53,75.84,75.27,74.69,75.83,74.04,73.49,73.21,73.98,73.69,73.6,74.32,75.25,75.25,75.25,75.27,75.01,75.11,73.05,73.76,73.52,72.63,72.02,71.9,71.07,70.51,71.99,72.24,73.14,73.24,74.55,75.43,73.94,73.81,75.34,76.06,76.06,76.06,76.06,76.06,76.08,78.75,77.95,79.23,80.2,81.87,80.8,83.02,82.45,85.84,85.76,87.32,87.19,85.75,89.29,88.8,87.56,90.59,89.99,86.72,86.75,86.21,88.92,92.09,91.84,89.89,90.2,89.45,89.02,91.47,91.99,94.56,94.41,92.21,90.07,91.19,88.77,89.16,89.4,88.67,87.74,87.96,87.9,86.75,86.75,74.83,76.56,77.64,79.01,80.38,82.07,82.25,80.15,81.37,81.37,81.37,81.91,83.62,83.01,83.25,83.25,83.12,83.21,83.21,84.8,84.8,85.12,84.92,85.52,85.6,88.18,86.4,88.53,87.67,87.25,87.17,88.49,89.23,88.17,88.44,86.93,87.26,87,88.19,86.87,86.12,87.78,88.36,89.48,88.91,90.46,90.33,91.34,89.94,89.17,89.94,89.58,88.54,86.66,87.85,88.58,90.26,91.28,90.7,90.28,89.41,89.41,89.89,89.1,88.7,88.69,89.72,88.58,89.31,89.51,89.97,91.46,91.3,91.21,92.59,93.14,93.5,95.21,95.38,94.28,94.55,94.23,93.12,91.52,90.71,91.63,92.22,92.03,92.54,91.65,91.57,91.87,94.27,94.05,93.13,93.07,92.79,92.86,92.46,93.55,95.28,94.26,92.93,91.87,92.19,93.98,93.84,93.24,92.08,93.31,93.98,95.22,96.11,95.41,96.48,96.69,96.71,98.87,97.43,97.59,96.54,95.72,97.29,97.3,95.85,97.4,98.45,98.45,100.19,99.51,98.63,98.63,98.12,98.19,96.42,95.02,93.54,95.31,95.4,92.85,95.12,95.84,95.03,95.82,96.47,97.54,96.6,96.6,96.3,94.46,95.39,94.51,94.41,96.39,95.48,97.29,97.48,98.28,98.9,96.82,96.11,94.53,94.28,94.2,91.9,93.54,94.36,94.4,94.42,94.07,94.51,94.61,93.02,93.82,94.77,93.59,92.07,92.26,92.05,93.54,91.88,90.23,91.11,91.09,91.71,92.1,91.84,91.85,91.85,91.85,91.61,92.63,91.84,94.47,94.25,95.24,94.15,93.13,93.22,94.99,95.67,95.98,95.47,95,94.11,93.7,93.99,93.9,94.38,94.24,95.25,98,98.42,95.99,93.55,93.27,93.22,93.69,93.05,94.46,95.23,95.49,94.53,93.06,93.45,93.45,93.45,93.45,92.31,94.76,92.81,93.08,90.81,91.28,89.65,88.69,87.41,87.07,88.89,88.41,89.74,89.68,89.63,89.34,90.83,90.94,91.03,89.59,88.34,85.59,87.57,88.43,86.44,87.1,86.53,86.28,87.62,87.13,87.13,87.13,87.13,89.4,88.73,89.17,88.62,89.34,89.82,91.75,91.13,91.68,92.14,90.68,89.97,90.41,90.21,89.07,90.72,89.45,89.45,90.4,89.95,90.67,91.9,91.58,91.53,91.51,91.45,91.27,89.54,88.58,89.02,88.66,87.32,88.1,88.1,88.37,87.19,86.18,86.81,87.65,90.28,88.57,87.59,86.92,85.94,85.77,85.71,84.66,86.28,86.29,84.9,83.91,82.18,82.18,81.54,79.94,80,78.39,76.87,78.36,77.87,77.87,78.43,79.33,80.49,80.06,83.29,82.39,82.83,83.1,83.48,84.32,85.7,83.83,86.36,86.14,85.01,86.06,85.21,86.19,86.92,88.85,89.06,88.73,89.14,88.34,88.64,87.56,87.9,88.83,87.86,87.02,86.82,85.93,86.95,87.09,87.28,88.07,88.96,87.28,87.01,87.92,87.47,87.47,87.71,87.19,87.06,86.39,88.14,86.85,86.52,86.22,85.25,84.96,85.35,84.53,84.55,84.23,84.74,85.92,86.16,85.24,85.16,84.13,84.66,84.26,84.69,84.69,82.74,82.95,83.75,83.27,82.53,83.95,84.16,84.22,84.31,83.49,83.74,83.74,82.73,81.84,79.22,79.91,80.38,80.02,80.28,79.9,81,81.45,81.84,83.02,86.22,85.25,85.1,85.16,84.19,83.01,81.78,82.23,81.44,80.74,79.23,77.83,77.56,76.78,76.09,77.2,78.76,79.42,79.09,78.36,77.6,76.85,77.22,77.81,77.47,77.7,77.61,77.61],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,100.1,100.77,100.72,101.25,100.99,100.9,100.9,100.74,100.78,100.77,99.44,99.28,99.28,99.28,101.77,101.39,101.04,101.04,100.25,100.58,99.38,100.17,99.18,97.71,98.13,99.06,99.4,98.12,97.58,98.98,100.77,101.11,100.6,98.9,99.45,98.24,98.26,98.56,98.22,98.72,98.2,100.65,101.07,99.92,100.96,100.49,99.9,99.99,100.66,100.66,100.61,100.16,99.24,99.3,100.73,101.62,101.12,100.65,100.47,100,100.34,101.82,101.97,101.85,101.68,101.75,101.39,101.39,101.05,98.9,99.13,100.05,98.61,99.74,99.81,99.01,98.21,98.6,97.7,97.96,96.59,96.94,97.63,97.37,96.36,95.71,95.23,95.33,95.66,95.73,95.72,96.71,98.04,99.09,100.19,99.99,99.7,100.3,101,101,101,101,103.33,103.06,103.36,103.68,103.27,103.2,103.46,102.92,101.56,101.75,102.21,101.87,102.54,102.91,102.25,102.23,102.2,102.06,103.15,104.8,104.76,103.77,103.8,103.41,103.95,103.4,103.35,103.27,103,103.58,104.23,105.07,104.6,104.45,104.57,104.67,105.05,104.55,105.02,104.05,104.17,104.04,104.3,103.85,103.51,104.3,104.89,104.39,104.4,104.49,104.49,103.88,103.98,104.63,104.39,103.75,103.64,104.14,104.29,103.67,103.49,103.8,104.29,104.03,103.63,104.17,103.86,102.52,102.47,102.47,101.47,102.6,102.47,102.33,101.13,100.72,100.68,100.94,100.52,101.03,101.02,100.57,101.31,102.04,102.27,101.32,100.69,100.54,100.74,100.11,101.52,102.72,103.18,102.88,103.41,103.41,105.43,105.49,105.68,105.42,105.94,105.59,105.26,105.76,105.73,105.96,107.07,107.13,107.14,107.46,107.46,108.15,108.45,108.84,109.88,110.4,110.82,110.96,111.4,111.45,112.69,113.25,112.75,112.91,114.31,114.32,114.32,116.45,117.06,117.06,117.11,119.13,119.01,118.78,117.8,116.24,116.24,114.41,116.09,116.33,115.62,116.43,116.98,116.98,117.13,116.84,116.79,117.37,118.03,118.52,117.94,117.5,115.18,116.85,118.48,119.14,118.76,118.2,117.87,117.14,118.95,118.77,118.9,118.76,118.95,119.14,118.9,119,118.34,118.24,118.24,118.24,122.09,123.17,123.17,123.87,123.55,123.15,122.85,123.17,124.4,123.97,123.42,123.66,123.7,125.3,124.34,122.94,122.74,122.73,120.97,119.97,121.98,120.88,117.81,112.24,112.42,113.7,111.06,111.06,110.34,109.87,111.49,112.81,115.04,113.88,114.11,112.9,113.71,115.06,116.29,114.62,112.83,110.01,109.29,111.24,110.38,110.98,111.51,113.35,114.1,113.11,113.25,112.58,111.57,111.05,111.05,112.15,107.09,107.86,110.72,109.23,109.9,111.43,111.09,110.59,110.73,112.42,112.02,112.59,113.2,112.64,112.5,113.12,113.41,113.47,115.09,115.26,115.11,114.72,115.71,115.38,115.92,116.69,116.69,116.9,116.72,116.72,116.72,116.69,116.91,116.39,116.85,118.2,118.76,118.51,117.99,118.62,119.1,119.47,119.25,117.85,116.53,116.61,116.76,116.13,114.36,115.31,115.15,116.74,117.07,117.51,118.54,117.87,118.44,118.83,119.28,118.1,118.69,117.8,115.71,117.15,117.86,116.95,116.02,116.04,115.68,115.67,115.85,113.29,113.15,112.79,111.91,113.16,114.54,115.29,113.91,115.24,117.37,117.37,117.89,118.39,118.24,117.89,116.33,116.92,117.45,117.31,117.97,117.09,117.14,118.14,116.93,116.99,116.9,117.71,117.61,117.37,115.81,113.52,116.11,115.32,115.26,115.67,115.3,115.41,116.15,116.4,117.39,118.42,118.49,118.67,118.78,118.76,117.94,117.88,117.28,116.8,115.86,116.2,117.72,117.4,118.53,119.95,119.95,121.64,122.95,122.96,123.98,123.98,124.34,124.83,123.6,125.28,125.93,126.06,125.23,124.53,123.53,123.53,121.9,122.09,117.33,117.87,115.67,117.12,118.63,117.68,117.03,117.46,114.32,114.74,110.47,110.03,109.85,111.45,113.85,112.64,115.53,113.74,115.03,114.71,116.79,115.56,115.67,113.28,113.47,113.24,112.6,113.34,112.1,111.71,112.43,112.43,113.29,114.02,115.18,115.63,116.09,117.25,114.45,113.85,111.68,112.6,110.21,109.84,112.2,113.31,111.02,111.7,109.67,109.01,105.92,104.74,104.74,99.49,100.38,104.28,103.95,103.95,103.95,103.95,101.6,104.08,104.94,106.09,104.73,105.74,105.74,106.76,106.18,105.97,107.34,107.61,107.11,106.96,106.86,107.89,107.25,107.33,106.77,107.89,107.97,108.47,108.26,108.42,107.78,105.61,105.61,108.37,109.82,109.8,108.55,110.53,110.64,111.31,111.48,111.28,111.81,111.4,111.96,111.07,112.2,113.34,112.84,112.17,111.44,109.2,109.72,111.69,110.58,110.56,111.41,112.11,112.01,112.23,112.23,112.33,108.95,111.3,111.04,109.25,110.14,111.71,111.69,112.77,112.84,113.26,113.03,113.24,112.64,112.77,113.59,115.14,115.42,115.71,114.73,115.31,115.4,115.61,115.3,115.86,115.61,115.61,115.61,115.61,115.61,115.61,115.61,113.87,112.2,111.16,110.86,110.06,109.42,110.05,109.4,110.37,110.64,110.49,110.54,109.86,109.68,110.02,110.42,109.09,108.77,107,106.01,106,107.91,107.9,108.47,109.77,110.13,109.74,109.24,109.68,109.71,108.93,110.8,111.47,110.41,110.56,110.08,109.52,110.83,110.5,112.86,112.99,112.38,112.72,112.95,111.85,112.01,111.84,112.41,112.63,112.63,111.85,111.51,109.31,111.5,111.24,112.3,112.76,113,112.49,112.27,112.75,111.78,111.88,109.52,107.62,106.92,106.56,106.96,107.43,107.43,106.24,107.28,105.98,106.05,106.8,107.39,107.09,107.14,107.57,105.23,106.25,106.37,106.27,107.54,107.1,107.12,107.25,109.52,110.11,110.72,111.11,112.18,113.02,114.2,114.2,114.27,114.06,114.5,114.68,114.68,114.78,114.37,114.51,113.64,113,113.67,113.11,110.85,111.2,111.02,112.12,111.44,111.94,113.22,113.22,115.34,116.72,116.61,116.82,117.12,117.12,117.51,118.16,118.42,118.77,119.32,118.64,119.08,118.68,118.68,120.77,121.04,121.17,121.49,121.18,122.16,121.12,120.19,121.03,121.62,120.98,120.23,119.66,120.04,120.98,121.4,121.73,121.58,120.98,122.21,121.43,120.16,121.02,121.3,121.7,121.59,121.49,121.66,124.77,124.4,125,124.31,123.95,123.7,123.72,123.77,123.52,124.26,123.81,122.87,122.87,122.87,122.87,120.52,122.45,120.52,123.3,123.88,123.88,124.78,124.22,124.3,124.87,125.09,123.95,124.81,123.59,123.75,121.24,120.58,121.43,119.34,120.52,119.31,119.9,121.12,124,123.76,123.02,123.02,123.93,123.76,123.03,122.18,120.46,121.54,121.95,121.47,121.47,117.41,116.48,114,109.81,110.86,109.5,109.59,110.78,107.77,102.31,103.19,100.84,96.4,90.53,88.31,88.36,86.87,85.97,85.97,87.71,93.97,101.52,96.94,100.71,99.12,98.25,93.83,92.55,92.56,96.48,98.42,100.52,100.48,101.27,98.91,102,101.54,100.19,103.34,102.16,100.14,99.4,100.91,100.04,102.75,102.69,102.69,104.88,101.9,101.9,101.9,101.9,102.19,104.81,105.91,105.78,105.26,103.43,104.07,104.57,106.13,106.97,106.75,105.89,107.73,110.48,111.25,113.83,113.63,114.59,115.96,117.45,117.88,118.75,120.38,119.93,120.11,116.72,115.85,111.83,117.29,116.63,116.11,116.75,116.54,117.12,117.04,115.61,116.92,114.24,115.76,114.9,115.02,115.86,117.97,117.46,116.54,117.01,115.77,118.34,117.31,119.18,118.27,117.88,117.99,118.86,118.17,118.17,118.17,117.98,117.68,116.33,116.03,112.76,115.28,117.24,116.94,116.44,115.98,115.98,118.16,118.65,120.75,120.96,119.96,119.72,120.03,118.84,119.04,119.38,121,120.97,120.54,118.85,120.18,120.18,120.74,121.88,120.53,119.93,120.88,119.63,120.68,121.57,122.36,121.82,121.93,121.12,121.33,121.33,121.33,121.26,119.91,120.52,122.12,122.26,120.42,120.42,119.61,121.08,121.71,121.65,122.82,122.68,122.36,122.58,122.71,122.09,121.59,122.94,122.4,122.78,121.92,122.14,122.03,121.98,121.63,121.18,119.34,120.99,120.99,123.07,125.2,126.34,129.01,129.36,131.66,132.55,131.85,134.56,135.12,133.63,133.14,132.58,132.58,135.9,136.58,137.83,138.39,137.29,139.13,139.2,139.24,138.94,137.88,137.47,139.29,138.97,138.43,138.84,138.61,138.97,139.23,139,138.75,137.31,137.77,138.51,138.45,139.48,143.18,142.54,142.54,141.58,141.06,140.52,142.78,146.15,146.15,146.28,147.8,149.05,148.12,146.69,148.72,148.15,149.36,148.71,149.7,148.26,148.73,146.45,143.68,145.9,147.31,148.79,147.2,149.47,152.64,153.25,153.54,153.54,153.32,156.25,158.24,157.33,157.04,155.91,156.63,156.63,154.11,156.69,150.44,154.07,152.74,153.52,150.26,149.92,149.29,150.77,150.81,151.72,154.35,154.6,155.41,155.37,156.94,154.73,151.53,150.6,147.53,149.22,151.54,152.62,152.87,151.55,152.64,155.06,156.28,154.24,154.42,154.3,154.61,153.42,154.52,153.85,153.96,154.17,154.18,151.14,148.07,151.6,150.73,151.28,150.58,150.9,150.9,149.65,149.65,149.65,149.65,152.34,152.48,153.31,148.59,146.19,142.56,145.87,144.52,147.54,145.66,145.94,147.08,147.32,148.3,148.76,148.28,151.4,149.89,149.66,150.34,150.92,150.32,150.72,150.43,149.9,150.41,150.35,151.46,152.91,152.13,150.72,150.43,145.48,150.02,149.97,149.97,150.96,150.87,149.65,149.54,149.1,149.5,148.53,148.77,147.33,146.04,145.12,148.38,149.16,148.59,146.88,145.44,143.62,142.25,143.08,143.08,143.08,144.56,145.27,143.25,144.3,141.71,144.29,143.57,143.27,144.02,144.49,144.49,144.85,145.79,145.51,145.31,142.95,142.44,143.28,141.69,140.3,142.8,144.04,144,144.09,143.56,144.33,145.89,147.77,148.25,151.29,154.05,155.38,156.76,155.86,157.8,158.14,159.3,158.47,157.49,158.41,158.41,154.98,153.94,153.94,157.11,157.06,156.77,153.45,152.97,149.43,147.74,144.5,142.98,143.76,145.68,148.01,146.63,146.16,148.29,150.98,150.75,151.74,151.95,149.11,149.61,148.55,151.17,151.13,149.69,150.06,153.98,153.33,153.33,154.75,153.8,153.25,152.1,151.18,152.06,153.79,154.66,154.82,154.2,153.73,154.5,154.64,154.64,152.19,153.21,149.33,146.9,144.5,145.09,144.15,145.58,145.05,147.79,149.9,149.2,147.7,148.75,147.67,147.81,150.97,148.26,145.1,148.12,148.35,149.57,149.49,148.94,150.98,150.14,149.54,149.54,149.54,152.19,152.35,147.96,147.91,147.91,146.58,149.4,147.97,146.07,147.16,146.76,142.66,144.25,142.95,143.29,140.92,140.29,135.92,138.77,140.24,140.64,143,141.49,142.52,141.53,141.71,143.25,143.85,143.85,140.65,139.53,142.62,141.44,140.87,139.77,137.37,137.37,134.89,137.51,137.78,139.43,137.08,138.04,134.96,131,128.76,128.38,133.43,130.69,131.44,131.65,133.8,138.43,139.34,139.34,141.4,145.64,146,146.21,145.14,146.74,145.57,144.5,143.69,144.06,144.33,142.05,139.65,140.16,139.31,136.78,139.42,141.13,140.72,139.19,140.16,141.36,143.11,140.78,138.11,138.68,137.05,139.44,139.44,139.29,139.29,139.29,139.29,140.25,136.7,135.91,136.15,133.73,137.26,137.88,138.47,139.77,137.13,138.88,140.24,138.93,138.56,138.18,139.1,142.15,141.69,142.61,142.38,144.19,144.99,145.14,146.64,146.71,144.51,140.17,138.31,136.73,137.28,134.85,133.85,136.32,135.82,135.93,137.59,139.56,140.49,139.22,137.08,134.71,135.84,137.24,135.6,137.59,137.73,139.26,136.79,137.53,138.38,139.13,139.13,140.03,143.77,144.4,144.98,143.87,143.64,143.95,144.47,144.4,145.39,143.32,144.09,145.08,146.34,146.72,145.43,144.49,144.49,148.27,149.96,149.94,151.78,150.32,150.26,149.55,147.78,147.06,147.92,148.76,144.8,146.44,145.9,143.67,143.61,143.45,143.49,142.47,145.77,146.54,148.24,148.62,144.49,144.78,143.18,143.18,143.81,141.86,141.03,141.03,137.28,138.01,135.94,137.23,134.71,136.16,140.19,140.86,141.85,140.84,140.84,137.12,137.1,136.27,140.7,139.07,141.04,141.57,140.27,139.67,140.1,141.53,142.48,142.03,140.78,143.28,143.76,143.68,143.68,141.27,142.97,144.76,143.95,142.55,146.8,145.24,145.38,145.57,145.07,144.91,145.14,146.03,146.03,147.42,146.9,146.27,145.57,145.27,146.6,144.27,144.49,144.83,143.8,143.22,144.91,144.61,145.19,146.24,145.7,142.97,141.47,137.99,137.05,137.68,136.26,137.15,137.37,136.81,135.53,135.53,135.53,135.53,133.57,134.11,134.9,134.9,135.95,137.36,137.38,135.66,134.12,135.76,139.15,137.14,137.91,139.75,141.79,142.29,142.12,142.22,142.48,141.93,142.04,142.32,142.88,143.84,143.79,143.38,143.27,143.72,142.45,143.36,142.84,143.85,142.9,143,142.69,140.78,140.78,142.59,142.44,142.55,142.92,142.82,145.05,146.66,147.03,147.73,148.66,146.18,144.56,141.39,141.43,140.29,141.97,139.95,139.95,142.66,142.41,142.23,142.71,142.93,144.82,144.3,145.64,146.4,146.92,144.46,142.69,142.93,143.52,145.03,145.86,146.24,147.99,148.1,148.85,148.58,148.84,148.36,148.51,148.65,147.59,147.8,149.88,151.26,151.44,151.44,151.44,151.44,150.36,151.88,151.26,151.28,152.64,153.87,155,156.3,158.8,160.01,161.46,160.79,159.36,159.98,160.57,162.22,162.71,160.43,161.78,163.73,167.33,168.83,165.75,164.34,167.58,168.46,171.49,174.01,173.92,175.06,173.32,173.42,174.38,172.77,170.26,169.83,169,172.4,172.61,172.38,175.31,173.59,173.16,170.22,168.22,167.19,167.26,165.91,168.38,168.23,168.23,168.77,170.86,168.75,167.78,169.84,169.75,169.67,170.83,170.15,172.29,173.87,169.88,167.03,167.2,167.52,168.16,167.26,168.66,168.66,166.51,167.44,164.99,164.26,163.35,163.95,165.46,166.26,167.69,164.25,167.09,167.38,167.93,169.42,169.89,171.08,171.59,172.65,171.35,169.35,168.63,170.23,169.87,172.27,174.17,174.17,172.66,171.52,169.17,168.29,169.73,167.84,168.13,165.54,165.46,164.96,162.24,158.55,161.4,160.98,160.98,164.89,165.87,168.77,167.84,164.43,166.41,166.42,163.25,162.36,161.01,161.33,162.41,158.94,160.97,159.43,160.28,164.13,165.94,165.94,169.88,167.61,167.07,169.56,169.15,169.24,169.82,174.1,173.6,174.44,173.41,173.24,173.74,173.74,174.65,173.72,173.52,173.06,173.93,173.64,172.6,170.23,173.71,170.66,167.8,170.32,170.58,171.01,169.77,171.24,170.14,172.54,174.91,172.13,172.27,172.72,172.98,174.93,174.2,173.81,173.81,173.81,172.89,173.36,173.36,175.36,178.88,182.04,184.78,186.47,185,184.27,184.21,186.79,189.82,189.67,188.15,188.21,185.69,187.12,187.32,188.47,187.04,187.8,188.82,187.81,187.6,191.46,191.64,191.64,197.18,195.82,198.19,199.9,199.81,199.25,198.73,203.07,203.07,203.77,203.8,203.64,203.42,207.29,208.32,208.26,208.22,205.67,206.14,201.63,201.51,200.98,201.56,201.04,206.41,207.77,207.77,211.99,212.37,209.9,209.82,211.71,208.63,209.67,206.73,206.92,204.91,206.57,202.52,204.36,206.57,205.58,204.86,205.28,203.77,199.81,197.17,197.78,192.53,194.45,195.04,199.76,195.44,197.03,197.03,199.47,198.79,198.59,198.59,198.59,201.7,198.42,197.75,198.56,198.3,199.21,199.37,202.15,201.46,202.92,202.28,200.57,203.1,200.72,202.04,201.81,200.26,197.65,199.9,202.16,201.72,199.91,201.02,200.92,202.76,203.26,201.92,201.11,201.6,197.9,199.87,200.33,200.65,200.46,201.54,203.46,206.02,204.33,205.59,205.84,208.14,210.77,212.5,212.49,211.81,215.96,217.27,219.3,213.94,213.94,214.38,213.45,208.41,208.08,205.67,205.65,203.36,196.69,195.64,199.8,200.1,203.09,198.02,186.51,163.39,180.1,182.25,180.91,181.91,181.91,188.19,189.28,190.75,197.69,194.19,197.69,197.12,198.46,199.26,197.94,198.86,199.3,199.25,200.73,201.01,200.93,192.42,190.39,189.01,188.1,187.8,185,191.31,190,190,188.03,188.95,192.98,195.93,195.93,197.06,196.69,202.17,206.87,196.95,200.75,196.37,200.23,200.67,204.29,202.24,204,204.54,205.71,205.71,207.29,203.5,202.1,202.46,202.32,199.51,197.91,198.11,196.92,200.51,202.06,204,202.98,197.64,197.64,199.83,205.06,204.54,205.16,205.33,204.51,201.11,200.15,200.7,198.51,199.52,199.2,197.5,198.84,201.42,199.66,198.07,199.18,198.45,200.03,203.85,203.99,204.61,203.03,203.39,204.47,204.49,206.97,205,204.94,204.45,202.98,201.59,201.01,203.4,202.75,203.24,205.51,209.21,207.21,207.21,207.21,207.21,204.15,208.19,207.65,205.7,203.55,203.55,199.83,199.67,200.34,199.71,202.05,202.7,205.92,207.54,207.4,205.5,202.65,204.71,205.23,205.53,200.07,201.51,201.68,202.9,201.45,201.53,201.53,202.37,204.96,203.34,203.46,203.96,203.41,200.89,201.4,201.4,198.6,198.11,198.7,192.98,196.25,193.89,194.34,195.83,191.59,192.32,191.1,191.23,191.08,192.45,194.23,196.56,196.08,196.08,195.69,195.33,196.23,197.51,196.33,192.8,184.99,185.03,185.55,180.41,175.45,161.72,171.46,164.72,179.75,174.44,176.5,177.98,176.18,178.55,180.38,178.04,177.74,181.1,181.99,185.45,186.15,186.15,187.21,189.33,191.29,191.29,191.29,191.03,191.8,194.79,195.52,198.32,198.03,196.1,196.09,194.76,194.92,193.72,192.1,193.01,194.93,195.93,195.92,199.61,197.18,194.62,194.49,196.05,195.05,196.02,197.83,198.46,199.55,198.26,196.5,198.98,200.15,201.96,199.9,199.46,199.2,201.47,202.26,205.6,208.54,210.28,207.68,206.52,206.64,206.77,205.61,206.14,206.83,205.92,205.52,204.95,206.08,206.01,207.24,206.81,206.81,206.58,213.84,217.24,215.32,212.94,211.26,211.15,213.31,211.91,209.26,210.61,211.88,213.25,217.21,217.21,221.87,224.76,221.51,225.3,227.04,226.17,222.76,221.31,221.43,222.34,220.19,220.84,222.45,221.87,219.12,219.75,217.82,221.15,223.43,226.68,225.72,227.69,230.46,232.52,232.52,233.21,232.63,235.3,233.96,236.29,236.29,237,237.64,235.57,233.95,233.37,231.39,233.39,237.72,249.02,249.05,247.93,252.32,249.77,249.77,243.32,247.6,250.75,247.13,255.46,256.14,256.1,252.64,256.05,262.35,260.83,266.48,266.58,272.22,272.22,267.47,260.79,264.28,261.13,264.43,264.07,265.21,266.35,261.65,261.37,252.96,252.1,258.78,252.55,252.55,252.73,257.4,260.56,261.01,256.07,256.07,258.99,265.03,262.25,262.71,263.09,262.82,260.46,264.04,260.56,256.49,257.16,254.51,257.13,261.78,261.84,261.48,261.81,263.59,262.43,261.45,261.45,261.45,269.21,272.77,269.88,265.49,269.77,269.77,278.13,282.24,281.04,280.14,278.3,275.23,274.1,278.85,279.67,274.68,277.01,277.14,277.22,276.95,273.48,284.21,281.99,279.52,281.78,292.74,299.43,299.43,299.37,295.75,295.04,293.8,296.8,298.48,295.14,295.14,297.72,304.27,305.16,305.66,301.54,292.3,281.74,287.1,288.89,273.86,281.76,285.79,282.82,279.53,279.17,278.91,286.9,277.21,277.21,267.56,271.39,279.17,278.41,277.21,269.49,265.22,279.11,272.49,275.91,277.42,277.5,292.46,290.31,295.65,293.47,300.61,301.94,309.13,303.71,305.53,308.25,309.48,307.16,310.16,314.42,311.2,311.2,307.92,309.1,309.1,309.1,309.1,326.35,325.72,324.19,325.87,328.62,325.41,318.95,315.87,314.49,310.61,320.38,328.97,338.42,337.58,337.6,336.01,344.5,347.65,346.61,355.27,350.43,345.85,332.53,339.76,333.34,333.53,342.9,360.02,360.48,363.06,369.04,370.06,375.79,362.47,359.28,375.86,360.25,360.81,363.89,366.04,356.99,362.24,362.21,354.52,347.05,351.85,356.08,349.25,351.85,357.08,347.13,333.14,333.14,344,343.39,344.99,335.58,337.24,323.91,319.08,321.33,334.29,331.13,332.18,344.35,341.15,340.75,347.83,347.83,350.71,354.78,356.89,359.52,350.38,339.29,343.92,342.88,340.34,342.05,344.15,343.48,344.9,344.41,343.91,334.1,333.52,337.71,344.87,339,338.34,339.01,332.46,329.77,329.73,332.01,333.11,337.7,337.7,337.7,337.7,340.27,344.68,342.16,340.1,346.71,358.15,354.79,363.29,367.12,363.75,358.59,358.53,358.53,352.03,351.85,334.62,339.28,337.17,332.8,335.63,326.73,325.62,323,328.61,332.17,335.83,328.72,327.64,327.64,323,317.23,298.31,305.27,314.02,318.11,315.89,317.56,309.87,305.71,306.56,308.74,293.12,293.12,304.59,296.11,298.64,304.94,312,313.48,314.92,319.99,311.34,309.67,311.69,308.28,310.66,298.98,298.98],"S&P500":[null,100,99.82,100.02,100.39,100.14,99.95,100.08,100.08,100.3,99.46,99.44,98.97,98.97,99.81,100.39,100.31,100.66,100.3,100.3,100.59,100.37,100.56,100.56,100.26,100.44,100.07,100.41,100.14,100.8,101.61,101.53,101.44,100.83,100.74,100.77,100.83,101.56,101.35,101.37,101.44,102.03,102.39,102.93,103.34,103.86,103.77,103.94,103.94,104.57,104.46,104.5,104.66,104.76,104.49,105.92,105.3,105.35,105.01,104.7,104.46,104.55,104.89,104.93,104.57,105.45,105.28,105.14,104.93,103.62,103.82,103.71,103.62,103.52,104.27,104.38,104.69,104.45,104.28,104.34,104.02,104.22,104.13,104.21,104.06,103.66,102.96,102.96,103.85,103.54,103.37,104.15,103.83,104.96,105.6,105.54,105.6,105.4,105.58,105.71,105.57,105.64,106.07,106.07,105.96,106.08,105.85,105.7,106.2,106.13,104.2,104.58,105.29,105.84,106.03,106.29,106.77,106.8,106.8,106.67,106.62,107.43,107.83,107.7,107.4,107.56,107.59,107.5,107.4,107.88,107.78,107.53,107.56,108.46,107.74,107.67,107.62,107.79,107.83,106.96,107.9,106.97,107.13,107.38,107.38,107.54,106.53,107.21,107.31,107.23,108.01,108.21,108.72,108.71,108.78,109.36,109.35,109.31,109.19,109.51,109.54,109.43,109.29,109.21,109.47,109.53,109.29,109.5,109.68,109.41,109.37,107.79,107.93,109.01,108.96,109.11,107.43,107.23,107.35,108.42,108.05,107.82,108,108.06,108.15,108.65,109.27,109.48,109.48,108.66,109,108.98,108.82,109.99,110.36,110.45,110.33,110.53,110.69,110.81,110.88,110.55,110.62,110.37,110.38,110.83,110.96,111.38,111.81,112.05,112.19,112.82,112.7,112.5,112.76,112.96,112.77,112.87,113.07,113.14,113.23,113.27,113.85,113.39,113.58,113.05,113.19,114.1,113.74,113.85,114.03,114.05,114.4,114.55,114.53,114.69,114.26,114.16,114.27,114.01,113.38,114.31,114.01,114.15,114.9,114.81,114.81,115.05,115,116.14,116.09,117.04,116.81,116.68,116.25,116.23,116.58,117.22,117.59,117.78,117.72,117.24,118.29,118.93,118.54,118.44,118.68,118.63,118.63,118.5,118.59,118.81,118.2,119.18,119.94,120.42,121.27,121.47,121.63,121.49,122.35,123.17,123.17,122.74,123.9,123.7,124.24,125.24,125.51,125.44,125.52,127,126.15,124.77,124.84,124.75,122.11,117.1,119.15,118.55,114.1,115.81,117.42,117.72,119.3,120.74,120.79,120.79,120.08,119.42,119.54,121.45,122.88,121.32,119.97,118.37,118.97,120.29,120.6,120.55,121.08,123.19,123.03,122.25,121.55,121.45,121.66,119.93,120.11,119.89,116.87,114.42,117.53,115.5,115.16,116.75,116.75,114.14,115.58,116.92,117.72,115.14,115.52,117.46,116.81,117.77,117.43,118.38,119.64,119.74,119.06,118.04,118.05,116.47,116.68,117.9,118.03,117.07,117.36,116.52,116.26,117.74,118.15,118.12,119.26,120.38,120.59,120.69,119.87,120.35,120.25,119.94,120.82,120.44,120.83,120.59,120.3,120.3,118.91,120.42,119.59,120.89,121.43,121.52,122.56,122.47,122.86,122.99,123.2,122.71,123.01,122.88,122.62,122.13,122.34,121.56,121.79,120.12,120.38,119.35,120.08,120.17,120.54,119.95,119.95,120.98,122.01,123.08,123.51,122.63,123.71,123.84,123.71,124.2,124.47,123.98,123.86,124.09,124.68,125.82,125.44,124.61,123.9,124.5,124.37,124.99,125.57,126.01,126.37,126.33,126.15,125.25,124.75,125.55,124.59,125.58,126,126.3,126.57,126.52,126.3,127.08,128.06,128.09,128.82,128.25,128.27,128.27,128.06,127.7,127.23,126.95,127.19,127.67,127.71,128.39,128.42,127.71,128.39,128.55,129.56,129.52,129.06,128.89,128.47,128.82,128.82,129.29,129.24,129.33,128.27,127.57,127.52,127.33,123.15,120.62,122.33,121.61,124.22,124.19,122.4,122.36,121.83,121.16,117.42,119.61,117.54,116.76,118.59,119.88,121.15,120.38,121.06,121.81,124.4,124.08,122.94,120.52,120.34,119.43,120.7,120.97,118.95,116.79,117.15,117.15,116.38,118.19,118.57,121.3,121.03,122.02,123.36,119.36,119.36,119.18,116.4,116.61,116.57,117.2,117.18,114.94,112.55,112.56,110.83,109.08,106.83,103.94,103.94,109.09,110.03,109.89,110.82,110.96,108.22,111.93,112.72,113.81,114.28,114.79,114.78,114.17,115.4,115.65,116.53,118.07,118.07,116.4,116.65,116.81,117.8,116.88,116.71,118.52,119.54,119.65,120.46,121.03,120.76,119.63,119.71,119.8,121.34,121.71,121.38,122.7,122.7,122.89,123.11,122.67,123.46,123.61,123.51,123.45,123.1,123.95,123.46,123.33,122.52,121.52,121.27,123.04,123.41,124.27,124.16,124.78,125.24,125.22,124.85,126.21,123.81,123.71,124.6,124.02,124.47,125.3,126.75,126.76,127.03,127.29,127.88,128.02,127.24,127.68,127.69,128.53,128.45,128.52,128.22,128.43,128.43,128.56,129.69,129.41,129.36,129.97,130.11,130.23,129.25,128.98,130.22,129.64,127.5,127.29,126.91,127.38,124.31,125.3,126.04,127.16,126.41,125.56,126.63,126.27,124.77,124.93,124.93,123.89,123.03,123.29,121.66,121.33,123.93,124.94,125.71,127.02,127.62,127.57,127.31,127.83,127.63,127.75,128.99,129.37,130.6,130.43,130.21,128.97,128.81,129.31,130.05,131.05,131.43,132.44,132.44,132.2,131.56,131.72,132.32,132.62,133.23,133.26,132.8,131.94,132.41,131.59,131.96,132.87,133.49,132.79,133.77,133.55,133.21,131.76,130.57,129.62,125.76,127.4,127.5,129.89,129.03,127.44,129.37,125.58,125.89,127.7,129.25,128.23,129.28,129.22,125.87,127.25,126.84,127.67,129.29,129.37,129.37,128.48,129.87,131.56,131.68,131.67,131.71,132.67,133.05,132.95,132.53,132.88,132.92,132.92,132.27,132.26,131.15,131.96,131.63,130.94,131.6,129.98,127.66,128.67,130.5,129.92,127.9,129.06,129.89,131.31,131.13,132.43,132.17,132.53,132.01,132.92,132.45,132.82,133.08,133.62,134.37,134.26,134.69,134.28,135.58,136.08,135.92,136.02,136.39,136.74,136.47,136.68,136.78,136.9,137.95,138.02,137.94,137.42,137.2,137.5,138.53,138.84,139.42,139.42,138.86,137.66,136.74,137.61,137.82,139.07,138.63,138.48,138.89,140.08,140.09,141.09,141.14,141.07,141.7,142.4,142.53,142.5,142.5,143.23,143.24,142.41,142.83,144.02,143.01,143.51,143.11,143.81,144.77,144.35,145.36,145.14,145.41,146.63,147.2,147.2,146.81,146.85,147.02,145.69,143.39,144.84,144.71,145.16,142.59,143.63,145.78,147.42,147.91,147.11,148.19,148.44,149.4,149.16,149.43,149.43,148.99,149.7,149.12,147.56,142.61,138.29,137.77,131.69,130.6,136.61,132.77,138.38,133.68,131.4,121.42,127.42,121.19,109.66,119.85,105.49,111.81,106.02,106.51,101.9,98.91,108.19,109.44,116.27,112.35,116.12,114.26,109.22,111.71,110.02,117.76,117.57,121.57,123.33,123.33,122.09,125.82,123.05,123.76,127.08,124.81,120.98,123.75,123.69,125.41,127.25,126.58,129.95,128.75,125.14,125.67,126.81,125.92,127.37,129.52,129.54,126.88,124.67,126.1,126.6,130.59,129.22,131.37,130.35,130.65,130.65,132.26,134.22,133.94,134.58,135.09,136.2,138.06,137.59,141.2,142.9,141.78,141.03,132.72,134.45,135.57,138.14,137.64,137.72,136.95,137.83,138.43,134.85,136.33,133.02,134.98,137.06,137.75,138.37,138.37,140.57,139.05,140.14,139.35,140.8,139.49,141.36,142.64,142.15,142.56,143.76,144,144.83,143.04,142.16,143.21,142.28,144.05,143.51,144.61,145.65,146.17,147.11,148.06,148.15,148.56,147.38,149.44,149.13,149.11,149.51,149.86,149.2,149.67,150.18,151.69,152.24,153.79,154.05,155.08,154.74,155.91,158.3,152.74,151.5,151.5,147.29,150.26,147.62,147.7,149.58,150.36,149.67,148.41,146.75,145.05,146.57,143.1,143.53,145.82,148.17,147.45,148.67,149.46,148.03,150.69,148.58,151.17,152.38,153.72,156.24,155.26,154.23,153.99,154.01,151.5,152.21,151.88,152.67,153.2,150.35,149.9,144.61,146.33,144.56,146.34,148.94,152.23,155.19,155.15,156.96,156.74,157.94,156.36,158.49,160.34,159.57,157.73,158.35,157.27,158.16,160.71,160.46,160.46,160.84,160.11,161.91,162.2,162.1,163.53,163.21,163.67,162.37,162.16,161.95,161.25,163.33,163.62,164.56,163.99,163.35,163.01,163.13,163.71,163.71,165.13,164.77,164.99,166.05,163.6,164.76,165.7,168.16,169.08,167.97,168.04,168.43,167.79,166.59,166.59,167.94,170.28,170.34,169.82,170.44,170.18,165.81,167.43,164.2,166.84,169.15,169.32,171.16,171.83,173.1,172.91,172.85,173.14,173.95,173.95,173.85,173.8,173.03,172.71,171.37,171.59,173.54,169.29,168.48,172.49,171.1,168.86,166.6,169.84,168.93,171.33,172.36,174.15,174.33,175.46,175.18,175.69,173.09,172.99,174.21,172.88,171.93,172.83,175.71,175.55,175,175.63,177.71,177.71,180.28,180.1,180.37,181.13,182.53,182.49,183.09,182.34,184.37,185.03,184.05,182.8,184.5,182.8,184.8,185.13,185.09,184.93,186.18,184.84,185.35,184.11,184.24,185.75,187.12,185.16,183.56,179.62,181.81,184.52,184.05,182.48,181.95,183.87,183.72,185.54,185.15,185.5,185.71,185.86,185.86,185.76,186.03,185.36,187,186.85,186.88,186.54,187.41,187.77,188.11,187.73,186.72,186.64,184.19,186.77,187.73,187.52,188.61,189.24,189.68,189.73,189.98,190.98,192.41,192.41,192.02,192.66,191.02,193.17,193.84,193.15,193.38,192.75,191.3,188.26,191.11,192.69,193.08,195.04,195.5,194.58,194.54,195.36,194.31,193.95,195.54,194.63,195.8,196.13,195.95,196.14,196.39,197.2,197.52,198.04,196.64,194.53,194.77,196.36,198.03,198.33,198.77,197.61,199.35,200.21,199.94,200,200.57,200.5,200.5,199.82,199.56,198.64,197.11,197.55,196.42,198.08,197.78,195.97,192.65,192.49,194.32,196.68,196.97,196.42,192.42,192.72,190.43,192.62,190.12,192.12,192.9,194.5,194.13,192.8,192.33,192.92,196.21,197.67,198.34,199.8,200.54,201.14,200.92,201.88,202.24,201.22,203.2,203.59,203.96,204.71,206.03,206.9,207.67,207.85,207.13,205.42,205.54,207.02,207.02,207.82,207.28,207.98,207.69,207.02,207.37,207.84,207.84,203.12,205.8,201.9,199.51,202.34,200.64,202.99,207.19,207.83,206.34,208.31,206.41,204.86,208.21,206.39,204.27,201.94,205.53,207.63,208.92,208.92,211.81,211.6,211.89,211.26,210.7,212.05,211.91,207.8,207.6,206.76,206.46,208.36,208.94,205.97,206.14,206.14,202.35,200.38,198.17,194.42,194.96,192.59,192.3,191.27,195.92,199.62,200.99,202.89,197.94,198.96,198.22,199.89,202.79,199.12,195.34,194.59,197.66,197.83,193.64,192.26,192.26,190.31,186.8,189.6,193.84,193.36,190.37,193.92,192.9,191.37,185.72,184.38,189.12,188.31,185.86,184.49,188.43,192.65,195.03,197.31,197.22,199.45,197,199.83,200.84,202.27,204.75,203.47,200.28,200.96,202.59,200.05,198.1,198.95,198.42,195.07,194.4,196.58,194.19,194.19,194.15,197.27,197.14,194.24,188.85,189.92,184.58,184.96,189.54,182.66,183.7,184.59,190.1,183.33,182.28,176.45,176.88,173.97,173.74,177.89,177.19,180.76,173.46,172.45,172.47,175.67,174.25,175.89,179.39,183.83,183.83,182.67,181.31,184.65,181.63,182.2,183.94,181.95,177.62,172.45,165.76,165.14,167.55,162.1,162.46,162.46,166.43,166.22,167.8,172.93,172.42,168.94,168.82,167.34,169.11,169.11,169.38,169.98,172.53,172.38,170.4,168.82,168.07,167.57,170.78,169.35,174.03,175.06,176.79,175.14,175.37,173.34,177.88,180.03,182.59,182.08,180.86,183.69,183.55,183.25,183.02,182.25,186.13,186,189.22,189.97,190.32,188.95,189.38,186.93,182.93,182.52,183.06,185.64,179.38,178.19,176.22,174.84,175.37,173.48,173.48,172.77,175.94,177.11,179.81,181.71,173.86,174.45,172.47,171.23,172.41,170.46,167.55,166.13,163.27,161.58,161.24,164.41,160.94,158.51,162.62,167.59,167.25,165.54,160.9,159.7,158.66,158.13,162.24,158.4,162.6,164.45,163.36,162.06,165.9,167.87,170.6,169.34,168.31,172.46,171.17,170.47,166.21,164.45,166.69,168.29,169.23,165.72,174.9,176.52,174.94,176.47,175.01,174.47,175.3,174.62,176.99,178.04,178.04,177.99,175.24,174.96,180.37,180.22,180,176.78,174.24,173.91,175.22,173.93,176.41,177.7,176.63,172.22,170.31,168.77,168.95,171.46,168.98,169.97,169.97,169.28,167.25,170.17,169.74,169.74,169.06,170.33,168.35,172.19,172.06,173.26,175.49,176.09,176.79,176.79,176.43,173.69,172.36,175.62,177.71,177.58,177.55,179.5,179.95,177.62,180.22,182.1,184.78,182.87,181.74,184.08,182.04,180.44,180.83,182.9,182.85,183.36,180.83,180.33,180.33,176.71,176.44,177.38,175.51,176.05,175.51,174.68,176.01,178.85,178.97,176.23,176.48,173.22,170.71,170.46,173.26,172.05,175.08,173.15,174.69,176.96,174.05,174.57,175.55,175.84,175.56,178.06,179.08,181.66,182.34,181.28,180.83,181.48,181.48,181.66,181.65,180.9,183.3,182.92,183.52,183.68,183.66,182.57,182.73,182.89,180,179.31,182.82,184.32,184.25,182.12,180.84,179.54,182.86,182.94,182.1,182.92,182.61,182.32,182.86,181.69,183.85,185.59,185.32,185.35,183.27,181.93,183.52,185.91,185.91,185.92,184.78,186.6,189.32,188.94,189.38,188.66,189.83,190.04,191.82,193.15,193.3,195.66,194.94,194.94,194.02,193,193.71,192.23,191.37,193.56,193.49,194.36,196.74,196.97,196.97,196.59,195.03,194.47,194.94,196.25,197.71,199.38,199.18,199.94,201.37,201.84,200.48,200.54,201.35,201.92,201.89,200.59,202.57,202.87,202.33,199.53,199.02,197.97,199.75,198.91,197.51,197.56,197.35,198.48,196.19,194.71,193.21,193.18,194.51,193.97,196.11,193.47,194.77,195.99,198.83,199.59,199.27,199.63,199.63,198.8,197.41,196.78,197.06,198.38,197.25,197.5,199.16,196.74,196.88,196.46,194.61,191.42,190.98,191.75,188.92,188.97,190.08,189.57,189.58,186.98,188.49,188.25,190.47,191.67,192.67,193.5,192.29,191.32,193.35,193.33,190.74,189.12,186.74,186.43,187.78,185.09,182.9,182.02,184.21,185.4,187.35,190.88,192.67,193.01,193.56,193.75,192.19,195.19,195.03,198.75,199.06,199.3,199.56,201.03,200.62,201.44,201.44,201.56,201.17,201.36,201.17,201.93,203.12,202.02,201.91,201.12,202.72,203.55,204.35,205.29,208.09,208.64,208.63,209.57,210.8,207.71,209.84,210.19,210.19,211.08,211.38,211.46,210.87,209.67,207.99,207.28,207.66,210.59,210.28,211.47,211.33,211.48,211.48,210.69,209.51,211.36,213.96,214.43,215.05,215.23,216.36,216.22,217.85,217.72,214.22,216.89,219.21,218.51,219.02,220.82,220.95,222.22,222.01,218.97,221.07,222.35,221.29,221.29,219.96,220.24,224.89,224.97,224.11,224.5,224.12,225.3,227.1,226.83,224.52,225.67,228,226.51,226.25,228.79,228.35,227.69,226.22,227.65,228.93,230.97,231.72,231.39,230.69,230.04,232.03,232.28,232.28,231.82,230.14,230.39,227.55,230.07,229.99,230.32,228.14,229.84,226.5,223.77,223.31,222.02,221.53,219.59,221.51,224.16,224.21,223.18,225.46,226.18,222.62,221.85,223.88,226.69,229.03,229.34,229.34,230.5,230.88,230.83,231.95,234.66,234.17,234.45,234.66,235.25,234.61,232.88,234.51,234.51,234.57,232.84,231.45,233.31,233.57,233.92,236.69,236.64,236.38,236.99,237.63,239.65,240.22,240.12,241.96,242.57,242.57,241.96,241.58,240.84,241.79,242.17,242.39,241.4,242.04,243.54,244.78,244.78,246.11,246.36,246.55,249.06,246.88,248.24,248.95,250.54,247.05,245.12,243.37,245.99,245.61,239.92,238.69,241.34,241.53,240.33,244.13,240.79,236.36,229.28,231.65,229.86,235.16,236.26,236.27,240.25,241.16,245.06,245.54,247.93,247.44,248.49,246.27,249.1,248.31,248.71,247.22,247.21,249.7,249.7,244.42,244.03,243.3,239.1,241.86,242.95,245.54,247.38,248.72,249.03,249.09,248.37,252.59,252.1,252.81,253.44,252.97,253.99,253.67,254.75,252.37,252.41,251.98,254.24,251.81,254.25,256.05,255.52,257.07,259.05,257.08,258.28,258.24,259.27,258.79,258.67,256.29,256.84,256.77,257.45,257.86,257.01,252.23,253.26,252.55,255.64,262.11,264.06,265.05,265.31,264.54,264.6,263,259.53,260.55,261.58,261.58,262.98,263.89,264.69,266.2,265.19,265.19,266.68,267.33,267.45,269.07,268.57,269.24,267.58,266.79,268.97,267.51,267.51,268.52,267.49,259.6,259.37,262.19,264.1,267.02,267.02,266.91,263.96,261.13,260.02,259.44,262.71,264.16,261.23,261.63,261.63,257.6,258.01,258.3,263.03,262.48,265.1,265.1,267.43,269.07,270.5,269.72,265.79,268.24,266.99,268.39,267.04,265.01,266.92,267.97,268.94,266.4,268.19,268.28,267.55,270.34,270.32,270.32,270.98,271.62,270.44,265.83,264.51,263.27,263.31,259.13,263.24,258.6,255.44,258.29,253.69,255.09,248.21,246.33,247.53,244.1,249.29,250.89,248.21,250.89,250.35,250.55,254.97,255.37,252.53,251.69,246.72,248.09,249.03,250.7,238.57,224.32,223.79,220.28,241.24,232.89,237.1,238.99,238.57,233.23,233.54,233.54,228.03,233.76,237.66,242.47,244.26,244.42,245.83,246.2,247.75,251.4,249.79,247.87,248.95,250.39,250.21,258.36,260.23,260.5,261.58,263.41,263.64,262.62,258.38,258.26,256.53,256.53,261.78,260.32,261.37,261.34,262.42,263.94,263.96,262.57,265.26,265.51,266.96,266.23,267.25,264.23,266.71,264.48,264.4,264.4,263.83,266.36,269.32,269.32,271.48,272.9,274.31,274,275.3,277.6,277.6,275.42,275.22,276.89,277.65,276.73,277.12,276.02,276.91,278.39,278.37,278.76,278.94,281.12,281.31,282.43,282.48,281.64,281.29,280.25,275.77,279.83,278.48,280.5,280.28,282.47,281.76,284.95,285.88,285.96,285.13,285.1,283.43,282.75,281.61,285.89,284.67,285.85,286.53,287.43,285.6,285.6,283.62,285.07,287.44,286.53,287.14,287.91,288.77,291.22,291.08,292.45,292.07,291.79,293.19,294.62,295.92,294.29,293.45,291.98,293.71,294.48,295.68,296.69,296.87,296.89,297.97,296.84,298.57,297.75,289.67,294.19,293.73,294.91,293.06,294.6,297.75,297.76,296.17,297.89,300.25,303.94,304.63,304.62,301.6,302.39,302.91,299.36,300.45,297.09,297.47,302.05,302.68,302.87,297.85,297.7,294.97,292.54,293.64,289.07,291.91,296.42,299.11,301.17,301.17,302.79,301.17,301.91,302.81,303.14,303.73,302.67,302.41,304.45,305.08,301.83,301.34,300.63,297.14,299.5,302.14,304.08,305.47,306.45,306.45,306.36,305.29,304.87,302.63,303.2,305.13,307.02,305.96,305.98,307.97,308.45,307.85,306.21,307,306.8,306.8,300.48,303.96,305.63,305.73,307.26,308.51,308.49,308.09,306.76,308.42,305.82,304.27,300.54,306.46,307.9,306.88,306.87,302.06,302.21,302.21,302.53,304.21,303.35,305.46,302.28,304.6,307.08,305.43,304.1,304.22,301.35,303.69,301.97,297.96,300.44,299.8,299.55,294.98,293.2,296.17,296.91,292.87,292.06,287.64,290.93,289.84,291.42,286.34,281.55,280.44,288.61,290.68,291.01,291.01,292.3,292.52,299.85,301.71,301.36,304.43,308.01,310.47,311.28,315.03,314.28,312.29,315.55,314.25,316.75,317.14,315.59,315.47,318.7,319.63,318.33,320.92,325.6,324.36,327.09,327.71,327.18,329.1,331.62,327.52,327.27,325.09,328.6,329.16,330.39,330.39,332.41,332.46,334.37,335.1,335.98,336.41,333.93,335.29,326.42,327.39,326.55,321.26,326.89,328.53,333.96,332.06,328.03,331.59,331.59,330.36,325.61,325.29,325.26,325.11,328.93,331.53,330.82,330.82,330.82,333.22,331.73,330.8,333.49,334.89,332.24,333.49,334.76,333.05,329.69,329.05,331.97,331.51,327.51,327.67,327.72,328.41,323.43,328.8,331.11,336,342.02,341.44,340.84,342.95,342.75,341.65,342.55,344.78,344.19,342.39,340.04,340.75,337.8,339.27,338.32,339.4,339.33,341.77,340.92,339.79,337.37,338.93,342.51,341.22,341.22,339.23,337.59,335.61,338.5,336.86,335.35,333.85,337.65,338.21,343.26,343.26,340.67,340.58,342.32,339.68,339.11,338.26,338.92,341.41,343.67,345.66,344.9,343.29,345.33,345.14,345.06,341.24,342.35,338.61,339.99,340.96,342.93,338.79,337.03,339.38,341.4,342.35,341.3,335.1,333.39,334.61,339.9,325.09,326.12,333.77,332.49,336.84,335.65,334.29,327.87,324.51,323.76,317.23,305.5,319.94,318.35,317.54,317.54,322.61,324.7,327.33,327.2,327.4,322.59,319.29,320.82,320.87,311.52,312.38,308.77],"SK하이닉스":[100,99.45,101.2,98.47,98.47,98.15,99.24,100.98,99.56,99.56,98.91,97.49,97.49,99.89,103.05,101.42,102.4,104.69,108.07,108.51,112.54,110.36,109.71,107.52,107.52,106.54,108.18,107.2,110.8,112.54,112.76,116.25,116.25,116.25,117.12,117.78,115.16,117.12,117.12,116.25,119.08,114.94,109.05,110.58,105.67,104.47,108.18,109.92,108.83,111.01,110.36,109.49,103.6,100.33,101.85,101.85,104.03,102.73,107.63,106.43,104.69,104.69,107.31,111.23,109.71,106.43,107.2,101.96,103.82,103.71,106.11,105.67,107.96,110.58,110.8,111.89,111.01,110.14,112.98,111.23,109.71,107.74,108.62,106.87,106.54,106.87,108.51,108.62,107.31,109.49,108.72,112.1,113.41,114.29,114.29,117.12,116.9,117.78,117.78,120.83,120.83,121.92,121.92,124.1,124.1,121.26,123.01,120.61,121.26,120.61,119.3,121.48,118.21,122.14,120.17,121.7,121.7,124.54,126.28,125.19,124.32,123.01,124.54,122.36,122.36,123.23,123.66,127.15,125.41,128.24,129.33,132.17,131.95,136.97,139.59,141.33,141.77,141.77,147.22,150.93,146.56,149.4,147,144.6,143.51,148.31,148.53,145.26,146.78,150.49,150.27,153.98,155.07,155.29,154.42,154.85,155.51,155.29,159.21,153.54,145.69,149.18,140.89,143.95,142.86,148.31,142.86,139.59,139.8,144.6,140.02,140.46,133.91,141.98,141.98,144.17,144.82,146.13,146.56,148.75,148.31,148.53,149.18,148.09,147.44,149.4,149.62,149.84,148.53,152.45,156.38,155.73,158.34,160.96,162.92,165.1,167.5,168.38,173.83,172.74,176.01,181.24,181.24,188.22,188.22,179.72,181.46,180.81,180.81,180.81,180.81,180.81,180.81,180.81,193.46,194.33,193.02,187.79,183.64,182.12,176.44,172.3,177.1,184.73,178.41,178.19,171.65,170.99,174.05,179.28,186.04,181.9,184.08,182.12,179.72,181.46,179.72,178.84,179.5,181.9,178.84,179.93,181.03,179.06,185.39,189.31,184.73,185.61,181.24,180.15,179.72,167.5,168.81,172.52,169.9,169.03,165.76,171.65,171.65,169.68,167.5,165.76,165.1,168.38,174.92,174.92,167.94,167.28,167.28,161.4,163.79,166.85,166.85,167.07,169.47,168.16,172.96,170.56,167.72,159,158.34,162.27,158.56,162.27,161.61,164.01,159.87,155.07,155.51,157.91,165.32,164.67,164.23,159.43,160.31,162.27,157.47,153.11,153.11,155.07,161.18,160.09,162.49,169.47,169.25,169.25,169.25,166.85,164.67,167.72,165.54,168.59,169.03,171.65,167.5,167.5,168.81,170.77,179.72,180.37,182.12,181.68,185.17,196.29,197.82,195.42,195.86,196.07,195.42,192.8,193.24,181.24,183.21,177.54,175.14,175.14,177.32,177.32,178.41,175.35,180.81,175.14,175.79,175.35,177.1,183.21,183.64,183.21,180.59,184.51,191.71,184.08,184.08,179.06,179.72,188.66,189.97,184.3,184.3,181.24,180.81,181.03,181.03,182.12,181.9,187.13,187.79,186.26,184.51,189.75,189.09,191.71,194.33,194.33,207.85,206.32,207.63,206.11,206.76,207.2,203.71,199.35,195.86,198.47,198.47,198.26,192.8,194.55,192.8,192.8,188.22,189.75,183.21,183.42,191.49,193.02,195.2,184.95,183.86,185.82,182.12,186.91,182.55,187.79,185.39,188,186.04,191.06,190.4,189.31,186.7,193.68,194.77,193.24,194.77,196.95,191.71,178.19,182.33,175.57,181.24,187.79,187.35,188.22,186.7,181.46,181.68,173.17,176.01,174.05,170.12,163.79,164.45,165.54,165.54,162.92,162.49,162.92,170.99,174.05,176.88,178.41,182.12,179.72,180.59,180.37,181.03,175.79,177.1,174.48,171.86,165.54,166.85,167.07,163.79,162.49,169.47,168.38,170.12,171.86,172.52,167.28,167.28,167.28,167.28,163.58,159.43,160.74,156.38,156.38,152.67,153.33,155.29,155.29,153.33,150.49,157.91,153.33,152.02,153.54,149.84,154.42,152.67,150.71,145.47,141.11,146.13,145.69,148.75,148.75,148.96,158.34,153.76,152.89,154.42,159,159,162.49,156.82,153.54,156.6,152.89,152.24,147.22,148.53,151.15,151.15,154.63,154.42,156.82,155.94,151.8,153.76,150.49,148.75,143.95,145.69,142.86,141.55,144.38,142.86,134.79,135.66,133.26,131.52,127.81,130.86,131.73,131.73,131.08,134.35,131.95,131.95,132.17,125.85,127.15,128.03,129.12,138.71,142.42,141.98,135.44,139.59,141.33,141.55,140.89,146.13,145.26,145.69,153.76,162.7,156.6,160.09,165.54,161.18,165.54,165.54,165.54,165.54,167.28,160.31,161.61,165.54,166.19,168.81,160.96,162.92,160.74,165.1,167.28,167.28,164.45,164.01,160.74,152.67,152.67,152.89,152.02,148.53,148.53,145.47,145.26,147.66,145.69,146.78,148.53,147.87,148.31,153.76,165.54,165.98,159,158.56,160.09,157.69,161.83,167.07,166.63,174.26,170.99,172.3,169.9,169.68,171.43,170.99,170.34,173.83,175.35,174.92,172.74,178.41,175.57,176.66,171.21,174.92,171.43,174.48,172.3,172.3,176.01,175.35,175.35,174.26,175.14,165.76,162.27,160.31,162.7,162.49,156.82,156.16,154.63,153.33,150.27,148.31,147.44,145.91,143.73,144.17,143.73,142.42,145.26,141.98,141.98,141.98,142.64,145.69,146.56,143.29,138.5,137.62,138.93,138.28,146.56,146.78,143.73,145.91,145.47,150.27,153.11,151.58,152.67,155.73,150.71,153.11,149.18,147,152.24,159,164.67,162.92,166.19,165.98,162.7,162.92,167.5,170.99,171.86,169.25,172.74,174.05,167.94,172.08,167.72,169.47,165.98,164.45,157.03,159.87,157.69,159.87,162.49,162.49,167.72,167.72,166.63,163.79,166.63,165.32,160.96,162.27,156.6,159.21,159.87,159.87,168.81,169.25,167.94,174.48,181.03,178.63,183.86,181.24,180.15,180.15,180.15,173.39,173.17,174.92,180.37,179.28,180.59,181.9,178.63,181.68,177.54,179.28,178.84,173.39,173.39,175.14,175.14,176.44,176.44,172.3,174.48,175.57,177.1,179.72,176.66,168.81,169.03,172.52,169.47,174.48,180.81,180.81,181.03,177.75,178.84,181.24,184.73,185.61,182.12,182.33,179.5,177.32,181.46,181.9,181.9,185.82,186.48,186.04,180.37,176.44,178.19,178.19,179.5,180.37,180.59,176.44,175.57,171.65,169.47,171.86,175.79,176.01,176.01,175.79,181.9,191.71,193.24,202.4,202.84,204.14,207.2,206.32,204.58,204.58,206.76,209.38,205.23,205.23,206.54,206.11,205.67,205.02,212.43,215.92,215.7,219.19,219.19,214.18,216.36,215.92,217.88,216.58,220.28,215.27,215.27,215.27,210.03,213.52,205.02,203.93,206.54,211.78,213.09,219.19,216.58,215.49,217.67,218.1,222.46,227.92,229.01,222.46,225.74,226.83,224.65,217.01,213.74,206.32,202.4,191.71,200.87,202.4,205.67,206.98,201.96,201.96,194.33,186.48,180.59,179.93,175.79,175.35,159.43,150.49,163.14,151.36,171.65,184.3,176.01,181.68,182.55,181.68,170.99,174.48,173.61,181.24,187.13,184.3,185.39,183.42,177.54,179.5,179.5,177.32,183.42,178.84,177.32,182.99,180.15,177.54,180.15,181.9,182.55,182.55,182.55,176.66,176.66,179.72,179.72,185.39,184.3,186.91,182.33,175.79,178.63,176.88,180.37,183.42,181.9,177.32,177.54,178.63,177.54,182.99,177.75,182.33,181.68,193.46,191.28,197.16,198.47,195.86,198.04,193.02,185.82,178.84,186.26,189.31,188,186.26,185.17,183.42,187.57,183.86,184.51,182.33,185.61,186.04,184.08,186.26,187.57,184.95,182.55,181.03,180.59,181.03,180.81,181.03,180.37,180.81,179.28,183.42,181.46,179.72,182.55,180.59,181.24,181.46,186.04,180.59,178.41,177.97,176.01,176.88,175.79,177.54,177.32,176.66,176.01,174.92,174.92,170.34,163.58,156.6,162.49,164.67,167.94,171.86,172.52,169.68,163.79,164.01,164.67,171.65,171.65,170.99,173.17,168.59,167.07,170.99,174.48,178.63,177.75,179.28,182.55,184.3,177.32,182.33,183.86,180.81,179.93,183.21,183.21,183.21,183.21,181.46,181.03,181.9,180.81,180.81,186.48,192.37,188.66,189.97,186.04,189.09,185.82,182.77,181.68,182.99,181.46,180.15,180.81,178.19,174.26,173.61,177.54,181.46,187.79,188.22,187.57,188.66,189.75,192.15,195.64,213.74,213.96,213.74,214.18,211.12,218.1,215.05,212,216.79,215.49,212.65,219.19,237.73,243.18,250.82,257.36,250.82,262.81,254.09,251.91,255.18,256.27,256.27,260.63,258.45,253,245.37,253,257.36,257.36,251.91,253,258.45,258.45,274.81,284.62,285.71,293.35,300.98,290.08,281.35,290.08,284.62,278.08,283.53,284.62,284.62,286.8,280.26,294.44,281.35,280.26,268.27,267.18,272.63,283.53,283.53,272.63,278.08,272.63,273.72,274.81,274.81,274.81,287.9,288.99,283.53,274.81,290.08,297.71,302.07,296.62,323.88,308.62,308.62,315.16,320.61,309.71,305.34,295.53,297.71,290.08,298.8,305.34,297.71,306.43,305.34,309.71,300.98,300.98,294.44,291.17,290.08,294.44,287.9,293.35,288.99,306.43,307.52,311.89,311.89,312.98,314.07,305.34,299.89,304.25,298.8,299.89,299.89,300.98,302.07,288.99,290.08,288.99,286.8,294.44,283.53,283.53,279.17,286.8,287.9,287.9,281.35,282.44,283.53,268.27,260.63,256.27,258.45,256.27,263.9,263.9,267.18,267.18,260.63,268.27,268.27,273.72,272.63,276.99,280.26,274.81,281.35,280.26,280.26,278.08,267.18,268.27,279.17,276.99,280.26,282.44,275.9,271.54,266.09,266.09,270.45,274.81,280.26,274.81,272.63,278.08,271.54,267.18,268.27,272.63,269.36,264.99,260.63,261.72,268.27,269.36,269.36,264.99,259.54,258.45,255.18,260.63,258.45,255.18,253,248.64,248.64,245.37,253,261.72,263.9,261.72,257.36,253,245.37,230.1,219.19,221.37,221.37,221.37,226.83,223.56,223.56,224.65,229.01,225.74,226.83,225.74,225.74,232.28,235.55,232.28,233.37,231.19,227.92,231.19,224.65,229.01,232.28,234.46,234.46,226.83,233.37,233.37,233.37,233.37,230.1,226.83,227.92,225.74,218.1,224.65,218.1,218.1,213.52,210.47,208.72,205.02,205.02,199.56,200.65,204.58,214.61,211.78,213.09,213.52,210.03,214.83,218.1,222.46,221.37,232.28,224.65,232.28,234.46,230.1,231.19,233.37,234.46,237.73,236.64,234.46,232.28,242.09,244.27,241,239.91,243.18,260.63,259.54,260.63,256.27,251.91,253,248.64,254.09,261.72,257.36,258.45,264.99,261.72,269.36,262.81,264.99,263.9,269.36,270.45,266.09,262.81,271.54,276.99,278.08,279.17,274.81,278.08,276.99,285.71,285.71,285.71,280.26,273.72,272.63,276.99,271.54,279.17,280.26,282.44,280.26,276.99,275.9,276.99,272.63,259.54,259.54,257.36,257.36,247.55,262.81,262.81,262.81,262.81,270.45,271.54,268.27,268.27,268.27,282.44,287.9,288.99,276.99,284.62,290.08,286.8,286.8,286.8,286.8,267.18,268.27,268.27,268.27,272.63,281.35,281.35,260.63,257.36,257.36,257.36,257.36,253,253,253,253,270.45,270.45,269.36,269.36,262.81,257.36,257.36,261.72,263.9,257.36,253,255.18,254.09,246.46,247.55,244.27,243.18,242.09,246.46,239.91,235.55,237.73,245.37,245.37,246.46,241,235.55,242.09,236.64,238.82,245.37,241,239.91,238.82,238.82,234.46,234.46,239.91,241,237.73,245.37,241,245.37,247.55,242.09,245.37,246.46,236.64,235.55,224.65,231.19,233.37,235.55,235.55,233.37,233.37,233.37,226.83,231.19,230.1,225.74,215.92,216.14,213.52,212.43,210.25,206.11,207.63,201.09,196.73,199.78,207.2,207.85,205.02,198.47,190.84,194.33,201.74,200.87,204.8,206.76,204.36,203.49,205.02,205.02,215.27,220.28,218.1,222.46,223.56,218.1,218.1,219.19,218.1,216.79,213.52,211.78,210.47,212.65,212.65,214.83,210.03,207.42,200.22,203.49,203.49,203.49,210.91,211.78,208.72,210.25,207.63,204.14,203.27,205.23,207.42,201.74,203.27,207.63,201.53,200,198.69,200.22,197.16,197.16,197.16,197.16,206.76,202.84,200.65,198.91,196.29,191.93,191.93,187.57,182.12,179.93,178.84,177.1,176.23,181.24,181.24,188,195.86,196.07,198.91,198.91,196.73,205.02,206.98,208.29,207.63,208.94,202.62,196.73,197.38,200.22,203.93,204.8,196.29,181.9,180.37,182.99,184.3,180.37,184.3,188.66,191.28,194.55,194.33,203.93,198.26,199.78,199.56,191.28,192.8,188.22,185.82,185.82,189.53,185.61,181.24,182.55,185.39,184.73,178.63,176.66,176.66,172.08,171.86,177.75,176.88,179.5,178.41,174.92,170.99,172.3,170.77,170.12,172.74,169.68,167.94,167.94,165.76,163.58,163.58,165.1,164.89,176.66,177.54,181.24,187.57,188.66,190.4,189.31,186.91,187.13,187.57,185.61,186.48,191.06,191.06,191.06,199.35,199.35,199.56,197.82,193.02,199.35,199.35,201.09,194.33,198.04,206.98,206.98,203.93,197.6,203.71,200,202.62,200.65,201.74,198.91,194.33,202.18,198.47,196.29,194.98,194.98,192.15,190.4,195.64,193.89,189.31,186.7,181.68,183.86,176.88,172.52,172.3,183.21,182.55,182.33,189.53,193.02,190.4,186.48,192.8,189.53,193.68,193.24,190.19,184.3,184.51,182.77,194.33,197.82,200.22,196.95,193.46,194.77,193.02,191.06,192.37,191.28,194.33,190.19,186.48,190.62,193.68,195.2,195.2,196.73,195.86,193.46,193.46,193.46,190.4,189.53,188.22,190.19,188.44,197.16,200.44,204.14,212.21,214.18,213.52,213.09,225.74,238.17,238.17,240.57,236.86,240.57,240.57,237.08,237.08,235.55,239.26,251.69,250.38,260.63,259.11,259.54,259.32,250.38,253.22,251.04,248.64,247.76,247.55,246.46,249.29,253.44,251.25,256.49,257.14,254.53,248.2,243.84,240.57,247.33,251.69,248.85,257.36,255.62,256.92,256.27,254.96,251.04,248.64,247.33,246.46,270.45,279.17,269.14,272.85,260.63,261.72,261.94,265.87,258.67,258.45,258.45,251.47,250.6,250.6,252.56,250.38,255.62,253.87,254.09,253,263.69,254.09,252.78,258.67,260.41,265.65,261.72,259.98,260.41,257.8,258.45,247.98,252.78,254.53,258.45,266.52,266.96,259.54,259.98,257.36,254.09,255.83,255.18,250.82,250.16,250.16,250.16,250.16,250.16,251.69,262.16,262.6,262.6,260.63,259.98,270.88,271.97,270.67,283.53,283.53,274.15,275.25,270.45,276.55,278.08,261.72,259.76,259.76,253.65,262.38,273.28,274.37,290.08,284.41,278.3,279.17,284.62,287.46,283.53,292.48,288.55,283.32,286.59,287.9,286.37,283.75,279.17,285.06,286.59,284.41,292.04,289.2,285.93,274.59,273.94,273.94,278.08,281.13,285.71,286.15,298.15,305.34,305.34,301.42,306.43,306.43,306.65,306.65,307.31,306.22,308.62,308.62,310.58,298.36,297.49,299.89,296.62,299.67,291.17,296.62,292.48,292.48,288.11,285.71,297.06,308.18,311.01,307.09,308.62,299.67,296.62,294.44,298.58,293.78,289.42,294.22,288.55,300.98,300.98,311.45,311.45,311.45,327.15,324.32,324.75,320.17,329.99,326.28,324.97,341.33,352.02,352.89,335.44,344.6,340.68,340.68,363.14,361.61,355.29,359.65,374.92,363.36,361.4,356.82,353.11,351.58,358.34,349.4,341.33,370.77,370.34,369.47,385.17,395.2,388.66,399.13,404.58,406.32,390.84,410.03,398.69,395.2,398.91,398.91,410.91,408.72,410.47,390.62,389.75,397.6,377.97,374.26,372.96,392.15,372.08,387.79,383.64,379.93,379.93,378.63,377.75,377.75,391.71,388.22,382.55,392.37,400.87,404.14,404.14,420.94,414.18,414.61,418.76,431.19,436.21,433.15,439.48,441.66,441.66,426.83,412.65,423.56,421.59,422.46,422.46,452.56,453.65,463.47,468.92,484.19,482.01,486.37,511.45,509.27,517.99,510.36,486.37,490.73,516.9,515.81,515.81,513.63,506,514.72,501.64,514.72,509.27,520.17,521.26,525.63,508.18,501.64,508.18,480.92,463.47,456.92,447.11,447.11,454.74,414.39,418.32,426.61,412,424.43,421.59,377.75,340.46,357.03,369.25,356.38,374.05,386.04,396.73,407.2,407.2,435.55,422.9,435.55,420.07,416.79,404.58,391.71,381.68,391.06,370.12,378.84,379.5,367.07,337.62,347.66,341.11,342.42,339.15,342.86,368.16,355.07,355.07,355.07,355.07,333.26,342.64,353.33,356.6,360.52,394.55,400.87,380.81,380.81,368.81,368.81,379.72,403.27,388.22,388.22,407.2,405.67,405.67,420.72,411.56,427.48,408.51,416.36,409.6,427.48,432.28,438.39,427.48,415.05,425.3,406.32,397.38,423.12,421.37,427.04,427.04,437.3,420.07,405.23,398.91,377.32,388.66,374.48,372.08,372.08,368.16,385.39,386.04,386.26,367.07,351.36,348.75,346.35,359.65,366.41,377.32,364.45,368.38,371.65,374.7,384.08,382.77,391.06,401.31,400.22,381.68,367.5,369.9,367.5,367.5,370.99,380.59,379.28,379.28,373.39,396.73,435.77,425.3,424.65,447.11,443.84,423.77,425.3,432.28,458.02,467.83,462.38,475.46,491.82,478.74,482.01,482.01,482.01,482.01,482.01,434.46,416.36,416.79,433.59,443.84,442.75,432.06,435.55,433.81,454.74,458.02,462.38,458.02,476.55,462.38,456.92,447.11,437.3,442.75,434.46,414.83,414.83,405.89,421.16,419.63,419.63,409.81,409.6,433.81,435.55,446.02,449.29,442.75,448.2,458.02,470.01,461.29,453.65,466.74,451.47,434.68,415.92,429.66,431.62,424.43,397.38,359.43,369.68,359.87,399.56,394.33,393.02,393.89,379.5,381.68,381.68,385.17,379.06,394.77,388.88,402.18,396.95,394.33,387.13,387.13,405.67,405.67,405.67,416.14,415.05,414.61,425.3,432.93,449.29,437.3,446.02,434.9,440.57,437.3,429.44,436.21,442.75,441.66,453.65,462.38,446.02,452.56,452.56,474.37,489.64,489.64,499.45,502.73,523.45,513.63,513.63,540.89,543.08,537.62,536.53,560.52,565.98,607.42,623.77,639.04,619.41,636.86,622.68,608.51,607.42,589.97,591.06,615.05,612.87,647.76,642.31,654.31,651.04,645.58,587.79,586.7,594.33,585.61,586.7,587.79,580.15,571.43,572.52,574.7,596.51,562.7,562.7,574.7,563.79,571.43,559.43,582.33,586.7,606.32,603.05,603.05,583.42,573.61,557.25,534.35,547.44,565.98,570.34,567.07,585.61,586.7,558.34,568.16,572.52,579.06,596.51,604.14,628.14,663.03,669.57,716.47,721.92,759,727.37,775.35,775.35,765.54,787.35,779.72,777.54,733.91,761.18,757.91,785.17,862.6,862.6,862.6,862.6,862.6,862.6,933.48,905.13,897.49,921.48,986.91,1015.27,1058.89,1044.71,1050.16,1043.62,1112.32,1166.85,1136.31,1217.01,1238.82,1219.19,1352.24,1278.08,1262.81,1293.35,1264.99,1321.7,1350.05,1345.69,1334.79,1221.37,1321.7,1243.18,1225.74,1245.37,1136.31,1134.13,1131.95,1142.86,1186.48,1155.94,1173.39,1217.01,1203.93,1182.12,1186.48,1258.45,1234.46,1280.26,1232.28,1245.37,1208.29,1155.94,1201.74,1203.93,1193.02,1264.99,1273.72,1282.44,1282.44,1306.43,1395.86,1419.85,1419.85,1476.55,1517.99,1583.42,1618.32,1648.85,1622.68,1633.59,1609.6,1618.32,1633.59,1648.85,1666.3,1620.5,1613.96,1646.67,1672.85,1605.23,1744.82,1834.24,1877.86,1982.55,1810.25,1978.19,1962.92,1836.42,1829.88,1934.57,1910.58,1875.68,1936.75,1919.3,1919.3,1919.3,1919.3,1949.84,2069.79,2074.15,2191.93,2220.28,2396.95,2314.07,2314.07,2047.98,1851.69,2052.34,2015.27,1823.34,2045.8,2082.88,2028.35,1984.73,2124.32,2115.59,2303.16,2209.38,2196.29,2034.9,2150.49,2170.12,2034.9,2034.9,1904.03,1760.09,1956.38,1810.25,1910.58,1932.39,1997.82,2253,2176.66,2239.91,2268.27,2405.67,2477.64,2519.08,2460.2,2543.08,2669.57,2667.39,2671.76,2665.21,2817.88,2835.33,2820.07,2804.8,2804.8,3155.94,3155.94,3491.82,3607.42,3677.21,4100.33,4002.18,4309.71,4296.62,3967.28,4013.09,3805.89,3805.89,4231.19,4233.37,4233.37,4475.46,4892.04,4992.37,5088.33,5153.76,5147.22,5147.22,5012,4514.72,4167.94,4830.97,4466.74,4582.33,4689.2,4990.19,5195.2,5498.36,5856.05,6028.35,6366.41,5572.52,5716.47,6362.05,5829.88,5731.73,5779.72,5583.42,4769.9,5288.99,5110.14,4800.44,4527.81,4767.72,4754.63,4023.99,4172.3,4540.89,4017.45,4017.45,3847.33,4004.36,3991.28,4185.39,3836.42,3960.74,3380.59,3055.62,2883.32,3747,3417.67,3439.48,3637.95,3260.63,3101.42,3097.06,3107.96,3280.26,3474.37,3587.79,3587.79,3624.86,3271.54,3688.11,3773.17,3644.49,3659.76,3681.57,3773.17,3605.23,3651.04,3692.48,3517.99,3480.92,3592.15,3888.77,3910.58,4047.98,4041.44,3952.02,3701.2,3685.93,3836.42,3805.89,4050.16,4074.15,4013.09,4061.07,4061.07,4061.07,3856.05,3849.51,3873.5,3997.82,4015.27,4015.27,3866.96,3757.91,3666.3,3666.3,3500.55,3147.22,3094.87,2752.45,2774.26,2785.17,2667.39,2822.25,2667.39,2785.17,2780.81,2924.75,3243.18,3328.24,3092.69,3210.47,3049.07,3044.71,2756.82,2468.92,2477.64,2643.4,2785.17,2735.01,2652.13,2442.75,2394.77,2495.09,2580.15,2427.48,2366.41,2525.63,2246.46,2296.62,2420.94,2697.93,2748.09,2815.7,2916.03,2732.82,2691.38,2769.9,2680.48,2765.54,2540.89,2597.6],"마이크론 테크놀로지":[null,100,99.9,100.3,101.77,101.43,114.29,114.64,114.64,114.83,112.27,109.76,108.03,108.03,111.14,110.2,108.97,108.62,110.1,110.79,112.32,109.96,109.31,109.31,107.15,110,107,108.23,107.89,112.62,116.12,115.92,118.14,119.17,118.83,121.98,122.18,121.24,119.96,121.24,119.32,120.5,118.53,117.79,113.95,113.45,113.26,115.08,115.08,117.15,117.05,115.72,114.54,117.1,115.52,121,121.73,126.02,126.71,126.37,125.09,123.95,124.1,126.66,126.07,128.73,128.34,127.16,129.18,125.78,128.44,130.46,140.12,141.74,141.4,140.46,142.78,142.43,141.15,140.91,139.28,141.05,140.56,136.22,133.96,131.54,131.79,131.79,133.71,133.76,134.35,137.8,134.65,130.95,133.02,132.04,136.18,136.37,139.43,136.87,138,136.96,138.98,138.29,141.99,144.5,143.08,142.58,142.09,143.03,133.07,135.44,137.11,138.29,139.43,142.88,145.05,146.67,146.67,151.31,151.65,151.6,153.82,153.82,155.59,160.18,159.93,150.81,153.77,155.45,153.08,150.62,147.17,153.77,151.95,157.76,157.17,156.38,160.18,156.04,158.9,155.1,147.17,143.62,143.62,150.37,148.35,148.84,150.32,154.61,155,153.43,156.68,156.33,157.22,156.83,157.71,157.76,156.09,147.36,146.92,149.04,144.31,138.59,139.67,141.1,137.16,137.6,140.91,142.14,140.86,135.49,138.05,144.11,146.28,151.26,145.98,149.73,145.69,150.07,150.07,148.94,149.29,153.18,155.15,155.79,157.57,160.67,160.67,158.06,158.95,161.61,159.93,164.81,169,170.48,170.43,170.77,174.62,177.18,177.28,176.98,177.77,171.86,168.46,182.8,187.09,193.84,197.19,198.96,194.97,194.04,195.52,201.87,206.9,205.08,200,199.11,204.48,199.06,205.27,203.6,204.53,204.83,205.03,202.37,200.1,201.33,205.27,218.38,218.73,218.53,215.43,213.16,216.61,217.3,214.39,220.7,224.74,225.73,223.56,227.6,227.5,234.8,243.47,242.19,242.19,244.85,236.82,236.22,215.57,208.92,206.95,196.65,203.1,204.93,212.91,212.96,211.98,206.31,207.24,208.18,208.97,215.43,216.76,225.48,218.93,217.45,217.45,208.23,209.36,206.06,202.66,215.23,221.69,231.05,225.73,224.49,211.78,213.45,211.04,210.99,210.99,211.53,218.14,216.81,210.69,211.34,216.61,212.32,211.98,215.23,213.36,205.37,215.48,209.41,201.18,194.18,216.26,207.05,197.14,199.16,207.93,210.1,214.14,214.39,217.89,217.89,221.29,219.52,218.09,229.32,236.47,239.43,240.56,234.7,242.04,256.43,264.86,265.99,272.15,269.05,292.61,292.9,294.63,290,298.57,296.4,301.38,300.99,290.39,267.18,273.83,258.26,253.77,256.97,256.97,246.72,254.07,263.13,245.64,238.84,236.37,248.79,248.79,259.19,257.42,254.56,257.57,266.19,253.43,249.48,241.6,232.18,234.6,247.12,234.2,226.61,230.61,226.17,229.77,234.5,238.94,239.38,251.4,259.54,255.4,261.21,266.19,278.46,269.59,263.13,273.44,290.93,295.56,303.06,302.37,302.37,308.62,308.38,283.83,289.5,291.28,292.8,292.85,293.89,302.56,302.56,298.42,295.96,291.67,286.99,288.07,292.02,290.54,292.95,281.42,262,269.05,257.57,261.9,258.45,268.51,253.72,253.72,260.42,262.35,267.67,274.72,267.03,273.29,277.72,276.74,280.73,283.14,277.08,271.17,267.57,262.05,263.13,264.96,265.94,261.26,260.18,257.71,263.18,260.28,259.59,261.41,263.13,257.57,253.18,253.03,249.48,234.06,232.13,232.18,236.91,246.13,247.61,244.95,249.88,256.63,257.96,255.45,260.03,258.85,258.85,255.94,244.16,220.06,221.09,221.29,214.88,205.72,214.98,218.33,214.79,223.41,222.08,227.01,220.5,222.57,220.01,218.58,221.73,222.92,222.52,225.53,222.52,217.64,214.79,212.27,208.33,205.08,206.85,209.31,208.67,212.96,208.72,203.55,199.36,195.96,190.64,174.62,181.27,174.47,170.82,177.48,185.9,197.73,198.72,196.75,196.16,201.72,199.31,192.76,184.52,186.55,187.43,196.7,194.38,181.52,178.02,179.3,179.3,179.4,180.24,182.36,190.78,186.84,190.04,197.29,181.76,181.76,185.66,174.03,171.51,173.53,177.58,172.6,168.56,166.98,168.11,154.81,154.16,149.43,143.03,143.03,152.24,157.37,155.59,156.38,161.41,152.78,161.16,167.57,166.29,174.67,176.98,177.48,170.87,167.52,165.5,166.98,176.24,176.24,166.93,168.75,180.34,192.02,187.68,184.28,188.47,188.37,195.17,194.53,194.04,204.63,194.09,190.14,190.14,199.11,205.42,208.13,206.95,206.95,206.8,208.03,204.68,209.81,210.69,211.73,203.65,201.48,204.93,202.37,197.09,186.94,186.45,190.49,192.36,193.45,191.38,189.31,194.87,195.22,198.96,197.78,216.81,205.13,199.85,198.72,193.35,193.89,203.7,208.23,209.17,216.36,211.38,213.5,211.43,205.62,207.84,208.38,207.05,206.11,210.74,212.67,213.9,213.9,213.9,210.79,212.07,210.69,207.49,207.54,207.29,206.51,209.76,213.55,207.64,198.42,195.91,193.54,191.92,184.23,189.8,189.31,183.88,177.72,170.63,175.65,171.17,166.68,167.57,167.57,162.35,164.07,164.22,160.72,161.11,169.99,164.32,164.96,167.52,172.2,171.71,162.44,164.51,160.97,159.83,169,167.27,168.31,163.87,163.58,161.06,182.55,187.63,190.19,197.68,195.17,195.12,195.12,194.28,199.16,203.79,211.43,214.29,219.37,218.83,212.22,213.75,220.16,224.35,232.58,231.39,236.52,235.44,234.06,230.75,233.91,221.24,214.88,217.25,206.7,210.05,205.77,210.1,204.63,207.64,217.69,207.2,208.18,214.64,221.83,217.99,217.69,220.7,211.73,214.05,209.17,212.67,220.16,223.11,223.11,221.73,230.7,241.65,241.35,242.14,243.42,248.79,248.6,248.89,247.17,250.57,248.79,245.54,242.29,244.46,239.08,243.81,239.53,212.96,211.19,208.48,206.9,214.19,219.57,217.64,210.15,211.34,213.31,222.28,221.09,228.98,222.57,224.25,214.24,222.87,220.11,220.11,232.13,236.72,239.97,237.11,235.98,234.35,238.44,244.41,239.92,234.99,238.54,232.58,227.99,231.15,228.19,230.66,235.14,235.68,229.57,224.59,224.49,226.07,234.2,230.26,237.36,237.36,234.15,228.63,222.92,228.19,229.77,236.22,228.93,233.91,242.78,251.21,252.34,260.92,261.21,261.41,268.75,271.37,273.04,273.14,273.14,271.61,266.29,262.25,265.06,272.99,268.75,264.02,287.19,283.49,282.45,279.3,283.14,283.49,276.84,284.28,284.18,284.18,290.64,291.62,291.77,284.67,273.09,278.31,272.55,271.22,261.66,265.06,273.53,279.79,289.21,280.34,282.55,282.16,292.11,292.41,288.32,288.32,284.62,295.66,290.78,280.88,271.12,256.78,258.11,249.29,259.04,269.05,255.3,272.5,264.76,253.67,226.56,235.88,215.48,191.28,211.88,169.89,184.23,170.97,178.86,177.97,188.52,213.26,209.46,220.75,214.29,219.42,207.29,196.6,202.51,203.15,228.54,229.37,238,227.35,227.35,227.55,234.7,228.83,224.4,225.23,213.9,204.09,216.41,215.72,217.64,223.16,223.31,245.59,236.03,222.08,219.12,223.8,227.11,229.62,237.8,237.56,225.18,214.54,225.38,218.88,226.32,222.38,229.87,222.87,221.49,221.49,225.73,243.72,229.03,236.13,228.39,230.75,241.1,252.44,264.76,264.66,261.95,258.6,239.13,239.97,242.68,251.45,251.16,248.79,250.52,252.09,245.64,238,242.43,238.98,242.24,253.92,244.95,245.59,245.59,250.96,241.94,245,246.33,249.88,243.77,245,248.94,246.92,243.81,252.39,253.92,254.56,259.44,246.53,254.26,246.87,248.35,250.07,246.72,248.35,252.83,251.6,240.02,240.27,242.24,235.39,238.94,227.4,224.74,222.87,218.83,217.1,211.88,210.25,215.67,222.28,221.59,219.91,225.18,224.3,225.53,235.73,228.34,229.08,229.08,221.93,222.52,221.14,227.16,241.65,241.74,247.46,251.26,250.07,242.24,244.95,245.69,243.81,242.19,245.05,249.93,231.44,236.18,229.42,234.6,233.22,238.59,245.93,245.88,249.78,255.54,254.46,255.99,254.36,259.39,263.82,262.74,268.01,260.47,256.97,256.09,246.43,248.79,248.1,245,251.75,256.09,269,271.86,275.8,273.09,277.77,277.23,285.51,304.88,305.52,299.36,304.73,302.61,316.31,315.18,312.62,312.62,316.56,315.87,330.61,340.61,344.5,361.46,357.86,360.72,351.95,351.31,347.61,352.59,360.52,359.73,356.14,352.19,352.24,347.17,344.75,347.86,347.86,348.25,346.03,354.46,370.53,364.96,380.78,380.04,389.9,381.57,387.73,391.62,393.84,400.69,397.83,397.83,421.39,411.53,418.97,405.52,400.59,391.87,370.08,386.35,385.76,396.4,402.27,389.9,400.44,399.7,414.05,410.65,405.86,426.22,433.76,433.76,432.43,424.1,436.37,448.3,425.23,434.84,455.99,434.3,451.11,467.03,448.94,439.18,415.62,438.29,419.17,440.12,420.95,440.17,432.58,437.9,450.62,467.03,442.68,446.08,449.88,420.9,409.07,414.44,433.66,426.76,426.52,434.75,455.45,455.45,462.05,460.77,463.09,469.64,469.69,471.12,454.16,446.87,444.9,446.82,435.73,431.15,441.05,417.5,424,432.92,440.91,424,434.01,424.2,419.02,416.02,419.66,417.94,423.76,398.47,397.63,378.51,380.43,392.8,396.21,388.76,393.94,399.85,397.83,408.58,400.34,405.32,413.65,414.69,414.69,414.74,415.67,404.29,412.81,414.19,396.89,387.68,390.73,391.03,396.7,405.03,396.7,397.44,379.25,379.84,382.75,389.45,397.14,404.29,410.94,408.72,418.83,394.83,395.91,395.91,399.61,385.51,380.04,388.07,392.11,386.64,386.84,379.1,369.69,367.57,371.56,380.43,372.25,374.27,376.05,365.8,372.35,379.89,382.36,382.65,398.52,404.04,401.63,404.14,395.32,374.13,369.79,346.23,349.53,349.58,348.84,348.05,346.38,346.13,353.57,354.76,364.91,358.65,364.71,360.57,363.23,363.33,364.66,363.78,363.78,362.94,356.19,359.14,362.25,366.44,362.2,363.82,367.82,366.19,356.68,355.54,364.56,364.91,364.96,370.53,360.28,353.08,349.83,349.88,348.05,347.46,344.7,347.66,345.59,341.15,328.83,327.16,334.15,333.56,331.49,333.02,336.47,338.29,332.73,338.89,339.77,336.32,342.93,340.56,348.45,348.74,351.16,356.04,359.39,367.47,372.55,361.8,367.42,380.98,378.41,378.56,371.91,379.6,409.22,413.31,420.95,424.89,424.89,411.14,424.54,414,419.66,408.48,402.27,406.36,423.02,423.95,418.58,421.59,415.72,410.5,422.18,407.54,409.07,404.29,446.92,445.24,465.35,465.35,465.4,458.06,473.98,462.74,459.09,471.91,474.82,465.25,471.41,465.5,462.74,464.27,468.75,471.27,479.84,479.84,457.71,443.57,419.27,403.79,408.82,397.83,403.99,387.97,390.69,405.47,401.43,416.51,403.99,400.05,398.57,414.59,434.3,448.6,442.39,442.88,473.14,473.44,461.95,447.51,447.51,446.38,430.31,437.8,444.06,437.95,425.14,459.83,439.53,403.7,373.09,380.29,391.52,373.19,358.9,342.04,360.33,392.66,396.85,391.38,386.15,389.95,372.84,385.46,384.92,393.59,404.39,390.14,383.88,375.46,382.8,367.72,363.63,361.16,355.54,355,354.66,356.73,345.64,345.64,350.67,358.45,360.77,349.53,342.09,345.59,330.61,327.6,345.88,336.08,347.95,351.21,362.84,351.36,346.72,334.8,339.63,330.01,333.71,354.46,347.31,367.08,350.17,342.04,339.58,342.98,328.34,334.5,347.95,361.36,361.36,363.92,362.49,371.46,344.7,347.22,348.74,338.1,325.38,308.62,290,289.31,291.38,271.12,274.77,274.77,279.94,277.67,277.08,288.02,289.7,285.17,276.1,272.45,264.42,264.42,279.6,282.75,290.04,291.47,284.92,291.67,290.09,292.51,303.25,297.93,307.54,311.98,313.65,302.07,296.45,294.04,305.03,305.91,304.88,308.23,307.89,316.66,319.62,307.84,302.86,291.52,302.61,307.15,320.55,318.88,314.74,303.7,310.4,298.23,287.38,285.17,287.38,301.63,284.03,280.98,277.48,278.61,282.45,277.62,277.62,272.2,271.07,272.99,283.1,285.56,264.27,261.75,259.68,260.47,256.78,250.37,246.92,244.75,246.92,240.91,249.29,251.36,246.48,246.92,254.9,265.94,269.74,269.2,260.77,253.23,264.71,259.98,270.38,259.83,263.68,258.99,261.36,264.66,276.24,277.18,275.36,273.29,257.32,266.34,266.63,270.38,263.43,263.58,276.79,278.76,283.34,275.85,297.04,308.13,304.48,310.99,290.14,289.5,288.71,281.72,288.91,290.44,290.44,287.88,274.77,271.66,284.13,273.48,269.49,266.34,264.56,265.25,272.06,270.43,272.79,272.25,269.05,256.48,256.63,254.9,249.78,252.29,243.62,247.41,247.41,246.53,242.09,249.63,246.33,246.33,248.25,267.13,269.64,279.79,277.77,281.96,286.15,282.26,280.58,280.58,280.19,278.51,277.77,288.12,304.68,301.92,303.3,309.51,314.79,304.14,297.19,308.53,311.34,307.59,295.61,306.21,296.94,296.6,294.83,296.3,305.91,304.78,295.96,290.83,290.83,283.88,280.83,289.55,286.74,285.36,284.97,282.6,278.12,279.84,280.09,273.83,280.38,274.03,270.72,265.65,267.47,266.78,278.81,279.25,284.08,288.96,286.69,302.32,301.43,294.68,292.16,313.16,310.94,297.39,293.79,282.26,281.03,288.62,288.62,311.83,313.31,305.37,310.5,308.67,308.23,305.22,298.92,302.91,301.28,293.3,286.55,300.74,305.08,317.2,307.29,305.08,300.2,298.23,301.77,300,300.3,295.66,303.65,300.25,318.58,314.1,319.96,333.02,335.98,326.42,325.33,327.9,343.08,364.37,364.37,353.33,336.13,340.51,340.91,334.01,332.87,330.51,321.93,322.47,332.43,334.5,340.66,339.18,333.46,333.46,329.72,324.3,326.52,321.73,322.57,329.18,330.56,317.05,311.04,314.93,314.93,305.86,301.77,298.92,307.93,313.45,314.39,318.04,315.82,321.14,320.06,320.16,318.83,323.56,322.72,323.71,332.08,350.27,350.91,351.85,348.74,335.98,340.96,344.55,341.94,333.42,328.73,322.52,317.25,336.52,321.98,316.51,313.26,313.41,315.23,312.52,321.29,313.9,314.05,321.88,328.63,335.58,344.7,346.92,346.92,346.43,347.02,344.36,345.88,345.15,346.53,349.19,353.82,344.41,347.46,348.5,343.42,334.65,339.48,338,334.84,336.18,321.34,335.29,334.94,334.3,335.68,340.32,344.8,342.43,340.41,346.03,343.77,341.1,340.46,340.07,340.76,332.82,331.3,329.62,335.49,327.75,318.04,323.56,325.63,329.57,342.04,347.17,357.71,359.39,358.8,356.23,362.59,371.41,368.56,380.34,380.19,377.87,382.26,387.48,378.07,379.99,379.99,378.86,382.01,375.16,377.97,375.16,374.22,366.14,363.18,360.42,362.99,369.44,383.39,385.21,393.25,405.08,401.23,401.97,404.98,387.83,421.29,426.27,426.27,429.08,427.11,423.85,420.6,405.82,405.42,407.64,411.29,418.68,410.69,406.01,410.99,406.06,406.06,417,410.45,418.04,431.3,439.82,431.39,434.11,439.63,433.96,438.98,424.64,422.62,421.93,426.22,428.68,416.95,419.76,418.33,421.69,422.38,401.82,403.3,402.32,391.82,391.82,397.78,401.63,423.41,423.85,440.91,452.69,442.14,446.57,468.95,472.01,465.6,470.97,487.83,481.12,465.8,480.14,464.07,450.62,459.59,462.2,463.28,474.37,541.4,543.17,577.28,585.51,587.73,581.03,581.03,612.62,604.98,630.9,611.58,609.07,605.96,604.39,602.27,628.44,603.84,598.18,600.15,573.34,551.65,526.22,537.8,554.26,550.91,549.93,565.99,563.63,556.73,540.66,553.62,565.3,592.07,587.53,588.07,580.63,597.54,606.21,615.13,629.92,630.31,617.5,635.78,628.39,622.38,622.33,638.2,638.2,653.87,648.5,622.42,616.07,631.69,624.15,658.99,641.05,645.34,664.47,665.7,693.69,705.47,696.7,728.59,756.28,756.28,710.65,687.73,685.12,695.51,701.63,651.7,648.25,648.2,653.47,674.32,674.32,648.6,644.11,646.33,672.2,641.84,658.21,645,628.34,588.96,578.86,563.13,568.16,563.09,543.52,529.57,539.23,531.54,505.47,541.25,500.3,456.88,445.64,438.64,427.8,453.77,458.75,466.44,480.24,494.87,527.11,532.23,535.39,532.23,533.91,513.85,506.9,487.48,482.31,467.52,471.02,474.32,474.32,436.57,440.07,440.56,425.73,425.18,428.04,446.77,429.82,449.58,429.67,437.31,430.51,439.87,448,461.16,463.28,472.01,541.55,529.82,511.14,494.38,492.11,501.82,503.94,507.2,505.37,501.23,520.9,526.96,533.96,514.14,538.39,552.24,547.81,537.6,531.39,517.74,526.61,531.84,524.35,533.17,512.96,491.13,491.52,501.38,519.91,551.16,558.95,551.5,535.49,513.06,492.46,488.81,474.82,480.58,481.67,484.82,506.46,505.86,514.93,501.72,483.98,483.98,482.75,485.71,492.07,508.62,497.14,498.62,506.75,483.49,503.01,484.18,505.17,533.56,535.24,512.07,429.23,444.16,442.19,440.02,440.02,442.68,436.82,420.45,414.79,430.41,442.93,489.21,502.27,489.95,489.95,489.6,468.51,479.84,508.58,505.67,521.19,521.19,539.08,538.34,516.71,508.58,449.04,434.94,438.69,455.89,449.68,443.17,446.82,461.31,465.94,454.9,472.79,463.68,451.85,471.46,490.49,490.49,526.32,514.34,508.53,487.14,470.23,459.44,481.57,452.54,461.46,446.23,449.48,464.96,439.97,458.16,429.18,438.89,471.37,467.62,496.75,508.18,501.33,503.01,507.64,466.83,477.77,464.17,454.07,449.29,435.88,428.24,437.21,436.67,366.39,318.97,336.96,323.02,383.79,345.24,342.78,350.02,350.12,341.7,339.08,339.08,328.93,346.03,359.44,381.57,393.2,387.19,378.91,379.25,383.29,397.83,396.35,396.8,407.2,419.66,423.16,454.85,477.72,469.79,470.43,483,486.2,483.49,472.35,467.37,460.18,460.18,475.01,474.03,477.08,465.55,483.88,503.94,508.87,523.85,535.04,546.82,562.54,571.86,572.6,569.74,590.64,593.1,600.39,600.39,609.17,601.68,630.41,627.16,621,614.88,607.44,595.81,600,602.71,602.71,591.03,613.21,602.46,606.75,613.75,584.57,591.97,573.83,558.21,563.78,558.06,538.29,541.3,550.67,548.35,548.3,551.8,565.5,537.9,516.9,531.15,537.51,536.13,551.36,585.95,609.76,629.62,612.47,617.5,595.71,608.92,601.53,577.67,570.68,579.99,573.78,574.17,580.34,601.28,586.55,586.55,583.93,585.12,612.17,647.46,647.91,666.54,690,742.09,774.91,777.58,782.75,788.52,832.38,802.02,811.34,820.16,796.99,772.94,775.11,807.79,824.64,897.73,905.62,925.73,941.15,915.18,968.65,947.91,895.02,950.07,921.93,945.98,998.18,997.44,1019.07,996.99,978.17,1018.78,1079.45,1084.77,1093.69,1116.95,1104.04,1102.86,1156.73,1074.57,1170.53,1174.62,1172.6,1248.4,1188.32,1207,1167.82,1216.51,1192.46,1126.17,1113.45,992.46,1022.03,1103.65,1106.6,1134.84,1134.84,1165.5,1185.12,1180.34,1154.07,1117.05,1169.15,1216.95,1244.06,1299.7,1273.83,1188.47,1170.53,1145.93,1111.48,1224.99,1310.6,1363.18,1361.61,1412.91,1412.91,1403.6,1450.81,1442.24,1406.65,1554.56,1538.44,1692.61,1673.48,1611.73,1700.79,1704.63,1666.49,1642.93,1659.09,1787.83,1787.83,1798.92,1917.74,1959.49,1969.69,1917.64,2021.88,2145.29,2147.81,2044.75,2157.71,2067.23,1869.89,1887.09,1945.24,1890.09,1839.58,2022.38,2040.27,2028.88,2028.88,1970.33,2074.67,2056.92,2110.25,2074.77,2060.18,2114.34,2048.1,2032.38,2033.86,1871.27,1975.21,1956.88,1825.04,1918.78,1986.74,2063.53,1997.78,2100.2,2177.43,2275.46,2275.65,2189.6,2084.28,1992.85,1949.38,1883.14,1751.9,1760.57,1586,1665.06,1812.96,1805.03,1805.03,1861.8,1860.92,2004.58,2077.43,2072.89,2102.32,2295.02,2248.55,2253.47,2242.83,2210.05,2214.79,2402.56,2374.17,2448.1,2585.31,2485.41,2555.25,2548.84,2672.3,2841.05,3155.25,3285.31,3186.94,3680.68,3919.81,3778.12,3960.72,3824.59,3571.51,3358.99,3443.77,3607.64,3756.04,3701.33,3701.33,4415.38,4575.7,4551.6,4785.61,5103.5,5244.46,5320.7,4908.82,4258.3,4678.56,4612.57,4395.66,4908.18,4837.9,5362.2,5030.85,5141.4,5588.91,5588.91,5970.33,5183.69,5167.62,5981.07,5580.73,5644.55,5688.96,5087.63,4808.08,4808.08,4853.38,4624.84,4676.19,4887.33,4826.52,4618.04,4845.34,4456.78,4205.03,4184.08,4265.45,4784.72,4728.83,4880.29,4538.94,4436.67,4044.01,3642.19,4310.79,4056.33,4088.22,4399.56,4402.12,4344.36,4325.14,4243.47,4280.53,4491.33,4681.27,4788.86,4986.45,4636.57,4618.58,4802.02,4764.81,4487.09,4598.18,4624.94,4610.1,4597.63,4725.14,4600.49,4712.07,4722.33,5010.3,5010.3,4929.82,5065.4,4817.2,4806.6,4554.12,4571.71,4566.53,4817.64,5006.41,5145.19,5402.46,5282.8,5325.43,5334.06,5194.58,5249.28,5249.43,5408.53,5297.63,5243.76,5153.08,5362.25,5105.17,5071.46,4874.52,4697.83,4505.32,4589.65,4331.39,4459.83,4416.31,4503.06,4221.24,4325.04,4453.92,4577.43,4845.88,4604.58,4360.47,4108.38,4214.39,3919.32,3235.04,3400.69,3613.36,3573.73,3998.52,3935.14,3835.93,3543.72,3511.19,3475.95,3402.86,2930.06,3487.92,3103.94,2963.28,2963.28,3188.52,3402.96,3605.62,3546.13,3751.11,3583.44,3342.14,3278.22,3642.58,3498.13,3729.67,3645.39],"삼성전자":[100,98.99,100.9,101.01,101.97,101.58,101.8,100.28,101.18,101.24,100.62,101.41,101.41,101.58,102.64,101.74,100.06,101.86,104.73,104.78,107.71,109.17,105.4,103.15,104,103.94,105.46,104.67,107.09,107.37,110.86,112.27,112.27,112.27,111.03,110.07,110.75,111.03,111.31,109.23,108.05,108.05,107.93,106.81,105.74,106.13,106.98,106.53,108.78,109.57,110.58,110.24,107.54,107.09,108.16,108.16,111.76,111.48,112.77,113.11,113.11,113.11,113.06,114.24,116.38,116.49,117.73,119.3,117.9,119.75,119.47,117.61,116.77,115.93,116.71,117.56,118.12,115.93,116.6,118.4,118.57,117.73,117.05,118.01,117.05,117.9,119.36,118.23,116.94,116.77,115.08,113.34,114.69,116.04,120.15,120.43,123.35,125.55,125.55,126.34,126.34,128.08,128.08,132.3,132.3,128.31,128.02,128.93,129.71,130.5,130.39,129.26,125.83,126.9,126.39,126.28,128.53,129.66,128.36,125.6,125.77,125.72,129.32,129.26,129.26,127.46,127.07,129.71,127.69,127.74,127.63,128.53,128.25,131.01,135.45,133.6,134.95,133.99,135.85,135.9,134.21,134.89,133.76,132.86,132.25,133.88,135.23,134.67,136.92,137.87,140.35,142.26,142.04,142.49,143.05,142.77,144.06,143.73,143.11,140.69,140.24,140.12,134.38,135.62,136.75,137.87,134.44,134.21,133.88,134.27,130.22,129.15,125.55,126.62,126.62,129.99,132.36,131.96,131.8,132.25,133.6,133.71,132.3,129.71,129.66,129.99,130.33,130.78,129.54,131.57,132.25,135.4,138.1,140.12,139.56,139.62,141.53,141.81,147.66,146.65,146.93,148.56,148.56,150.87,150.87,145.41,144.23,144.29,144.29,144.29,144.29,144.29,144.29,144.29,148.56,153.74,154.19,151.94,151.72,154.19,154.08,149.07,151.49,152.79,152.05,151.66,147.44,149.35,152.05,154.98,161,160.55,158.64,158.64,157.85,159.71,158.53,158.69,158.64,157.34,155.71,156.95,157.06,155.32,155.54,157.46,155.6,156.05,148.11,149.92,148,142.94,143.05,144.46,144.23,140.74,142.77,146.31,145.69,146.6,144.4,143.67,142.43,144.06,145.08,145.08,138.27,139.84,139.84,135.62,138.89,143.39,143.39,143.56,145.24,143.73,146.65,146.37,141.81,137.42,135.73,135.62,136.58,140.69,139.62,140.41,138.77,135.73,138.32,138.83,141.42,142.88,144.12,140.12,140.41,140.18,134.21,134.83,133.43,128.87,129.43,125.77,128.64,133.76,137.87,137.87,137.87,136.13,133.37,133.03,131.57,132.86,133.31,133.31,132.41,132.41,129.49,127.18,132.3,136.8,138.44,139.95,139.95,145.36,145.64,145.02,143.89,142.77,144.06,143.67,145.69,139.9,141.47,140.63,137.03,137.99,138.49,136.58,135.4,132.02,137.14,136.18,138.44,137.54,137.48,137.87,140.12,141.64,140.63,144.51,148.51,145.24,146.03,141.98,141.81,146.71,149.13,149.13,149.13,149.13,149.13,146.03,146.03,148,143.22,145.19,144.34,140.97,138.44,140.26,139,139.28,140.69,140.69,145.75,144.63,148.28,147.16,144.34,139.28,142.66,144.34,143.78,144.34,144.34,142.37,139.7,140.41,139,139,135.62,134.07,131.12,132.25,132.25,132.39,132.95,131.26,132.25,134.92,131.68,131.26,128.17,129.85,130.14,129.29,126.34,128.31,130.28,129.43,128.02,130.84,129.57,129.01,130.98,131.96,133.51,130.84,129.85,129.85,131.96,131.96,130.84,130.14,130.98,128.17,128.73,128.87,131.4,131.68,131.96,127.74,126.76,127.04,127.04,124.51,124.09,123.38,126.06,129.71,129.99,129.85,130.28,130.98,131.68,134.07,136.33,133.51,134.07,131.12,129.71,126.34,128.02,126.76,125.35,123.94,129.01,127.04,128.02,129.85,132.95,133.37,133.37,133.37,133.37,133.65,130.7,130.42,128.59,128.59,125.77,125.77,126.48,126.48,127.46,121.27,123.8,123.24,122.68,124.23,123.94,123.52,122.54,121.13,119.72,115.36,115.36,116.49,119.16,119.3,118.6,124.23,123.24,123.1,123.8,123.94,124.65,127.18,125.21,124.09,124.51,123.8,122.82,120.43,118.46,119.44,119.3,119.86,121.13,121.41,121.41,117.75,121.69,118.6,116.63,113.96,115.22,113.11,113.25,113.82,112.55,109.59,110.16,109.45,110.02,108.75,108.75,109.17,109.17,107.91,107.63,108.89,108.89,109.03,105.8,105.37,109.03,107.2,111.42,111.99,113.96,112.69,115.64,116.63,118.04,119.02,120.29,118.6,118.18,121.13,125.91,126.76,128.02,130.56,129.85,130.42,130.42,130.42,130.42,129.99,126.06,126.62,129.57,129.99,133.65,129.57,129.99,129.29,131.96,132.1,132.67,133.23,131.54,131.54,126.9,126.9,126.2,124.51,123.8,125.07,123.24,122.82,125.63,123.38,123.38,124.37,122.96,123.52,123.94,129.01,130.98,128.02,127.32,127.6,126.2,125.63,126.76,128.73,131.12,132.1,131.82,131.26,131.26,131.4,130.14,131.82,132.39,132.95,132.39,128.31,127.46,127.6,127.18,125.91,125.63,126.2,129.85,129.01,129.01,129.15,127.46,127.46,126.2,124.51,119.44,120.71,120.01,120.01,119.72,116.91,115.93,118.18,121.41,122.4,123.38,120.15,120.01,119.72,117.61,119.72,119.58,123.24,122.26,123.52,123.52,124.37,126.06,126.2,125.49,123.1,123.8,123.52,124.79,127.6,128.02,128.59,128.02,128.31,128.59,130.84,132.25,131.12,130.14,127.74,129.43,128.45,124.93,126.9,128.17,129.99,130.28,130.7,131.82,129.57,129.71,131.68,132.81,133.09,130.56,132.81,132.67,129.71,130.98,127.6,127.18,126.48,123.66,122.4,121.55,120.01,121.41,122.96,120.99,122.96,122.96,123.52,122.68,125.07,125.21,123.94,123.66,122.68,123.94,124.23,122.12,123.8,123.24,121.69,124.09,128.59,130.28,131.96,132.25,132.67,132.67,132.67,132.53,131.96,134.21,138.29,138.44,138.72,139.28,137.59,138.44,136.18,138.01,137.45,133.93,133.93,135.06,134.36,137.59,137.59,136.61,138.29,140.69,140.97,142.66,142.09,140.41,141.53,144.06,144.06,142.66,143.22,144.34,143.78,141.81,141.81,144.06,147.16,148.28,149.97,148.85,146.6,145.19,148,147.72,148.56,151.1,150.53,150.53,146.31,143.5,145.19,145.75,145.75,146.88,144.34,141.53,141.81,140.41,139.14,139.28,141.81,144.06,144.91,146.03,149.97,153.91,153.91,159.54,158.41,157.57,157.57,156.16,154.76,154.76,155.88,158.98,157.01,157.01,155.32,156.16,156.16,157.01,159.82,164.88,167.42,168.82,168.82,166.01,170.79,172.48,175.58,172.76,175.3,171.07,171.07,171.07,165.45,166.29,160.95,158.69,160.95,165.73,167.42,171.92,169.95,167.98,168.54,170.23,170.79,173.89,173.04,168.26,169.39,168.82,166.57,159.82,162.92,158.98,157.29,152.5,154.76,155.88,161.51,162.63,158.98,158.98,153.63,146.6,146.6,140.55,137.59,133.09,128.31,120.85,127.74,119.58,132.1,136.89,134.5,135.9,134.64,134.36,128.87,131.68,132.25,137.03,139.56,136.75,138.15,138.58,135.9,137.87,137.87,137.87,144.63,140.97,138.58,140.26,140.26,138.86,140.26,140.97,140.69,140.69,140.69,136.47,136.47,138.44,137.31,137.31,136.18,134.78,136.61,135.06,134.64,137.31,141.53,140.69,140.55,137.17,137.45,138.58,140.41,141.81,142.66,144.06,144.63,153.35,153.63,156.16,154.47,156.16,155.88,152.79,147.16,140.41,146.6,146.88,147.16,148.85,146.31,144.63,148.85,146.03,149.97,147.44,148.56,148,148.85,150.82,154.76,150.25,149.13,148.56,148.28,150.25,151.38,153.91,151.38,153.07,152.5,155.6,153.91,152.22,152.5,156.44,164.88,166.01,166.01,162.92,159.82,161.23,160.1,163.2,161.79,162.63,163.76,166.01,165.17,163.2,163.2,164.32,162.63,155.88,157.29,157.85,158.69,158.69,156.44,155.88,151.94,152.5,153.07,158.69,156.44,158.98,165.17,164.32,166.57,166.01,169.95,171.64,171.64,167.42,166.85,166.57,163.76,164.88,162.63,162.92,163.76,163.76,163.76,163.76,163.76,165.17,166.01,168.54,167.98,167.98,169.95,171.36,171.36,168.82,167.42,168.82,171.36,171.36,169.11,169.39,169.95,168.26,166.01,163.48,159.26,161.51,165.45,164.6,169.67,169.11,169.39,169.39,172.48,171.64,177.83,186.55,184.86,182.33,181.77,182.05,189.93,190.49,187.39,191.33,191.9,187.68,190.77,195.55,196.12,201.18,205.12,201.74,207.93,205.12,206.53,207.65,207.65,207.65,206.25,205.4,205.4,203.43,207.93,218.91,218.91,221.44,220.32,227.91,227.91,233.54,236.07,231.29,233.26,249.86,256.05,254.92,252.39,252.39,247.61,239.17,244.79,245.36,247.89,244.23,251.55,243.95,240.86,235.51,230.73,233.54,237.48,238.04,232.13,234.95,233.54,232.7,229.6,229.6,229.6,236.92,238.89,234.1,231.01,232.41,231.29,230.73,230.73,240.01,232.13,232.13,235.23,236.35,231.85,231.01,230.73,229.04,227.63,230.73,232.98,230.16,232.98,231.57,233.26,230.44,230.73,230.16,227.91,228.47,229.32,229.6,231.29,229.04,233.26,238.6,240.29,241.98,240.86,238.32,235.23,234.1,236.35,236.35,236.63,236.07,234.38,236.07,232.41,231.85,232.98,234.95,233.26,231.01,229.88,229.32,229.88,232.41,232.41,231.57,230.44,234.1,228.47,225.1,220.88,225.38,223.97,223.97,223.97,223.69,225.38,224.25,224.82,224.54,223.97,225.38,226.51,226.79,227.35,232.98,231.29,230.44,230.44,228.19,227.91,227.91,226.51,227.63,230.16,227.63,226.51,224.82,225.1,225.38,228.47,229.6,230.44,227.91,227.07,225.38,225.1,226.22,228.47,227.35,224.82,223.41,224.25,224.54,223.69,226.79,224.54,222.28,222.28,220.88,224.25,223.13,221.72,220.88,222.85,222.28,220.88,223.13,229.04,233.26,231.01,229.32,229.32,225.66,220.88,216.66,209.34,209.34,208.78,207.93,205.68,204.56,206.25,212.72,213,209.9,209.06,209.9,215.81,216.09,213.84,215.53,217.5,214.12,214.69,211.87,211.87,214.69,215.53,216.66,214.12,217.22,217.22,217.22,217.22,217.78,217.5,218.63,214.69,208.5,208.5,205.97,205.97,203.15,200.62,201.46,201.18,201.18,194.15,193.58,195.27,197.24,197.52,198.65,197.81,197.52,198.09,197.52,200.06,197.24,198.93,196.4,196.68,201.18,198.09,198.65,197.52,198.65,198.37,197.52,196.68,198.65,200.9,200.62,198.93,197.52,200.34,210.75,211.87,210.47,207.37,203.43,203.43,200.62,209.34,213.28,212.72,214.69,217.78,217.78,220.03,216.38,216.09,216.66,218.35,218.91,219.47,216.94,219.75,223.41,224.82,226.51,225.66,225.94,221.72,220.32,220.32,220.32,221.44,217.78,216.38,220.32,219.47,222,222,219.19,217.5,218.06,216.66,214.69,215.25,212.72,211.31,208.22,208.22,200.62,206.25,206.25,206.25,206.25,206.25,208.22,205.4,205.4,205.4,212.16,210.75,207.37,207.37,210.47,211.03,209.06,209.06,209.06,209.06,201.18,202.31,202.31,202.31,201.74,205.12,205.12,197.24,195.55,195.55,195.55,196.96,197.52,197.52,198.09,198.09,198.93,196.68,197.81,198.37,196.4,196.4,196.12,197.52,196.68,195.84,194.43,194.99,194.71,192.74,191.33,190.77,191.05,188.52,193.3,189.93,187.39,187.68,189.36,189.65,190.49,188.52,186.55,185.99,182.89,182.33,189.65,189.36,189.93,191.05,191.05,187.11,187.11,184.86,184.86,182.61,187.11,186.55,190.21,191.62,189.93,191.33,191.05,187.11,186.83,185.42,187.11,190.49,189.65,189.65,187.68,187.96,187.96,184.3,183.74,183.46,179.52,174.73,174.17,170.79,171.36,168.26,165.17,164.6,162.07,161.51,164.32,165.45,167.14,163.2,160.38,158.13,160.66,160.95,158.69,163.76,165.17,165.45,163.48,163.2,161.79,168.82,174.17,171.36,170.23,173.89,172.48,171.92,173.61,173.89,174.17,172.76,172.48,173.61,172.48,173.04,173.04,171.07,168.82,166.29,168.54,169.39,169.39,171.64,169.95,173.04,171.36,168.82,166.29,166.01,167.98,168.82,164.88,165.45,167.98,164.32,161.79,160.66,160.66,157.57,156.44,156.44,156.44,163.48,159.82,157.57,158.13,158.69,157.01,155.6,153.07,153.35,151.66,152.5,148.85,148,149.41,149.41,155.32,157.57,158.41,158.13,158.13,155.88,157.01,155.32,158.41,159.26,158.98,157.01,156.16,157.29,161.79,162.35,167.14,167.42,161.23,167.14,168.82,167.7,166.57,167.14,169.39,173.89,174.45,169.95,176.98,174.17,175.58,176.42,172.76,173.89,172.76,170.51,171.64,172.76,171.64,169.11,170.51,175.01,176.14,169.95,169.67,166.57,165.73,166.57,169.95,167.42,167.98,170.23,166.85,167.42,167.42,164.88,163.2,166.29,163.48,162.92,163.48,159.26,155.6,155.6,156.16,155.88,162.63,163.76,166.01,170.79,169.95,170.23,170.23,171.07,171.92,171.64,169.95,173.04,173.89,173.89,173.89,178.11,179.52,181.77,178.11,172.76,171.64,178.67,178.67,173.33,174.45,177.55,178.11,176.98,176.98,177.83,175.01,179.23,176.14,176.42,174.73,171.92,174.45,172.48,170.23,170.51,170.51,171.07,170.23,173.04,170.79,169.67,169.11,167.42,168.82,166.01,168.26,168.54,172.48,169.39,169.67,171.92,175.3,177.27,174.73,176.98,176.42,177.83,180.08,177.55,178.95,179.8,175.3,182.89,184.86,185.42,185.71,185.99,183.17,183.74,184.58,184.3,183.74,184.86,183.46,178.95,180.36,181.77,184.3,184.3,184.86,184.02,183.17,183.17,185.42,183.74,181.77,180.64,180.36,181.49,184.02,182.89,186.27,192.46,192.74,192.46,192.74,193.58,197.81,197.81,203.43,200.9,199.49,203.15,201.74,201.74,199.77,199.49,202.59,199.77,202.59,202.31,201.18,202.03,200.34,200.9,198.37,200.62,201.46,203.71,204.28,204.56,203.71,203.15,205.4,205.4,202.59,201.46,196.68,195.55,201.18,202.31,202.31,206.53,206.25,202.59,201.74,199.77,197.81,198.09,196.96,196.4,201.74,198.65,196.4,200.06,196.68,193.58,192.18,192.74,190.21,193.87,191.33,189.93,189.36,189.36,188.52,187.68,186.55,187.39,187.39,188.8,191.9,188.8,187.96,187.96,188.8,188.24,199.77,200.34,198.93,196.96,198.09,197.81,199.21,198.37,199.49,201.74,202.59,197.52,196.4,195.84,193.87,193.58,195.27,193.02,192.46,192.46,192.46,192.46,192.46,189.93,187.68,185.71,185.71,186.83,191.9,193.87,191.33,189.36,195.27,198.37,195.55,193.58,192.46,192.74,191.33,187.68,189.36,189.36,188.24,193.02,196.12,195.84,199.49,199.49,196.68,197.81,198.37,198.09,199.21,203.15,204.84,204,204.56,204.84,204.84,203.71,201.74,200.62,204.56,204.56,204.84,202.59,204.28,200.34,201.74,201.18,204.28,205.4,206.81,204.84,205.68,206.25,205.12,206.53,210.47,211.03,213.56,213.56,215.53,219.47,220.88,220.88,223.97,216.66,215.53,215.53,215.25,210.19,207.09,205.97,205.68,207.93,204.28,199.77,201.74,210.19,211.31,211.59,208.22,208.5,206.53,209.34,209.06,204.56,207.09,211.59,209.06,209.34,211.03,208.5,208.5,208.5,211.59,208.22,205.97,204.84,207.65,206.25,205.4,205.68,205.12,204.84,205.12,205.97,206.53,206.53,210.75,207.37,205.12,203.15,206.25,203.71,206.25,208.5,209.06,203.43,204.84,204.84,216.38,223.13,222,220.03,224.82,224.54,227.35,231.85,230.73,239.17,236.63,240.01,237.76,237.76,235.23,235.23,236.63,235.51,231.29,225.1,222,223.97,218.35,214.12,212.44,221.16,214.69,215.81,215.81,218.06,218.06,219.47,218.35,218.35,228.76,228.76,224.25,222.85,220.6,220.32,220.32,220.03,217.78,222,220.6,218.63,220.32,213.56,217.22,218.35,211.59,206.81,206.81,213,211.87,217.78,217.78,217.5,213,211.59,215.25,221.16,223.97,219.75,224.54,228.47,229.6,225.1,226.79,227.35,228.76,229.6,229.32,230.16,230.16,230.16,238.04,245.08,245.92,247.05,247.05,246.48,237.48,243.95,246.76,243.95,244.51,237.48,233.54,236.07,230.73,226.22,227.63,228.47,227.91,236.07,233.82,223.97,200.9,204,210.19,206.53,210.19,212.44,214.12,217.22,217.22,225.66,220.32,222,220.32,220.32,218.63,214.12,213.28,214.97,208.22,209.06,209.34,204,196.96,194.15,193.87,189.93,186.27,182.61,186.55,181.2,181.2,181.2,181.2,177.55,177.27,176.14,177.83,175.01,182.05,180.64,173.04,173.04,172.48,172.48,170.51,171.64,169.67,169.67,165.73,166.85,166.85,171.64,167.42,167.98,166.57,166.01,162.35,166.29,159.26,157.29,163.48,167.7,166.29,166.57,164.04,165.17,162.07,161.23,161.23,160.38,154.76,149.13,142.37,140.41,150.53,159.54,158.41,155.6,158.69,157.57,162.92,164.04,158.41,156.16,152.5,150.82,150.82,149.41,151.1,152.22,150.25,151.94,151.94,157.29,157.85,156.44,152.5,154.47,149.41,149.13,150.53,153.07,153.07,150.82,151.1,149.69,149.69,150.25,153.07,157.29,155.88,161.23,157.85,155.6,152.22,151.66,151.1,152.79,151.1,150.25,150.53,152.79,151.1,151.1,151.1,151.1,151.1,151.1,147.44,143.5,148.28,148.85,151.94,151.1,156.44,156.72,157.01,157.01,157.57,157.57,160.1,165.17,164.32,163.76,161.23,160.95,159.26,158.41,153.35,153.35,153.35,151.94,152.79,151.1,151.1,150.82,154.47,153.91,153.91,162.07,162.07,164.6,169.39,173.61,170.23,168.26,172.76,173.89,169.39,162.63,165.45,165.45,162.07,157.85,149.69,150.53,149.13,158.69,155.32,158.13,159.26,153.91,155.04,155.6,155.88,154.76,156.72,156.72,156.72,157.01,157.01,156.16,156.16,152.79,152.79,152.79,153.63,153.63,154.19,162.07,160.1,161.51,161.23,159.82,157.01,157.29,156.72,153.91,152.5,153.91,151.66,157.29,157.85,158.13,159.82,159.82,162.63,166.29,166.29,168.26,166.57,168.54,167.42,164.04,160.95,163.48,168.26,166.57,167.42,163.2,170.23,172.48,169.39,171.07,168.26,169.39,171.07,179.52,178.11,173.61,172.76,169.95,171.64,176.14,175.86,179.23,182.05,187.68,188.8,190.77,185.71,186.83,185.71,185.42,198.09,198.65,204.28,200.9,193.87,196.12,196.68,193.58,198.37,202.03,199.77,200.06,202.31,201.46,201.46,196.96,196.96,198.37,198.65,200.9,201.18,197.81,198.65,195.84,196.12,190.21,194.43,196.4,197.24,195.55,197.24,201.18,204.28,206.53,212.16,215.25,223.41,220.03,225.94,225.94,234.95,238.32,240.29,242.26,234.38,236.92,236.07,241.98,252.53,252.53,252.53,252.53,252.53,252.53,265.62,262.52,257.74,267.3,274.9,275.46,276.03,274.34,277.43,271.53,278,287,279.97,282.78,292.91,302.48,312.61,295.16,283.06,279.12,275.46,283.06,291.22,290.1,289.25,273.49,283.06,275.18,271.53,283.06,266.74,272.09,279.4,289.25,291.22,282.78,283.62,290.94,294.03,295.72,305.01,308.1,305.01,303.88,301.91,306.42,294.88,289.25,303.6,302.76,299.1,310.92,313.73,312.61,312.61,329.21,336.24,337.37,337.37,361.56,388.58,390.83,396.74,390.55,391.11,390.55,387.17,394.77,404.9,418.96,420.09,408.55,420.65,428.53,427.97,427.97,448.79,456.95,452.17,451.6,423.19,471.3,475.8,448.23,446.26,468.2,466.52,472.14,502.53,509.85,509.85,509.85,509.85,534.61,534.89,543.05,562.75,572.59,613.39,609.17,609.17,548.96,484.52,539.11,529.54,488.18,528.7,534.61,528.7,516.32,530.95,545.58,586.66,564.15,561.06,524.2,533.76,531.8,506.75,506.75,496.06,470.46,533.62,501.97,523.92,543.33,552.9,592.29,574,579.63,565.56,581.04,593.7,611.99,607.77,603.55,616.21,611.99,631.68,617.61,631.68,624.65,635.9,620.43,620.43,654.19,654.19,748.45,763.93,755.49,803.32,785.03,799.1,832.86,761.11,790.66,775.18,776.59,842.71,823.02,823.02,841.31,863.82,842.71,891.95,981.99,1014.35,1014.35,989.03,925.72,831.46,906.02,851.15,841.31,907.43,948.23,965.11,974.96,1019.98,996.06,994.65,872.26,958.08,1008.72,955.26,908.84,939.79,884.92,804.73,870.85,894.77,832.86,780.81,782.22,801.91,716.09,740.01,786.44,717.5,717.5,686.55,728.76,732.98,759.71,702.03,714.69,619.02,586.66,582.44,738.6,673.89,675.3,692.18,648.56,649.97,647.16,673.89,718.91,754.08,772.37,772.37,755.49,696.4,762.52,792.07,723.13,723.13,735.79,748.45,723.13,731.57,734.38,704.84,703.43,718.91,759.71,758.3,758.3,756.89,730.16,700.62,699.21,713.28,710.47,734.38,770.96,778,803.32,803.32,803.32,759.71,766.74,755.49,776.59,776.59,776.59,765.33,755.49,737.2,737.2,704.84,652.79,652.79,590.88,606.36,613.39,595.1,628.87,603.55,606.36,599.32,624.65,680.92,652.79,633.09,644.34,617.61,613.39,566.97,530.95,534.33,559.65,579.63,585.26,579.63,553.74,535.45,547.83,554.02,515.19,499.44,532.92,480.3,481.99,503.94,539.39,543.61,550.08,565.56,531.23,521.95,526.17,513.22,525.89,494.94,493.81],"어플라이드 머티어리얼즈":[null,100,98.34,98.12,98.64,98.55,99.85,99.52,99.52,100.82,99.52,98.79,97.61,97.61,96.61,97.52,97.1,96.91,99.15,100.21,101.24,100.76,102.21,102.21,100.73,101.91,102.09,102.36,102.09,102.93,104.11,102.78,105.99,103.87,103.6,105.96,105.69,106.81,106.41,107.5,107.68,107.11,106.84,107.26,106.56,107.35,106.41,107.89,107.89,110.65,110.44,109.38,109.8,110.19,109.56,111.46,110.38,111.52,111.49,111.83,112.49,113.07,115.31,116.27,115.76,117.73,118.12,118.81,119.69,116.7,117.42,117.51,117.88,117.54,117.42,117.57,117.63,117.66,117.63,117.97,116.09,116.7,117.76,117.54,115.55,114.25,113.49,113.49,115,115.09,118.72,120.66,120.36,122.32,123.38,123.14,125.02,122.84,126.13,126.16,125.68,125.89,126.53,125.65,127.16,129.67,131.52,131.4,134.06,136.33,129.34,132.82,133.33,135.3,135.84,135,136.18,137.63,137.63,137.81,138.78,139.14,141.56,141.32,140.87,142.95,143.47,135.33,134.12,135.66,133.03,130.55,130.4,133.97,131.16,131.94,131.09,133.36,130.82,126.71,129.13,125.35,124.95,124.05,124.05,127.4,127.37,131.7,133.73,137.33,136.96,137.02,139.5,139.59,141.02,142.71,142.92,141.59,141.5,140.35,143.53,139.26,136.87,134.03,133.39,129.25,129.16,129.52,132.97,132.79,132.52,127.13,130.31,132.43,132.73,134.48,130.43,134,131,134.45,133.15,132.24,131,131.97,133.15,137.54,136.48,136.42,136.42,134.54,135.3,136.78,134.15,137.87,138.08,139.5,142.32,142.59,145.34,145.98,143.01,142.62,144.49,140.14,138.9,147.73,153.12,157.56,157.53,156.81,156.08,155.57,158.5,159.38,159.07,161.01,161.25,163.16,166.49,166.76,167.39,167.36,169.66,170.51,170.54,167.27,169.18,171.48,169.09,170.69,168.51,170.18,171.05,170.39,170.81,172.17,167.82,170.48,172.5,170.66,168.69,174.95,170.87,174.29,177.86,174.47,174.47,175.17,172.23,173.41,160.04,159.62,157.02,150.54,151.48,154.3,158.2,155.57,156.14,152.66,153.54,155.2,158.92,161.52,160.19,161.19,156.96,157.47,157.47,154.42,156.32,156.44,154.63,160.44,163.28,164.22,165.15,169.15,165.94,161.22,160.92,161.68,161.68,164.85,173.44,173.62,173.62,173.81,174.8,172.05,168.66,172.78,167.36,161.46,162.22,161.16,153.3,146.13,152,147.28,138.38,145.43,149.73,149.88,157.17,163.31,166.45,166.45,171.39,169.78,169.6,172.44,177.89,174.35,174.2,172.63,175.53,174.32,181.46,179.73,179.58,186.36,184.42,180.55,182.18,182.34,179.79,176.95,179.16,183.85,178.34,167.51,176.86,167.7,163.52,168.21,168.21,159.98,163.28,168.06,164.22,158.32,160.38,165.76,166.21,170.69,169.6,172.02,175.02,165.55,154.84,154.54,151.78,147.37,148.64,152.72,149.43,150.24,153.99,152.84,153.39,158.98,159.07,161.68,163.73,167.97,165.88,167.15,163.61,166.88,163.22,149.76,151.24,152,152.27,153.57,153.81,153.81,157.35,156.05,153.6,158.02,158.17,160.04,158.89,155.02,154.72,150.91,153.84,154.2,150.3,149.15,146.16,146.85,146.94,148.19,145.07,141.29,141.17,136.87,136.99,139.72,138.17,135.51,135.51,137.45,139.53,140.71,141.38,136.72,138.17,139.53,140.08,143.07,146.04,141.17,141.44,140.44,138.87,139.02,142.68,146.1,144.92,147.1,145.1,145.52,147.73,149.67,150.12,151.78,148.7,145.58,145.95,146.34,143.71,143.47,132.4,131.67,132.37,130.04,129.43,129.25,132.34,131.28,130.37,130.49,130.13,130.13,128.92,128.55,121.81,120.54,119.78,118.51,116.12,117.63,118.27,117.06,118.54,118.09,119.15,119.87,118.27,116.7,115.73,116,116.91,115.97,117.66,117.73,114.61,112.64,110.68,108.05,104.14,99.18,101.91,101.12,105.14,105.75,102.6,103.72,101.42,101.39,96.22,98.73,97.88,94.13,98.06,99.46,106.93,106.68,103.81,105.47,106.62,105.69,103.69,98.67,101.3,101.57,105.93,107.08,104.11,108.2,106.44,106.44,106.02,108.92,108.89,112.25,110.53,112.76,115.97,107.17,107.17,104.93,101.75,103.36,102.9,103.45,101.97,98.76,98.82,100.67,95.37,93.47,91.68,87.69,87.69,92.68,95.43,97.94,99.03,101.27,95.4,101.94,103.75,99.55,103.75,105.14,105.2,102.42,102.09,101.75,104.48,108.02,108.02,104.17,103.78,114.4,118.54,117.06,115.55,119.78,118.21,118.91,117.66,118.33,121.84,120.75,120.33,120.69,123.08,123.56,123.14,118.27,118.27,118.87,117.97,117.45,119.27,119.96,119.72,117.3,115.97,116.64,118.21,117.76,115.15,113.64,114.16,116.49,117.09,116.76,117.76,122.17,120.99,122.11,119.69,125.02,120.57,119.18,119.87,117.76,116.49,119.96,124.41,123.99,128.34,128.92,130.19,129.82,127.07,127.56,128.46,130.04,129.19,132.24,132.76,132.94,132.94,132.46,132.58,134.48,134.45,135.09,133.82,133.3,131.22,132.18,132.97,130.4,127.19,125.77,123.84,123.41,118.24,121.02,125.53,126.01,129.16,122.05,124.83,122.47,120.81,119.48,119.48,118,119.09,120.24,117.03,117.3,122.26,122.78,125.17,125.56,130.49,132.34,125.53,125.98,124.71,122.5,127.98,128.64,130.7,129.95,128.04,126.98,131.82,135.18,135.84,138.17,135.09,135.12,135.12,133.03,131.43,133,135.27,136.96,140.68,139.99,139.17,139.81,145.7,144.62,153.45,154.36,157.71,153.72,153.48,153.27,153.45,149.33,146.61,143.83,137.51,140.14,141.2,144.77,142.62,140.53,145.37,141.29,142.65,141.05,142.47,141.35,141.65,142.26,136.48,137.96,137.66,138.84,143.1,145.25,145.25,144.01,149.76,152.3,151.54,153.24,151.81,155.96,155.02,155.32,154.02,154.87,157.56,156.32,154.14,156.56,154.75,157.08,157.74,149.52,150.94,151.3,149.61,150.15,153.9,153.21,149.15,153.78,154.3,156.53,157.11,160.04,155.96,157.71,156.32,159.23,157.23,152.84,166.58,168.54,172.26,167.94,167,164.13,167.76,168.6,169.03,168.84,169.21,169.48,171.17,170.66,172.78,172.29,187.72,188.6,184.33,180.43,170.72,169.21,176.29,174.14,176.32,176.32,175.14,171.51,167.39,169.66,168.91,171.2,171.2,171.26,178.58,182.58,181.09,181.37,183.88,182.64,183.51,186.96,184.75,186.03,186.03,185.45,185.03,184.3,184.63,188.14,185.15,181.16,186.39,186.27,187.45,185.93,186.96,188.6,187.33,191.2,190.11,190.11,191.17,193.25,193.25,187.54,178.61,182.06,180.94,182.24,175.41,180.64,190.59,192.98,191.14,186.66,190.32,194.95,197.73,203.78,202.21,202.21,197.1,203.9,200.85,194.4,184.75,178.04,180.91,172.41,175.8,181.97,175.56,183.06,178.86,174.8,157.5,169.9,158.77,136.45,153.93,122.6,135.69,118.51,121.57,114.91,121.51,136.54,135.3,148.82,136.27,143.07,138.6,130.97,130.79,127.89,139.59,143.86,155.66,150,150,150.88,158.71,152.36,157.99,160.92,153.15,146.19,157.62,153.96,156.5,154.36,152.51,164.37,150.27,141.83,143.92,147.76,152.75,155.02,162.76,163.37,158.29,155.75,164.64,157.41,164.43,167.79,172.05,166.42,164.52,164.52,166.79,170.6,165.37,169.93,168.45,168.75,174.86,175.83,182.06,181.19,180.85,181.06,167.6,171.05,172.57,177.07,181.49,182.64,184.36,185.33,184.03,181.4,181.43,176.59,178.64,182.85,180.52,184.51,184.51,191.95,188.08,189.87,192.04,189.32,186.06,189.17,187.84,188.57,188.45,192.77,193.01,194.25,192.47,183.36,190.59,188.45,191.32,194.86,194.59,196.64,196.16,196.22,192.41,192.29,197.34,194.98,201.15,196.82,204.54,202.48,200.94,199.24,192.95,188.35,192.8,193.74,192.86,187.63,190.77,186.33,187.21,196.85,185.9,184.39,184.39,168.27,166.97,166.73,166.36,170.78,173.02,170.81,170.42,169.84,173.38,175.11,173.17,174.8,176.13,179.55,180.43,179.82,183.45,176.07,183.3,182.7,184.88,189.35,191.44,195.64,195.67,193.53,192.11,190.56,187.69,188.32,187.87,186.63,184.36,180.01,177.95,173.38,179.98,179.16,182.49,187.02,196.19,211.58,213.34,215.67,209.89,215.25,211.13,220.24,225.29,224.95,229.01,233.67,232.06,243.5,250.91,245.43,245.43,250.03,249.49,254.9,257.99,260.44,268.72,269.63,271.48,265.64,265.85,267.09,267.7,267.6,267.85,264.67,260.41,261.37,259.04,254.17,258.11,258.11,256.72,254.9,263.1,261.04,262.76,271.02,274.74,286.03,289.05,296.31,302.51,296.58,320.02,311.98,311.98,330.37,326.19,326.59,321.63,327.04,319.21,298.19,305.96,292.44,306.14,313.34,302.09,312.28,304.63,321.2,318.75,320.27,341.8,352.99,352.99,357.99,350,343.1,361.34,348.55,351.3,371.48,344.62,357.5,369.78,355.41,349.18,327.4,343.16,319.66,345.49,340.83,354.48,345.7,347.49,358.44,362.67,345.67,347.43,360.95,352.03,366.3,362.13,389.11,380.25,383.42,404.11,428.07,428.07,432.7,422.08,420.87,421.51,420.18,408.35,408.65,405.75,406.56,404.51,395.92,388.96,408.5,398.52,407.92,415.31,413.73,410.44,409.53,401.42,401.85,389.35,394.1,398.46,402.15,377.16,373.71,347.49,362.73,377.59,373.77,368.45,377.5,394.16,389.17,407.08,415.91,414.1,416.88,417.82,417.82,418.06,420.48,412.52,423.02,420.36,410.95,407.29,414.88,413.85,420.54,419.36,414.34,415.37,396.94,402.45,403.63,409.86,418.21,411.95,426.47,429.28,430.73,417.27,417.91,417.91,413.73,407.96,400.88,408.05,413.79,412.25,410.31,402.9,387.72,389.05,399.18,417.42,414.94,418.72,418.87,408.05,415.03,415.91,423.26,429.55,430.01,431.82,430.34,431.49,429.52,417.6,407.8,390.87,392.92,398.34,389.59,385.27,390.8,384.75,397.73,397.58,401.75,400.76,413.04,411.52,408.74,403.69,406.68,410.86,410.86,412.86,403.99,408.35,413.91,421.78,423.9,427.19,435.84,425.89,409.95,408.89,417.73,426.83,429.28,431.76,401.97,387.99,389.38,390.59,378.71,387.39,382.7,386.81,381.79,385.66,383.42,387.81,399.49,398.03,403.15,407.14,405.26,403.33,411.16,410.65,399.27,399.76,411.43,413.34,421.99,427.13,431.79,454.11,463.67,462.67,472.75,454.93,465.52,474.35,472.69,477.5,471.81,480.16,453.81,446.31,450.45,450.73,450.73,433.42,457.41,445.22,458.77,443.1,441.11,445.8,474.56,475.77,461.74,461.98,444.95,446.85,464.79,443.74,442.07,438.63,458.02,460.74,470.33,470.33,492.2,482.88,486.93,477.86,475.98,483.76,479.01,465.03,472.9,456.17,452.48,461.13,482.61,475.44,505.14,505.14,460.86,432.76,420.9,408.53,421.32,402.27,410.1,393.68,400.64,417.97,419.27,425.77,412.92,410.07,411.77,419.69,436.18,422.78,400.76,398.85,422.99,426.38,412.79,403.36,403.36,394.01,386.75,403.57,410.53,405.93,392.04,402.84,395.16,380.34,360.62,375.53,389.05,378.01,373.99,363.37,376.32,394.68,399.24,408.77,405.93,409.8,397.52,419.21,414.58,416.39,427.83,410.77,398.67,385.39,391.53,368.15,360.95,370.24,362.86,351.6,346.52,353.48,342.89,342.89,347.46,354.08,356.59,349.94,341.2,346.25,329.46,329.13,346.73,333.79,341.71,344.22,359.38,343.22,340.29,319.87,324.2,314.34,322.93,338.35,334.18,353.42,336.78,334.97,322.02,332.52,322.41,328.28,348.06,361.4,361.4,354.78,346.22,354.9,347.73,347.85,349.88,340.17,324.38,308.17,291.35,292.26,294.68,270.99,271.72,271.72,287.87,284.15,282.15,294.49,295.25,287.42,278.1,275.2,260.95,260.95,260.13,261.83,274.5,275.83,268.06,268.39,269.45,277.28,285.75,281.73,297.13,309.23,314.1,307.53,305.51,299.18,312.95,318.09,320.57,321.84,317.57,329.73,335.93,331.58,326.16,301.45,317.76,319.21,333.88,332.06,328.16,320.63,327.5,316.49,304.93,308.32,306.96,317.6,298.85,292.01,285.9,284.54,277.71,275.98,275.98,273.11,278.1,283.7,291.92,291.29,273.41,274.17,268.97,268.81,271.39,266.55,263.43,257.23,254.96,250.88,254.54,260.13,255.35,247.82,260.89,270.45,269.87,266.55,249.85,239.53,230.79,229.92,240.23,226.32,225.08,227.56,233.7,237.93,249.3,256.93,264.76,266.61,261.77,271.39,267.06,271.6,265.46,261.04,277.37,287.48,294.8,285.48,316.97,334.33,325.5,334.12,315.24,315.94,316.7,318.03,323.77,325.68,325.68,320.08,312.98,312.31,331.52,323.68,322.78,321.93,316.73,320.96,328.52,324.68,330.82,338.38,331.64,316.27,316.79,314.55,313.07,320.33,295.22,294.07,294.07,288.38,285.03,293.83,294.56,294.56,292.59,300.39,296.19,315.4,322.11,326.8,332.91,333.33,332.64,332.64,330.94,331.82,321.11,331.67,345.31,341.77,344.68,349.61,340.29,327.28,337.24,359.98,375.86,362.92,355.99,364.55,350.73,351.12,347.16,352.48,358.26,361.34,349.03,349.18,349.18,336.6,333.97,341.53,336.69,338.99,351.33,354.69,358.29,359.83,358.56,352,358.89,354.02,346.01,350.39,364,358.38,371.54,370.84,375.2,364.19,359.53,371.39,361.55,359.56,352.09,362.52,369.36,371.54,369.99,363.34,354.87,346.19,346.19,352.39,352.03,342.29,343.22,341.5,338.14,336.57,333.76,346.01,343.19,343.65,334.57,333.67,337.81,341.89,341.65,339.26,342.68,340.14,351.06,350.12,344.34,349.09,349.24,351.15,366.33,365.76,380.22,392.98,384,382.79,376.56,368.21,394.65,411.55,411.55,413.1,403.21,407.83,407.23,404.51,405.14,408.38,411.98,411.74,423.5,428.89,427.01,423.81,420.24,420.24,419,413.4,420.21,411.59,422.87,443.28,435.66,436.27,437.21,440.02,440.02,430.31,424.62,422.17,425.17,416.09,420.11,431.49,431.76,440.11,437.11,428.86,405.44,412.58,418.48,423.65,420.51,442.04,459.56,458.53,461.68,445.64,447.1,440.59,454.87,447.7,439.08,437.42,419.93,429.19,423.71,418.18,416.18,431.52,450,447.22,447.67,431.09,436.66,439.87,453.66,456.59,462.07,465.79,465.79,464.64,463.34,448.37,446.25,443.77,435.48,437.33,437.3,418.18,424.29,416.55,414.31,408.92,411.89,413.16,405.57,408.53,418.09,418.78,421.99,413.55,421.36,421.29,424.35,423.93,427.71,430.07,438.6,426.92,426.5,431.7,427.86,406.62,405.69,406.02,408.05,393.56,395.77,397.16,396.34,400.33,409.23,418.97,422.72,424.56,428.74,436.27,433.06,455.78,452.93,466.06,469.96,468.27,449.46,461.49,451.45,452.15,452.15,454.75,456.17,447.85,451.78,453.06,458.53,448.49,442.07,437.69,448.85,446.82,469.27,475.56,474.86,489.23,489.87,485.06,491.02,474.65,488.17,490.17,490.17,496.91,496.7,493.41,490.23,466.94,458.11,451.63,450.7,458.44,456.84,453.15,459.62,457.5,457.5,465.09,463.91,485,507.99,509.07,505.29,526.74,522.17,504.84,509.62,502.84,496.98,505.05,508.71,517.51,510.28,516.94,525.98,562.13,561.22,545.4,563.19,567.63,603.66,603.66,572.11,575.71,604.14,596.37,615.7,613.61,597.52,609.86,635.96,633.67,627.31,641.77,643.1,621.78,609.1,619.9,606.65,607.23,600.88,607.17,609.01,620.27,637.63,635.96,630.55,625.14,629.16,623.81,623.81,631.25,623.44,627.28,615.21,628.71,632.3,636.45,632.94,644.22,628.74,622.14,633.64,604.63,587.78,574.02,573.08,584.51,593.04,597.4,615.18,620.87,600.88,586.78,598.64,617.33,631.76,627.1,627.22,624.11,634.39,625.02,634.66,657.86,647.4,641.5,665.31,664.85,659.86,659.26,668.15,668.15,669.45,662.58,654.99,650.57,647.94,641.92,675.65,670.75,670.69,690.14,695.61,718.84,718.54,716.97,734.6,749.64,749.64,725.92,712.07,695.22,708.62,702.27,703.36,713.82,718.12,728.55,735.96,735.96,733.79,744.98,760.65,771.23,729.76,736.24,742.74,743.62,665.67,658.35,636,675.95,664.4,624.71,611.98,624.53,621.81,595.1,641.86,593.77,549.94,550.18,554.48,539.96,576.38,578.28,584.06,607.38,609.89,640.74,628.86,638.05,623.59,632.55,605.57,613.04,593.56,592.17,583.45,583.73,596.67,596.67,554.66,551.66,545.19,528.58,537.05,538.57,562.43,554.17,570.08,567.39,570.45,563.04,595.01,581.25,586.93,595.22,596.82,634.03,619.84,611.16,596.49,608.44,603.72,610.92,605.35,607.62,620.27,616.94,620.27,646.98,577.8,558.35,554.26,563.7,557.96,553.54,552.63,555.81,564.19,560.62,575.08,560.5,549.24,554.69,549.97,564.07,567.21,587.08,580.85,570.36,564.46,552.9,562.61,510.83,516.42,512.13,515.7,531.61,528.98,527.98,523.9,518.21,518.21,528.46,554.36,554.02,547.97,520.36,523.35,519.84,508.68,517.63,511.43,512.25,512.43,515.24,500.45,488.32,494.83,506.53,509.29,509.29,506.81,504.63,494.98,491.92,495.67,514.4,536.84,537.87,535.36,535.36,519.21,516.82,525.26,539.56,564.07,580.91,580.91,583.39,591.38,576.83,564.88,528.04,522.84,530.19,549.67,545.52,540.83,540.11,546.49,552.93,544.46,555.54,554.14,547.16,557.38,511.8,511.8,520.27,526.5,532.4,520.21,509.89,500.73,509.71,473.81,478.13,460.16,462.4,469.81,458.38,470.9,453.69,444.62,450.88,453.57,470.84,470.24,464.34,467.21,466.97,460.13,468.69,464.73,455.78,446.7,438.78,438.96,440.59,446.91,409.89,384,401.85,390.08,452.9,418.15,438.41,437.17,439.96,418,415.79,415.79,410.04,418.33,434.3,454.23,458.41,456.11,452.36,455.87,450.57,469.15,467.66,462.89,471.29,471.87,470.69,508.14,523.38,526.74,528.58,500.82,501.94,501.3,490.71,485.54,476.44,476.44,489.5,488.78,482.4,474.14,475.71,489.23,489.81,496.64,504.36,513.58,525.62,522.66,529.34,516,534.03,526.59,522.81,522.81,512.58,520.15,545.01,553.75,555.11,554.17,553.75,555.84,574.74,577.89,577.89,577.07,589.81,591.02,599,598.7,596.19,602.81,589.26,582.34,576.04,582.61,566.06,565.67,569.03,561.68,575.53,569.9,572.87,544.65,544.43,552.99,541.89,538.84,553.99,559.2,557.71,570.02,574.8,569.39,489.29,494.65,490.68,486.87,483.48,491.5,489.99,497.61,497.25,499.91,486.27,486.27,476.62,472.63,478.64,492.29,490.17,494.56,494.31,514.67,507.56,517.03,524.92,538.81,573.99,575.02,606.53,607.59,609.32,603.75,616.82,619.93,619.3,658.62,676.32,657.99,677.28,639.93,657.92,666.36,635.06,663.88,659.98,688.38,688.81,680.55,690.05,683.61,667.15,691.08,691.92,699.73,688.57,713.1,703.42,705.08,719.03,696.28,728.64,706.38,695.92,711.07,691.68,697.91,675.23,683.64,691.8,680.94,711.22,666.15,677.59,698.46,733.39,756.11,756.11,763.01,770.57,802.57,812.55,815,810.65,811.13,808.05,832.27,817.03,784.06,790.29,782.94,750.97,766.79,775.59,783.45,787.14,788.81,788.81,792.2,795.67,786.36,777.34,813.28,860.01,895.37,883.85,851.91,911.01,929.34,922.17,913.16,965.15,989.14,989.14,962.58,983.79,964.28,975.14,966.3,1006.38,1018.6,1032.49,974.95,993.35,963.91,900.18,919.51,975.53,999.91,995.37,1028.07,993.32,1073.53,1073.53,1086.3,1117.06,1118.66,1135.45,1129.92,1143.16,1194.65,1136.48,1126.13,1125.77,1062.67,1082.15,1048.19,982.27,1025.23,1046.22,1061.92,1020.18,1033.06,1047.13,1066.12,1057.08,1080.49,1080.04,1094.34,1131.25,1117.18,1024.05,1019.87,977.37,1033.85,1070.18,1054.05,1054.05,1066.61,1071.72,1166.73,1203.3,1208.38,1197.01,1196.73,1192.56,1179.37,1200.67,1184.57,1192.77,1220.45,1221.75,1261.46,1224.62,1152.78,1157.26,1193.25,1176.89,1183.85,1242.65,1296.49,1242.11,1317.12,1341.86,1304.3,1320.66,1332.61,1320.69,1250.97,1230.82,1291.14,1292.68,1307.2,1307.2,1375.95,1355.87,1360.19,1361.34,1385.87,1482.3,1514.73,1517.54,1370.27,1488.72,1510.01,1503.36,1671.63,1715.82,1771.87,1718.78,1793.47,1866.64,1866.64,1936.42,1772.17,1781.52,2020.57,1896.07,2101.15,2186.93,1968.87,1824.08,1824.08,1793.07,1677.25,1725.65,1780.58,1822.44,1740.44,1801.88,1752.66,1696.7,1602.12,1590.14,1707.65,1675.5,1702.36,1622.05,1563.49,1441.2,1320.18,1517.76,1535.6,1567.48,1653.42,1615.97,1595.52,1630.79,1579.31,1589.87,1658.05,1616.88,1534.12,1619.21,1555.75,1500.82,1500.94,1489.17,1464.58,1452.03,1451.18,1459.04,1396.46,1386.54,1336.51,1326.26,1318.54,1375.41,1375.41,1430.1,1418.18,1373.29,1380.79,1283.15,1273.96,1256.44,1262.55,1344.74,1404.23,1429.1,1434.91,1434.51,1467.03,1472.35,1548.73,1546.82,1601.03,1633.51,1640.29,1603.96,1574.86,1541.35,1533.67,1504.93,1404.23,1350.97,1300.7,1238.02,1249.58,1224.98,1236.96,1136.06,1141.08,1172.38,1197.61,1258.32,1275.44,1179.95,1132.88,1155.23,1117.36,965.67,1006.41,1120.84,1126.83,1195.04,1152.3,1120.69,1059.44,1056.35,1065.64,1025.2,915.4,1049.21,979.31,941.26,941.26,974.11,1003.12,1045.25,1001.91,1040.77,972.78,943.92,956.99,986.03,898.06,937.3,899.18],"테슬라":[null,100,102.49,102.61,105.67,105.12,105.5,107.98,107.98,111.11,111.22,108.65,108.15,108.15,109.82,114.89,114.76,115.91,117.06,116.34,116.27,116.2,120.33,120.33,119.23,120.64,123.37,123.86,125.98,128.86,128.79,127.8,128.02,126.85,127.51,126.15,127.32,127.2,130.46,130.32,132.65,136.25,136.26,142.02,142.21,141.59,136.12,137.78,137.78,140.39,138.43,129.56,130.07,124.62,126.53,126.54,126.77,127.33,127.14,125.82,124.95,123.95,123.34,124.59,130.58,129.43,132.63,132.35,132.56,126.88,129.07,128.95,133.19,136.76,140.42,140.39,140.66,140.85,151.09,153.71,149.31,151.18,153.12,158.11,156.25,150.24,153.86,153.86,152.57,151.96,154.63,153.11,154.67,155.9,158.82,156.98,156.21,158.96,163.39,161.4,157.41,149.54,156.06,155.48,162.6,164.6,163.53,164.39,159.87,160.45,154.93,158.45,157.32,157.08,153.79,157.01,160.36,164.56,164.56,169.6,172.59,172.27,172.01,175.79,178.59,182.03,187.27,180.85,181.7,190.28,192.66,189.97,187.97,187.16,188.4,190.51,193.65,194.07,191.06,183.4,187.89,182.58,183.02,178.47,178.47,165.55,156.31,158.53,159.96,165.61,166.78,163.69,165.9,161.74,166.13,164.62,166.98,166.21,173.36,171.88,174.03,169.28,169.59,163.72,161.74,164.94,175.67,180.64,179.76,184.85,183.99,179.88,181.13,184.13,183.38,183.68,178.12,175.86,171,172.77,178.55,178.63,176.16,174.95,175.81,178.75,180.13,179.88,179.88,176.94,174.37,177.45,173.8,184.07,183.6,185.36,191.13,192.23,194.86,189.85,189.24,185.48,177.7,174.61,174.74,172.57,171.88,172.64,172.86,176.2,179.68,179.84,180.63,173.57,179.97,179.47,180.02,179.96,177.45,180.05,182.03,178.06,174.66,170.57,170.74,164.92,165.08,162.4,162,167.8,162.51,151.46,154.92,153.24,154.9,154.06,153.35,153.35,159.63,156.24,157.56,158.16,159.45,156.26,160.85,158.21,158.21,159.71,160.35,160.72,155.65,156.32,155.14,154.47,153.71,158.55,157.53,159.49,166.47,172.6,171.59,171.01,173.83,171.51,167.58,166.5,167.86,164.59,164.59,160.59,157.73,159.61,157.58,162.23,160.57,159.24,160.23,170.27,168.89,169.45,171.04,170.17,170.17,172.11,175.71,174.4,177.15,177.93,178.56,175.06,170.89,173.52,176.91,175.03,179.32,176.76,173.98,168.61,169.03,174.61,159.55,157.11,159.8,163.81,163.13,169.08,169.8,169.8,169.44,168.69,175.2,178.18,180.9,177.64,173.63,167.49,169.61,168.72,166.11,168.19,166.57,165.59,174.87,173.01,165.32,164.79,162.64,158.7,157.18,160.2,156.44,152.62,153.95,141.3,130.47,134.69,134.69,127.79,135.4,145.23,154.73,151.48,146.6,154.22,152.31,148.84,152.01,147.39,145.61,148.47,151.88,146.9,143.42,143.47,142.06,144.49,148.84,148.75,151.8,152.42,143.97,148.85,153.24,152.83,155.3,154.38,152.37,147.77,143.83,144.99,144.01,140.11,143.99,139.19,141.24,140.63,141.13,141.13,143.62,147.65,144.11,147.7,150.19,147.35,161.71,159.98,160.78,168.08,173.48,174.5,181.05,181.28,187.69,178.43,183.33,175.88,168.86,168.54,173.09,174.36,177.11,173.58,169.59,157.33,157.33,156.47,156.34,161.21,163.21,161.43,160.29,161.39,156.95,163.32,163.91,162.08,158.71,153.46,150.54,156.26,155.2,150.41,146.86,150.9,152.26,176.91,176.22,173.09,192.11,187.44,178.38,179.92,180.39,175.95,171.42,169.78,154.62,156.11,162.92,162.79,162.01,163.39,161.59,157.84,154.37,153.43,152.68,152.68,146.24,142.09,142.2,133.23,144.5,141.43,147.05,146.5,149.41,149.23,144.23,151.34,150.99,151.38,151.68,152.34,156.69,155.64,134.01,157.25,152.35,149.21,142.64,132.58,126.81,133.01,130.01,127.66,130.97,131.38,139.99,137.55,133.57,131.59,132.07,148.87,146.02,159.36,167.48,169.48,166.97,170.73,174.25,175.33,172.79,172.62,176.21,177.85,177.4,167.67,171.44,174.11,176.35,179.32,178.9,175.87,171.17,171.17,164.91,175.12,174.07,176.07,172.67,177.39,181.44,182.05,182.05,183.75,181.18,184.81,185.63,185.55,190.7,185.09,176.34,170.58,168.52,159.62,161.84,149.5,149.5,165.04,160,168.98,168.44,156.96,152.02,160.79,169.53,169.73,171.34,174.6,175.76,169.25,174.32,175.14,175.78,152.98,152.98,151.29,145.56,147.54,150.34,150.01,150.55,156.28,155.39,158.02,158.36,162.64,160.55,155.64,154.77,158.34,157.81,155.97,153.75,155.83,155.83,154.69,153.13,147.4,149.16,151.21,150.75,159.3,161.9,149.2,144.43,139.96,139.81,139.99,143.81,147.24,143.42,146.25,146.76,139.4,136.4,135.37,138.48,138.69,133.88,131.8,135.52,139.1,141.02,141.64,146.36,144.69,147.69,135.53,139.16,138.27,137.82,139.72,135.85,135.49,134.82,138.35,137.28,138.3,138.3,132.98,133.57,130.91,125.33,119.01,122.21,120.81,118.44,123.54,129.08,129.23,125.04,123.92,122.47,121.23,114.9,117.58,117.4,115.56,106.81,103.94,103.8,97.55,98.94,96.48,96.48,95.51,96.09,95.26,93.71,90.58,97.99,99.5,104.24,103.5,107.74,109.88,105.91,108.27,108.78,113.89,113.75,114.6,111.15,112.29,113.19,111.23,110.98,112.78,113.1,114.98,113.65,118.89,118.89,117.98,116.58,116.44,120.92,120.76,124.04,128.3,127.74,128.99,128.32,130.67,129.41,131.68,134.06,115.81,115.42,119.33,122.61,122.28,118.36,118.61,115.56,116.79,118.14,120.61,118.94,115.91,118.94,111.15,109.14,111.32,114.8,114.31,111.77,112.44,106.99,108.82,108.35,109.12,112.21,114.19,114.19,113.88,111.69,116.2,115.12,117.31,119.21,125.06,124.44,124.1,122.89,123.89,123.24,124.81,121.78,122.09,112.97,115.75,122.77,122.55,121.91,123.84,123.05,117.94,117.13,120.32,121.5,123.76,123.87,125.46,130.05,130.52,131.47,132.59,130.05,128.3,129.36,128.9,151.68,166.07,165.86,160.05,159.43,159.39,158.57,160.68,160.55,165.29,169.82,170.63,174.66,177.11,175.17,176.81,178.24,177.14,181.96,178.27,179.59,168.56,170.23,166.47,167.67,167.67,166.99,169.49,170.16,168.55,167.21,170,171.84,176.56,178.51,182.04,181.39,193.09,191.82,198.98,204.49,205.28,212.18,215.23,215.23,218.11,217.83,209.89,211.73,217.76,224.22,228.54,237.4,249.08,243.62,242,265.64,272.25,262.43,259.89,258.38,258.38,276.95,288.27,289.6,285.87,282.43,286.92,294.05,324.33,329.27,394.78,448.96,371.85,379.07,378.62,390.36,391.93,388.34,406.92,404.91,404.91,434.46,464.33,455.21,456.02,422,404.85,394.17,343.66,338.09,376.36,377.32,379.34,366.71,356.05,307.72,326.62,321,283.71,276.66,225.26,217.73,182.82,216.44,216.38,219.8,255.59,272.93,267.31,260.33,254.14,265.21,243.73,230.02,242.94,261.28,276.07,277.78,290.01,290.01,329.46,359.29,369.38,377.17,381.56,377.75,347.57,370.54,357.14,367.02,404.27,389.27,405.16,395.73,354.95,385.26,388.81,396.08,394.8,414.73,410.61,409.66,400.32,406.58,404.48,411.8,408.95,412.77,418.87,413.44,413.44,414.45,415.14,407.84,422.61,454.55,446.18,446.89,437.48,448.25,480.78,476.1,518.8,492.38,473.37,501.52,497.08,501.97,508.13,506.58,503.25,507.02,486.31,499.03,485.75,510.86,546.52,566.67,611.73,611.73,694.19,703.44,691.3,705.68,781.78,757.7,767.69,782.47,759.51,759.61,831.56,793.78,805.92,765.8,717.18,779.23,747.29,758.74,752.85,724.14,751.59,752.61,751.6,753.91,735.25,717.97,695.61,786.9,820.43,835.46,929.06,955.1,950.77,1013.17,1037.54,1019.44,1024.06,1089.77,1133.09,1120.26,1261.06,1202.17,1132.12,1029.96,1058.61,1058.61,835.64,926.92,939.72,943.21,1061.9,1138.17,1117.93,1071.54,1118.91,1137.24,1073.57,962.55,981.35,1030.82,1065.9,1060.51,1085.66,1134.12,1050.44,1077.23,1047.63,1076.27,1077.84,1098.29,1119.29,1130.3,1167.38,1135.94,1112.64,1090.27,1067.77,1069.54,1077.51,1064.45,1063.57,1074.7,1027.48,1039.65,981.98,1013.54,1072.73,1065.34,1108.64,1088.04,1066.05,1038.47,1055.6,1042.01,1033.76,1032.72,1117.55,1231.5,1263.46,1239.02,1320.6,1405.46,1452.58,1452.58,1482.34,1436.38,1479.81,1439.47,1501.62,1515.94,1624.05,1644.6,1529.71,1586.88,1543.65,1619.17,1602.52,1575.99,1659.83,1758.78,1644.55,1620.46,1634.73,1674.69,1674.69,1679.55,1685.37,1758.22,1785.78,1846.77,1860.28,1913.1,2065.09,2227,2052.81,2149.61,2162.19,2138.37,2090.7,2090.7,2137.24,2152.17,2138.35,2142.52,2228.97,2234.77,2186.86,2114.16,2008.12,2125.24,2208.7,2162.9,2151,2156.67,2184.99,2149.66,2036.69,2054,2065.29,2065.29,2014.93,2019.81,1992.56,1977.17,1808.13,1768.5,1877.77,1726.44,1709.43,1818.07,1737.12,1653,1572.63,1513.18,1424.74,1704.58,1690.61,1770.42,1755.57,1791.53,1712.93,1776.01,1652.9,1657.23,1695.52,1675.68,1594.97,1620.58,1565.72,1546.94,1608.51,1690.28,1674.64,1674.64,1748.79,1750.23,1697.97,1730.44,1713.28,1776.44,1929.14,1853,1869.75,1872.1,1808.46,1819.49,1883.09,1821.26,1845.83,1868.1,1783.43,1757.26,1713.23,1795.32,1733.22,1704.63,1697.89,1679.17,1701.51,1591.86,1561.9,1492.79,1446.73,1492.41,1459.74,1462.37,1425.9,1484.92,1469.99,1534.67,1530.24,1566.78,1596.44,1582.19,1582.19,1578.85,1531.33,1449.64,1515.97,1531.35,1527.46,1515.28,1543.98,1543.4,1563.14,1516.75,1530.7,1560.38,1577.36,1571.09,1578.37,1661.53,1720.37,1700.25,1742.89,1722.75,1720.06,1715.56,1718.04,1718.04,1669.15,1631.36,1652.01,1662.49,1735.25,1691.82,1653.46,1646.42,1630.28,1635.34,1671.47,1658.29,1643.03,1628.15,1664.19,1631.69,1637.26,1714.12,1739.04,1795.91,1796.08,1799.07,1808.46,1769.16,1806.26,1796.72,1791.22,1827.74,1814.89,1736.44,1684.66,1743.57,1704.3,1721.48,1787.38,1792.92,1799.78,1774.37,1801.6,1849.66,1861.83,1857.7,1853.4,1856.39,1856.39,1905.35,1907.76,1910.26,1863.22,1880.25,1884.02,1912.72,1915.65,1921.98,1847.78,1871.09,1902.87,1907.18,1959.69,2002.63,1967.71,1977.2,1962.45,1961.79,1977.76,1975.38,1980.84,2008.33,1987.78,2004.1,2038.97,2052.54,2070.86,2133.39,2201.92,2187.14,2191.01,2262.37,2302.05,2593.53,2577.26,2626.43,2725.58,2819.11,3058.48,2965.89,3071.82,3112.44,3092.65,2942.96,2590.09,2702.58,2691.34,2615.19,2564.51,2669.12,2755.87,2774.52,2877.47,2927.6,2806.53,2824.17,2824.17,2737.93,2877.29,2896.95,2771.03,2744.71,2568.5,2553.42,2661.58,2705.13,2540.24,2573.72,2445.62,2425.63,2469.86,2345.68,2359.98,2277.41,2375.06,2553.07,2700.17,2700.17,2768.35,2754.5,2748.73,2708.62,2674.31,3036.19,2909.18,2753.62,2694.35,2598.85,2677.7,2693.59,2799.42,2610.49,2656.16,2656.16,2607.83,2519.61,2521.18,2388.65,2353.48,2324.12,2372.23,2098.14,2141.79,2370.48,2356.64,2291.88,2255.14,2336.57,2296.13,2333.23,2358.54,2289.07,2176.33,2216.22,2334.32,2336.75,2217.71,2168.69,2168.69,2078.98,1933.5,2026.45,2049.47,2202.73,2187.39,2226.67,2123.92,2121.39,2036.09,2086.24,2173.73,2121.42,2012.73,1939.39,2029.28,2126.3,2205.69,2291.2,2331.11,2515.39,2528.37,2565.85,2557.55,2763.03,2782.59,2768.47,2727,2744.69,2898.7,2761.56,2646.42,2675.52,2595.13,2469.71,2497.6,2587.23,2492.66,2492.66,2541.48,2601.86,2472.92,2552.84,2543.4,2525.61,2217.89,2230.77,2220.64,2203.56,2285,2300.97,2410.72,2209.94,2190.63,1991.88,2024.6,1857.48,1842.29,1947.54,1833.11,1927.35,1796.26,1795.27,1680.08,1707.92,1589.63,1667.17,1791,1922.34,1922.34,1918.87,1873.6,1961.23,1780.42,1808.99,1813.59,1836.22,1819.82,1763.06,1637.84,1676.97,1768.9,1617.83,1645.61,1645.61,1799.55,1792.34,1784.62,1865.37,1859.4,1766.35,1734.66,1704.17,1725.35,1725.35,1769.41,1759.29,1856.54,1903.76,1779.1,1769.44,1799.57,1809.24,1822.55,1826.2,1864.03,1878.99,2062.76,2066.83,2037.91,1965.23,2086.4,2132.55,2255.92,2256.88,2282.01,2333.71,2343.1,2187.75,2204.85,2151.03,2234.72,2176.06,2277.79,2348.31,2327.39,2307.9,2299.35,2252.25,2200.98,2250.63,2255.52,2247.72,2187.14,2162.31,2108.26,2092.39,2104.16,2051.4,2051.4,2083.36,2153.81,2196.02,2275.13,2311.11,2217.81,2297.37,2306.03,2302.99,2346.42,2343.84,2283.63,2190.94,2090.27,2095.43,2148.04,2185.01,2036.21,2013.74,1840.27,1893.71,1828.2,1807.85,1693.52,1692.68,1643.64,1649.26,1683.27,1556.26,1665.27,1671.65,1685.7,1573.64,1628,1603.78,1688.58,1705.44,1708.85,1734.89,1727.45,1729.58,1632.1,1634.6,1575.08,1496.2,1452.32,1348.24,1447.92,1487.78,1449.67,1476.01,1419.07,1390.6,1367.98,1274.45,1289.93,1390.83,1390.83,1388.25,1388.7,1372.84,1478.14,1478.14,1479.35,1385.14,1365.17,1321.29,1316.73,1359.32,1274.07,1221.91,1190.4,1197.01,1140.53,1137.79,1046.16,1044.41,951.64,934.94,934.94,828.27,855.68,924.84,935.17,935.17,820.68,862.74,837.69,858.34,909.28,902.29,935.47,938.05,929.24,929.24,998.25,977.68,965.46,1012.91,1091.33,1092.39,1096.49,1216.75,1350.59,1265.26,1315.06,1377.24,1429.32,1442.3,1478.59,1494.15,1528.17,1573.94,1494.76,1477.68,1588.6,1626.48,1533.86,1581.46,1581.46,1498.41,1524.9,1534.09,1494.69,1576.3,1561.72,1539.4,1449.29,1501.59,1471.38,1425.07,1381.72,1312.78,1316.73,1324.63,1391.28,1369.95,1397.89,1367.52,1391.21,1500,1451.18,1459.31,1445.57,1456.19,1436.3,1471.91,1482.54,1575.01,1478.67,1462.04,1408.44,1404.95,1404.95,1400.77,1418.08,1370.63,1411.33,1404.49,1419.98,1399.26,1371.01,1237.4,1253.26,1234.06,1219.78,1167.25,1216.14,1247.42,1228.59,1217.05,1219.33,1223.81,1291.07,1304.21,1284.16,1279.53,1306.41,1275.28,1262.91,1264.2,1319.92,1342.92,1367.6,1433.87,1410.34,1388.55,1400.47,1466.52,1466.52,1527.18,1548.21,1575.46,1624.43,1652.06,1680.15,1704.9,1783.02,1855.45,1896.67,1964.09,1949.51,1942.76,1977.98,1977.98,2083.59,1969.78,2008.88,1948.07,1830.02,1899.56,1945.34,1954.9,1987.32,2124.35,2124.35,2144.55,2099.45,2083.43,2046.84,2048.21,2064.91,2109.78,2136.2,2204.52,2227,2211.21,1995.9,1974.04,2042.67,2013.97,2006.91,1941.31,2022.78,2030.29,1982.01,1929.17,1968.72,1927.27,1908.97,1895.69,1838.67,1862.59,1842.17,1820.22,1768.6,1712.72,1664.29,1635.97,1755.85,1770.35,1798.21,1746.43,1811.34,1813.09,1952.47,1950.35,1959.31,1860.08,1860.08,1947.24,1912.54,1909.28,1886.58,2076.98,2030.67,2059.67,2095.66,2083.13,2013.97,2023.23,1993.55,1941.24,1859.1,1875.11,1853.33,1825.84,1870.48,1899.64,1910.11,1871.62,1982.69,1974.26,1977.91,1971.38,2001.37,1996.58,1965.31,1906.47,1927.73,1934.79,1842.39,1671.04,1609.4,1610.08,1643.79,1612.66,1562.1,1573.79,1498.33,1524.75,1561.34,1658.9,1669.91,1664.67,1686.76,1686.23,1594.14,1629.59,1698.38,1802.38,1843.61,1773.38,1778.77,1788.64,1831.16,1778.09,1778.09,1787.5,1792.29,1873.06,1853.48,1822.65,1813.16,1788.49,1812.33,1817.26,1842.09,1851.2,1820.07,1799.35,1816.66,1905.94,1924.54,1913.76,1952.78,1876.25,1932.13,1917.25,1917.25,1948.15,1984.82,1922.11,1886.43,1885.97,1810.28,1806.33,1802.99,1825.46,1783.78,1776.04,1725.02,1661.78,1661.78,1669.53,1636.43,1608.56,1610.92,1585.18,1587.76,1577.82,1386.5,1391.21,1449.51,1454.52,1421.88,1433.8,1426.59,1374.58,1405.25,1424.08,1439.11,1469.56,1428.26,1397.05,1432.66,1521.79,1517.99,1517.99,1471,1478.67,1498.71,1457.41,1513.82,1516.32,1533.86,1532.65,1538.41,1428.33,1372.15,1340.27,1356.29,1331.16,1349.61,1347.86,1286.67,1233.68,1241.8,1319.47,1300.64,1333.59,1312.03,1296.92,1310.58,1348.85,1365.24,1334.57,1334.57,1330.25,1265.03,1278.32,1299.04,1251.9,1313.24,1342.85,1303.98,1325.54,1298.59,1225.93,1192.76,1180.15,1138.25,1116.38,1078.42,1098.39,1230.87,1291.98,1277.63,1473.2,1391.44,1366.46,1366.61,1375.57,1402.67,1349.91,1326.45,1305.57,1279,1304.97,1347.94,1320.91,1327.36,1347.25,1328.2,1416.64,1367.37,1319.01,1360.77,1360.77,1341.86,1337.61,1357.35,1351.96,1338.37,1326.83,1328.58,1350.9,1347.4,1319.39,1295.63,1345.96,1385.29,1351.43,1423.02,1403.43,1403.43,1378.45,1389.39,1386.12,1422.34,1490.81,1498.79,1502.28,1593.23,1755.69,1870.56,1870.56,1909.51,1920.29,1991.57,1998.63,1829.87,1884.53,1918.01,1947.77,1886.58,1892.12,1815.97,1909.43,1870.48,1639.77,1672.11,1668.69,1762.07,1690.1,1761.84,1646.37,1576.6,1509.87,1523.23,1455.82,1509.57,1518.37,1499.32,1577.82,1528.85,1625.72,1640.75,1690.86,1678.56,1695.03,1599.3,1672.64,1618.66,1588.29,1562.03,1566.05,1625.49,1625.49,1598.85,1665.73,1747.42,1599.83,1641.89,1717.05,1731.93,1744.69,1748.33,1721.68,1729.96,1724.87,1851.81,1808.76,1897.97,1930.38,1951.26,1930,1977.38,1986.26,1958.85,1890.53,1827.06,1898.57,1828.35,1856.21,1830.02,1812.71,1653.51,1663.83,1666.95,1680.31,1676.97,1675.52,1661.48,1654.8,1622,1977.53,2043.65,1992.94,1970.24,1955.28,1896.83,1890.22,1843.61,1908.9,2190.48,2254.1,2438.66,2657.15,2493.85,2507.14,2362.44,2434.86,2571.67,2626.78,2596.64,2578.5,2676.59,2570.53,2567.8,2527.25,2527.25,2620.41,2710.98,2667.93,2717.35,2805.12,2954.9,2959.23,3044.26,3224.79,3174.16,3311.8,3515.18,3643.03,3341.41,3311.34,3196.63,3269.06,3509.57,3509.57,3447.69,3277.1,3168.92,3065.9,2879.44,3116,3120.63,2993.93,2998.33,2998.33,2996.81,3061.87,3009.11,3250.99,3141.66,3237.93,3237.93,3219.48,3151.46,3130.73,3086.7,3015.11,3022.24,2953.99,3038.87,3071.67,2912.85,2977.6,2871.01,2841.79,2745.37,2662.69,2493.93,2554.74,2702.25,2701.49,2701.49,2688.35,2737.32,2690.56,2564.53,2509.34,2298.82,2207.71,2140.53,2224.26,2161.02,2065.29,2118.89,2000.08,1994.15,1686.53,1750.53,1883.46,1827.21,1897.81,1806.94,1710.52,1790.62,1793.65,1888.17,2113.5,2187.52,2065.44,2073.57,2000.84,1967.51,2038.11,2146.67,2029.15,1817.72,1771.11,1684.33,2066.5,1916.19,1915.5,1915.81,1929.17,1833.81,1832.45,1832.45,1727.15,1806.64,1903.58,1970.16,2163.3,2170.36,2217.05,2142.12,2129.67,2180.46,2127.7,2090.42,2097.02,2162.31,2264.35,2417.1,2536.21,2639.54,2602.64,2657,2597.1,2610.23,2540.39,2589.13,2576.22,2576.22,2755.01,2709.54,2721.15,2630.28,2601.66,2613.65,2520.88,2161.4,2240.66,2342.7,2475.63,2478.21,2422.64,2469.71,2498.71,2401.69,2444.96,2444.96,2445.79,2647.13,2584.8,2486.71,2473.28,2456.95,2411.63,2282.95,2396.37,2394.09,2394.09,2231.55,2260.93,2246.28,2352.49,2380.12,2405.86,2359.4,2442.07,2424.92,2502.66,2493.85,2521.33,2524.75,2317.8,2399.48,2471.83,2438.51,2422.11,2340.34,2297.53,2347.86,2343.76,2428.71,2446.63,2502.66,2573.87,2587.61,2576.53,2547.68,2509.57,2544.49,2500.08,2459,2430.23,2581.31,2631.34,2669.83,2654.11,2626.63,2534.69,2534.69,2500.46,2536.37,2570.07,2663.53,2629.82,2634.15,2640.37,2799.95,3005.92,3112.97,3200.88,3233.07,3164.67,3234.66,3296.46,3232.99,3361.6,3214.32,3343.46,3364.79,3376.25,3488.16,3310.05,3263.21,3441.01,3287.96,3330.47,3306.56,3139.16,3309.29,3258.73,3303.6,3255.01,3335.18,3396.83,3360.16,3332.6,3408.59,3292.74,3434.71,3496.43,3503.72,3341.18,3466.14,3555.8,3372.76,3507.97,3385.29,3260.86,3380.12,3337.53,3269.06,3051.85,3069.77,3104.46,3046.23,3067.04,3000.53,2969.1,3171.73,3184.03,3238.54,3238.54,3265.79,3265.56,3258.73,3391.59,3450.73,3454.3,3337.23,3379.67,3427.35,3392.73,3484.36,3608.49,3719.1,3547.37,3669.68,3653.2,3710.37,3686.3,3685.09,3685.09,3607.58,3489.52,3449.97,3414.21,3325.77,3429.02,3286.97,3275.21,3308.53,3378.45,3408.44,3395.08,3334.35,3329.56,3321.44,3321.44,3182.89,3275.43,3411.48,3409.2,3303.98,3271.33,3275.58,3162.47,3267.61,3202.32,3203.46,3082.37,3015.56,3121.09,3168.24,3228.14,3251.37,3166.34,3169.15,3169.15,3117.45,3122.68,3125.65,3126.48,3035.45,3107.96,3168.84,3101.88,3055.8,3061.95,2979.27,3081.84,3078.88,3011.92,3026.72,3030.97,3096.11,2998.86,2969.94,3003.04,3031.2,2981.93,2887.18,2793.5,2891.36,2907.91,2930.08,2825.01,2746.96,2697.24,2822.27,2894.47,2737.55,2737.55,2678.56,2631.72,2605.91,2623.9,2649.18,2675.52,2764.96,2975.63,2952.47,3041.45,2979.81,2933.65,2941.92,2837.23,2856.82,2874.81,2854.69,2830.25,2897.28,2967.05,2979.88,2956.04,3027.1,3126.25,3251.97,3378.38,3290.69,3380.43,3365.47,3205.59,3112.59,3067.95,3167.78,3172.26,3234.21,3234.21,3291.76,3343.15,3356.36,3308.46,3157.3,3216.98,3216.67,3176.81,2968.42,3104.69,3011.54,2896.98,3030.29,3085.56,3121.39,3072.12,3009.26,3040.46,3040.46,3075.08,2897.13,2850.97,2847.86,2882.71,3126.63,3193.14,3228.82,2987.02,2987.02,3186.84,3058.76,2991.65,3086.47,3095.66,2996.96,3007.74,2994.69,2968.87,2891.28,2805.72,2876.78,2839.43,2427.04,2376.48,2347.56,2334.04,2264.8,2344.75,2362.66,2445.19,2485.2,2441.16,2425.83,2494.53,2512,2526.65,2486.41,2580.93,2598.47,2575.92,2557.47,2665.65,2620.18,2754.78,2649.18,2659.05,2625.42,2693.67,2647.66,2793.43,2703.39,2710.37,2857.35,2688.13,2688.13,2795.02,2792.36,2760.1,2774.37,2725.25,2707.11,2718.49,2780.14,2765.49,2849.23,2876.56,2885.82,2869.27,2825.01,2713.71,2678.71,2693.67,2688.35,2813.47,2875.27,2890.07,2868.28,2846.95,2905.41,2869.95,2848.69,2787.43,2751.59,2692.99,2794.26,2837.15,2934.03,2843.76,2825.84,2973.12,3093.38,3068.78,3061.8,3035.3,3065.75,3025.36,2924.31,2609.25,2719.56,2870.1,2883.24,2967.2,3017.39,2962.5,2882.93,2885.74,2913.15,2842.47,2625.42,2926.36,2920.44,2885.97,2885.97,3036.74,3140.98,3222.44,3223.43,3224.72,3117.6,2794.72,2768.75,2649.71,2640.98,2650.85,2752.58],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
