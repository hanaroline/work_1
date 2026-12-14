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
  "updatedAt": "2026-12-14T15:32:53.699Z",
  "checkedAt": "2026-12-14T15:32:53.699Z",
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
  "history": {"updatedAt":"2026-12-14T15:32:54.777Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20160919,20160920,20160921,20160922,20160923,20160926,20160927,20160928,20160929,20160930,20161003,20161004,20161005,20161006,20161007,20161010,20161011,20161012,20161013,20161014,20161017,20161018,20161019,20161020,20161021,20161024,20161025,20161026,20161027,20161028,20161031,20161101,20161102,20161103,20161104,20161107,20161108,20161109,20161110,20161111,20161114,20161115,20161116,20161117,20161118,20161121,20161122,20161123,20161124,20161125,20161128,20161129,20161130,20161201,20161202,20161205,20161206,20161207,20161208,20161209,20161212,20161213,20161214,20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214],"series":{"AMD":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,102.94,101.04,103.79,109.1,108.72,109.95,109.76,109.76,114.41,109.48,109.86,107.49,107.49,108.34,108.34,106.54,107.3,108.91,108.44,106.16,101.99,100.28,100.28,93.08,93.65,92.61,92.42,93.93,98.96,98.1,99.72,101.14,100.57,98.29,114.31,116.4,116.02,129.19,125.97,128.53,127.2,128.72,127.87,125.69,126.07,122.94,124.45,124.45,132.7,135.36,135.73,133.84,144.08,137.06,141.8,131.75,123.51,123.6,123.7,125.31,126.35,131.85,135.36,133.65,132.51,129.38,127.87,136.49,131,133.65,130.71,129.86,129.86,129.76,129.95,133.18,137.91,138.77,134.22,134.31,125.78,128.15,124.17,124.17,120.95,116.68,116.68,121.23,122.75,121.71,124.27,123.22,124.45,127.87,127.11,129.1,126.07,129.1,97.82,98.48,95.73,96.59,95.17,96.49,102.27,104.93,106.73,108.25,120.85,106.16,106.92,108.15,104.64,103.22,103.22,104.08,104.27,104.27,105.4,106.07,103.6,103.32,106.54,114.03,117.35,122.27,116.4,114.6,113.36,111.56,109,108.44,113.08,119.81,132.51,136.3,134.31,133.46,127.01,125.4,119.43,118.29,115.17,115.17,125.02,123.41,126.64,130.9,131.66,135.45,128.25,131.94,130.81,127.77,128.44,130.81,131.56,134.22,133.74,139.91,133.84,132.23,129,129.95,126.73,125.5,124.36,127.3,124.27,121.61,114.88,115.92,120.95,123.41,119.72,116.97,117.25,114.22,115.36,118.29,118.48,117.82,115.92,115.17,120.09,123.22,125.02,125.02,122.46,121.9,119.72,116.11,118.96,116.59,115.83,116.21,118.67,123.98,124.36,130.24,127.11,126.07,119.53,118.01,120.76,120.76,120.85,120.47,127.2,126.16,126.45,125.4,127.68,129.86,131.56,134.6,134.79,135.17,134.22,133.36,132.23,130.9,133.65,135.07,116.87,113.84,112.23,103.22,104.17,102.37,102.84,105.4,113.08,114.22,111,105.4,106.73,105.12,105.4,104.93,106.64,107.87,107.49,108.06,107.77,107.77,107.87,109.48,105.88,102.65,103.22,101.71,95.07,93.93,94.79,95.17,94.22,96.3,93.84,95.83,96.02,97.54,104.08,103.79,104.08,103.22,99.91,99.91,99.15,99.81,100,97.44,104.08,109.48,114.88,112.61,116.4,112.04,113.36,115.07,113.93,113.93,112.89,115.45,118.2,119.34,119.91,122.65,120.47,117.63,122.75,126.26,121.99,130.24,125.59,118.01,109.67,110.43,109.95,106.35,107.2,110.71,111.66,115.64,115.55,112.04,112.04,113.93,111.09,112.23,114.41,117.73,118.77,114.79,112.8,111.94,112.89,111.47,116.02,113.46,110.9,109.19,110.33,107.68,108.63,108.72,108.34,105.31,106.73,103.41,100.76,98.96,94.79,92.99,95.26,95.26,90.33,90.52,92.61,94.98,91.09,90.33,94.6,93.08,95.55,94.12,95.64,99.72,98.2,95.83,94.69,95.17,95.64,92.04,104.64,105.31,103.13,105.5,103.98,103.6,106.92,109.86,110.05,113.27,114.98,113.27,115.92,118.01,121.52,121.52,123.22,123.13,123.03,124.17,127.11,128.34,128.34,126.64,131,130.14,136.49,140.76,140.76,148.53,141.14,144.55,149.1,150.24,154.69,154.03,154.88,162.18,158.2,156.59,148.34,149.76,143.22,146.92,141.9,145.12,142.09,143.7,142.18,142.18,146.92,155.07,157.44,156.87,154.22,156.97,154.22,157.16,159.91,159.72,158.39,156.4,157.91,153.46,152.13,173.93,179.53,184.08,173.74,175.17,178.1,175.26,184.17,185.4,185.59,181.04,180.66,187.01,189.76,186.73,183.22,187.39,189.38,193.36,198.1,211.28,227.3,239.43,237.44,238.86,235.92,238.58,238.58,265.97,270.24,263.89,259.53,283.32,285.31,305.31,288.91,310.14,307.39,302.65,295.83,295.55,294.03,309.1,308.72,305.12,308.91,292.8,297.82,275.07,269.48,263.32,259.24,250.81,258.2,236.97,239.81,249.67,248.91,267.11,258.77,252.32,224.27,237.25,237.82,216.02,182.65,167.11,159.72,163.03,172.61,191.66,191.75,188.63,196.02,207.01,200.95,199.34,180.38,185.88,197.25,203.7,195.83,181.14,182.09,177.54,177.54,183.7,190.33,199.53,202.27,203.13,201.9,224.74,200.19,200.19,201.9,184.45,189.48,189.38,194.12,188.25,188.63,178.48,184.83,172.13,170.05,160.47,157.82,157.82,169.67,165.78,168.91,174.98,178.48,161.61,180.09,194.98,196.68,191.37,187.11,192.13,191.75,193.18,187.01,191.94,196.87,196.87,187.3,187.68,197.63,207.87,191.28,182.46,218.86,231.37,232.32,228.72,220.95,220.47,214.88,218.48,217.63,216.3,216.59,219.24,224.45,224.45,227.01,227.01,226.73,230.9,234.22,229.48,222.56,223.03,224.45,221.52,222.75,212.42,209.29,208.63,217.63,222.65,221.61,216.3,220.76,220.38,246.45,243.6,264.36,249.95,246.16,243.51,235.92,237.54,241.9,249.86,253.55,275.07,275.73,274.69,270.43,258.2,263.79,263.41,263.98,259.05,264.74,260.57,262.37,262.37,267.11,265.12,269.76,262.18,264.27,262.46,261.9,254.12,268.15,267.49,259.91,252.7,256.78,257.91,265.02,248.72,258.96,261.42,265.5,260.66,252.89,259.24,259.81,249.86,250.62,250.62,275.36,266.26,265.69,259.81,261.42,280.28,279.62,301.61,307.2,314.98,307.2,305.02,297.54,287.77,276.78,288.63,289.1,284.45,275.83,277.35,273.55,283.6,291.37,287.87,295.73,296.11,295.64,295.64,298.58,303.7,314.22,320.28,313.36,314.79,325.97,320.85,318.48,312.8,308.15,311.37,317.44,323.32,319.15,322.46,317.35,321.04,288.63,283.03,279.05,265.31,273.55,276.68,321.52,324.08,307.39,304.36,286.64,281.23,295.55,298.39,291.18,300.47,302.37,280,287.01,286.26,291.75,298.1,298.1,298.1,292.89,293.36,298.58,289.67,289.1,286.54,282.09,286.35,290.9,292.23,293.74,288.34,287.11,284.83,290.43,279.81,280,279.34,272.23,274.79,272.61,268.34,271.85,274.98,274.22,267.58,269.76,269,281.99,289.38,291.18,292.04,295.17,293.55,303.6,298.67,297.25,300.66,310.05,319.34,313.08,314.03,321.61,330.71,343.98,342.65,340.57,343.89,343.98,344.17,347.96,355.64,363.51,365.5,378.01,391.37,388.44,374.6,371.09,377.16,369.57,373.55,373.55,371.09,367.11,368.72,376.21,375.55,375.64,369,373.84,374.12,403.7,390.05,401.42,405.4,400.95,405.97,418.48,430.9,441.14,441.14,441.99,437.73,431.47,434.69,465.4,460.66,458.67,457.35,453.36,464.17,456.59,462.09,456.97,460.19,471.75,482.75,482.75,483.89,487.49,490.14,477.25,466.92,478.96,450.33,462.37,445.5,455.17,468.72,472.42,467.49,471.37,495.36,509.95,510.81,516.87,524.27,524.27,539.24,558.29,542.84,505.02,465.59,450.9,450.14,417.16,431.09,449.86,443.13,474.98,456.02,460.57,410.14,430.14,433.18,369.76,416.11,366.92,396.97,370.81,377.44,375.45,394.69,438.1,423.03,450.24,441.52,453.65,431.09,413.84,421.71,403.7,450.43,450.81,462.46,458.58,458.58,482.84,520.66,521.23,539.81,536.49,540,501.61,530.05,529.86,532.51,535.45,526.16,508.63,496.59,472.8,498.2,494.69,494.41,492.42,504.17,528.34,509.57,494.6,516.68,513.74,517.44,525.78,534.5,518.01,522.94,522.94,504.17,499.91,490.43,509.95,508.34,507.49,499.81,498.86,503.32,502.09,534.5,544.45,500.76,507.11,518.29,516.21,517.06,512.23,514.03,519.05,511.75,496.59,492.23,474.88,476.59,498.67,498.39,496.11,496.11,506.16,501.71,506.45,542.75,529.67,507.96,518.67,524.55,520.57,521.71,544.64,540.28,585.69,564.64,657.82,653.74,640.85,721.23,741.23,733.93,736.21,806.07,808.63,821.9,804.27,779.53,728.72,783.03,775.73,770.62,781.23,774.03,768.63,784.55,794.41,787.49,818.48,815.36,794.31,810.9,860.85,873.74,855.17,782.37,777.35,777.35,745.88,776.4,748.63,723.6,738.39,748.15,726.64,725.59,710.24,738.77,736.49,708.34,718.67,739.91,753.36,775.07,777.16,804.36,775.36,816.59,800.76,821.71,820,787.68,798.96,808.34,798.2,787.96,788.34,777.25,773.08,750.71,752.8,776.87,779.43,747.68,724.17,739.53,713.65,708.06,725.88,771.09,786.73,814.03,787.87,739.24,770.43,775.73,771.85,793.65,790.14,782.37,810.81,802.27,808.63,806.35,821.9,821.9,826.45,878.29,878.01,888.53,874.98,891.37,891.66,880.76,851.47,868.82,868.72,898.39,920.57,918.01,917.91,909.19,883.7,883.03,867.77,870.24,870.24,868.25,858.96,874.79,869.29,874.88,879.34,856.21,901.99,896.49,921.8,903.89,869.95,860.57,836.11,836.11,847.87,841.23,867.58,879.53,892.23,897.73,842.09,829.57,811.75,830.9,842.27,833.08,832.61,833.18,867.01,861.71,875.36,878.29,888.82,888.82,866.92,852.51,840.19,849.1,809.19,803.22,824.08,781.23,801.04,818.86,797.44,766.45,736.97,744.27,701.04,744.36,734.79,769.95,768.25,781.99,784.36,783.22,740.47,749.38,761.14,742.94,724.93,722.46,733.74,731.18,720.38,744.08,768.63,768.63,771.85,771.94,779.15,790.05,784.45,744.83,760.09,744.55,786.82,778.67,768.82,751.37,773.55,749.38,784.45,809.57,807.68,796.4,795.36,773.65,744.55,745.12,737.73,738.29,747.01,720.28,728.25,707.49,692.8,707.01,707.58,705.59,722.56,739.91,731.47,734.03,738.01,742.56,743.32,759.05,759.05,765.97,776.97,760.95,773.27,771.09,766.73,757.91,773.08,770.71,772.99,762.75,759.34,801.52,802.37,782.84,792.23,794.5,816.11,811.56,825.4,848.53,890.33,884.45,897.63,897.63,895.45,858.2,850.62,861.61,860.76,855.55,844.08,823.98,814.12,820.66,825.69,847.49,864.55,873.46,870.33,862.84,928.25,975.83,1006.54,1029.67,1066.92,1125.78,1064.93,1043.7,1019.72,1009.29,1020.66,1009.48,1047.87,1018.77,1019.53,980.47,982.94,991.94,1031,1020.38,1026.54,1016.78,1055.92,1055.17,1049.48,1042.56,1035.07,1041.9,1041.9,1034.6,1006.35,1006.16,997.16,993.36,1002.18,1000.95,1006.82,984.64,962.56,974.6,989.38,1006.16,1002.84,1025.21,962.27,951.18,975.36,971.09,951.09,965.02,982.37,1009,995.83,992.23,995.64,1034.69,1061.52,1062.75,1103.6,1102.65,1103.22,1131.09,1135.73,1159.81,1165.21,1159.05,1148.44,1139.62,1187.01,1209.76,1237.25,1303.32,1292.32,1423.32,1411.56,1325.78,1383.98,1401.8,1388.53,1445.02,1434.5,1469.38,1473.08,1445.69,1421.04,1495.73,1495.73,1467.39,1534.69,1501.14,1413.36,1428.25,1365.02,1318.1,1372.99,1376.68,1309,1313.27,1268.25,1285.31,1388.63,1314.12,1305.69,1287.2,1367.3,1363.79,1385.21,1385.21,1463.13,1451.66,1405.31,1375.83,1363.98,1424.08,1368.91,1290.52,1291.28,1251.18,1251.18,1301.52,1303.03,1258.2,1297.44,1297.44,1250.52,1215.83,1155.36,1126.16,1104.55,1053.36,1049.38,972.51,997.54,1082.94,1106.92,1163.6,1138.2,1171.56,1172.23,1215.45,1259.24,1192.13,1072.8,1083.13,1151.37,1115.55,1065.12,1078.96,1078.96,1096.21,1040.38,1105.31,1147.49,1169.1,1078.96,1121.14,1061.42,1027.58,975.83,1000.28,1052.61,1009.1,988.53,969.19,1036.3,1093.55,1058.67,1075.45,1098.77,1087.96,1079.81,1142.46,1134.31,1139.72,1168.06,1130.05,1036.4,1025.5,1047.68,1012.51,982.65,983.13,957.35,922.94,901.42,926.45,882.09,882.09,889.95,918.77,891.18,851.66,835.45,859.62,807.2,804.83,849.67,810.62,851.56,863.79,942.37,889.76,903.7,818.58,841.04,833.36,825.21,901.61,893.27,971.28,912.61,916.3,886.26,901.14,864.08,878.2,936.02,969.29,969.29,965.5,959.43,1029.29,1007.58,1001.42,997.91,965.88,936.49,898.77,824.55,824.55,846.45,777.73,773.18,773.18,794.22,793.84,781.33,825.4,816.68,765.69,739.24,724.83,698.29,698.29,712.8,714.22,751.66,752.13,729.38,723.79,734.79,745.02,768.82,771.85,814.03,847.68,863.41,835.07,829.76,808.06,851.37,868.91,895.45,917.35,941.14,929.76,984.93,969.76,948.53,905.59,938.86,930.05,955.73,957.44,949.76,931.47,952.04,909.48,880,876.68,878.96,921.14,864.27,838.77,824.08,804.45,780.38,760.57,760.57,746.16,754.6,784.64,809.95,802.27,730.14,734.12,726.64,725.21,727.68,713.27,705.97,658.77,644.17,628.44,636.68,647.96,607.96,600.57,626.64,643.6,643.98,643.13,553.93,547.96,546.26,548.34,558.67,530.24,549.38,549,542.46,547.58,557.54,556.4,582.65,566.16,555.45,587.77,569.29,565.5,555.73,569.76,589.48,597.91,605.21,567.96,649,685.97,696.97,723.89,689.1,700.47,697.35,686.82,713.27,724.17,724.17,712.23,693.74,695.64,735.83,734.41,710.71,697.82,666.07,664.83,667.96,650.14,669.86,679.15,653.36,630.62,620,612.23,616.59,641.52,605.31,611.56,611.56,599.72,593.08,614.41,613.93,613.93,606.82,612.89,590.81,606.26,637.35,645.02,654.6,671.09,672.99,672.99,678.58,668.53,641.8,664.17,725.4,708.06,710.05,712.42,714.69,686.73,712.32,802.27,837.06,816.02,793.18,814.31,802.75,788.72,772.32,787.96,814.69,807.39,759.05,744.08,744.08,727.68,726.16,755.92,740.19,746.64,744.83,742.09,762.46,772.7,769.29,778.29,809.19,796.49,783.6,777.35,828.91,850.05,915.64,927.39,917.63,909.29,924.93,950.52,928.44,915.73,896.3,910.81,927.77,929,915.26,908.72,877.35,876.49,876.49,905.02,891.28,875.17,872.89,869.67,851.85,851,852.51,854.12,838.2,830.05,794.31,814.6,828.82,847.11,850.14,852.23,773.65,820.95,851.56,900.85,901.04,919.62,920.38,902.94,923.22,961.9,983.41,1023.03,1003.03,1023.7,1024.83,1026.26,1140.76,1204.08,1204.08,1187.39,1120.47,1132.42,1117.16,1117.82,1177.54,1116.87,1147.39,1184.08,1224.55,1180.38,1206.92,1177.63,1138.2,1138.2,1127.3,1062.65,1049.29,1042.75,1019.05,1046.35,1044.27,1054.41,1079.72,1097.82,1097.82,1080.09,1075.64,1072.7,1076.59,1055.17,1086.07,1098.77,1098.96,1121.52,1117.82,1103.6,1045.02,1051.66,1048.44,1071.09,1043.51,1053.08,1070.71,1084.36,1114.69,1036.49,1072.51,1097.82,1107.2,1073.27,1047.11,1044.83,1019.62,1061.42,1055.45,1016.02,989.95,999.53,1025.78,1001.52,1037.25,964.93,969.19,972.61,1003.98,1010.33,1002.09,1037.44,1037.44,1050.05,1035.83,1010.33,1005.59,998.29,998.2,1020.95,1010.71,961.99,970.33,963.13,951.09,911,911.85,923.03,909.57,929.57,974.03,974.6,978.86,948.63,986.45,975.45,1016.49,1013.93,1033.27,1026.64,1031.18,996.11,1009.1,996.59,968.44,970.62,965.02,947.96,963.7,910.52,887.87,914.03,911.66,933.65,1024.08,1022.09,1063.98,1059.24,1075.36,1076.68,1075.73,1124.08,1107.01,1136.3,1118.48,1135.83,1143.32,1151.94,1129.48,1161.23,1161.23,1159.34,1162.56,1156.49,1173.93,1148.44,1150.62,1123.89,1122.09,1107.3,1216.78,1221.99,1274.03,1304.36,1309.86,1308.06,1318.96,1316.59,1328.44,1284.08,1326.16,1323.22,1323.22,1359.34,1384.55,1410.05,1397.25,1313.55,1282.65,1289.19,1313.55,1385.59,1414.79,1407.96,1403.03,1389.19,1389.19,1504.64,1518.2,1541.9,1651.47,1594.12,1596.4,1689.95,1709.29,1680.09,1685.59,1630.9,1589.48,1615.92,1683.98,1651.47,1591.28,1620.28,1605.21,1634.88,1629.48,1625.97,1693.84,1675.45,1648.06,1648.06,1570.52,1557.25,1723.79,1673.18,1668.34,1687.2,1673.36,1824.93,1920.76,1946.54,1944.36,1996.49,2003.6,1965.78,1880.47,1921.9,1846.35,1773.08,1811,1807.11,1719.62,1703.6,1693.65,1702.84,1693.18,1685.97,1702.27,1710.81,1710.81,1737.82,1693.84,1713.46,1571.85,1615.36,1610.43,1618.77,1584.27,1616.11,1547.68,1519.62,1549.38,1459.91,1469.95,1389.95,1408.91,1443.32,1438.29,1457.44,1491.94,1518.48,1501.23,1367.49,1385.4,1427.49,1476.59,1463.79,1456.11,1444.45,1440,1427.11,1451.75,1513.46,1541.42,1558.96,1576.59,1560.76,1568.91,1520.66,1576.87,1576.87,1626.64,1565.31,1580.57,1581.99,1550.24,1516.49,1575.07,1580.85,1591.18,1519.81,1506.73,1518.86,1515.64,1513.08,1501.42,1465.69,1465.69,1533.46,1528.25,1518.96,1518.96,1493.27,1511.56,1537.54,1494.69,1557.44,1553.55,1553.55,1629.38,1693.74,1678.67,1743.7,1724.55,1721.42,1704.55,1682.94,1511.18,1476.49,1436.78,1477.44,1459.72,1370.9,1311.09,1326.92,1324.64,1312.23,1369.48,1256.3,1255.92,1277.91,1233.93,1219.62,1292.13,1272.7,1296.4,1337.73,1334.12,1396.78,1408.15,1471.85,1482.46,1495.83,1437.91,1469,1421.71,1426.54,1387.3,1379.05,1408.15,1408.15,1298.01,1335.26,1321.71,1273.46,1309.48,1353.93,1420.47,1429.1,1443.7,1441.52,1429.57,1405.59,1485.69,1478.2,1485.78,1500.66,1535.73,1587.58,1557.82,1555.26,1514.22,1514.5,1543.6,1619.91,1620.57,1637.91,1621.04,1556.21,1591.37,1566.54,1484.74,1479.91,1481.04,1478.39,1496.68,1460.57,1449.38,1454.41,1480.85,1515.83,1575.83,1408.53,1365.59,1344.64,1333.74,1342.75,1375.36,1420.09,1402.37,1396.68,1361.42,1320.38,1316.02,1278.67,1316.87,1321.23,1304.27,1303.22,1311.37,1337.73,1305.4,1291.37,1291.37,1300.28,1346.54,1345.78,1364.83,1339.91,1313.65,1240.47,1210.81,1233.65,1237.91,1202.94,1200.85,1185.02,1150.81,1126.82,1129.95,1181.04,1197.06,1197.06,1185.4,1186.64,1160.57,1144.93,1143.41,1188.34,1227.96,1206.92,1154.88,1154.88,1099.91,1112.04,1100.38,1137.06,1122.65,1151.28,1151.28,1159.05,1172.99,1166.26,1164.36,1090.14,1082.18,1112.32,1126.64,1099.05,1083.13,1132.7,1061.71,1044.17,1019.53,1047.2,1053.08,1058.96,1059.81,1072.04,1072.04,1083.22,1087.11,1082.18,1050.62,1024.74,985.4,992.8,943.22,946.54,931.09,954.98,963.7,936.97,950.81,915.92,917.16,955.36,929.95,957.06,991.37,981.14,1006.92,1015.54,1008.91,1079.15,1088.25,1044.45,1010.9,978.39,973.84,974.22,975.92,889.1,812.89,792.8,741.33,917.91,840.76,885.31,895.73,903.22,836.87,829.38,829.38,811,817.63,856.78,895.45,916.11,913.65,910.52,922.75,916.11,936.49,953.46,934.79,951.28,963.98,974.79,1024.83,1065.97,1115.83,1089.95,1110.62,1087.58,1075.92,1062.18,1049.38,1045.59,1045.59,1085.88,1069.76,1071.37,1049.57,1086.54,1111.94,1123.98,1096.59,1101.33,1153.84,1168.15,1148.25,1123.22,1101.04,1198.01,1204.74,1201.8,1201.8,1215.55,1228.25,1312.13,1359.24,1361.9,1363.13,1345.02,1290.14,1312.99,1307.2,1307.2,1277.73,1306.35,1311.94,1366.45,1387.87,1386.16,1474.98,1517.35,1520.47,1488.06,1488.15,1466.54,1503.79,1536.68,1577.91,1646.07,1681.9,1701.52,1671.18,1627.49,1675.64,1652.23,1546.16,1634.12,1637.54,1632.99,1658.29,1748.06,1715.17,1682.56,1669.57,1578.67,1565.88,1551.75,1590.14,1548.44,1579.34,1584.17,1597.91,1541.52,1541.52,1538.58,1536.78,1533.55,1432.61,1435.17,1476.97,1512.23,1475.54,1503.03,1527.58,1520.95,1508.63,1496.87,1491.85,1514.6,1525.12,1524.93,1528.63,1511.47,1529.48,1533.55,1554.6,1608.82,1560.85,1930.9,2004.83,2232.8,2207.49,2036.97,2051.37,2067.2,2261.61,2223.32,2209.29,2280.19,2256.21,2182.27,2227.39,2397.35,2461.33,2445.59,2505.5,2415.54,2427.68,2461.14,2370.14,2429.67,2253.08,2213.65,2312.61,2251.37,2453.93,2350.33,2339.43,2279.81,2182.84,2118.96,1952.8,1931.56,2038.39,1953.84,2030.71,2030.71,2061.9,2083.03,2040.19,2062.56,2047.2,2066.07,2095.83,2100.66,2098.77,2098.86,1997.91,1967.58,1982.65,1877.82,1905.78,2023.03,2037.44,2036.97,2038.29,2038.29,2037.82,2043.7,2041.14,2029.95,2118.2,2095.55,2031.75,1990.71,1940.09,1925.78,1968.63,2094.5,2119.43,2160.38,2197.44,2197.44,2198.29,2367.77,2405.02,2461.42,2382.09,2388.91,2395.64,2390.33,2243.89,2334.31,2294.88,1897.54,1824.64,1975.73,2047.39,2024.36,2024.45,1952.04,1965.12,1965.12,1924.93,1896.87,1927.68,1897.16,1863.51,2026.92,1998.67,1930.62,1897.73,1882.65,1809.95,1915.36,1890.52,1823.98,1921.14,1926.35,1941.52,1874.31,1833.08,1863.32,1860.76,1890.62,1945.69,1908.34,1921.14,1946.63,2087.87,1931.47,1914.6,1858.2,1928.25,1992.51,2061.61,2061.61,2087.01,2099.81,2197.35,2243.03,2322.65,2339.62,2417.73,2446.63,2637.54,2638.77,2606.16,2696.59,2876.4,2894.12,3296.78,3171.85,3063.6,3195.36,3360.09,3417.44,3237.35,3367.39,3994.22,3871.66,4314.6,4348.72,4249.19,4222.75,4262.56,4019.91,3990.43,3924.64,4242.46,4261.52,4431.37,4431.37,4776.21,4697.06,4910.81,4891.94,4835.36,4943.51,5142.37,4959.24,4420.66,4647.68,4507.2,4288.15,4629.86,4849,5187.3,4808.44,4857.63,5093.55,5093.55,5228.72,4927.49,4926.45,5048.06,4943.89,5113.65,5506.26,5126.82,4908.25,4908.25,5232.7,4892.04,4904.36,5182.18,5288.06,5065.31,5195.54,5015.55,4748.25,4699.15,4773.18,5160.47,5235.36,5115.54,4947.39,4691.47,4309.19,4071.66,4600.85,4513.27,4593.74,4915.45,4569.19,4637.73,4581.61,4450.81,4495.92,4577.54,4578.29,4875.73,4796.21,4591.37,4421.04,4449.86,4485.78,4329.38,4541.99,4558.58,4518.2,4413.08,4461.8,4356.49,4332.32,4323.79,4526.73,4526.73,4793.74,4939.34,4773.46,4892.23,4676.87,4779.15,4857.82,5166.73,5306.35,5834.31,5912.51,5825.69,5964.55,5977.54,5761.8,5758.96,5798.67,5836.3,6008.63,5988.15,6155.64,6121.9,5883.22,5763.98,5632.61,5739.62,5410.62,5329.19,5011.85,5100,5068.63,5239.05,4814.5,4898.48,5035.83,5310.52,5482.84,5368.91,4784.83,4425.02,4586.73,4632.99,3833.18,4256.3,4820.66,4883.51,5240.76,5547.87,5062.18,4779.91,4771.66,5025.02,4636.87,4022.65,4298.2,3917.25,3848.63,3848.63,4024.08,4054.79,4395.26,4338.86,4648.63,4276.21,4063.41,3971.18,4150.24,3862.09,3983.7,4144.29],"EuroStoxx50":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.18,101.48,101.44,102.11,101.84,101.8,101.94,101.94,102.08,102.09,101.87,102.45,102.45,103.22,103.29,103.26,103.41,103.03,102.94,103,102.33,103.51,102.58,102.28,102.56,102.45,102.73,101.91,102.17,103.56,103.34,102.85,101.59,100.59,101.47,101.3,101.91,100.83,100.75,100.82,102.06,101.84,102.91,103.03,103.49,103.09,103.02,103.13,103.97,103.97,103.81,102.88,103.04,103.36,105.56,105.39,105.97,105.47,105.4,105.54,106.17,106.37,106.34,105.84,106.15,107.11,107.37,107.03,106.78,106.51,107.49,107.24,107.02,107.89,108.21,108.4,109.01,108.13,108.41,108.12,108.65,108.85,108.37,108.04,108,107.37,107.37,107.37,106.17,106.52,107.11,107.12,111.39,111.57,111.43,110.95,110.83,110.83,111.41,111.66,112.96,113.92,113.4,113.62,113.51,112.82,113.26,113.39,113.39,111.62,110.91,111.69,111.36,111.94,111.67,111.67,111.44,111.43,110.88,110.68,111.06,111.84,111.84,110.66,110.5,110.97,111.66,110.34,110.78,110.44,109.77,110.34,111.45,110.86,110.67,110.71,110.34,110.9,110.17,110.09,108.08,107.17,108.72,108.34,108.3,107.79,107.85,108.29,107.87,109.45,109.84,109.78,109.49,108.31,108.98,108.96,107.47,107.52,108.15,108.7,108.76,107.97,107.4,107.4,107.71,107.93,109.21,109.16,109.46,107.99,106.91,106.06,107.44,107.79,108.5,107.79,107.3,106.6,107.59,107.07,107.26,107.06,106.52,105.5,105.98,106.53,107.23,106.81,106.51,106.92,107.35,107.35,108.83,109.37,109.7,109.8,109.46,109.81,109.95,109.77,110.21,110.27,110.15,110.11,110.69,110.96,111.93,112.17,112.27,111.93,112.51,112.19,112.42,112.05,112.32,112.26,112.23,112.29,112.33,112.7,112.15,112.25,112.37,112.42,111.82,113.25,113.72,114.03,114.39,115.12,114.85,114.89,114.65,113.92,113.8,112.48,111.9,111.3,110.73,110.4,110.99,110.45,110.89,111.45,110.93,111.22,111.51,110.97,111.58,111.78,111.15,109.83,111.35,111.17,110.89,111.25,111.82,111.54,112.1,111.52,110.73,110.86,112.38,111.54,110.62,111.18,110.64,110.64,110.64,110.54,109.73,109.1,109.1,109.28,111.12,112.33,112.6,112.8,112.4,111.94,112.48,112.46,112.78,112.49,112.74,113.62,114.12,114.34,113.44,113.03,113.57,113.43,112.3,112.38,111.38,109.7,108.32,105.7,107.56,105.16,103.56,104.87,104.02,104.92,105.54,106.7,106.11,106.95,106.8,106.86,107.15,107.83,107.67,107.08,105.84,103.52,104.47,104.55,105.16,106.28,106.5,106.78,105.78,105.58,106.3,107.03,105.7,106.24,105.89,104.25,102.69,102.09,103.28,103.72,104.66,104.66,104.66,104.21,104.01,106.8,106.11,106.32,107.07,106.48,107.23,107.36,107.14,108.29,108.69,108.56,108.8,109.38,109.31,108.54,109.16,109.56,110.11,110.11,110.65,109.88,110.55,110.97,110.78,111.15,111.15,111.02,111.02,110.98,110.93,111.85,111.27,111.27,111.69,110.28,109.65,109.45,108.44,106.74,107.15,106.07,107.53,108.03,107.63,107.76,107.72,107.34,108.36,108.22,108.34,109.82,109.13,107.94,106.96,107.1,105.97,107.16,104.9,104.89,105.77,104.79,105.73,105,106.06,106.24,107.14,107.37,107.74,108.15,106.56,107.28,107.56,107.39,107.65,108.51,108.09,107.73,107.55,108.46,107.99,109.26,109.82,109.36,109.77,109.77,108.02,108.43,108.46,109.11,108.78,108.79,106.68,106.16,106.16,104.59,105.16,105.02,105.67,106.23,106.49,106.46,106.72,107.61,107.34,107.61,106.83,105.64,105.71,104.6,103.24,102.62,102.54,103.04,103.11,103.58,103.8,104.14,104.18,104.57,104.88,105.96,106.82,106.19,106.48,106.89,107.41,105.84,106.3,105.52,106.03,105.09,104.17,103.05,103.43,101.72,99.92,99.46,99.96,101.42,100.98,100,99.97,99.33,97.8,97.47,98.53,97.61,98.23,97.99,99.56,99.77,100.08,100.18,99.87,101.07,100.81,100.55,99.45,100.41,99.8,99.33,99.04,98.4,97.02,98.2,97.35,97.68,98.79,98.59,98.65,98.83,98.8,100.1,99.3,98.09,94.84,95.23,93.94,95.13,96.77,96.9,96.29,95.39,94.66,95.01,93.41,93.43,93.43,93.43,93.43,91.46,92.99,92.99,92.99,92,94.71,94.46,95.12,95.6,95.77,95.59,95.13,95.53,95.81,95.57,97.61,97.3,96.92,96.9,97.34,98.49,97.68,98.19,98.44,98.37,98.74,98.55,100.1,100.03,98.1,97.63,98.56,99.35,99.71,99.1,100.92,101.03,100.86,101.49,101.62,101.83,102.13,102.42,102.21,102.69,103.13,103.28,103.6,103.52,103.02,102.24,102.89,102.87,103.48,104.06,105.43,105.49,106.14,105,104.85,102.93,102.76,103.36,103.44,103.38,104.36,105.41,105.73,106.97,107.17,107.34,107.05,106.4,106.63,106.96,107.35,107.43,107.84,108.28,108.95,108.95,108.95,109.1,109.06,108.72,108.99,109.04,109.43,109.43,108.63,109.05,107.82,105.9,106.4,104.33,104.65,103.4,104.75,105.42,107.06,106.66,104.92,105.44,105.45,103.6,104.33,104.74,104.27,102.68,102.68,102.14,102.76,103.79,103.99,103.94,105.19,105.19,105.9,105.45,105.57,105.21,105.34,107.51,107.57,107.98,107.95,107.59,107.24,107.2,107.18,108.16,108.9,109.22,110.24,110.35,109.85,109.72,109.28,109.02,108.87,108.9,109.05,109.64,109.03,108.44,108.36,108.66,110,110,109.29,109.74,109.71,107.82,107.94,107.94,105.12,103.09,102.49,103.06,105.1,103.8,103.58,104.53,102.4,102.21,103.65,104.9,104.31,105.7,105.04,103.82,104.27,104.94,104.78,106.22,106.7,106.88,106.51,107.45,108.5,108.83,108.82,108.94,109.5,110.19,110.54,109.55,109.64,109.85,110.62,111.2,110.13,109.97,109.38,109.98,110.4,111.14,109.54,106.28,106.4,107.32,108.08,106.88,107.8,108.79,111.15,110.73,112.05,112.07,111.74,111.45,112.09,112.24,112.3,112.76,112.86,112.89,112.78,112.72,112.23,112.83,114.12,114.47,114.85,115.41,115.19,115.1,115.58,115.19,114.86,115.56,115.36,115.1,114.7,114.57,114.81,115.44,115.38,115.6,115.34,115.31,112.92,112.43,113.96,113.59,114.96,114.34,114.32,114.81,115.4,116.17,117.47,116.61,116.42,116.42,117.59,117.59,117.59,117.59,117.59,117.76,116.71,116.71,116.71,117.49,116.84,117.05,117.46,118.19,117.99,117.68,117.53,117.35,117.51,118.57,118.29,117.98,117.38,116.35,117.67,114.51,115.8,116.34,114.92,113.36,114,116.21,117.63,118.49,118.27,118.1,119.12,120.01,119.77,119.59,119.98,119.45,120.35,119.03,118.33,113.58,111.23,111.39,107.6,103.67,103.96,104.99,106.5,104.73,100.63,92.13,90.61,90.47,79.25,80.52,76.29,78.79,74.29,76.41,79.35,77.39,84.54,87.19,88.67,84.96,86.11,86.77,83.45,83.71,82.92,87.06,88.98,88.78,90.07,90.07,90.07,90.85,87.44,87.57,89.93,90.59,86.91,88.27,88.81,87.46,89.74,91.29,93.29,91.16,91.16,87.69,89.54,88.54,89.69,90.55,89.79,89.8,87.51,85.94,86.27,90.66,90.37,91.61,91.61,90.46,92.52,93.38,95,96.35,94.97,94.97,98.36,101.8,101.56,105.37,104.81,103.39,102.55,97.91,98.2,97.66,100.96,101.73,101.19,101.79,100.93,102.71,99.51,100.22,99.77,100.63,100.7,100.52,103.37,102.57,104.31,103.42,102.32,101.54,102.63,104.31,103.42,105.18,104.78,104.79,105.5,106.03,104.95,104.98,103.09,102.84,102.86,102.75,99.89,98.84,101.14,101.33,101.76,100.89,101.27,101.49,103.75,104.72,104.08,102.91,102.93,102.43,103.3,101.94,101.5,103.74,103.67,104.52,103.72,103.23,101.89,102.05,103.93,102.88,101.52,103.19,101.73,103.52,103.15,103.24,103.27,103.75,103.96,103.26,102.24,98.42,98.52,99.02,98.38,97.68,100.36,100.08,99.44,99.45,99.35,100.26,100.67,100.68,101.37,101.91,102.69,102.1,101.92,99.41,101.05,100.96,100.5,99.03,98.75,99.6,96.69,95.61,92.27,92.16,92.11,94.02,96.48,98.42,100.12,99.76,106.11,107.19,107.96,106.74,106.86,107.92,107.99,108.42,107.48,107.97,107.83,109.22,109.35,109.32,109.84,108.74,109.76,109.64,109.51,110.2,109.91,109.78,109.88,109.67,108.54,109.1,109.65,110.32,110.87,110.4,107.38,108.9,110.2,110.2,110.2,111.32,111.51,111.21,111.21,110.98,110.47,112.43,112.79,113.49,112.73,112.47,112.6,113.38,112.08,112.17,111.95,112.84,112.66,112.16,110.63,111.87,110.11,110.75,108.4,109.94,111.79,112.39,113.4,113.83,114.13,113.99,113.6,114.32,115.07,116.27,116.03,115.2,114.61,115.62,115.2,114.86,115.39,114.75,113.22,115.41,115.44,115.6,115.35,114.26,117.17,117.88,118.94,119.74,119.36,119.25,119.9,119.87,120.42,119.47,119.37,119.16,119.33,119.33,120.39,120.9,122.25,122.03,122.86,122.86,122.86,123.62,123.2,123.85,123.89,123.36,123.52,123.81,124.34,125.57,125.16,122.69,123.81,125.01,124.96,125.19,124.92,125.01,124.45,123.76,124.55,122.2,124.63,124.53,125.61,125.27,122.86,122.91,122.91,125.09,124.76,124.71,122.57,124.54,125.35,125.35,125.67,125.53,125.77,126.74,125.77,126.78,127.3,127.01,127.33,127.58,127.53,127.56,127.54,128.49,128.68,129.01,129.27,129.47,127.14,128.04,128.38,126.91,128.36,128.3,127.34,127.89,126.55,127,127.17,127.26,126.18,126.99,124.28,126.66,127.45,127.49,127.64,126.3,125.66,122.32,123.18,125.37,126.38,127.94,127.74,126.56,127.75,128.18,127.32,128.18,128.22,129.06,129.56,129.98,130.06,130.39,130.97,131.59,131.7,130.85,130.66,130.44,128.43,129.14,130.04,130.09,130.18,129.83,130.49,130.73,130.66,131.62,131.77,130.83,132.21,131.55,130.06,130.06,129.85,130.45,130.51,129.09,129.83,128.62,125.9,127.58,129.22,130.61,129.48,129.7,126.38,127.04,126.04,125.64,124.43,126.58,124.94,127.61,126.83,126.8,126.26,127.14,129.19,130.24,129.26,129.74,129.9,129.39,130.42,130.41,131.52,131.42,131.83,132.35,133.28,133.77,134.18,134.92,135.85,135.52,135.27,135.41,135.69,136.07,136.57,137.05,137.02,136.49,135.64,135.09,133.38,133.15,133.67,127.33,127.95,126.51,130.12,127.91,127.04,128.81,133.14,131.8,131.03,130.75,130.24,129.04,129.52,130.83,129.57,127.88,129.99,131.3,132.82,132.82,133.51,134.26,133.41,134.07,134.07,134.88,135.99,136.75,134.66,134.07,132,133.31,134.4,134.38,133.02,133.95,132.57,132.9,133.87,131.69,126.24,126.98,129.67,130.3,128.81,129.98,131.53,131.46,128.94,127.24,128.3,128.57,130.9,130.68,129.38,126.55,129.02,128.82,128.07,126.86,124.1,124.09,123.72,119.23,123.63,122.19,117.25,118.96,116.5,110.72,109.36,109.14,117.26,113.69,114.79,116.48,116.39,121.11,120.97,121.51,120.86,122.24,120.47,120.29,120.43,121.03,124.61,123.27,121.51,122.01,123.02,121.99,119.09,118.38,120.13,119.55,119.3,119.19,119.83,119.83,119.83,119.27,121.33,122.3,119.56,117,115.87,116.28,117.6,118.41,116.21,117.11,115.98,115.1,113,109.81,110.68,113.58,112.51,115.31,114.75,116.5,114.92,113.13,113.87,115.46,113.57,114.49,114.49,118.59,119.61,117.98,117.06,118.17,117.81,117.81,118.53,117.97,115.96,112.06,109.05,108.2,109.98,106.73,107.06,108.04,108.79,107.88,106.99,110.01,110.19,110.51,109.42,107.57,107.37,107.49,104.61,106.54,108.62,109.18,108.09,108.57,107.54,105.76,108.27,109.35,111.7,111.63,111.98,111.98,112.22,111.32,112.33,113.72,115.46,115.46,114.72,116.22,116.9,115.99,116.99,115.68,116.74,116.98,117.59,117.99,118.48,116.95,117.61,116.15,113.9,113.73,114.19,114.41,112.2,111.17,110.9,109.51,107.63,110.36,108.67,108.98,109.04,109.36,111.16,113.54,111.66,111.08,110.28,108.99,108.96,107.95,108.72,106.71,104.26,104.07,103.64,103.85,102.1,103.32,104.06,108.49,107.35,106.9,105.1,104.52,104.01,103.73,104.69,105.29,107.16,107.85,108.08,108.75,108.25,109.84,111.64,112.26,112.23,112.5,112.64,113.68,112.78,111.88,114.84,115.48,116.43,116.08,119.77,120.45,121.04,121.9,120.89,120.76,122.2,121.72,122.36,122.88,123.36,123.37,122.54,122.5,123.45,124.06,123.86,123.19,122.65,122.08,122.09,122.76,122.11,124.13,123.77,119.43,118.44,118.67,118.39,120.56,119.04,118.85,118.85,119.34,118.59,119.88,118.12,118.12,120.88,123.73,123.28,125.1,126.68,126.33,127.65,128.49,129.24,129.43,129.97,129.97,127.48,128.28,129.24,129.31,129.16,129.96,130.09,129.48,129.63,129.88,132.05,132.58,130.94,131.06,131.06,132.33,130.71,132.06,131.98,133.26,133.8,133.1,132.99,132.34,132.11,132.58,130.11,132.27,131.97,131.26,132.04,133.72,134.31,133.23,133.53,133.45,131.69,127.55,130.13,125.63,128.19,126.57,128.26,130.2,130.64,130.99,128.61,129.67,129.78,131.75,133.43,134.35,134.23,134.36,133.83,134.18,134.18,134.18,134.92,134.94,135.85,136.71,135.99,136.81,136.8,136.53,137.27,137.05,136.31,135.37,135.69,135.73,135.73,133.72,134.2,133.48,135.14,135.4,134.6,134.1,134.19,134.44,134.4,134.37,134.61,134.61,136.85,136.55,135.2,132.76,132.94,135.05,135.05,133.62,131.33,132.57,134.62,133.67,133.74,133.63,133.81,133.57,134.4,135.37,136.25,135.91,136.84,135.83,135.23,134.59,134.02,133,133.28,134.05,135.28,135.59,136.97,136.94,136.72,135.46,131.49,131.91,132.53,133.47,135.77,136.74,137,135.65,136.06,135.82,136.18,136.73,136.47,136.73,135.32,138.48,139.07,139.22,139.22,135.02,134.03,134.91,135.05,133.54,134.42,136.5,134.55,134.83,133.53,133.4,131.64,131.17,131.55,132.65,132.85,131.77,131.9,133.69,134.71,134.36,133.8,133.34,133.26,132.92,131.96,131.43,131.93,132.46,132.09,131.5,133.25,133.73,132.2,132.1,133.14,131.16,130.99,129.76,128.57,128.64,129.57,129.98,128.83,127.52,127.65,127.65,129.04,128.05,130.93,130.8,130.72,128.78,129.21,129.29,127.84,127.36,125.31,125.84,126.58,126.83,126.08,124.99,125.43,126.45,127.4,129.83,129.98,129.48,129.32,130.1,131.68,130.69,131.77,133.63,134.37,133.96,135.15,135.21,134.88,135.5,135.79,136.13,135.58,135.38,136.08,136.45,137.57,137.46,138.64,139.59,139.3,140.84,141.36,141.25,141.05,141.33,141.65,140.77,141.21,141.17,140.89,140.78,140.78,140.78,141,140.56,140.79,140.79,138.5,139.3,138.98,139.66,139.09,139.15,138.32,139.49,138.7,138.45,137.09,138.65,138.52,139.5,139.05,142.11,142.67,144.33,144.45,145.18,144.73,144.43,144.92,144.95,146.06,145.68,146.68,146.83,147.78,146.01,146.63,147.68,148.38,148.3,148.22,148.68,151.18,151.71,151.45,152.12,152.06,151.87,152.41,152.97,152.35,153.05,154.88,154.47,153.51,155.16,155.7,155.47,155.25,155.14,155.93,155.69,157.31,156.65,157.06,157.68,158.23,158.28,158.28,158.28,156.99,157.84,157.88,156.14,157.11,155.4,155.71,154.64,154.28,155.2,153.1,153.01,153.71,153.13,153.71,155.93,155.37,153.78,155.89,155.09,153.23,153.23,152.27,153.24,154.34,156.18,156.87,156.87,158.33,158.14,158.18,158.82,157.94,157.68,157.68,157.14,156.46,156.85,156.78,157.52,156.63,154.53,155.13,155.17,155.79,154.23,156.79,157.83,157.28,156.19,154.59,156.75,153.67,150.67,151.96,153.05,152.11,154.05,152.79,154.15,153.69,153.06,152.65,152.38,153.5,152.76,154.62,155.29,155.04,154.74,152.68,154.4,154.94,157.02,155.15,154.06,152.3,151.64,150.3,152.49,153.09,151.38,149.8,151.4,149.93,150.73,151.72,151.72,144.43,142.34,142.45,145.35,145.37,145.57,145.46,146.18,147.2,149.7,150.71,151.68,151.25,152.11,152.1,152.85,152.46,152.53,152.97,154.63,154.37,154.84,152.96,150.95,149.92,147.52,148.79,147.81,148.32,149.89,150.82,150.31,151.35,150.55,153.92,151.68,152.12,153.83,153.09,156.7,157.78,155.69,154.25,154.54,153.23,154.28,154.74,154.09,155.14,154.76,155.8,156.96,154.02,152.84,154.04,155.25,153.85,153.79,153.27,153.67,153.91,154.74,154.12,152.12,150.31,151.87,151.08,151.64,149.47,151.07,149.54,151.14,147.73,147.6,150.5,149.29,149.15,147.93,147.26,148.08,149.11,149.45,148.27,147.37,148.17,149.59,150.91,151.9,153.16,154.17,154.99,155.23,154.18,154.41,154.61,154.68,154.03,153.89,154.35,151.91,151.39,151.1,151.1,151.1,151.1,152.53,151.61,151.61,151.61,151.68,155.26,156.05,155.57,156.24,154.97,154.25,155.07,156.69,159.01,160.3,160.8,160.85,162.09,162.45,162.51,161.55,161.77,162.86,164.47,164.61,162.47,163.92,164.12,166.78,165.81,166.84,167.85,168.31,171.26,171.04,171.87,172.3,170.04,170.03,170.47,169.81,169.63,172.12,170.39,170.11,172.52,167.74,170.91,171.89,170.26,167.73,165.33,166.87,165.91,168.26,169.55,170.78,171.48,169.72,168.88,168.63,170.47,168.5,167.55,166,163.41,165.65,165.14,159.21,151.89,144.98,148.63,143.92,150.04,149.06,152.92,154.76,154.64,153.67,153.67,153.67,154.48,158.75,159.26,160.48,160.99,160.72,160.67,160.67,164.56,164.49,163.88,162.85,164.68,165.32,167.9,168.64,168.24,168.51,168.99,168.98,169.84,169.83,168.9,165.84,167.99,168.62,167.46,167.46,167.09,166.75,167.38,168.3,168.46,169.07,169.07,168.61,167.92,166.91,164.72,166.25,164.67,163.99,161.82,162.95,162.59,164.93,163.53,163.28,165.82,165.12,164.47,165.6,166.36,164.67,166.31,167.26,169.56,169.33,167.62,167.23,166.71,164.96,167.42,166.87,166.36,164.72,166.4,166.74,166.65,166.19,167.49,167.92,165.64,165.64,163.23,163.45,163.88,166.02,166.51,166.01,166.14,167.77,169.22,169.65,169.21,170.73,170.39,170.07,170.88,169.5,167.63,167.92,168.03,166.63,167.11,164.74,165.8,166.48,165.59,166.98,167.16,166.94,167.72,167.85,169.39,167.27,167.19,169.9,169.95,169.44,170.39,170.14,169.53,171.24,171.46,172.18,173.78,175.79,175.97,175.26,174.79,175.91,175.16,172.22,173.37,172.87,174.52,175.98,174.59,176.88,177.07,175.58,176.49,176.68,177.82,177.61,177.66,177.45,176.29,176.83,176.24,176.51,174.71,173.32,176.37,178.28,180.19,178.81,177.28,175.64,172.33,172.56,173.43,171.72,172.14,173.55,176.09,176.02,176.48,176.46,177.04,177.31,178.04,178.22,178.27,178.05,177.73,179.16,178.12,179.11,178.03,176.9,178.77,179.35,178.84,179.01,179.01,179.01,179.01,179.09,180.47,180.47,180.47,184.44,184.69,184.44,183.84,186.74,187.32,187.75,186.97,188.1,187.73,184.51,183.46,183.17,185.45,185.2,185.5,186.65,184.74,183.45,185.19,187.05,186.67,185.9,184.5,186.77,188.65,188.28,187.93,187.17,186.36,186.16,187.5,190.03,188.67,190.9,190.36,190.45,192.21,191.85,191.13,186.41,179.71,182.8,180.06,178.1,177.01,181.75,180.42,179,177.99,178.69,179.63,178.62,174.79,171.29,173.56,173.78,175.9,173.3,171.43,172.55,173.42,178.49,177.25,177.25,177.25,175.4,184.12,183.59,184.52,183.86,186.33,184.96,184.74,188.61,186.28,184.64,183.9,183.54,183.19,182.47,181.71,181.1,183.13,183.13,179.46,182.76,187.66,185.96,184.06,183.56,180.85,182.49,182.49,181.45,182.11,182.18,186.07,185.58,187.42,187.42,188.81,189.01,188.53,188.39,187.9,190.17,188.48,190.03,188.75,188.76,188.37,187.13,188.59,192.66,193.96,194.83,196.16,196.88,195.94,196.51,193.99,193.5,195.15,193.71,194.03,197.03,195.61,198.04,199.67,199.21,196.78,193.2,195.67,195.22,195.25,195.54,195.09,195.65,194,193.9,195.71,196.69,193.36,195.56,195.6,195.83,194.56,197.54,197.96,200.1,201.97,201.67,202.46,203.13,203.49,203.98,203.44,203.8,203.62,203.33,201.39,200.66,199.96,201.21,200.76,201,201.47,200.04,201.94,199.9,198.3,198.09,198.73,199.05,199.4,199.68,196.52,195.19,196.94,194.92,194.18,195.11,196.87,194.17,196.72,196.93,196.15,195.3,196.24,196.2,196.79,195.19,192.28,194.24,194.36,195.29,192.43,190.76,192.21,193.08,192.02,192.74,192.06,193.18,191.33,190.6,193.28,189.53,188.94,190.44,191.94,192.04,193.26,190.9,192.3,191.32,195.09,194.03,192.12,195.86,197.02,199.06,199.24,198.86,197.66,193.42,191.62,190.36,185.01,189.14,186.93,183.53,187.28,189.59,189.68,191.09,193.37,193.7,193.09,192.68,192.23,193.36,190.58,189.16,190.05],"HSCEI":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,97.66,97.57,96.61,95.64,96.14,94.79,94.6,94.6,94.6,95.82,95.95,96.79,96.79,97.46,97.27,98.89,99.02,98.93,99.57,100.29,100.17,100.84,99.59,99.96,101,100.89,100.1,100.21,100.55,100.37,101.53,101.01,101.01,101.01,100.52,99.9,99.76,101.38,101.44,102.57,103.8,104.32,105.68,105.65,107.52,107.72,106.74,107.62,107.24,108.57,108.4,107.34,106.44,106.1,105.99,105.57,104.52,104.79,105.39,105.92,104.01,103.74,105.69,106.28,105.84,108.45,108.32,109.04,109.66,107.74,108.05,107.95,106.76,107.42,107.54,106.69,105.85,106.27,106.27,106.79,105.88,105.85,105.64,104.74,105.17,105.13,105.13,105.13,103.48,102.86,103.61,103.54,104.14,105.83,106.3,105.72,105.29,105.29,104.82,104.82,103.93,102.27,102.85,104.36,105.37,105.68,105.94,107.67,107.5,106.97,105.82,105.78,106.88,107.1,107.05,108.92,109,109.41,109.41,109.24,109.41,109.89,109.18,109.27,109.33,109.72,109.13,108.03,108.44,108.33,106.59,106.99,108.39,107.85,107.08,107.18,107.46,108.49,108.16,107.23,107.48,106.79,107.28,106.18,106.95,106.6,105.62,105.24,107.32,108.36,110.01,110.53,111.1,110.81,111.89,111.75,111.14,111.49,111.09,111.59,111.87,110.82,111.56,113.58,113.9,113.35,113.36,113.89,114.15,112.94,111.09,108.93,110.31,110.63,111.45,111.28,110.17,110.77,112.87,112.87,113.86,116.3,116.85,116.38,117.19,116.37,116.27,115.21,115.3,114.66,114.35,114.87,115.61,115.82,115.26,114.37,114.03,115.35,114.63,115.12,115.37,114.45,112.43,113,113.7,112.04,112.4,112.4,116.48,117.42,117.42,118.06,117.3,117.64,117.57,118.49,118.69,119.54,119.19,119.74,117.01,119.08,118.39,117.51,118.41,117.93,119.96,119.13,118.56,119.89,119.49,119.54,118.74,119.98,119.27,121,121.01,120.38,119.53,117.58,118.83,119.6,118.88,122.34,123.21,120.92,122.69,121.29,120.6,120.01,118.23,117.96,118.67,118.32,115.01,114.88,116.31,117.78,116.55,118.69,118.81,117.1,117.61,118.91,118.54,119.48,120.06,120.06,120.06,119.69,120.38,120.64,124.34,124.55,125.73,125.81,126.06,126.27,126.61,126.68,128.46,128.48,131.74,132.58,134.91,135.79,136.04,138.99,140.33,137.93,141.39,140.73,137.95,139.72,138.41,139.49,138.88,130.71,128.1,127.55,122.62,122.61,123.68,126.32,129.15,129.15,129.15,127.72,130.71,129.08,131.21,132.23,130.29,127.57,128.05,125.73,123.55,126.84,125.49,127.08,128.08,130.82,131.33,130.69,131.05,130.57,130.44,129.79,129.01,128.04,124.95,125.67,126.74,123.64,123.62,123.62,123.62,125.04,122.16,122.16,123.3,124.39,126.97,126.98,126.61,126.32,123.72,122.61,123.49,126.1,124.19,123.63,126.16,124.6,123.11,124.32,127.05,127.05,125.63,123.83,122.51,123.29,125.12,125.54,126.04,127.19,129.24,128.17,128.17,126.5,127.29,127.23,127.23,124.57,125.21,124.12,124.82,123.21,121.25,123.41,123.84,126.2,126.3,126.55,127.83,125.34,125.41,125.76,124,123.13,122.3,122.3,118.41,118.54,117.09,116.83,115.48,114.56,112.09,111.97,114.08,114.08,112.01,110.37,109.29,109.44,110.94,111.53,109.81,110.78,110.72,110.28,109.12,108.99,108.42,110.06,110.56,113.06,114.09,113.55,113.82,113.81,113.58,113.05,110.58,110.18,110.26,111.95,112.31,113.54,112.74,110.92,110.7,108.54,107.97,108.32,109.54,110.63,111.79,111.42,111.06,113.84,114.34,114.19,113,112.05,111.41,112.2,109.68,108.99,108.79,107.49,106.46,105.49,108.21,108.95,107.79,108.77,110.67,111.19,113.61,111.55,111.55,113.18,112.7,113.51,113.51,110.8,111.13,108.67,108.49,107.08,107.36,107.59,103.98,106.11,104.51,105.07,105.07,104.44,105.32,108.08,105.45,105.36,104.85,103.63,103.16,103.02,104.46,105.91,110.11,108.64,109.55,109.64,110.28,107.47,107.56,107.96,107.2,108.75,109.04,109.54,107.83,108.04,107.63,107.03,108.4,108.34,109.57,109.05,109.43,112.12,112.38,110.83,107.98,106.83,105.84,105.55,107.33,108.76,106.73,106.65,105.4,105.04,103.96,104.07,103.68,103.68,103.68,102.94,102.95,104.31,101.31,101.33,103.33,104.3,104.41,106.72,107.09,107.71,106.04,108.21,108.75,108.3,109.59,110.37,109.35,109.53,110.15,112.03,112.12,111.96,112.27,113.7,113.99,113.71,113.71,113.71,113.71,112.88,113.5,113.79,115.38,115.09,112.68,114.87,114.53,115.69,116.48,117.73,119.83,118.93,118.04,117.12,118.55,119.26,119.33,119.43,118.07,114.95,116.18,118.13,117.51,117.94,118.57,120.28,120.4,119.77,118.94,118.66,115.72,115.72,116.48,116.37,117.24,119.08,118.96,120.6,120.46,120.46,121.51,121.73,121.2,119.7,120.13,119.84,121.79,122.08,121.25,121.25,121.25,120.86,120.17,118.5,118.59,119.91,118.92,118.92,119.07,119.25,115.74,116.02,114.33,111.73,112.62,112.62,110.9,111.31,111.39,110.12,109.55,109.57,109.26,107.16,107.62,107.18,107.32,107.05,107.66,107.02,107.46,106.54,106.58,106.47,106.47,108.46,109.42,108.13,107.89,107.35,107.44,108.26,110.91,112.53,112.52,112.85,110.68,110.92,112.27,112.11,112.11,113.14,112.53,112.44,112.25,110.5,109.73,110.26,111.1,111.15,111.67,111.94,111.76,111.11,112.4,110.96,111.37,111.88,112.61,111.82,111.07,111.46,109.99,109.43,106.62,103.87,103.15,102.96,103.46,102.96,103.01,101.45,101.65,102.03,102.66,104.15,104.4,104.85,104.29,105.03,103.17,102.99,102.83,102.95,103.88,104.09,103.4,106,106.99,107.46,107.33,107.18,108.85,109.13,110.11,109.5,108.2,107.96,107,106.9,105.99,105.82,104.77,105.21,104.56,105.1,105.1,104.91,105.3,104.55,104.55,105.1,104.77,105.28,107.69,108.26,108.18,108.51,109.09,108.59,108.63,108.46,107.68,108.52,107.83,108.9,108.66,107.96,108.52,109.44,111.41,112.07,111.9,112.67,112.12,109.35,110.15,108.38,107.43,107.4,108.76,110.2,109.41,107.67,108.24,109.51,109.39,109.42,108.82,106.14,106.78,106.69,105.65,106.34,107.22,107.23,107.1,108.2,109.36,111.66,111.05,112.97,113.58,113.18,113.64,113.87,113.7,113.7,113.7,115.33,115.65,115.06,116.63,115.94,115.03,115.38,114.15,116.23,116.09,117.42,116.99,116.37,116.71,117.66,116.75,113.02,115.13,112.84,113.08,113.08,113.08,109.4,106.38,105.51,105.79,107.51,108.12,110.9,110.29,109.77,111.36,112.14,111.63,111.92,112.9,111.32,112.39,112.44,111.18,108.88,109,108.2,109.14,106.14,108.03,108.03,108.4,110.53,107.74,102.87,104.61,103.75,100.2,99.42,95.07,94.95,90.67,88.19,93.95,90.17,94.62,98.18,97.34,97.93,96.87,98.85,96.9,98.15,97.78,99.45,101.45,99.75,101.08,101.08,101.08,101.46,100.19,99.65,101.12,101.22,99.06,99.63,99.98,99.49,101.75,102.86,103.45,103.45,103.45,98.9,99.92,101.05,100.6,101.67,102.93,101.3,101.33,99.8,99.67,100.21,101.83,101.98,101.48,97.12,97.53,98.86,98.57,98.41,98.5,101.32,101.75,102.69,102.7,103.71,103.12,104.28,104.51,102.46,101.3,99.48,101.66,102.1,102.17,102.77,101.78,102.96,102.37,102.37,101.51,100.53,100.54,100.54,103.61,105.53,110.52,109.21,110.74,111.08,108.6,108.96,107.2,107.05,104.41,105.12,106.07,107.62,105.54,106.38,103.86,103.8,104.59,104.93,104.03,103.44,103.37,105.13,105.67,105.11,103.68,102.93,104.61,105.25,105.55,105.77,107,107.41,106.26,104.63,105.21,106.5,106.03,106.12,105.11,104.91,102.94,103.16,103.04,102.41,101.83,100.6,101.28,100.23,99.77,100.48,101.04,101.27,101.44,100.27,101,99.32,98.67,98.48,96.55,95.84,96.67,95.63,96.82,96.82,96.82,97.34,98.25,99.21,99.16,99.09,101.78,101.78,102.21,100.58,102.15,102.8,102.91,103.83,103.91,104.32,104.32,103.06,102.65,102.57,100.56,102.37,103.76,104.05,107.96,108.16,109.55,109.07,108.6,109,108.65,108.99,108.7,109.62,108.75,108.73,109.89,109.34,108.77,110.25,111.17,108.66,109.82,108.94,109.07,109.46,107.9,107.25,108.06,107.31,107.69,107.59,107.14,107.79,108.65,108.01,107.17,106.99,108,107.46,107.46,106.24,107.66,109.86,110.64,110.48,111,112.3,111.24,112.87,113.94,115.57,115.24,116.41,116.63,118.1,120.9,123.11,122.49,120.31,123.23,120.5,120.04,116.77,115.48,118.01,119.6,120.05,119.14,119.11,119.1,119.54,121.68,122.4,122.4,122.4,124.01,125.99,124.06,124.73,122.54,122.7,118.58,120.72,115.88,118,117.05,120.19,116.68,116.34,113.48,113.05,113.94,116.84,115.11,114.81,116.72,117.03,118.18,116.26,116.49,114.48,111.76,110.7,112.98,112.74,113.55,113.04,115.57,115.57,115.57,115.57,114.06,114.46,113.1,112.04,111.79,113.32,112.36,113.61,114.29,114.21,112.18,112.7,114.03,113.14,113.16,113.48,113.84,111.53,110.37,110.92,110.46,110.82,110.23,109.74,107.47,108.76,106.53,107.2,108.22,109.77,109.77,109.65,110.27,109.64,111.19,111.84,111.77,111.2,112.19,113.23,112.83,111.55,111.33,110.74,110.54,110.29,110.41,110.76,110.76,109.92,108.83,109.1,109.69,108.67,107.87,109.97,110.01,112.08,111.92,110.83,109.86,109.86,107.31,105.85,105.81,104.57,101.2,101.85,102.47,104.19,103.7,104.82,104.6,102.6,101.63,101.29,103.1,101.37,96.38,91.48,93.46,97.01,95.13,96.19,96.03,97.04,95.78,95.54,95.96,97.87,98.37,97.52,96.62,95.46,93.32,94.27,91.86,90.07,90.82,93.74,93.51,92.08,92.29,92.68,94.62,95.52,96.24,95.73,96.55,97.55,97.35,94.62,96.71,95.19,93.57,92.07,90.72,92.11,89,89.02,89.02,89.98,88.66,88.44,89.84,90.26,89.91,89.91,87.79,87.73,86.67,89.77,90.41,92.72,91.17,91.17,91.17,92.38,92.43,94.13,95.58,95.54,96.4,96.04,95.4,93.69,93.27,92.33,91.69,91.32,91.25,92.24,90.88,90.6,90.73,91.81,93.22,93.9,93.61,95.05,94.72,93.1,92.42,92,90.95,90.61,90.76,88.36,87.56,86.22,86.81,87.64,87.11,85.25,87.85,87.81,89.2,88.38,88.1,86.73,85.95,86.02,84.67,82.86,83.88,84.43,84.53,84.5,84.5,84.43,83.44,83.42,84.86,84.37,84.28,82.58,83.13,84.8,86.19,86.22,88.74,88.63,88.14,87.2,87.05,86.97,90.27,90.53,89.2,87.61,87.7,85.42,84.59,86.03,86.03,86.03,86.03,88.44,88.5,87.71,89.87,90.56,90.5,88.79,87.86,89.42,89.75,87.96,87.12,85.21,85.69,82.74,82.34,82.67,82.97,81.48,81.39,79.2,76.37,74.57,74.07,74.75,72.74,67.54,63.09,70.98,76.32,75.89,74.64,77.67,78.66,77.56,75.04,76.2,77.4,78.4,77.54,77.65,80.06,80.06,78.39,77.22,77.17,74.27,74.84,75.36,76.09,76.09,76.09,73.85,73.13,71.73,71.83,68.87,69.52,69.91,71.28,75.2,75.2,74.87,73.54,73.33,70.16,70.16,68.6,69.75,67.94,70.13,70.33,72.91,73.04,71.08,73.37,72.35,70.92,71.07,70.85,72.97,74.75,76.41,75.68,74.88,74.88,77.27,76.94,79.12,78.37,78.4,75.63,75.56,76.79,74.79,75.91,76.24,77.78,75.57,76.89,78.6,80.54,81.33,79.28,78.99,78.99,78.79,78.74,77.74,77.67,77.8,75.43,74.09,73.62,73.42,71.69,73.86,73.12,73.96,73.14,73.22,72.91,74.03,73.06,72.97,70.94,70.85,69.05,69.41,70.88,71.11,70.28,70,68.45,70.3,70.65,70.21,69.32,69.6,69.03,69.23,68.98,68.5,67.64,70.56,71.31,70.8,70.47,70.73,69.46,68.74,67.77,67.54,67.1,66.31,68.29,68.29,68.34,66.67,67.06,66.15,65.3,65.99,64.57,63.83,63,63.24,63.37,61.39,60.91,60.93,60.34,60.34,64.13,63.73,62.59,60.59,59.03,58.65,57.29,58,58.04,59.31,57.67,56.79,56.84,52.69,53.37,53.75,54.02,51.81,50.88,53.67,55.17,53.27,56.49,58.07,57.72,57.02,55.81,60.45,61.61,64.59,64.14,63.26,63.11,61.84,60.8,61.25,61.74,61.52,60.5,64.26,65.67,65.78,65.62,69.09,68.54,66.28,68.69,70.41,68.29,68.56,69.05,67.91,68.36,68.05,66.68,66.97,69.2,68.44,68.44,68.44,69.78,68.98,69.08,69.08,70.41,72.79,73.9,73.6,75.07,74.84,75.32,75.33,76.15,75.73,75.35,75.63,75.34,77.1,77.1,77.1,77.1,79.4,80.09,77.23,76.5,77.89,77.33,76.11,74.07,74.51,74.07,75.35,73.42,73.61,73.26,72.31,73.05,72.03,72.78,71.35,70.4,70.68,69.06,68.72,67.81,71.24,70.65,71.5,71.48,71.22,69.31,68.51,66.41,67.9,66.34,67.58,66.79,68.16,66.66,67.48,68.41,70.43,70.01,68.5,69.34,70.87,71.32,71.8,71.51,70.84,70.84,71.03,71.03,71.03,71.61,70.74,70.84,71.24,72.7,72.15,70.98,71.04,69.69,69.37,68.01,68.56,68.77,69.05,69.05,68.82,67.89,69.22,70.04,71.07,69.39,68.86,68.98,68.65,69.85,69.95,68.38,69.19,67.94,68.96,68.03,66.74,65.25,65.25,64.4,64.74,63.5,63.36,66.23,66.6,66.76,67.39,67.38,67.89,67.85,68.19,67.76,69.78,70.4,69.82,68.56,67.03,67.03,65.88,65.65,67.02,67.19,66.21,66.19,67.9,68.14,66.86,64.58,63.87,64.24,64.86,65.71,67.42,67.57,67.57,65.94,65.75,65.57,66.09,64.61,68.04,67.47,68.73,70.15,71.08,70.62,68.71,68.54,69.36,69.38,67.87,68.13,68.29,67.39,66.18,65.59,64.63,64.83,63.33,62.13,62.82,63.02,64.58,63.62,64.35,65.8,65.49,65.24,65.24,67.31,65.9,65.98,65.06,65.06,64.89,64.5,64.24,64.65,65.01,63.98,64.24,63.69,62.84,64.52,63.16,62.13,62.54,61.72,63.34,63.34,61.29,60.61,60.66,61.55,61.8,62.36,63.19,64.57,63.01,62.33,62.77,62.6,61.04,60.49,60.49,59.75,60.31,60.37,61.6,61.41,60.39,60.37,60.9,62.36,63.69,62.71,62.23,62.13,60.79,61.7,61.45,63.92,63.02,61.55,62.88,62.61,62.59,63.58,62.24,62.08,61.37,59.95,60.35,59.36,58.76,57.79,58.35,57.86,57.68,57,57.84,57.19,57.42,58.73,58.05,57.62,57.83,57.9,56.55,56.55,56.55,57.73,59.39,59.43,58.44,57.99,58.2,57.77,56.47,56.15,55.85,56.61,56.48,56.11,55.05,52.88,53.29,52.82,51.53,52.97,55.15,56.34,55.23,55.73,54.35,53.51,53.82,53.77,53.75,56.39,55.86,55.22,54.67,54.67,54.67,55.49,55.75,57.27,56.51,56.86,58.14,59.33,59.4,58.97,59.83,58.61,58.5,59.02,58.86,57.31,58.45,57.84,58.28,59.23,61.3,61.12,60.86,59.97,60.25,59.55,59.8,60.84,59.32,59.29,60.02,59.02,59.87,59.87,59.87,61.41,60.53,60.53,60.41,60.47,60.74,61.99,61.86,60.58,60.34,59.18,59.24,59.8,59.21,60.08,61.35,62.85,63.06,64.6,64.73,64.64,64.64,66.32,67.46,67.71,67.24,66.52,67.59,69.22,69.66,69.46,69.46,70.79,71.45,71.76,70.27,70.24,69.05,68.05,68.91,68.89,67.56,66.59,65.86,67.3,67.53,67.41,67.54,67.07,67.07,66.47,65.52,66.16,65.68,65.66,65.61,67.87,67.55,66.35,66.36,66.6,66.73,65.16,65.24,65.24,65.68,66.51,66.67,65.75,64.75,64.66,64.4,65.65,67.3,66.16,65.08,64.88,64.98,63.52,64.43,63.82,63.28,61.99,61.93,62.65,61.68,62.92,62.71,61.56,60.55,60.3,61.13,61.21,62,62.12,62.33,62.08,62.18,63.48,64.14,63.83,63.28,64.13,64.08,64.69,64.97,64.14,64.36,65.23,64,63.91,63.2,62.9,62.9,61.85,62.09,61.64,62,62.55,62.75,63.63,63.63,64.96,65.75,65.83,69.18,69.7,73.01,75.21,77.37,77.37,82.85,81.54,84.03,85.83,77.1,75.89,78.51,78.51,78.09,74.98,74.88,73.97,76.98,75.63,75.86,77.05,75.82,76.09,76.15,76.42,75.07,74.84,75.65,75.91,77.85,75.86,77.75,76.87,75.78,73.43,73.47,71.84,71.91,72.71,72.97,73.06,72.48,70.96,70.7,70.59,72.4,71.34,71.57,72.21,72.86,72.99,72.26,73.53,75.84,75.27,74.69,75.83,74.04,73.49,73.21,73.98,73.69,73.6,74.32,75.25,75.25,75.25,75.27,75.01,75.11,73.05,73.76,73.52,72.63,72.02,71.9,71.07,70.51,71.99,72.24,73.14,73.24,74.55,75.43,73.94,73.81,75.34,76.06,76.06,76.06,76.06,76.06,76.08,78.75,77.95,79.23,80.2,81.87,80.8,83.02,82.45,85.84,85.76,87.32,87.19,85.75,89.29,88.8,87.56,90.59,89.99,86.72,86.75,86.21,88.92,92.09,91.84,89.89,90.2,89.45,89.02,91.47,91.99,94.56,94.41,92.21,90.07,91.19,88.77,89.16,89.4,88.67,87.74,87.96,87.9,86.75,86.75,74.83,76.56,77.64,79.01,80.38,82.07,82.25,80.15,81.37,81.37,81.37,81.91,83.62,83.01,83.25,83.25,83.12,83.21,83.21,84.8,84.8,85.12,84.92,85.52,85.6,88.18,86.4,88.53,87.67,87.25,87.17,88.49,89.23,88.17,88.44,86.93,87.26,87,88.19,86.87,86.12,87.78,88.36,89.48,88.91,90.46,90.33,91.34,89.94,89.17,89.94,89.58,88.54,86.66,87.85,88.58,90.26,91.28,90.7,90.28,89.41,89.41,89.89,89.1,88.7,88.69,89.72,88.58,89.31,89.51,89.97,91.46,91.3,91.21,92.59,93.14,93.5,95.21,95.38,94.28,94.55,94.23,93.12,91.52,90.71,91.63,92.22,92.03,92.54,91.65,91.57,91.87,94.27,94.05,93.13,93.07,92.79,92.86,92.46,93.55,95.28,94.26,92.93,91.87,92.19,93.98,93.84,93.24,92.08,93.31,93.98,95.22,96.11,95.41,96.48,96.69,96.71,98.87,97.43,97.59,96.54,95.72,97.29,97.3,95.85,97.4,98.45,98.45,100.19,99.51,98.63,98.63,98.12,98.19,96.42,95.02,93.54,95.31,95.4,92.85,95.12,95.84,95.03,95.82,96.47,97.54,96.6,96.6,96.3,94.46,95.39,94.51,94.41,96.39,95.48,97.29,97.48,98.28,98.9,96.82,96.11,94.53,94.28,94.2,91.9,93.54,94.36,94.4,94.42,94.07,94.51,94.61,93.02,93.82,94.77,93.59,92.07,92.26,92.05,93.54,91.88,90.23,91.11,91.09,91.71,92.1,91.84,91.85,91.85,91.85,91.61,92.63,91.84,94.47,94.25,95.24,94.15,93.13,93.22,94.99,95.67,95.98,95.47,95,94.11,93.7,93.99,93.9,94.38,94.24,95.25,98,98.42,95.99,93.55,93.27,93.22,93.69,93.05,94.46,95.23,95.49,94.53,93.06,93.45,93.45,93.45,93.45,92.31,94.76,92.81,93.08,90.81,91.28,89.65,88.69,87.41,87.07,88.89,88.41,89.74,89.68,89.63,89.34,90.83,90.94,91.03,89.59,88.34,85.59,87.57,88.43,86.44,87.1,86.53,86.28,87.62,87.13,87.13,87.13,87.13,89.4,88.73,89.17,88.62,89.34,89.82,91.75,91.13,91.68,92.14,90.68,89.97,90.41,90.21,89.07,90.72,89.45,89.45,90.4,89.95,90.67,91.9,91.58,91.53,91.51,91.45,91.27,89.54,88.58,89.02,88.66,87.32,88.1,88.1,88.37,87.19,86.18,86.81,87.65,90.28,88.57,87.59,86.92,85.94,85.77,85.71,84.66,86.28,86.29,84.9,83.91,82.18,82.18,81.54,79.94,80,78.39,76.87,78.36,77.87,77.87,78.43,79.33,80.49,80.06,83.29,82.39,82.83,83.1,83.48,84.32,85.7,83.83,86.36,86.14,85.01,86.06,85.21,86.19,86.92,88.85,89.06,88.73,89.14,88.34,88.64,87.56,87.9,88.83,87.86,87.02,86.82,85.93,86.95,87.09,87.28,88.07,88.96,87.28,87.01,87.92,87.47,87.47,87.71,87.19,87.06,86.39,88.14,86.85,86.52,86.22,85.25,84.96,85.35,84.53,84.55,84.23,84.74,85.92,86.16,85.24,85.16,84.13,84.66,84.26,84.69,84.69,82.74,82.95,83.75,83.27,82.53,83.95,84.16,84.22,84.31,83.49,83.74,83.74,82.73,81.84,79.22,79.91,80.38,80.02,80.28,79.9,81,81.45,81.84,83.02,86.22,85.25,85.1,85.16,84.19,83.01,81.78,82.23,81.44,80.74,79.23,77.83,77.56,76.78,76.09,77.2,78.76,79.42,79.09,78.36,77.6,76.85,77.22,77.81,77.47,77.7,77.61,78.17],"KOSPI200":[100,100.46,101.02,101.74,101.75,101.4,102.22,101.69,102.53,101.4,101.4,102.07,101.99,102.84,102.41,102.51,100.87,100.89,100,100.46,100.89,101.59,101.69,101.76,101.31,102.19,101.83,100.63,101.08,101.02,100.79,100.81,99.57,99.59,99.46,100.26,100.52,98.32,100.54,99.24,98.46,98.14,98.58,98.63,98.54,98.26,99.39,99.89,99.25,99.34,99.62,99.6,100.13,100.22,99.59,99.3,100.67,100.95,103.18,102.75,102.67,103.03,103.18,102.96,103.4,103.15,103.41,103.22,103.17,103.02,103.02,103.37,102.27,102.39,102.39,102.39,103.56,103.62,103.17,103.65,103.86,103.86,105.6,106.31,105.51,104.81,105.29,105.18,105.42,104.96,105.19,105.27,105.6,106.52,106.52,106.52,105.58,106.16,105.73,105.88,106.13,105.92,105.43,105.42,105.8,105.86,105.5,105.86,105.91,105.87,106.22,107.16,107.45,107.47,106.48,105.92,106.35,106.35,107.37,106.24,106.49,107.06,107.23,106.97,107.23,108.46,109.44,109.44,110.31,111,110.56,111.78,111.3,111.37,111.18,110.41,110.76,111,110.92,110.52,110.9,110.63,110.56,110.06,109.88,109.17,108.49,108.77,109.92,109.92,109.52,109.57,108.88,109.38,110.29,111.04,112.4,112.94,113.16,113.11,113.11,114.07,114.07,115.18,115.18,118.09,118.09,116.64,118.04,117.45,117.7,118.01,117.88,117.54,117.39,118.39,118.68,118.82,120.2,120.88,120.71,119.95,119.98,119.73,121.23,121.03,121.03,120.38,120.6,121.84,120.6,121.3,121.27,120.78,120.82,121.53,121.81,121.1,121.87,122.18,122.83,122.92,122.41,123.09,122.77,123.02,122.26,122.78,122.82,122.34,122.66,123.49,123.49,124.58,124.98,125.44,125.49,125.59,126.26,126.72,126.81,126.08,125.81,126.22,123.71,123.89,124.85,125.11,122.98,123.44,123.64,123.42,121.89,121.44,119.21,120.08,120.08,120.96,121.69,121.45,121.35,121.82,121.97,122.37,122.56,121.9,121.55,121.94,121.4,121.21,121.21,119.74,119.4,120.89,121.07,122.01,122.25,122.08,123.07,123.53,125.6,125.43,125.42,125.33,125.33,124.6,123.77,123.59,123.6,124.55,124.55,124.55,124.55,124.55,124.55,124.55,127,128.43,129.21,128.91,129.1,129.37,129.33,128.57,129.52,129.74,129.55,129.69,128.77,129.65,130.11,131.36,133.41,132.92,133.43,132.87,132.62,133.03,132.77,132.3,131.66,131.38,130.81,131.67,131.6,131.11,131.34,132.12,131.73,132.1,129.77,130.35,130.22,128.09,127.9,129.47,129.8,127.8,127.43,127.86,128.02,127.62,128.45,127.89,128.47,128.62,128.68,128.68,125.91,126.5,126.5,125.58,126.12,127.89,127.89,128.38,128.83,127.82,129.55,130.46,130.06,129.02,128.25,128.67,128.93,129.96,129.64,129.61,129.77,128.49,130.32,130.32,131.56,132.08,133.13,131.3,131.29,131.28,128.78,127.31,125.24,122.27,122.72,120.04,121.34,122.42,123.81,123.81,123.81,124.68,123.2,123.84,122.94,124.76,124.97,124.77,123.21,123.21,121.43,119.95,122.26,122.53,123.96,125.1,126.29,127.19,126.8,127.1,127.15,126.16,126.72,126.65,127.33,123.03,124.01,124.58,122.79,123.59,123.9,123.66,123.41,121.51,123.28,122.71,123.44,123.63,123.24,123.35,123.99,124.12,123.91,125.48,126.07,125.19,125.19,124.39,123.65,125.26,126.33,127.42,127.42,127.02,126.24,124.74,124.74,124.39,123.82,124.96,125.43,125.12,124.03,124.43,123.77,124.2,124.54,124.54,125.35,125.03,125.25,125.62,124.52,121.79,122.44,123.35,123.99,124.35,124.35,125.1,124.04,124.92,124.77,124.77,122.55,121.58,120.25,118.67,119.73,118.54,119.6,119.47,119.23,119.03,117.46,118.01,115.36,115.52,115.09,114.85,115.43,116.25,116.64,115.95,115.94,117.61,117.11,116.91,116.75,116.53,116.94,116,116.37,116.11,116.94,117.27,117.08,117.14,117.63,115.6,116.41,116.27,117.03,117.04,117.12,115.64,114.15,114.63,114.63,113.51,113.64,113.66,114.96,115.39,115.89,116.39,116.89,117.05,117.37,117.37,118.17,117.15,117.67,116.16,115.89,115.33,115.66,115.17,115.13,115.16,117.08,116.26,116.61,116.82,117.76,118.46,118.46,118.46,118.46,119.16,118.34,118.21,116.78,116.78,114.91,114.71,114.17,114.17,113.36,108.36,110.02,109.16,109.05,110.29,109.27,109.73,110.03,107.33,106.86,105.04,103.45,102.47,103.36,103.97,103.55,107.34,106.36,106.95,106.51,107.16,106.85,106.95,106.21,105.89,106.93,106.98,107.24,106.16,105.65,105.45,104.88,106.25,107.15,107.69,107.97,106.86,108.76,107.62,106.92,105.22,105.65,104.5,104.24,105.73,106.1,104.58,104.88,104.43,105.27,104.28,104.38,104.14,104.14,102.78,102.61,103.17,103.17,101.69,100.72,101.56,103.01,102.25,104.6,104.58,105.2,104.36,106.3,106.81,107.07,107.86,107.9,107.4,107.85,108.93,110.92,110.91,111.45,112.87,112.59,112.55,112.55,112.55,112.55,112.49,110.85,111.09,111.72,112.22,113.68,111.83,112.59,112.2,113.57,113.58,113.71,113.81,113.37,113.72,111.76,111.76,111.26,110.44,110.21,109.82,108.23,108.32,109.37,108.69,108.94,110.22,110.24,110.2,110.24,111.2,111.5,109.26,109.32,109.2,108.33,108.88,110.39,110.94,112.49,112.69,112.9,112.78,112.91,113.39,113.19,113.56,113.96,114.45,114.33,112.56,112.59,112.58,112.81,111.72,111.38,110.79,112.94,112.2,112.2,112.68,111.71,111.71,110.78,110.33,106.72,107.14,105.82,105.77,106.19,104.75,104.1,104.34,104.8,105.01,104.9,104.13,104.12,104.24,102.93,103.94,103.92,105.6,105.41,105.54,105.54,105.65,107.16,107.59,107.41,106.77,106.52,106.36,106.86,108.42,108.7,108.49,108.53,108.41,108.51,109.38,109.28,109.19,108.68,107.26,108.12,108.04,105.76,105.43,105.84,107.03,107.38,107.37,107.92,106.91,106.59,108.12,108.12,108.66,107.6,107.53,107.21,105.44,105.92,104.89,104.65,103.57,101.28,99.8,99.24,99.4,100.36,100.56,99.57,100.37,100.37,99.99,100.46,101.62,101.75,100.93,100.86,99.31,99.83,100.63,100.15,102,102.03,101.7,103.06,104.14,104.57,105.3,105.84,106.66,106.66,106.66,107.12,106.99,107.53,108.27,108.86,108.95,109.47,108.07,108.25,106.85,107.73,108.07,105.76,105.76,105.3,105.41,106.86,106.86,105.86,106.84,107.99,108.04,108.82,108.52,107.44,107.82,109.25,108.78,108.97,109.11,109.39,109.3,108.5,108.62,109.65,111.27,111.99,112.05,111.99,111.5,110.6,111.7,110.77,111.81,113.14,113.09,112.72,111.14,109.59,110.04,111.13,110.99,111.39,110.75,109,109.26,108.77,107.96,107.63,108.91,109.49,109.99,110.38,112.28,114.25,114.11,115.94,115.87,115.9,116.3,116.12,115.35,115.35,115.8,116.25,115.69,115.69,114.34,114.5,113.59,114.69,113.98,115.94,116.98,118.19,118.75,118.04,119.24,119.44,120.34,118.97,120.54,119.06,119.06,119.06,115.3,115.77,113.56,112.05,112.26,114.47,115,118.4,117.44,116.66,117.86,118.75,118.51,119.33,119.23,117.25,117.49,116.82,115.16,110.67,111.94,110.24,109.12,105.55,106.47,106.94,109.53,110.81,108.34,103.62,104.23,101.21,97.52,94.77,91.75,89.35,85,78.48,84.15,79.5,86.77,91.71,90.32,92.07,91.54,93.26,89.14,91.3,91.25,94.83,96.43,95.26,96.72,97.66,95.85,97.45,97.45,97.31,100.43,99.3,98.22,99.19,99.93,98.56,100.36,100.97,101.66,101.66,101.66,98.69,98.69,100.42,100.21,101.06,100.4,99.78,100.76,99.89,99.94,100.59,103.1,103.46,103.86,102.24,103.48,105.27,105.4,105.66,105.67,107.58,108.72,112.59,112.81,114.45,114.51,114.72,114.95,113.66,110.97,105.52,111.29,111.46,111.02,111.59,110.83,111.03,112.91,110.16,111.6,109.49,110.3,110.37,111.79,112.59,114.45,112.93,112.62,113.12,112.26,114.14,114.06,115.1,113.91,114.82,114.52,116.24,115.8,115.14,114.46,115.59,118.19,118.64,118.87,117.88,117.93,119.34,120.76,122.6,123.09,124.75,126.42,127.07,127.33,125.72,125.72,123.2,123.47,118.77,120.57,121.82,123.49,123.73,122.62,122.96,120.95,122.01,122.67,124.61,122.88,123.53,124.99,123.57,124.65,124.62,126.4,127.34,126.93,125.23,125.38,124.4,121.62,121.94,119.12,119.55,120.91,121.86,121.86,121.86,121.86,123.46,123.83,124.98,125.02,125.02,125.68,125.85,124.67,123.62,122.8,123.1,123.94,124.35,123.57,123.97,123.47,122.79,123.33,122.06,118.77,120.49,122.9,123.59,126.61,126.85,128.31,128.43,130.4,129.85,131.15,134.14,133.84,133.88,133.96,134.14,137.23,137.94,137.16,138.67,138.91,136.28,138.78,141.24,142.43,144.78,145.65,143.13,146.29,145.46,146.59,146.32,146.06,146.71,146.5,146.32,146.57,144.3,146.23,149.32,149.32,149.62,150.15,153.31,153.31,157.48,159.9,158.34,161.78,169.42,169.78,168.5,169.49,169.28,165.57,161.66,165.93,166.98,169.44,168.21,172.21,168.05,166.85,163.98,159.32,163.61,165.81,167.45,164.73,166.7,164.99,164.58,165.26,165.26,165.26,168.16,169.04,167.05,164.39,165.77,164.17,163.75,160.34,166.39,161.43,161.43,163.35,165.51,163.1,162.25,160.81,159.8,158.89,161.86,163.88,163.11,164.34,163.04,164.24,162.61,162.5,160.95,160.32,160.88,162.6,162.27,164.06,163.45,165.17,166.87,167.31,167.72,168.04,168.1,167.09,167.06,168.98,169.62,170.39,170.29,170.11,171.15,168.06,168.3,168.46,170.27,170.18,168.35,167.87,166.33,165.54,166.81,166.81,167,168.77,171.56,168.85,166.13,163.85,165.47,164.72,166.62,166.62,166.06,166.22,165.62,167.11,166.79,166.58,167.74,168.51,169.46,169.4,170.86,170.21,170.62,170.47,168.61,169.08,170.43,170.61,170.96,172.08,171.2,171.31,169.91,171.08,171.99,172.64,173.43,173.27,172.31,172.82,171.83,171.7,172.35,173.08,172.08,170.37,168.49,169.84,171.19,170.74,172,171.24,169.29,168.77,167.76,169.88,169.95,168.34,168.64,169,169.14,166.94,168.07,169.33,171.72,171.2,170.63,169.99,168.77,167.27,166.34,163.85,163.85,161.98,162.79,159.48,157.83,159.33,162.44,163.02,161.61,161.56,162.05,165.32,165.37,163.78,165.09,165.55,164.53,163.25,160.39,160.95,161.34,162.39,162.58,161.15,161.85,161.85,161.85,161.85,161.64,161.4,161.84,159.97,157.56,158.04,155.47,155.47,152.8,150.41,152.85,152.57,152.57,149.92,151.26,153.42,154.84,154.38,155.72,155.06,154.84,154.9,155.56,157.16,155.74,155.12,152.98,153.51,155.48,153.38,154.19,153.53,153.42,153.73,152.1,152,153.74,155.3,155.19,153.37,152.58,153.79,157.16,156.12,155.71,154.35,151.64,150.29,146.99,150.88,153.44,154.36,154.71,156.07,156.45,157.97,156.72,156.45,155.72,155.81,156.61,157.11,154.13,155.14,155.98,156.8,157.73,156.98,158,156.23,155.24,155.24,155.24,155.71,153.74,152.1,153.92,152.61,153.18,155.42,154.77,152.58,151.15,150.05,148.94,149.8,148.1,146.22,142.71,142.1,137.27,140.98,140.98,140.98,140.98,142.4,144.27,142.92,143.14,145.18,146.33,145.16,142.94,141.94,144.65,145.53,145.14,145.04,143.15,143.52,139.82,141.16,142.38,142.38,142,144.55,142.44,139.03,137.59,137.59,140.99,139.92,139.65,138.24,140.23,142.35,142.69,141.29,142.43,143.68,143.1,142.58,142.58,143.26,143.54,143.98,143.03,143.72,143.64,142.17,140.09,140.2,140.11,138.75,141.38,140.74,139.35,139.26,140.73,140.79,141.39,139.97,137.43,138.1,136.34,137.9,139.83,139.42,139.14,139.35,139.35,137.44,137.44,135.34,135.25,133.08,136.06,135.45,136.86,137.18,135.17,137.55,137.97,135.5,136.1,135.57,137.06,138.81,139.62,139.62,138.03,138.62,138.62,136.13,136.34,136.5,134.64,129.91,129.26,126.89,126.91,126.05,123.83,124.59,121.32,120.29,122.9,124.52,125.67,123.21,120.98,119.73,119.72,121.7,119.04,121.42,122.14,121.41,120.12,120.74,120.25,121.26,124,123.62,124.45,125.89,124.97,125.37,125.87,125.92,126.66,127.32,127.19,126.66,127.52,128.17,128.97,128.87,129.21,127.73,129.93,130.22,130.22,130.66,129.92,129.48,128.69,127.11,125.5,125.96,127.45,127.56,124.58,125.82,127.18,124.06,123.23,123.05,123.27,121.36,121.73,121.73,121.73,125.45,123.16,122.33,121.57,120.7,121.11,119.98,118.79,117.25,114.11,114.28,111.52,111.31,110.8,110.8,113.52,113.83,114.7,114.37,114.37,112.22,113.06,111.28,113.95,114.04,115.62,114.71,113.66,113.64,114.78,114.83,115.72,117.68,116.2,117.98,119.67,119.67,118.8,119.85,121.24,122.87,124.14,122.53,127.24,126.62,126.93,126.79,124.74,124.88,123.92,122.88,123.7,124.96,124.47,122.95,124.28,126.41,126.81,124.06,123.62,122.14,121.4,121.39,122.72,121.94,121.91,123.35,121.19,121.09,120.81,119.74,119.41,121.09,118.96,119.04,119.8,117,114.64,114.64,114.12,114.04,116.56,117.3,118.75,121.96,121.91,122.23,122.36,123.57,124.46,123.56,122.83,123.58,124.28,124.28,124.28,126.32,128.21,129.16,127.07,124.94,126.49,127.57,128.33,125.56,126.24,128.24,127.95,127.47,126.71,127.39,125.23,127.63,126.33,126.72,126.63,124.42,125.8,124.81,123.63,123.97,123.97,124.55,124.59,126.39,125.94,124.2,123.67,122.34,123.35,120.34,121.73,121.45,122.9,121.88,122.22,123.7,124.35,123.77,123.2,124.59,124.84,125.25,126.82,126.17,126.71,127.42,125.16,127.34,128.53,130.3,130.78,131.17,131.41,131.5,131.34,131.44,131,130.33,129.45,127.78,127.58,128.02,128.56,128.56,129.6,128.59,128.45,128.45,129.52,129.26,128.4,128.1,127.44,127.78,128.11,128.62,129.89,131.62,132.43,132.75,132.51,132.06,132.76,132.76,134.49,133.55,133.14,134.95,135.43,135.43,135.16,134.98,136.57,135.69,136.41,135.73,135.15,135.93,135.13,134.91,133.67,134.34,133.28,134.04,134.02,133.27,132.47,133.09,135.11,134.52,133.52,132.4,130.58,130.29,132.72,133.68,134.34,136.62,136.16,135.23,135.12,134.55,134.84,135.6,135.83,134.12,135.77,135.48,136.11,138.23,135.39,134.5,134.39,133.77,133.09,134.53,134.08,133.49,132.45,132.45,130.46,130.05,129.33,129.5,129.84,129.62,131.46,130.06,130.95,131.44,131.9,131.83,133.22,134.3,134.01,133.05,132.61,132.48,132.94,132.14,132.32,134.36,135.86,134.16,133.43,133.4,131.15,130.75,130.58,128.74,128.66,128.66,128.66,128.66,128.66,125.8,125.46,125.6,125.6,125.67,127.89,129.5,128.29,127.31,128.91,129.49,127.11,125.22,124.25,125.4,124.64,121.19,121.5,121.67,120.33,121.97,124.11,125.33,131.6,128.89,127.59,128.1,127.5,127.32,128.61,131.52,131.65,130.77,131.62,132.54,132.64,132.68,131.53,131.4,132.92,132.56,133.28,131.85,132.38,131.08,131.32,131.01,132.56,133.08,133.8,132.59,134.42,135.47,135.27,135.45,137.88,137.35,137.5,137.5,138,138.8,140.98,140.98,141.99,138.31,137.07,136.74,136.09,135.4,134.16,134.01,133.19,133.6,131.82,128.43,128.83,131.13,130.99,131.91,131.24,131.45,131.62,133.04,132.9,132.41,134.84,139.18,137.5,136.97,138.72,139.13,139.13,139.13,140.74,138.89,138.31,140.01,142.12,140.56,140.21,140.85,141.21,139.99,138.92,140.51,140.03,140.03,142.2,140.82,140.29,140.52,142.44,141.12,142.21,142.97,144.4,141.53,142.29,140.72,143.08,147.15,146.75,146,147.52,147.32,146.98,147.53,147.39,148.21,145.6,147.92,146.33,146.7,145.82,145.82,145.99,144.63,143.86,140.46,138.93,141.4,138.85,140.55,140.19,143.19,140.4,142.17,143.54,143.79,143.79,143.47,143.18,143.18,146.81,147.32,145.25,146.13,146.1,146.12,146.12,147.52,145.94,147.16,146.32,146.26,146.35,144.17,146.17,146.23,143.72,141.26,141.07,143.93,142.76,144.31,144.31,146.26,144.71,144.81,146.15,147.58,148.07,147.23,148.75,150.83,151.53,149.99,149.01,149.59,150.83,150.54,151.23,151.36,150.12,150.92,153.01,155.74,155.35,155.87,155.79,156.94,154.49,155.1,155.68,154.2,153.19,151.18,149.58,150.3,149.12,146.21,147.36,149.15,147.63,149.84,149.86,143.81,130.69,134.58,137.47,136.53,138.43,140.04,140.6,141.92,141.92,145.36,143.95,145.31,145.01,145.36,144.89,144.26,143.57,143.85,141.81,142.38,142.59,141.3,136.52,136.23,134.83,133.97,133.3,132.18,135.41,135.35,135.35,135.35,135.35,135.19,135.73,136.17,137.68,135.69,140.37,139.38,135.77,135.77,134.18,134.18,134.58,136.79,135.56,135.56,135.95,136.04,137.73,138.25,136.75,136.94,136.03,136.5,134.72,136.36,135.03,135.22,136.76,137.16,135.86,133.63,132.91,135.31,134.47,134.14,134.24,133.78,131.78,128.9,125.56,125.11,126.23,129.34,129.21,129.57,129.76,130.89,132.57,132.16,130.87,130.53,128.17,128.12,130.52,128.61,127.54,126.83,123.55,126.33,127.54,129.58,130.15,129.8,128.09,129.85,126.96,125.36,127.19,127.35,127.35,126.59,125.64,125.16,125.16,125.14,127.59,130.56,130.31,131.91,132.08,131.75,130.08,130.25,130.34,132.21,131.96,131.51,131.71,133.41,131.73,132.61,132.61,132.61,132.61,132.61,131.28,127.81,129.45,130.93,132.53,131.49,131.73,132.58,132.8,134.31,134.98,135.91,136.98,139.62,138.68,138.59,137.79,136.86,137.56,136.44,131.64,131.64,131.54,132.75,134.02,133.27,133.42,131.91,134.25,134.45,134.21,137.12,136.98,138.17,139.21,139.87,139.11,138.26,139.8,137.94,135.06,130.9,133.19,132.42,131.11,129.43,121.92,122.09,119.93,128.02,126.93,128.12,129.22,127.41,128.5,129.31,129.69,129.41,131.51,131.42,132.66,132.75,133.52,133.4,133.4,133.42,133.42,133.42,134.41,134.47,134.48,136.68,136.72,138.54,137.5,138.01,136.48,136.66,137.59,135.79,135.97,138.66,138.34,140.34,142.98,141.62,141.65,141.65,145.67,148.28,148.28,150.83,151.53,153.5,153.83,152.52,155.22,155.63,157.07,157.24,159.62,159.22,164.52,165.21,163.69,162.53,163.27,163.93,163.21,165.77,162.54,162.65,165.88,166.2,168.72,168.58,170.32,171.22,169.79,169.98,169.77,171.13,168.57,169.35,169.35,169.65,170.67,171.64,173.2,172.72,165.68,167.29,169.83,169.61,171.44,170.7,170.63,169.98,172.06,171.93,171.93,169.02,167.83,166.84,167.14,168.75,170.87,169.11,169.46,170.05,169.39,166.71,168.61,169.48,170.25,170.46,171.25,173.78,177.23,178.79,182.23,182.98,186.21,183.91,187.19,186.45,188.36,189.63,189.18,189.28,184.31,187.15,186.68,188.78,194.31,194.31,194.31,194.31,194.31,194.31,199.65,197.64,195.68,201.06,206.53,206.94,210.8,210.8,213.68,211.23,216.6,222.77,220.34,225.07,226.52,228.2,235.9,229.17,222.66,223.83,219.74,226.56,228.96,231.06,231.82,221.88,227.09,219.14,217.64,222.19,212.8,212.98,214.48,220.29,221.86,218.17,218.15,222.79,224.78,224.37,228.73,232.02,230.68,230.58,228.47,231.53,226.24,221.13,225.5,222.76,223.84,229.48,230.24,230.07,230.07,232.38,238.53,238.64,238.64,245.8,255.48,259.7,261.68,261.56,263.16,264.98,268.07,270.06,274.24,277.49,281.16,279.01,281.55,284.45,286.41,283.56,293.44,298.79,301.5,302.61,285.69,306.99,311.26,298.09,294.61,307.54,307.47,310.62,321.46,320.79,320.79,320.79,320.79,330.89,338.51,340.84,349.26,355.94,371.76,367.56,367.56,338.44,298.03,327.34,326.4,305.32,324.11,328.46,325.88,320.14,325.61,331.15,349.93,339.61,339.66,316.96,325.93,330.29,318.55,317.09,307.3,293.22,320.5,305.06,314.39,319.71,323.36,347.66,340.94,346.07,342.92,353.25,360.97,369.34,366.8,368.51,378.95,379.84,384.21,382.73,391.97,393.43,396.4,390.72,390.72,413.37,413.37,444.86,452.83,453.34,477.08,466.04,480.51,489.57,457.76,461.27,445.96,443.24,482.5,482.82,482.82,496.41,511.5,509.03,528.82,551.3,554.18,554.18,543.28,510.78,467.27,509.35,483.25,484.99,508.53,535.68,548.08,558.02,574.66,574.76,581.74,520.5,539.37,572.66,538.14,532.64,539.81,525.88,480.3,511.68,509.25,482.64,456.18,460.65,471.27,424.83,430.13,458.35,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,425.46,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64,411.64],"Nikkei225":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.1,100.77,100.72,101.25,100.99,100.9,100.9,100.74,100.78,100.77,99.44,99.28,99.28,99.28,101.77,101.39,101.04,101.04,100.25,100.58,99.38,100.17,99.18,97.71,98.13,99.06,99.4,98.12,97.58,98.98,100.77,101.11,100.6,98.9,99.45,98.24,98.26,98.56,98.22,98.72,98.2,100.65,101.07,99.92,100.96,100.49,99.9,99.99,100.66,100.66,100.61,100.16,99.24,99.3,100.73,101.62,101.12,100.65,100.47,100,100.34,101.82,101.97,101.85,101.68,101.75,101.39,101.39,101.05,98.9,99.13,100.05,98.61,99.74,99.81,99.01,98.21,98.6,97.7,97.96,96.59,96.94,97.63,97.37,96.36,95.71,95.23,95.33,95.66,95.73,95.72,96.71,98.04,99.09,100.19,99.99,99.7,100.3,101,101,101,101,103.33,103.06,103.36,103.68,103.27,103.2,103.46,102.92,101.56,101.75,102.21,101.87,102.54,102.91,102.25,102.23,102.2,102.06,103.15,104.8,104.76,103.77,103.8,103.41,103.95,103.4,103.35,103.27,103,103.58,104.23,105.07,104.6,104.45,104.57,104.67,105.05,104.55,105.02,104.05,104.17,104.04,104.3,103.85,103.51,104.3,104.89,104.39,104.4,104.49,104.49,103.88,103.98,104.63,104.39,103.75,103.64,104.14,104.29,103.67,103.49,103.8,104.29,104.03,103.63,104.17,103.86,102.52,102.47,102.47,101.47,102.6,102.47,102.33,101.13,100.72,100.68,100.94,100.52,101.03,101.02,100.57,101.31,102.04,102.27,101.32,100.69,100.54,100.74,100.11,101.52,102.72,103.18,102.88,103.41,103.41,105.43,105.49,105.68,105.42,105.94,105.59,105.26,105.76,105.73,105.96,107.07,107.13,107.14,107.46,107.46,108.15,108.45,108.84,109.88,110.4,110.82,110.96,111.4,111.45,112.69,113.25,112.75,112.91,114.31,114.32,114.32,116.45,117.06,117.06,117.11,119.13,119.01,118.78,117.8,116.24,116.24,114.41,116.09,116.33,115.62,116.43,116.98,116.98,117.13,116.84,116.79,117.37,118.03,118.52,117.94,117.5,115.18,116.85,118.48,119.14,118.76,118.2,117.87,117.14,118.95,118.77,118.9,118.76,118.95,119.14,118.9,119,118.34,118.24,118.24,118.24,122.09,123.17,123.17,123.87,123.55,123.15,122.85,123.17,124.4,123.97,123.42,123.66,123.7,125.3,124.34,122.94,122.74,122.73,120.97,119.97,121.98,120.88,117.81,112.24,112.42,113.7,111.06,111.06,110.34,109.87,111.49,112.81,115.04,113.88,114.11,112.9,113.71,115.06,116.29,114.62,112.83,110.01,109.29,111.24,110.38,110.98,111.51,113.35,114.1,113.11,113.25,112.58,111.57,111.05,111.05,112.15,107.09,107.86,110.72,109.23,109.9,111.43,111.09,110.59,110.73,112.42,112.02,112.59,113.2,112.64,112.5,113.12,113.41,113.47,115.09,115.26,115.11,114.72,115.71,115.38,115.92,116.69,116.69,116.9,116.72,116.72,116.72,116.69,116.91,116.39,116.85,118.2,118.76,118.51,117.99,118.62,119.1,119.47,119.25,117.85,116.53,116.61,116.76,116.13,114.36,115.31,115.15,116.74,117.07,117.51,118.54,117.87,118.44,118.83,119.28,118.1,118.69,117.8,115.71,117.15,117.86,116.95,116.02,116.04,115.68,115.67,115.85,113.29,113.15,112.79,111.91,113.16,114.54,115.29,113.91,115.24,117.37,117.37,117.89,118.39,118.24,117.89,116.33,116.92,117.45,117.31,117.97,117.09,117.14,118.14,116.93,116.99,116.9,117.71,117.61,117.37,115.81,113.52,116.11,115.32,115.26,115.67,115.3,115.41,116.15,116.4,117.39,118.42,118.49,118.67,118.78,118.76,117.94,117.88,117.28,116.8,115.86,116.2,117.72,117.4,118.53,119.95,119.95,121.64,122.95,122.96,123.98,123.98,124.34,124.83,123.6,125.28,125.93,126.06,125.23,124.53,123.53,123.53,121.9,122.09,117.33,117.87,115.67,117.12,118.63,117.68,117.03,117.46,114.32,114.74,110.47,110.03,109.85,111.45,113.85,112.64,115.53,113.74,115.03,114.71,116.79,115.56,115.67,113.28,113.47,113.24,112.6,113.34,112.1,111.71,112.43,112.43,113.29,114.02,115.18,115.63,116.09,117.25,114.45,113.85,111.68,112.6,110.21,109.84,112.2,113.31,111.02,111.7,109.67,109.01,105.92,104.74,104.74,99.49,100.38,104.28,103.95,103.95,103.95,103.95,101.6,104.08,104.94,106.09,104.73,105.74,105.74,106.76,106.18,105.97,107.34,107.61,107.11,106.96,106.86,107.89,107.25,107.33,106.77,107.89,107.97,108.47,108.26,108.42,107.78,105.61,105.61,108.37,109.82,109.8,108.55,110.53,110.64,111.31,111.48,111.28,111.81,111.4,111.96,111.07,112.2,113.34,112.84,112.17,111.44,109.2,109.72,111.69,110.58,110.56,111.41,112.11,112.01,112.23,112.23,112.33,108.95,111.3,111.04,109.25,110.14,111.71,111.69,112.77,112.84,113.26,113.03,113.24,112.64,112.77,113.59,115.14,115.42,115.71,114.73,115.31,115.4,115.61,115.3,115.86,115.61,115.61,115.61,115.61,115.61,115.61,115.61,113.87,112.2,111.16,110.86,110.06,109.42,110.05,109.4,110.37,110.64,110.49,110.54,109.86,109.68,110.02,110.42,109.09,108.77,107,106.01,106,107.91,107.9,108.47,109.77,110.13,109.74,109.24,109.68,109.71,108.93,110.8,111.47,110.41,110.56,110.08,109.52,110.83,110.5,112.86,112.99,112.38,112.72,112.95,111.85,112.01,111.84,112.41,112.63,112.63,111.85,111.51,109.31,111.5,111.24,112.3,112.76,113,112.49,112.27,112.75,111.78,111.88,109.52,107.62,106.92,106.56,106.96,107.43,107.43,106.24,107.28,105.98,106.05,106.8,107.39,107.09,107.14,107.57,105.23,106.25,106.37,106.27,107.54,107.1,107.12,107.25,109.52,110.11,110.72,111.11,112.18,113.02,114.2,114.2,114.27,114.06,114.5,114.68,114.68,114.78,114.37,114.51,113.64,113,113.67,113.11,110.85,111.2,111.02,112.12,111.44,111.94,113.22,113.22,115.34,116.72,116.61,116.82,117.12,117.12,117.51,118.16,118.42,118.77,119.32,118.64,119.08,118.68,118.68,120.77,121.04,121.17,121.49,121.18,122.16,121.12,120.19,121.03,121.62,120.98,120.23,119.66,120.04,120.98,121.4,121.73,121.58,120.98,122.21,121.43,120.16,121.02,121.3,121.7,121.59,121.49,121.66,124.77,124.4,125,124.31,123.95,123.7,123.72,123.77,123.52,124.26,123.81,122.87,122.87,122.87,122.87,120.52,122.45,120.52,123.3,123.88,123.88,124.78,124.22,124.3,124.87,125.09,123.95,124.81,123.59,123.75,121.24,120.58,121.43,119.34,120.52,119.31,119.9,121.12,124,123.76,123.02,123.02,123.93,123.76,123.03,122.18,120.46,121.54,121.95,121.47,121.47,117.41,116.48,114,109.81,110.86,109.5,109.59,110.78,107.77,102.31,103.19,100.84,96.4,90.53,88.31,88.36,86.87,85.97,85.97,87.71,93.97,101.52,96.94,100.71,99.12,98.25,93.83,92.55,92.56,96.48,98.42,100.52,100.48,101.27,98.91,102,101.54,100.19,103.34,102.16,100.14,99.4,100.91,100.04,102.75,102.69,102.69,104.88,101.9,101.9,101.9,101.9,102.19,104.81,105.91,105.78,105.26,103.43,104.07,104.57,106.13,106.97,106.75,105.89,107.73,110.48,111.25,113.83,113.63,114.59,115.96,117.45,117.88,118.75,120.38,119.93,120.11,116.72,115.85,111.83,117.29,116.63,116.11,116.75,116.54,117.12,117.04,115.61,116.92,114.24,115.76,114.9,115.02,115.86,117.97,117.46,116.54,117.01,115.77,118.34,117.31,119.18,118.27,117.88,117.99,118.86,118.17,118.17,118.17,117.98,117.68,116.33,116.03,112.76,115.28,117.24,116.94,116.44,115.98,115.98,118.16,118.65,120.75,120.96,119.96,119.72,120.03,118.84,119.04,119.38,121,120.97,120.54,118.85,120.18,120.18,120.74,121.88,120.53,119.93,120.88,119.63,120.68,121.57,122.36,121.82,121.93,121.12,121.33,121.33,121.33,121.26,119.91,120.52,122.12,122.26,120.42,120.42,119.61,121.08,121.71,121.65,122.82,122.68,122.36,122.58,122.71,122.09,121.59,122.94,122.4,122.78,121.92,122.14,122.03,121.98,121.63,121.18,119.34,120.99,120.99,123.07,125.2,126.34,129.01,129.36,131.66,132.55,131.85,134.56,135.12,133.63,133.14,132.58,132.58,135.9,136.58,137.83,138.39,137.29,139.13,139.2,139.24,138.94,137.88,137.47,139.29,138.97,138.43,138.84,138.61,138.97,139.23,139,138.75,137.31,137.77,138.51,138.45,139.48,143.18,142.54,142.54,141.58,141.06,140.52,142.78,146.15,146.15,146.28,147.8,149.05,148.12,146.69,148.72,148.15,149.36,148.71,149.7,148.26,148.73,146.45,143.68,145.9,147.31,148.79,147.2,149.47,152.64,153.25,153.54,153.54,153.32,156.25,158.24,157.33,157.04,155.91,156.63,156.63,154.11,156.69,150.44,154.07,152.74,153.52,150.26,149.92,149.29,150.77,150.81,151.72,154.35,154.6,155.41,155.37,156.94,154.73,151.53,150.6,147.53,149.22,151.54,152.62,152.87,151.55,152.64,155.06,156.28,154.24,154.42,154.3,154.61,153.42,154.52,153.85,153.96,154.17,154.18,151.14,148.07,151.6,150.73,151.28,150.58,150.9,150.9,149.65,149.65,149.65,149.65,152.34,152.48,153.31,148.59,146.19,142.56,145.87,144.52,147.54,145.66,145.94,147.08,147.32,148.3,148.76,148.28,151.4,149.89,149.66,150.34,150.92,150.32,150.72,150.43,149.9,150.41,150.35,151.46,152.91,152.13,150.72,150.43,145.48,150.02,149.97,149.97,150.96,150.87,149.65,149.54,149.1,149.5,148.53,148.77,147.33,146.04,145.12,148.38,149.16,148.59,146.88,145.44,143.62,142.25,143.08,143.08,143.08,144.56,145.27,143.25,144.3,141.71,144.29,143.57,143.27,144.02,144.49,144.49,144.85,145.79,145.51,145.31,142.95,142.44,143.28,141.69,140.3,142.8,144.04,144,144.09,143.56,144.33,145.89,147.77,148.25,151.29,154.05,155.38,156.76,155.86,157.8,158.14,159.3,158.47,157.49,158.41,158.41,154.98,153.94,153.94,157.11,157.06,156.77,153.45,152.97,149.43,147.74,144.5,142.98,143.76,145.68,148.01,146.63,146.16,148.29,150.98,150.75,151.74,151.95,149.11,149.61,148.55,151.17,151.13,149.69,150.06,153.98,153.33,153.33,154.75,153.8,153.25,152.1,151.18,152.06,153.79,154.66,154.82,154.2,153.73,154.5,154.64,154.64,152.19,153.21,149.33,146.9,144.5,145.09,144.15,145.58,145.05,147.79,149.9,149.2,147.7,148.75,147.67,147.81,150.97,148.26,145.1,148.12,148.35,149.57,149.49,148.94,150.98,150.14,149.54,149.54,149.54,152.19,152.35,147.96,147.91,147.91,146.58,149.4,147.97,146.07,147.16,146.76,142.66,144.25,142.95,143.29,140.92,140.29,135.92,138.77,140.24,140.64,143,141.49,142.52,141.53,141.71,143.25,143.85,143.85,140.65,139.53,142.62,141.44,140.87,139.77,137.37,137.37,134.89,137.51,137.78,139.43,137.08,138.04,134.96,131,128.76,128.38,133.43,130.69,131.44,131.65,133.8,138.43,139.34,139.34,141.4,145.64,146,146.21,145.14,146.74,145.57,144.5,143.69,144.06,144.33,142.05,139.65,140.16,139.31,136.78,139.42,141.13,140.72,139.19,140.16,141.36,143.11,140.78,138.11,138.68,137.05,139.44,139.44,139.29,139.29,139.29,139.29,140.25,136.7,135.91,136.15,133.73,137.26,137.88,138.47,139.77,137.13,138.88,140.24,138.93,138.56,138.18,139.1,142.15,141.69,142.61,142.38,144.19,144.99,145.14,146.64,146.71,144.51,140.17,138.31,136.73,137.28,134.85,133.85,136.32,135.82,135.93,137.59,139.56,140.49,139.22,137.08,134.71,135.84,137.24,135.6,137.59,137.73,139.26,136.79,137.53,138.38,139.13,139.13,140.03,143.77,144.4,144.98,143.87,143.64,143.95,144.47,144.4,145.39,143.32,144.09,145.08,146.34,146.72,145.43,144.49,144.49,148.27,149.96,149.94,151.78,150.32,150.26,149.55,147.78,147.06,147.92,148.76,144.8,146.44,145.9,143.67,143.61,143.45,143.49,142.47,145.77,146.54,148.24,148.62,144.49,144.78,143.18,143.18,143.81,141.86,141.03,141.03,137.28,138.01,135.94,137.23,134.71,136.16,140.19,140.86,141.85,140.84,140.84,137.12,137.1,136.27,140.7,139.07,141.04,141.57,140.27,139.67,140.1,141.53,142.48,142.03,140.78,143.28,143.76,143.68,143.68,141.27,142.97,144.76,143.95,142.55,146.8,145.24,145.38,145.57,145.07,144.91,145.14,146.03,146.03,147.42,146.9,146.27,145.57,145.27,146.6,144.27,144.49,144.83,143.8,143.22,144.91,144.61,145.19,146.24,145.7,142.97,141.47,137.99,137.05,137.68,136.26,137.15,137.37,136.81,135.53,135.53,135.53,135.53,133.57,134.11,134.9,134.9,135.95,137.36,137.38,135.66,134.12,135.76,139.15,137.14,137.91,139.75,141.79,142.29,142.12,142.22,142.48,141.93,142.04,142.32,142.88,143.84,143.79,143.38,143.27,143.72,142.45,143.36,142.84,143.85,142.9,143,142.69,140.78,140.78,142.59,142.44,142.55,142.92,142.82,145.05,146.66,147.03,147.73,148.66,146.18,144.56,141.39,141.43,140.29,141.97,139.95,139.95,142.66,142.41,142.23,142.71,142.93,144.82,144.3,145.64,146.4,146.92,144.46,142.69,142.93,143.52,145.03,145.86,146.24,147.99,148.1,148.85,148.58,148.84,148.36,148.51,148.65,147.59,147.8,149.88,151.26,151.44,151.44,151.44,151.44,150.36,151.88,151.26,151.28,152.64,153.87,155,156.3,158.8,160.01,161.46,160.79,159.36,159.98,160.57,162.22,162.71,160.43,161.78,163.73,167.33,168.83,165.75,164.34,167.58,168.46,171.49,174.01,173.92,175.06,173.32,173.42,174.38,172.77,170.26,169.83,169,172.4,172.61,172.38,175.31,173.59,173.16,170.22,168.22,167.19,167.26,165.91,168.38,168.23,168.23,168.77,170.86,168.75,167.78,169.84,169.75,169.67,170.83,170.15,172.29,173.87,169.88,167.03,167.2,167.52,168.16,167.26,168.66,168.66,166.51,167.44,164.99,164.26,163.35,163.95,165.46,166.26,167.69,164.25,167.09,167.38,167.93,169.42,169.89,171.08,171.59,172.65,171.35,169.35,168.63,170.23,169.87,172.27,174.17,174.17,172.66,171.52,169.17,168.29,169.73,167.84,168.13,165.54,165.46,164.96,162.24,158.55,161.4,160.98,160.98,164.89,165.87,168.77,167.84,164.43,166.41,166.42,163.25,162.36,161.01,161.33,162.41,158.94,160.97,159.43,160.28,164.13,165.94,165.94,169.88,167.61,167.07,169.56,169.15,169.24,169.82,174.1,173.6,174.44,173.41,173.24,173.74,173.74,174.65,173.72,173.52,173.06,173.93,173.64,172.6,170.23,173.71,170.66,167.8,170.32,170.58,171.01,169.77,171.24,170.14,172.54,174.91,172.13,172.27,172.72,172.98,174.93,174.2,173.81,173.81,173.81,172.89,173.36,173.36,175.36,178.88,182.04,184.78,186.47,185,184.27,184.21,186.79,189.82,189.67,188.15,188.21,185.69,187.12,187.32,188.47,187.04,187.8,188.82,187.81,187.6,191.46,191.64,191.64,197.18,195.82,198.19,199.9,199.81,199.25,198.73,203.07,203.07,203.77,203.8,203.64,203.42,207.29,208.32,208.26,208.22,205.67,206.14,201.63,201.51,200.98,201.56,201.04,206.41,207.77,207.77,211.99,212.37,209.9,209.82,211.71,208.63,209.67,206.73,206.92,204.91,206.57,202.52,204.36,206.57,205.58,204.86,205.28,203.77,199.81,197.17,197.78,192.53,194.45,195.04,199.76,195.44,197.03,197.03,199.47,198.79,198.59,198.59,198.59,201.7,198.42,197.75,198.56,198.3,199.21,199.37,202.15,201.46,202.92,202.28,200.57,203.1,200.72,202.04,201.81,200.26,197.65,199.9,202.16,201.72,199.91,201.02,200.92,202.76,203.26,201.92,201.11,201.6,197.9,199.87,200.33,200.65,200.46,201.54,203.46,206.02,204.33,205.59,205.84,208.14,210.77,212.5,212.49,211.81,215.96,217.27,219.3,213.94,213.94,214.38,213.45,208.41,208.08,205.67,205.65,203.36,196.69,195.64,199.8,200.1,203.09,198.02,186.51,163.39,180.1,182.25,180.91,181.91,181.91,188.19,189.28,190.75,197.69,194.19,197.69,197.12,198.46,199.26,197.94,198.86,199.3,199.25,200.73,201.01,200.93,192.42,190.39,189.01,188.1,187.8,185,191.31,190,190,188.03,188.95,192.98,195.93,195.93,197.06,196.69,202.17,206.87,196.95,200.75,196.37,200.23,200.67,204.29,202.24,204,204.54,205.71,205.71,207.29,203.5,202.1,202.46,202.32,199.51,197.91,198.11,196.92,200.51,202.06,204,202.98,197.64,197.64,199.83,205.06,204.54,205.16,205.33,204.51,201.11,200.15,200.7,198.51,199.52,199.2,197.5,198.84,201.42,199.66,198.07,199.18,198.45,200.03,203.85,203.99,204.61,203.03,203.39,204.47,204.49,206.97,205,204.94,204.45,202.98,201.59,201.01,203.4,202.75,203.24,205.51,209.21,207.21,207.21,207.21,207.21,204.15,208.19,207.65,205.7,203.55,203.55,199.83,199.67,200.34,199.71,202.05,202.7,205.92,207.54,207.4,205.5,202.65,204.71,205.23,205.53,200.07,201.51,201.68,202.9,201.45,201.53,201.53,202.37,204.96,203.34,203.46,203.96,203.41,200.89,201.4,201.4,198.6,198.11,198.7,192.98,196.25,193.89,194.34,195.83,191.59,192.32,191.1,191.23,191.08,192.45,194.23,196.56,196.08,196.08,195.69,195.33,196.23,197.51,196.33,192.8,184.99,185.03,185.55,180.41,175.45,161.72,171.46,164.72,179.75,174.44,176.5,177.98,176.18,178.55,180.38,178.04,177.74,181.1,181.99,185.45,186.15,186.15,187.21,189.33,191.29,191.29,191.29,191.03,191.8,194.79,195.52,198.32,198.03,196.1,196.09,194.76,194.92,193.72,192.1,193.01,194.93,195.93,195.92,199.61,197.18,194.62,194.49,196.05,195.05,196.02,197.83,198.46,199.55,198.26,196.5,198.98,200.15,201.96,199.9,199.46,199.2,201.47,202.26,205.6,208.54,210.28,207.68,206.52,206.64,206.77,205.61,206.14,206.83,205.92,205.52,204.95,206.08,206.01,207.24,206.81,206.81,206.58,213.84,217.24,215.32,212.94,211.26,211.15,213.31,211.91,209.26,210.61,211.88,213.25,217.21,217.21,221.87,224.76,221.51,225.3,227.04,226.17,222.76,221.31,221.43,222.34,220.19,220.84,222.45,221.87,219.12,219.75,217.82,221.15,223.43,226.68,225.72,227.69,230.46,232.52,232.52,233.21,232.63,235.3,233.96,236.29,236.29,237,237.64,235.57,233.95,233.37,231.39,233.39,237.72,249.02,249.05,247.93,252.32,249.77,249.77,243.32,247.6,250.75,247.13,255.46,256.14,256.1,252.64,256.05,262.35,260.83,266.48,266.58,272.22,272.22,267.47,260.79,264.28,261.13,264.43,264.07,265.21,266.35,261.65,261.37,252.96,252.1,258.78,252.55,252.55,252.73,257.4,260.56,261.01,256.07,256.07,258.99,265.03,262.25,262.71,263.09,262.82,260.46,264.04,260.56,256.49,257.16,254.51,257.13,261.78,261.84,261.48,261.81,263.59,262.43,261.45,261.45,261.45,269.21,272.77,269.88,265.49,269.77,269.77,278.13,282.24,281.04,280.14,278.3,275.23,274.1,278.85,279.67,274.68,277.01,277.14,277.22,276.95,273.48,284.21,281.99,279.52,281.78,292.74,299.43,299.43,299.37,295.75,295.04,293.8,296.8,298.48,295.14,295.14,297.72,304.27,305.16,305.66,301.54,292.3,281.74,287.1,288.89,273.86,281.76,285.79,282.82,279.53,279.17,278.91,286.9,277.21,277.21,267.56,271.39,279.17,278.41,277.21,269.49,265.22,279.11,272.49,275.91,277.42,277.5,292.46,290.31,295.65,293.47,300.61,301.94,309.13,303.71,305.53,308.25,309.48,307.16,310.16,314.42,311.2,311.2,307.92,309.1,309.1,309.1,309.1,326.35,325.72,324.19,325.87,328.62,325.41,318.95,315.87,314.49,310.61,320.38,328.97,338.42,337.58,337.6,336.01,344.5,347.65,346.61,355.27,350.43,345.85,332.53,339.76,333.34,333.53,342.9,360.02,360.48,363.06,369.04,370.06,375.79,362.47,359.28,375.86,360.25,360.81,363.89,366.04,356.99,362.24,362.21,354.52,347.05,351.85,356.08,349.25,351.85,357.08,347.13,333.14,333.14,344,343.39,344.99,335.58,337.24,323.91,319.08,321.33,334.29,331.13,332.18,344.35,341.15,340.75,347.83,347.83,350.71,354.78,356.89,359.52,350.38,339.29,343.92,342.88,340.34,342.05,344.15,343.48,344.9,344.41,343.91,334.1,333.52,337.71,344.87,339,338.34,339.01,332.46,329.77,329.73,332.01,333.11,337.7,337.7,337.7,337.7,340.27,344.68,342.16,340.1,346.71,358.15,354.79,363.29,367.12,363.75,358.59,358.53,358.53,352.03,351.85,334.62,339.28,337.17,332.8,335.63,326.73,325.62,323,328.61,332.17,335.83,328.72,327.64,327.64,323,317.23,298.31,305.27,314.02,318.11,315.89,317.56,309.87,305.71,306.56,308.74,293.12,293.12,304.59,296.11,298.64,304.94,312,313.48,314.92,319.99,311.34,309.67,311.69,308.28,310.66,298.98,298.98],"S&P500":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,100.39,100.21,100.41,100.78,100.53,100.34,100.47,100.47,100.69,99.85,99.82,99.36,99.36,100.2,100.78,100.7,101.05,100.69,100.69,100.98,100.76,100.95,100.95,100.65,100.83,100.46,100.8,100.53,101.19,102,101.93,101.84,101.23,101.14,101.17,101.22,101.96,101.74,101.77,101.84,102.42,102.79,103.33,103.74,104.26,104.17,104.34,104.34,104.97,104.86,104.91,105.06,105.17,104.9,106.33,105.71,105.76,105.42,105.11,104.87,104.95,105.3,105.33,104.98,105.86,105.69,105.55,105.33,104.03,104.22,104.11,104.03,103.92,104.67,104.79,105.09,104.86,104.68,104.74,104.42,104.62,104.54,104.61,104.46,104.07,103.36,103.36,104.25,103.95,103.77,104.55,104.23,105.36,106.01,105.95,106.01,105.81,105.99,106.12,105.98,106.05,106.48,106.48,106.37,106.49,106.26,106.11,106.61,106.54,104.6,104.99,105.7,106.25,106.44,106.71,107.18,107.21,107.21,107.08,107.04,107.85,108.25,108.11,107.81,107.98,108.01,107.92,107.82,108.3,108.19,107.95,107.98,108.88,108.15,108.09,108.04,108.21,108.25,107.37,108.32,107.39,107.55,107.8,107.8,107.96,106.94,107.63,107.73,107.64,108.43,108.63,109.14,109.14,109.2,109.79,109.77,109.73,109.61,109.93,109.97,109.86,109.71,109.63,109.9,109.95,109.71,109.92,110.1,109.84,109.8,108.21,108.35,109.43,109.38,109.53,107.84,107.65,107.77,108.84,108.47,108.24,108.42,108.47,108.57,109.07,109.69,109.91,109.91,109.08,109.42,109.4,109.24,110.42,110.79,110.88,110.75,110.96,111.12,111.24,111.32,110.98,111.05,110.8,110.81,111.26,111.4,111.81,112.24,112.48,112.62,113.26,113.14,112.93,113.2,113.4,113.21,113.31,113.51,113.58,113.67,113.71,114.29,113.83,114.02,113.49,113.63,114.55,114.18,114.29,114.47,114.49,114.85,114.99,114.97,115.14,114.7,114.6,114.71,114.45,113.82,114.75,114.45,114.59,115.34,115.26,115.26,115.49,115.45,116.59,116.54,117.5,117.26,117.14,116.7,116.69,117.03,117.67,118.05,118.23,118.18,117.7,118.75,119.39,119,118.9,119.14,119.09,119.09,118.96,119.05,119.27,118.65,119.64,120.4,120.89,121.74,121.94,122.1,121.97,122.82,123.65,123.65,123.22,124.38,124.18,124.72,125.73,126,125.93,126.01,127.5,126.64,125.26,125.32,125.24,122.58,117.56,119.61,119.01,114.54,116.25,117.87,118.18,119.76,121.21,121.26,121.26,120.55,119.88,120,121.92,123.36,121.79,120.44,118.83,119.44,120.75,121.07,121.01,121.55,123.67,123.51,122.72,122.02,121.93,122.13,120.4,120.58,120.35,117.33,114.87,117.99,115.95,115.61,117.2,117.2,114.58,116.03,117.37,118.18,115.59,115.97,117.91,117.26,118.23,117.89,118.84,120.11,120.21,119.52,118.5,118.51,116.92,117.14,118.36,118.49,117.52,117.82,116.97,116.71,118.2,118.61,118.58,119.73,120.85,121.06,121.16,120.33,120.82,120.72,120.4,121.29,120.91,121.3,121.06,120.77,120.77,119.38,120.89,120.06,121.36,121.91,121.99,123.04,122.95,123.33,123.46,123.68,123.18,123.49,123.36,123.1,122.6,122.81,122.03,122.26,120.58,120.85,119.81,120.55,120.64,121.01,120.41,120.41,121.45,122.48,123.56,123.99,123.11,124.19,124.32,124.19,124.69,124.96,124.46,124.34,124.57,125.17,126.31,125.92,125.1,124.38,124.99,124.86,125.47,126.05,126.5,126.86,126.82,126.64,125.74,125.24,126.04,125.08,126.07,126.49,126.8,127.06,127.01,126.79,127.58,128.56,128.59,129.32,128.75,128.77,128.77,128.56,128.2,127.73,127.44,127.69,128.16,128.21,128.89,128.92,128.2,128.89,129.05,130.07,130.02,129.56,129.39,128.97,129.32,129.32,129.79,129.74,129.83,128.77,128.06,128.01,127.83,123.63,121.08,122.8,122.08,124.7,124.67,122.88,122.83,122.31,121.63,117.88,120.07,117.99,117.22,119.05,120.35,121.62,120.85,121.53,122.29,124.88,124.57,123.42,120.99,120.81,119.9,121.17,121.43,119.41,117.25,117.6,117.6,116.83,118.65,119.03,121.77,121.5,122.5,123.84,119.83,119.83,119.65,116.86,117.06,117.02,117.65,117.63,115.39,112.99,113,111.26,109.5,107.25,104.34,104.34,109.52,110.45,110.32,111.25,111.39,108.64,112.37,113.15,114.25,114.72,115.24,115.22,114.62,115.84,116.1,116.98,118.53,118.53,116.85,117.1,117.27,118.26,117.33,117.16,118.98,120.01,120.12,120.93,121.5,121.23,120.09,120.18,120.26,121.81,122.18,121.85,123.18,123.18,123.37,123.58,123.15,123.94,124.09,123.99,123.93,123.57,124.43,123.94,123.8,123,122,121.74,123.52,123.89,124.75,124.64,125.26,125.73,125.71,125.34,126.7,124.29,124.19,125.08,124.5,124.95,125.79,127.25,127.25,127.52,127.79,128.38,128.51,127.73,128.18,128.18,129.03,128.95,129.01,128.72,128.92,128.92,129.05,130.2,129.91,129.86,130.47,130.61,130.74,129.75,129.48,130.73,130.14,127.99,127.79,127.4,127.88,124.79,125.79,126.52,127.65,126.91,126.05,127.12,126.76,125.25,125.42,125.42,124.37,123.51,123.77,122.14,121.8,124.41,125.42,126.19,127.52,128.11,128.07,127.81,128.33,128.12,128.24,129.49,129.88,131.11,130.94,130.71,129.47,129.31,129.81,130.55,131.56,131.94,132.95,132.95,132.71,132.07,132.24,132.83,133.14,133.75,133.77,133.32,132.45,132.92,132.1,132.47,133.38,134.01,133.3,134.29,134.07,133.72,132.27,131.08,130.12,126.25,127.89,127.99,130.39,129.53,127.93,129.87,126.07,126.38,128.2,129.75,128.72,129.79,129.72,126.35,127.74,127.33,128.17,129.79,129.88,129.88,128.98,130.38,132.07,132.19,132.18,132.22,133.18,133.56,133.47,133.05,133.39,133.44,133.44,132.79,132.77,131.66,132.47,132.15,131.44,132.11,130.49,128.15,129.17,131.01,130.42,128.39,129.56,130.39,131.82,131.64,132.95,132.68,133.05,132.53,133.44,132.96,133.34,133.6,134.14,134.89,134.78,135.21,134.81,136.11,136.61,136.45,136.55,136.92,137.27,137,137.22,137.31,137.43,138.49,138.55,138.47,137.95,137.73,138.03,139.07,139.38,139.96,139.96,139.4,138.19,137.28,138.14,138.35,139.61,139.17,139.02,139.42,140.62,140.63,141.64,141.68,141.62,142.25,142.96,143.08,143.05,143.05,143.79,143.79,142.96,143.38,144.58,143.56,144.07,143.67,144.37,145.33,144.92,145.93,145.71,145.98,147.2,147.77,147.77,147.38,147.42,147.59,146.25,143.95,145.4,145.27,145.73,143.15,144.19,146.35,147.99,148.48,147.68,148.76,149.02,149.98,149.73,150.01,150.01,149.57,150.28,149.7,148.13,143.16,138.83,138.3,132.2,131.11,137.14,133.29,138.91,134.2,131.91,121.89,127.91,121.66,110.09,120.31,105.9,112.24,106.43,106.93,102.29,99.3,108.61,109.86,116.72,112.79,116.57,114.7,109.64,112.14,110.45,118.21,118.02,122.04,123.81,123.81,122.56,126.31,123.52,124.24,127.57,125.29,121.45,124.23,124.17,125.89,127.75,127.08,130.45,129.25,125.63,126.16,127.3,126.41,127.87,130.02,130.04,127.38,125.15,126.59,127.09,131.09,129.72,131.88,130.85,131.16,131.16,132.77,134.74,134.46,135.11,135.61,136.73,138.59,138.13,141.75,143.45,142.33,141.58,133.23,134.97,136.09,138.68,138.18,138.26,137.48,138.37,138.97,135.37,136.86,133.54,135.5,137.59,138.28,138.91,138.91,141.12,139.59,140.68,139.89,141.35,140.03,141.91,143.19,142.71,143.11,144.32,144.56,145.39,143.6,142.71,143.76,142.83,144.61,144.07,145.17,146.21,146.74,147.69,148.63,148.73,149.14,147.95,150.02,149.71,149.69,150.09,150.44,149.77,150.25,150.77,152.28,152.83,154.39,154.64,155.68,155.34,156.51,158.92,153.33,152.09,152.09,147.87,150.84,148.19,148.27,150.16,150.94,150.25,148.98,147.32,145.61,147.14,143.65,144.08,146.38,148.74,148.03,149.25,150.04,148.6,151.27,149.16,151.75,152.97,154.31,156.85,155.86,154.83,154.59,154.61,152.09,152.8,152.47,153.27,153.79,150.93,150.48,145.17,146.9,145.12,146.91,149.52,152.82,155.79,155.75,157.57,157.35,158.55,156.97,159.11,160.96,160.19,158.34,158.96,157.88,158.77,161.34,161.08,161.08,161.47,160.73,162.54,162.83,162.73,164.17,163.85,164.3,163,162.79,162.58,161.87,163.97,164.26,165.2,164.62,163.98,163.64,163.76,164.34,164.34,165.77,165.41,165.63,166.69,164.23,165.4,166.34,168.81,169.74,168.63,168.7,169.08,168.45,167.23,167.23,168.59,170.94,171,170.48,171.1,170.85,166.46,168.08,164.84,167.48,169.81,169.98,171.83,172.5,173.77,173.58,173.52,173.81,174.63,174.63,174.53,174.47,173.7,173.38,172.04,172.25,174.21,169.95,169.14,173.16,171.76,169.52,167.24,170.5,169.59,171.99,173.03,174.83,175,176.14,175.86,176.37,173.77,173.66,174.88,173.55,172.6,173.5,176.39,176.24,175.68,176.32,178.4,178.4,180.98,180.8,181.07,181.83,183.24,183.2,183.8,183.05,185.08,185.75,184.76,183.51,185.22,183.51,185.51,185.85,185.81,185.65,186.9,185.56,186.07,184.83,184.96,186.47,187.84,185.88,184.27,180.32,182.51,185.23,184.77,183.19,182.65,184.58,184.44,186.26,185.87,186.22,186.43,186.58,186.58,186.49,186.76,186.08,187.72,187.57,187.6,187.26,188.13,188.5,188.84,188.46,187.45,187.37,184.91,187.5,188.46,188.25,189.35,189.98,190.42,190.47,190.72,191.72,193.16,193.16,192.77,193.41,191.76,193.92,194.59,193.9,194.13,193.5,192.04,188.99,191.86,193.44,193.83,195.79,196.26,195.34,195.3,196.12,195.06,194.7,196.3,195.39,196.56,196.89,196.71,196.9,197.15,197.97,198.29,198.81,197.4,195.28,195.53,197.12,198.8,199.1,199.54,198.38,200.12,200.99,200.72,200.78,201.35,201.28,201.28,200.6,200.33,199.41,197.87,198.32,197.18,198.85,198.54,196.73,193.39,193.24,195.08,197.44,197.73,197.18,193.17,193.47,191.17,193.36,190.85,192.86,193.65,195.26,194.89,193.55,193.08,193.66,196.97,198.44,199.11,200.58,201.31,201.92,201.7,202.66,203.03,202,203.99,204.39,204.75,205.51,206.83,207.7,208.48,208.66,207.93,206.22,206.33,207.82,207.82,208.62,208.08,208.79,208.49,207.83,208.17,208.65,208.65,203.91,206.6,202.68,200.29,203.13,201.41,203.78,208,208.64,207.14,209.12,207.21,205.66,209.02,207.19,205.06,202.73,206.33,208.43,209.73,209.73,212.63,212.42,212.71,212.08,211.52,212.87,212.74,208.61,208.41,207.57,207.27,209.16,209.75,206.77,206.94,206.94,203.13,201.16,198.94,195.18,195.72,193.34,193.05,192.01,196.68,200.4,201.77,203.68,198.71,199.73,198.99,200.66,203.58,199.89,196.1,195.35,198.42,198.6,194.39,193,193,191.04,187.53,190.33,194.59,194.11,191.11,194.67,193.65,192.11,186.44,185.09,189.85,189.04,186.59,185.2,189.17,193.4,195.79,198.07,197.99,200.22,197.77,200.6,201.62,203.06,205.55,204.26,201.06,201.74,203.38,200.82,198.87,199.72,199.19,195.83,195.16,197.34,194.94,194.94,194.9,198.03,197.91,194.99,189.58,190.66,185.29,185.68,190.28,183.37,184.41,185.31,190.84,184.04,182.99,177.13,177.57,174.64,174.42,178.58,177.87,181.46,174.13,173.12,173.14,176.35,174.92,176.58,180.09,184.54,184.54,183.38,182.01,185.37,182.34,182.91,184.65,182.66,178.31,173.12,166.41,165.78,168.2,162.73,163.09,163.09,167.08,166.86,168.45,173.6,173.09,169.6,169.48,167.99,169.77,169.77,170.04,170.64,173.2,173.05,171.06,169.48,168.72,168.22,171.45,170.01,174.71,175.74,177.47,175.82,176.05,174.02,178.57,180.73,183.3,182.78,181.57,184.41,184.26,183.96,183.73,182.95,186.85,186.72,189.95,190.71,191.06,189.68,190.11,187.66,183.64,183.23,183.77,186.36,180.08,178.88,176.9,175.52,176.05,174.16,174.16,173.44,176.63,177.79,180.51,182.42,174.53,175.12,173.14,171.9,173.08,171.13,168.2,166.78,163.9,162.21,161.87,165.05,161.56,159.13,163.25,168.24,167.9,166.18,161.53,160.32,159.27,158.75,162.87,159.02,163.23,165.09,163.99,162.69,166.55,168.52,171.27,170,168.97,173.13,171.84,171.13,166.85,165.09,167.34,168.94,169.89,166.36,175.58,177.21,175.62,177.15,175.69,175.15,175.98,175.3,177.68,178.73,178.73,178.68,175.92,175.64,181.07,180.92,180.7,177.47,174.91,174.59,175.9,174.61,177.1,178.39,177.31,172.89,170.97,169.43,169.6,172.12,169.64,170.63,170.63,169.94,167.9,170.83,170.4,170.4,169.71,170.99,169,172.86,172.73,173.94,176.17,176.77,177.48,177.48,177.12,174.36,173.03,176.3,178.4,178.27,178.24,180.2,180.65,178.31,180.92,182.81,185.5,183.58,182.45,184.8,182.75,181.14,181.53,183.61,183.56,184.07,181.53,181.03,181.03,177.4,177.12,178.07,176.19,176.73,176.19,175.36,176.69,179.54,179.67,176.91,177.16,173.89,171.38,171.12,173.94,172.72,175.76,173.82,175.37,177.65,174.72,175.24,176.23,176.52,176.24,178.75,179.77,182.37,183.04,181.98,181.53,182.18,182.18,182.36,182.35,181.6,184.01,183.63,184.23,184.39,184.38,183.28,183.44,183.6,180.7,180,183.53,185.04,184.97,182.83,181.55,180.24,183.57,183.65,182.81,183.63,183.32,183.03,183.57,182.4,184.57,186.31,186.04,186.07,183.98,182.63,184.23,186.64,186.64,186.64,185.5,187.33,190.05,189.67,190.12,189.39,190.56,190.78,192.56,193.9,194.05,196.42,195.7,195.7,194.77,193.75,194.47,192.98,192.11,194.31,194.24,195.11,197.51,197.74,197.74,197.35,195.79,195.22,195.69,197.01,198.47,200.15,199.95,200.72,202.15,202.63,201.26,201.32,202.13,202.7,202.67,201.37,203.36,203.66,203.11,200.3,199.79,198.73,200.53,199.68,198.28,198.33,198.11,199.25,196.95,195.46,193.96,193.93,195.26,194.72,196.87,194.22,195.52,196.75,199.6,200.37,200.05,200.41,200.41,199.57,198.18,197.54,197.82,199.15,198.02,198.26,199.94,197.5,197.65,197.22,195.37,192.16,191.72,192.49,189.66,189.7,190.82,190.3,190.32,187.7,189.22,188.98,191.21,192.42,193.42,194.25,193.03,192.07,194.1,194.08,191.48,189.86,187.47,187.15,188.51,185.81,183.61,182.73,184.92,186.12,188.08,191.62,193.42,193.76,194.31,194.51,192.93,195.95,195.78,199.52,199.84,200.07,200.33,201.81,201.4,202.22,202.22,202.34,201.95,202.14,201.95,202.72,203.91,202.81,202.69,201.9,203.51,204.34,205.14,206.09,208.9,209.45,209.44,210.38,211.62,208.51,210.66,211.01,211.01,211.9,212.21,212.28,211.68,210.49,208.8,208.08,208.46,211.4,211.09,212.29,212.15,212.31,212.31,211.51,210.32,212.18,214.79,215.26,215.89,216.07,217.2,217.06,218.7,218.57,215.05,217.74,220.06,219.36,219.87,221.68,221.81,223.08,222.87,219.82,221.93,223.22,222.15,222.15,220.81,221.09,225.76,225.84,224.98,225.37,224.99,226.17,227.98,227.71,225.39,226.55,228.88,227.39,227.13,229.68,229.24,228.58,227.1,228.53,229.82,231.87,232.62,232.29,231.58,230.93,232.93,233.19,233.19,232.72,231.03,231.28,228.43,230.97,230.88,231.21,229.03,230.73,227.38,224.64,224.18,222.88,222.39,220.44,222.37,225.03,225.08,224.05,226.33,227.05,223.48,222.71,224.75,227.57,229.92,230.23,230.23,231.4,231.78,231.73,232.85,235.57,235.08,235.36,235.57,236.16,235.52,233.79,235.42,235.42,235.48,233.75,232.35,234.21,234.48,234.83,237.61,237.56,237.3,237.91,238.56,240.58,241.15,241.05,242.9,243.51,243.51,242.9,242.52,241.78,242.73,243.11,243.33,242.33,242.98,244.49,245.73,245.73,247.07,247.32,247.5,250.03,247.84,249.21,249.91,251.51,248.01,246.07,244.31,246.95,246.56,240.85,239.62,242.27,242.47,241.27,245.08,241.72,237.28,230.17,232.55,230.75,236.07,237.17,237.18,241.18,242.1,246.01,246.5,248.89,248.4,249.45,247.22,250.06,249.27,249.67,248.18,248.17,250.67,250.67,245.37,244.98,244.24,240.02,242.8,243.89,246.49,248.34,249.68,250,250.06,249.34,253.57,253.08,253.79,254.43,253.95,254.98,254.66,255.74,253.35,253.39,252.96,255.23,252.78,255.23,257.05,256.52,258.07,260.06,258.08,259.29,259.24,260.27,259.8,259.67,257.29,257.84,257.76,258.45,258.86,258.01,253.21,254.24,253.53,256.64,263.13,265.08,266.08,266.34,265.57,265.63,264.02,260.54,261.56,262.59,262.6,264,264.92,265.72,267.24,266.22,266.22,267.72,268.37,268.49,270.12,269.61,270.28,268.62,267.83,270.01,268.55,268.55,269.57,268.52,260.6,260.38,263.21,265.13,268.06,268.06,267.95,264.98,262.15,261.03,260.44,263.73,265.19,262.24,262.65,262.65,258.6,259.01,259.31,264.06,263.5,266.13,266.13,268.46,270.11,271.55,270.77,266.82,269.28,268.02,269.44,268.08,266.04,267.96,269.01,269.99,267.43,269.23,269.32,268.58,271.39,271.37,271.37,272.03,272.68,271.49,266.86,265.54,264.29,264.33,260.13,264.26,259.61,256.43,259.29,254.67,256.08,249.17,247.29,248.5,245.04,250.25,251.86,249.18,251.87,251.32,251.52,255.96,256.37,253.51,252.67,247.68,249.05,249.99,251.68,239.5,225.19,224.66,221.13,242.18,233.79,238.02,239.92,239.5,234.13,234.44,234.44,228.92,234.67,238.58,243.41,245.21,245.36,246.79,247.15,248.71,252.37,250.76,248.83,249.91,251.36,251.19,259.36,261.24,261.51,262.59,264.43,264.66,263.64,259.38,259.27,257.53,257.53,262.8,261.33,262.38,262.36,263.44,264.96,264.98,263.58,266.29,266.54,268,267.27,268.29,265.26,267.75,265.51,265.43,265.43,264.85,267.4,270.37,270.37,272.54,273.96,275.37,275.07,276.37,278.68,278.68,276.48,276.29,277.96,278.73,277.81,278.2,277.1,277.98,279.48,279.45,279.84,280.02,282.21,282.4,283.53,283.58,282.74,282.38,281.34,276.84,280.92,279.56,281.59,281.37,283.56,282.85,286.06,286.99,287.07,286.24,286.21,284.53,283.84,282.71,287,285.78,286.96,287.64,288.55,286.7,286.7,284.72,286.17,288.56,287.65,288.25,289.03,289.89,292.35,292.21,293.58,293.21,292.92,294.32,295.76,297.07,295.43,294.59,293.12,294.85,295.62,296.83,297.84,298.03,298.05,299.13,297.99,299.73,298.9,290.8,295.33,294.87,296.06,294.2,295.75,298.9,298.91,297.32,299.05,301.41,305.12,305.82,305.8,302.77,303.57,304.09,300.52,301.62,298.25,298.62,303.22,303.85,304.04,299.01,298.86,296.12,293.67,294.78,290.19,293.04,297.57,300.27,302.34,302.34,303.96,302.34,303.09,303.99,304.32,304.91,303.85,303.58,305.63,306.26,303,302.51,301.79,298.3,300.66,303.31,305.27,306.65,307.64,307.64,307.55,306.48,306.05,303.8,304.38,306.31,308.21,307.15,307.17,309.16,309.65,309.05,307.4,308.19,308,308,301.64,305.14,306.81,306.91,308.45,309.71,309.68,309.28,307.95,309.61,307.01,305.45,301.71,307.65,309.1,308.08,308.06,303.24,303.39,303.39,303.7,305.39,304.53,306.64,303.46,305.78,308.27,306.61,305.28,305.4,302.52,304.87,303.15,299.12,301.6,300.96,300.71,296.13,294.33,297.32,298.06,294,293.19,288.76,292.06,290.97,292.55,287.45,282.65,281.53,289.73,291.81,292.14,292.14,293.43,293.65,301.02,302.88,302.53,305.61,309.21,311.68,312.49,316.25,315.5,313.5,316.78,315.47,317.98,318.38,316.82,316.69,319.93,320.87,319.57,322.16,326.86,325.62,328.36,328.98,328.45,330.37,332.9,328.79,328.55,326.35,329.87,330.44,331.67,331.67,333.7,333.75,335.67,336.4,337.28,337.72,335.23,336.59,327.69,328.66,327.82,322.51,328.16,329.81,335.26,333.35,329.3,332.87,332.87,331.64,326.88,326.56,326.52,326.37,330.2,332.82,332.1,332.1,332.1,334.51,333.02,332.08,334.78,336.19,333.53,334.78,336.06,334.35,330.97,330.33,333.26,332.8,328.78,328.94,329,329.69,324.69,330.08,332.39,337.31,343.34,342.77,342.17,344.28,344.08,342.98,343.88,346.12,345.53,343.72,341.36,342.08,339.11,340.59,339.63,340.72,340.65,343.1,342.25,341.11,338.68,340.24,343.84,342.55,342.55,340.55,338.9,336.92,339.81,338.17,336.65,335.15,338.96,339.53,344.6,344.59,341.99,341.91,343.65,341,340.43,339.57,340.24,342.73,345.01,347,346.24,344.62,346.67,346.48,346.4,342.56,343.68,339.92,341.31,342.28,344.26,340.1,338.34,340.69,342.73,343.68,342.63,336.4,334.69,335.91,341.22,326.36,327.38,335.06,333.78,338.15,336.95,335.59,329.15,325.77,325.02,318.46,306.68,321.18,319.58,318.77,318.77,323.86,325.96,328.6,328.47,328.68,323.84,320.53,322.07,322.11,312.72,313.59,315.53],"SK하이닉스":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.45,101.2,98.47,98.47,98.15,99.24,100.98,99.56,99.56,98.91,97.49,97.49,99.89,103.05,101.42,102.4,104.69,108.07,108.51,112.54,110.36,109.71,107.52,107.52,106.54,108.18,107.2,110.8,112.54,112.76,116.25,116.25,116.25,117.12,117.78,115.16,117.12,117.12,116.25,119.08,114.94,109.05,110.58,105.67,104.47,108.18,109.92,108.83,111.01,110.36,109.49,103.6,100.33,101.85,101.85,104.03,102.73,107.63,106.43,104.69,104.69,107.31,111.23,109.71,106.43,107.2,101.96,103.82,103.71,106.11,105.67,107.96,110.58,110.8,111.89,111.01,110.14,112.98,111.23,109.71,107.74,108.62,106.87,106.54,106.87,108.51,108.62,107.31,109.49,108.72,112.1,113.41,114.29,114.29,117.12,116.9,117.78,117.78,120.83,120.83,121.92,121.92,124.1,124.1,121.26,123.01,120.61,121.26,120.61,119.3,121.48,118.21,122.14,120.17,121.7,121.7,124.54,126.28,125.19,124.32,123.01,124.54,122.36,122.36,123.23,123.66,127.15,125.41,128.24,129.33,132.17,131.95,136.97,139.59,141.33,141.77,141.77,147.22,150.93,146.56,149.4,147,144.6,143.51,148.31,148.53,145.26,146.78,150.49,150.27,153.98,155.07,155.29,154.42,154.85,155.51,155.29,159.21,153.54,145.69,149.18,140.89,143.95,142.86,148.31,142.86,139.59,139.8,144.6,140.02,140.46,133.91,141.98,141.98,144.17,144.82,146.13,146.56,148.75,148.31,148.53,149.18,148.09,147.44,149.4,149.62,149.84,148.53,152.45,156.38,155.73,158.34,160.96,162.92,165.1,167.5,168.38,173.83,172.74,176.01,181.24,181.24,188.22,188.22,179.72,181.46,180.81,180.81,180.81,180.81,180.81,180.81,180.81,193.46,194.33,193.02,187.79,183.64,182.12,176.44,172.3,177.1,184.73,178.41,178.19,171.65,170.99,174.05,179.28,186.04,181.9,184.08,182.12,179.72,181.46,179.72,178.84,179.5,181.9,178.84,179.93,181.03,179.06,185.39,189.31,184.73,185.61,181.24,180.15,179.72,167.5,168.81,172.52,169.9,169.03,165.76,171.65,171.65,169.68,167.5,165.76,165.1,168.38,174.92,174.92,167.94,167.28,167.28,161.4,163.79,166.85,166.85,167.07,169.47,168.16,172.96,170.56,167.72,159,158.34,162.27,158.56,162.27,161.61,164.01,159.87,155.07,155.51,157.91,165.32,164.67,164.23,159.43,160.31,162.27,157.47,153.11,153.11,155.07,161.18,160.09,162.49,169.47,169.25,169.25,169.25,166.85,164.67,167.72,165.54,168.59,169.03,171.65,167.5,167.5,168.81,170.77,179.72,180.37,182.12,181.68,185.17,196.29,197.82,195.42,195.86,196.07,195.42,192.8,193.24,181.24,183.21,177.54,175.14,175.14,177.32,177.32,178.41,175.35,180.81,175.14,175.79,175.35,177.1,183.21,183.64,183.21,180.59,184.51,191.71,184.08,184.08,179.06,179.72,188.66,189.97,184.3,184.3,181.24,180.81,181.03,181.03,182.12,181.9,187.13,187.79,186.26,184.51,189.75,189.09,191.71,194.33,194.33,207.85,206.32,207.63,206.11,206.76,207.2,203.71,199.35,195.86,198.47,198.47,198.26,192.8,194.55,192.8,192.8,188.22,189.75,183.21,183.42,191.49,193.02,195.2,184.95,183.86,185.82,182.12,186.91,182.55,187.79,185.39,188,186.04,191.06,190.4,189.31,186.7,193.68,194.77,193.24,194.77,196.95,191.71,178.19,182.33,175.57,181.24,187.79,187.35,188.22,186.7,181.46,181.68,173.17,176.01,174.05,170.12,163.79,164.45,165.54,165.54,162.92,162.49,162.92,170.99,174.05,176.88,178.41,182.12,179.72,180.59,180.37,181.03,175.79,177.1,174.48,171.86,165.54,166.85,167.07,163.79,162.49,169.47,168.38,170.12,171.86,172.52,167.28,167.28,167.28,167.28,163.58,159.43,160.74,156.38,156.38,152.67,153.33,155.29,155.29,153.33,150.49,157.91,153.33,152.02,153.54,149.84,154.42,152.67,150.71,145.47,141.11,146.13,145.69,148.75,148.75,148.96,158.34,153.76,152.89,154.42,159,159,162.49,156.82,153.54,156.6,152.89,152.24,147.22,148.53,151.15,151.15,154.63,154.42,156.82,155.94,151.8,153.76,150.49,148.75,143.95,145.69,142.86,141.55,144.38,142.86,134.79,135.66,133.26,131.52,127.81,130.86,131.73,131.73,131.08,134.35,131.95,131.95,132.17,125.85,127.15,128.03,129.12,138.71,142.42,141.98,135.44,139.59,141.33,141.55,140.89,146.13,145.26,145.69,153.76,162.7,156.6,160.09,165.54,161.18,165.54,165.54,165.54,165.54,167.28,160.31,161.61,165.54,166.19,168.81,160.96,162.92,160.74,165.1,167.28,167.28,164.45,164.01,160.74,152.67,152.67,152.89,152.02,148.53,148.53,145.47,145.26,147.66,145.69,146.78,148.53,147.87,148.31,153.76,165.54,165.98,159,158.56,160.09,157.69,161.83,167.07,166.63,174.26,170.99,172.3,169.9,169.68,171.43,170.99,170.34,173.83,175.35,174.92,172.74,178.41,175.57,176.66,171.21,174.92,171.43,174.48,172.3,172.3,176.01,175.35,175.35,174.26,175.14,165.76,162.27,160.31,162.7,162.49,156.82,156.16,154.63,153.33,150.27,148.31,147.44,145.91,143.73,144.17,143.73,142.42,145.26,141.98,141.98,141.98,142.64,145.69,146.56,143.29,138.5,137.62,138.93,138.28,146.56,146.78,143.73,145.91,145.47,150.27,153.11,151.58,152.67,155.73,150.71,153.11,149.18,147,152.24,159,164.67,162.92,166.19,165.98,162.7,162.92,167.5,170.99,171.86,169.25,172.74,174.05,167.94,172.08,167.72,169.47,165.98,164.45,157.03,159.87,157.69,159.87,162.49,162.49,167.72,167.72,166.63,163.79,166.63,165.32,160.96,162.27,156.6,159.21,159.87,159.87,168.81,169.25,167.94,174.48,181.03,178.63,183.86,181.24,180.15,180.15,180.15,173.39,173.17,174.92,180.37,179.28,180.59,181.9,178.63,181.68,177.54,179.28,178.84,173.39,173.39,175.14,175.14,176.44,176.44,172.3,174.48,175.57,177.1,179.72,176.66,168.81,169.03,172.52,169.47,174.48,180.81,180.81,181.03,177.75,178.84,181.24,184.73,185.61,182.12,182.33,179.5,177.32,181.46,181.9,181.9,185.82,186.48,186.04,180.37,176.44,178.19,178.19,179.5,180.37,180.59,176.44,175.57,171.65,169.47,171.86,175.79,176.01,176.01,175.79,181.9,191.71,193.24,202.4,202.84,204.14,207.2,206.32,204.58,204.58,206.76,209.38,205.23,205.23,206.54,206.11,205.67,205.02,212.43,215.92,215.7,219.19,219.19,214.18,216.36,215.92,217.88,216.58,220.28,215.27,215.27,215.27,210.03,213.52,205.02,203.93,206.54,211.78,213.09,219.19,216.58,215.49,217.67,218.1,222.46,227.92,229.01,222.46,225.74,226.83,224.65,217.01,213.74,206.32,202.4,191.71,200.87,202.4,205.67,206.98,201.96,201.96,194.33,186.48,180.59,179.93,175.79,175.35,159.43,150.49,163.14,151.36,171.65,184.3,176.01,181.68,182.55,181.68,170.99,174.48,173.61,181.24,187.13,184.3,185.39,183.42,177.54,179.5,179.5,177.32,183.42,178.84,177.32,182.99,180.15,177.54,180.15,181.9,182.55,182.55,182.55,176.66,176.66,179.72,179.72,185.39,184.3,186.91,182.33,175.79,178.63,176.88,180.37,183.42,181.9,177.32,177.54,178.63,177.54,182.99,177.75,182.33,181.68,193.46,191.28,197.16,198.47,195.86,198.04,193.02,185.82,178.84,186.26,189.31,188,186.26,185.17,183.42,187.57,183.86,184.51,182.33,185.61,186.04,184.08,186.26,187.57,184.95,182.55,181.03,180.59,181.03,180.81,181.03,180.37,180.81,179.28,183.42,181.46,179.72,182.55,180.59,181.24,181.46,186.04,180.59,178.41,177.97,176.01,176.88,175.79,177.54,177.32,176.66,176.01,174.92,174.92,170.34,163.58,156.6,162.49,164.67,167.94,171.86,172.52,169.68,163.79,164.01,164.67,171.65,171.65,170.99,173.17,168.59,167.07,170.99,174.48,178.63,177.75,179.28,182.55,184.3,177.32,182.33,183.86,180.81,179.93,183.21,183.21,183.21,183.21,181.46,181.03,181.9,180.81,180.81,186.48,192.37,188.66,189.97,186.04,189.09,185.82,182.77,181.68,182.99,181.46,180.15,180.81,178.19,174.26,173.61,177.54,181.46,187.79,188.22,187.57,188.66,189.75,192.15,195.64,213.74,213.96,213.74,214.18,211.12,218.1,215.05,212,216.79,215.49,212.65,219.19,237.73,243.18,250.82,257.36,250.82,262.81,254.09,251.91,255.18,256.27,256.27,260.63,258.45,253,245.37,253,257.36,257.36,251.91,253,258.45,258.45,274.81,284.62,285.71,293.35,300.98,290.08,281.35,290.08,284.62,278.08,283.53,284.62,284.62,286.8,280.26,294.44,281.35,280.26,268.27,267.18,272.63,283.53,283.53,272.63,278.08,272.63,273.72,274.81,274.81,274.81,287.9,288.99,283.53,274.81,290.08,297.71,302.07,296.62,323.88,308.62,308.62,315.16,320.61,309.71,305.34,295.53,297.71,290.08,298.8,305.34,297.71,306.43,305.34,309.71,300.98,300.98,294.44,291.17,290.08,294.44,287.9,293.35,288.99,306.43,307.52,311.89,311.89,312.98,314.07,305.34,299.89,304.25,298.8,299.89,299.89,300.98,302.07,288.99,290.08,288.99,286.8,294.44,283.53,283.53,279.17,286.8,287.9,287.9,281.35,282.44,283.53,268.27,260.63,256.27,258.45,256.27,263.9,263.9,267.18,267.18,260.63,268.27,268.27,273.72,272.63,276.99,280.26,274.81,281.35,280.26,280.26,278.08,267.18,268.27,279.17,276.99,280.26,282.44,275.9,271.54,266.09,266.09,270.45,274.81,280.26,274.81,272.63,278.08,271.54,267.18,268.27,272.63,269.36,264.99,260.63,261.72,268.27,269.36,269.36,264.99,259.54,258.45,255.18,260.63,258.45,255.18,253,248.64,248.64,245.37,253,261.72,263.9,261.72,257.36,253,245.37,230.1,219.19,221.37,221.37,221.37,226.83,223.56,223.56,224.65,229.01,225.74,226.83,225.74,225.74,232.28,235.55,232.28,233.37,231.19,227.92,231.19,224.65,229.01,232.28,234.46,234.46,226.83,233.37,233.37,233.37,233.37,230.1,226.83,227.92,225.74,218.1,224.65,218.1,218.1,213.52,210.47,208.72,205.02,205.02,199.56,200.65,204.58,214.61,211.78,213.09,213.52,210.03,214.83,218.1,222.46,221.37,232.28,224.65,232.28,234.46,230.1,231.19,233.37,234.46,237.73,236.64,234.46,232.28,242.09,244.27,241,239.91,243.18,260.63,259.54,260.63,256.27,251.91,253,248.64,254.09,261.72,257.36,258.45,264.99,261.72,269.36,262.81,264.99,263.9,269.36,270.45,266.09,262.81,271.54,276.99,278.08,279.17,274.81,278.08,276.99,285.71,285.71,285.71,280.26,273.72,272.63,276.99,271.54,279.17,280.26,282.44,280.26,276.99,275.9,276.99,272.63,259.54,259.54,257.36,257.36,247.55,262.81,262.81,262.81,262.81,270.45,271.54,268.27,268.27,268.27,282.44,287.9,288.99,276.99,284.62,290.08,286.8,286.8,286.8,286.8,267.18,268.27,268.27,268.27,272.63,281.35,281.35,260.63,257.36,257.36,257.36,257.36,253,253,253,253,270.45,270.45,269.36,269.36,262.81,257.36,257.36,261.72,263.9,257.36,253,255.18,254.09,246.46,247.55,244.27,243.18,242.09,246.46,239.91,235.55,237.73,245.37,245.37,246.46,241,235.55,242.09,236.64,238.82,245.37,241,239.91,238.82,238.82,234.46,234.46,239.91,241,237.73,245.37,241,245.37,247.55,242.09,245.37,246.46,236.64,235.55,224.65,231.19,233.37,235.55,235.55,233.37,233.37,233.37,226.83,231.19,230.1,225.74,215.92,216.14,213.52,212.43,210.25,206.11,207.63,201.09,196.73,199.78,207.2,207.85,205.02,198.47,190.84,194.33,201.74,200.87,204.8,206.76,204.36,203.49,205.02,205.02,215.27,220.28,218.1,222.46,223.56,218.1,218.1,219.19,218.1,216.79,213.52,211.78,210.47,212.65,212.65,214.83,210.03,207.42,200.22,203.49,203.49,203.49,210.91,211.78,208.72,210.25,207.63,204.14,203.27,205.23,207.42,201.74,203.27,207.63,201.53,200,198.69,200.22,197.16,197.16,197.16,197.16,206.76,202.84,200.65,198.91,196.29,191.93,191.93,187.57,182.12,179.93,178.84,177.1,176.23,181.24,181.24,188,195.86,196.07,198.91,198.91,196.73,205.02,206.98,208.29,207.63,208.94,202.62,196.73,197.38,200.22,203.93,204.8,196.29,181.9,180.37,182.99,184.3,180.37,184.3,188.66,191.28,194.55,194.33,203.93,198.26,199.78,199.56,191.28,192.8,188.22,185.82,185.82,189.53,185.61,181.24,182.55,185.39,184.73,178.63,176.66,176.66,172.08,171.86,177.75,176.88,179.5,178.41,174.92,170.99,172.3,170.77,170.12,172.74,169.68,167.94,167.94,165.76,163.58,163.58,165.1,164.89,176.66,177.54,181.24,187.57,188.66,190.4,189.31,186.91,187.13,187.57,185.61,186.48,191.06,191.06,191.06,199.35,199.35,199.56,197.82,193.02,199.35,199.35,201.09,194.33,198.04,206.98,206.98,203.93,197.6,203.71,200,202.62,200.65,201.74,198.91,194.33,202.18,198.47,196.29,194.98,194.98,192.15,190.4,195.64,193.89,189.31,186.7,181.68,183.86,176.88,172.52,172.3,183.21,182.55,182.33,189.53,193.02,190.4,186.48,192.8,189.53,193.68,193.24,190.19,184.3,184.51,182.77,194.33,197.82,200.22,196.95,193.46,194.77,193.02,191.06,192.37,191.28,194.33,190.19,186.48,190.62,193.68,195.2,195.2,196.73,195.86,193.46,193.46,193.46,190.4,189.53,188.22,190.19,188.44,197.16,200.44,204.14,212.21,214.18,213.52,213.09,225.74,238.17,238.17,240.57,236.86,240.57,240.57,237.08,237.08,235.55,239.26,251.69,250.38,260.63,259.11,259.54,259.32,250.38,253.22,251.04,248.64,247.76,247.55,246.46,249.29,253.44,251.25,256.49,257.14,254.53,248.2,243.84,240.57,247.33,251.69,248.85,257.36,255.62,256.92,256.27,254.96,251.04,248.64,247.33,246.46,270.45,279.17,269.14,272.85,260.63,261.72,261.94,265.87,258.67,258.45,258.45,251.47,250.6,250.6,252.56,250.38,255.62,253.87,254.09,253,263.69,254.09,252.78,258.67,260.41,265.65,261.72,259.98,260.41,257.8,258.45,247.98,252.78,254.53,258.45,266.52,266.96,259.54,259.98,257.36,254.09,255.83,255.18,250.82,250.16,250.16,250.16,250.16,250.16,251.69,262.16,262.6,262.6,260.63,259.98,270.88,271.97,270.67,283.53,283.53,274.15,275.25,270.45,276.55,278.08,261.72,259.76,259.76,253.65,262.38,273.28,274.37,290.08,284.41,278.3,279.17,284.62,287.46,283.53,292.48,288.55,283.32,286.59,287.9,286.37,283.75,279.17,285.06,286.59,284.41,292.04,289.2,285.93,274.59,273.94,273.94,278.08,281.13,285.71,286.15,298.15,305.34,305.34,301.42,306.43,306.43,306.65,306.65,307.31,306.22,308.62,308.62,310.58,298.36,297.49,299.89,296.62,299.67,291.17,296.62,292.48,292.48,288.11,285.71,297.06,308.18,311.01,307.09,308.62,299.67,296.62,294.44,298.58,293.78,289.42,294.22,288.55,300.98,300.98,311.45,311.45,311.45,327.15,324.32,324.75,320.17,329.99,326.28,324.97,341.33,352.02,352.89,335.44,344.6,340.68,340.68,363.14,361.61,355.29,359.65,374.92,363.36,361.4,356.82,353.11,351.58,358.34,349.4,341.33,370.77,370.34,369.47,385.17,395.2,388.66,399.13,404.58,406.32,390.84,410.03,398.69,395.2,398.91,398.91,410.91,408.72,410.47,390.62,389.75,397.6,377.97,374.26,372.96,392.15,372.08,387.79,383.64,379.93,379.93,378.63,377.75,377.75,391.71,388.22,382.55,392.37,400.87,404.14,404.14,420.94,414.18,414.61,418.76,431.19,436.21,433.15,439.48,441.66,441.66,426.83,412.65,423.56,421.59,422.46,422.46,452.56,453.65,463.47,468.92,484.19,482.01,486.37,511.45,509.27,517.99,510.36,486.37,490.73,516.9,515.81,515.81,513.63,506,514.72,501.64,514.72,509.27,520.17,521.26,525.63,508.18,501.64,508.18,480.92,463.47,456.92,447.11,447.11,454.74,414.39,418.32,426.61,412,424.43,421.59,377.75,340.46,357.03,369.25,356.38,374.05,386.04,396.73,407.2,407.2,435.55,422.9,435.55,420.07,416.79,404.58,391.71,381.68,391.06,370.12,378.84,379.5,367.07,337.62,347.66,341.11,342.42,339.15,342.86,368.16,355.07,355.07,355.07,355.07,333.26,342.64,353.33,356.6,360.52,394.55,400.87,380.81,380.81,368.81,368.81,379.72,403.27,388.22,388.22,407.2,405.67,405.67,420.72,411.56,427.48,408.51,416.36,409.6,427.48,432.28,438.39,427.48,415.05,425.3,406.32,397.38,423.12,421.37,427.04,427.04,437.3,420.07,405.23,398.91,377.32,388.66,374.48,372.08,372.08,368.16,385.39,386.04,386.26,367.07,351.36,348.75,346.35,359.65,366.41,377.32,364.45,368.38,371.65,374.7,384.08,382.77,391.06,401.31,400.22,381.68,367.5,369.9,367.5,367.5,370.99,380.59,379.28,379.28,373.39,396.73,435.77,425.3,424.65,447.11,443.84,423.77,425.3,432.28,458.02,467.83,462.38,475.46,491.82,478.74,482.01,482.01,482.01,482.01,482.01,434.46,416.36,416.79,433.59,443.84,442.75,432.06,435.55,433.81,454.74,458.02,462.38,458.02,476.55,462.38,456.92,447.11,437.3,442.75,434.46,414.83,414.83,405.89,421.16,419.63,419.63,409.81,409.6,433.81,435.55,446.02,449.29,442.75,448.2,458.02,470.01,461.29,453.65,466.74,451.47,434.68,415.92,429.66,431.62,424.43,397.38,359.43,369.68,359.87,399.56,394.33,393.02,393.89,379.5,381.68,381.68,385.17,379.06,394.77,388.88,402.18,396.95,394.33,387.13,387.13,405.67,405.67,405.67,416.14,415.05,414.61,425.3,432.93,449.29,437.3,446.02,434.9,440.57,437.3,429.44,436.21,442.75,441.66,453.65,462.38,446.02,452.56,452.56,474.37,489.64,489.64,499.45,502.73,523.45,513.63,513.63,540.89,543.08,537.62,536.53,560.52,565.98,607.42,623.77,639.04,619.41,636.86,622.68,608.51,607.42,589.97,591.06,615.05,612.87,647.76,642.31,654.31,651.04,645.58,587.79,586.7,594.33,585.61,586.7,587.79,580.15,571.43,572.52,574.7,596.51,562.7,562.7,574.7,563.79,571.43,559.43,582.33,586.7,606.32,603.05,603.05,583.42,573.61,557.25,534.35,547.44,565.98,570.34,567.07,585.61,586.7,558.34,568.16,572.52,579.06,596.51,604.14,628.14,663.03,669.57,716.47,721.92,759,727.37,775.35,775.35,765.54,787.35,779.72,777.54,733.91,761.18,757.91,785.17,862.6,862.6,862.6,862.6,862.6,862.6,933.48,905.13,897.49,921.48,986.91,1015.27,1058.89,1044.71,1050.16,1043.62,1112.32,1166.85,1136.31,1217.01,1238.82,1219.19,1352.24,1278.08,1262.81,1293.35,1264.99,1321.7,1350.05,1345.69,1334.79,1221.37,1321.7,1243.18,1225.74,1245.37,1136.31,1134.13,1131.95,1142.86,1186.48,1155.94,1173.39,1217.01,1203.93,1182.12,1186.48,1258.45,1234.46,1280.26,1232.28,1245.37,1208.29,1155.94,1201.74,1203.93,1193.02,1264.99,1273.72,1282.44,1282.44,1306.43,1395.86,1419.85,1419.85,1476.55,1517.99,1583.42,1618.32,1648.85,1622.68,1633.59,1609.6,1618.32,1633.59,1648.85,1666.3,1620.5,1613.96,1646.67,1672.85,1605.23,1744.82,1834.24,1877.86,1982.55,1810.25,1978.19,1962.92,1836.42,1829.88,1934.57,1910.58,1875.68,1936.75,1919.3,1919.3,1919.3,1919.3,1949.84,2069.79,2074.15,2191.93,2220.28,2396.95,2314.07,2314.07,2047.98,1851.69,2052.34,2015.27,1823.34,2045.8,2082.88,2028.35,1984.73,2124.32,2115.59,2303.16,2209.38,2196.29,2034.9,2150.49,2170.12,2034.9,2034.9,1904.03,1760.09,1956.38,1810.25,1910.58,1932.39,1997.82,2253,2176.66,2239.91,2268.27,2405.67,2477.64,2519.08,2460.2,2543.08,2669.57,2667.39,2671.76,2665.21,2817.88,2835.33,2820.07,2804.8,2804.8,3155.94,3155.94,3491.82,3607.42,3677.21,4100.33,4002.18,4309.71,4296.62,3967.28,4013.09,3805.89,3805.89,4231.19,4233.37,4233.37,4475.46,4892.04,4992.37,5088.33,5153.76,5147.22,5147.22,5012,4514.72,4167.94,4830.97,4466.74,4582.33,4689.2,4990.19,5195.2,5498.36,5856.05,6028.35,6366.41,5572.52,5716.47,6362.05,5829.88,5731.73,5779.72,5583.42,4769.9,5288.99,5110.14,4800.44,4527.81,4767.72,4754.63,4023.99,4172.3,4540.89,4017.45,4017.45,3847.33,4004.36,3991.28,4185.39,3836.42,3960.74,3380.59,3055.62,2883.32,3747,3417.67,3439.48,3637.95,3260.63,3101.42,3097.06,3107.96,3280.26,3474.37,3587.79,3587.79,3624.86,3271.54,3688.11,3773.17,3644.49,3659.76,3681.57,3773.17,3605.23,3651.04,3692.48,3517.99,3480.92,3592.15,3888.77,3910.58,4047.98,4041.44,3952.02,3701.2,3685.93,3836.42,3805.89,4050.16,4074.15,4013.09,4061.07,4061.07,4061.07,3856.05,3849.51,3873.5,3997.82,4015.27,4015.27,3866.96,3757.91,3666.3,3666.3,3500.55,3147.22,3094.87,2752.45,2774.26,2785.17,2667.39,2822.25,2667.39,2785.17,2780.81,2924.75,3243.18,3328.24,3092.69,3210.47,3049.07,3044.71,2756.82,2468.92,2477.64,2643.4,2785.17,2735.01,2652.13,2442.75,2394.77,2495.09,2580.15,2427.48,2366.41,2525.63,2246.46,2296.62,2420.94,2697.93,2748.09,2815.7,2916.03,2732.82,2691.38,2769.9,2680.48,2765.54,2540.89,2540.89],"마이크론 테크놀로지":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,101.35,101.25,101.65,103.15,102.8,115.83,116.18,116.18,116.38,113.79,111.24,109.49,109.49,112.64,111.69,110.44,110.09,111.59,112.29,113.84,111.44,110.79,110.79,108.59,111.49,108.44,109.69,109.34,114.14,117.68,117.48,119.73,120.78,120.43,123.63,123.83,122.88,121.58,122.88,120.93,122.13,120.13,119.38,115.48,114.99,114.79,116.63,116.63,118.73,118.63,117.28,116.08,118.68,117.08,122.63,123.38,127.72,128.42,128.07,126.77,125.62,125.77,128.37,127.77,130.47,130.07,128.87,130.92,127.47,130.17,132.22,142.01,143.66,143.31,142.36,144.71,144.36,143.06,142.81,141.16,142.96,142.46,138.06,135.76,133.32,133.57,133.57,135.51,135.56,136.16,139.66,136.46,132.72,134.82,133.82,138.01,138.21,141.31,138.71,139.86,138.81,140.86,140.16,143.91,146.45,145,144.51,144.01,144.96,134.87,137.26,138.96,140.16,141.31,144.81,147,148.65,148.65,153.35,153.7,153.65,155.89,155.89,157.69,162.34,162.09,152.85,155.84,157.54,155.14,152.65,149.15,155.84,154,159.89,159.29,158.49,162.34,158.14,161.04,157.19,149.15,145.55,145.55,152.4,150.35,150.85,152.35,156.69,157.09,155.49,158.79,158.44,159.34,158.94,159.84,159.89,158.19,149.35,148.9,151.05,146.25,140.46,141.56,143.01,139.01,139.46,142.81,144.06,142.76,137.31,139.91,146.05,148.25,153.3,147.95,151.75,147.65,152.1,152.1,150.95,151.3,155.24,157.24,157.89,159.69,162.84,162.84,160.19,161.09,163.79,162.09,167.03,171.28,172.78,172.73,173.08,176.97,179.57,179.67,179.37,180.17,174.18,170.73,185.26,189.61,196.45,199.85,201.65,197.6,196.65,198.15,204.6,209.69,207.84,202.7,201.8,207.24,201.75,208.04,206.34,207.29,207.59,207.79,205.09,202.8,204.05,208.04,221.33,221.68,221.48,218.33,216.03,219.53,220.23,217.28,223.68,227.77,228.77,226.57,230.67,230.57,237.96,246.75,245.45,245.45,248.15,240.01,239.41,218.48,211.74,209.74,199.3,205.84,207.69,215.78,215.83,214.84,209.09,210.04,210.99,211.79,218.33,219.68,228.52,221.88,220.38,220.38,211.04,212.19,208.84,205.39,218.13,224.68,234.17,228.77,227.52,214.64,216.33,213.89,213.84,213.84,214.39,221.08,219.73,213.54,214.19,219.53,215.18,214.84,218.13,216.23,208.14,218.38,212.24,203.9,196.8,219.18,209.84,199.8,201.85,210.74,212.94,217.03,217.28,220.83,220.83,224.28,222.48,221.03,232.42,239.66,242.66,243.81,237.86,245.3,259.89,268.43,269.58,275.82,272.68,296.55,296.85,298.6,293.91,302.6,300.4,305.44,305.04,294.31,270.78,277.52,261.74,257.19,260.44,260.44,250.05,257.49,266.68,248.95,242.06,239.56,252.15,252.15,262.69,260.89,257.99,261.04,269.78,256.84,252.85,244.86,235.31,237.76,250.45,237.36,229.67,233.72,229.22,232.87,237.66,242.16,242.61,254.8,263.04,258.84,264.74,269.78,282.22,273.23,266.68,277.12,294.86,299.55,307.14,306.44,306.44,312.79,312.54,287.66,293.41,295.2,296.75,296.8,297.85,306.64,306.64,302.45,299.95,295.6,290.86,291.96,295.95,294.46,296.9,285.21,265.53,272.68,261.04,265.43,261.94,272.13,257.14,257.14,263.94,265.88,271.28,278.42,270.63,276.97,281.47,280.47,284.52,286.96,280.82,274.83,271.18,265.58,266.68,268.53,269.53,264.79,263.69,261.19,266.73,263.79,263.09,264.94,266.68,261.04,256.59,256.44,252.85,237.21,235.26,235.31,240.11,249.45,250.95,248.25,253.25,260.09,261.44,258.89,263.54,262.34,262.34,259.39,247.45,223.03,224.08,224.28,217.78,208.49,217.88,221.28,217.68,226.42,225.07,230.07,223.48,225.57,222.98,221.53,224.73,225.92,225.52,228.57,225.52,220.58,217.68,215.13,211.14,207.84,209.64,212.14,211.49,215.83,211.54,206.29,202.05,198.6,193.21,176.97,183.72,176.82,173.13,179.87,188.41,200.4,201.4,199.4,198.8,204.45,202,195.35,187.01,189.06,189.96,199.35,197,183.97,180.42,181.72,181.72,181.82,182.67,184.82,193.36,189.36,192.61,199.95,184.22,184.22,188.16,176.37,173.83,175.87,179.97,174.93,170.83,169.23,170.38,156.89,156.24,151.45,144.96,144.96,154.3,159.49,157.69,158.49,163.59,154.85,163.34,169.83,168.53,177.02,179.37,179.87,173.18,169.78,167.73,169.23,178.62,178.62,169.18,171.03,182.77,194.61,190.21,186.76,191.01,190.91,197.8,197.15,196.65,207.39,196.7,192.71,192.71,201.8,208.19,210.94,209.74,209.74,209.59,210.84,207.44,212.64,213.54,214.59,206.39,204.2,207.69,205.09,199.75,189.46,188.96,193.06,194.96,196.05,193.96,191.86,197.5,197.85,201.65,200.45,219.73,207.89,202.55,201.4,195.95,196.5,206.44,211.04,211.99,219.28,214.24,216.38,214.29,208.39,210.64,211.19,209.84,208.89,213.59,215.53,216.78,216.78,216.78,213.64,214.94,213.54,210.29,210.34,210.09,209.29,212.59,216.43,210.44,201.1,198.55,196.15,194.51,186.71,192.36,191.86,186.36,180.12,172.93,178.02,173.48,168.93,169.83,169.83,164.54,166.28,166.43,162.89,163.29,172.28,166.53,167.18,169.78,174.53,174.03,164.64,166.73,163.14,161.99,171.28,169.53,170.58,166.08,165.78,163.24,185.01,190.16,192.76,200.35,197.8,197.75,197.75,196.9,201.85,206.54,214.29,217.18,222.33,221.78,215.08,216.63,223.13,227.37,235.71,234.52,239.71,238.61,237.21,233.87,237.06,224.23,217.78,220.18,209.49,212.89,208.54,212.94,207.39,210.44,220.63,209.99,210.99,217.53,224.83,220.93,220.63,223.68,214.59,216.93,211.99,215.53,223.13,226.12,226.12,224.73,233.82,244.91,244.61,245.4,246.7,252.15,251.95,252.25,250.5,253.95,252.15,248.85,245.55,247.75,242.31,247.1,242.76,215.83,214.04,211.29,209.69,217.08,222.53,220.58,212.99,214.19,216.18,225.27,224.08,232.07,225.57,227.27,217.13,225.87,223.08,223.08,235.26,239.91,243.21,240.31,239.16,237.51,241.66,247.7,243.16,238.16,241.76,235.71,231.07,234.27,231.27,233.77,238.31,238.86,232.67,227.62,227.52,229.12,237.36,233.37,240.56,240.56,237.31,231.72,225.92,231.27,232.87,239.41,232.02,237.06,246.05,254.6,255.74,264.44,264.74,264.94,272.38,275.02,276.72,276.82,276.82,275.27,269.88,265.78,268.63,276.67,272.38,267.58,291.06,287.31,286.26,283.07,286.96,287.31,280.57,288.11,288.01,288.01,294.56,295.55,295.7,288.51,276.77,282.07,276.22,274.88,265.18,268.63,277.22,283.57,293.11,284.12,286.36,285.96,296.05,296.35,292.21,292.21,288.46,299.65,294.71,284.67,274.78,260.24,261.59,252.65,262.54,272.68,258.74,276.17,268.33,257.09,229.62,239.06,218.38,193.86,214.74,172.18,186.71,173.28,181.27,180.37,191.06,216.13,212.29,223.73,217.18,222.38,210.09,199.25,205.24,205.89,231.62,232.47,241.21,230.42,230.42,230.62,237.86,231.92,227.42,228.27,216.78,206.84,219.33,218.63,220.58,226.17,226.32,248.9,239.21,225.07,222.08,226.82,230.17,232.72,241.01,240.76,228.22,217.43,228.42,221.83,229.37,225.37,232.97,225.87,224.48,224.48,228.77,247,232.12,239.31,231.47,233.87,244.36,255.84,268.33,268.23,265.48,262.09,242.36,243.21,245.95,254.85,254.55,252.15,253.9,255.49,248.95,241.21,245.7,242.21,245.5,257.34,248.25,248.9,248.9,254.35,245.2,248.3,249.65,253.25,247.05,248.3,252.3,250.25,247.1,255.79,257.34,257.99,262.94,249.85,257.69,250.2,251.7,253.45,250.05,251.7,256.24,254.99,243.26,243.51,245.5,238.56,242.16,230.47,227.77,225.87,221.78,220.03,214.74,213.09,218.58,225.27,224.58,222.88,228.22,227.32,228.57,238.91,231.42,232.17,232.17,224.93,225.52,224.13,230.22,244.91,245,250.8,254.65,253.45,245.5,248.25,249,247.1,245.45,248.35,253.3,234.57,239.36,232.52,237.76,236.36,241.81,249.25,249.2,253.15,258.99,257.89,259.44,257.79,262.89,267.38,266.28,271.63,263.99,260.44,259.54,249.75,252.15,251.45,248.3,255.14,259.54,272.63,275.52,279.52,276.77,281.52,280.97,289.36,308.99,309.64,303.4,308.84,306.69,320.58,319.43,316.83,316.83,320.83,320.13,335.06,345.2,349.15,366.33,362.69,365.58,356.69,356.04,352.3,357.34,365.38,364.59,360.94,356.94,356.99,351.85,349.4,352.55,352.55,352.95,350.7,359.24,375.52,369.88,385.91,385.16,395.15,386.71,392.96,396.9,399.15,406.09,403.2,403.2,427.07,417.08,424.63,410.99,405.99,397.15,375.07,391.56,390.96,401.75,407.69,395.15,405.84,405.09,419.63,416.18,411.34,431.97,439.61,439.61,438.26,429.82,442.26,454.35,430.97,440.71,462.14,440.16,457.19,473.33,454.99,445.1,421.23,444.21,424.83,446.05,426.62,446.1,438.41,443.81,456.69,473.33,448.65,452.1,455.94,426.57,414.59,420.03,439.51,432.52,432.27,440.61,461.59,461.59,468.28,466.98,469.33,475.97,476.02,477.47,460.29,452.9,450.9,452.85,441.61,436.96,447,423.13,429.72,438.76,446.85,429.72,439.86,429.92,424.68,421.63,425.32,423.58,429.47,403.85,403,383.62,385.56,398.1,401.55,394.01,399.25,405.24,403.2,414.09,405.74,410.79,419.23,420.28,420.28,420.33,421.28,409.74,418.38,419.78,402.25,392.91,396,396.3,402.05,410.49,402.05,402.8,384.37,384.97,387.91,394.71,402.5,409.74,416.48,414.24,424.48,400.15,401.25,401.25,405,390.71,385.16,393.31,397.4,391.86,392.06,384.22,374.68,372.53,376.57,385.56,377.27,379.32,381.12,370.73,377.37,385.01,387.51,387.81,403.9,409.49,407.04,409.59,400.65,379.17,374.78,350.9,354.25,354.3,353.55,352.75,351.05,350.8,358.34,359.54,369.83,363.49,369.63,365.43,368.13,368.23,369.58,368.68,368.68,367.83,360.99,363.99,367.13,371.38,367.08,368.73,372.78,371.13,361.49,360.34,369.48,369.83,369.88,375.52,365.13,357.84,354.55,354.6,352.75,352.15,349.35,352.35,350.25,345.75,333.27,331.57,338.66,338.06,335.96,337.51,341.01,342.86,337.21,343.46,344.36,340.86,347.55,345.15,353.15,353.45,355.89,360.84,364.24,372.43,377.57,366.68,372.38,386.11,383.52,383.67,376.92,384.72,414.74,418.88,426.62,430.62,430.62,416.68,430.27,419.58,425.32,413.99,407.69,411.84,428.72,429.67,424.23,427.27,421.33,416.03,427.87,413.04,414.59,409.74,452.95,451.25,471.63,471.63,471.68,464.24,480.37,468.98,465.28,478.27,481.22,471.53,477.77,471.78,468.98,470.53,475.07,477.62,486.31,486.31,463.89,449.55,424.93,409.24,414.34,403.2,409.44,393.21,395.95,410.94,406.84,422.13,409.44,405.44,403.95,420.18,440.16,454.65,448.35,448.85,479.52,479.82,468.18,453.55,453.55,452.4,436.11,443.71,450.05,443.86,430.87,466.03,445.45,409.14,378.12,385.41,396.8,378.22,363.74,346.65,365.18,397.95,402.2,396.65,391.36,395.2,377.87,390.66,390.11,398.9,409.84,395.4,389.06,380.52,387.96,372.68,368.53,366.03,360.34,359.79,359.44,361.54,350.3,350.3,355.39,363.29,365.63,354.25,346.7,350.25,335.06,332.02,350.55,340.61,352.65,355.94,367.73,356.09,351.4,339.31,344.21,334.47,338.21,359.24,352,372.03,354.9,346.65,344.16,347.6,332.77,339.01,352.65,366.23,366.23,368.83,367.38,376.47,349.35,351.9,353.45,342.66,329.77,312.79,293.91,293.21,295.3,274.78,278.47,278.47,283.72,281.42,280.82,291.91,293.61,289.01,279.82,276.12,267.98,267.98,283.37,286.56,293.96,295.4,288.76,295.6,294.01,296.45,307.34,301.95,311.69,316.18,317.88,306.14,300.45,298,309.14,310.04,308.99,312.39,312.04,320.93,323.93,311.99,306.94,295.45,306.69,311.29,324.88,323.18,318.98,307.79,314.59,302.25,291.26,289.01,291.26,305.69,287.86,284.77,281.22,282.37,286.26,281.37,281.37,275.87,274.73,276.67,286.91,289.41,267.83,265.28,263.19,263.99,260.24,253.75,250.25,248.05,250.25,244.16,252.65,254.75,249.8,250.25,258.34,269.53,273.38,272.83,264.29,256.64,268.28,263.49,274.03,263.34,267.23,262.49,264.89,268.23,279.97,280.92,279.07,276.97,260.79,269.93,270.23,274.03,266.98,267.13,280.52,282.52,287.16,279.57,301.05,312.29,308.59,315.18,294.06,293.41,292.61,285.51,292.81,294.36,294.36,291.76,278.47,275.32,287.96,277.17,273.13,269.93,268.13,268.83,275.72,274.08,276.47,275.92,272.68,259.94,260.09,258.34,253.15,255.69,246.9,250.75,250.75,249.85,245.35,253,249.65,249.65,251.6,270.73,273.28,283.57,281.52,285.76,290.01,286.06,284.37,284.37,283.97,282.27,281.52,292.01,308.79,305.99,307.39,313.69,319.03,308.24,301.2,312.69,315.53,311.74,299.6,310.34,300.95,300.6,298.8,300.3,310.04,308.89,299.95,294.76,294.76,287.71,284.62,293.46,290.61,289.21,288.81,286.41,281.87,283.62,283.87,277.52,284.17,277.72,274.38,269.23,271.08,270.38,282.57,283.02,287.91,292.86,290.56,306.39,305.49,298.65,296.1,317.38,315.13,301.4,297.75,286.06,284.82,292.51,292.51,316.03,317.53,309.49,314.69,312.84,312.39,309.34,302.95,306.99,305.34,297.25,290.41,304.8,309.19,321.48,311.44,309.19,304.25,302.25,305.84,304.05,304.35,299.65,307.74,304.3,322.88,318.33,324.28,337.51,340.51,330.82,329.72,332.32,347.7,369.28,369.28,358.09,340.66,345.1,345.5,338.51,337.36,334.97,326.27,326.82,336.91,339.01,345.25,343.76,337.96,337.96,334.17,328.67,330.92,326.07,326.92,333.62,335.01,321.33,315.23,319.18,319.18,309.99,305.84,302.95,312.09,317.68,318.63,322.33,320.08,325.47,324.38,324.48,323.13,327.92,327.07,328.07,336.56,354.99,355.64,356.59,353.45,340.51,345.55,349.2,346.55,337.91,333.17,326.87,321.53,341.06,326.32,320.78,317.48,317.63,319.48,316.73,325.62,318.13,318.28,326.22,333.07,340.11,349.35,351.6,351.6,351.1,351.7,349,350.55,349.8,351.2,353.9,358.59,349.05,352.15,353.2,348.05,339.16,344.06,342.56,339.36,340.71,325.67,339.81,339.46,338.81,340.21,344.91,349.45,347.05,345,350.7,348.4,345.7,345.05,344.66,345.35,337.31,335.76,334.07,340.01,332.17,322.33,327.92,330.02,334.02,346.65,351.85,362.54,364.24,363.64,361.04,367.48,376.42,373.53,385.46,385.31,382.97,387.41,392.71,383.17,385.11,385.11,383.97,387.16,380.22,383.07,380.22,379.27,371.08,368.08,365.28,367.88,374.43,388.56,390.41,398.55,410.54,406.64,407.39,410.44,393.06,426.97,432.02,432.02,434.87,432.87,429.57,426.27,411.29,410.89,413.14,416.83,424.33,416.23,411.49,416.53,411.54,411.54,422.63,415.98,423.68,437.11,445.75,437.21,439.96,445.55,439.81,444.91,430.37,428.32,427.62,431.97,434.47,422.58,425.42,423.98,427.37,428.07,407.24,408.74,407.74,397.1,397.1,403.15,407.04,429.12,429.57,446.85,458.79,448.1,452.6,475.27,478.37,471.88,477.32,494.41,487.61,472.08,486.61,470.33,456.69,465.78,468.43,469.53,480.77,548.7,550.5,585.06,593.41,595.65,588.86,588.86,620.88,613.14,639.41,619.83,617.28,614.14,612.54,610.39,636.91,611.99,606.24,608.24,581.07,559.09,533.32,545.05,561.74,558.34,557.34,573.63,571.23,564.24,547.95,561.09,572.93,600.05,595.45,596,588.46,605.59,614.39,623.43,638.41,638.81,625.82,644.36,636.86,630.77,630.72,646.8,646.8,662.69,657.24,630.82,624.38,640.21,632.57,667.88,649.7,654.05,673.43,674.68,703.05,714.98,706.09,738.41,766.48,766.48,720.23,697,694.36,704.9,711.09,660.49,656.99,656.94,662.29,683.42,683.42,657.34,652.8,655.04,681.27,650.5,667.08,653.7,636.81,596.9,586.66,570.73,575.82,570.68,550.85,536.71,546.5,538.71,512.29,548.55,507.04,463.04,451.65,444.56,433.57,459.89,464.94,472.73,486.71,501.55,534.22,539.41,542.61,539.41,541.11,520.78,513.74,494.06,488.81,473.83,477.37,480.72,480.72,442.46,446,446.5,431.47,430.92,433.82,452.8,435.61,455.64,435.46,443.21,436.31,445.8,454.05,467.38,469.53,478.37,548.85,536.96,518.03,501.05,498.75,508.59,510.74,514.04,512.19,507.99,527.92,534.07,541.16,521.08,545.65,559.69,555.19,544.86,538.56,524.73,533.72,539.01,531.42,540.36,519.88,497.75,498.15,508.14,526.92,558.59,566.48,558.94,542.71,519.98,499.1,495.4,481.22,487.06,488.16,491.36,513.29,512.69,521.88,508.49,490.51,490.51,489.26,492.26,498.7,515.48,503.85,505.34,513.59,490.01,509.79,490.71,511.99,540.76,542.46,518.98,435.01,450.15,448.15,445.95,445.95,448.65,442.71,426.12,420.38,436.21,448.9,495.8,509.04,496.55,496.55,496.2,474.83,486.31,515.43,512.49,528.22,528.22,546.35,545.6,523.68,515.43,455.09,440.81,444.61,462.04,455.74,449.15,452.85,467.53,472.23,461.04,479.17,469.93,457.94,477.82,497.1,497.1,533.42,521.28,515.38,493.71,476.57,465.63,488.06,458.64,467.68,452.25,455.54,471.23,445.9,464.34,434.97,444.81,477.72,473.93,503.45,515.03,508.09,509.79,514.49,473.13,484.22,470.43,460.19,455.34,441.76,434.02,443.11,442.56,371.33,323.28,341.51,327.37,388.96,349.9,347.4,354.75,354.85,346.3,343.66,343.66,333.37,350.7,364.29,386.71,398.5,392.41,384.02,384.37,388.46,403.2,401.7,402.15,412.69,425.32,428.87,460.99,484.17,476.12,476.77,489.51,492.76,490.01,478.72,473.68,466.38,466.38,481.42,480.42,483.52,471.83,490.41,510.74,515.73,530.92,542.26,554.2,570.13,579.57,580.32,577.42,598.6,601.1,608.49,608.49,617.38,609.79,638.91,635.61,629.37,623.18,615.63,603.85,608.09,610.84,610.84,599,621.48,610.59,614.94,622.03,592.46,599.95,581.57,565.73,571.38,565.58,545.55,548.6,558.09,555.74,555.69,559.24,573.13,545.15,523.88,538.31,544.76,543.36,558.79,593.86,617.98,638.11,620.73,625.82,603.75,617.13,609.64,585.46,578.37,587.81,581.52,581.92,588.16,609.39,594.46,594.46,591.81,593.01,620.43,656.19,656.64,675.52,699.3,752.1,785.36,788.06,793.31,799.15,843.61,812.84,822.28,831.22,807.74,783.37,785.56,818.68,835.76,909.84,917.83,938.21,953.85,927.52,981.72,960.69,907.09,962.89,934.37,958.74,1011.64,1010.89,1032.82,1010.44,991.36,1032.52,1094.01,1099.4,1108.44,1132.02,1118.93,1117.73,1172.33,1089.06,1186.31,1190.46,1188.41,1265.23,1204.35,1223.28,1183.57,1232.92,1208.54,1141.36,1128.47,1005.84,1035.81,1118.53,1121.53,1150.15,1150.15,1181.22,1201.1,1196.25,1169.63,1132.12,1184.92,1233.37,1260.84,1317.23,1291.01,1204.5,1186.31,1161.39,1126.47,1241.51,1328.27,1381.57,1379.97,1431.97,1431.97,1422.53,1470.38,1461.69,1425.62,1575.52,1559.19,1715.43,1696.05,1633.47,1723.73,1727.62,1688.96,1665.08,1681.47,1811.94,1811.94,1823.18,1943.61,1985.91,1996.25,1943.51,2049.15,2174.23,2176.77,2072.33,2186.81,2095.1,1895.1,1912.54,1971.48,1915.58,1864.39,2049.65,2067.78,2056.24,2056.24,1996.9,2102.65,2084.67,2138.71,2102.75,2087.96,2142.86,2075.72,2059.79,2061.29,1896.5,2001.85,1983.27,1849.65,1944.66,2013.54,2091.36,2024.73,2128.52,2206.79,2306.14,2306.34,2219.13,2112.39,2019.73,1975.67,1908.54,1775.52,1784.32,1607.39,1687.51,1837.41,1829.37,1829.37,1886.91,1886.01,2031.62,2105.44,2100.85,2130.67,2325.97,2278.87,2283.87,2273.08,2239.86,2244.66,2434.97,2406.19,2481.12,2620.18,2518.93,2589.71,2583.22,2708.34,2879.37,3197.8,3329.62,3229.92,3730.32,3972.68,3829.07,4014.14,3876.17,3619.68,3404.3,3490.21,3656.29,3806.69,3751.25,3751.25,4474.92,4637.41,4612.99,4850.15,5172.33,5315.18,5392.46,4975.02,4315.73,4741.66,4674.78,4454.94,4974.38,4903.15,5434.52,5098.7,5210.74,5664.29,5664.29,6050.85,5253.6,5237.31,6061.74,5655.99,5720.68,5765.68,5156.24,4872.93,4872.93,4918.83,4687.21,4739.26,4953.25,4891.61,4680.32,4910.69,4516.88,4261.74,4240.51,4322.98,4849.25,4792.61,4946.1,4600.15,4496.5,4098.55,3691.31,4368.93,4111.04,4143.36,4458.89,4461.49,4402.95,4383.47,4300.7,4338.26,4551.9,4744.41,4853.45,5053.7,4699.1,4680.87,4866.78,4829.07,4547.6,4660.19,4687.31,4672.28,4659.64,4788.86,4662.54,4775.62,4786.01,5077.87,5077.87,4996.3,5133.72,4882.17,4871.43,4615.53,4633.37,4628.12,4882.62,5073.93,5214.59,5475.32,5354.05,5397.25,5405.99,5264.64,5320.08,5320.23,5481.47,5369.08,5314.49,5222.58,5434.57,5174.03,5139.86,4940.26,4761.19,4566.08,4651.55,4389.81,4519.98,4475.87,4563.79,4278.17,4383.37,4513.99,4639.16,4911.24,4666.68,4419.28,4163.79,4271.23,3972.18,3278.67,3446.55,3662.09,3621.93,4052.45,3988.21,3887.66,3591.51,3558.54,3522.83,3448.75,2969.58,3534.97,3145.8,3003.25,3003.25,3231.52,3448.85,3654.25,3593.96,3801.7,3631.77,3387.21,3322.43,3691.71,3545.3,3779.97,3982.87],"삼성전자":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,98.99,100.9,101.01,101.97,101.58,101.8,100.28,101.18,101.24,100.62,101.41,101.41,101.58,102.64,101.74,100.06,101.86,104.73,104.78,107.71,109.17,105.4,103.15,104,103.94,105.46,104.67,107.09,107.37,110.86,112.27,112.27,112.27,111.03,110.07,110.75,111.03,111.31,109.23,108.05,108.05,107.93,106.81,105.74,106.13,106.98,106.53,108.78,109.57,110.58,110.24,107.54,107.09,108.16,108.16,111.76,111.48,112.77,113.11,113.11,113.11,113.06,114.24,116.38,116.49,117.73,119.3,117.9,119.75,119.47,117.61,116.77,115.93,116.71,117.56,118.12,115.93,116.6,118.4,118.57,117.73,117.05,118.01,117.05,117.9,119.36,118.23,116.94,116.77,115.08,113.34,114.69,116.04,120.15,120.43,123.35,125.55,125.55,126.34,126.34,128.08,128.08,132.3,132.3,128.31,128.02,128.93,129.71,130.5,130.39,129.26,125.83,126.9,126.39,126.28,128.53,129.66,128.36,125.6,125.77,125.72,129.32,129.26,129.26,127.46,127.07,129.71,127.69,127.74,127.63,128.53,128.25,131.01,135.45,133.6,134.95,133.99,135.85,135.9,134.21,134.89,133.76,132.86,132.25,133.88,135.23,134.67,136.92,137.87,140.35,142.26,142.04,142.49,143.05,142.77,144.06,143.73,143.11,140.69,140.24,140.12,134.38,135.62,136.75,137.87,134.44,134.21,133.88,134.27,130.22,129.15,125.55,126.62,126.62,129.99,132.36,131.96,131.8,132.25,133.6,133.71,132.3,129.71,129.66,129.99,130.33,130.78,129.54,131.57,132.25,135.4,138.1,140.12,139.56,139.62,141.53,141.81,147.66,146.65,146.93,148.56,148.56,150.87,150.87,145.41,144.23,144.29,144.29,144.29,144.29,144.29,144.29,144.29,148.56,153.74,154.19,151.94,151.72,154.19,154.08,149.07,151.49,152.79,152.05,151.66,147.44,149.35,152.05,154.98,161,160.55,158.64,158.64,157.85,159.71,158.53,158.69,158.64,157.34,155.71,156.95,157.06,155.32,155.54,157.46,155.6,156.05,148.11,149.92,148,142.94,143.05,144.46,144.23,140.74,142.77,146.31,145.69,146.6,144.4,143.67,142.43,144.06,145.08,145.08,138.27,139.84,139.84,135.62,138.89,143.39,143.39,143.56,145.24,143.73,146.65,146.37,141.81,137.42,135.73,135.62,136.58,140.69,139.62,140.41,138.77,135.73,138.32,138.83,141.42,142.88,144.12,140.12,140.41,140.18,134.21,134.83,133.43,128.87,129.43,125.77,128.64,133.76,137.87,137.87,137.87,136.13,133.37,133.03,131.57,132.86,133.31,133.31,132.41,132.41,129.49,127.18,132.3,136.8,138.44,139.95,139.95,145.36,145.64,145.02,143.89,142.77,144.06,143.67,145.69,139.9,141.47,140.63,137.03,137.99,138.49,136.58,135.4,132.02,137.14,136.18,138.44,137.54,137.48,137.87,140.12,141.64,140.63,144.51,148.51,145.24,146.03,141.98,141.81,146.71,149.13,149.13,149.13,149.13,149.13,146.03,146.03,148,143.22,145.19,144.34,140.97,138.44,140.26,139,139.28,140.69,140.69,145.75,144.63,148.28,147.16,144.34,139.28,142.66,144.34,143.78,144.34,144.34,142.37,139.7,140.41,139,139,135.62,134.07,131.12,132.25,132.25,132.39,132.95,131.26,132.25,134.92,131.68,131.26,128.17,129.85,130.14,129.29,126.34,128.31,130.28,129.43,128.02,130.84,129.57,129.01,130.98,131.96,133.51,130.84,129.85,129.85,131.96,131.96,130.84,130.14,130.98,128.17,128.73,128.87,131.4,131.68,131.96,127.74,126.76,127.04,127.04,124.51,124.09,123.38,126.06,129.71,129.99,129.85,130.28,130.98,131.68,134.07,136.33,133.51,134.07,131.12,129.71,126.34,128.02,126.76,125.35,123.94,129.01,127.04,128.02,129.85,132.95,133.37,133.37,133.37,133.37,133.65,130.7,130.42,128.59,128.59,125.77,125.77,126.48,126.48,127.46,121.27,123.8,123.24,122.68,124.23,123.94,123.52,122.54,121.13,119.72,115.36,115.36,116.49,119.16,119.3,118.6,124.23,123.24,123.1,123.8,123.94,124.65,127.18,125.21,124.09,124.51,123.8,122.82,120.43,118.46,119.44,119.3,119.86,121.13,121.41,121.41,117.75,121.69,118.6,116.63,113.96,115.22,113.11,113.25,113.82,112.55,109.59,110.16,109.45,110.02,108.75,108.75,109.17,109.17,107.91,107.63,108.89,108.89,109.03,105.8,105.37,109.03,107.2,111.42,111.99,113.96,112.69,115.64,116.63,118.04,119.02,120.29,118.6,118.18,121.13,125.91,126.76,128.02,130.56,129.85,130.42,130.42,130.42,130.42,129.99,126.06,126.62,129.57,129.99,133.65,129.57,129.99,129.29,131.96,132.1,132.67,133.23,131.54,131.54,126.9,126.9,126.2,124.51,123.8,125.07,123.24,122.82,125.63,123.38,123.38,124.37,122.96,123.52,123.94,129.01,130.98,128.02,127.32,127.6,126.2,125.63,126.76,128.73,131.12,132.1,131.82,131.26,131.26,131.4,130.14,131.82,132.39,132.95,132.39,128.31,127.46,127.6,127.18,125.91,125.63,126.2,129.85,129.01,129.01,129.15,127.46,127.46,126.2,124.51,119.44,120.71,120.01,120.01,119.72,116.91,115.93,118.18,121.41,122.4,123.38,120.15,120.01,119.72,117.61,119.72,119.58,123.24,122.26,123.52,123.52,124.37,126.06,126.2,125.49,123.1,123.8,123.52,124.79,127.6,128.02,128.59,128.02,128.31,128.59,130.84,132.25,131.12,130.14,127.74,129.43,128.45,124.93,126.9,128.17,129.99,130.28,130.7,131.82,129.57,129.71,131.68,132.81,133.09,130.56,132.81,132.67,129.71,130.98,127.6,127.18,126.48,123.66,122.4,121.55,120.01,121.41,122.96,120.99,122.96,122.96,123.52,122.68,125.07,125.21,123.94,123.66,122.68,123.94,124.23,122.12,123.8,123.24,121.69,124.09,128.59,130.28,131.96,132.25,132.67,132.67,132.67,132.53,131.96,134.21,138.29,138.44,138.72,139.28,137.59,138.44,136.18,138.01,137.45,133.93,133.93,135.06,134.36,137.59,137.59,136.61,138.29,140.69,140.97,142.66,142.09,140.41,141.53,144.06,144.06,142.66,143.22,144.34,143.78,141.81,141.81,144.06,147.16,148.28,149.97,148.85,146.6,145.19,148,147.72,148.56,151.1,150.53,150.53,146.31,143.5,145.19,145.75,145.75,146.88,144.34,141.53,141.81,140.41,139.14,139.28,141.81,144.06,144.91,146.03,149.97,153.91,153.91,159.54,158.41,157.57,157.57,156.16,154.76,154.76,155.88,158.98,157.01,157.01,155.32,156.16,156.16,157.01,159.82,164.88,167.42,168.82,168.82,166.01,170.79,172.48,175.58,172.76,175.3,171.07,171.07,171.07,165.45,166.29,160.95,158.69,160.95,165.73,167.42,171.92,169.95,167.98,168.54,170.23,170.79,173.89,173.04,168.26,169.39,168.82,166.57,159.82,162.92,158.98,157.29,152.5,154.76,155.88,161.51,162.63,158.98,158.98,153.63,146.6,146.6,140.55,137.59,133.09,128.31,120.85,127.74,119.58,132.1,136.89,134.5,135.9,134.64,134.36,128.87,131.68,132.25,137.03,139.56,136.75,138.15,138.58,135.9,137.87,137.87,137.87,144.63,140.97,138.58,140.26,140.26,138.86,140.26,140.97,140.69,140.69,140.69,136.47,136.47,138.44,137.31,137.31,136.18,134.78,136.61,135.06,134.64,137.31,141.53,140.69,140.55,137.17,137.45,138.58,140.41,141.81,142.66,144.06,144.63,153.35,153.63,156.16,154.47,156.16,155.88,152.79,147.16,140.41,146.6,146.88,147.16,148.85,146.31,144.63,148.85,146.03,149.97,147.44,148.56,148,148.85,150.82,154.76,150.25,149.13,148.56,148.28,150.25,151.38,153.91,151.38,153.07,152.5,155.6,153.91,152.22,152.5,156.44,164.88,166.01,166.01,162.92,159.82,161.23,160.1,163.2,161.79,162.63,163.76,166.01,165.17,163.2,163.2,164.32,162.63,155.88,157.29,157.85,158.69,158.69,156.44,155.88,151.94,152.5,153.07,158.69,156.44,158.98,165.17,164.32,166.57,166.01,169.95,171.64,171.64,167.42,166.85,166.57,163.76,164.88,162.63,162.92,163.76,163.76,163.76,163.76,163.76,165.17,166.01,168.54,167.98,167.98,169.95,171.36,171.36,168.82,167.42,168.82,171.36,171.36,169.11,169.39,169.95,168.26,166.01,163.48,159.26,161.51,165.45,164.6,169.67,169.11,169.39,169.39,172.48,171.64,177.83,186.55,184.86,182.33,181.77,182.05,189.93,190.49,187.39,191.33,191.9,187.68,190.77,195.55,196.12,201.18,205.12,201.74,207.93,205.12,206.53,207.65,207.65,207.65,206.25,205.4,205.4,203.43,207.93,218.91,218.91,221.44,220.32,227.91,227.91,233.54,236.07,231.29,233.26,249.86,256.05,254.92,252.39,252.39,247.61,239.17,244.79,245.36,247.89,244.23,251.55,243.95,240.86,235.51,230.73,233.54,237.48,238.04,232.13,234.95,233.54,232.7,229.6,229.6,229.6,236.92,238.89,234.1,231.01,232.41,231.29,230.73,230.73,240.01,232.13,232.13,235.23,236.35,231.85,231.01,230.73,229.04,227.63,230.73,232.98,230.16,232.98,231.57,233.26,230.44,230.73,230.16,227.91,228.47,229.32,229.6,231.29,229.04,233.26,238.6,240.29,241.98,240.86,238.32,235.23,234.1,236.35,236.35,236.63,236.07,234.38,236.07,232.41,231.85,232.98,234.95,233.26,231.01,229.88,229.32,229.88,232.41,232.41,231.57,230.44,234.1,228.47,225.1,220.88,225.38,223.97,223.97,223.97,223.69,225.38,224.25,224.82,224.54,223.97,225.38,226.51,226.79,227.35,232.98,231.29,230.44,230.44,228.19,227.91,227.91,226.51,227.63,230.16,227.63,226.51,224.82,225.1,225.38,228.47,229.6,230.44,227.91,227.07,225.38,225.1,226.22,228.47,227.35,224.82,223.41,224.25,224.54,223.69,226.79,224.54,222.28,222.28,220.88,224.25,223.13,221.72,220.88,222.85,222.28,220.88,223.13,229.04,233.26,231.01,229.32,229.32,225.66,220.88,216.66,209.34,209.34,208.78,207.93,205.68,204.56,206.25,212.72,213,209.9,209.06,209.9,215.81,216.09,213.84,215.53,217.5,214.12,214.69,211.87,211.87,214.69,215.53,216.66,214.12,217.22,217.22,217.22,217.22,217.78,217.5,218.63,214.69,208.5,208.5,205.97,205.97,203.15,200.62,201.46,201.18,201.18,194.15,193.58,195.27,197.24,197.52,198.65,197.81,197.52,198.09,197.52,200.06,197.24,198.93,196.4,196.68,201.18,198.09,198.65,197.52,198.65,198.37,197.52,196.68,198.65,200.9,200.62,198.93,197.52,200.34,210.75,211.87,210.47,207.37,203.43,203.43,200.62,209.34,213.28,212.72,214.69,217.78,217.78,220.03,216.38,216.09,216.66,218.35,218.91,219.47,216.94,219.75,223.41,224.82,226.51,225.66,225.94,221.72,220.32,220.32,220.32,221.44,217.78,216.38,220.32,219.47,222,222,219.19,217.5,218.06,216.66,214.69,215.25,212.72,211.31,208.22,208.22,200.62,206.25,206.25,206.25,206.25,206.25,208.22,205.4,205.4,205.4,212.16,210.75,207.37,207.37,210.47,211.03,209.06,209.06,209.06,209.06,201.18,202.31,202.31,202.31,201.74,205.12,205.12,197.24,195.55,195.55,195.55,196.96,197.52,197.52,198.09,198.09,198.93,196.68,197.81,198.37,196.4,196.4,196.12,197.52,196.68,195.84,194.43,194.99,194.71,192.74,191.33,190.77,191.05,188.52,193.3,189.93,187.39,187.68,189.36,189.65,190.49,188.52,186.55,185.99,182.89,182.33,189.65,189.36,189.93,191.05,191.05,187.11,187.11,184.86,184.86,182.61,187.11,186.55,190.21,191.62,189.93,191.33,191.05,187.11,186.83,185.42,187.11,190.49,189.65,189.65,187.68,187.96,187.96,184.3,183.74,183.46,179.52,174.73,174.17,170.79,171.36,168.26,165.17,164.6,162.07,161.51,164.32,165.45,167.14,163.2,160.38,158.13,160.66,160.95,158.69,163.76,165.17,165.45,163.48,163.2,161.79,168.82,174.17,171.36,170.23,173.89,172.48,171.92,173.61,173.89,174.17,172.76,172.48,173.61,172.48,173.04,173.04,171.07,168.82,166.29,168.54,169.39,169.39,171.64,169.95,173.04,171.36,168.82,166.29,166.01,167.98,168.82,164.88,165.45,167.98,164.32,161.79,160.66,160.66,157.57,156.44,156.44,156.44,163.48,159.82,157.57,158.13,158.69,157.01,155.6,153.07,153.35,151.66,152.5,148.85,148,149.41,149.41,155.32,157.57,158.41,158.13,158.13,155.88,157.01,155.32,158.41,159.26,158.98,157.01,156.16,157.29,161.79,162.35,167.14,167.42,161.23,167.14,168.82,167.7,166.57,167.14,169.39,173.89,174.45,169.95,176.98,174.17,175.58,176.42,172.76,173.89,172.76,170.51,171.64,172.76,171.64,169.11,170.51,175.01,176.14,169.95,169.67,166.57,165.73,166.57,169.95,167.42,167.98,170.23,166.85,167.42,167.42,164.88,163.2,166.29,163.48,162.92,163.48,159.26,155.6,155.6,156.16,155.88,162.63,163.76,166.01,170.79,169.95,170.23,170.23,171.07,171.92,171.64,169.95,173.04,173.89,173.89,173.89,178.11,179.52,181.77,178.11,172.76,171.64,178.67,178.67,173.33,174.45,177.55,178.11,176.98,176.98,177.83,175.01,179.23,176.14,176.42,174.73,171.92,174.45,172.48,170.23,170.51,170.51,171.07,170.23,173.04,170.79,169.67,169.11,167.42,168.82,166.01,168.26,168.54,172.48,169.39,169.67,171.92,175.3,177.27,174.73,176.98,176.42,177.83,180.08,177.55,178.95,179.8,175.3,182.89,184.86,185.42,185.71,185.99,183.17,183.74,184.58,184.3,183.74,184.86,183.46,178.95,180.36,181.77,184.3,184.3,184.86,184.02,183.17,183.17,185.42,183.74,181.77,180.64,180.36,181.49,184.02,182.89,186.27,192.46,192.74,192.46,192.74,193.58,197.81,197.81,203.43,200.9,199.49,203.15,201.74,201.74,199.77,199.49,202.59,199.77,202.59,202.31,201.18,202.03,200.34,200.9,198.37,200.62,201.46,203.71,204.28,204.56,203.71,203.15,205.4,205.4,202.59,201.46,196.68,195.55,201.18,202.31,202.31,206.53,206.25,202.59,201.74,199.77,197.81,198.09,196.96,196.4,201.74,198.65,196.4,200.06,196.68,193.58,192.18,192.74,190.21,193.87,191.33,189.93,189.36,189.36,188.52,187.68,186.55,187.39,187.39,188.8,191.9,188.8,187.96,187.96,188.8,188.24,199.77,200.34,198.93,196.96,198.09,197.81,199.21,198.37,199.49,201.74,202.59,197.52,196.4,195.84,193.87,193.58,195.27,193.02,192.46,192.46,192.46,192.46,192.46,189.93,187.68,185.71,185.71,186.83,191.9,193.87,191.33,189.36,195.27,198.37,195.55,193.58,192.46,192.74,191.33,187.68,189.36,189.36,188.24,193.02,196.12,195.84,199.49,199.49,196.68,197.81,198.37,198.09,199.21,203.15,204.84,204,204.56,204.84,204.84,203.71,201.74,200.62,204.56,204.56,204.84,202.59,204.28,200.34,201.74,201.18,204.28,205.4,206.81,204.84,205.68,206.25,205.12,206.53,210.47,211.03,213.56,213.56,215.53,219.47,220.88,220.88,223.97,216.66,215.53,215.53,215.25,210.19,207.09,205.97,205.68,207.93,204.28,199.77,201.74,210.19,211.31,211.59,208.22,208.5,206.53,209.34,209.06,204.56,207.09,211.59,209.06,209.34,211.03,208.5,208.5,208.5,211.59,208.22,205.97,204.84,207.65,206.25,205.4,205.68,205.12,204.84,205.12,205.97,206.53,206.53,210.75,207.37,205.12,203.15,206.25,203.71,206.25,208.5,209.06,203.43,204.84,204.84,216.38,223.13,222,220.03,224.82,224.54,227.35,231.85,230.73,239.17,236.63,240.01,237.76,237.76,235.23,235.23,236.63,235.51,231.29,225.1,222,223.97,218.35,214.12,212.44,221.16,214.69,215.81,215.81,218.06,218.06,219.47,218.35,218.35,228.76,228.76,224.25,222.85,220.6,220.32,220.32,220.03,217.78,222,220.6,218.63,220.32,213.56,217.22,218.35,211.59,206.81,206.81,213,211.87,217.78,217.78,217.5,213,211.59,215.25,221.16,223.97,219.75,224.54,228.47,229.6,225.1,226.79,227.35,228.76,229.6,229.32,230.16,230.16,230.16,238.04,245.08,245.92,247.05,247.05,246.48,237.48,243.95,246.76,243.95,244.51,237.48,233.54,236.07,230.73,226.22,227.63,228.47,227.91,236.07,233.82,223.97,200.9,204,210.19,206.53,210.19,212.44,214.12,217.22,217.22,225.66,220.32,222,220.32,220.32,218.63,214.12,213.28,214.97,208.22,209.06,209.34,204,196.96,194.15,193.87,189.93,186.27,182.61,186.55,181.2,181.2,181.2,181.2,177.55,177.27,176.14,177.83,175.01,182.05,180.64,173.04,173.04,172.48,172.48,170.51,171.64,169.67,169.67,165.73,166.85,166.85,171.64,167.42,167.98,166.57,166.01,162.35,166.29,159.26,157.29,163.48,167.7,166.29,166.57,164.04,165.17,162.07,161.23,161.23,160.38,154.76,149.13,142.37,140.41,150.53,159.54,158.41,155.6,158.69,157.57,162.92,164.04,158.41,156.16,152.5,150.82,150.82,149.41,151.1,152.22,150.25,151.94,151.94,157.29,157.85,156.44,152.5,154.47,149.41,149.13,150.53,153.07,153.07,150.82,151.1,149.69,149.69,150.25,153.07,157.29,155.88,161.23,157.85,155.6,152.22,151.66,151.1,152.79,151.1,150.25,150.53,152.79,151.1,151.1,151.1,151.1,151.1,151.1,147.44,143.5,148.28,148.85,151.94,151.1,156.44,156.72,157.01,157.01,157.57,157.57,160.1,165.17,164.32,163.76,161.23,160.95,159.26,158.41,153.35,153.35,153.35,151.94,152.79,151.1,151.1,150.82,154.47,153.91,153.91,162.07,162.07,164.6,169.39,173.61,170.23,168.26,172.76,173.89,169.39,162.63,165.45,165.45,162.07,157.85,149.69,150.53,149.13,158.69,155.32,158.13,159.26,153.91,155.04,155.6,155.88,154.76,156.72,156.72,156.72,157.01,157.01,156.16,156.16,152.79,152.79,152.79,153.63,153.63,154.19,162.07,160.1,161.51,161.23,159.82,157.01,157.29,156.72,153.91,152.5,153.91,151.66,157.29,157.85,158.13,159.82,159.82,162.63,166.29,166.29,168.26,166.57,168.54,167.42,164.04,160.95,163.48,168.26,166.57,167.42,163.2,170.23,172.48,169.39,171.07,168.26,169.39,171.07,179.52,178.11,173.61,172.76,169.95,171.64,176.14,175.86,179.23,182.05,187.68,188.8,190.77,185.71,186.83,185.71,185.42,198.09,198.65,204.28,200.9,193.87,196.12,196.68,193.58,198.37,202.03,199.77,200.06,202.31,201.46,201.46,196.96,196.96,198.37,198.65,200.9,201.18,197.81,198.65,195.84,196.12,190.21,194.43,196.4,197.24,195.55,197.24,201.18,204.28,206.53,212.16,215.25,223.41,220.03,225.94,225.94,234.95,238.32,240.29,242.26,234.38,236.92,236.07,241.98,252.53,252.53,252.53,252.53,252.53,252.53,265.62,262.52,257.74,267.3,274.9,275.46,276.03,274.34,277.43,271.53,278,287,279.97,282.78,292.91,302.48,312.61,295.16,283.06,279.12,275.46,283.06,291.22,290.1,289.25,273.49,283.06,275.18,271.53,283.06,266.74,272.09,279.4,289.25,291.22,282.78,283.62,290.94,294.03,295.72,305.01,308.1,305.01,303.88,301.91,306.42,294.88,289.25,303.6,302.76,299.1,310.92,313.73,312.61,312.61,329.21,336.24,337.37,337.37,361.56,388.58,390.83,396.74,390.55,391.11,390.55,387.17,394.77,404.9,418.96,420.09,408.55,420.65,428.53,427.97,427.97,448.79,456.95,452.17,451.6,423.19,471.3,475.8,448.23,446.26,468.2,466.52,472.14,502.53,509.85,509.85,509.85,509.85,534.61,534.89,543.05,562.75,572.59,613.39,609.17,609.17,548.96,484.52,539.11,529.54,488.18,528.7,534.61,528.7,516.32,530.95,545.58,586.66,564.15,561.06,524.2,533.76,531.8,506.75,506.75,496.06,470.46,533.62,501.97,523.92,543.33,552.9,592.29,574,579.63,565.56,581.04,593.7,611.99,607.77,603.55,616.21,611.99,631.68,617.61,631.68,624.65,635.9,620.43,620.43,654.19,654.19,748.45,763.93,755.49,803.32,785.03,799.1,832.86,761.11,790.66,775.18,776.59,842.71,823.02,823.02,841.31,863.82,842.71,891.95,981.99,1014.35,1014.35,989.03,925.72,831.46,906.02,851.15,841.31,907.43,948.23,965.11,974.96,1019.98,996.06,994.65,872.26,958.08,1008.72,955.26,908.84,939.79,884.92,804.73,870.85,894.77,832.86,780.81,782.22,801.91,716.09,740.01,786.44,717.5,717.5,686.55,728.76,732.98,759.71,702.03,714.69,619.02,586.66,582.44,738.6,673.89,675.3,692.18,648.56,649.97,647.16,673.89,718.91,754.08,772.37,772.37,755.49,696.4,762.52,792.07,723.13,723.13,735.79,748.45,723.13,731.57,734.38,704.84,703.43,718.91,759.71,758.3,758.3,756.89,730.16,700.62,699.21,713.28,710.47,734.38,770.96,778,803.32,803.32,803.32,759.71,766.74,755.49,776.59,776.59,776.59,765.33,755.49,737.2,737.2,704.84,652.79,652.79,590.88,606.36,613.39,595.1,628.87,603.55,606.36,599.32,624.65,680.92,652.79,633.09,644.34,617.61,613.39,566.97,530.95,534.33,559.65,579.63,585.26,579.63,553.74,535.45,547.83,554.02,515.19,499.44,532.92,480.3,481.99,503.94,539.39,543.61,550.08,565.56,531.23,521.95,526.17,513.22,525.89,494.94,494.94],"어플라이드 머티어리얼즈":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,102.86,101.15,100.93,101.46,101.37,102.71,102.36,102.36,103.7,102.36,101.62,100.4,100.4,99.38,100.31,99.88,99.69,101.99,103.08,104.14,103.64,105.13,105.13,103.61,104.82,105.01,105.29,105.01,105.88,107.09,105.72,109.02,106.85,106.57,108.99,108.71,109.86,109.46,110.58,110.77,110.17,109.89,110.33,109.61,110.42,109.46,110.98,110.98,113.81,113.6,112.51,112.94,113.35,112.69,114.65,113.53,114.72,114.69,115.03,115.71,116.3,118.61,119.6,119.07,121.1,121.5,122.22,123.12,120.04,120.78,120.88,121.25,120.91,120.78,120.94,121,121.03,121,121.34,119.42,120.04,121.13,120.91,118.86,117.52,116.74,116.74,118.29,118.39,122.12,124.11,123.8,125.82,126.91,126.66,128.59,126.35,129.74,129.78,129.28,129.5,130.15,129.25,130.8,133.39,135.28,135.16,137.9,140.23,133.04,136.62,137.15,139.17,139.73,138.86,140.07,141.57,141.57,141.75,142.75,143.12,145.61,145.36,144.9,147.04,147.57,139.2,137.96,139.55,136.84,134.29,134.13,137.8,134.91,135.72,134.85,137.18,134.57,130.34,132.83,128.94,128.53,127.6,127.6,131.05,131.02,135.47,137.55,141.26,140.88,140.95,143.5,143.59,145.05,146.8,147.01,145.64,145.55,144.37,147.64,143.25,140.79,137.87,137.21,132.95,132.86,133.23,136.78,136.59,136.31,130.77,134.04,136.22,136.53,138.33,134.16,137.83,134.75,138.3,136.96,136.03,134.75,135.75,136.96,141.47,140.39,140.32,140.32,138.39,139.17,140.7,137.99,141.82,142.03,143.5,146.39,146.67,149.5,150.16,147.11,146.7,148.63,144.15,142.87,151.96,157.5,162.07,162.04,161.29,160.55,160.02,163.04,163.94,163.63,165.62,165.87,167.83,171.25,171.53,172.18,172.15,174.52,175.39,175.42,172.06,174.02,176.38,173.93,175.58,173.34,175.05,175.95,175.26,175.7,177.1,172.62,175.36,177.44,175.54,173.52,179.96,175.76,179.28,182.95,179.46,179.46,180.18,177.16,178.38,164.62,164.19,161.51,154.85,155.82,158.71,162.73,160.02,160.61,157.03,157.93,159.65,163.47,166.15,164.78,165.81,161.45,161.98,161.98,158.84,160.8,160.92,159.05,165.03,167.95,168.92,169.88,173.99,170.69,165.84,165.53,166.3,166.3,169.57,178.41,178.59,178.59,178.78,179.81,176.98,173.49,177.72,172.15,166.09,166.86,165.77,157.69,150.31,156.35,151.49,142.35,149.6,154.01,154.17,161.67,167.98,171.22,171.22,176.29,174.64,174.46,177.38,182.98,179.34,179.18,177.57,180.55,179.31,186.65,184.88,184.72,191.69,189.7,185.72,187.4,187.55,184.94,182.02,184.29,189.11,183.45,172.31,181.92,172.5,168.2,173.02,173.02,164.56,167.95,172.87,168.92,162.85,164.97,170.5,170.97,175.58,174.46,176.94,180.02,170.29,159.27,158.96,156.13,151.59,152.89,157.09,153.7,154.54,158.4,157.22,157.78,163.53,163.63,166.3,168.42,172.78,170.63,171.94,168.29,171.66,167.89,154.04,155.57,156.35,156.63,157.97,158.21,158.21,161.85,160.52,158,162.54,162.69,164.62,163.44,159.46,159.15,155.23,158.25,158.62,154.6,153.42,150.34,151.06,151.15,152.43,149.22,145.33,145.21,140.79,140.91,143.71,142.13,139.39,139.39,141.38,143.53,144.74,145.43,140.63,142.13,143.53,144.09,147.17,150.22,145.21,145.49,144.46,142.84,143,146.76,150.28,149.07,151.31,149.25,149.69,151.96,153.95,154.42,156.13,152.96,149.75,150.12,150.53,147.82,147.57,136.19,135.44,136.15,133.76,133.14,132.95,136.12,135.03,134.1,134.23,133.85,133.85,132.61,132.23,125.3,123.99,123.21,121.9,119.45,121,121.66,120.41,121.94,121.47,122.56,123.3,121.66,120.04,119.04,119.32,120.26,119.29,121.03,121.1,117.89,115.87,113.85,111.14,107.13,102.02,104.82,104.01,108.15,108.77,105.54,106.69,104.32,104.29,98.97,101.56,100.68,96.83,100.87,102.3,109.99,109.74,106.78,108.49,109.68,108.71,106.66,101.49,104.2,104.48,108.96,110.14,107.09,111.29,109.49,109.49,109.05,112.04,112.01,115.46,113.69,115.99,119.29,110.24,110.24,107.93,104.67,106.32,105.85,106.41,104.88,101.59,101.65,103.55,98.1,96.14,94.31,90.2,90.2,95.33,98.16,100.75,101.87,104.17,98.13,104.85,106.72,102.4,106.72,108.15,108.21,105.35,105.01,104.67,107.47,111.11,111.11,107.16,106.75,117.67,121.94,120.41,118.86,123.21,121.59,122.31,121.03,121.72,125.33,124.21,123.77,124.14,126.6,127.1,126.66,121.66,121.66,122.28,121.34,120.82,122.68,123.4,123.15,120.66,119.29,119.98,121.59,121.13,118.45,116.89,117.42,119.82,120.44,120.1,121.13,125.67,124.46,125.61,123.12,128.59,124.02,122.59,123.3,121.13,119.82,123.4,127.97,127.54,132.02,132.61,133.91,133.54,130.71,131.21,132.14,133.76,132.89,136.03,136.56,136.75,136.75,136.25,136.37,138.33,138.3,138.95,137.65,137.12,134.97,135.97,136.78,134.13,130.83,129.37,127.38,126.94,121.62,124.49,129.12,129.62,132.86,125.54,128.41,125.98,124.27,122.9,122.9,121.38,122.5,123.68,120.38,120.66,125.76,126.29,128.75,129.15,134.23,136.12,129.12,129.59,128.28,126.01,131.64,132.33,134.44,133.67,131.71,130.62,135.59,139.05,139.73,142.13,138.95,138.99,138.99,136.84,135.19,136.81,139.14,140.88,144.71,144,143.15,143.81,149.88,148.76,157.84,158.77,162.23,158.12,157.87,157.65,157.84,153.61,150.81,147.95,141.44,144.15,145.24,148.91,146.7,144.56,149.53,145.33,146.73,145.08,146.55,145.4,145.71,146.33,140.39,141.91,141.6,142.81,147.2,149.41,149.41,148.13,154.04,156.66,155.88,157.62,156.16,160.42,159.46,159.77,158.43,159.3,162.07,160.8,158.56,161.05,159.18,161.57,162.26,153.8,155.26,155.63,153.89,154.45,158.31,157.59,153.42,158.18,158.71,161.01,161.61,164.62,160.42,162.23,160.8,163.78,161.73,157.22,171.34,173.37,177.19,172.74,171.78,168.82,172.56,173.43,173.86,173.68,174.05,174.33,176.07,175.54,177.72,177.22,193.09,194,189.61,185.59,175.61,174.05,181.33,179.12,181.36,181.36,180.15,176.42,172.18,174.52,173.74,176.1,176.1,176.17,183.7,187.8,186.28,186.56,189.14,187.87,188.77,192.31,190.04,191.35,191.35,190.76,190.32,189.58,189.92,193.53,190.45,186.34,191.72,191.6,192.81,191.26,192.31,194,192.69,196.67,195.55,195.55,196.64,198.79,198.79,192.91,183.73,187.27,186.12,187.46,180.43,185.81,196.05,198.51,196.61,192,195.77,200.53,203.39,209.61,208,208,202.74,209.74,206.6,199.97,190.04,183.14,186.09,177.35,180.83,187.18,180.58,188.3,183.98,179.81,162.01,174.77,163.32,140.35,158.34,126.1,139.58,121.9,125.05,118.2,124.98,140.45,139.17,153.08,140.17,147.17,142.56,134.72,134.54,131.55,143.59,147.98,160.11,154.29,154.29,155.2,163.25,156.72,162.51,165.53,157.53,150.37,162.13,158.37,160.98,158.77,156.88,169.07,154.57,145.89,148.04,151.99,157.13,159.46,167.42,168.05,162.82,160.21,169.35,161.92,169.14,172.59,176.98,171.19,169.23,169.23,171.56,175.48,170.1,174.8,173.27,173.58,179.87,180.86,187.27,186.37,186.03,186.25,172.4,175.95,177.5,182.14,186.68,187.87,189.64,190.63,189.3,186.59,186.62,181.64,183.76,188.08,185.69,189.79,189.79,197.45,193.47,195.3,197.54,194.74,191.38,194.59,193.22,193.96,193.84,198.29,198.54,199.81,197.98,188.61,196.05,193.84,196.8,200.44,200.16,202.27,201.77,201.84,197.92,197.79,202.99,200.56,206.91,202.46,210.39,208.28,206.69,204.95,198.48,193.75,198.32,199.28,198.38,193,196.24,191.66,192.56,202.49,191.23,189.67,189.67,173.09,171.75,171.5,171.13,175.67,177.97,175.7,175.3,174.7,178.34,180.12,178.13,179.81,181.18,184.69,185.59,184.97,188.71,181.11,188.55,187.93,190.17,194.77,196.92,201.24,201.28,199.07,197.6,196.02,193.06,193.71,193.25,191.97,189.64,185.16,183.04,178.34,185.13,184.29,187.71,192.38,201.8,217.64,219.45,221.84,215.9,221.41,217.17,226.54,231.74,231.39,235.56,240.35,238.71,250.47,258.09,252.46,252.46,257.19,256.63,262.2,265.37,267.89,276.42,277.35,279.25,273.24,273.46,274.74,275.36,275.26,275.51,272.25,267.86,268.86,266.46,261.45,265.49,265.49,264.06,262.2,270.63,268.51,270.29,278.78,282.61,294.21,297.32,304.79,311.17,305.07,329.18,320.91,320.91,339.83,335.53,335.94,330.83,336.4,328.34,306.72,314.72,300.81,314.9,322.31,310.73,321.22,313.35,330.4,327.88,329.43,351.59,363.1,363.1,368.23,360.02,352.92,371.69,358.53,361.36,382.11,354.48,367.73,380.37,365.59,359.18,336.78,352.99,328.81,355.38,350.59,364.62,355.6,357.44,368.7,373.06,355.57,357.37,371.28,362.1,376.79,372.5,400.25,391.13,394.4,415.68,440.32,440.32,445.08,434.16,432.92,433.57,432.2,420.04,420.35,417.36,418.2,416.09,407.25,400.09,420.19,409.93,419.6,427.19,425.58,422.18,421.25,412.91,413.35,400.5,405.38,409.86,413.66,387.96,384.41,357.44,373.12,388.39,384.47,379,388.3,405.44,400.31,418.73,427.82,425.95,428.81,429.78,429.78,430.02,432.51,424.33,435.13,432.39,422.71,418.95,426.76,425.7,432.58,431.36,426.2,427.26,408.31,413.97,415.18,421.59,430.18,423.74,438.67,441.57,443.06,429.22,429.87,429.87,425.58,419.63,412.35,419.73,425.64,424.05,422.06,414.44,398.82,400.19,410.61,429.37,426.82,430.71,430.86,419.73,426.91,427.82,435.38,441.85,442.31,444.18,442.66,443.84,441.82,429.56,419.48,402.05,404.17,409.74,400.75,396.3,401.99,395.77,409.12,408.96,413.25,412.23,424.86,423.3,420.44,415.25,418.33,422.62,422.62,424.67,415.56,420.04,425.76,433.85,436.03,439.42,448.32,438.08,421.69,420.6,429.68,439.05,441.57,444.12,413.47,399.1,400.53,401.77,389.55,398.48,393.65,397.88,392.72,396.7,394.4,398.91,410.92,409.43,414.69,418.79,416.86,414.87,422.93,422.4,410.7,411.2,423.21,425.17,434.07,439.36,444.15,467.11,476.94,475.92,486.28,467.95,478.84,487.93,486.22,491.16,485.31,493.9,466.8,459.09,463.35,463.63,463.63,445.83,470.5,457.97,471.9,455.79,453.73,458.56,488.15,489.39,474.95,475.2,457.69,459.65,478.1,456.44,454.73,451.18,471.13,473.93,483.79,483.79,506.29,496.7,500.87,491.54,489.61,497.6,492.72,478.34,486.43,469.23,465.43,474.33,496.42,489.05,519.6,519.6,474.05,445.15,432.95,420.22,433.39,413.78,421.84,404.95,412.1,429.93,431.27,437.96,424.74,421.81,423.55,431.71,448.66,434.88,412.23,410.27,435.1,438.58,424.61,414.9,414.9,405.29,397.82,415.12,422.28,417.55,403.27,414.37,406.47,391.23,370.94,386.28,400.19,388.83,384.69,373.77,387.09,405.97,410.67,420.47,417.55,421.53,408.9,431.21,426.45,428.31,440.07,422.53,410.08,396.42,402.74,378.69,371.28,380.83,373.24,361.67,356.44,363.6,352.71,352.71,357.41,364.22,366.8,359.96,350.96,356.16,338.89,338.55,356.66,343.34,351.49,354.08,369.66,353.05,350.03,329.03,333.48,323.34,332.17,348.04,343.75,363.53,346.42,344.56,331.24,342.03,331.64,337.68,358.03,371.75,371.75,364.93,356.13,365.06,357.69,357.81,359.89,349.91,333.67,316.99,299.69,300.62,303.11,278.75,279.5,279.5,296.11,292.28,290.23,302.92,303.7,295.64,286.06,283.07,268.42,268.42,267.58,269.32,282.36,283.73,275.73,276.07,277.16,285.22,293.93,289.79,305.63,318.08,323.09,316.33,314.25,307.75,321.9,327.19,329.74,331.05,326.66,339.17,345.55,341.07,335.5,310.08,326.85,328.34,343.43,341.57,337.55,329.81,336.87,325.54,313.66,317.14,315.74,326.7,307.41,300.37,294.09,292.69,285.66,283.88,283.88,280.93,286.06,291.82,300.28,299.63,281.24,282.02,276.66,276.51,279.15,274.18,270.97,264.59,262.26,258.06,261.82,267.58,262.66,254.92,268.36,278.19,277.6,274.18,257,246.39,237.4,236.5,247.11,232.79,231.52,234.07,240.39,244.74,256.44,264.28,272.34,274.24,269.26,279.15,274.7,279.37,273.06,268.51,285.31,295.71,303.24,293.65,326.04,343.9,334.82,343.68,324.27,324.98,325.76,327.13,333.04,335,335,329.25,321.94,321.25,341.01,332.95,332.02,331.14,325.79,330.15,337.93,333.98,340.29,348.07,341.13,325.33,325.86,323.55,322.03,329.5,303.67,302.49,302.49,296.64,293.19,302.24,302.99,302.99,300.96,308.99,304.67,324.42,331.33,336.15,342.44,342.87,342.16,342.16,340.42,341.32,330.3,341.16,355.2,351.56,354.54,359.61,350.03,336.65,346.89,370.29,386.62,373.3,366.18,374.98,360.77,361.17,357.09,362.57,368.51,371.69,359.02,359.18,359.18,346.24,343.53,351.31,346.33,348.69,361.39,364.84,368.54,370.13,368.82,362.07,369.17,364.16,355.91,360.42,374.42,368.64,382.17,381.46,385.94,374.61,369.82,382.02,371.9,369.85,362.17,372.9,379.93,382.17,380.58,373.74,365.03,356.1,356.1,362.48,362.1,352.08,353.05,351.28,347.82,346.2,343.31,355.91,353.02,353.48,344.15,343.22,347.48,351.68,351.43,348.97,352.49,349.88,361.11,360.14,354.2,359.09,359.24,361.2,376.82,376.23,391.1,404.23,394.99,393.75,387.34,378.75,405.94,423.34,423.34,424.92,414.75,419.51,418.89,416.09,416.74,420.07,423.77,423.52,435.63,441.16,439.23,435.94,432.27,432.27,430.99,425.23,432.23,423.37,434.97,455.97,448.13,448.76,449.72,452.61,452.61,442.63,436.78,434.26,437.34,428,432.14,443.84,444.12,452.71,449.63,441.13,417.05,424.39,430.46,435.78,432.55,454.7,472.71,471.66,474.89,458.4,459.89,453.2,467.89,460.52,451.65,449.94,431.95,441.47,435.84,430.15,428.1,443.87,462.88,460.02,460.49,443.43,449.16,452.46,466.65,469.66,475.3,479.12,479.12,477.94,476.6,461.2,459.02,456.47,447.95,449.84,449.81,430.15,436.43,428.47,426.17,420.63,423.68,424.98,417.17,420.22,430.06,430.77,434.07,425.39,433.42,433.35,436.5,436.06,439.95,442.38,451.15,439.14,438.71,444.06,440.11,418.26,417.3,417.64,419.73,404.82,407.09,408.53,407.69,411.79,420.94,430.96,434.82,436.71,441.01,448.76,445.46,468.82,465.9,479.4,483.42,481.67,462.32,474.7,464.37,465.09,465.09,467.77,469.23,460.67,464.72,466.02,471.66,461.33,454.73,450.22,461.7,459.61,482.7,489.17,488.46,503.24,503.89,498.94,505.07,488.24,502.15,504.2,504.2,511.14,510.92,507.53,504.26,480.3,471.22,464.56,463.6,471.56,469.91,466.12,472.78,470.6,470.6,478.41,477.19,498.88,522.53,523.65,519.76,541.82,537.12,519.29,524.21,517.24,511.2,519.51,523.27,532.33,524.89,531.74,541.04,578.22,577.29,561.01,579.31,583.88,620.94,620.94,588.49,592.19,621.44,613.44,633.32,631.18,614.62,627.32,654.17,651.8,645.27,660.14,661.51,639.58,626.54,637.65,624.02,624.61,618.08,624.55,626.45,638.02,655.88,654.17,648.6,643.03,647.17,641.66,641.66,649.32,641.29,645.24,632.83,646.7,650.4,654.67,651.06,662.66,646.73,639.95,651.77,621.94,604.6,590.45,589.48,601.24,610.02,614.5,632.79,638.64,618.08,603.58,615.77,635,649.84,645.05,645.18,641.97,652.55,642.91,652.83,676.7,665.93,659.86,684.35,683.88,678.75,678.13,687.27,687.27,688.61,681.55,673.74,669.2,666.49,660.3,694.99,689.95,689.89,709.89,715.53,739.42,739.11,737.49,755.63,771.1,771.1,746.7,732.45,715.12,728.9,722.37,723.49,734.26,738.67,749.41,757.03,757.03,754.79,766.3,782.42,793.31,750.65,757.31,764,764.9,684.72,677.19,654.2,695.3,683.42,642.59,629.5,642.41,639.61,612.13,660.24,610.77,565.68,565.93,570.35,555.41,592.87,594.84,600.78,624.77,627.35,659.09,646.86,656.32,641.44,650.65,622.9,630.58,610.55,609.12,600.16,600.44,613.75,613.75,570.54,567.45,560.8,543.72,552.43,553.98,578.53,570.04,586.4,583.63,586.78,579.15,612.04,597.88,603.73,612.26,613.91,652.18,637.59,628.66,613.57,625.86,621,628.41,622.68,625.02,638.02,634.6,638.02,665.49,594.34,574.33,570.13,579.84,573.93,569.38,568.45,571.72,580.34,576.66,591.54,576.54,564.97,570.57,565.71,580.21,583.45,603.89,597.48,586.68,580.62,568.73,578.72,525.45,531.21,526.79,530.46,546.83,544.12,543.09,538.89,533.04,533.04,543.59,570.22,569.88,563.66,535.25,538.33,534.72,523.24,532.45,526.07,526.91,527.1,529.99,514.78,502.3,508.99,521.03,523.86,523.86,521.31,519.07,509.15,506.01,509.86,529.12,552.21,553.27,550.68,550.68,534.07,531.61,540.29,555.01,580.21,597.54,597.54,600.09,608.31,593.34,581.05,543.15,537.8,545.36,565.4,561.14,556.32,555.57,562.13,568.76,560.05,571.44,570.01,562.82,573.34,526.45,526.45,535.16,541.57,547.64,535.1,524.49,515.06,524.3,487.37,491.82,473.34,475.64,483.26,471.5,484.38,466.68,457.34,463.78,466.55,484.32,483.7,477.63,480.58,480.34,473.3,482.11,478.03,468.82,459.49,451.34,451.52,453.2,459.71,421.62,394.99,413.35,401.24,465.87,430.12,450.96,449.69,452.55,429.96,427.69,427.69,421.78,430.3,446.73,467.24,471.53,469.17,465.31,468.92,463.47,482.58,481.05,476.14,484.79,485.38,484.16,522.68,538.36,541.82,543.72,515.15,516.3,515.65,504.76,499.44,490.07,490.07,503.52,502.77,496.2,487.71,489.33,503.24,503.83,510.86,518.79,528.28,540.67,537.62,544.49,530.77,549.32,541.66,537.77,537.77,527.26,535.03,560.61,569.6,571,570.04,569.6,571.75,591.19,594.43,594.43,593.59,606.69,607.93,616.15,615.84,613.25,620.07,606.13,599,592.53,599.28,582.27,581.86,585.31,577.75,592,586.22,589.27,560.24,560.02,568.82,557.41,554.26,569.85,575.2,573.68,586.34,591.26,585.69,503.3,508.81,504.73,500.81,497.32,505.57,504.01,511.85,511.48,514.22,500.19,500.19,490.26,486.15,492.35,506.38,504.2,508.71,508.46,529.4,522.09,531.83,539.95,554.23,590.42,591.47,623.9,624.98,626.76,621.03,634.47,637.68,637.03,677.47,695.68,676.82,696.67,658.25,676.76,685.44,653.24,682.89,678.87,708.09,708.53,700.03,709.8,703.17,686.25,710.86,711.73,719.76,708.28,733.51,723.55,725.26,739.61,716.21,749.5,726.6,715.84,731.43,711.48,717.89,694.56,703.2,711.61,700.44,731.58,685.22,696.98,718.45,754.39,777.75,777.75,784.85,792.63,825.54,835.81,838.33,833.85,834.35,831.18,856.1,840.42,806.5,812.91,805.35,772.46,788.74,797.79,805.88,809.68,811.39,811.39,814.87,818.45,808.87,799.6,836.56,884.63,921,909.15,876.29,937.09,955.94,948.57,939.3,992.78,1017.45,1017.45,990.14,1011.95,991.88,1003.05,993.96,1035.19,1047.76,1062.04,1002.86,1021.78,991.51,925.95,945.83,1003.45,1028.53,1023.86,1057.5,1021.75,1104.26,1104.26,1117.39,1149.04,1150.68,1167.95,1162.26,1175.89,1228.84,1169.01,1158.37,1158,1093.09,1113.13,1078.19,1010.39,1054.57,1076.17,1092.31,1049.38,1062.63,1077.1,1096.64,1087.34,1111.42,1110.95,1125.67,1163.63,1149.16,1053.36,1049.07,1005.35,1063.44,1100.81,1084.23,1084.23,1097.14,1102.4,1200.12,1237.74,1242.97,1231.27,1230.99,1226.7,1213.13,1235.03,1218.48,1226.91,1255.38,1256.72,1297.57,1259.68,1185.78,1190.39,1227.41,1210.58,1217.73,1278.22,1333.6,1277.66,1354.82,1380.27,1341.63,1358.46,1370.75,1358.49,1286.78,1266.05,1328.1,1329.68,1344.62,1344.62,1415.34,1394.68,1399.13,1400.31,1425.54,1524.74,1558.09,1560.98,1409.49,1531.33,1553.24,1546.39,1719.48,1764.93,1822.59,1767.98,1844.8,1920.07,1920.07,1991.85,1822.9,1832.51,2078.41,1950.34,2161.29,2249.53,2025.23,1876.29,1876.29,1844.4,1725.26,1775.05,1831.55,1874.61,1790.26,1853.45,1802.83,1745.27,1647.98,1635.66,1756.53,1723.46,1751.09,1668.48,1608.25,1482.45,1357.97,1561.2,1579.56,1612.35,1700.75,1662.23,1641.19,1677.47,1624.52,1635.38,1705.51,1663.16,1578.03,1665.56,1600.28,1543.78,1543.9,1531.8,1506.5,1493.59,1492.72,1500.81,1436.43,1426.23,1374.77,1364.22,1356.29,1414.78,1414.78,1471.03,1458.77,1412.6,1420.32,1319.88,1310.42,1292.41,1298.69,1383.23,1444.43,1470.01,1475.98,1475.58,1509.02,1514.5,1593.06,1591.1,1646.86,1680.27,1687.24,1649.88,1619.94,1585.47,1577.57,1548.01,1444.43,1389.64,1337.93,1273.46,1285.35,1260.05,1272.37,1168.57,1173.74,1205.94,1231.89,1294.34,1311.95,1213.72,1165.31,1188.3,1149.35,993.31,1035.22,1152.92,1159.09,1229.25,1185.28,1152.77,1089.76,1086.59,1096.14,1054.54,941.6,1079.25,1007.34,968.2,968.2,1001.99,1031.83,1075.17,1030.58,1070.57,1000.62,970.94,984.38,1014.25,923.77,964.13,949.53],"테슬라":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.44,101.91,102.03,105.08,104.53,104.91,107.37,107.37,110.49,110.59,108.05,107.55,107.55,109.21,114.24,114.12,115.26,116.4,115.69,115.62,115.55,119.66,119.66,118.57,119.97,122.68,123.17,125.28,128.14,128.07,127.09,127.31,126.14,126.8,125.44,126.6,126.49,129.73,129.59,131.9,135.49,135.5,141.23,141.42,140.8,135.36,137.01,137.01,139.61,137.66,128.84,129.35,123.93,125.82,125.83,126.07,126.61,126.43,125.11,124.25,123.26,122.65,123.9,129.85,128.71,131.89,131.61,131.82,126.17,128.35,128.23,132.45,136,139.64,139.6,139.88,140.07,150.24,152.85,148.47,150.33,152.27,157.22,155.37,149.4,153,153,151.71,151.11,153.77,152.25,153.81,155.03,157.93,156.11,155.33,158.07,162.48,160.5,156.54,148.7,155.19,154.61,161.69,163.68,162.62,163.48,158.98,159.55,154.06,157.56,156.44,156.2,152.93,156.13,159.46,163.64,163.64,168.65,171.63,171.31,171.05,174.8,177.59,181.01,186.22,179.84,180.69,189.21,191.58,188.91,186.92,186.12,187.35,189.44,192.57,192.99,189.99,182.38,186.84,181.56,182,177.47,177.47,164.62,155.43,157.64,159.07,164.69,165.85,162.77,164.97,160.84,165.2,163.7,166.05,165.28,172.39,170.92,173.06,168.33,168.64,162.8,160.84,164.02,174.69,179.63,178.76,183.81,182.96,178.87,180.11,183.1,182.36,182.65,177.12,174.88,170.04,171.8,177.55,177.63,175.17,173.97,174.83,177.75,179.12,178.87,178.87,175.95,173.4,176.46,172.83,183.04,182.57,184.32,190.06,191.16,193.77,188.79,188.19,184.45,176.7,173.63,173.76,171.61,170.92,171.67,171.89,175.22,178.68,178.84,179.62,172.6,178.97,178.47,179.01,178.96,176.46,179.05,181.01,177.06,173.69,169.62,169.78,163.99,164.16,161.49,161.1,166.86,161.6,150.62,154.05,152.39,154.03,153.2,152.49,152.49,158.74,155.37,156.68,157.28,158.56,155.39,159.95,157.33,157.33,158.82,159.45,159.82,154.78,155.44,154.28,153.61,152.85,157.66,156.65,158.6,165.54,171.64,170.63,170.06,172.86,170.55,166.64,165.57,166.92,163.67,163.67,159.69,156.85,158.72,156.7,161.32,159.67,158.35,159.33,169.31,167.95,168.5,170.09,169.22,169.22,171.15,174.72,173.42,176.16,176.94,177.56,174.09,169.93,172.56,175.92,174.05,178.32,175.78,173.01,167.66,168.09,173.64,158.65,156.23,158.91,162.9,162.22,168.14,168.85,168.85,168.49,167.75,174.23,177.19,179.89,176.65,172.66,166.56,168.66,167.77,165.18,167.25,165.63,164.66,173.89,172.05,164.39,163.87,161.73,157.81,156.3,159.31,155.57,151.76,153.09,140.51,129.74,133.94,133.94,127.07,134.65,144.42,153.87,150.64,145.78,153.35,151.46,148.01,151.16,146.56,144.79,147.64,151.03,146.08,142.62,142.66,141.27,143.68,148.01,147.92,150.95,151.57,143.16,148.01,152.38,151.98,154.44,153.52,151.52,146.95,143.03,144.18,143.21,139.32,143.18,138.41,140.45,139.84,140.34,140.34,142.82,146.82,143.3,146.87,149.35,146.52,160.8,159.09,159.88,167.14,172.51,173.53,180.04,180.27,186.64,177.44,182.3,174.9,167.91,167.6,172.13,173.39,176.12,172.61,168.64,156.45,156.45,155.6,155.47,160.3,162.3,160.53,159.4,160.49,156.07,162.41,162.99,161.17,157.82,152.6,149.7,155.39,154.34,149.57,146.04,150.05,151.41,175.92,175.23,172.12,191.04,186.39,177.39,178.92,179.38,174.97,170.46,168.83,153.76,155.24,162.01,161.88,161.11,162.47,160.69,156.96,153.51,152.57,151.82,151.82,145.43,141.3,141.4,132.49,143.69,140.64,146.23,145.68,148.57,148.39,143.42,150.5,150.15,150.54,150.83,151.49,155.81,154.77,133.26,156.37,151.5,148.37,141.84,131.84,126.11,132.27,129.29,126.95,130.24,130.65,139.21,136.79,132.82,130.86,131.34,148.04,145.2,158.47,166.54,168.53,166.04,169.77,173.27,174.35,171.83,171.65,175.23,176.86,176.41,166.73,170.48,173.13,175.37,178.32,177.9,174.89,170.21,170.21,163.99,174.14,173.09,175.08,171.71,176.4,180.43,181.04,181.04,182.73,180.17,183.78,184.59,184.51,189.64,184.06,175.36,169.63,167.58,158.73,160.94,148.67,148.67,164.12,159.11,168.04,167.5,156.08,151.17,159.89,168.58,168.78,170.38,173.62,174.77,168.3,173.35,174.17,174.8,152.13,152.13,150.45,144.74,146.72,149.5,149.17,149.71,155.4,154.52,157.13,157.48,161.73,159.66,154.77,153.91,157.45,156.93,155.1,152.89,154.95,154.95,153.83,152.28,146.58,148.33,150.37,149.91,158.41,160.99,148.37,143.62,139.18,139.03,139.21,143.01,146.42,142.61,145.43,145.94,138.62,135.63,134.62,137.7,137.91,133.14,131.07,134.77,138.32,140.23,140.85,145.54,143.88,146.87,134.77,138.39,137.5,137.05,138.94,135.09,134.73,134.07,137.58,136.51,137.53,137.53,132.24,132.82,130.18,124.63,118.35,121.53,120.13,117.78,122.85,128.36,128.51,124.34,123.23,121.79,120.55,114.25,116.92,116.74,114.92,106.21,103.36,103.22,97,98.39,95.94,95.94,94.97,95.56,94.73,93.19,90.07,97.44,98.94,103.65,102.92,107.14,109.27,105.32,107.66,108.17,113.26,113.11,113.96,110.53,111.66,112.56,110.6,110.36,112.15,112.47,114.33,113.02,118.22,118.22,117.32,115.93,115.79,120.25,120.09,123.35,127.59,127.02,128.27,127.61,129.94,128.68,130.94,133.31,115.16,114.77,118.66,121.93,121.6,117.7,117.94,114.91,116.14,117.48,119.94,118.28,115.26,118.27,110.53,108.53,110.7,114.16,113.67,111.14,111.81,106.4,108.21,107.75,108.51,111.59,113.55,113.55,113.25,111.07,115.55,114.47,116.66,118.55,124.36,123.75,123.41,122.21,123.2,122.55,124.11,121.1,121.41,112.34,115.1,122.08,121.86,121.23,123.15,122.37,117.28,116.48,119.64,120.82,123.07,123.18,124.76,129.33,129.8,130.73,131.85,129.32,127.59,128.63,128.18,150.83,165.15,164.94,159.15,158.54,158.5,157.69,159.78,159.66,164.37,168.88,169.68,173.68,176.12,174.2,175.83,177.25,176.15,180.95,177.27,178.58,167.62,169.28,165.54,166.74,166.74,166.06,168.54,169.21,167.61,166.27,169.05,170.88,175.57,177.51,181.03,180.38,192.01,190.74,197.87,203.35,204.13,210.99,214.03,214.03,216.89,216.61,208.72,210.54,216.55,222.97,227.26,236.08,247.69,242.26,240.65,264.16,270.73,260.96,258.44,256.93,256.93,275.4,286.66,287.99,284.27,280.85,285.32,292.41,322.52,327.43,392.57,446.45,369.77,376.95,376.5,388.18,389.74,386.17,404.65,402.65,402.65,432.03,461.73,452.67,453.47,419.64,402.59,391.97,341.74,336.2,374.26,375.21,377.22,364.66,354.06,306,324.79,319.21,282.12,275.11,224,216.52,181.8,215.23,215.17,218.58,254.16,271.4,265.82,258.88,252.72,263.73,242.37,228.73,241.59,259.82,274.52,276.23,288.39,288.39,327.62,357.29,367.32,375.06,379.43,375.64,345.62,368.47,355.14,364.97,402.01,387.1,402.89,393.52,352.97,383.1,386.64,393.87,392.59,412.41,408.32,407.37,398.09,404.31,402.22,409.5,406.67,410.47,416.53,411.13,411.13,412.13,412.82,405.56,420.25,452.01,443.69,444.39,435.04,445.75,478.09,473.44,515.9,489.63,470.72,498.72,494.3,499.16,505.29,503.75,500.44,504.19,483.59,496.24,483.03,508,543.46,563.51,608.31,608.31,690.31,699.51,687.44,701.74,777.42,753.47,763.4,778.1,755.27,755.37,826.92,789.35,801.41,761.52,713.17,774.88,743.11,754.5,748.65,720.1,747.4,748.4,747.41,749.7,731.14,713.96,691.73,782.51,815.84,830.8,923.87,949.77,945.46,1007.51,1031.75,1013.74,1018.34,1083.68,1126.76,1114,1254.01,1195.46,1125.8,1024.21,1052.7,1052.7,830.97,921.74,934.47,937.94,1055.97,1131.81,1111.68,1065.55,1112.66,1130.88,1067.57,957.17,975.87,1025.06,1059.94,1054.58,1079.6,1127.79,1044.57,1071.22,1041.77,1070.26,1071.82,1092.15,1113.04,1123.99,1160.85,1129.6,1106.42,1084.18,1061.8,1063.57,1071.49,1058.51,1057.63,1068.7,1021.74,1033.85,976.5,1007.88,1066.74,1059.39,1102.45,1081.96,1060.09,1032.66,1049.7,1036.19,1027.98,1026.95,1111.3,1224.62,1256.4,1232.1,1313.23,1397.6,1444.46,1444.46,1474.05,1428.36,1471.54,1431.43,1493.23,1507.47,1614.98,1635.41,1521.16,1578.01,1535.03,1610.12,1593.56,1567.19,1650.56,1748.96,1635.36,1611.4,1625.6,1665.33,1665.33,1670.16,1675.95,1748.4,1775.81,1836.45,1849.89,1902.41,2053.55,2214.56,2041.35,2137.6,2150.11,2126.43,2079.02,2079.02,2125.3,2140.14,2126.4,2130.55,2216.52,2222.28,2174.64,2102.35,1996.9,2113.37,2196.36,2150.81,2138.99,2144.62,2172.78,2137.65,2025.32,2042.53,2053.75,2053.75,2003.67,2008.53,1981.43,1966.13,1798.03,1758.62,1867.28,1716.79,1699.88,1807.92,1727.41,1643.77,1563.84,1504.73,1416.78,1695.05,1681.16,1760.53,1745.76,1781.52,1703.36,1766.09,1643.67,1647.97,1686.04,1666.31,1586.06,1611.53,1556.97,1538.3,1599.53,1680.83,1665.28,1665.28,1739.02,1740.45,1688.48,1720.77,1703.71,1766.52,1918.37,1842.64,1859.3,1861.64,1798.35,1809.33,1872.57,1811.09,1835.52,1857.67,1773.47,1747.45,1703.66,1785.29,1723.54,1695.1,1688.41,1669.79,1692.01,1582.97,1553.17,1484.45,1438.65,1484.07,1451.58,1454.2,1417.94,1476.62,1461.77,1526.1,1521.69,1558.03,1587.52,1573.36,1573.36,1570.03,1522.77,1441.54,1507.5,1522.8,1518.92,1506.82,1535.36,1534.78,1554.41,1508.28,1522.15,1551.66,1568.55,1562.31,1569.56,1652.25,1710.76,1690.75,1733.15,1713.12,1710.45,1705.97,1708.44,1708.44,1659.82,1622.25,1642.79,1653.2,1725.55,1682.37,1644.22,1637.22,1621.17,1626.2,1662.14,1649.03,1633.85,1619.05,1654.89,1622.58,1628.11,1704.54,1729.33,1785.87,1786.05,1789.02,1798.35,1759.27,1796.16,1786.68,1781.22,1817.53,1804.75,1726.74,1675.25,1733.83,1694.78,1711.86,1777.39,1782.9,1789.72,1764.46,1791.53,1839.32,1851.43,1847.32,1843.05,1846.02,1846.02,1894.71,1897.1,1899.59,1852.81,1869.75,1873.5,1902.03,1904.95,1911.24,1837.46,1860.64,1892.24,1896.52,1948.74,1991.44,1956.72,1966.15,1951.48,1950.83,1966.71,1964.34,1969.78,1997.11,1976.67,1992.9,2027.58,2041.07,2059.29,2121.47,2189.62,2174.92,2178.77,2249.74,2289.19,2579.04,2562.86,2611.76,2710.35,2803.36,3041.4,2949.32,3054.66,3095.05,3075.37,2926.52,2575.62,2687.48,2676.3,2600.58,2550.18,2654.21,2740.47,2759.02,2861.39,2911.24,2790.86,2808.39,2808.39,2722.63,2861.22,2880.77,2755.55,2729.38,2554.15,2539.16,2646.71,2690.02,2526.05,2559.34,2431.95,2412.07,2456.06,2332.58,2346.8,2264.68,2361.79,2538.8,2685.09,2685.09,2752.88,2739.12,2733.38,2693.49,2659.37,3019.23,2892.92,2738.24,2679.3,2584.33,2662.74,2678.54,2783.78,2595.9,2641.33,2641.33,2593.26,2505.54,2507.1,2375.31,2340.33,2311.14,2358.98,2086.42,2129.83,2357.24,2343.47,2279.08,2242.54,2323.52,2283.31,2320.2,2345.36,2276.28,2164.18,2203.84,2321.28,2323.7,2205.32,2156.58,2156.58,2067.37,1922.69,2015.12,2038.02,2190.42,2175.17,2214.23,2112.06,2109.54,2024.71,2074.59,2161.58,2109.57,2001.48,1928.56,2017.94,2114.42,2193.37,2278.4,2318.08,2501.33,2514.24,2551.51,2543.26,2747.6,2767.05,2753.01,2711.76,2729.35,2882.51,2746.14,2631.64,2660.58,2580.63,2455.91,2483.64,2572.78,2478.74,2478.74,2527.28,2587.32,2459.11,2538.58,2529.19,2511.5,2205.5,2218.3,2208.24,2191.25,2272.23,2288.11,2397.25,2197.59,2178.39,1980.75,2013.29,1847.1,1832,1936.66,1822.86,1916.58,1786.22,1785.24,1670.69,1698.37,1580.75,1657.86,1780.99,1911.6,1911.6,1908.15,1863.13,1950.27,1770.47,1798.88,1803.46,1825.96,1809.65,1753.21,1628.69,1667.6,1759.02,1608.79,1636.42,1636.42,1789.5,1782.32,1774.65,1854.95,1849.01,1756.48,1724.97,1694.65,1715.71,1715.71,1759.52,1749.46,1846.17,1893.12,1769.16,1759.55,1789.52,1799.13,1812.37,1815.99,1853.62,1868.49,2051.24,2055.29,2026.52,1954.25,2074.74,2120.64,2243.32,2244.27,2269.26,2320.68,2330.01,2175.52,2192.54,2139.01,2222.23,2163.9,2265.06,2335.2,2314.38,2295.01,2286.5,2239.67,2188.69,2238.06,2242.92,2235.17,2174.92,2150.23,2096.48,2080.7,2092.41,2039.94,2039.94,2071.72,2141.78,2183.75,2262.42,2298.2,2205.42,2284.54,2293.15,2290.13,2333.31,2330.74,2270.87,2178.7,2078.59,2083.72,2136.04,2172.81,2024.84,2002.49,1829.99,1883.13,1817.98,1797.75,1684.06,1683.23,1634.46,1640.04,1673.86,1547.56,1655.97,1662.31,1676.28,1564.85,1618.9,1594.82,1679.15,1695.91,1699.31,1725.2,1717.8,1719.92,1622.98,1625.47,1566.28,1487.85,1444.21,1340.71,1439.83,1479.47,1441.57,1467.76,1411.14,1382.83,1360.34,1267.33,1282.73,1383.06,1383.06,1380.49,1380.95,1365.17,1469.88,1469.88,1471.09,1377.4,1357.54,1313.91,1309.38,1351.73,1266.95,1215.08,1183.75,1190.32,1134.15,1131.44,1040.31,1038.58,946.32,929.71,929.71,823.64,850.9,919.67,929.94,929.94,816.1,857.92,833.01,853.54,904.2,897.25,930.24,932.81,924.05,924.05,992.68,972.22,960.06,1007.25,1085.23,1086.29,1090.37,1209.95,1343.05,1258.19,1307.72,1369.55,1421.33,1434.24,1470.33,1485.81,1519.63,1565.15,1486.41,1469.42,1579.72,1617.39,1525.29,1572.63,1572.63,1490.03,1516.38,1525.52,1486.34,1567.49,1553,1530.8,1441.19,1493.21,1463.16,1417.11,1374,1305.45,1309.38,1317.23,1383.51,1362.3,1390.08,1359.88,1383.44,1491.62,1443.08,1451.16,1437.49,1448.06,1428.28,1463.69,1474.26,1566.21,1470.41,1453.87,1400.57,1397.1,1397.1,1392.95,1410.16,1362.98,1403.44,1396.65,1412.05,1391.44,1363.35,1230.48,1246.26,1227.16,1212.97,1160.73,1209.35,1240.45,1221.73,1210.25,1212.52,1216.97,1283.86,1296.92,1276.99,1272.38,1299.11,1268.16,1255.85,1257.13,1312.55,1335.42,1359.96,1425.86,1402.46,1380.79,1392.65,1458.33,1458.33,1518.65,1539.56,1566.66,1615.36,1642.84,1670.77,1695.38,1773.06,1845.09,1886.08,1953.12,1938.62,1931.9,1966.93,1966.93,2071.95,1958.78,1997.66,1937.19,1819.79,1888.95,1934.47,1943.98,1976.22,2112.49,2112.49,2132.57,2087.72,2071.8,2035.41,2036.77,2053.37,2097.99,2124.26,2192.21,2214.56,2198.85,1984.75,1963.01,2031.25,2002.72,1995.7,1930.47,2011.48,2018.95,1970.93,1918.39,1957.72,1916.5,1898.31,1885.1,1828.4,1852.18,1831.87,1810.06,1758.72,1703.16,1654.99,1626.83,1746.04,1760.46,1788.16,1736.68,1801.22,1802.96,1941.57,1939.45,1948.36,1849.69,1849.69,1936.36,1901.86,1898.61,1876.04,2065.38,2019.33,2048.17,2083.95,2071.49,2002.72,2011.93,1982.41,1930.39,1848.71,1864.64,1842.97,1815.64,1860.03,1889.02,1899.44,1861.17,1971.61,1963.23,1966.86,1960.37,1990.19,1985.43,1954.33,1895.82,1916.96,1923.98,1832.1,1661.71,1600.41,1601.09,1634.61,1603.65,1553.37,1565,1489.96,1516.23,1552.62,1649.63,1660.58,1655.37,1677.34,1676.81,1585.23,1620.49,1688.89,1792.31,1833.31,1763.48,1768.84,1778.65,1820.93,1768.16,1768.16,1777.52,1782.27,1862.6,1843.12,1812.47,1803.03,1778.5,1802.2,1807.11,1831.8,1840.86,1809.9,1789.29,1806.51,1895.29,1913.79,1903.07,1941.87,1865.77,1921.33,1906.54,1906.54,1937.26,1973.73,1911.37,1875.89,1875.43,1800.17,1796.24,1792.92,1815.26,1773.82,1766.12,1715.39,1652.5,1652.5,1660.2,1627.28,1599.58,1601.92,1576.32,1578.89,1569,1378.76,1383.44,1441.42,1446.4,1413.94,1425.79,1418.62,1366.9,1397.4,1416.13,1431.07,1461.35,1420.28,1389.25,1424.66,1513.29,1509.51,1509.51,1462.78,1470.41,1490.34,1449.27,1505.36,1507.85,1525.29,1524.08,1529.82,1420.35,1364.49,1332.78,1348.71,1323.72,1342.07,1340.33,1279.48,1226.79,1234.86,1312.09,1293.37,1326.14,1304.7,1289.67,1303.26,1341.31,1357.62,1327.12,1327.12,1322.81,1257.96,1271.18,1291.79,1244.9,1305.9,1335.35,1296.69,1318.13,1291.33,1219.08,1186.09,1173.56,1131.89,1110.15,1072.4,1092.25,1223.99,1284.77,1270.5,1464.97,1383.66,1358.83,1358.98,1367.88,1394.84,1342.37,1319.04,1298.28,1271.86,1297.67,1340.4,1313.53,1319.95,1339.73,1320.78,1408.73,1359.73,1311.64,1353.16,1353.16,1334.37,1330.14,1349.77,1344.41,1330.89,1319.42,1321.15,1343.35,1339.88,1312.02,1288.39,1338.44,1377.55,1343.88,1415.07,1395.59,1395.59,1370.75,1381.62,1378.38,1414.39,1482.49,1490.41,1493.88,1584.33,1745.89,1860.11,1860.11,1898.84,1909.56,1980.45,1987.47,1819.64,1874,1907.29,1936.89,1876.04,1881.55,1805.83,1898.76,1860.03,1630.61,1662.77,1659.37,1752.23,1680.66,1752,1637.17,1567.79,1501.43,1514.72,1447.68,1501.13,1509.89,1490.94,1569,1520.31,1616.64,1631.59,1681.41,1669.18,1685.57,1590.37,1663.29,1609.62,1579.42,1553.3,1557.3,1616.41,1616.41,1589.91,1656.42,1737.66,1590.9,1632.72,1707.46,1722.26,1734.94,1738.56,1712.06,1720.29,1715.23,1841.46,1798.66,1887.36,1919.6,1940.36,1919.22,1966.33,1975.16,1947.91,1879.96,1816.85,1887.97,1818.13,1845.84,1819.79,1802.58,1644.27,1654.54,1657.63,1670.92,1667.6,1666.16,1652.2,1645.55,1612.94,1966.48,2032.24,1981.81,1959.23,1944.36,1886.23,1879.66,1833.31,1898.23,2178.24,2241.51,2425.03,2642.31,2479.92,2493.13,2349.24,2421.26,2557.3,2612.11,2582.14,2564.09,2661.63,2556.17,2553.45,2513.14,2513.14,2605.77,2695.83,2653.03,2702.17,2789.45,2938.4,2942.7,3027.25,3206.78,3156.42,3293.3,3495.55,3622.68,3322.74,3292.84,3178.77,3250.79,3489.96,3489.96,3428.43,3258.8,3151.22,3048.77,2863.35,3098.6,3103.2,2977.2,2981.58,2981.58,2980.07,3044.77,2992.3,3232.82,3124.11,3219.84,3219.84,3201.49,3133.85,3113.24,3069.45,2998.26,3005.36,2937.49,3021.89,3054.51,2896.57,2960.97,2854.98,2825.91,2730.03,2647.82,2479.99,2540.47,2687.15,2686.4,2686.4,2673.34,2722.03,2675.52,2550.2,2495.32,2285.97,2195.38,2128.57,2211.84,2148.95,2053.75,2107.05,1988.9,1983.01,1677.11,1740.75,1872.94,1817,1887.21,1796.84,1700.97,1780.61,1783.63,1877.62,2101.69,2175.3,2053.9,2061.98,1989.66,1956.52,2026.72,2134.68,2017.82,1807.56,1761.21,1674.92,2054.96,1905.48,1904.8,1905.1,1918.39,1823.57,1822.21,1822.21,1717.5,1796.54,1892.95,1959.16,2151.22,2158.24,2204.67,2130.15,2117.77,2168.28,2115.81,2078.74,2085.31,2150.23,2251.7,2403.59,2522.04,2624.79,2588.1,2642.16,2582.59,2595.65,2526.2,2574.66,2561.83,2561.83,2739.62,2694.4,2705.95,2615.58,2587.12,2599.05,2506.79,2149.33,2228.14,2329.61,2461.8,2464.37,2409.1,2455.91,2484.75,2388.27,2431.3,2431.3,2432.13,2632.34,2570.36,2472.82,2459.46,2443.23,2398.16,2270.19,2382.98,2380.72,2380.72,2219.08,2248.3,2233.73,2339.35,2366.83,2392.42,2346.22,2428.43,2411.37,2488.68,2479.92,2507.25,2510.64,2304.85,2386.08,2458.02,2424.88,2408.58,2327.27,2284.69,2334.74,2330.67,2415.14,2432.96,2488.68,2559.49,2573.15,2562.13,2533.44,2495.55,2530.27,2486.11,2445.27,2416.65,2566.89,2616.64,2654.91,2639.29,2611.96,2520.53,2520.53,2486.49,2522.2,2555.71,2648.65,2615.13,2619.43,2625.62,2784.31,2989.13,3095.58,3183,3215.01,3146.99,3216.59,3278.05,3214.93,3342.82,3196.36,3324.78,3345.99,3357.39,3468.67,3291.56,3244.98,3421.79,3269.59,3311.87,3288.09,3121.62,3290.8,3240.53,3285.14,3236.83,3316.55,3377.85,3341.39,3313.98,3389.55,3274.35,3415.52,3476.9,3484.15,3322.51,3446.78,3535.94,3353.92,3488.37,3366.37,3242.64,3361.24,3318.89,3250.79,3034.8,3052.62,3087.12,3029.22,3049.9,2983.77,2952.51,3154.01,3166.24,3220.44,3220.44,3247.55,3247.32,3240.53,3372.64,3431.45,3435,3318.59,3360.79,3408.2,3373.77,3464.89,3588.33,3698.32,3527.56,3649.18,3632.79,3689.64,3665.71,3664.5,3664.5,3587.42,3470.03,3430.7,3395.14,3307.19,3409.86,3268.61,3256.91,3290.05,3359.58,3389.4,3376.11,3315.72,3310.96,3302.88,3302.88,3165.11,3257.13,3392.42,3390.16,3285.52,3253.06,3257.29,3144.8,3249.36,3184.43,3185.57,3065.15,2998.72,3103.65,3150.54,3210.1,3233.2,3148.65,3151.44,3151.44,3100.03,3105.24,3108.18,3109.01,3018.5,3090.59,3151.14,3084.55,3038.73,3044.84,2962.63,3064.62,3061.68,2995.09,3009.81,3014.04,3078.82,2982.11,2953.34,2986.26,3014.27,2965.27,2871.06,2777.9,2875.21,2891.67,2913.71,2809.23,2731.62,2682.17,2806.51,2878.3,2722.26,2722.26,2663.6,2617.02,2591.35,2609.24,2634.38,2660.58,2749.51,2959.01,2935.98,3024.46,2963.16,2917.26,2925.49,2821.38,2840.86,2858.75,2838.74,2814.43,2881.1,2950.48,2963.23,2939.53,3010.19,3108.79,3233.81,3359.5,3272.31,3361.54,3346.67,3187.68,3095.2,3050.81,3150.08,3154.54,3216.14,3216.14,3273.37,3324.48,3337.61,3289.97,3139.66,3199,3198.7,3159.07,2951.83,3087.35,2994.72,2880.79,3013.36,3068.32,3103.96,3054.96,2992.45,3023.48,3023.48,3057.9,2880.95,2835.04,2831.95,2866.6,3109.16,3175.3,3210.78,2970.33,2970.33,3169.03,3041.67,2974.94,3069.23,3078.36,2980.22,2990.94,2977.96,2952.29,2875.13,2790.05,2860.71,2823.57,2413.48,2363.2,2334.44,2321,2252.15,2331.65,2349.46,2431.53,2471.31,2427.53,2412.28,2480.6,2497.96,2512.53,2472.52,2566.51,2583.95,2561.53,2543.18,2650.76,2605.54,2739.39,2634.38,2644.19,2610.75,2678.62,2632.87,2777.82,2688.28,2695.23,2841.39,2673.11,2673.11,2779.41,2776.76,2744.68,2758.87,2710.03,2691.98,2703.31,2764.61,2750.04,2833.31,2860.49,2869.7,2853.24,2809.23,2698.55,2663.75,2678.62,2673.34,2797.75,2859.2,2873.92,2852.26,2831.04,2889.17,2853.92,2832.78,2771.86,2736.22,2677.94,2778.65,2821.3,2917.64,2827.87,2810.06,2956.52,3076.1,3051.64,3044.69,3018.35,3048.62,3008.46,2907.97,2594.67,2704.36,2854.07,2867.13,2950.63,3000.53,2945.95,2866.83,2869.62,2896.87,2826.59,2610.75,2910.01,2904.12,2869.85,2869.85,3019.78,3123.43,3204.44,3205.42,3206.7,3100.18,2779.1,2753.28,2634.91,2626.23,2636.04,2758.57],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1912.11]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[],"stale":["KOSPI200"]}
};
