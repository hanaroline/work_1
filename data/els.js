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
  "updatedAt": "2026-12-15T23:41:40.800Z",
  "checkedAt": "2026-12-15T23:41:40.800Z",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
      "status": "청약 마지막날",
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
  "history": {"updatedAt":"2026-12-15T23:41:42.141Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215],"series":{"AMD":[null,100,102.72,107.97,107.6,108.82,108.63,108.63,113.23,108.35,108.72,106.38,106.38,107.22,107.22,105.44,106.19,107.79,107.32,105.07,100.94,99.25,99.25,92.12,92.68,91.65,91.46,92.96,97.94,97.09,98.69,100.09,99.53,97.28,113.13,115.2,114.82,127.86,124.67,127.2,125.89,127.39,126.55,124.39,124.77,121.67,123.17,123.17,131.33,133.96,134.33,132.46,142.59,135.65,140.34,130.39,122.23,122.33,122.42,124.02,125.05,130.49,133.96,132.27,131.14,128.05,126.55,135.08,129.64,132.27,129.36,128.52,128.52,128.42,128.61,131.8,136.49,137.34,132.83,132.93,124.48,126.83,122.89,122.89,119.7,115.48,115.48,119.98,121.48,120.45,122.98,121.95,123.17,126.55,125.8,127.77,124.77,127.77,96.81,97.47,94.75,95.59,94.18,95.5,101.22,103.85,105.63,107.13,119.61,105.07,105.82,107.04,103.56,102.16,102.16,103,103.19,103.19,104.32,104.97,102.53,102.25,105.44,112.85,116.14,121.01,115.2,113.41,112.2,110.41,107.88,107.32,111.91,118.57,131.14,134.9,132.93,132.08,125.7,124.11,118.2,117.07,113.98,113.98,123.73,122.14,125.33,129.55,130.3,134.05,126.92,130.58,129.46,126.45,127.11,129.46,130.21,132.83,132.36,138.46,132.46,130.86,127.67,128.61,125.42,124.2,123.08,125.98,122.98,120.36,113.7,114.73,119.7,122.14,118.48,115.76,116.04,113.04,114.17,117.07,117.26,116.6,114.73,113.98,118.86,121.95,123.73,123.73,121.2,120.64,118.48,114.92,117.73,115.38,114.63,115.01,117.45,122.7,123.08,128.89,125.8,124.77,118.29,116.79,119.51,119.51,119.61,119.23,125.89,124.86,125.14,124.11,126.36,128.52,130.21,133.21,133.4,133.77,132.83,131.99,130.86,129.55,132.27,133.68,115.67,112.66,111.07,102.16,103.1,101.31,101.78,104.32,111.91,113.04,109.85,104.32,105.63,104.03,104.32,103.85,105.53,106.75,106.38,106.94,106.66,106.66,106.75,108.35,104.78,101.59,102.16,100.66,94.09,92.96,93.81,94.18,93.25,95.31,92.87,94.84,95.03,96.53,103,102.72,103,102.16,98.87,98.87,98.12,98.78,98.97,96.44,103,108.35,113.7,111.44,115.2,110.88,112.2,113.88,112.76,112.76,111.73,114.26,116.98,118.11,118.67,121.39,119.23,116.42,121.48,124.95,120.73,128.89,124.3,116.79,108.54,109.29,108.82,105.25,106.1,109.57,110.51,114.45,114.35,110.88,110.88,112.76,109.94,111.07,113.23,116.51,117.54,113.6,111.63,110.79,111.73,110.32,114.82,112.29,109.76,108.07,109.19,106.57,107.5,107.6,107.22,104.22,105.63,102.35,99.72,97.94,93.81,92.03,94.28,94.28,89.4,89.59,91.65,94,90.15,89.4,93.62,92.12,94.56,93.15,94.65,98.69,97.19,94.84,93.71,94.18,94.65,91.09,103.56,104.22,102.06,104.41,102.91,102.53,105.82,108.72,108.91,112.1,113.79,112.1,114.73,116.79,120.26,120.26,121.95,121.86,121.76,122.89,125.8,127.02,127.02,125.33,129.64,128.8,135.08,139.31,139.31,147,139.68,143.06,147.56,148.69,153.1,152.44,153.28,160.51,156.57,154.97,146.81,148.22,141.74,145.4,140.43,143.62,140.62,142.21,140.71,140.71,145.4,153.47,155.82,155.25,152.63,155.35,152.63,155.53,158.26,158.07,156.75,154.78,156.29,151.88,150.56,172.14,177.67,182.18,171.95,173.36,176.27,173.45,182.27,183.49,183.68,179.17,178.8,185.08,187.8,184.8,181.33,185.46,187.43,191.37,196.06,209.1,224.95,236.96,234.99,236.4,233.49,236.12,236.12,263.23,267.45,261.16,256.85,280.39,282.36,302.16,285.93,306.94,304.22,299.53,292.78,292.5,290.99,305.91,305.53,301.97,305.72,289.77,294.75,272.23,266.7,260.6,256.57,248.22,255.53,234.52,237.34,247.09,246.34,264.35,256.1,249.72,221.95,234.8,235.37,213.79,180.77,165.38,158.07,161.35,170.83,189.68,189.77,186.68,194,204.88,198.87,197.28,178.52,183.96,195.22,201.59,193.81,179.27,180.21,175.7,175.7,181.8,188.37,197.47,200.19,201.03,199.81,222.42,198.12,198.12,199.81,182.55,187.52,187.43,192.12,186.3,186.68,176.64,182.93,170.36,168.29,158.82,156.19,156.19,167.92,164.07,167.17,173.17,176.64,159.94,178.24,192.96,194.65,189.4,185.18,190.15,189.77,191.18,185.08,189.96,194.84,194.84,185.37,185.74,195.59,205.72,189.31,180.58,216.6,228.99,229.92,226.36,218.67,218.2,212.66,216.23,215.38,214.07,214.35,216.98,222.14,222.14,224.67,224.67,224.39,228.52,231.8,227.11,220.26,220.73,222.14,219.23,220.45,210.23,207.13,206.47,215.38,220.36,219.32,214.07,218.48,218.11,243.9,241.09,261.63,247.37,243.62,240.99,233.49,235.08,239.4,247.28,250.94,272.23,272.89,271.86,267.64,255.53,261.07,260.69,261.26,256.38,262.01,257.88,259.66,259.66,264.35,262.38,266.98,259.47,261.54,259.76,259.19,251.5,265.38,264.73,257.22,250.09,254.13,255.25,262.29,246.15,256.29,258.72,262.76,257.97,250.28,256.57,257.13,247.28,248.03,248.03,272.51,263.51,262.95,257.13,258.72,277.39,276.74,298.5,304.03,311.73,304.03,301.88,294.47,284.8,273.92,285.65,286.12,281.52,272.98,274.48,270.73,280.68,288.37,284.9,292.68,293.06,292.59,292.59,295.5,300.56,310.98,316.98,310.13,311.54,322.61,317.54,315.2,309.57,304.97,308.16,314.17,319.98,315.85,319.14,314.07,317.73,285.65,280.11,276.17,262.57,270.73,273.83,318.2,320.73,304.22,301.22,283.68,278.33,292.5,295.31,288.18,297.37,299.25,277.11,284.05,283.3,288.74,295.03,295.03,295.03,289.87,290.34,295.5,286.68,286.12,283.58,279.17,283.4,287.9,289.21,290.71,285.37,284.15,281.89,287.43,276.92,277.11,276.45,269.42,271.95,269.79,265.57,269.04,272.14,271.39,264.82,266.98,266.23,279.08,286.4,288.18,289.02,292.12,290.53,300.47,295.59,294.18,297.56,306.85,316.04,309.85,310.79,318.29,327.3,340.43,339.12,337.05,340.34,340.43,340.62,344.37,351.97,359.76,361.73,374.11,387.34,384.43,370.73,367.26,373.26,365.76,369.7,369.7,367.26,363.32,364.92,372.33,371.67,371.76,365.2,369.98,370.26,399.53,386.02,397.28,401.22,396.81,401.78,414.17,426.45,436.59,436.59,437.43,433.21,427.02,430.21,460.6,455.91,453.94,452.63,448.69,459.38,451.88,457.32,452.25,455.44,466.89,477.77,477.77,478.89,482.46,485.08,472.33,462.1,474.02,445.68,457.6,440.9,450.47,463.88,467.54,462.66,466.51,490.24,504.69,505.53,511.54,518.86,518.86,533.68,552.53,537.24,499.81,460.79,446.25,445.5,412.85,426.64,445.22,438.56,470.08,451.31,455.82,405.91,425.7,428.71,365.95,411.82,363.13,392.87,366.98,373.55,371.58,390.62,433.58,418.67,445.59,436.96,448.97,426.64,409.57,417.35,399.53,445.78,446.15,457.69,453.85,453.85,477.86,515.29,515.85,534.24,530.96,534.43,496.44,524.58,524.39,527.02,529.92,520.73,503.38,491.46,467.92,493.06,489.59,489.31,487.34,498.97,522.89,504.32,489.49,511.35,508.44,512.1,520.36,528.99,512.66,517.54,517.54,498.97,494.75,485.37,504.69,503.1,502.25,494.65,493.71,498.12,496.9,528.99,538.84,495.59,501.88,512.95,510.88,511.73,506.94,508.72,513.7,506.47,491.46,487.15,469.98,471.67,493.53,493.25,490.99,490.99,500.94,496.53,501.22,537.15,524.2,502.72,513.32,519.14,515.2,516.32,539.02,534.71,579.64,558.82,651.03,647,634.24,713.79,733.58,726.36,728.61,797.75,800.28,813.41,795.97,771.48,721.2,774.95,767.73,762.66,773.17,766.04,760.69,776.45,786.21,779.36,810.04,806.94,786.12,802.53,851.97,864.73,846.34,774.3,769.32,769.32,738.18,768.39,740.9,716.14,730.77,740.43,719.14,718.11,702.91,731.14,728.89,701.03,711.26,732.27,745.59,767.07,769.14,796.06,767.35,808.16,792.5,813.23,811.54,779.55,790.71,800,789.96,779.83,780.21,769.23,765.1,742.96,745.03,768.86,771.39,739.96,716.7,731.89,706.29,700.75,718.39,763.13,778.61,805.63,779.74,731.61,762.48,767.73,763.88,785.46,781.99,774.3,802.44,794,800.28,798.03,813.41,813.41,817.92,869.23,868.95,879.36,865.95,882.18,882.46,871.67,842.68,859.85,859.76,889.12,911.07,908.54,908.44,899.81,874.58,873.92,858.82,861.26,861.26,859.29,850.09,865.76,860.32,865.85,870.26,847.37,892.68,887.24,912.29,894.56,860.98,851.69,827.49,827.49,839.12,832.55,858.63,870.45,883.02,888.46,833.4,821.01,803.38,822.33,833.58,824.48,824.01,824.58,858.07,852.81,866.32,869.23,879.64,879.64,857.97,843.71,831.52,840.34,800.84,794.93,815.57,773.17,792.78,810.41,789.21,758.54,729.36,736.59,693.81,736.68,727.2,762.01,760.32,773.92,776.27,775.14,732.83,741.65,753.28,735.27,717.45,715.01,726.17,723.64,712.95,736.4,760.69,760.69,763.88,763.98,771.11,781.89,776.36,737.15,752.25,736.87,778.71,770.64,760.88,743.62,765.57,741.65,776.36,801.22,799.34,788.18,787.15,765.67,736.87,737.43,730.11,730.68,739.31,712.85,720.73,700.19,685.65,699.72,700.28,698.31,715.1,732.27,723.92,726.45,730.39,734.9,735.65,751.22,751.22,758.07,768.95,753.1,765.29,763.13,758.82,750.09,765.1,762.76,765.01,754.88,751.5,793.25,794.09,774.77,784.05,786.3,807.69,803.19,816.89,839.77,881.14,875.33,888.37,888.37,886.21,849.34,841.84,852.72,851.88,846.72,835.37,815.48,805.72,812.2,817.17,838.74,855.63,864.45,861.35,853.94,918.67,965.76,996.15,1019.04,1055.91,1114.17,1053.94,1032.93,1009.19,998.87,1010.13,999.06,1037.05,1008.26,1009.01,970.36,972.8,981.71,1020.36,1009.85,1015.95,1006.29,1045.03,1044.28,1038.65,1031.8,1024.39,1031.14,1031.14,1023.92,995.97,995.78,986.87,983.11,991.84,990.62,996.44,974.48,952.63,964.54,979.17,995.78,992.5,1014.63,952.35,941.37,965.29,961.07,941.28,955.07,972.23,998.59,985.55,981.99,985.37,1024.02,1050.56,1051.78,1092.21,1091.28,1091.84,1119.42,1124.02,1147.84,1153.19,1147.09,1136.59,1127.86,1174.77,1197.28,1224.48,1289.87,1278.99,1408.63,1397,1312.1,1369.7,1387.34,1374.2,1430.11,1419.7,1454.22,1457.88,1430.77,1406.38,1480.3,1480.3,1452.25,1518.86,1485.65,1398.78,1413.51,1350.94,1304.5,1358.82,1362.48,1295.5,1299.72,1255.16,1272.05,1374.3,1300.56,1292.21,1273.92,1353.19,1349.72,1370.92,1370.92,1448.03,1436.68,1390.81,1361.63,1349.91,1409.38,1354.78,1277.2,1277.95,1238.27,1238.27,1288.09,1289.59,1245.22,1284.05,1284.05,1237.62,1203.28,1143.43,1114.54,1093.15,1042.5,1038.56,962.48,987.24,1071.76,1095.5,1151.59,1126.45,1159.47,1160.13,1202.91,1246.25,1179.83,1061.73,1071.95,1139.49,1104.03,1054.13,1067.82,1067.82,1084.9,1029.64,1093.9,1135.65,1157.04,1067.82,1109.57,1050.47,1016.98,965.76,989.96,1041.74,998.69,978.33,959.19,1025.61,1082.27,1047.75,1064.35,1087.43,1076.74,1068.67,1130.68,1122.61,1127.95,1156,1118.39,1025.7,1014.92,1036.87,1002.06,972.51,972.98,947.47,913.41,892.12,916.89,872.98,872.98,880.77,909.29,881.99,842.87,826.83,850.75,798.87,796.53,840.9,802.25,842.78,854.88,932.65,880.58,894.37,810.13,832.36,824.77,816.7,892.31,884.05,961.26,903.19,906.85,877.11,891.84,855.16,869.14,926.36,959.29,959.29,955.53,949.53,1018.67,997.19,991.09,987.62,955.91,926.83,889.49,816.04,816.04,837.71,769.7,765.2,765.2,786.02,785.65,773.26,816.89,808.26,757.79,731.61,717.35,691.09,691.09,705.44,706.85,743.9,744.37,721.86,716.32,727.2,737.34,760.88,763.88,805.63,838.93,854.5,826.45,821.2,799.72,842.59,859.94,886.21,907.88,931.43,920.17,974.77,959.76,938.74,896.25,929.17,920.45,945.87,947.56,939.96,921.86,942.21,900.09,870.92,867.64,869.89,911.63,855.35,830.11,815.57,796.15,772.33,752.72,752.72,738.46,746.81,776.55,801.59,794,722.61,726.55,719.14,717.73,720.17,705.91,698.69,651.97,637.52,621.95,630.11,641.28,601.69,594.37,620.17,636.96,637.34,636.49,548.22,542.31,540.62,542.68,552.91,524.77,543.71,543.34,536.87,541.93,551.78,550.66,576.64,560.32,549.72,581.71,563.41,559.66,550,563.88,583.4,591.74,598.97,562.1,642.31,678.89,689.77,716.42,681.99,693.25,690.15,679.74,705.91,716.7,716.7,704.88,686.59,688.46,728.24,726.83,703.38,690.62,659.19,657.97,661.07,643.43,662.95,672.14,646.62,624.11,613.6,605.91,610.23,634.9,599.06,605.25,605.25,593.53,586.96,608.07,607.6,607.6,600.56,606.57,584.71,600,630.77,638.37,647.84,664.17,666.04,666.04,671.58,661.63,635.18,657.32,717.92,700.75,702.72,705.07,707.32,679.64,704.97,794,828.42,807.6,784.99,805.91,794.47,780.58,764.35,779.83,806.29,799.06,751.22,736.4,736.4,720.17,718.67,748.12,732.55,738.93,737.15,734.43,754.6,764.73,761.35,770.26,800.84,788.27,775.52,769.32,820.36,841.28,906.19,917.82,908.16,899.91,915.38,940.71,918.86,906.29,887.05,901.41,918.2,919.42,905.82,899.34,868.29,867.45,867.45,895.68,882.08,866.14,863.88,860.69,843.06,842.21,843.71,845.31,829.55,821.48,786.12,806.19,820.26,838.37,841.37,843.43,765.67,812.48,842.78,891.56,891.74,910.13,910.88,893.62,913.7,951.97,973.26,1012.48,992.68,1013.13,1014.26,1015.67,1128.99,1191.65,1191.65,1175.14,1108.91,1120.73,1105.63,1106.29,1165.38,1105.35,1135.55,1171.86,1211.91,1168.2,1194.47,1165.48,1126.45,1126.45,1115.67,1051.69,1038.46,1031.99,1008.54,1035.55,1033.49,1043.53,1068.57,1086.49,1086.49,1068.95,1064.54,1061.63,1065.48,1044.28,1074.86,1087.43,1087.62,1109.94,1106.29,1092.21,1034.24,1040.81,1037.62,1060.04,1032.74,1042.21,1059.66,1073.17,1103.19,1025.8,1061.44,1086.49,1095.78,1062.2,1036.3,1034.05,1009.1,1050.47,1044.56,1005.53,979.74,989.21,1015.2,991.18,1026.55,954.97,959.19,962.57,993.62,999.91,991.74,1026.74,1026.74,1039.21,1025.14,999.91,995.22,987.99,987.9,1010.41,1000.28,952.06,960.32,953.19,941.28,901.59,902.44,913.51,900.19,919.98,963.98,964.54,968.76,938.84,976.27,965.38,1006,1003.47,1022.61,1016.04,1020.54,985.83,998.69,986.3,958.44,960.6,955.07,938.18,953.75,901.13,878.71,904.6,902.25,924.02,1013.51,1011.54,1053,1048.31,1064.26,1065.57,1064.63,1112.48,1095.59,1124.58,1106.94,1124.11,1131.52,1140.06,1117.82,1149.25,1149.25,1147.37,1150.56,1144.56,1161.82,1136.59,1138.74,1112.29,1110.51,1095.87,1204.22,1209.38,1260.88,1290.9,1296.34,1294.56,1305.35,1303,1314.73,1270.83,1312.48,1309.57,1309.57,1345.31,1370.26,1395.5,1382.83,1300,1269.42,1275.89,1300,1371.29,1400.19,1393.43,1388.56,1374.86,1374.86,1489.12,1502.53,1525.98,1634.43,1577.67,1579.92,1672.51,1691.65,1662.76,1668.2,1614.07,1573.08,1599.25,1666.6,1634.43,1574.86,1603.56,1588.65,1618.01,1612.66,1609.19,1676.36,1658.16,1631.05,1631.05,1554.32,1541.18,1706,1655.91,1651.13,1669.79,1656.1,1806.1,1900.94,1926.45,1924.3,1975.89,1982.93,1945.5,1861.07,1902.06,1827.3,1754.78,1792.31,1788.46,1701.88,1686.02,1676.17,1685.27,1675.7,1668.57,1684.71,1693.15,1693.15,1719.89,1676.36,1695.78,1555.63,1598.69,1593.81,1602.06,1567.92,1599.44,1531.71,1503.94,1533.4,1444.84,1454.78,1375.61,1394.37,1428.42,1423.45,1442.4,1476.55,1502.81,1485.74,1353.38,1371.11,1412.76,1461.35,1448.69,1441.09,1429.55,1425.14,1412.38,1436.77,1497.84,1525.52,1542.87,1560.32,1544.65,1552.72,1504.97,1560.6,1560.6,1609.85,1549.16,1564.26,1565.67,1534.24,1500.84,1558.82,1564.54,1574.77,1504.13,1491.18,1503.19,1500,1497.47,1485.93,1450.56,1450.56,1517.64,1512.48,1503.28,1503.28,1477.86,1495.97,1521.67,1479.27,1541.37,1537.52,1537.52,1612.57,1676.27,1661.35,1725.7,1706.75,1703.66,1686.96,1665.57,1495.59,1461.26,1421.95,1462.2,1444.65,1356.75,1297.56,1313.23,1310.98,1298.69,1355.35,1243.34,1242.96,1264.73,1221.2,1207.04,1278.8,1259.57,1283.02,1323.92,1320.36,1382.36,1393.62,1456.66,1467.17,1480.39,1423.08,1453.85,1407.04,1411.82,1372.98,1364.82,1393.62,1393.62,1284.62,1321.48,1308.07,1260.32,1295.97,1339.96,1405.82,1414.35,1428.8,1426.64,1414.82,1391.09,1470.36,1462.95,1470.45,1485.18,1519.89,1571.2,1541.74,1539.21,1498.59,1498.87,1527.67,1603.19,1603.85,1621.01,1604.32,1540.15,1574.95,1550.38,1469.42,1464.63,1465.76,1463.13,1481.24,1445.5,1434.43,1439.4,1465.57,1500.19,1559.57,1394,1351.5,1330.77,1319.98,1328.89,1361.16,1405.44,1387.9,1382.27,1347.37,1306.75,1302.44,1265.48,1303.28,1307.6,1290.81,1289.77,1297.84,1323.92,1291.93,1278.05,1278.05,1286.87,1332.65,1331.89,1350.75,1326.08,1300.09,1227.67,1198.31,1220.92,1225.14,1190.53,1188.46,1172.8,1138.93,1115.2,1118.29,1168.86,1184.71,1184.71,1173.17,1174.39,1148.59,1133.11,1131.61,1176.08,1215.29,1194.47,1142.96,1142.96,1088.56,1100.56,1089.02,1125.33,1111.07,1139.4,1139.4,1147.09,1160.88,1154.22,1152.35,1078.89,1071.01,1100.84,1115.01,1087.71,1071.95,1121.01,1050.75,1033.4,1009.01,1036.4,1042.21,1048.03,1048.87,1060.98,1060.98,1072.05,1075.89,1071.01,1039.77,1014.17,975.23,982.55,933.49,936.77,921.48,945.12,953.75,927.3,940.99,906.47,907.69,945.5,920.36,947.19,981.14,971.01,996.53,1005.07,998.5,1068.01,1077.02,1033.68,1000.47,968.29,963.79,964.17,965.85,879.92,804.5,784.62,733.68,908.44,832.08,876.17,886.49,893.9,828.24,820.83,820.83,802.63,809.19,847.94,886.21,906.66,904.22,901.13,913.23,906.66,926.83,943.62,925.14,941.46,954.03,964.73,1014.26,1054.97,1104.32,1078.71,1099.16,1076.36,1064.82,1051.22,1038.56,1034.8,1034.8,1074.67,1058.72,1060.32,1038.74,1075.33,1100.47,1112.38,1085.27,1089.96,1141.93,1156.1,1136.4,1111.63,1089.68,1185.65,1192.31,1189.4,1189.4,1203,1215.57,1298.59,1345.22,1347.84,1349.06,1331.14,1276.83,1299.44,1293.71,1293.71,1264.54,1292.87,1298.41,1352.35,1373.55,1371.86,1459.76,1501.69,1504.78,1472.7,1472.8,1451.41,1488.27,1520.83,1561.63,1629.08,1664.54,1683.96,1653.94,1610.69,1658.35,1635.18,1530.21,1617.26,1620.64,1616.14,1641.18,1730.02,1697.47,1665.2,1652.35,1562.38,1549.72,1535.74,1573.73,1532.46,1563.04,1567.82,1581.43,1525.61,1525.61,1522.7,1520.92,1517.73,1417.82,1420.36,1461.73,1496.62,1460.32,1487.52,1511.82,1505.25,1493.06,1481.43,1476.45,1498.97,1509.38,1509.19,1512.85,1495.87,1513.7,1517.73,1538.56,1592.21,1544.75,1910.98,1984.15,2209.76,2184.71,2015.95,2030.21,2045.87,2238.27,2200.38,2186.49,2256.66,2232.93,2159.76,2204.41,2372.61,2435.93,2420.36,2479.64,2390.62,2402.63,2435.74,2345.68,2404.6,2229.83,2190.81,2288.74,2228.14,2428.61,2326.08,2315.29,2256.29,2160.32,2097.09,1932.65,1911.63,2017.35,1933.68,2009.76,2009.76,2040.62,2061.54,2019.14,2041.28,2026.08,2044.75,2074.2,2078.99,2077.11,2077.2,1977.3,1947.28,1962.2,1858.44,1886.12,2002.16,2016.42,2015.95,2017.26,2017.26,2016.79,2022.61,2020.08,2009.01,2096.34,2073.92,2010.79,1970.17,1920.08,1905.91,1948.31,2072.89,2097.56,2138.09,2174.77,2174.77,2175.61,2343.34,2380.21,2436.02,2357.5,2364.26,2370.92,2365.67,2220.73,2310.23,2271.2,1877.96,1805.82,1955.35,2026.27,2003.47,2003.56,1931.89,1944.84,1944.84,1905.07,1877.3,1907.79,1877.58,1844.28,2006,1978.05,1910.69,1878.14,1863.23,1791.28,1895.59,1871.01,1805.16,1901.31,1906.47,1921.48,1854.97,1814.17,1844.09,1841.56,1871.11,1925.61,1888.65,1901.31,1926.55,2066.32,1911.54,1894.84,1839.02,1908.35,1971.95,2040.34,2040.34,2065.48,2078.14,2174.67,2219.89,2298.69,2315.48,2392.78,2421.39,2610.32,2611.54,2579.27,2668.76,2846.72,2864.26,3262.76,3139.12,3031.99,3162.38,3325.42,3382.18,3203.94,3332.65,3953,3831.71,4270.08,4303.85,4205.35,4179.17,4218.57,3978.42,3949.25,3884.15,4198.69,4217.54,4385.65,4385.65,4726.92,4648.59,4860.13,4841.46,4785.46,4892.5,5089.31,4908.07,4375.05,4599.72,4460.69,4243.9,4582.08,4798.97,5133.77,4758.82,4807.5,5040.99,5040.99,5174.77,4876.64,4875.61,4995.97,4892.87,5060.88,5449.44,5073.92,4857.6,4857.6,5178.71,4841.56,4853.75,5128.71,5233.49,5013.04,5141.93,4963.79,4699.25,4650.66,4723.92,5107.22,5181.33,5062.76,4896.34,4643.06,4264.73,4029.64,4553.38,4466.7,4546.34,4864.73,4522.04,4589.87,4534.33,4404.88,4449.53,4530.3,4531.05,4825.42,4746.72,4544,4375.42,4403.94,4439.49,4284.71,4495.12,4511.54,4471.58,4367.54,4415.76,4311.54,4287.62,4279.17,4480.02,4480.02,4744.28,4888.37,4724.2,4841.74,4628.61,4729.83,4807.69,5113.41,5251.59,5774.11,5851.5,5765.57,5903,5915.85,5702.35,5699.53,5738.84,5776.08,5946.62,5926.36,6092.12,6058.72,5822.51,5704.5,5574.48,5680.39,5354.78,5274.2,4960.13,5047.37,5016.32,5184.99,4764.82,4847.94,4983.87,5255.72,5426.27,5313.51,4735.46,4379.36,4539.4,4585.18,3793.62,4212.38,4770.92,4833.11,5186.68,5490.62,5009.94,4730.58,4722.42,4973.17,4589.02,3981.14,4253.85,3876.83,3808.91,3808.91,3982.55,4012.95,4349.91,4294.09,4600.66,4232.08,4021.48,3930.21,4107.41,3822.23,3942.59,3832.08,3900.47],"EuroStoxx50":[100,100.29,100.25,100.91,100.65,100.61,100.75,100.75,100.89,100.89,100.68,101.25,101.25,102.01,102.09,102.05,102.2,101.82,101.74,101.79,101.14,102.3,101.38,101.09,101.36,101.25,101.53,100.72,100.98,102.35,102.14,101.65,100.4,99.41,100.28,100.12,100.72,99.65,99.57,99.64,100.86,100.65,101.71,101.82,102.28,101.89,101.82,101.93,102.76,102.75,102.59,101.67,101.83,102.15,104.32,104.15,104.73,104.24,104.17,104.3,104.93,105.12,105.1,104.61,104.91,105.85,106.11,105.78,105.54,105.26,106.23,105.98,105.77,106.63,106.94,107.13,107.73,106.87,107.14,106.86,107.38,107.57,107.1,106.78,106.73,106.11,106.11,106.11,104.92,105.27,105.86,105.86,110.08,110.26,110.12,109.65,109.53,109.53,110.11,110.35,111.64,112.59,112.07,112.29,112.19,111.5,111.93,112.07,112.07,110.31,109.62,110.38,110.06,110.63,110.37,110.37,110.13,110.13,109.58,109.38,109.76,110.53,110.53,109.37,109.2,109.67,110.35,109.05,109.48,109.15,108.48,109.05,110.15,109.57,109.37,109.42,109.05,109.6,108.88,108.8,106.82,105.91,107.45,107.07,107.04,106.53,106.59,107.03,106.61,108.17,108.56,108.5,108.2,107.04,107.71,107.69,106.21,106.26,106.89,107.43,107.49,106.71,106.14,106.14,106.45,106.67,107.93,107.88,108.18,106.73,105.66,104.82,106.18,106.53,107.23,106.53,106.04,105.35,106.33,105.81,106,105.81,105.27,104.26,104.74,105.28,105.97,105.56,105.27,105.66,106.09,106.09,107.55,108.09,108.41,108.52,108.18,108.52,108.66,108.49,108.92,108.98,108.86,108.82,109.4,109.66,110.62,110.86,110.95,110.62,111.19,110.88,111.1,110.74,111.01,110.95,110.92,110.97,111.02,111.38,110.84,110.93,111.05,111.11,110.52,111.92,112.39,112.69,113.05,113.78,113.51,113.55,113.31,112.59,112.47,111.16,110.59,109.99,109.44,109.11,109.69,109.16,109.59,110.14,109.63,109.92,110.2,109.67,110.27,110.47,109.85,108.55,110.05,109.87,109.6,109.95,110.51,110.23,110.79,110.22,109.43,109.56,111.07,110.23,109.32,109.88,109.34,109.34,109.34,109.24,108.45,107.82,107.82,108,109.82,111.01,111.28,111.48,111.08,110.63,111.17,111.14,111.46,111.17,111.42,112.29,112.79,113,112.11,111.71,112.24,112.1,110.99,111.06,110.08,108.42,107.05,104.47,106.3,103.93,102.35,103.65,102.81,103.7,104.3,105.45,104.86,105.7,105.55,105.61,105.9,106.57,106.41,105.82,104.6,102.31,103.25,103.33,103.93,105.03,105.26,105.53,104.54,104.35,105.06,105.77,104.46,105,104.66,103.03,101.49,100.89,102.07,102.51,103.44,103.44,103.44,102.99,102.79,105.55,104.87,105.08,105.82,105.23,105.98,106.1,105.89,107.02,107.42,107.29,107.52,108.1,108.04,107.26,107.89,108.28,108.82,108.82,109.36,108.6,109.26,109.68,109.48,109.85,109.85,109.72,109.72,109.68,109.63,110.54,109.97,109.97,110.39,108.99,108.37,108.17,107.17,105.49,105.89,104.83,106.27,106.76,106.37,106.5,106.46,106.08,107.09,106.95,107.07,108.54,107.86,106.67,105.71,105.84,104.73,105.9,103.68,103.66,104.54,103.56,104.49,103.77,104.82,104.99,105.88,106.12,106.48,106.88,105.31,106.02,106.3,106.13,106.39,107.24,106.83,106.47,106.29,107.19,106.73,107.99,108.54,108.08,108.49,108.49,106.75,107.16,107.19,107.84,107.5,107.52,105.43,104.92,104.91,103.36,103.93,103.79,104.43,104.98,105.24,105.22,105.47,106.35,106.09,106.35,105.58,104.41,104.47,103.37,102.03,101.42,101.34,101.83,101.91,102.37,102.58,102.92,102.97,103.35,103.66,104.72,105.57,104.95,105.23,105.64,106.16,104.6,105.06,104.28,104.79,103.86,102.95,101.85,102.22,100.53,98.75,98.3,98.79,100.23,99.8,98.83,98.8,98.16,96.65,96.33,97.37,96.47,97.08,96.84,98.39,98.6,98.91,99,98.7,99.89,99.63,99.38,98.29,99.23,98.63,98.17,97.88,97.25,95.89,97.05,96.21,96.54,97.63,97.44,97.49,97.67,97.64,98.93,98.14,96.94,93.73,94.12,92.84,94.02,95.64,95.77,95.16,94.27,93.55,93.9,92.32,92.33,92.33,92.33,92.33,90.39,91.9,91.9,91.9,90.92,93.6,93.35,94.01,94.48,94.65,94.47,94.01,94.41,94.69,94.45,96.47,96.16,95.79,95.77,96.2,97.34,96.54,97.04,97.29,97.22,97.58,97.4,98.93,98.86,96.95,96.49,97.41,98.18,98.54,97.94,99.74,99.85,99.68,100.3,100.43,100.64,100.93,101.22,101.02,101.49,101.92,102.07,102.38,102.31,101.82,101.04,101.68,101.67,102.27,102.84,104.2,104.25,104.9,103.77,103.62,101.72,101.56,102.15,102.22,102.17,103.14,104.17,104.49,105.72,105.91,106.08,105.79,105.15,105.38,105.71,106.1,106.18,106.57,107.02,107.68,107.68,107.68,107.82,107.78,107.45,107.71,107.76,108.15,108.15,107.36,107.78,106.56,104.66,105.15,103.11,103.43,102.19,103.53,104.19,105.81,105.41,103.69,104.21,104.22,102.38,103.11,103.52,103.05,101.48,101.48,100.94,101.55,102.58,102.78,102.73,103.96,103.96,104.66,104.21,104.33,103.98,104.11,106.25,106.31,106.72,106.68,106.33,105.99,105.95,105.93,106.89,107.63,107.95,108.95,109.06,108.56,108.43,108,107.75,107.6,107.63,107.77,108.36,107.75,107.17,107.09,107.39,108.71,108.71,108.01,108.45,108.43,106.56,106.68,106.68,103.89,101.88,101.29,101.85,103.87,102.58,102.36,103.31,101.2,101.02,102.44,103.68,103.09,104.47,103.81,102.6,103.05,103.72,103.56,104.97,105.45,105.63,105.26,106.19,107.23,107.55,107.55,107.67,108.22,108.9,109.24,108.27,108.36,108.56,109.32,109.9,108.84,108.69,108.1,108.69,109.11,109.84,108.26,105.03,105.16,106.06,106.82,105.63,106.53,107.52,109.85,109.43,110.74,110.76,110.43,110.14,110.78,110.93,110.99,111.44,111.54,111.57,111.46,111.4,110.91,111.51,112.78,113.13,113.51,114.06,113.84,113.76,114.23,113.84,113.51,114.21,114.01,113.75,113.36,113.23,113.47,114.09,114.03,114.25,113.99,113.97,111.6,111.12,112.63,112.26,113.62,113,112.99,113.47,114.05,114.81,116.09,115.25,115.06,115.06,116.21,116.21,116.21,116.21,116.21,116.39,115.35,115.35,115.35,116.11,115.47,115.68,116.09,116.81,116.61,116.31,116.16,115.98,116.14,117.19,116.9,116.6,116,114.99,116.29,113.17,114.45,114.97,113.57,112.04,112.66,114.85,116.25,117.1,116.89,116.72,117.73,118.61,118.37,118.19,118.57,118.06,118.94,117.64,116.94,112.25,109.93,110.09,106.34,102.45,102.74,103.76,105.26,103.5,99.46,91.06,89.55,89.41,78.32,79.58,75.4,77.87,73.42,75.52,78.42,76.48,83.55,86.17,87.63,83.97,85.1,85.76,82.48,82.73,81.94,86.04,87.94,87.74,89.02,89.02,89.02,89.78,86.41,86.54,88.88,89.53,85.89,87.23,87.78,86.44,88.69,90.22,92.19,90.1,90.1,86.67,88.5,87.51,88.64,89.49,88.74,88.75,86.49,84.94,85.26,89.6,89.32,90.54,90.54,89.41,91.43,92.29,93.89,95.22,93.86,93.86,97.21,100.61,100.37,104.14,103.59,102.18,101.35,96.76,97.05,96.51,99.78,100.54,100,100.6,99.75,101.51,98.35,99.05,98.6,99.45,99.52,99.34,102.16,101.37,103.09,102.21,101.12,100.35,101.43,103.09,102.2,103.95,103.56,103.57,104.26,104.79,103.72,103.75,101.88,101.63,101.66,101.55,98.72,97.68,99.96,100.14,100.57,99.71,100.09,100.31,102.53,103.49,102.87,101.7,101.73,101.23,102.09,100.75,100.31,102.52,102.46,103.29,102.5,102.02,100.7,100.86,102.71,101.68,100.33,101.98,100.54,102.31,101.94,102.03,102.06,102.54,102.74,102.06,101.04,97.27,97.37,97.86,97.23,96.53,99.18,98.91,98.27,98.29,98.19,99.09,99.49,99.5,100.19,100.72,101.49,100.91,100.72,98.24,99.87,99.78,99.33,97.88,97.59,98.43,95.55,94.49,91.19,91.09,91.03,92.92,95.35,97.27,98.95,98.59,104.87,105.94,106.69,105.49,105.61,106.66,106.73,107.15,106.22,106.7,106.56,107.95,108.07,108.04,108.56,107.47,108.48,108.36,108.23,108.91,108.63,108.5,108.59,108.39,107.27,107.82,108.36,109.02,109.57,109.11,106.12,107.62,108.91,108.91,108.91,110.02,110.2,109.9,109.9,109.68,109.17,111.12,111.47,112.16,111.41,111.15,111.29,112.05,110.76,110.86,110.64,111.52,111.34,110.85,109.34,110.56,108.82,109.46,107.13,108.65,110.48,111.08,112.07,112.49,112.79,112.66,112.27,112.98,113.72,114.91,114.67,113.85,113.27,114.27,113.85,113.52,114.04,113.4,111.9,114.06,114.09,114.25,114,112.92,115.8,116.5,117.55,118.34,117.96,117.85,118.5,118.46,119.01,118.07,117.97,117.76,117.93,117.93,118.98,119.48,120.82,120.6,121.42,121.42,121.42,122.18,121.76,122.4,122.44,121.91,122.07,122.36,122.88,124.1,123.7,121.25,122.36,123.54,123.5,123.73,123.45,123.55,122.99,122.31,123.09,120.77,123.17,123.07,124.14,123.81,121.43,121.47,121.47,123.62,123.3,123.25,121.14,123.08,123.88,123.88,124.2,124.06,124.29,125.26,124.3,125.29,125.81,125.53,125.84,126.09,126.04,126.07,126.04,126.99,127.17,127.5,127.76,127.95,125.65,126.54,126.88,125.42,126.85,126.8,125.85,126.4,125.07,125.51,125.68,125.78,124.71,125.5,122.83,125.18,125.96,126,126.15,124.82,124.19,120.89,121.74,123.91,124.9,126.44,126.24,125.08,126.26,126.68,125.83,126.68,126.72,127.55,128.04,128.46,128.54,128.87,129.44,130.05,130.16,129.32,129.13,128.92,126.92,127.63,128.52,128.57,128.66,128.31,128.96,129.2,129.13,130.08,130.23,129.3,130.66,130.01,128.54,128.54,128.33,128.92,128.98,127.58,128.31,127.11,124.43,126.09,127.71,129.08,127.96,128.18,124.9,125.56,124.57,124.17,122.98,125.1,123.48,126.11,125.34,125.32,124.78,125.65,127.67,128.72,127.75,128.22,128.38,127.88,128.9,128.88,129.98,129.88,130.28,130.8,131.72,132.2,132.61,133.34,134.26,133.93,133.69,133.82,134.1,134.48,134.97,135.44,135.42,134.89,134.06,133.51,131.82,131.59,132.11,125.84,126.46,125.03,128.6,126.41,125.55,127.31,131.59,130.26,129.5,129.22,128.72,127.53,128,129.3,128.05,126.38,128.47,129.77,131.27,131.27,131.95,132.69,131.85,132.51,132.51,133.3,134.4,135.15,133.08,132.5,130.46,131.75,132.82,132.81,131.46,132.38,131.02,131.34,132.31,130.15,124.76,125.49,128.15,128.78,127.3,128.46,129.99,129.92,127.43,125.75,126.8,127.06,129.37,129.15,127.86,125.07,127.51,127.31,126.57,125.37,122.65,122.64,122.27,117.83,122.18,120.76,115.88,117.57,115.14,109.42,108.08,107.86,115.89,112.36,113.45,115.12,115.03,119.69,119.56,120.08,119.45,120.81,119.06,118.88,119.02,119.61,123.15,121.83,120.09,120.58,121.58,120.56,117.69,116.99,118.73,118.15,117.9,117.79,118.43,118.43,118.43,117.88,119.91,120.87,118.16,115.63,114.51,114.92,116.23,117.02,114.85,115.74,114.62,113.75,111.68,108.53,109.39,112.25,111.19,113.96,113.4,115.13,113.57,111.8,112.53,114.11,112.24,113.15,113.15,117.21,118.21,116.6,115.69,116.78,116.43,116.43,117.14,116.59,114.61,110.75,107.78,106.94,108.7,105.48,105.81,106.77,107.52,106.61,105.74,108.72,108.9,109.22,108.14,106.31,106.11,106.24,103.39,105.3,107.35,107.9,106.83,107.3,106.28,104.52,107,108.07,110.39,110.32,110.67,110.67,110.91,110.02,111.02,112.38,114.1,114.1,113.38,114.86,115.54,114.64,115.62,114.33,115.37,115.61,116.22,116.61,117.09,115.58,116.24,114.79,112.57,112.39,112.85,113.07,110.89,109.87,109.61,108.23,106.37,109.07,107.39,107.71,107.77,108.08,109.86,112.21,110.35,109.78,108.99,107.71,107.69,106.69,107.45,105.46,103.04,102.86,102.43,102.63,100.9,102.11,102.84,107.22,106.09,105.65,103.87,103.3,102.79,102.52,103.47,104.06,105.91,106.59,106.82,107.48,106.98,108.56,110.33,110.94,110.92,111.18,111.32,112.35,111.46,110.57,113.5,114.13,115.06,114.72,118.37,119.04,119.63,120.47,119.48,119.35,120.77,120.3,120.93,121.44,121.92,121.93,121.1,121.07,122,122.61,122.41,121.75,121.22,120.65,120.66,121.32,120.68,122.68,122.33,118.03,117.06,117.28,117.01,119.15,117.65,117.46,117.46,117.94,117.2,118.47,116.74,116.74,119.46,122.29,121.84,123.64,125.2,124.85,126.16,126.98,127.73,127.92,128.45,128.45,125.99,126.78,127.73,127.8,127.64,128.44,128.56,127.97,128.12,128.36,130.51,131.03,129.41,129.53,129.52,130.78,129.18,130.51,130.43,131.7,132.23,131.55,131.43,130.79,130.56,131.03,128.59,130.72,130.42,129.73,130.49,132.16,132.74,131.67,131.96,131.89,130.15,126.06,128.61,124.16,126.69,125.09,126.76,128.67,129.11,129.46,127.11,128.15,128.26,130.2,131.87,132.78,132.66,132.79,132.27,132.61,132.61,132.61,133.34,133.37,134.26,135.11,134.4,135.21,135.2,134.93,135.66,135.45,134.71,133.79,134.1,134.14,134.14,132.16,132.63,131.92,133.56,133.82,133.03,132.53,132.62,132.87,132.82,132.8,133.03,133.03,135.25,134.95,133.62,131.2,131.38,133.47,133.47,132.06,129.8,131.01,133.04,132.11,132.17,132.07,132.25,132,132.83,133.78,134.66,134.32,135.24,134.24,133.65,133.02,132.46,131.44,131.72,132.48,133.7,134,135.37,135.34,135.12,133.88,129.95,130.37,130.98,131.9,134.18,135.14,135.4,134.07,134.46,134.23,134.59,135.13,134.87,135.13,133.74,136.86,137.44,137.59,137.59,133.44,132.46,133.33,133.47,131.98,132.85,134.9,132.97,133.25,131.97,131.83,130.1,129.64,130.01,131.1,131.29,130.23,130.36,132.12,133.13,132.79,132.23,131.78,131.7,131.37,130.42,129.89,130.39,130.91,130.54,129.96,131.7,132.17,130.65,130.56,131.58,129.63,129.46,128.24,127.06,127.14,128.06,128.46,127.32,126.03,126.16,126.16,127.53,126.55,129.4,129.27,129.19,127.28,127.7,127.77,126.34,125.87,123.85,124.37,125.1,125.34,124.61,123.53,123.96,124.97,125.91,128.31,128.46,127.97,127.81,128.58,130.14,129.16,130.23,132.06,132.8,132.39,133.57,133.62,133.3,133.92,134.21,134.54,133.99,133.8,134.49,134.86,135.97,135.86,137.02,137.96,137.67,139.19,139.71,139.6,139.4,139.68,139.99,139.12,139.56,139.51,139.24,139.13,139.13,139.13,139.35,138.92,139.14,139.14,136.88,137.67,137.35,138.03,137.46,137.52,136.7,137.86,137.08,136.83,135.49,137.03,136.9,137.87,137.42,140.45,141,142.64,142.76,143.48,143.04,142.74,143.23,143.25,144.35,143.98,144.96,145.12,146.05,144.3,144.91,145.96,146.65,146.57,146.48,146.94,149.41,149.94,149.68,150.34,150.28,150.1,150.62,151.18,150.57,151.26,153.07,152.66,151.72,153.34,153.88,153.65,153.43,153.33,154.1,153.87,155.47,154.82,155.22,155.83,156.37,156.43,156.43,156.43,155.15,155.99,156.04,154.31,155.28,153.58,153.88,152.83,152.47,153.38,151.3,151.22,151.91,151.34,151.92,154.11,153.55,151.98,154.07,153.28,151.43,151.43,150.49,151.44,152.53,154.35,155.03,155.03,156.48,156.29,156.33,156.96,156.09,155.83,155.83,155.3,154.63,155.02,154.95,155.68,154.79,152.73,153.31,153.36,153.97,152.42,154.96,155.98,155.44,154.37,152.78,154.92,151.87,148.91,150.18,151.26,150.33,152.25,151.01,152.35,151.89,151.27,150.86,150.6,151.7,150.98,152.81,153.47,153.22,152.93,150.89,152.59,153.12,155.18,153.34,152.25,150.52,149.86,148.54,150.7,151.3,149.61,148.05,149.63,148.18,148.97,149.95,149.95,142.74,140.68,140.79,143.64,143.67,143.87,143.76,144.47,145.48,147.94,148.95,149.9,149.48,150.33,150.32,151.06,150.68,150.74,151.18,152.82,152.57,153.03,151.17,149.19,148.17,145.8,147.05,146.08,146.58,148.14,149.06,148.55,149.57,148.79,152.12,149.91,150.34,152.03,151.3,154.86,155.93,153.87,152.45,152.73,151.44,152.47,152.93,152.29,153.32,152.95,153.98,155.12,152.22,151.05,152.24,153.44,152.05,151.99,151.48,151.87,152.11,152.93,152.32,150.34,148.55,150.1,149.31,149.87,147.72,149.3,147.79,149.37,146,145.87,148.74,147.55,147.41,146.2,145.54,146.34,147.37,147.7,146.53,145.65,146.43,147.84,149.14,150.12,151.37,152.37,153.17,153.41,152.37,152.61,152.8,152.87,152.23,152.09,152.54,150.14,149.62,149.33,149.33,149.33,149.33,150.75,149.84,149.84,149.84,149.9,153.45,154.22,153.75,154.41,153.16,152.45,153.26,154.85,157.15,158.42,158.92,158.97,160.19,160.55,160.61,159.66,159.88,160.96,162.54,162.69,160.56,162,162.2,164.83,163.87,164.88,165.89,166.34,169.26,169.04,169.85,170.29,168.05,168.05,168.47,167.82,167.64,170.11,168.4,168.12,170.5,165.78,168.91,169.87,168.27,165.77,163.39,164.92,163.96,166.3,167.57,168.78,169.47,167.73,166.9,166.65,168.48,166.53,165.58,164.06,161.5,163.71,163.21,157.34,150.11,143.29,146.89,142.23,148.29,147.31,151.13,152.95,152.83,151.87,151.87,151.87,152.67,156.9,157.4,158.6,159.1,158.84,158.79,158.79,162.63,162.57,161.96,160.94,162.75,163.39,165.93,166.67,166.27,166.54,167.01,167.01,167.85,167.84,166.92,163.9,166.02,166.64,165.5,165.5,165.14,164.8,165.42,166.33,166.49,167.1,167.1,166.64,165.96,164.96,162.8,164.31,162.74,162.07,159.92,161.05,160.69,163,161.61,161.37,163.88,163.19,162.55,163.67,164.42,162.75,164.37,165.3,167.57,167.34,165.66,165.27,164.76,163.03,165.46,164.91,164.41,162.8,164.45,164.79,164.7,164.25,165.53,165.96,163.7,163.7,161.32,161.54,161.96,164.08,164.56,164.07,164.2,165.81,167.23,167.66,167.23,168.73,168.39,168.08,168.88,167.52,165.66,165.95,166.07,164.68,165.15,162.81,163.86,164.53,163.65,165.02,165.21,164.98,165.76,165.88,167.41,165.32,165.23,167.91,167.96,167.46,168.39,168.15,167.55,169.24,169.46,170.17,171.74,173.73,173.91,173.21,172.74,173.85,173.11,170.21,171.34,170.85,172.48,173.92,172.55,174.81,174.99,173.53,174.42,174.61,175.74,175.53,175.58,175.37,174.23,174.76,174.17,174.45,172.67,171.29,174.31,176.19,178.09,176.72,175.21,173.58,170.31,170.54,171.4,169.71,170.13,171.52,174.03,173.96,174.42,174.4,174.97,175.23,175.96,176.14,176.19,175.96,175.65,177.06,176.04,177.01,175.95,174.83,176.68,177.26,176.74,176.92,176.92,176.92,176.92,176.99,178.36,178.36,178.36,182.28,182.53,182.28,181.69,184.55,185.13,185.55,184.79,185.9,185.54,182.35,181.31,181.03,183.28,183.04,183.33,184.46,182.57,181.31,183.02,184.86,184.49,183.72,182.34,184.58,186.45,186.08,185.73,184.98,184.18,183.98,185.3,187.81,186.46,188.67,188.14,188.22,189.96,189.6,188.89,184.23,177.61,180.66,177.95,176.01,174.94,179.62,178.31,176.9,175.91,176.6,177.53,176.53,172.75,169.28,171.53,171.75,173.84,171.27,169.42,170.53,171.39,176.41,175.18,175.18,175.18,173.34,181.96,181.44,182.36,181.71,184.15,182.79,182.58,186.41,184.1,182.48,181.74,181.39,181.04,180.33,179.59,178.98,180.98,180.98,177.36,180.62,185.46,183.79,181.91,181.41,178.74,180.36,180.36,179.33,179.98,180.05,183.89,183.41,185.23,185.23,186.6,186.8,186.33,186.19,185.71,187.95,186.28,187.81,186.54,186.55,186.16,184.94,186.38,190.4,191.69,192.55,193.86,194.58,193.65,194.21,191.72,191.24,192.86,191.45,191.76,194.73,193.32,195.72,197.33,196.88,194.47,190.94,193.38,192.94,192.97,193.25,192.8,193.36,191.73,191.63,193.42,194.38,191.1,193.28,193.31,193.54,192.29,195.23,195.65,197.75,199.61,199.31,200.09,200.75,201.11,201.59,201.06,201.42,201.23,200.95,199.04,198.31,197.62,198.85,198.42,198.65,199.12,197.7,199.58,197.56,195.98,195.77,196.4,196.72,197.06,197.34,194.22,192.91,194.63,192.64,191.91,192.83,194.57,191.9,194.42,194.62,193.86,193.02,193.95,193.9,194.49,192.91,190.03,191.97,192.08,193.01,190.18,188.53,189.97,190.82,189.77,190.49,189.81,190.91,189.09,188.37,191.02,187.31,186.73,188.21,189.7,189.79,191,188.67,190.05,189.08,192.81,191.76,189.88,193.57,194.72,196.74,196.91,196.53,195.35,191.16,189.38,188.13,182.84,186.92,184.75,181.38,185.08,187.37,187.46,188.86,191.11,191.43,190.83,190.43,189.98,191.1,188.35,186.95,186.94,186.94],"HSCEI":[100,99.91,98.93,97.93,98.44,97.06,96.86,96.86,96.86,98.12,98.24,99.11,99.11,99.79,99.6,101.26,101.39,101.3,101.95,102.69,102.57,103.25,101.97,102.35,103.41,103.3,102.5,102.61,102.95,102.78,103.96,103.43,103.43,103.43,102.93,102.29,102.15,103.81,103.87,105.02,106.29,106.82,108.21,108.18,110.09,110.29,109.29,110.19,109.8,111.17,111,109.91,108.98,108.64,108.53,108.1,107.02,107.3,107.92,108.45,106.51,106.22,108.22,108.82,108.37,111.05,110.91,111.66,112.29,110.32,110.64,110.54,109.31,109.99,110.11,109.25,108.38,108.81,108.81,109.35,108.41,108.38,108.17,107.25,107.69,107.65,107.65,107.65,105.95,105.32,106.09,106.02,106.63,108.36,108.85,108.25,107.81,107.81,107.33,107.33,106.42,104.72,105.31,106.86,107.89,108.21,108.48,110.25,110.07,109.54,108.36,108.32,109.44,109.66,109.62,111.52,111.61,112.03,112.03,111.86,112.03,112.53,111.79,111.89,111.95,112.35,111.74,110.62,111.04,110.93,109.15,109.55,110.99,110.44,109.65,109.74,110.03,111.09,110.75,109.8,110.05,109.35,109.85,108.72,109.51,109.15,108.15,107.76,109.89,110.95,112.64,113.18,113.76,113.46,114.57,114.43,113.8,114.16,113.75,114.27,114.55,113.47,114.23,116.3,116.63,116.07,116.08,116.62,116.89,115.65,113.75,111.54,112.96,113.28,114.12,113.95,112.81,113.42,115.57,115.57,116.58,119.09,119.65,119.17,119.99,119.16,119.06,117.97,118.07,117.4,117.09,117.62,118.38,118.6,118.02,117.11,116.76,118.11,117.37,117.87,118.14,117.19,115.12,115.71,116.42,114.72,115.1,115.1,119.27,120.23,120.23,120.89,120.11,120.46,120.38,121.32,121.53,122.4,122.04,122.61,119.81,121.93,121.22,120.32,121.25,120.75,122.83,121.99,121.4,122.76,122.36,122.4,121.58,122.85,122.12,123.9,123.91,123.27,122.39,120.4,121.68,122.47,121.72,125.27,126.16,123.82,125.62,124.19,123.49,122.88,121.06,120.79,121.51,121.16,117.76,117.63,119.1,120.6,119.34,121.53,121.65,119.9,120.42,121.76,121.38,122.34,122.93,122.93,122.93,122.56,123.26,123.53,127.32,127.53,128.74,128.83,129.07,129.29,129.64,129.71,131.54,131.56,134.9,135.76,138.14,139.04,139.3,142.32,143.69,141.24,144.78,144.1,141.25,143.07,141.72,142.83,142.2,133.84,131.16,130.61,125.56,125.54,126.64,129.35,132.24,132.24,132.24,130.78,133.84,132.17,134.35,135.39,133.41,130.62,131.12,128.74,126.51,129.88,128.5,130.13,131.14,133.95,134.47,133.81,134.19,133.69,133.56,132.9,132.1,131.1,127.95,128.68,129.77,126.61,126.58,126.58,126.58,128.04,125.09,125.09,126.25,127.36,130.01,130.02,129.64,129.35,126.68,125.54,126.45,129.12,127.17,126.6,129.18,127.59,126.06,127.3,130.09,130.09,128.64,126.79,125.44,126.24,128.12,128.55,129.06,130.24,132.34,131.24,131.24,129.53,130.34,130.28,130.28,127.55,128.2,127.1,127.81,126.16,124.16,126.36,126.81,129.23,129.33,129.59,130.9,128.34,128.41,128.77,126.97,126.07,125.22,125.22,121.24,121.38,119.89,119.63,118.25,117.3,114.77,114.66,116.81,116.81,114.7,113.01,111.91,112.06,113.6,114.2,112.44,113.44,113.37,112.92,111.74,111.6,111.01,112.7,113.21,115.77,116.83,116.27,116.54,116.53,116.3,115.76,113.23,112.81,112.9,114.63,115,116.25,115.44,113.58,113.35,111.14,110.55,110.92,112.17,113.28,114.46,114.09,113.72,116.56,117.07,116.92,115.7,114.73,114.08,114.89,112.31,111.6,111.4,110.07,109.01,108.01,110.8,111.56,110.37,111.37,113.32,113.86,116.33,114.22,114.22,115.89,115.4,116.23,116.23,113.45,113.79,111.27,111.09,109.64,109.93,110.16,106.47,108.65,107.02,107.59,107.59,106.94,107.84,110.67,107.97,107.88,107.36,106.11,105.63,105.48,106.96,108.44,112.75,111.24,112.17,112.26,112.92,110.05,110.14,110.54,109.77,111.35,111.65,112.16,110.41,110.62,110.2,109.59,111,110.93,112.19,111.67,112.05,114.8,115.07,113.48,110.57,109.39,108.38,108.08,109.9,111.37,109.29,109.21,107.93,107.56,106.45,106.56,106.16,106.16,106.16,105.4,105.41,106.81,103.74,103.76,105.81,106.8,106.91,109.27,109.66,110.29,108.58,110.8,111.36,110.9,112.21,113.02,111.97,112.15,112.78,114.71,114.8,114.65,114.96,116.42,116.72,116.43,116.43,116.43,116.43,115.59,116.22,116.52,118.14,117.84,115.38,117.62,117.28,118.46,119.27,120.55,122.7,121.78,120.87,119.92,121.39,122.12,122.19,122.29,120.9,117.7,118.97,120.96,120.33,120.76,121.4,123.16,123.29,122.64,121.78,121.5,118.49,118.49,119.27,119.15,120.05,121.93,121.81,123.48,123.35,123.35,124.42,124.64,124.1,122.56,123,122.71,124.71,125,124.15,124.15,124.15,123.76,123.05,121.34,121.43,122.78,121.76,121.76,121.92,122.11,118.51,118.8,117.07,114.41,115.32,115.32,113.55,113.98,114.06,112.76,112.18,112.19,111.87,109.73,110.19,109.74,109.89,109.61,110.24,109.58,110.04,109.09,109.13,109.02,109.02,111.05,112.04,110.71,110.48,109.92,110.02,110.85,113.56,115.23,115.22,115.55,113.33,113.58,114.96,114.8,114.8,115.85,115.23,115.13,114.94,113.15,112.36,112.9,113.77,113.81,114.35,114.63,114.44,113.77,115.09,113.62,114.04,114.56,115.31,114.5,113.73,114.13,112.62,112.05,109.17,106.36,105.62,105.42,105.93,105.43,105.47,103.88,104.08,104.48,105.12,106.65,106.9,107.36,106.79,107.55,105.64,105.45,105.29,105.42,106.37,106.58,105.87,108.53,109.55,110.04,109.9,109.75,111.46,111.74,112.75,112.12,110.79,110.54,109.56,109.46,108.53,108.35,107.28,107.73,107.06,107.61,107.61,107.42,107.83,107.05,107.05,107.62,107.28,107.8,110.27,110.85,110.77,111.11,111.7,111.19,111.23,111.05,110.26,111.12,110.41,111.51,111.27,110.55,111.12,112.06,114.08,114.75,114.58,115.37,114.8,111.97,112.79,110.97,110,109.98,111.37,112.84,112.03,110.24,110.83,112.13,112.01,112.04,111.42,108.68,109.33,109.25,108.18,108.89,109.79,109.8,109.66,110.8,111.98,114.34,113.71,115.67,116.3,115.9,116.36,116.6,116.42,116.42,116.42,118.1,118.42,117.82,119.43,118.72,117.79,118.14,116.89,119.01,118.87,120.23,119.79,119.16,119.51,120.47,119.54,115.73,117.89,115.54,115.79,115.79,115.79,112.02,108.92,108.03,108.32,110.09,110.7,113.56,112.93,112.4,114.02,114.83,114.31,114.6,115.6,113.99,115.08,115.14,113.84,111.49,111.61,110.79,111.75,108.68,110.61,110.61,111,113.18,110.31,105.33,107.11,106.24,102.6,101.8,97.35,97.23,92.84,90.3,96.2,92.33,96.89,100.53,99.67,100.27,99.19,101.22,99.22,100.5,100.13,101.83,103.88,102.14,103.5,103.5,103.5,103.89,102.59,102.04,103.55,103.64,101.43,102.02,102.37,101.87,104.18,105.32,105.93,105.93,105.93,101.26,102.31,103.47,103.01,104.11,105.39,103.72,103.76,102.19,102.06,102.61,104.26,104.42,103.91,99.45,99.86,101.22,100.93,100.76,100.86,103.74,104.19,105.15,105.16,106.19,105.59,106.77,107.01,104.91,103.73,101.86,104.1,104.54,104.61,105.23,104.22,105.43,104.83,104.83,103.95,102.94,102.95,102.95,106.09,108.06,113.16,111.83,113.39,113.74,111.2,111.57,109.77,109.61,106.91,107.64,108.61,110.19,108.06,108.93,106.35,106.29,107.1,107.44,106.52,105.92,105.84,107.65,108.2,107.63,106.16,105.4,107.11,107.77,108.07,108.31,109.57,109.98,108.8,107.14,107.73,109.05,108.57,108.66,107.62,107.42,105.4,105.64,105.5,104.86,104.27,103.01,103.71,102.63,102.16,102.88,103.45,103.69,103.87,102.67,103.42,101.7,101.03,100.84,98.86,98.14,98.99,97.91,99.14,99.14,99.14,99.67,100.6,101.58,101.53,101.46,104.22,104.22,104.66,102.99,104.6,105.26,105.37,106.32,106.39,106.82,106.82,105.53,105.11,105.02,102.97,104.83,106.25,106.54,110.55,110.75,112.17,111.69,111.21,111.61,111.25,111.6,111.3,112.25,111.35,111.33,112.53,111.96,111.38,112.89,113.83,111.26,112.45,111.55,111.68,112.08,110.49,109.82,110.65,109.88,110.27,110.17,109.71,110.37,111.25,110.59,109.73,109.55,110.58,110.04,110.04,108.78,110.23,112.49,113.28,113.12,113.66,114.99,113.9,115.58,116.67,118.34,117.99,119.2,119.43,120.92,123.79,126.06,125.43,123.19,126.18,123.38,122.91,119.57,118.25,120.84,122.47,122.92,121.99,121.97,121.95,122.4,124.59,125.33,125.33,125.33,126.97,129.01,127.03,127.72,125.47,125.64,121.42,123.61,118.65,120.83,119.86,123.07,119.48,119.13,116.2,115.76,116.67,119.64,117.87,117.56,119.52,119.83,121.01,119.04,119.28,117.22,114.44,113.35,115.69,115.44,116.26,115.75,118.34,118.34,118.34,118.34,116.79,117.2,115.81,114.72,114.47,116.04,115.05,116.33,117.02,116.95,114.87,115.4,116.76,115.85,115.87,116.2,116.57,114.2,113.02,113.57,113.11,113.47,112.87,112.36,110.05,111.37,109.08,109.77,110.81,112.4,112.4,112.28,112.91,112.26,113.86,114.52,114.44,113.87,114.87,115.95,115.54,114.22,113.99,113.39,113.19,112.93,113.05,113.42,113.42,112.55,111.43,111.72,112.31,111.27,110.45,112.6,112.64,114.76,114.6,113.48,112.49,112.49,109.88,108.39,108.34,107.08,103.62,104.29,104.92,106.69,106.18,107.33,107.11,105.06,104.07,103.71,105.56,103.8,98.69,93.67,95.7,99.33,97.41,98.5,98.32,99.37,98.07,97.83,98.26,100.21,100.73,99.86,98.93,97.74,95.56,96.53,94.06,92.23,93,95.99,95.75,94.28,94.5,94.9,96.88,97.81,98.55,98.02,98.86,99.88,99.69,96.88,99.03,97.47,95.81,94.28,92.9,94.32,91.13,91.15,91.15,92.14,90.78,90.55,91.99,92.42,92.06,92.06,89.89,89.83,88.75,91.92,92.58,94.94,93.35,93.35,93.35,94.59,94.64,96.38,97.86,97.83,98.71,98.34,97.68,95.93,95.5,94.54,93.88,93.51,93.44,94.45,93.05,92.77,92.9,94.01,95.46,96.15,95.85,97.33,96.98,95.33,94.64,94.2,93.13,92.78,92.94,90.47,89.65,88.28,88.89,89.74,89.2,87.29,89.96,89.91,91.33,90.5,90.21,88.81,88.01,88.08,86.7,84.85,85.89,86.46,86.55,86.53,86.53,86.45,85.44,85.41,86.89,86.39,86.3,84.56,85.12,86.84,88.25,88.29,90.86,90.75,90.25,89.29,89.13,89.06,92.43,92.7,91.34,89.71,89.8,87.47,86.61,88.09,88.09,88.09,88.09,90.56,90.61,89.81,92.03,92.73,92.67,90.92,89.97,91.56,91.9,90.07,89.21,87.25,87.74,84.72,84.31,84.65,84.96,83.43,83.34,81.09,78.2,76.35,75.85,76.54,74.49,69.16,64.6,72.68,78.15,77.71,76.43,79.53,80.55,79.42,76.84,78.03,79.26,80.27,79.39,79.51,81.98,81.98,80.27,79.07,79.02,76.05,76.64,77.17,77.91,77.91,77.91,75.62,74.88,73.45,73.55,70.52,71.18,71.59,72.99,77,77,76.67,75.3,75.09,71.84,71.84,70.24,71.42,69.57,71.81,72.01,74.66,74.79,72.78,75.12,74.08,72.61,72.78,72.55,74.72,76.54,78.24,77.49,76.67,76.67,79.12,78.78,81.02,80.24,80.28,77.44,77.37,78.62,76.58,77.73,78.06,79.64,77.38,78.73,80.48,82.46,83.27,81.17,80.88,80.88,80.68,80.62,79.61,79.53,79.67,77.23,75.87,75.38,75.17,73.4,75.63,74.87,75.74,74.9,74.97,74.66,75.8,74.81,74.72,72.64,72.55,70.7,71.07,72.58,72.81,71.96,71.68,70.09,71.98,72.34,71.89,70.98,71.26,70.69,70.89,70.63,70.14,69.26,72.25,73.01,72.5,72.16,72.42,71.12,70.39,69.39,69.16,68.71,67.9,69.92,69.92,69.98,68.26,68.67,67.73,66.87,67.57,66.12,65.36,64.5,64.75,64.88,62.86,62.37,62.39,61.79,61.79,65.67,65.25,64.08,62.04,60.44,60.05,58.66,59.39,59.43,60.73,59.05,58.15,58.21,53.95,54.65,55.04,55.31,53.05,52.1,54.96,56.49,54.55,57.84,59.46,59.1,58.39,57.15,61.9,63.08,66.14,65.68,64.78,64.62,63.32,62.25,62.72,63.22,62.99,61.95,65.79,67.25,67.36,67.19,70.75,70.19,67.86,70.33,72.1,69.92,70.21,70.71,69.54,69.99,69.68,68.28,68.57,70.85,70.08,70.08,70.08,71.45,70.63,70.73,70.73,72.09,74.54,75.67,75.36,76.86,76.63,77.13,77.14,77.97,77.54,77.16,77.44,77.15,78.95,78.95,78.95,78.95,81.3,82.01,79.08,78.33,79.76,79.18,77.93,75.84,76.3,75.84,77.16,75.18,75.37,75.01,74.04,74.8,73.75,74.52,73.06,72.08,72.37,70.72,70.37,69.43,72.94,72.34,73.21,73.19,72.92,70.97,70.15,68,69.52,67.93,69.2,68.39,69.79,68.25,69.1,70.05,72.12,71.68,70.14,71,72.57,73.03,73.52,73.22,72.53,72.53,72.73,72.73,72.73,73.32,72.44,72.53,72.94,74.44,73.88,72.68,72.74,71.36,71.03,69.64,70.2,70.42,70.7,70.7,70.47,69.51,70.88,71.71,72.77,71.05,70.5,70.63,70.3,71.53,71.62,70.01,70.85,69.56,70.61,69.66,68.34,66.82,66.82,65.95,66.29,65.02,64.88,67.82,68.19,68.36,69.01,68.99,69.51,69.48,69.82,69.38,71.45,72.08,71.49,70.21,68.63,68.63,67.46,67.22,68.62,68.8,67.8,67.78,69.53,69.77,68.47,66.13,65.39,65.78,66.42,67.28,69.03,69.19,69.19,67.52,67.33,67.14,67.67,66.16,69.67,69.09,70.37,71.83,72.78,72.31,70.36,70.18,71.03,71.04,69.5,69.77,69.93,69,67.77,67.16,66.18,66.38,64.85,63.62,64.33,64.53,66.12,65.15,65.89,67.38,67.06,66.8,66.8,68.92,67.48,67.56,66.62,66.62,66.45,66.04,65.78,66.2,66.56,65.51,65.78,65.21,64.34,66.07,64.67,63.62,64.03,63.2,64.86,64.86,62.76,62.06,62.11,63.03,63.28,63.85,64.7,66.12,64.52,63.82,64.27,64.1,62.5,61.94,61.94,61.18,61.76,61.82,63.08,62.88,61.84,61.82,62.36,63.85,65.22,64.22,63.72,63.62,62.25,63.18,62.92,65.45,64.53,63.03,64.39,64.11,64.09,65.1,63.73,63.56,62.84,61.39,61.79,60.78,60.17,59.18,59.75,59.24,59.06,58.36,59.23,58.56,58.8,60.14,59.44,59,59.21,59.29,57.91,57.91,57.91,59.12,60.82,60.85,59.84,59.38,59.6,59.15,57.82,57.49,57.19,57.96,57.83,57.46,56.37,54.15,54.56,54.09,52.77,54.23,56.47,57.69,56.55,57.06,55.65,54.79,55.1,55.06,55.04,57.75,57.19,56.55,55.98,55.98,55.98,56.82,57.08,58.64,57.86,58.22,59.53,60.75,60.82,60.38,61.26,60.01,59.9,60.44,60.27,58.68,59.85,59.22,59.68,60.65,62.76,62.58,62.31,61.4,61.69,60.98,61.23,62.3,60.74,60.71,61.46,60.43,61.3,61.3,61.3,62.88,61.98,61.98,61.86,61.91,62.19,63.47,63.34,62.03,61.78,60.59,60.66,61.23,60.62,61.52,62.82,64.35,64.57,66.14,66.28,66.18,66.18,67.91,69.07,69.34,68.85,68.11,69.21,70.88,71.33,71.12,71.12,72.49,73.16,73.48,71.96,71.92,70.7,69.68,70.56,70.54,69.18,68.18,67.44,68.91,69.14,69.02,69.15,68.68,68.68,68.07,67.09,67.75,67.25,67.24,67.18,69.5,69.16,67.94,67.95,68.2,68.33,66.72,66.8,66.8,67.25,68.1,68.26,67.33,66.3,66.2,65.95,67.22,68.92,67.75,66.64,66.44,66.53,65.04,65.98,65.35,64.8,63.47,63.41,64.15,63.16,64.43,64.21,63.03,62,61.74,62.59,62.68,63.49,63.61,63.82,63.56,63.67,65,65.68,65.36,64.79,65.66,65.61,66.24,66.53,65.68,65.9,66.79,65.53,65.44,64.71,64.41,64.41,63.33,63.57,63.11,63.48,64.05,64.25,65.15,65.15,66.52,67.32,67.4,70.83,71.37,74.76,77.01,79.22,79.22,84.83,83.49,86.05,87.89,78.95,77.7,80.39,80.39,79.96,76.78,76.67,75.74,78.83,77.44,77.68,78.89,77.63,77.91,77.97,78.25,76.87,76.63,77.46,77.72,79.72,77.68,79.62,78.71,77.6,75.19,75.23,73.56,73.64,74.45,74.71,74.8,74.21,72.65,72.39,72.28,74.14,73.05,73.28,73.94,74.61,74.74,74,75.29,77.65,77.08,76.48,77.65,75.81,75.25,74.96,75.75,75.45,75.36,76.1,77.05,77.05,77.05,77.07,76.81,76.9,74.8,75.53,75.28,74.37,73.75,73.62,72.77,72.2,73.71,73.97,74.89,74.99,76.33,77.23,75.71,75.58,77.14,77.88,77.88,77.88,77.88,77.88,77.9,80.64,79.82,81.13,82.12,83.83,82.74,85.01,84.42,87.89,87.81,89.41,89.28,87.8,91.43,90.92,89.66,92.76,92.15,88.8,88.82,88.27,91.05,94.29,94.04,92.04,92.36,91.59,91.15,93.66,94.19,96.82,96.67,94.42,92.23,93.37,90.89,91.3,91.54,90.79,89.84,90.06,90,88.83,88.83,76.62,78.39,79.5,80.9,82.3,84.03,84.22,82.06,83.31,83.31,83.31,83.88,85.62,85,85.25,85.24,85.11,85.2,85.2,86.83,86.83,87.16,86.95,87.56,87.65,90.3,88.47,90.65,89.77,89.34,89.25,90.61,91.37,90.28,90.56,89.01,89.35,89.08,90.3,88.95,88.19,89.88,90.48,91.62,91.04,92.63,92.49,93.53,92.1,91.31,92.1,91.72,90.66,88.73,89.96,90.7,92.42,93.46,92.88,92.44,91.55,91.55,92.04,91.24,90.82,90.82,91.87,90.7,91.45,91.65,92.13,93.65,93.48,93.4,94.8,95.37,95.74,97.49,97.66,96.53,96.81,96.48,95.35,93.71,92.88,93.82,94.43,94.23,94.75,93.84,93.76,94.07,96.53,96.31,95.36,95.3,95.01,95.09,94.68,95.79,97.56,96.51,95.16,94.07,94.39,96.23,96.09,95.47,94.28,95.55,96.23,97.5,98.41,97.69,98.8,99,99.02,101.24,99.76,99.93,98.86,98.01,99.62,99.63,98.14,99.74,100.8,100.8,102.59,101.89,100.99,100.99,100.47,100.54,98.73,97.29,95.78,97.59,97.68,95.07,97.4,98.14,97.31,98.12,98.78,99.87,98.91,98.91,98.6,96.72,97.67,96.77,96.67,98.7,97.77,99.62,99.81,100.63,101.26,99.14,98.41,96.79,96.54,96.46,94.1,95.78,96.62,96.66,96.68,96.32,96.77,96.87,95.25,96.07,97.04,95.83,94.27,94.47,94.25,95.78,94.08,92.39,93.29,93.27,93.9,94.31,94.04,94.05,94.05,94.05,93.8,94.85,94.03,96.73,96.51,97.52,96.41,95.36,95.46,97.27,97.96,98.27,97.76,97.27,96.36,95.94,96.24,96.15,96.64,96.5,97.53,100.35,100.77,98.29,95.79,95.51,95.46,95.93,95.28,96.72,97.51,97.77,96.79,95.29,95.69,95.69,95.69,95.69,94.52,97.03,95.03,95.31,92.99,93.46,91.8,90.82,89.5,89.16,91.02,90.53,91.89,91.83,91.78,91.48,93.01,93.12,93.21,91.74,90.45,87.64,89.67,90.54,88.51,89.18,88.61,88.34,89.72,89.22,89.22,89.22,89.22,91.54,90.85,91.31,90.75,91.48,91.97,93.94,93.31,93.88,94.35,92.85,92.12,92.58,92.37,91.2,92.89,91.59,91.59,92.57,92.1,92.84,94.1,93.77,93.72,93.7,93.64,93.45,91.69,90.7,91.15,90.78,89.41,90.21,90.21,90.48,89.28,88.24,88.89,89.75,92.44,90.69,89.69,89,88,87.82,87.76,86.69,88.35,88.36,86.93,85.92,84.14,84.14,83.5,81.86,81.92,80.26,78.71,80.23,79.74,79.74,80.31,81.23,82.42,81.97,85.28,84.37,84.81,85.09,85.48,86.34,87.75,85.84,88.42,88.2,87.04,88.12,87.26,88.25,89,90.97,91.2,90.85,91.28,90.45,90.76,89.66,90,90.96,89.97,89.1,88.89,87.99,89.04,89.18,89.37,90.18,91.09,89.37,89.09,90.03,89.57,89.57,89.81,89.28,89.14,88.46,90.25,88.93,88.59,88.29,87.29,86.99,87.4,86.56,86.57,86.25,86.77,87.98,88.22,87.28,87.2,86.14,86.68,86.28,86.72,86.72,84.72,84.94,85.76,85.26,84.51,85.96,86.17,86.24,86.33,85.49,85.75,85.75,84.71,83.8,81.12,81.82,82.31,81.94,82.2,81.82,82.94,83.41,83.8,85,88.29,87.29,87.14,87.2,86.2,84.99,83.74,84.2,83.39,82.67,81.13,79.69,79.42,78.62,77.91,79.05,80.64,81.32,80.98,80.24,79.46,78.69,79.07,79.67,79.32,79.56,79.47,80.05,80.05],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[100,100.66,100.61,101.15,100.89,100.8,100.8,100.64,100.67,100.66,99.33,99.17,99.17,99.17,101.66,101.28,100.94,100.94,100.14,100.47,99.28,100.07,99.07,97.61,98.03,98.95,99.3,98.01,97.48,98.88,100.67,101,100.49,98.79,99.35,98.14,98.16,98.46,98.12,98.62,98.1,100.55,100.96,99.82,100.85,100.38,99.8,99.88,100.56,100.55,100.51,100.05,99.14,99.2,100.62,101.51,101.01,100.55,100.37,99.9,100.23,101.72,101.87,101.74,101.58,101.64,101.29,101.29,100.94,98.79,99.02,99.94,98.5,99.63,99.71,98.91,98.11,98.49,97.59,97.86,96.49,96.84,97.53,97.27,96.26,95.61,95.13,95.23,95.56,95.63,95.62,96.61,97.94,98.99,100.08,99.89,99.6,100.19,100.89,100.89,100.89,100.89,103.23,102.95,103.25,103.57,103.17,103.09,103.35,102.81,101.45,101.64,102.1,101.76,102.43,102.8,102.14,102.12,102.1,101.95,103.04,104.69,104.65,103.66,103.69,103.3,103.84,103.29,103.24,103.16,102.9,103.47,104.12,104.96,104.49,104.34,104.46,104.56,104.94,104.44,104.91,103.94,104.06,103.94,104.19,103.74,103.4,104.19,104.78,104.28,104.29,104.38,104.38,103.77,103.88,104.52,104.29,103.64,103.54,104.03,104.18,103.56,103.38,103.69,104.18,103.92,103.52,104.06,103.75,102.41,102.37,102.37,101.37,102.49,102.36,102.22,101.02,100.62,100.57,100.83,100.41,100.93,100.91,100.46,101.21,101.93,102.17,101.22,100.58,100.44,100.64,100.01,101.41,102.61,103.07,102.77,103.3,103.3,105.32,105.38,105.57,105.31,105.83,105.48,105.15,105.65,105.62,105.85,106.95,107.02,107.03,107.35,107.35,108.04,108.34,108.72,109.76,110.28,110.7,110.84,111.28,111.33,112.57,113.13,112.63,112.79,114.19,114.21,114.2,116.32,116.94,116.94,116.99,119.01,118.89,118.65,117.68,116.12,116.12,114.29,115.97,116.2,115.5,116.31,116.86,116.86,117,116.72,116.67,117.24,117.91,118.39,117.81,117.37,115.06,116.73,118.35,119.02,118.64,118.08,117.75,117.01,118.82,118.65,118.77,118.64,118.83,119.02,118.78,118.87,118.21,118.11,118.11,118.11,121.96,123.04,123.04,123.74,123.42,123.02,122.73,123.04,124.27,123.84,123.29,123.53,123.57,125.17,124.21,122.81,122.61,122.6,120.85,119.84,121.86,120.76,117.68,112.12,112.3,113.58,110.94,110.94,110.23,109.76,111.37,112.69,114.92,113.76,113.99,112.78,113.59,114.94,116.17,114.5,112.72,109.9,109.17,111.12,110.27,110.87,111.39,113.23,113.98,112.99,113.13,112.47,111.45,110.93,110.93,112.03,106.97,107.74,110.6,109.12,109.78,111.31,110.97,110.47,110.61,112.3,111.9,112.48,113.08,112.52,112.38,113,113.29,113.35,114.97,115.14,114.99,114.6,115.59,115.26,115.8,116.57,116.57,116.78,116.6,116.6,116.6,116.57,116.78,116.27,116.72,118.08,118.64,118.39,117.87,118.49,118.97,119.35,119.13,117.72,116.41,116.48,116.64,116,114.24,115.19,115.03,116.61,116.94,117.39,118.42,117.75,118.32,118.7,119.16,117.98,118.56,117.67,115.59,117.03,117.74,116.83,115.9,115.92,115.55,115.55,115.72,113.17,113.03,112.68,111.79,113.05,114.42,115.17,113.79,115.12,117.24,117.24,117.76,118.27,118.11,117.77,116.2,116.79,117.33,117.19,117.84,116.97,117.02,118.02,116.8,116.87,116.78,117.58,117.49,117.25,115.69,113.4,115.99,115.2,115.14,115.55,115.18,115.28,116.03,116.28,117.27,118.29,118.37,118.55,118.66,118.63,117.81,117.76,117.16,116.68,115.74,116.08,117.59,117.28,118.41,119.82,119.82,121.51,122.82,122.83,123.85,123.85,124.21,124.7,123.47,125.14,125.8,125.93,125.1,124.39,123.4,123.4,121.77,121.96,117.21,117.75,115.55,116.99,118.51,117.56,116.91,117.33,114.2,114.62,110.35,109.91,109.73,111.33,113.73,112.52,115.41,113.62,114.91,114.59,116.67,115.44,115.54,113.16,113.35,113.13,112.49,113.22,111.98,111.59,112.31,112.31,113.17,113.9,115.06,115.51,115.97,117.13,114.33,113.73,111.56,112.48,110.1,109.72,112.08,113.19,110.9,111.59,109.56,108.89,105.8,104.63,104.63,99.39,100.28,104.17,103.84,103.84,103.84,103.84,101.5,103.97,104.83,105.98,104.62,105.63,105.63,106.65,106.07,105.86,107.22,107.5,107,106.85,106.75,107.78,107.14,107.22,106.66,107.78,107.86,108.35,108.15,108.3,107.67,105.5,105.5,108.25,109.71,109.68,108.44,110.42,110.53,111.2,111.36,111.16,111.7,111.29,111.84,110.95,112.08,113.22,112.72,112.05,111.32,109.09,109.61,111.57,110.46,110.45,111.3,111.99,111.9,112.12,112.12,112.21,108.84,111.18,110.92,109.13,110.02,111.6,111.58,112.66,112.72,113.15,112.91,113.12,112.52,112.65,113.47,115.02,115.29,115.59,114.61,115.19,115.28,115.49,115.18,115.74,115.49,115.49,115.49,115.49,115.49,115.49,115.49,113.75,112.08,111.04,110.75,109.95,109.31,109.93,109.28,110.25,110.52,110.37,110.43,109.74,109.56,109.9,110.31,108.97,108.66,106.89,105.9,105.89,107.79,107.78,108.36,109.65,110.02,109.63,109.12,109.56,109.6,108.81,110.69,111.36,110.3,110.44,109.96,109.41,110.71,110.39,112.74,112.87,112.27,112.6,112.83,111.73,111.89,111.72,112.3,112.51,112.51,111.73,111.39,109.2,111.38,111.12,112.18,112.64,112.88,112.37,112.16,112.64,111.66,111.76,109.41,107.51,106.8,106.45,106.85,107.32,107.32,106.13,107.17,105.87,105.94,106.69,107.28,106.98,107.03,107.46,105.12,106.13,106.26,106.16,107.42,106.99,107.01,107.14,109.4,109.99,110.61,110.99,112.06,112.9,114.08,114.08,114.15,113.94,114.38,114.56,114.56,114.66,114.25,114.39,113.52,112.88,113.55,113,110.73,111.08,110.9,112.01,111.32,111.82,113.1,113.1,115.22,116.6,116.49,116.7,116.99,116.99,117.39,118.04,118.29,118.64,119.2,118.52,118.95,118.56,118.56,120.64,120.91,121.05,121.37,121.05,122.03,120.99,120.07,120.91,121.5,120.85,120.1,119.53,119.92,120.85,121.27,121.6,121.46,120.86,122.08,121.3,120.03,120.89,121.17,121.57,121.46,121.37,121.54,124.64,124.27,124.86,124.18,123.82,123.57,123.59,123.64,123.39,124.13,123.68,122.74,122.74,122.74,122.74,120.4,122.32,120.4,123.17,123.75,123.75,124.65,124.09,124.17,124.74,124.95,123.82,124.68,123.46,123.62,121.12,120.45,121.3,119.22,120.4,119.19,119.77,120.99,123.87,123.63,122.89,122.89,123.8,123.63,122.9,122.05,120.34,121.41,121.82,121.34,121.34,117.29,116.36,113.88,109.7,110.74,109.39,109.48,110.66,107.66,102.2,103.08,100.74,96.29,90.44,88.21,88.26,86.78,85.88,85.88,87.62,93.87,101.42,96.84,100.6,99.02,98.15,93.73,92.45,92.46,96.38,98.32,100.41,100.37,101.17,98.8,101.89,101.43,100.09,103.23,102.05,100.04,99.3,100.81,99.94,102.64,102.58,102.58,104.77,101.79,101.79,101.79,101.79,102.08,104.7,105.79,105.67,105.15,103.33,103.96,104.46,106.02,106.86,106.63,105.78,107.62,110.36,111.13,113.71,113.51,114.47,115.83,117.33,117.75,118.63,120.26,119.81,119.98,116.6,115.73,111.71,117.17,116.51,115.99,116.63,116.41,116.99,116.92,115.49,116.8,114.12,115.64,114.78,114.9,115.73,117.85,117.33,116.42,116.89,115.65,118.22,117.19,119.05,118.14,117.76,117.87,118.73,118.04,118.04,118.04,117.86,117.56,116.21,115.9,112.64,115.16,117.12,116.82,116.31,115.86,115.86,118.04,118.52,120.63,120.83,119.84,119.6,119.91,118.71,118.92,119.26,120.87,120.84,120.42,118.72,120.06,120.05,120.62,121.75,120.4,119.8,120.76,119.5,120.55,121.44,122.23,121.69,121.8,120.99,121.2,121.2,121.2,121.13,119.79,120.39,121.99,122.13,120.29,120.29,119.49,120.95,121.58,121.53,122.69,122.55,122.23,122.46,122.58,121.96,121.46,122.82,122.28,122.65,121.79,122.01,121.9,121.85,121.5,121.06,119.21,120.87,120.87,122.94,125.07,126.21,128.88,129.22,131.52,132.41,131.71,134.42,134.97,133.49,133,132.45,132.45,135.76,136.44,137.69,138.24,137.15,138.98,139.05,139.1,138.8,137.74,137.32,139.14,138.82,138.28,138.7,138.47,138.83,139.08,138.86,138.6,137.16,137.62,138.37,138.3,139.33,143.03,142.39,142.39,141.43,140.91,140.38,142.63,146,146,146.13,147.64,148.9,147.97,146.53,148.56,147.99,149.2,148.55,149.54,148.11,148.57,146.3,143.53,145.75,147.15,148.63,147.05,149.32,152.48,153.09,153.38,153.38,153.16,156.09,158.08,157.17,156.88,155.74,156.46,156.46,153.95,156.52,150.29,153.91,152.58,153.36,150.1,149.76,149.13,150.61,150.65,151.56,154.19,154.44,155.24,155.21,156.78,154.57,151.37,150.44,147.38,149.06,151.38,152.46,152.71,151.39,152.48,154.89,156.11,154.08,154.26,154.14,154.45,153.26,154.36,153.69,153.8,154.01,154.02,150.98,147.91,151.44,150.57,151.12,150.42,150.74,150.74,149.49,149.49,149.49,149.49,152.18,152.32,153.15,148.43,146.04,142.41,145.71,144.37,147.39,145.51,145.78,146.92,147.17,148.15,148.61,148.12,151.24,149.74,149.5,150.18,150.76,150.16,150.56,150.27,149.74,150.25,150.2,151.3,152.75,151.97,150.56,150.28,145.33,149.86,149.81,149.82,150.81,150.71,149.49,149.38,148.94,149.34,148.38,148.61,147.18,145.89,144.97,148.23,149,148.43,146.72,145.29,143.47,142.1,142.93,142.93,142.93,144.41,145.12,143.1,144.15,141.56,144.14,143.42,143.12,143.86,144.34,144.34,144.69,145.64,145.35,145.16,142.8,142.29,143.13,141.55,140.16,142.65,143.89,143.85,143.94,143.41,144.18,145.74,147.62,148.09,151.13,153.89,155.22,156.59,155.69,157.63,157.97,159.13,158.31,157.33,158.25,158.25,154.82,153.78,153.78,156.94,156.9,156.61,153.29,152.81,149.28,147.58,144.35,142.83,143.61,145.53,147.86,146.47,146,148.13,150.82,150.6,151.58,151.79,148.95,149.45,148.39,151.01,150.97,149.53,149.91,153.82,153.17,153.17,154.58,153.64,153.09,151.94,151.02,151.91,153.63,154.49,154.66,154.03,153.57,154.33,154.48,154.48,152.03,153.05,149.17,146.75,144.35,144.94,144,145.43,144.9,147.64,149.74,149.04,147.55,148.6,147.52,147.66,150.81,148.11,144.95,147.96,148.19,149.42,149.34,148.78,150.82,149.98,149.38,149.38,149.38,152.03,152.19,147.81,147.76,147.76,146.43,149.25,147.81,145.92,147.01,146.61,142.51,144.1,142.8,143.14,140.77,140.15,135.78,138.62,140.1,140.49,142.86,141.34,142.37,141.38,141.56,143.1,143.7,143.7,140.5,139.39,142.48,141.29,140.72,139.62,137.23,137.23,134.75,137.37,137.63,139.28,136.94,137.89,134.82,130.86,128.63,128.24,133.29,130.55,131.31,131.51,133.66,138.29,139.19,139.19,141.25,145.48,145.85,146.05,144.98,146.58,145.42,144.35,143.54,143.91,144.17,141.9,139.51,140.01,139.16,136.64,139.27,140.98,140.57,139.05,140.01,141.22,142.96,140.63,137.96,138.53,136.9,139.3,139.3,139.15,139.15,139.15,139.15,140.11,136.56,135.77,136.01,133.59,137.12,137.74,138.32,139.63,136.99,138.73,140.09,138.78,138.41,138.04,138.95,142,141.54,142.46,142.23,144.04,144.84,144.98,146.49,146.55,144.36,140.02,138.17,136.59,137.14,134.71,133.71,136.18,135.67,135.79,137.45,139.42,140.34,139.07,136.94,134.56,135.7,137.1,135.46,137.44,137.58,139.11,136.64,137.38,138.24,138.99,138.99,139.89,143.62,144.25,144.83,143.71,143.49,143.8,144.32,144.25,145.24,143.17,143.94,144.92,146.19,146.57,145.27,144.34,144.34,148.11,149.8,149.78,151.62,150.16,150.1,149.4,147.62,146.9,147.76,148.6,144.65,146.29,145.75,143.52,143.46,143.3,143.34,142.32,145.61,146.39,148.09,148.46,144.33,144.63,143.03,143.03,143.66,141.71,140.88,140.88,137.14,137.87,135.8,137.09,134.57,136.02,140.05,140.71,141.7,140.69,140.69,136.98,136.96,136.13,140.56,138.92,140.9,141.42,140.12,139.52,139.96,141.39,142.33,141.88,140.63,143.13,143.61,143.53,143.53,141.12,142.82,144.61,143.8,142.4,146.64,145.09,145.22,145.42,144.91,144.75,144.99,145.88,145.88,147.26,146.74,146.12,145.42,145.11,146.45,144.12,144.34,144.68,143.65,143.07,144.76,144.46,145.04,146.09,145.54,142.82,141.32,137.85,136.91,137.53,136.12,137,137.22,136.66,135.38,135.39,135.39,135.39,133.43,133.97,134.76,134.76,135.81,137.21,137.23,135.52,133.98,135.62,139,137,137.77,139.6,141.64,142.14,141.97,142.07,142.34,141.78,141.89,142.17,142.73,143.69,143.64,143.23,143.12,143.57,142.3,143.21,142.69,143.7,142.75,142.85,142.54,140.63,140.63,142.44,142.29,142.4,142.77,142.67,144.9,146.51,146.88,147.58,148.51,146.02,144.41,141.24,141.28,140.14,141.82,139.8,139.8,142.51,142.26,142.09,142.56,142.78,144.67,144.15,145.49,146.25,146.77,144.31,142.54,142.78,143.37,144.88,145.7,146.09,147.84,147.95,148.69,148.42,148.69,148.2,148.35,148.49,147.44,147.65,149.72,151.1,151.28,151.28,151.28,151.28,150.2,151.72,151.1,151.12,152.48,153.71,154.84,156.14,158.63,159.85,161.29,160.62,159.19,159.81,160.41,162.05,162.54,160.26,161.61,163.56,167.16,168.66,165.58,164.17,167.4,168.28,171.31,173.82,173.74,174.88,173.14,173.23,174.2,172.59,170.08,169.65,168.82,172.22,172.43,172.2,175.13,173.41,172.97,170.04,168.04,167.01,167.08,165.74,168.2,168.06,168.06,168.59,170.68,168.57,167.61,169.67,169.57,169.5,170.65,169.97,172.11,173.69,169.7,166.85,167.03,167.35,167.99,167.09,168.49,168.49,166.34,167.27,164.82,164.09,163.18,163.77,165.29,166.08,167.52,164.08,166.91,167.21,167.76,169.24,169.72,170.9,171.41,172.47,171.17,169.18,168.46,170.06,169.69,172.09,173.98,173.98,172.48,171.34,168.99,168.12,169.55,167.66,167.96,165.37,165.29,164.78,162.07,158.39,161.23,160.81,160.81,164.71,165.7,168.6,167.67,164.26,166.24,166.25,163.07,162.19,160.84,161.16,162.24,158.77,160.8,159.27,160.11,163.96,165.77,165.77,169.7,167.44,166.89,169.38,168.98,169.06,169.64,173.91,173.42,174.25,173.23,173.05,173.56,173.56,174.46,173.54,173.34,172.88,173.74,173.46,172.42,170.05,173.53,170.48,167.63,170.14,170.41,170.83,169.59,171.06,169.97,172.36,174.72,171.95,172.09,172.53,172.8,174.75,174.02,173.63,173.63,173.63,172.71,173.18,173.18,175.18,178.7,181.85,184.59,186.27,184.81,184.07,184.01,186.59,189.62,189.47,187.96,188.01,185.49,186.92,187.12,188.27,186.84,187.6,188.62,187.62,187.4,191.26,191.44,191.44,196.97,195.62,197.98,199.69,199.6,199.05,198.52,202.86,202.86,203.56,203.59,203.43,203.21,207.07,208.1,208.04,208.01,205.45,205.92,201.42,201.3,200.77,201.35,200.83,206.19,207.55,207.55,211.77,212.15,209.68,209.6,211.49,208.41,209.45,206.51,206.7,204.69,206.36,202.31,204.15,206.36,205.37,204.64,205.06,203.56,199.6,196.96,197.57,192.33,194.25,194.84,199.55,195.23,196.82,196.82,199.26,198.58,198.38,198.38,198.38,201.49,198.21,197.54,198.35,198.09,199.01,199.16,201.93,201.24,202.71,202.07,200.36,202.88,200.51,201.83,201.6,200.05,197.44,199.69,201.95,201.5,199.7,200.81,200.71,202.55,203.05,201.71,200.9,201.39,197.69,199.66,200.12,200.44,200.25,201.33,203.25,205.81,204.12,205.37,205.62,207.92,210.55,212.28,212.27,211.59,215.73,217.04,219.07,213.71,213.71,214.15,213.23,208.19,207.87,205.46,205.43,203.15,196.48,195.43,199.59,199.89,202.88,197.81,186.31,163.22,179.91,182.06,180.72,181.72,181.72,187.99,189.08,190.55,197.48,193.99,197.49,196.91,198.25,199.05,197.73,198.66,199.09,199.04,200.52,200.8,200.72,192.22,190.19,188.81,187.9,187.61,184.81,191.11,189.8,189.8,187.84,188.75,192.78,195.73,195.73,196.85,196.49,201.96,206.65,196.74,200.54,196.17,200.02,200.46,204.07,202.02,203.79,204.32,205.49,205.49,207.07,203.28,201.89,202.25,202.11,199.3,197.7,197.9,196.71,200.3,201.85,203.79,202.77,197.44,197.44,199.62,204.84,204.33,204.94,205.11,204.3,200.9,199.94,200.49,198.3,199.31,198.99,197.29,198.63,201.21,199.45,197.86,198.97,198.24,199.82,203.64,203.78,204.4,202.82,203.18,204.25,204.28,206.75,204.79,204.72,204.24,202.77,201.38,200.8,203.18,202.54,203.02,205.29,208.99,206.99,206.99,206.99,206.99,203.94,207.97,207.44,205.49,203.34,203.34,199.62,199.47,200.13,199.5,201.84,202.49,205.7,207.32,207.18,205.28,202.43,204.5,205.01,205.32,199.86,201.3,201.47,202.69,201.24,201.32,201.32,202.16,204.74,203.12,203.25,203.75,203.2,200.68,201.19,201.19,198.39,197.9,198.49,192.78,196.05,193.69,194.14,195.63,191.39,192.12,190.9,191.03,190.88,192.25,194.03,196.36,195.87,195.87,195.48,195.13,196.02,197.3,196.12,192.59,184.8,184.83,185.36,180.22,175.27,161.55,171.28,164.54,179.57,174.26,176.31,177.79,175.99,178.36,180.19,177.86,177.55,180.91,181.8,185.26,185.95,185.95,187.02,189.13,191.09,191.09,191.09,190.83,191.6,194.58,195.31,198.11,197.82,195.89,195.88,194.56,194.72,193.52,191.9,192.8,194.73,195.73,195.72,199.41,196.98,194.41,194.29,195.85,194.85,195.82,197.62,198.26,199.34,198.06,196.3,198.77,199.94,201.75,199.69,199.25,199,201.26,202.05,205.38,208.32,210.06,207.46,206.3,206.42,206.55,205.4,205.92,206.61,205.7,205.3,204.73,205.87,205.79,207.02,206.6,206.6,206.37,213.61,217.01,215.09,212.72,211.04,210.93,213.09,211.68,209.04,210.39,211.66,213.03,216.98,216.98,221.64,224.53,221.28,225.06,226.81,225.94,222.52,221.08,221.2,222.1,219.96,220.61,222.21,221.64,218.89,219.52,217.6,220.92,223.2,226.44,225.48,227.45,230.22,232.27,232.27,232.97,232.39,235.05,233.72,236.04,236.04,236.75,237.39,235.32,233.7,233.13,231.15,233.15,237.47,248.76,248.79,247.67,252.05,249.5,249.5,243.06,247.34,250.48,246.87,255.19,255.87,255.83,252.37,255.79,262.08,260.56,266.2,266.3,271.93,271.93,267.19,260.52,264,260.85,264.15,263.79,264.94,266.07,261.37,261.1,252.69,251.83,258.51,252.29,252.29,252.46,257.13,260.29,260.74,255.8,255.81,258.72,264.76,261.97,262.44,262.82,262.55,260.19,263.76,260.29,256.22,256.89,254.24,256.86,261.51,261.56,261.21,261.54,263.31,262.15,261.18,261.18,261.18,268.93,272.48,269.6,265.22,269.48,269.48,277.83,281.94,280.75,279.84,278.01,274.94,273.82,278.56,279.38,274.39,276.72,276.85,276.93,276.66,273.2,283.91,281.7,279.23,281.49,292.44,299.11,299.11,299.06,295.44,294.73,293.49,296.48,298.17,294.83,294.83,297.4,303.95,304.84,305.34,301.22,292,281.45,286.8,288.58,273.58,281.46,285.49,282.52,279.24,278.88,278.62,286.6,276.92,276.92,267.28,271.11,278.87,278.12,276.92,269.2,264.94,278.82,272.2,275.63,277.13,277.21,292.15,290.01,295.34,293.16,300.29,301.62,308.8,303.4,305.21,307.93,309.15,306.84,309.83,314.09,310.88,310.88,307.59,308.78,308.78,308.78,308.78,326.01,325.38,323.85,325.53,328.28,325.07,318.62,315.54,314.16,310.29,320.04,328.63,338.07,337.23,337.24,335.65,344.14,347.28,346.24,354.9,350.06,345.49,332.18,339.41,332.99,333.18,342.54,359.65,360.1,362.68,368.65,369.67,375.4,362.09,358.91,375.47,359.87,360.43,363.51,365.65,356.61,361.86,361.83,354.14,346.68,351.48,355.7,348.88,351.48,356.71,346.77,332.79,332.79,343.64,343.03,344.63,335.23,336.89,323.57,318.74,320.99,333.94,330.79,331.84,343.99,340.79,340.39,347.47,347.47,350.34,354.41,356.51,359.14,350.01,338.94,343.56,342.52,339.99,341.69,343.79,343.12,344.54,344.05,343.55,333.75,333.17,337.35,344.51,338.64,337.99,338.65,332.12,329.43,329.38,331.66,332.76,337.34,337.34,337.34,337.34,339.91,344.32,341.8,339.74,346.34,357.77,354.42,362.91,366.74,363.37,358.22,358.16,358.16,351.66,351.48,334.27,338.93,336.81,332.45,335.28,326.39,325.28,322.66,328.26,331.82,335.48,328.37,327.29,327.29,322.66,316.9,297.99,304.95,313.69,317.78,315.55,317.23,309.55,305.39,306.24,308.42,292.82,292.82,304.27,295.8,298.33,304.62,311.67,313.15,314.59,319.66,311.02,309.35,311.37,307.96,310.34,298.67,304.47,304.47],"S&P500":[null,100,100.2,100.56,100.31,100.13,100.25,100.25,100.48,99.64,99.61,99.15,99.15,99.99,100.56,100.48,100.84,100.48,100.48,100.76,100.55,100.73,100.73,100.43,100.61,100.25,100.59,100.32,100.97,101.78,101.71,101.62,101.01,100.92,100.95,101.01,101.74,101.53,101.55,101.62,102.21,102.57,103.11,103.52,104.04,103.95,104.12,104.12,104.75,104.64,104.68,104.84,104.95,104.68,106.11,105.48,105.54,105.19,104.89,104.65,104.73,105.07,105.11,104.76,105.63,105.46,105.32,105.11,103.81,104,103.89,103.8,103.7,104.45,104.56,104.87,104.63,104.46,104.52,104.2,104.4,104.32,104.39,104.24,103.85,103.14,103.14,104.03,103.73,103.55,104.33,104.01,105.14,105.78,105.73,105.79,105.59,105.77,105.89,105.76,105.82,106.25,106.26,106.15,106.27,106.04,105.88,106.39,106.32,104.38,104.77,105.48,106.02,106.22,106.48,106.95,106.99,106.99,106.86,106.81,107.62,108.02,107.88,107.58,107.75,107.78,107.69,107.59,108.07,107.96,107.72,107.75,108.65,107.93,107.86,107.81,107.98,108.02,107.14,108.09,107.16,107.32,107.57,107.57,107.73,106.72,107.4,107.5,107.42,108.2,108.4,108.91,108.9,108.97,109.56,109.54,109.5,109.38,109.7,109.73,109.63,109.48,109.4,109.67,109.72,109.48,109.69,109.87,109.6,109.56,107.98,108.12,109.2,109.15,109.3,107.61,107.42,107.54,108.61,108.24,108.01,108.19,108.24,108.34,108.84,109.46,109.68,109.68,108.85,109.19,109.17,109.01,110.19,110.56,110.64,110.52,110.72,110.89,111.01,111.08,110.74,110.81,110.57,110.57,111.03,111.16,111.57,112,112.25,112.39,113.02,112.9,112.69,112.96,113.16,112.97,113.07,113.27,113.34,113.43,113.46,114.04,113.59,113.78,113.24,113.39,114.3,113.94,114.05,114.23,114.25,114.6,114.75,114.73,114.89,114.46,114.36,114.47,114.21,113.58,114.51,114.21,114.35,115.1,115.01,115.01,115.25,115.21,116.34,116.3,117.25,117.01,116.89,116.45,116.44,116.78,117.42,117.8,117.98,117.93,117.45,118.5,119.14,118.75,118.65,118.89,118.83,118.83,118.71,118.8,119.02,118.4,119.39,120.15,120.63,121.48,121.68,121.84,121.71,122.56,123.39,123.39,122.96,124.11,123.91,124.46,125.46,125.73,125.66,125.74,127.23,126.37,124.99,125.05,124.97,122.32,117.31,119.36,118.76,114.3,116.01,117.62,117.93,119.51,120.95,121,121,120.29,119.63,119.75,121.67,123.1,121.53,120.18,118.58,119.18,120.5,120.82,120.76,121.3,123.4,123.25,122.46,121.76,121.67,121.87,120.14,120.32,120.1,117.08,114.62,117.74,115.7,115.36,116.95,116.95,114.34,115.78,117.12,117.93,115.34,115.73,117.66,117.01,117.98,117.64,118.59,119.85,119.95,119.27,118.25,118.26,116.67,116.89,118.11,118.24,117.27,117.57,116.72,116.46,117.95,118.36,118.33,119.47,120.59,120.8,120.91,120.08,120.57,120.46,120.15,121.03,120.65,121.05,120.8,120.52,120.52,119.12,120.63,119.8,121.1,121.65,121.73,122.78,122.69,123.07,123.2,123.42,122.92,123.22,123.1,122.84,122.34,122.55,121.77,122,120.33,120.59,119.55,120.29,120.38,120.75,120.16,120.16,121.19,122.22,123.3,123.73,122.85,123.92,124.06,123.93,124.42,124.69,124.2,124.08,124.31,124.9,126.04,125.66,124.83,124.11,124.72,124.59,125.21,125.79,126.23,126.59,126.55,126.37,125.47,124.97,125.77,124.81,125.8,126.22,126.53,126.79,126.74,126.52,127.31,128.28,128.32,129.05,128.48,128.5,128.5,128.28,127.92,127.46,127.17,127.42,127.89,127.94,128.61,128.65,127.93,128.62,128.78,129.79,129.74,129.29,129.12,128.69,129.05,129.05,129.52,129.47,129.56,128.5,127.79,127.74,127.56,123.37,120.83,122.54,121.82,124.44,124.41,122.62,122.57,122.05,121.37,117.63,119.82,117.74,116.97,118.8,120.09,121.36,120.59,121.27,122.03,124.61,124.3,123.16,120.73,120.55,119.64,120.91,121.18,119.16,117,117.35,117.35,116.58,118.4,118.78,121.51,121.25,122.24,123.57,119.57,119.57,119.39,116.61,116.81,116.77,117.4,117.38,115.14,112.75,112.76,111.02,109.27,107.02,104.12,104.12,109.28,110.22,110.08,111.02,111.16,108.41,112.13,112.91,114.01,114.48,114.99,114.98,114.37,115.6,115.86,116.74,118.27,118.27,116.6,116.86,117.02,118.01,117.08,116.91,118.73,119.75,119.86,120.67,121.24,120.97,119.84,119.92,120.01,121.55,121.92,121.6,122.92,122.92,123.1,123.32,122.89,123.68,123.83,123.73,123.66,123.31,124.16,123.68,123.54,122.74,121.74,121.48,123.26,123.62,124.48,124.38,125,125.46,125.44,125.07,126.43,124.03,123.93,124.82,124.24,124.68,125.52,126.98,126.98,127.25,127.52,128.11,128.24,127.46,127.91,127.91,128.76,128.68,128.74,128.45,128.65,128.65,128.78,129.92,129.64,129.59,130.19,130.33,130.46,129.48,129.2,130.45,129.87,127.72,127.52,127.13,127.6,124.53,125.52,126.26,127.38,126.64,125.78,126.85,126.49,124.98,125.15,125.15,124.11,123.25,123.51,121.88,121.54,124.14,125.16,125.93,127.25,127.84,127.8,127.54,128.06,127.85,127.97,129.21,129.6,130.83,130.66,130.44,129.2,129.04,129.53,130.28,131.28,131.66,132.67,132.67,132.43,131.79,131.95,132.55,132.85,133.47,133.49,133.04,132.17,132.64,131.82,132.19,133.1,133.72,133.02,134,133.79,133.44,131.99,130.8,129.85,125.98,127.62,127.72,130.12,129.25,127.66,129.59,125.8,126.11,127.93,129.48,128.45,129.51,129.44,126.09,127.47,127.06,127.89,129.52,129.6,129.6,128.71,130.1,131.79,131.91,131.9,131.94,132.9,133.28,133.18,132.77,133.11,133.15,133.16,132.51,132.49,131.38,132.19,131.87,131.16,131.83,130.21,127.88,128.9,130.73,130.15,128.12,129.29,130.12,131.54,131.36,132.67,132.4,132.77,132.25,133.15,132.68,133.06,133.31,133.86,134.6,134.49,134.93,134.52,135.82,136.32,136.16,136.26,136.63,136.98,136.71,136.92,137.02,137.14,138.19,138.26,138.18,137.66,137.44,137.74,138.78,139.08,139.66,139.66,139.1,137.9,136.98,137.85,138.06,139.32,138.88,138.73,139.13,140.32,140.33,141.34,141.38,141.32,141.95,142.65,142.78,142.75,142.75,143.48,143.49,142.66,143.08,144.28,143.26,143.76,143.36,144.06,145.02,144.61,145.62,145.4,145.67,146.89,147.45,147.45,147.06,147.11,147.27,145.94,143.65,145.09,144.96,145.42,142.84,143.88,146.04,147.68,148.17,147.37,148.45,148.7,149.66,149.42,149.69,149.69,149.26,149.96,149.39,147.81,142.86,138.53,138.01,131.92,130.83,136.85,133.01,138.62,133.92,131.63,121.63,127.64,121.4,109.86,120.06,105.67,112.01,106.2,106.7,102.07,99.08,108.38,109.63,116.47,112.55,116.32,114.46,109.41,111.91,110.21,117.96,117.77,121.78,123.55,123.55,122.3,126.04,123.26,123.98,127.3,125.03,121.19,123.97,123.9,125.63,127.48,126.81,130.18,128.98,125.36,125.89,127.03,126.14,127.6,129.75,129.77,127.11,124.89,126.32,126.82,130.82,129.44,131.6,130.58,130.88,130.88,132.49,134.46,134.17,134.82,135.32,136.44,138.3,137.83,141.45,143.15,142.03,141.28,132.95,134.69,135.81,138.38,137.88,137.96,137.19,138.08,138.67,135.09,136.57,133.26,135.21,137.3,137.99,138.61,138.61,140.82,139.29,140.38,139.59,141.05,139.73,141.6,142.89,142.4,142.81,144.01,144.25,145.08,143.29,142.41,143.46,142.53,144.3,143.76,144.86,145.9,146.43,147.37,148.32,148.41,148.82,147.63,149.7,149.39,149.37,149.77,150.12,149.46,149.93,150.45,151.96,152.5,154.06,154.32,155.35,155.01,156.18,158.58,153.01,151.76,151.76,147.55,150.52,147.88,147.96,149.84,150.62,149.93,148.67,147,145.3,146.83,143.35,143.78,146.07,148.43,147.71,148.93,149.72,148.29,150.95,148.84,151.43,152.64,153.99,156.52,155.53,154.5,154.26,154.28,151.76,152.48,152.15,152.94,153.47,150.61,150.16,144.86,146.59,144.81,146.6,149.21,152.49,155.46,155.42,157.24,157.02,158.22,156.64,158.77,160.62,159.85,158,158.63,157.55,158.44,161,160.74,160.74,161.13,160.39,162.19,162.48,162.38,163.82,163.5,163.96,162.65,162.44,162.24,161.53,163.62,163.91,164.85,164.27,163.63,163.29,163.41,163.99,163.99,165.42,165.05,165.28,166.34,163.89,165.05,165.99,168.45,169.38,168.27,168.34,168.72,168.09,166.88,166.88,168.24,170.58,170.64,170.12,170.74,170.48,166.11,167.73,164.49,167.13,169.45,169.62,171.46,172.13,173.4,173.21,173.15,173.44,174.26,174.26,174.16,174.1,173.33,173.01,171.67,171.89,173.84,169.58,168.78,172.79,171.4,169.16,166.89,170.14,169.23,171.63,172.66,174.46,174.63,175.77,175.49,176,173.4,173.29,174.51,173.18,172.23,173.14,176.01,175.86,175.31,175.94,178.02,178.02,180.59,180.42,180.68,181.45,182.85,182.81,183.41,182.66,184.69,185.36,184.37,183.12,184.82,183.12,185.12,185.45,185.41,185.25,186.51,185.17,185.67,184.43,184.56,186.07,187.44,185.49,183.88,179.93,182.12,184.84,184.37,182.8,182.27,184.19,184.04,185.87,185.47,185.82,186.04,186.18,186.18,186.09,186.36,185.68,187.32,187.17,187.21,186.87,187.73,188.1,188.44,188.06,187.05,186.97,184.51,187.1,188.06,187.85,188.94,189.57,190.01,190.06,190.32,191.31,192.75,192.75,192.36,193,191.35,193.51,194.18,193.49,193.72,193.09,191.63,188.59,191.45,193.03,193.42,195.38,195.84,194.92,194.89,195.7,194.65,194.29,195.88,194.97,196.15,196.47,196.29,196.48,196.73,197.55,197.87,198.39,196.99,194.87,195.11,196.7,198.38,198.68,199.12,197.96,199.7,200.56,200.29,200.35,200.92,200.85,200.85,200.17,199.91,198.99,197.45,197.9,196.76,198.43,198.12,196.32,192.98,192.83,194.66,197.03,197.31,196.77,192.76,193.06,190.76,192.95,190.45,192.45,193.24,194.85,194.47,193.14,192.67,193.25,196.55,198.02,198.69,200.15,200.89,201.49,201.27,202.23,202.6,201.57,203.56,203.95,204.32,205.07,206.4,207.26,208.03,208.22,207.49,205.78,205.9,207.38,207.38,208.18,207.64,208.34,208.05,207.39,207.73,208.21,208.21,203.48,206.16,202.25,199.86,202.7,200.99,203.34,207.56,208.2,206.7,208.67,206.77,205.22,208.58,206.75,204.63,202.3,205.89,207.99,209.28,209.28,212.18,211.97,212.26,211.63,211.07,212.42,212.28,208.17,207.97,207.13,206.83,208.72,209.31,206.33,206.5,206.5,202.7,200.74,198.52,194.77,195.31,192.93,192.64,191.6,196.27,199.97,201.35,203.24,198.29,199.31,198.57,200.24,203.15,199.47,195.68,194.93,198,198.18,193.98,192.59,192.59,190.64,187.13,189.93,194.18,193.7,190.71,194.26,193.24,191.71,186.05,184.7,189.45,188.64,186.19,184.81,188.77,192.99,195.37,197.65,197.57,199.8,197.35,200.18,201.19,202.63,205.11,203.82,200.63,201.32,202.94,200.4,198.45,199.29,198.77,195.41,194.74,196.92,194.53,194.53,194.49,197.61,197.49,194.58,189.18,190.26,184.9,185.29,189.87,182.99,184.02,184.91,190.44,183.65,182.6,176.75,177.19,174.27,174.05,178.2,177.5,181.08,173.76,172.75,172.77,175.98,174.55,176.2,179.7,184.15,184.15,182.99,181.63,184.97,181.95,182.52,184.26,182.27,177.93,172.75,166.05,165.43,167.84,162.39,162.74,162.74,166.73,166.51,168.1,173.23,172.72,169.24,169.12,167.64,169.41,169.41,169.68,170.28,172.83,172.69,170.7,169.12,168.36,167.86,171.08,169.65,174.34,175.37,177.1,175.44,175.67,173.65,178.19,180.35,182.91,182.4,181.18,184.01,183.87,183.57,183.35,182.57,186.45,186.32,189.55,190.3,190.66,189.28,189.71,187.26,183.25,182.84,183.38,185.96,179.7,178.5,176.53,175.15,175.67,173.79,173.79,173.08,176.25,177.42,180.13,182.03,174.16,174.75,172.77,171.53,172.71,170.76,167.84,166.42,163.56,161.87,161.52,164.7,161.22,158.79,162.9,167.88,167.54,165.83,161.18,159.98,158.93,158.41,162.52,158.68,162.88,164.74,163.64,162.34,166.19,168.17,170.9,169.64,168.61,172.76,171.47,170.77,166.5,164.74,166.98,168.59,169.53,166.01,175.21,176.83,175.25,176.78,175.32,174.78,175.61,174.93,177.3,178.35,178.35,178.3,175.55,175.27,180.69,180.53,180.32,177.09,174.54,174.22,175.53,174.24,176.72,178.01,176.94,172.53,170.6,169.07,169.24,171.76,169.28,170.27,170.27,169.58,167.54,170.47,170.03,170.03,169.35,170.63,168.64,172.5,172.36,173.57,175.8,176.4,177.1,177.1,176.74,173.99,172.66,175.93,178.02,177.89,177.86,179.82,180.27,177.93,180.53,182.42,185.1,183.19,182.06,184.41,182.36,180.75,181.15,183.22,183.17,183.68,181.15,180.64,180.64,177.02,176.75,177.69,175.82,176.36,175.82,174.99,176.32,179.16,179.29,176.54,176.79,173.53,171.01,170.75,173.57,172.36,175.38,173.45,175,177.27,174.35,174.87,175.86,176.15,175.87,178.37,179.39,181.98,182.66,181.6,181.14,181.79,181.79,181.97,181.97,181.21,183.62,183.24,183.84,184,183.99,182.89,183.06,183.21,180.31,179.62,183.14,184.65,184.58,182.44,181.16,179.85,183.18,183.26,182.42,183.24,182.93,182.64,183.18,182.01,184.17,185.91,185.64,185.67,183.59,182.25,183.84,186.24,186.24,186.24,185.11,186.93,189.65,189.27,189.71,188.99,190.16,190.38,192.15,193.48,193.64,196,195.28,195.28,194.36,193.34,194.05,192.57,191.7,193.9,193.83,194.7,197.09,197.32,197.32,196.93,195.37,194.81,195.28,196.6,198.05,199.73,199.53,200.29,201.72,202.2,200.83,200.89,201.7,202.27,202.24,200.94,202.93,203.22,202.68,199.88,199.37,198.31,200.1,199.26,197.86,197.9,197.69,198.83,196.53,195.05,193.54,193.52,194.85,194.31,196.45,193.81,195.11,196.33,199.18,199.94,199.62,199.98,199.98,199.14,197.76,197.12,197.4,198.73,197.6,197.84,199.51,197.09,197.23,196.8,194.95,191.76,191.32,192.09,189.26,189.3,190.41,189.9,189.91,187.3,188.82,188.58,190.8,192.01,193.01,193.84,192.63,191.66,193.69,193.67,191.07,189.45,187.07,186.75,188.11,185.41,183.22,182.34,184.53,185.72,187.68,191.22,193.01,193.35,193.9,194.09,192.53,195.53,195.37,199.09,199.41,199.65,199.91,201.38,200.98,201.79,201.79,201.91,201.52,201.72,201.53,202.29,203.48,202.38,202.26,201.47,203.08,203.91,204.71,205.65,208.46,209.01,208.99,209.94,211.17,208.07,210.21,210.56,210.56,211.45,211.76,211.83,211.23,210.04,208.36,207.64,208.02,210.96,210.64,211.84,211.7,211.85,211.85,211.06,209.88,211.73,214.33,214.8,215.43,215.61,216.74,216.6,218.24,218.11,214.59,217.27,219.6,218.9,219.4,221.21,221.34,222.61,222.4,219.35,221.46,222.74,221.67,221.67,220.34,220.62,225.28,225.36,224.51,224.89,224.52,225.69,227.5,227.23,224.91,226.07,228.4,226.91,226.65,229.19,228.75,228.09,226.61,228.05,229.33,231.38,232.12,231.8,231.09,230.44,232.43,232.69,232.69,232.22,230.54,230.79,227.95,230.48,230.39,230.72,228.54,230.24,226.89,224.17,223.7,222.41,221.92,219.98,221.9,224.55,224.6,223.57,225.85,226.57,223.01,222.24,224.27,227.09,229.43,229.74,229.74,230.91,231.29,231.23,232.35,235.07,234.59,234.86,235.07,235.66,235.02,233.29,234.92,234.92,234.98,233.25,231.86,233.72,233.98,234.33,237.11,237.06,236.79,237.41,238.05,240.07,240.64,240.54,242.39,243,243,242.38,242,241.26,242.21,242.59,242.81,241.82,242.47,243.97,245.21,245.21,246.55,246.8,246.98,249.5,247.31,248.68,249.38,250.98,247.48,245.55,243.79,246.42,246.04,240.34,239.11,241.76,241.96,240.76,244.56,241.21,236.78,229.68,232.06,230.26,235.57,236.67,236.68,240.67,241.59,245.48,245.97,248.36,247.87,248.92,246.7,249.53,248.75,249.14,247.65,247.64,250.14,250.14,244.85,244.46,243.72,239.52,242.29,243.37,245.97,247.81,249.15,249.46,249.53,248.81,253.03,252.54,253.25,253.89,253.41,254.44,254.12,255.19,252.82,252.85,252.43,254.69,252.25,254.69,256.5,255.97,257.52,259.51,257.53,258.74,258.69,259.72,259.25,259.12,256.74,257.29,257.22,257.9,258.31,257.46,252.67,253.7,252.99,256.09,262.57,264.52,265.52,265.77,265,265.07,263.46,259.98,261,262.04,262.04,263.44,264.36,265.15,266.67,265.66,265.66,267.15,267.8,267.92,269.54,269.04,269.71,268.05,267.26,269.44,267.98,267.98,268.99,267.95,260.05,259.83,262.65,264.57,267.49,267.49,267.38,264.42,261.59,260.47,259.89,263.17,264.62,261.68,262.09,262.09,258.05,258.46,258.76,263.5,262.94,265.57,265.57,267.89,269.54,270.97,270.2,266.26,268.71,267.45,268.87,267.51,265.47,267.39,268.44,269.41,266.86,268.66,268.75,268.02,270.81,270.79,270.79,271.45,272.1,270.92,266.3,264.97,263.73,263.77,259.58,263.7,259.06,255.89,258.74,254.13,255.54,248.64,246.76,247.97,244.52,249.72,251.33,248.65,251.33,250.78,250.99,255.42,255.82,252.97,252.13,247.16,248.52,249.46,251.14,238.99,224.71,224.18,220.66,241.66,233.3,237.52,239.41,238.99,233.64,233.95,233.95,228.43,234.17,238.07,242.9,244.69,244.84,246.26,246.63,248.18,251.84,250.23,248.31,249.38,250.83,250.65,258.81,260.69,260.96,262.03,263.87,264.1,263.08,258.83,258.72,256.98,256.98,262.24,260.78,261.82,261.8,262.88,264.4,264.42,263.03,265.73,265.97,267.43,266.7,267.72,264.69,267.18,264.95,264.87,264.87,264.29,266.83,269.8,269.8,271.96,273.38,274.79,274.48,275.79,278.08,278.08,275.9,275.7,277.37,278.13,277.22,277.61,276.51,277.39,278.88,278.86,279.25,279.43,281.61,281.8,282.92,282.97,282.14,281.78,280.74,276.25,280.33,278.96,280.99,280.77,282.96,282.25,285.45,286.38,286.46,285.63,285.6,283.93,283.24,282.11,286.39,285.17,286.35,287.03,287.94,286.1,286.1,284.12,285.57,287.95,287.04,287.64,288.41,289.28,291.73,291.59,292.96,292.58,292.3,293.7,295.14,296.44,294.81,293.97,292.49,294.22,295,296.2,297.21,297.39,297.41,298.5,297.36,299.09,298.27,290.18,294.71,294.25,295.43,293.57,295.12,298.27,298.28,296.69,298.42,300.77,304.47,305.17,305.15,302.13,302.92,303.44,299.88,300.98,297.61,297.99,302.58,303.21,303.4,298.37,298.22,295.49,293.05,294.15,289.57,292.42,296.94,299.63,301.7,301.7,303.32,301.7,302.44,303.34,303.67,304.26,303.2,302.94,304.98,305.61,302.36,301.87,301.15,297.66,300.02,302.67,304.62,306,306.99,306.99,306.9,305.82,305.4,303.16,303.73,305.66,307.56,306.5,306.52,308.51,308.99,308.39,306.75,307.54,307.34,307.34,301,304.49,306.16,306.26,307.8,309.05,309.03,308.63,307.3,308.96,306.36,304.81,301.07,307,308.44,307.42,307.41,302.59,302.74,302.74,303.06,304.74,303.88,305.99,302.81,305.13,307.61,305.96,304.64,304.76,301.88,304.22,302.5,298.49,300.96,300.32,300.07,295.5,293.71,296.69,297.43,293.38,292.57,288.14,291.44,290.35,291.93,286.84,282.05,280.94,289.12,291.19,291.52,291.52,292.81,293.03,300.38,302.23,301.89,304.96,308.55,311.02,311.83,315.58,314.83,312.83,316.11,314.8,317.31,317.7,316.15,316.02,319.26,320.19,318.89,321.48,326.17,324.93,327.67,328.28,327.76,329.67,332.2,328.09,327.85,325.66,329.17,329.74,330.97,330.97,332.99,333.04,334.96,335.69,336.57,337,334.52,335.88,326.99,327.97,327.12,321.82,327.46,329.11,334.55,332.64,328.6,332.17,332.17,330.94,326.18,325.86,325.83,325.68,329.5,332.11,331.4,331.4,331.4,333.8,332.31,331.38,334.07,335.48,332.82,334.07,335.35,333.64,330.27,329.63,332.55,332.1,328.08,328.24,328.3,328.99,324,329.38,331.69,336.59,342.62,342.04,341.44,343.55,343.35,342.25,343.15,345.38,344.8,342.99,340.63,341.35,338.39,339.86,338.91,339.99,339.92,342.37,341.52,340.39,337.96,339.52,343.11,341.82,341.82,339.83,338.18,336.2,339.09,337.46,335.94,334.44,338.24,338.81,343.86,343.86,341.27,341.18,342.92,340.28,339.71,338.85,339.51,342.01,344.27,346.27,345.51,343.89,345.94,345.75,345.67,341.84,342.95,339.2,340.59,341.56,343.53,339.38,337.62,339.97,342,342.95,341.9,335.69,333.98,335.19,340.5,325.66,326.69,334.35,333.07,337.43,336.23,334.87,328.45,325.08,324.33,317.79,306.03,320.5,318.9,318.09,318.09,323.17,325.27,327.9,327.77,327.98,323.16,319.85,321.38,321.43,312.06,312.93,309.32,305.28],"SK하이닉스":[100,101.75,99.01,99.01,98.68,99.78,101.54,100.11,100.11,99.45,98.03,98.03,100.44,103.62,101.97,102.96,105.26,108.66,109.1,113.16,110.96,110.31,108.11,108.11,107.13,108.77,107.79,111.4,113.16,113.38,116.89,116.89,116.89,117.76,118.42,115.79,117.76,117.76,116.89,119.74,115.57,109.65,111.18,106.25,105.04,108.77,110.53,109.43,111.62,110.96,110.09,104.17,100.88,102.41,102.41,104.61,103.29,108.22,107.02,105.26,105.26,107.89,111.84,110.31,107.02,107.79,102.52,104.39,104.28,106.69,106.25,108.55,111.18,111.4,112.5,111.62,110.75,113.6,111.84,110.31,108.33,109.21,107.46,107.13,107.46,109.1,109.21,107.89,110.09,109.32,112.72,114.04,114.91,114.91,117.76,117.54,118.42,118.42,121.49,121.49,122.59,122.59,124.78,124.78,121.93,123.68,121.27,121.93,121.27,119.96,122.15,118.86,122.81,120.83,122.37,122.37,125.22,126.97,125.88,125,123.68,125.22,123.03,123.03,123.9,124.34,127.85,126.1,128.95,130.04,132.89,132.68,137.72,140.35,142.11,142.54,142.54,148.03,151.75,147.37,150.22,147.81,145.39,144.3,149.12,149.34,146.05,147.59,151.32,151.1,154.82,155.92,156.14,155.26,155.7,156.36,156.14,160.09,154.39,146.49,150,141.67,144.74,143.64,149.12,143.64,140.35,140.57,145.39,140.79,141.23,134.65,142.76,142.76,144.96,145.61,146.93,147.37,149.56,149.12,149.34,150,148.9,148.25,150.22,150.44,150.66,149.34,153.29,157.24,156.58,159.21,161.84,163.82,166.01,168.42,169.3,174.78,173.68,176.97,182.24,182.24,189.25,189.25,180.7,182.46,181.8,181.8,181.8,181.8,181.8,181.8,181.8,194.52,195.39,194.08,188.82,184.65,183.11,177.41,173.25,178.07,185.75,179.39,179.17,172.59,171.93,175,180.26,187.06,182.89,185.09,183.11,180.7,182.46,180.7,179.82,180.48,182.89,179.82,180.92,182.02,180.04,186.4,190.35,185.75,186.62,182.24,181.14,180.7,168.42,169.74,173.46,170.83,169.96,166.67,172.59,172.59,170.61,168.42,166.67,166.01,169.3,175.88,175.88,168.86,168.2,168.2,162.28,164.69,167.76,167.76,167.98,170.39,169.08,173.9,171.49,168.64,159.87,159.21,163.16,159.43,163.16,162.5,164.91,160.75,155.92,156.36,158.77,166.23,165.57,165.13,160.31,161.18,163.16,158.33,153.95,153.95,155.92,162.06,160.96,163.38,170.39,170.18,170.18,170.18,167.76,165.57,168.64,166.45,169.52,169.96,172.59,168.42,168.42,169.74,171.71,180.7,181.36,183.11,182.68,186.18,197.37,198.9,196.49,196.93,197.15,196.49,193.86,194.3,182.24,184.21,178.51,176.1,176.1,178.29,178.29,179.39,176.32,181.8,176.1,176.75,176.32,178.07,184.21,184.65,184.21,181.58,185.53,192.76,185.09,185.09,180.04,180.7,189.69,191.01,185.31,185.31,182.24,181.8,182.02,182.02,183.11,182.89,188.16,188.82,187.28,185.53,190.79,190.13,192.76,195.39,195.39,208.99,207.46,208.77,207.24,207.89,208.33,204.82,200.44,196.93,199.56,199.56,199.34,193.86,195.61,193.86,193.86,189.25,190.79,184.21,184.43,192.54,194.08,196.27,185.96,184.87,186.84,183.11,187.94,183.55,188.82,186.4,189.04,187.06,192.11,191.45,190.35,187.72,194.74,195.83,194.3,195.83,198.03,192.76,179.17,183.33,176.54,182.24,188.82,188.38,189.25,187.72,182.46,182.68,174.12,176.97,175,171.05,164.69,165.35,166.45,166.45,163.82,163.38,163.82,171.93,175,177.85,179.39,183.11,180.7,181.58,181.36,182.02,176.75,178.07,175.44,172.81,166.45,167.76,167.98,164.69,163.38,170.39,169.3,171.05,172.81,173.46,168.2,168.2,168.2,168.2,164.47,160.31,161.62,157.24,157.24,153.51,154.17,156.14,156.14,154.17,151.32,158.77,154.17,152.85,154.39,150.66,155.26,153.51,151.54,146.27,141.89,146.93,146.49,149.56,149.56,149.78,159.21,154.61,153.73,155.26,159.87,159.87,163.38,157.68,154.39,157.46,153.73,153.07,148.03,149.34,151.97,151.97,155.48,155.26,157.68,156.8,152.63,154.61,151.32,149.56,144.74,146.49,143.64,142.32,145.18,143.64,135.53,136.4,133.99,132.24,128.51,131.58,132.46,132.46,131.8,135.09,132.68,132.68,132.89,126.54,127.85,128.73,129.82,139.47,143.2,142.76,136.18,140.35,142.11,142.32,141.67,146.93,146.05,146.49,154.61,163.6,157.46,160.96,166.45,162.06,166.45,166.45,166.45,166.45,168.2,161.18,162.5,166.45,167.11,169.74,161.84,163.82,161.62,166.01,168.2,168.2,165.35,164.91,161.62,153.51,153.51,153.73,152.85,149.34,149.34,146.27,146.05,148.46,146.49,147.59,149.34,148.68,149.12,154.61,166.45,166.89,159.87,159.43,160.96,158.55,162.72,167.98,167.54,175.22,171.93,173.25,170.83,170.61,172.37,171.93,171.27,174.78,176.32,175.88,173.68,179.39,176.54,177.63,172.15,175.88,172.37,175.44,173.25,173.25,176.97,176.32,176.32,175.22,176.1,166.67,163.16,161.18,163.6,163.38,157.68,157.02,155.48,154.17,151.1,149.12,148.25,146.71,144.52,144.96,144.52,143.2,146.05,142.76,142.76,142.76,143.42,146.49,147.37,144.08,139.25,138.38,139.69,139.04,147.37,147.59,144.52,146.71,146.27,151.1,153.95,152.41,153.51,156.58,151.54,153.95,150,147.81,153.07,159.87,165.57,163.82,167.11,166.89,163.6,163.82,168.42,171.93,172.81,170.18,173.68,175,168.86,173.03,168.64,170.39,166.89,165.35,157.89,160.75,158.55,160.75,163.38,163.38,168.64,168.64,167.54,164.69,167.54,166.23,161.84,163.16,157.46,160.09,160.75,160.75,169.74,170.18,168.86,175.44,182.02,179.61,184.87,182.24,181.14,181.14,181.14,174.34,174.12,175.88,181.36,180.26,181.58,182.89,179.61,182.68,178.51,180.26,179.82,174.34,174.34,176.1,176.1,177.41,177.41,173.25,175.44,176.54,178.07,180.7,177.63,169.74,169.96,173.46,170.39,175.44,181.8,181.8,182.02,178.73,179.82,182.24,185.75,186.62,183.11,183.33,180.48,178.29,182.46,182.89,182.89,186.84,187.5,187.06,181.36,177.41,179.17,179.17,180.48,181.36,181.58,177.41,176.54,172.59,170.39,172.81,176.75,176.97,176.97,176.75,182.89,192.76,194.3,203.51,203.95,205.26,208.33,207.46,205.7,205.7,207.89,210.53,206.36,206.36,207.68,207.24,206.8,206.14,213.6,217.11,216.89,220.39,220.39,215.35,217.54,217.11,219.08,217.76,221.49,216.45,216.45,216.45,211.18,214.69,206.14,205.04,207.68,212.94,214.25,220.39,217.76,216.67,218.86,219.3,223.68,229.17,230.26,223.68,226.97,228.07,225.88,218.2,214.91,207.46,203.51,192.76,201.97,203.51,206.8,208.11,203.07,203.07,195.39,187.5,181.58,180.92,176.75,176.32,160.31,151.32,164.04,152.19,172.59,185.31,176.97,182.68,183.55,182.68,171.93,175.44,174.56,182.24,188.16,185.31,186.4,184.43,178.51,180.48,180.48,178.29,184.43,179.82,178.29,183.99,181.14,178.51,181.14,182.89,183.55,183.55,183.55,177.63,177.63,180.7,180.7,186.4,185.31,187.94,183.33,176.75,179.61,177.85,181.36,184.43,182.89,178.29,178.51,179.61,178.51,183.99,178.73,183.33,182.68,194.52,192.32,198.25,199.56,196.93,199.12,194.08,186.84,179.82,187.28,190.35,189.04,187.28,186.18,184.43,188.6,184.87,185.53,183.33,186.62,187.06,185.09,187.28,188.6,185.96,183.55,182.02,181.58,182.02,181.8,182.02,181.36,181.8,180.26,184.43,182.46,180.7,183.55,181.58,182.24,182.46,187.06,181.58,179.39,178.95,176.97,177.85,176.75,178.51,178.29,177.63,176.97,175.88,175.88,171.27,164.47,157.46,163.38,165.57,168.86,172.81,173.46,170.61,164.69,164.91,165.57,172.59,172.59,171.93,174.12,169.52,167.98,171.93,175.44,179.61,178.73,180.26,183.55,185.31,178.29,183.33,184.87,181.8,180.92,184.21,184.21,184.21,184.21,182.46,182.02,182.89,181.8,181.8,187.5,193.42,189.69,191.01,187.06,190.13,186.84,183.77,182.68,183.99,182.46,181.14,181.8,179.17,175.22,174.56,178.51,182.46,188.82,189.25,188.6,189.69,190.79,193.2,196.71,214.91,215.13,214.91,215.35,212.28,219.3,216.23,213.16,217.98,216.67,213.82,220.39,239.04,244.52,252.19,258.77,252.19,264.25,255.48,253.29,256.58,257.68,257.68,262.06,259.87,254.39,246.71,254.39,258.77,258.77,253.29,254.39,259.87,259.87,276.32,286.18,287.28,294.96,302.63,291.67,282.89,291.67,286.18,279.61,285.09,286.18,286.18,288.38,281.8,296.05,282.89,281.8,269.74,268.64,274.12,285.09,285.09,274.12,279.61,274.12,275.22,276.32,276.32,276.32,289.47,290.57,285.09,276.32,291.67,299.34,303.73,298.25,325.66,310.31,310.31,316.89,322.37,311.4,307.02,297.15,299.34,291.67,300.44,307.02,299.34,308.11,307.02,311.4,302.63,302.63,296.05,292.76,291.67,296.05,289.47,294.96,290.57,308.11,309.21,313.6,313.6,314.69,315.79,307.02,301.54,305.92,300.44,301.54,301.54,302.63,303.73,290.57,291.67,290.57,288.38,296.05,285.09,285.09,280.7,288.38,289.47,289.47,282.89,283.99,285.09,269.74,262.06,257.68,259.87,257.68,265.35,265.35,268.64,268.64,262.06,269.74,269.74,275.22,274.12,278.51,281.8,276.32,282.89,281.8,281.8,279.61,268.64,269.74,280.7,278.51,281.8,283.99,277.41,273.03,267.54,267.54,271.93,276.32,281.8,276.32,274.12,279.61,273.03,268.64,269.74,274.12,270.83,266.45,262.06,263.16,269.74,270.83,270.83,266.45,260.96,259.87,256.58,262.06,259.87,256.58,254.39,250,250,246.71,254.39,263.16,265.35,263.16,258.77,254.39,246.71,231.36,220.39,222.59,222.59,222.59,228.07,224.78,224.78,225.88,230.26,226.97,228.07,226.97,226.97,233.55,236.84,233.55,234.65,232.46,229.17,232.46,225.88,230.26,233.55,235.75,235.75,228.07,234.65,234.65,234.65,234.65,231.36,228.07,229.17,226.97,219.3,225.88,219.3,219.3,214.69,211.62,209.87,206.14,206.14,200.66,201.75,205.7,215.79,212.94,214.25,214.69,211.18,216.01,219.3,223.68,222.59,233.55,225.88,233.55,235.75,231.36,232.46,234.65,235.75,239.04,237.94,235.75,233.55,243.42,245.61,242.32,241.23,244.52,262.06,260.96,262.06,257.68,253.29,254.39,250,255.48,263.16,258.77,259.87,266.45,263.16,270.83,264.25,266.45,265.35,270.83,271.93,267.54,264.25,273.03,278.51,279.61,280.7,276.32,279.61,278.51,287.28,287.28,287.28,281.8,275.22,274.12,278.51,273.03,280.7,281.8,283.99,281.8,278.51,277.41,278.51,274.12,260.96,260.96,258.77,258.77,248.9,264.25,264.25,264.25,264.25,271.93,273.03,269.74,269.74,269.74,283.99,289.47,290.57,278.51,286.18,291.67,288.38,288.38,288.38,288.38,268.64,269.74,269.74,269.74,274.12,282.89,282.89,262.06,258.77,258.77,258.77,258.77,254.39,254.39,254.39,254.39,271.93,271.93,270.83,270.83,264.25,258.77,258.77,263.16,265.35,258.77,254.39,256.58,255.48,247.81,248.9,245.61,244.52,243.42,247.81,241.23,236.84,239.04,246.71,246.71,247.81,242.32,236.84,243.42,237.94,240.13,246.71,242.32,241.23,240.13,240.13,235.75,235.75,241.23,242.32,239.04,246.71,242.32,246.71,248.9,243.42,246.71,247.81,237.94,236.84,225.88,232.46,234.65,236.84,236.84,234.65,234.65,234.65,228.07,232.46,231.36,226.97,217.11,217.32,214.69,213.6,211.4,207.24,208.77,202.19,197.81,200.88,208.33,208.99,206.14,199.56,191.89,195.39,202.85,201.97,205.92,207.89,205.48,204.61,206.14,206.14,216.45,221.49,219.3,223.68,224.78,219.3,219.3,220.39,219.3,217.98,214.69,212.94,211.62,213.82,213.82,216.01,211.18,208.55,201.32,204.61,204.61,204.61,212.06,212.94,209.87,211.4,208.77,205.26,204.39,206.36,208.55,202.85,204.39,208.77,202.63,201.1,199.78,201.32,198.25,198.25,198.25,198.25,207.89,203.95,201.75,200,197.37,192.98,192.98,188.6,183.11,180.92,179.82,178.07,177.19,182.24,182.24,189.04,196.93,197.15,200,200,197.81,206.14,208.11,209.43,208.77,210.09,203.73,197.81,198.46,201.32,205.04,205.92,197.37,182.89,181.36,183.99,185.31,181.36,185.31,189.69,192.32,195.61,195.39,205.04,199.34,200.88,200.66,192.32,193.86,189.25,186.84,186.84,190.57,186.62,182.24,183.55,186.4,185.75,179.61,177.63,177.63,173.03,172.81,178.73,177.85,180.48,179.39,175.88,171.93,173.25,171.71,171.05,173.68,170.61,168.86,168.86,166.67,164.47,164.47,166.01,165.79,177.63,178.51,182.24,188.6,189.69,191.45,190.35,187.94,188.16,188.6,186.62,187.5,192.11,192.11,192.11,200.44,200.44,200.66,198.9,194.08,200.44,200.44,202.19,195.39,199.12,208.11,208.11,205.04,198.68,204.82,201.1,203.73,201.75,202.85,200,195.39,203.29,199.56,197.37,196.05,196.05,193.2,191.45,196.71,194.96,190.35,187.72,182.68,184.87,177.85,173.46,173.25,184.21,183.55,183.33,190.57,194.08,191.45,187.5,193.86,190.57,194.74,194.3,191.23,185.31,185.53,183.77,195.39,198.9,201.32,198.03,194.52,195.83,194.08,192.11,193.42,192.32,195.39,191.23,187.5,191.67,194.74,196.27,196.27,197.81,196.93,194.52,194.52,194.52,191.45,190.57,189.25,191.23,189.47,198.25,201.54,205.26,213.38,215.35,214.69,214.25,226.97,239.47,239.47,241.89,238.16,241.89,241.89,238.38,238.38,236.84,240.57,253.07,251.75,262.06,260.53,260.96,260.75,251.75,254.61,252.41,250,249.12,248.9,247.81,250.66,254.82,252.63,257.89,258.55,255.92,249.56,245.18,241.89,248.68,253.07,250.22,258.77,257.02,258.33,257.68,256.36,252.41,250,248.68,247.81,271.93,280.7,270.61,274.34,262.06,263.16,263.38,267.32,260.09,259.87,259.87,252.85,251.97,251.97,253.95,251.75,257.02,255.26,255.48,254.39,265.13,255.48,254.17,260.09,261.84,267.11,263.16,261.4,261.84,259.21,259.87,249.34,254.17,255.92,259.87,267.98,268.42,260.96,261.4,258.77,255.48,257.24,256.58,252.19,251.54,251.54,251.54,251.54,251.54,253.07,263.6,264.04,264.04,262.06,261.4,272.37,273.46,272.15,285.09,285.09,275.66,276.75,271.93,278.07,279.61,263.16,261.18,261.18,255.04,263.82,274.78,275.88,291.67,285.96,279.82,280.7,286.18,289.04,285.09,294.08,290.13,284.87,288.16,289.47,287.94,285.31,280.7,286.62,288.16,285.96,293.64,290.79,287.5,276.1,275.44,275.44,279.61,282.68,287.28,287.72,299.78,307.02,307.02,303.07,308.11,308.11,308.33,308.33,308.99,307.89,310.31,310.31,312.28,300,299.12,301.54,298.25,301.32,292.76,298.25,294.08,294.08,289.69,287.28,298.68,309.87,312.72,308.77,310.31,301.32,298.25,296.05,300.22,295.39,291.01,295.83,290.13,302.63,302.63,313.16,313.16,313.16,328.95,326.1,326.54,321.93,331.8,328.07,326.75,343.2,353.95,354.82,337.28,346.49,342.54,342.54,365.13,363.6,357.24,361.62,376.97,365.35,363.38,358.77,355.04,353.51,360.31,351.32,343.2,372.81,372.37,371.49,387.28,397.37,390.79,401.32,406.8,408.55,392.98,412.28,400.88,397.37,401.1,401.1,413.16,410.96,412.72,392.76,391.89,399.78,380.04,376.32,375,394.3,374.12,389.91,385.75,382.02,382.02,380.7,379.82,379.82,393.86,390.35,384.65,394.52,403.07,406.36,406.36,423.25,416.45,416.89,421.05,433.55,438.6,435.53,441.89,444.08,444.08,429.17,414.91,425.88,423.9,424.78,424.78,455.04,456.14,466.01,471.49,486.84,484.65,489.04,514.25,512.06,520.83,513.16,489.04,493.42,519.74,518.64,518.64,516.45,508.77,517.54,504.39,517.54,512.06,523.03,524.12,528.51,510.96,504.39,510.96,483.55,466.01,459.43,449.56,449.56,457.24,416.67,420.61,428.95,414.25,426.75,423.9,379.82,342.32,358.99,371.27,358.33,376.1,388.16,398.9,409.43,409.43,437.94,425.22,437.94,422.37,419.08,406.8,393.86,383.77,393.2,372.15,380.92,381.58,369.08,339.47,349.56,342.98,344.3,341.01,344.74,370.18,357.02,357.02,357.02,357.02,335.09,344.52,355.26,358.55,362.5,396.71,403.07,382.89,382.89,370.83,370.83,381.8,405.48,390.35,390.35,409.43,407.89,407.89,423.03,413.82,429.82,410.75,418.64,411.84,429.82,434.65,440.79,429.82,417.32,427.63,408.55,399.56,425.44,423.68,429.39,429.39,439.69,422.37,407.46,401.1,379.39,390.79,376.54,374.12,374.12,370.18,387.5,388.16,388.38,369.08,353.29,350.66,348.25,361.62,368.42,379.39,366.45,370.39,373.68,376.75,386.18,384.87,393.2,403.51,402.41,383.77,369.52,371.93,369.52,369.52,373.03,382.68,381.36,381.36,375.44,398.9,438.16,427.63,426.97,449.56,446.27,426.1,427.63,434.65,460.53,470.39,464.91,478.07,494.52,481.36,484.65,484.65,484.65,484.65,484.65,436.84,418.64,419.08,435.96,446.27,445.18,434.43,437.94,436.18,457.24,460.53,464.91,460.53,479.17,464.91,459.43,449.56,439.69,445.18,436.84,417.11,417.11,408.11,423.46,421.93,421.93,412.06,411.84,436.18,437.94,448.46,451.75,445.18,450.66,460.53,472.59,463.82,456.14,469.3,453.95,437.06,418.2,432.02,433.99,426.75,399.56,361.4,371.71,361.84,401.75,396.49,395.18,396.05,381.58,383.77,383.77,387.28,381.14,396.93,391.01,404.39,399.12,396.49,389.25,389.25,407.89,407.89,407.89,418.42,417.32,416.89,427.63,435.31,451.75,439.69,448.46,437.28,442.98,439.69,431.8,438.6,445.18,444.08,456.14,464.91,448.46,455.04,455.04,476.97,492.32,492.32,502.19,505.48,526.32,516.45,516.45,543.86,546.05,540.57,539.47,563.6,569.08,610.75,627.19,642.54,622.81,640.35,626.1,611.84,610.75,593.2,594.3,618.42,616.23,651.32,645.83,657.89,654.61,649.12,591.01,589.91,597.59,588.82,589.91,591.01,583.33,574.56,575.66,577.85,599.78,565.79,565.79,577.85,566.89,574.56,562.5,585.53,589.91,609.65,606.36,606.36,586.62,576.75,560.31,537.28,550.44,569.08,573.46,570.18,588.82,589.91,561.4,571.27,575.66,582.24,599.78,607.46,631.58,666.67,673.25,720.39,725.88,763.16,731.36,779.61,779.61,769.74,791.67,783.99,781.8,737.94,765.35,762.06,789.47,867.32,867.32,867.32,867.32,867.32,867.32,938.6,910.09,902.41,926.54,992.32,1020.83,1064.69,1050.44,1055.92,1049.34,1118.42,1173.25,1142.54,1223.68,1245.61,1225.88,1359.65,1285.09,1269.74,1300.44,1271.93,1328.95,1357.46,1353.07,1342.11,1228.07,1328.95,1250,1232.46,1252.19,1142.54,1140.35,1138.16,1149.12,1192.98,1162.28,1179.82,1223.68,1210.53,1188.6,1192.98,1265.35,1241.23,1287.28,1239.04,1252.19,1214.91,1162.28,1208.33,1210.53,1199.56,1271.93,1280.7,1289.47,1289.47,1313.6,1403.51,1427.63,1427.63,1484.65,1526.32,1592.11,1627.19,1657.89,1631.58,1642.54,1618.42,1627.19,1642.54,1657.89,1675.44,1629.39,1622.81,1655.7,1682.02,1614.04,1754.39,1844.3,1888.16,1993.42,1820.18,1989.04,1973.68,1846.49,1839.91,1945.18,1921.05,1885.96,1947.37,1929.82,1929.82,1929.82,1929.82,1960.53,2081.14,2085.53,2203.95,2232.46,2410.09,2326.75,2326.75,2059.21,1861.84,2063.6,2026.32,1833.33,2057.02,2094.3,2039.47,1995.61,2135.96,2127.19,2315.79,2221.49,2208.33,2046.05,2162.28,2182.02,2046.05,2046.05,1914.47,1769.74,1967.11,1820.18,1921.05,1942.98,2008.77,2265.35,2188.6,2252.19,2280.7,2418.86,2491.23,2532.89,2473.68,2557.02,2684.21,2682.02,2686.4,2679.82,2833.33,2850.88,2835.53,2820.18,2820.18,3173.25,3173.25,3510.96,3627.19,3697.37,4122.81,4024.12,4333.33,4320.18,3989.04,4035.09,3826.75,3826.75,4254.39,4256.58,4256.58,4500,4918.86,5019.74,5116.23,5182.02,5175.44,5175.44,5039.47,4539.47,4190.79,4857.46,4491.23,4607.46,4714.91,5017.54,5223.68,5528.51,5888.16,6061.4,6401.32,5603.07,5747.81,6396.93,5861.84,5763.16,5811.4,5614.04,4796.05,5317.98,5138.16,4826.75,4552.63,4793.86,4780.7,4046.05,4195.18,4565.79,4039.47,4039.47,3868.42,4026.32,4013.16,4208.33,3857.46,3982.46,3399.12,3072.37,2899.12,3767.54,3436.4,3458.33,3657.89,3278.51,3118.42,3114.04,3125,3298.25,3493.42,3607.46,3607.46,3644.74,3289.47,3708.33,3793.86,3664.47,3679.82,3701.75,3793.86,3625,3671.05,3712.72,3537.28,3500,3611.84,3910.09,3932.02,4070.18,4063.6,3973.68,3721.49,3706.14,3857.46,3826.75,4072.37,4096.49,4035.09,4083.33,4083.33,4083.33,3877.19,3870.61,3894.74,4019.74,4037.28,4037.28,3888.16,3778.51,3686.4,3686.4,3519.74,3164.47,3111.84,2767.54,2789.47,2800.44,2682.02,2837.72,2682.02,2800.44,2796.05,2940.79,3260.96,3346.49,3109.65,3228.07,3065.79,3061.4,2771.93,2482.46,2491.23,2657.89,2800.44,2750,2666.67,2456.14,2407.89,2508.77,2594.3,2440.79,2379.39,2539.47,2258.77,2309.21,2434.21,2712.72,2763.16,2831.14,2932.02,2747.81,2706.14,2785.09,2695.18,2780.7,2554.82,2611.84,2532.89],"마이크론 테크놀로지":[null,100,100.39,101.87,101.53,114.41,114.75,114.75,114.95,112.38,109.87,108.14,108.14,111.25,110.31,109.08,108.73,110.21,110.9,112.43,110.06,109.42,109.42,107.25,110.11,107.1,108.34,107.99,112.73,116.23,116.03,118.25,119.29,118.94,122.1,122.3,121.36,120.08,121.36,119.44,120.62,118.65,117.91,114.06,113.57,113.37,115.19,115.19,117.27,117.17,115.84,114.65,117.22,115.64,121.11,121.85,126.15,126.84,126.49,125.21,124.07,124.22,126.79,126.2,128.86,128.47,127.28,129.3,125.9,128.56,130.59,140.26,141.88,141.54,140.6,142.92,142.58,141.29,141.05,139.42,141.19,140.7,136.36,134.09,131.67,131.92,131.92,133.84,133.89,134.48,137.94,134.78,131.08,133.15,132.17,136.31,136.51,139.57,137,138.14,137.1,139.12,138.43,142.13,144.65,143.22,142.72,142.23,143.17,133.2,135.57,137.25,138.43,139.57,143.02,145.19,146.82,146.82,151.46,151.8,151.75,153.97,153.97,155.75,160.34,160.09,150.96,153.92,155.6,153.23,150.76,147.31,153.92,152.1,157.92,157.33,156.54,160.34,156.19,159.05,155.25,147.31,143.76,143.76,150.52,148.5,148.99,150.47,154.76,155.16,153.58,156.83,156.49,157.38,156.98,157.87,157.92,156.24,147.51,147.06,149.19,144.45,138.73,139.81,141.24,137.3,137.74,141.05,142.28,141,135.62,138.18,144.25,146.42,151.41,146.13,149.88,145.83,150.22,150.22,149.09,149.43,153.33,155.3,155.94,157.72,160.83,160.83,158.21,159.1,161.77,160.09,164.97,169.17,170.65,170.6,170.94,174.79,177.36,177.45,177.16,177.95,172.03,168.62,182.98,187.27,194.03,197.39,199.16,195.17,194.23,195.71,202.07,207.1,205.28,200.2,199.31,204.69,199.26,205.48,203.8,204.74,205.03,205.23,202.57,200.3,201.53,205.48,218.6,218.94,218.75,215.64,213.37,216.82,217.51,214.6,220.92,224.96,225.95,223.78,227.82,227.73,235.03,243.71,242.43,242.43,245.09,237.05,236.46,215.79,209.13,207.15,196.84,203.31,205.13,213.12,213.17,212.19,206.51,207.45,208.39,209.18,215.64,216.97,225.7,219.14,217.66,217.66,208.44,209.57,206.27,202.86,215.44,221.9,231.28,225.95,224.72,211.99,213.67,211.25,211.2,211.2,211.74,218.35,217.02,210.9,211.54,216.82,212.53,212.19,215.44,213.57,205.57,215.69,209.62,201.38,194.38,216.48,207.25,197.34,199.36,208.14,210.31,214.36,214.6,218.11,218.11,221.51,219.73,218.3,229.55,236.7,239.66,240.8,234.93,242.28,256.68,265.12,266.26,272.42,269.31,292.9,293.19,294.92,290.28,298.87,296.69,301.68,301.28,290.68,267.44,274.1,258.51,254.02,257.23,257.23,246.97,254.32,263.39,245.88,239.07,236.61,249.04,249.04,259.45,257.67,254.81,257.82,266.45,253.68,249.73,241.84,232.41,234.83,247.36,234.44,226.84,230.83,226.39,230,234.73,239.17,239.62,251.65,259.79,255.65,261.47,266.45,278.74,269.86,263.39,273.7,291.22,295.86,303.35,302.66,302.66,308.93,308.68,284.11,289.79,291.56,293.09,293.14,294.18,302.86,302.86,298.72,296.25,291.96,287.27,288.36,292.3,290.82,293.24,281.7,262.26,269.31,257.82,262.16,258.71,268.77,253.97,253.97,260.68,262.6,267.93,274.99,267.29,273.56,278,277.01,281.01,283.42,277.36,271.44,267.83,262.31,263.39,265.22,266.21,261.52,260.43,257.97,263.44,260.53,259.84,261.67,263.39,257.82,253.43,253.28,249.73,234.29,232.36,232.41,237.15,246.37,247.85,245.19,250.12,256.88,258.21,255.7,260.29,259.1,259.1,256.19,244.4,220.28,221.31,221.51,215.1,205.92,215.19,218.55,215,223.63,222.3,227.23,220.72,222.79,220.23,218.8,221.95,223.14,222.74,225.75,222.74,217.86,215,212.48,208.53,205.28,207.05,209.52,208.88,213.17,208.93,203.75,199.56,196.15,190.82,174.79,181.45,174.64,170.99,177.65,186.09,197.93,198.91,196.94,196.35,201.92,199.51,192.95,184.71,186.73,187.62,196.89,194.57,181.7,178.19,179.48,179.48,179.58,180.41,182.54,190.97,187.03,190.23,197.48,181.94,181.94,185.84,174.2,171.68,173.7,177.75,172.77,168.72,167.14,168.28,154.96,154.32,149.58,143.17,143.17,152.39,157.52,155.75,156.54,161.57,152.94,161.32,167.74,166.45,174.84,177.16,177.65,171.04,167.69,165.66,167.14,176.42,176.42,167.09,168.92,180.51,192.21,187.86,184.46,188.65,188.55,195.36,194.72,194.23,204.83,194.28,190.33,190.33,199.31,205.62,208.34,207.15,207.15,207.01,208.24,204.88,210.01,210.9,211.94,203.85,201.68,205.13,202.57,197.29,187.12,186.63,190.68,192.55,193.64,191.56,189.49,195.07,195.41,199.16,197.98,217.02,205.33,200.05,198.91,193.54,194.08,203.9,208.44,209.37,216.58,211.59,213.71,211.64,205.82,208.04,208.58,207.25,206.31,210.95,212.88,214.11,214.11,214.11,211,212.28,210.9,207.7,207.75,207.5,206.71,209.97,213.76,207.84,198.62,196.1,193.73,192.11,184.41,189.99,189.49,184.07,177.9,170.79,175.83,171.34,166.85,167.74,167.74,162.51,164.23,164.38,160.88,161.27,170.15,164.48,165.12,167.69,172.37,171.88,162.6,164.68,161.12,159.99,169.17,167.44,168.48,164.04,163.74,161.22,182.73,187.81,190.38,197.88,195.36,195.31,195.31,194.47,199.36,204,211.64,214.5,219.59,219.04,212.43,213.96,220.37,224.57,232.81,231.62,236.75,235.67,234.29,230.98,234.14,221.46,215.1,217.46,206.91,210.26,205.97,210.31,204.83,207.84,217.91,207.4,208.39,214.85,222.05,218.2,217.91,220.92,211.94,214.26,209.37,212.88,220.37,223.33,223.33,221.95,230.93,241.88,241.59,242.38,243.66,249.04,248.84,249.14,247.41,250.81,249.04,245.78,242.53,244.7,239.32,244.06,239.76,213.17,211.4,208.68,207.1,214.41,219.78,217.86,210.36,211.54,213.52,222.5,221.31,229.21,222.79,224.47,214.45,223.09,220.33,220.33,232.36,236.95,240.21,237.35,236.21,234.58,238.68,244.65,240.16,235.22,238.78,232.81,228.22,231.38,228.42,230.88,235.37,235.92,229.8,224.81,224.72,226.3,234.44,230.49,237.59,237.59,234.39,228.86,223.14,228.42,230,236.46,229.16,234.14,243.02,251.46,252.59,261.17,261.47,261.67,269.02,271.63,273.31,273.41,273.41,271.88,266.55,262.51,265.32,273.26,269.02,264.28,287.47,283.77,282.73,279.58,283.42,283.77,277.11,284.56,284.46,284.46,290.92,291.91,292.06,284.95,273.36,278.59,272.82,271.48,261.91,265.32,273.8,280.07,289.49,280.61,282.83,282.44,292.4,292.7,288.6,288.6,284.9,295.95,291.07,281.15,271.39,257.03,258.36,249.53,259.3,269.31,255.55,272.77,265.02,253.92,226.79,236.11,215.69,191.47,212.09,170.05,184.41,171.14,179.03,178.15,188.7,213.47,209.67,220.97,214.5,219.63,207.5,196.79,202.71,203.35,228.76,229.6,238.23,227.58,227.58,227.78,234.93,229.06,224.62,225.46,214.11,204.29,216.63,215.93,217.86,223.38,223.53,245.83,236.26,222.3,219.34,224.03,227.33,229.85,238.04,237.79,225.41,214.75,225.6,219.09,226.54,222.59,230.09,223.09,221.71,221.71,225.95,243.96,229.26,236.36,228.61,230.98,241.34,252.69,265.02,264.92,262.21,258.86,239.37,240.21,242.92,251.7,251.41,249.04,250.76,252.34,245.88,238.23,242.67,239.22,242.48,254.17,245.19,245.83,245.83,251.21,242.18,245.24,246.57,250.12,244.01,245.24,249.19,247.16,244.06,252.64,254.17,254.81,259.69,246.77,254.51,247.11,248.59,250.32,246.97,248.59,253.08,251.85,240.26,240.5,242.48,235.62,239.17,227.63,224.96,223.09,219.04,217.32,212.09,210.46,215.89,222.5,221.81,220.13,225.41,224.52,225.75,235.96,228.56,229.3,229.3,222.15,222.74,221.36,227.38,241.88,241.98,247.71,251.5,250.32,242.48,245.19,245.93,244.06,242.43,245.29,250.17,231.67,236.41,229.65,234.83,233.45,238.83,246.18,246.13,250.02,255.8,254.71,256.24,254.61,259.64,264.08,263,268.28,260.73,257.23,256.34,246.67,249.04,248.35,245.24,252,256.34,269.26,272.13,276.07,273.36,278.05,277.5,285.79,305.18,305.82,299.65,305.03,302.91,316.63,315.49,312.93,312.93,316.87,316.18,330.93,340.95,344.84,361.82,358.21,361.08,352.29,351.65,347.95,352.94,360.88,360.09,356.49,352.54,352.59,347.51,345.09,348.2,348.2,348.59,346.37,354.81,370.89,365.32,381.15,380.41,390.28,381.94,388.11,392.01,394.23,401.09,398.22,398.22,421.81,411.94,419.39,405.92,400.99,392.25,370.45,386.73,386.14,396.79,402.66,390.28,400.84,400.1,414.45,411.05,406.27,426.64,434.19,434.19,432.86,424.52,436.8,448.74,425.65,435.27,456.44,434.73,451.55,467.49,449.38,439.62,416.03,438.73,419.59,440.55,421.36,440.6,433,438.33,451.06,467.49,443.12,446.52,450.32,421.31,409.47,414.85,434.09,427.18,426.94,435.18,455.9,455.9,462.51,461.22,463.54,470.1,470.15,471.58,454.61,447.31,445.34,447.26,436.16,431.57,441.49,417.91,424.42,433.35,441.34,424.42,434.44,424.62,419.44,416.43,420.08,418.35,424.17,398.87,398.03,378.89,380.81,393.19,396.6,389.15,394.33,400.25,398.22,408.98,400.74,405.72,414.06,415.1,415.1,415.15,416.08,404.69,413.22,414.6,397.29,388.06,391.12,391.42,397.09,405.43,397.09,397.83,379.63,380.22,383.13,389.84,397.53,404.69,411.35,409.13,419.24,395.21,396.3,396.3,400,385.89,380.41,388.46,392.5,387.03,387.22,379.48,370.05,367.93,371.93,380.81,372.62,374.64,376.42,366.16,372.72,380.27,382.73,383.03,398.91,404.44,402.02,404.54,395.71,374.49,370.15,346.57,349.88,349.93,349.19,348.4,346.72,346.47,353.92,355.11,365.27,359,365.07,360.93,363.59,363.69,365.02,364.13,364.13,363.3,356.54,359.5,362.6,366.8,362.56,364.18,368.18,366.55,357.03,355.9,364.92,365.27,365.32,370.89,360.63,353.43,350.17,350.22,348.4,347.8,345.04,348,345.93,341.49,329.16,327.48,334.48,333.89,331.82,333.35,336.8,338.63,333.05,339.22,340.11,336.66,343.27,340.9,348.79,349.09,351.5,356.39,359.74,367.83,372.92,362.16,367.78,381.35,378.79,378.93,372.27,379.97,409.62,413.71,421.36,425.31,425.31,411.54,424.96,414.41,420.08,408.88,402.66,406.76,423.43,424.37,418.99,422,416.13,410.9,422.59,407.94,409.47,404.69,447.36,445.68,465.81,465.81,465.86,458.51,474.44,463.2,459.55,472.37,475.28,465.71,471.88,465.96,463.2,464.73,469.22,471.73,480.32,480.32,458.16,444.01,419.68,404.19,409.23,398.22,404.39,388.36,391.07,405.87,401.83,416.92,404.39,400.44,398.96,415,434.73,449.04,442.82,443.32,473.61,473.9,462.41,447.95,447.95,446.82,430.74,438.23,444.5,438.38,425.56,460.29,439.96,404.09,373.46,380.66,391.91,373.56,359.25,342.38,360.68,393.04,397.24,391.76,386.53,390.33,373.21,385.84,385.3,393.98,404.79,390.53,384.26,375.83,383.18,368.08,363.99,361.52,355.9,355.35,355.01,357.08,345.98,345.98,351.01,358.81,361.12,349.88,342.43,345.93,330.93,327.92,346.23,336.41,348.3,351.55,363.2,351.7,347.06,335.13,339.96,330.34,334.04,354.81,347.66,367.44,350.52,342.38,339.91,343.32,328.66,334.83,348.3,361.72,361.72,364.28,362.85,371.83,345.04,347.56,349.09,338.43,325.7,308.93,290.28,289.59,291.66,271.39,275.04,275.04,280.22,277.95,277.36,288.31,289.99,285.45,276.37,272.72,264.68,264.68,279.87,283.03,290.33,291.76,285.2,291.96,290.38,292.8,303.55,298.22,307.84,312.28,313.96,302.37,296.74,294.33,305.33,306.22,305.18,308.53,308.19,316.97,319.93,308.14,303.16,291.81,302.91,307.45,320.87,319.19,315.05,304,310.71,298.52,287.67,285.45,287.67,301.92,284.31,281.25,277.75,278.89,282.73,277.9,277.9,272.47,271.34,273.26,283.37,285.84,264.53,262.01,259.94,260.73,257.03,250.62,247.16,244.99,247.16,241.14,249.53,251.6,246.72,247.16,255.16,266.21,270,269.46,261.03,253.48,264.97,260.24,270.65,260.09,263.94,259.25,261.62,264.92,276.52,277.45,275.63,273.56,257.57,266.6,266.9,270.65,263.69,263.84,277.06,279.03,283.62,276.12,297.34,308.44,304.79,311.3,290.43,289.79,289,281.99,289.2,290.73,290.73,288.16,275.04,271.93,284.41,273.75,269.76,266.6,264.82,265.52,272.32,270.7,273.06,272.52,269.31,256.73,256.88,255.16,250.02,252.54,243.86,247.66,247.66,246.77,242.33,249.88,246.57,246.57,248.5,267.39,269.91,280.07,278.05,282.24,286.43,282.54,280.86,280.86,280.46,278.79,278.05,288.41,304.98,302.22,303.6,309.82,315.1,304.44,297.48,308.83,311.64,307.89,295.91,306.51,297.24,296.89,295.12,296.6,306.22,305.08,296.25,291.12,291.12,284.16,281.11,289.84,287.03,285.64,285.25,282.88,278.39,280.12,280.37,274.1,280.66,274.3,270.99,265.91,267.74,267.04,279.08,279.53,284.36,289.25,286.98,302.61,301.73,294.97,292.45,313.47,311.25,297.68,294.08,282.54,281.3,288.9,288.9,312.14,313.62,305.67,310.8,308.98,308.53,305.53,299.21,303.21,301.58,293.59,286.83,301.04,305.38,317.51,307.6,305.38,300.49,298.52,302.07,300.3,300.59,295.95,303.95,300.54,318.89,314.41,320.28,333.35,336.31,326.74,325.65,328.22,343.41,364.73,364.73,353.68,336.46,340.85,341.24,334.34,333.2,330.83,322.25,322.79,332.76,334.83,341,339.52,333.79,333.79,330.04,324.62,326.84,322.05,322.89,329.5,330.88,317.37,311.35,315.24,315.24,306.17,302.07,299.21,308.24,313.76,314.7,318.35,316.13,321.46,320.37,320.47,319.14,323.88,323.04,324.03,332.41,350.62,351.26,352.2,349.09,336.31,341.29,344.89,342.28,333.74,329.06,322.84,317.56,336.85,322.3,316.82,313.57,313.71,315.54,312.83,321.61,314.21,314.36,322.2,328.96,335.92,345.04,347.26,347.26,346.77,347.36,344.7,346.23,345.49,346.87,349.53,354.17,344.75,347.8,348.84,343.76,334.98,339.81,338.33,335.18,336.51,321.66,335.62,335.27,334.63,336.01,340.65,345.14,342.77,340.75,346.37,344.1,341.44,340.8,340.4,341.1,333.15,331.62,329.95,335.82,328.07,318.35,323.88,325.95,329.9,342.38,347.51,358.07,359.74,359.15,356.59,362.95,371.78,368.92,380.71,380.56,378.24,382.63,387.86,378.44,380.37,380.37,379.23,382.39,375.53,378.34,375.53,374.59,366.5,363.54,360.78,363.34,369.81,383.77,385.59,393.64,405.48,401.63,402.37,405.38,388.21,421.71,426.69,426.69,429.5,427.53,424.27,421.02,406.22,405.82,408.04,411.69,419.09,411.1,406.41,411.4,406.46,406.46,417.41,410.85,418.45,431.72,440.26,431.82,434.53,440.06,434.39,439.42,425.06,423.04,422.35,426.64,429.11,417.37,420.18,418.75,422.1,422.79,402.22,403.7,402.71,392.21,392.21,398.17,402.02,423.83,424.27,441.34,453.13,442.58,447.02,469.41,472.47,466.06,471.44,488.31,481.6,466.26,480.61,464.53,451.06,460.04,462.65,463.74,474.84,541.93,543.71,577.85,586.09,588.31,581.6,581.6,613.22,605.57,631.52,612.19,609.67,606.56,604.98,602.86,629.06,604.44,598.77,600.74,573.9,552.2,526.74,538.33,554.81,551.46,550.47,566.55,564.18,557.28,541.19,554.17,565.86,592.65,588.11,588.65,581.2,598.13,606.81,615.74,630.54,630.93,618.11,636.41,629.01,622.99,622.94,638.83,638.83,654.51,649.14,623.04,616.67,632.31,624.77,659.64,641.69,645.98,665.12,666.35,694.38,706.17,697.39,729.3,757.03,757.03,711.35,688.41,685.79,696.2,702.32,652.34,648.89,648.84,654.12,674.99,674.99,649.24,644.75,646.97,672.87,642.48,658.86,645.63,628.96,589.54,579.43,563.69,568.72,563.64,544.06,530.09,539.76,532.07,505.97,541.79,500.79,457.33,446.08,439.07,428.22,454.22,459.2,466.9,480.71,495.36,527.63,532.76,535.92,532.76,534.44,514.36,507.4,487.96,482.78,467.98,471.48,474.79,474.79,437,440.5,441,426.15,425.6,428.47,447.21,430.24,450.02,430.09,437.74,430.93,440.31,448.45,461.62,463.74,472.47,542.08,530.34,511.64,494.87,492.6,502.32,504.44,507.7,505.87,501.73,521.41,527.48,534.48,514.65,538.92,552.79,548.35,538.14,531.92,518.25,527.13,532.36,524.86,533.7,513.47,491.61,492.01,501.87,520.42,551.7,559.5,552.05,536.01,513.57,492.95,489.29,475.28,481.06,482.14,485.3,506.96,506.36,515.44,502.22,484.46,484.46,483.23,486.19,492.55,509.13,497.63,499.11,507.25,483.97,503.5,484.66,505.67,534.09,535.77,512.58,429.65,444.6,442.62,440.45,440.45,443.12,437.25,420.87,415.19,430.83,443.36,489.69,502.76,490.43,490.43,490.08,468.97,480.32,509.08,506.17,521.71,521.71,539.62,538.88,517.22,509.08,449.48,435.37,439.12,456.34,450.12,443.61,447.26,461.77,466.4,455.35,473.26,464.13,452.29,471.93,490.97,490.97,526.84,514.85,509.03,487.62,470.7,459.89,482.04,452.98,461.91,446.67,449.93,465.42,440.4,458.61,429.6,439.32,471.83,468.08,497.24,508.68,501.83,503.5,508.14,467.29,478.24,464.63,454.51,449.73,436.31,428.66,437.64,437.1,366.75,319.29,337.3,323.33,384.16,345.58,343.12,350.37,350.47,342.03,339.42,339.42,329.26,346.37,359.79,381.94,393.59,387.57,379.28,379.63,383.67,398.22,396.74,397.19,407.6,420.08,423.58,455.3,478.19,470.25,470.89,483.47,486.68,483.97,472.82,467.83,460.63,460.63,475.48,474.49,477.55,466.01,484.36,504.44,509.37,524.37,535.57,547.36,563.1,572.42,573.16,570.3,591.22,593.69,600.99,600.99,609.77,602.27,631.03,627.78,621.61,615.49,608.04,596.4,600.59,603.31,603.31,591.61,613.81,603.06,607.35,614.36,585.15,592.55,574.4,558.76,564.33,558.61,538.83,541.84,551.21,548.89,548.84,552.34,566.06,538.43,517.41,531.67,538.04,536.66,551.9,586.53,610.36,630.24,613.07,618.11,596.3,609.52,602.12,578.24,571.24,580.56,574.35,574.74,580.91,601.87,587.12,587.12,584.51,585.69,612.78,648.1,648.54,667.19,690.68,742.82,775.68,778.34,783.52,789.29,833.2,802.81,812.14,820.97,797.78,773.7,775.88,808.58,825.46,898.62,906.51,926.64,942.08,916.08,969.61,948.84,895.91,951.01,922.84,946.92,999.16,998.42,1020.08,997.98,979.13,1019.78,1080.51,1085.84,1094.77,1118.06,1105.13,1103.95,1157.87,1075.63,1171.68,1175.78,1173.75,1249.63,1189.49,1208.19,1168.97,1217.71,1193.64,1127.28,1114.55,993.44,1023.04,1104.74,1107.7,1135.96,1135.96,1166.65,1186.29,1181.5,1155.2,1118.15,1170.3,1218.15,1245.29,1300.99,1275.09,1189.64,1171.68,1147.06,1112.58,1226.2,1311.89,1364.53,1362.95,1414.31,1414.31,1404.98,1452.24,1443.66,1408.04,1556.09,1539.96,1694.28,1675.14,1613.32,1702.47,1706.31,1668.13,1644.55,1660.73,1789.59,1789.59,1800.69,1919.63,1961.42,1971.63,1919.54,2023.88,2147.41,2149.93,2046.77,2159.84,2069.26,1871.73,1888.95,1947.16,1891.96,1841.39,2024.37,2042.28,2030.88,2030.88,1972.27,2076.71,2058.95,2112.33,2076.81,2062.21,2116.43,2050.12,2034.39,2035.87,1873.11,1977.16,1958.81,1826.84,1920.67,1988.7,2065.56,1999.75,2102.27,2179.58,2277.7,2277.9,2191.76,2086.33,1994.82,1951.31,1885,1753.63,1762.31,1587.57,1666.7,1814.75,1806.81,1806.81,1863.64,1862.75,2006.56,2079.48,2074.94,2104.39,2297.29,2250.76,2255.7,2245.04,2212.23,2216.97,2404.93,2376.52,2450.52,2587.86,2487.86,2557.77,2551.36,2674.94,2843.86,3158.36,3288.55,3190.08,3684.31,3923.68,3781.85,3964.63,3828.37,3575.04,3362.31,3447.16,3611.2,3759.74,3704.98,3704.98,4419.73,4580.22,4556.09,4790.33,5108.53,5249.63,5325.95,4913.67,4262.51,4683.18,4617.12,4400,4913.02,4842.67,5367.49,5035.82,5146.47,5594.43,5594.43,5976.22,5188.8,5172.72,5986.98,5586.24,5650.12,5694.57,5092.65,4812.83,4812.83,4858.16,4629.4,4680.81,4892.16,4831.28,4622.59,4850.12,4461.17,4209.18,4188.21,4269.66,4789.44,4733.5,4885.1,4543.41,4441.05,4048,3645.78,4315.05,4060.34,4092.25,4403.9,4406.46,4348.64,4329.4,4247.66,4284.76,4495.76,4685.89,4793.59,4991.37,4641.14,4623.14,4806.76,4769.51,4491.51,4602.71,4629.5,4614.65,4602.17,4729.8,4605.03,4716.72,4726.99,5015.24,5015.24,4934.68,5070.4,4821.95,4811.35,4558.61,4576.22,4571.04,4822.4,5011.35,5150.27,5407.79,5288.01,5330.69,5339.32,5199.7,5254.46,5254.61,5413.86,5302.86,5248.94,5158.16,5367.54,5110.21,5076.47,4879.33,4702.47,4509.77,4594.18,4335.67,4464.23,4420.67,4507.5,4225.41,4329.3,4458.31,4581.94,4850.67,4609.13,4364.78,4112.43,4218.55,3923.19,3238.23,3404.05,3616.92,3577.26,4002.47,3939.02,3839.71,3547.21,3514.65,3479.38,3406.22,2932.96,3491.37,3107.01,2966.21,2966.21,3191.66,3406.31,3609.18,3549.63,3754.81,3586.98,3345.44,3281.45,3646.18,3501.58,3733.35,3648.99,3666.8],"삼성전자":[100,101.93,102.05,103.01,102.62,102.84,101.31,102.22,102.27,101.65,102.44,102.44,102.62,103.7,102.79,101.08,102.9,105.8,105.86,108.81,110.29,106.48,104.21,105.06,105,106.54,105.74,108.19,108.47,112,113.42,113.42,113.42,112.17,111.2,111.88,112.17,112.45,110.35,109.15,109.15,109.04,107.9,106.82,107.22,108.07,107.62,109.89,110.69,111.71,111.37,108.64,108.19,109.27,109.27,112.91,112.62,113.93,114.27,114.27,114.27,114.21,115.41,117.57,117.68,118.93,120.52,119.1,120.98,120.69,118.82,117.96,117.11,117.91,118.76,119.33,117.11,117.79,119.61,119.78,118.93,118.25,119.22,118.25,119.1,120.58,119.44,118.14,117.96,116.26,114.5,115.86,117.23,121.38,121.66,124.62,126.83,126.83,127.63,127.63,129.39,129.39,133.66,133.66,129.62,129.33,130.24,131.04,131.84,131.72,130.59,127.12,128.2,127.69,127.57,129.85,130.98,129.68,126.89,127.06,127,130.64,130.59,130.59,128.77,128.37,131.04,128.99,129.05,128.94,129.85,129.56,132.35,136.84,134.96,136.33,135.36,137.24,137.29,135.59,136.27,135.13,134.22,133.6,135.25,136.61,136.04,138.32,139.28,141.79,143.72,143.49,143.95,144.51,144.23,145.54,145.2,144.57,142.13,141.67,141.56,135.76,137.01,138.15,139.28,135.82,135.59,135.25,135.65,131.55,130.47,126.83,127.91,127.91,131.32,133.71,133.31,133.14,133.6,134.96,135.08,133.66,131.04,130.98,131.32,131.67,132.12,130.87,132.92,133.6,136.78,139.51,141.56,140.99,141.05,142.98,143.26,149.18,148.15,148.44,150.09,150.09,152.42,152.42,146.9,145.71,145.76,145.76,145.76,145.76,145.76,145.76,145.76,150.09,155.32,155.77,153.5,153.27,155.77,155.66,150.6,153.04,154.35,153.61,153.21,148.95,150.88,153.61,156.57,162.65,162.19,160.26,160.26,159.47,161.34,160.15,160.32,160.26,158.95,157.31,158.56,158.67,156.91,157.13,159.07,157.19,157.65,149.63,151.45,149.52,144.4,144.51,145.94,145.71,142.18,144.23,147.81,147.19,148.1,145.88,145.14,143.89,145.54,146.56,146.56,139.68,141.27,141.27,137.01,140.31,144.86,144.86,145.03,146.73,145.2,148.15,147.87,143.26,138.83,137.12,137.01,137.98,142.13,141.05,141.84,140.19,137.12,139.74,140.25,142.87,144.34,145.59,141.56,141.84,141.61,135.59,136.21,134.79,130.19,130.76,127.06,129.96,135.13,139.28,139.28,139.28,137.52,134.74,134.39,132.92,134.22,134.68,134.68,133.77,133.77,130.81,128.48,133.66,138.2,139.85,141.39,141.39,146.84,147.13,146.5,145.37,144.23,145.54,145.14,147.19,141.33,142.92,142.07,138.43,139.4,139.91,137.98,136.78,133.37,138.54,137.58,139.85,138.94,138.89,139.28,141.56,143.09,142.07,145.99,150.03,146.73,147.53,143.43,143.26,148.21,150.65,150.65,150.65,150.65,150.65,147.53,147.53,149.52,144.68,146.67,145.82,142.41,139.85,141.7,140.42,140.7,142.13,142.13,147.24,146.11,149.8,148.66,145.82,140.7,144.12,145.82,145.25,145.82,145.82,143.83,141.13,141.84,140.42,140.42,137.01,135.45,132.46,133.6,133.6,133.74,134.31,132.6,133.6,136.3,133.03,132.6,129.48,131.18,131.47,130.61,127.63,129.62,131.61,130.76,129.33,132.18,130.9,130.33,132.32,133.31,134.88,132.18,131.18,131.18,133.31,133.31,132.18,131.47,132.32,129.48,130.05,130.19,132.75,133.03,133.31,129.05,128.06,128.34,128.34,125.78,125.36,124.64,127.35,131.04,131.32,131.18,131.61,132.32,133.03,135.45,137.72,134.88,135.45,132.46,131.04,127.63,129.33,128.06,126.63,125.21,130.33,128.34,129.33,131.18,134.31,134.74,134.74,134.74,134.74,135.02,132.04,131.75,129.9,129.9,127.06,127.06,127.77,127.77,128.77,122.51,125.07,124.5,123.93,125.5,125.21,124.79,123.79,122.37,120.95,116.54,116.54,117.68,120.38,120.52,119.81,125.5,124.5,124.36,125.07,125.21,125.92,128.48,126.49,125.36,125.78,125.07,124.08,121.66,119.67,120.67,120.52,121.09,122.37,122.65,122.65,118.96,122.94,119.81,117.82,115.12,116.4,114.27,114.41,114.98,113.7,110.72,111.28,110.57,111.14,109.86,109.86,110.29,110.29,109.01,108.73,110.01,110.01,110.15,106.88,106.45,110.15,108.3,112.56,113.13,115.12,113.84,116.83,117.82,119.24,120.24,121.52,119.81,119.39,122.37,127.2,128.06,129.33,131.89,131.18,131.75,131.75,131.75,131.75,131.32,127.35,127.91,130.9,131.32,135.02,130.9,131.32,130.61,133.31,133.46,134.03,134.59,132.89,132.89,128.2,128.2,127.49,125.78,125.07,126.35,124.5,124.08,126.92,124.64,124.64,125.64,124.22,124.79,125.21,130.33,132.32,129.33,128.62,128.91,127.49,126.92,128.06,130.05,132.46,133.46,133.17,132.6,132.6,132.75,131.47,133.17,133.74,134.31,133.74,129.62,128.77,128.91,128.48,127.2,126.92,127.49,131.18,130.33,130.33,130.47,128.77,128.77,127.49,125.78,120.67,121.94,121.23,121.23,120.95,118.11,117.11,119.39,122.65,123.65,124.64,121.38,121.23,120.95,118.82,120.95,120.81,124.5,123.51,124.79,124.79,125.64,127.35,127.49,126.78,124.36,125.07,124.79,126.07,128.91,129.33,129.9,129.33,129.62,129.9,132.18,133.6,132.46,131.47,129.05,130.76,129.76,126.21,128.2,129.48,131.32,131.61,132.04,133.17,130.9,131.04,133.03,134.17,134.45,131.89,134.17,134.03,131.04,132.32,128.91,128.48,127.77,124.93,123.65,122.8,121.23,122.65,124.22,122.23,124.22,124.22,124.79,123.93,126.35,126.49,125.21,124.93,123.93,125.21,125.5,123.37,125.07,124.5,122.94,125.36,129.9,131.61,133.31,133.6,134.03,134.03,134.03,133.88,133.31,135.59,139.71,139.85,140.14,140.7,139,139.85,137.58,139.43,138.86,135.3,135.3,136.44,135.73,139,139,138,139.71,142.13,142.41,144.12,143.55,141.84,142.98,145.54,145.54,144.12,144.68,145.82,145.25,143.26,143.26,145.54,148.66,149.8,151.51,150.37,148.1,146.67,149.52,149.23,150.09,152.64,152.08,152.08,147.81,144.97,146.67,147.24,147.24,148.38,145.82,142.98,143.26,141.84,140.56,140.7,143.26,145.54,146.39,147.53,151.51,155.49,155.49,161.17,160.03,159.18,159.18,157.76,156.34,156.34,157.48,160.6,158.61,158.61,156.91,157.76,157.76,158.61,161.46,166.57,169.13,170.55,170.55,167.71,172.54,174.25,177.37,174.53,177.09,172.83,172.83,172.83,167.14,167.99,162.59,160.32,162.59,167.42,169.13,173.68,171.69,169.7,170.27,171.97,172.54,175.67,174.82,169.98,171.12,170.55,168.28,161.46,164.58,160.6,158.9,154.06,156.34,157.48,163.16,164.3,160.6,160.6,155.2,148.1,148.1,141.98,139,134.45,129.62,122.09,129.05,120.81,133.46,138.29,135.87,137.29,136.01,135.73,130.19,133.03,133.6,138.43,140.99,138.15,139.57,139.99,137.29,139.28,139.28,139.28,146.11,142.41,139.99,141.7,141.7,140.28,141.7,142.41,142.13,142.13,142.13,137.86,137.86,139.85,138.72,138.72,137.58,136.16,138,136.44,136.01,138.72,142.98,142.13,141.98,138.57,138.86,139.99,141.84,143.26,144.12,145.54,146.11,154.92,155.2,157.76,156.05,157.76,157.48,154.35,148.66,141.84,148.1,148.38,148.66,150.37,147.81,146.11,150.37,147.53,151.51,148.95,150.09,149.52,150.37,152.36,156.34,151.79,150.65,150.09,149.8,151.79,152.93,155.49,152.93,154.63,154.06,157.19,155.49,153.78,154.06,158.04,166.57,167.71,167.71,164.58,161.46,162.88,161.74,164.87,163.45,164.3,165.43,167.71,166.86,164.87,164.87,166,164.3,157.48,158.9,159.47,160.32,160.32,158.04,157.48,153.5,154.06,154.63,160.32,158.04,160.6,166.86,166,168.28,167.71,171.69,173.39,173.39,169.13,168.56,168.28,165.43,166.57,164.3,164.58,165.43,165.43,165.43,165.43,165.43,166.86,167.71,170.27,169.7,169.7,171.69,173.11,173.11,170.55,169.13,170.55,173.11,173.11,170.84,171.12,171.69,169.98,167.71,165.15,160.89,163.16,167.14,166.29,171.4,170.84,171.12,171.12,174.25,173.39,179.65,188.46,186.75,184.2,183.63,183.91,191.87,192.44,189.31,193.29,193.86,189.6,192.72,197.56,198.12,203.24,207.22,203.81,210.06,207.22,208.64,209.78,209.78,209.78,208.36,207.5,207.5,205.51,210.06,221.15,221.15,223.71,222.57,230.24,230.24,235.93,238.49,233.66,235.65,252.42,258.67,257.53,254.97,254.97,250.14,241.61,247.3,247.87,250.43,246.73,254.12,246.45,243.32,237.92,233.09,235.93,239.91,240.48,234.51,237.35,235.93,235.08,231.95,231.95,231.95,239.34,241.33,236.5,233.37,234.79,233.66,233.09,233.09,242.47,234.51,234.51,237.64,238.77,234.22,233.37,233.09,231.38,229.96,233.09,235.36,232.52,235.36,233.94,235.65,232.8,233.09,232.52,230.24,230.81,231.67,231.95,233.66,231.38,235.65,241.05,242.75,244.46,243.32,240.76,237.64,236.5,238.77,238.77,239.06,238.49,236.78,238.49,234.79,234.22,235.36,237.35,235.65,233.37,232.23,231.67,232.23,234.79,234.79,233.94,232.8,236.5,230.81,227.4,223.14,227.69,226.26,226.26,226.26,225.98,227.69,226.55,227.12,226.83,226.26,227.69,228.82,229.11,229.68,235.36,233.66,232.8,232.8,230.53,230.24,230.24,228.82,229.96,232.52,229.96,228.82,227.12,227.4,227.69,230.81,231.95,232.8,230.24,229.39,227.69,227.4,228.54,230.81,229.68,227.12,225.7,226.55,226.83,225.98,229.11,226.83,224.56,224.56,223.14,226.55,225.41,223.99,223.14,225.13,224.56,223.14,225.41,231.38,235.65,233.37,231.67,231.67,227.97,223.14,218.87,211.48,211.48,210.92,210.06,207.79,206.65,208.36,214.89,215.18,212.05,211.2,212.05,218.02,218.31,216.03,217.74,219.73,216.32,216.88,214.04,214.04,216.88,217.74,218.87,216.32,219.44,219.44,219.44,219.44,220.01,219.73,220.86,216.88,210.63,210.63,208.07,208.07,205.23,202.67,203.52,203.24,203.24,196.13,195.57,197.27,199.26,199.55,200.68,199.83,199.55,200.11,199.55,202.1,199.26,200.97,198.41,198.69,203.24,200.11,200.68,199.55,200.68,200.4,199.55,198.69,200.68,202.96,202.67,200.97,199.55,202.39,212.91,214.04,212.62,209.49,205.51,205.51,202.67,211.48,215.46,214.89,216.88,220.01,220.01,222.29,218.59,218.31,218.87,220.58,221.15,221.72,219.16,222,225.7,227.12,228.82,227.97,228.25,223.99,222.57,222.57,222.57,223.71,220.01,218.59,222.57,221.72,224.28,224.28,221.43,219.73,220.3,218.87,216.88,217.45,214.89,213.47,210.35,210.35,202.67,208.36,208.36,208.36,208.36,208.36,210.35,207.5,207.5,207.5,214.33,212.91,209.49,209.49,212.62,213.19,211.2,211.2,211.2,211.2,203.24,204.38,204.38,204.38,203.81,207.22,207.22,199.26,197.56,197.56,197.56,198.98,199.55,199.55,200.11,200.11,200.97,198.69,199.83,200.4,198.41,198.41,198.12,199.55,198.69,197.84,196.42,196.99,196.7,194.71,193.29,192.72,193.01,190.45,195.28,191.87,189.31,189.6,191.3,191.59,192.44,190.45,188.46,187.89,184.76,184.2,191.59,191.3,191.87,193.01,193.01,189.03,189.03,186.75,186.75,184.48,189.03,188.46,192.15,193.58,191.87,193.29,193.01,189.03,188.74,187.32,189.03,192.44,191.59,191.59,189.6,189.88,189.88,186.19,185.62,185.33,181.35,176.52,175.95,172.54,173.11,169.98,166.86,166.29,163.73,163.16,166,167.14,168.85,164.87,162.02,159.75,162.31,162.59,160.32,165.43,166.86,167.14,165.15,164.87,163.45,170.55,175.95,173.11,171.97,175.67,174.25,173.68,175.38,175.67,175.95,174.53,174.25,175.38,174.25,174.82,174.82,172.83,170.55,167.99,170.27,171.12,171.12,173.39,171.69,174.82,173.11,170.55,167.99,167.71,169.7,170.55,166.57,167.14,169.7,166,163.45,162.31,162.31,159.18,158.04,158.04,158.04,165.15,161.46,159.18,159.75,160.32,158.61,157.19,154.63,154.92,153.21,154.06,150.37,149.52,150.94,150.94,156.91,159.18,160.03,159.75,159.75,157.48,158.61,156.91,160.03,160.89,160.6,158.61,157.76,158.9,163.45,164.01,168.85,169.13,162.88,168.85,170.55,169.41,168.28,168.85,171.12,175.67,176.24,171.69,178.79,175.95,177.37,178.23,174.53,175.67,174.53,172.26,173.39,174.53,173.39,170.84,172.26,176.81,177.94,171.69,171.4,168.28,167.42,168.28,171.69,169.13,169.7,171.97,168.56,169.13,169.13,166.57,164.87,167.99,165.15,164.58,165.15,160.89,157.19,157.19,157.76,157.48,164.3,165.43,167.71,172.54,171.69,171.97,171.97,172.83,173.68,173.39,171.69,174.82,175.67,175.67,175.67,179.93,181.35,183.63,179.93,174.53,173.39,180.5,180.5,175.1,176.24,179.36,179.93,178.79,178.79,179.65,176.81,181.07,177.94,178.23,176.52,173.68,176.24,174.25,171.97,172.26,172.26,172.83,171.97,174.82,172.54,171.4,170.84,169.13,170.55,167.71,169.98,170.27,174.25,171.12,171.4,173.68,177.09,179.08,176.52,178.79,178.23,179.65,181.92,179.36,180.78,181.64,177.09,184.76,186.75,187.32,187.61,187.89,185.05,185.62,186.47,186.19,185.62,186.75,185.33,180.78,182.21,183.63,186.19,186.19,186.75,185.9,185.05,185.05,187.32,185.62,183.63,182.49,182.21,183.34,185.9,184.76,188.18,194.43,194.71,194.43,194.71,195.57,199.83,199.83,205.51,202.96,201.53,205.23,203.81,203.81,201.82,201.53,204.66,201.82,204.66,204.38,203.24,204.09,202.39,202.96,200.4,202.67,203.52,205.8,206.37,206.65,205.8,205.23,207.5,207.5,204.66,203.52,198.69,197.56,203.24,204.38,204.38,208.64,208.36,204.66,203.81,201.82,199.83,200.11,198.98,198.41,203.81,200.68,198.41,202.1,198.69,195.57,194.14,194.71,192.15,195.85,193.29,191.87,191.3,191.3,190.45,189.6,188.46,189.31,189.31,190.73,193.86,190.73,189.88,189.88,190.73,190.16,201.82,202.39,200.97,198.98,200.11,199.83,201.25,200.4,201.53,203.81,204.66,199.55,198.41,197.84,195.85,195.57,197.27,195,194.43,194.43,194.43,194.43,194.43,191.87,189.6,187.61,187.61,188.74,193.86,195.85,193.29,191.3,197.27,200.4,197.56,195.57,194.43,194.71,193.29,189.6,191.3,191.3,190.16,195,198.12,197.84,201.53,201.53,198.69,199.83,200.4,200.11,201.25,205.23,206.94,206.08,206.65,206.94,206.94,205.8,203.81,202.67,206.65,206.65,206.94,204.66,206.37,202.39,203.81,203.24,206.37,207.5,208.93,206.94,207.79,208.36,207.22,208.64,212.62,213.19,215.75,215.75,217.74,221.72,223.14,223.14,226.26,218.87,217.74,217.74,217.45,212.34,209.21,208.07,207.79,210.06,206.37,201.82,203.81,212.34,213.47,213.76,210.35,210.63,208.64,211.48,211.2,206.65,209.21,213.76,211.2,211.48,213.19,210.63,210.63,210.63,213.76,210.35,208.07,206.94,209.78,208.36,207.5,207.79,207.22,206.94,207.22,208.07,208.64,208.64,212.91,209.49,207.22,205.23,208.36,205.8,208.36,210.63,211.2,205.51,206.94,206.94,218.59,225.41,224.28,222.29,227.12,226.83,229.68,234.22,233.09,241.61,239.06,242.47,240.19,240.19,237.64,237.64,239.06,237.92,233.66,227.4,224.28,226.26,220.58,216.32,214.61,223.42,216.88,218.02,218.02,220.3,220.3,221.72,220.58,220.58,231.1,231.1,226.55,225.13,222.85,222.57,222.57,222.29,220.01,224.28,222.85,220.86,222.57,215.75,219.44,220.58,213.76,208.93,208.93,215.18,214.04,220.01,220.01,219.73,215.18,213.76,217.45,223.42,226.26,222,226.83,230.81,231.95,227.4,229.11,229.68,231.1,231.95,231.67,232.52,232.52,232.52,240.48,247.58,248.44,249.57,249.57,249.01,239.91,246.45,249.29,246.45,247.02,239.91,235.93,238.49,233.09,228.54,229.96,230.81,230.24,238.49,236.21,226.26,202.96,206.08,212.34,208.64,212.34,214.61,216.32,219.44,219.44,227.97,222.57,224.28,222.57,222.57,220.86,216.32,215.46,217.17,210.35,211.2,211.48,206.08,198.98,196.13,195.85,191.87,188.18,184.48,188.46,183.06,183.06,183.06,183.06,179.36,179.08,177.94,179.65,176.81,183.91,182.49,174.82,174.82,174.25,174.25,172.26,173.39,171.4,171.4,167.42,168.56,168.56,173.39,169.13,169.7,168.28,167.71,164.01,167.99,160.89,158.9,165.15,169.41,167.99,168.28,165.72,166.86,163.73,162.88,162.88,162.02,156.34,150.65,143.83,141.84,152.08,161.17,160.03,157.19,160.32,159.18,164.58,165.72,160.03,157.76,154.06,152.36,152.36,150.94,152.64,153.78,151.79,153.5,153.5,158.9,159.47,158.04,154.06,156.05,150.94,150.65,152.08,154.63,154.63,152.36,152.64,151.22,151.22,151.79,154.63,158.9,157.48,162.88,159.47,157.19,153.78,153.21,152.64,154.35,152.64,151.79,152.08,154.35,152.64,152.64,152.64,152.64,152.64,152.64,148.95,144.97,149.8,150.37,153.5,152.64,158.04,158.33,158.61,158.61,159.18,159.18,161.74,166.86,166,165.43,162.88,162.59,160.89,160.03,154.92,154.92,154.92,153.5,154.35,152.64,152.64,152.36,156.05,155.49,155.49,163.73,163.73,166.29,171.12,175.38,171.97,169.98,174.53,175.67,171.12,164.3,167.14,167.14,163.73,159.47,151.22,152.08,150.65,160.32,156.91,159.75,160.89,155.49,156.62,157.19,157.48,156.34,158.33,158.33,158.33,158.61,158.61,157.76,157.76,154.35,154.35,154.35,155.2,155.2,155.77,163.73,161.74,163.16,162.88,161.46,158.61,158.9,158.33,155.49,154.06,155.49,153.21,158.9,159.47,159.75,161.46,161.46,164.3,167.99,167.99,169.98,168.28,170.27,169.13,165.72,162.59,165.15,169.98,168.28,169.13,164.87,171.97,174.25,171.12,172.83,169.98,171.12,172.83,181.35,179.93,175.38,174.53,171.69,173.39,177.94,177.66,181.07,183.91,189.6,190.73,192.72,187.61,188.74,187.61,187.32,200.11,200.68,206.37,202.96,195.85,198.12,198.69,195.57,200.4,204.09,201.82,202.1,204.38,203.52,203.52,198.98,198.98,200.4,200.68,202.96,203.24,199.83,200.68,197.84,198.12,192.15,196.42,198.41,199.26,197.56,199.26,203.24,206.37,208.64,214.33,217.45,225.7,222.29,228.25,228.25,237.35,240.76,242.75,244.74,236.78,239.34,238.49,244.46,255.12,255.12,255.12,255.12,255.12,255.12,268.33,265.21,260.38,270.04,277.71,278.28,278.85,277.15,280.27,274.3,280.84,289.94,282.83,285.67,295.91,305.57,315.8,298.18,285.96,281.98,278.28,285.96,294.2,293.06,292.21,276.29,285.96,278,274.3,285.96,269.47,274.87,282.26,292.21,294.2,285.67,286.53,293.92,297.04,298.75,308.13,311.26,308.13,306.99,305,309.55,297.9,292.21,306.71,305.86,302.16,314.1,316.94,315.8,315.8,332.58,339.68,340.82,340.82,365.26,392.55,394.83,400.8,394.54,395.11,394.54,391.13,398.81,409.04,423.25,424.39,412.73,424.96,432.92,432.35,432.35,453.38,461.63,456.79,456.23,427.52,476.12,480.67,452.81,450.82,473,471.29,476.98,507.67,515.07,515.07,515.07,515.07,540.08,540.36,548.61,568.5,578.45,619.67,615.41,615.41,554.58,489.48,544.63,534.96,493.18,534.11,540.08,534.11,521.6,536.38,551.17,592.67,569.93,566.8,529.56,539.23,537.24,511.94,511.94,501.14,475.27,539.08,507.11,529.28,548.89,558.56,598.35,579.87,585.56,571.35,586.98,599.77,618.25,613.99,609.72,622.51,618.25,638.15,623.93,638.15,631.04,642.41,626.78,626.78,660.89,660.89,756.11,771.75,763.22,811.54,793.06,807.28,841.39,768.9,798.75,783.12,784.54,851.34,831.44,831.44,849.91,872.65,851.34,901.08,992.04,1024.73,1024.73,999.15,935.19,839.97,915.29,859.86,849.91,916.71,957.93,974.99,984.93,1030.42,1006.25,1004.83,881.18,967.88,1019.04,965.04,918.14,949.4,893.97,812.96,879.76,903.92,841.39,788.8,790.22,810.12,723.42,747.58,794.49,724.84,724.84,693.58,736.21,740.48,767.48,709.21,722,625.36,592.67,588.4,746.16,680.78,682.21,699.26,655.2,656.62,653.78,680.78,726.26,761.8,780.27,780.27,763.22,703.52,770.32,800.17,730.53,730.53,743.32,756.11,730.53,739.06,741.9,712.05,710.63,726.26,767.48,766.06,766.06,764.64,737.64,707.79,706.37,720.58,717.74,741.9,778.85,785.96,811.54,811.54,811.54,767.48,774.59,763.22,784.54,784.54,784.54,773.17,763.22,744.74,744.74,712.05,659.47,659.47,596.93,612.56,619.67,601.19,635.3,609.72,612.56,605.46,631.04,687.89,659.47,639.57,650.94,623.93,619.67,572.77,536.38,539.8,565.38,585.56,591.25,585.56,559.41,540.93,553.44,559.69,520.47,504.55,538.37,485.22,486.92,509.1,544.91,549.18,555.71,571.35,536.67,527.29,531.55,518.48,531.27,500,498.86,488.06],"어플라이드 머티어리얼즈":[null,100,99.78,100.31,100.22,101.54,101.2,101.2,102.52,101.2,100.46,99.26,99.26,98.25,99.17,98.74,98.55,100.83,101.91,102.95,102.46,103.94,103.94,102.43,103.63,103.81,104.09,103.81,104.68,105.88,104.52,107.78,105.63,105.35,107.75,107.47,108.61,108.21,109.32,109.5,108.92,108.64,109.07,108.37,109.17,108.21,109.72,109.72,112.52,112.3,111.23,111.66,112.06,111.41,113.35,112.24,113.41,113.38,113.72,114.4,114.98,117.26,118.24,117.72,119.72,120.12,120.82,121.72,118.67,119.41,119.5,119.87,119.53,119.41,119.56,119.62,119.66,119.62,119.96,118.06,118.67,119.75,119.53,117.5,116.18,115.41,115.41,116.95,117.04,120.73,122.7,122.39,124.39,125.47,125.22,127.13,124.92,128.27,128.3,127.81,128.02,128.67,127.78,129.31,131.87,133.74,133.62,136.33,138.63,131.53,135.07,135.59,137.59,138.14,137.28,138.48,139.96,139.96,140.14,141.13,141.49,143.96,143.71,143.25,145.37,145.89,137.62,136.39,137.96,135.28,132.76,132.61,136.24,133.37,134.17,133.31,135.62,133.04,128.85,131.31,127.47,127.07,126.15,126.15,129.56,129.53,133.93,135.99,139.65,139.28,139.34,141.86,141.96,143.4,145.12,145.34,143.99,143.89,142.73,145.96,141.62,139.19,136.3,135.65,131.44,131.34,131.71,135.22,135.04,134.76,129.28,132.51,134.67,134.97,136.76,132.64,136.27,133.22,136.73,135.4,134.48,133.22,134.2,135.4,139.86,138.79,138.73,138.73,136.82,137.59,139.1,136.42,140.2,140.42,141.86,144.72,145,147.8,148.45,145.43,145.03,146.94,142.51,141.25,150.23,155.71,160.23,160.2,159.46,158.72,158.2,161.18,162.07,161.77,163.73,163.98,165.92,169.3,169.58,170.22,170.19,172.53,173.39,173.42,170.1,172.04,174.38,171.95,173.58,171.36,173.05,173.95,173.27,173.7,175.08,170.66,173.36,175.42,173.55,171.55,177.91,173.76,177.24,180.87,177.42,177.42,178.13,175.15,176.35,162.75,162.32,159.67,153.09,154.04,156.91,160.87,158.2,158.78,155.24,156.14,157.83,161.61,164.26,162.9,163.92,159.61,160.14,160.14,157.03,158.97,159.09,157.24,163.15,166.04,166.99,167.95,172.01,168.75,163.95,163.64,164.41,164.41,167.64,176.38,176.56,176.56,176.75,177.76,174.96,171.52,175.7,170.19,164.2,164.96,163.89,155.89,148.6,154.57,149.77,140.73,147.89,152.26,152.41,159.83,166.07,169.27,169.27,174.28,172.65,172.47,175.36,180.9,177.3,177.15,175.55,178.5,177.27,184.53,182.77,182.62,189.51,187.54,183.61,185.27,185.42,182.84,179.94,182.19,186.96,181.36,170.35,179.85,170.53,166.29,171.06,171.06,162.69,166.04,170.9,166.99,161,163.09,168.56,169.02,173.58,172.47,174.93,177.98,168.35,157.46,157.15,154.35,149.86,151.15,155.31,151.95,152.78,156.6,155.43,155.98,161.67,161.77,164.41,166.5,170.81,168.69,169.98,166.38,169.7,165.98,152.29,153.8,154.57,154.84,156.17,156.41,156.41,160.01,158.69,156.2,160.69,160.84,162.75,161.58,157.64,157.34,153.46,156.44,156.81,152.85,151.68,148.63,149.34,149.43,150.69,147.52,143.68,143.56,139.19,139.31,142.08,140.51,137.8,137.8,139.77,141.89,143.09,143.77,139.03,140.51,141.89,142.45,145.49,148.51,143.56,143.83,142.82,141.22,141.37,145.09,148.57,147.37,149.58,147.55,147.99,150.23,152.2,152.66,154.35,151.22,148.05,148.42,148.82,146.14,145.89,134.64,133.9,134.6,132.24,131.62,131.44,134.57,133.5,132.57,132.7,132.33,132.33,131.1,130.73,123.87,122.58,121.81,120.52,118.09,119.62,120.27,119.04,120.55,120.09,121.16,121.9,120.27,118.67,117.69,117.96,118.89,117.93,119.66,119.72,116.55,114.55,112.55,109.87,105.91,100.86,103.63,102.83,106.92,107.54,104.34,105.48,103.14,103.11,97.85,100.4,99.54,95.72,99.72,101.14,108.74,108.49,105.57,107.26,108.43,107.47,105.44,100.34,103.01,103.29,107.72,108.89,105.88,110.03,108.24,108.24,107.81,110.77,110.74,114.15,112.4,114.67,117.93,108.98,108.98,106.71,103.48,105.11,104.64,105.2,103.69,100.43,100.49,102.37,96.99,95.05,93.23,89.17,89.17,94.25,97.05,99.6,100.71,102.98,97.02,103.66,105.51,101.23,105.51,106.92,106.98,104.15,103.81,103.48,106.24,109.84,109.84,105.94,105.54,116.33,120.55,119.04,117.5,121.81,120.21,120.92,119.66,120.33,123.9,122.79,122.36,122.73,125.16,125.65,125.22,120.27,120.27,120.89,119.96,119.44,121.29,121.99,121.75,119.29,117.93,118.61,120.21,119.75,117.1,115.56,116.09,118.46,119.07,118.73,119.75,124.24,123.04,124.18,121.72,127.13,122.61,121.19,121.9,119.75,118.46,121.99,126.51,126.08,130.51,131.1,132.39,132.02,129.22,129.71,130.64,132.24,131.37,134.48,135,135.19,135.19,134.7,134.82,136.76,136.73,137.37,136.08,135.56,133.44,134.42,135.22,132.61,129.34,127.9,125.93,125.5,120.24,123.07,127.65,128.15,131.34,124.12,126.95,124.55,122.85,121.5,121.5,119.99,121.1,122.27,119.01,119.29,124.33,124.85,127.28,127.68,132.7,134.57,127.65,128.11,126.82,124.58,130.14,130.82,132.91,132.14,130.21,129.13,134.05,137.47,138.14,140.51,137.37,137.4,137.4,135.28,133.65,135.25,137.56,139.28,143.06,142.36,141.53,142.17,148.17,147.06,156.04,156.97,160.38,156.32,156.08,155.86,156.04,151.86,149.09,146.26,139.83,142.51,143.59,147.22,145.03,142.91,147.83,143.68,145.06,143.43,144.88,143.74,144.05,144.66,138.79,140.3,139.99,141.19,145.52,147.71,147.71,146.45,152.29,154.88,154.11,155.83,154.38,158.6,157.64,157.95,156.63,157.49,160.23,158.97,156.75,159.21,157.37,159.74,160.41,152.05,153.49,153.86,152.14,152.69,156.51,155.8,151.68,156.38,156.91,159.18,159.77,162.75,158.6,160.38,158.97,161.92,159.89,155.43,169.39,171.39,175.18,170.78,169.82,166.9,170.59,171.45,171.89,171.7,172.07,172.35,174.07,173.55,175.7,175.21,190.9,191.79,187.45,183.48,173.61,172.07,179.27,177.08,179.3,179.3,178.1,174.41,170.22,172.53,171.76,174.1,174.1,174.16,181.61,185.67,184.16,184.44,186.99,185.73,186.62,190.13,187.88,189.17,189.17,188.59,188.16,187.42,187.76,191.33,188.28,184.22,189.54,189.42,190.62,189.08,190.13,191.79,190.5,194.43,193.33,193.33,194.4,196.52,196.52,190.71,181.64,185.14,184,185.33,178.38,183.7,193.82,196.25,194.37,189.82,193.54,198.25,201.08,207.23,205.63,205.63,200.43,207.35,204.24,197.69,187.88,181.05,183.97,175.33,178.78,185.05,178.53,186.16,181.88,177.76,160.17,172.78,161.46,138.76,156.54,124.67,137.99,120.52,123.62,116.86,123.56,138.85,137.59,151.34,138.57,145.49,140.94,133.19,133.01,130.05,141.96,146.29,158.29,152.54,152.54,153.43,161.4,154.94,160.66,163.64,155.74,148.66,160.29,156.57,159.15,156.97,155.09,167.15,152.81,144.23,146.35,150.26,155.34,157.64,165.52,166.13,160.97,158.38,167.43,160.07,167.21,170.62,174.96,169.24,167.3,167.3,169.61,173.49,168.16,172.81,171.3,171.61,177.82,178.81,185.14,184.25,183.91,184.13,170.44,173.95,175.48,180.07,184.56,185.73,187.48,188.47,187.14,184.47,184.5,179.58,181.67,185.94,183.57,187.63,187.63,195.2,191.26,193.08,195.29,192.53,189.2,192.37,191.02,191.76,191.63,196.03,196.28,197.54,195.72,186.47,193.82,191.63,194.56,198.15,197.88,199.97,199.48,199.54,195.66,195.54,200.68,198.28,204.55,200.15,208,205.91,204.34,202.61,196.22,191.54,196.06,197.02,196.12,190.8,194,189.48,190.37,200.18,189.05,187.51,187.51,171.12,169.79,169.55,169.18,173.67,175.95,173.7,173.3,172.72,176.31,178.07,176.1,177.76,179.11,182.59,183.48,182.87,186.56,179.05,186.4,185.79,188,192.56,194.68,198.95,198.98,196.8,195.36,193.79,190.86,191.51,191.05,189.79,187.48,183.05,180.96,176.31,183.02,182.19,185.57,190.19,199.51,215.16,216.95,219.32,213.44,218.89,214.7,223.96,229.1,228.76,232.88,237.62,235.99,247.62,255.15,249.58,249.58,254.26,253.71,259.21,262.35,264.84,273.27,274.19,276.07,270.13,270.35,271.61,272.22,272.13,272.38,269.15,264.81,265.8,263.43,258.47,262.47,262.47,261.06,259.21,267.55,265.46,267.21,275.61,279.39,290.86,293.94,301.32,307.63,301.6,325.44,317.26,317.26,335.96,331.71,332.11,327.07,332.57,324.61,303.23,311.14,297.39,311.32,318.64,307.2,317.56,309.78,326.64,324.15,325.68,347.59,358.97,358.97,364.04,355.92,348.91,367.46,354.44,357.24,377.76,350.45,363.55,376.04,361.43,355.09,332.94,348.97,325.07,351.34,346.6,360.47,351.55,353.37,364.5,368.81,351.52,353.31,367.06,357.98,372.5,368.26,395.69,386.68,389.91,410.95,435.31,435.31,440.02,429.22,427.99,428.64,427.28,415.26,415.56,412.61,413.44,411.35,402.61,395.54,415.41,405.26,414.83,422.33,420.73,417.38,416.46,408.21,408.64,395.94,400.77,405.2,408.95,383.54,380.04,353.37,368.87,383.97,380.1,374.68,383.88,400.83,395.76,413.96,422.95,421.1,423.93,424.88,424.88,425.13,427.59,419.5,430.18,427.47,417.9,414.18,421.9,420.86,427.65,426.45,421.35,422.39,403.66,409.26,410.46,416.79,425.28,418.92,433.68,436.54,438.02,424.33,424.98,424.98,420.73,414.86,407.66,414.95,420.79,419.22,417.26,409.72,394.28,395.63,405.94,424.48,421.96,425.81,425.96,414.95,422.05,422.95,430.42,436.82,437.28,439.13,437.62,438.79,436.79,424.67,414.7,397.48,399.57,405.08,396.19,391.79,397.42,391.26,404.46,404.31,408.55,407.54,420.02,418.49,415.66,410.52,413.57,417.81,417.81,419.84,410.83,415.26,420.92,428.91,431.07,434.42,443.22,433.1,416.89,415.81,424.79,434.05,436.54,439.06,408.77,394.56,395.97,397.2,385.11,393.94,389.17,393.36,388.25,392.19,389.91,394.37,406.24,404.77,409.97,414.03,412.12,410.15,418.12,417.59,406.03,406.52,418.39,420.33,429.13,434.36,439.1,461.8,471.52,470.5,480.74,462.63,473.39,482.37,480.68,485.57,479.79,488.28,461.49,453.86,458.07,458.35,458.35,440.76,465.15,452.75,466.53,450.6,448.57,453.34,482.59,483.82,469.55,469.79,452.48,454.41,472.65,451.25,449.55,446.05,465.76,468.53,478.28,478.28,500.52,491.05,495.17,485.94,484.04,491.94,487.11,472.9,480.9,463.89,460.14,468.93,490.77,483.48,513.69,513.69,468.66,440.08,428.02,415.44,428.45,409.07,417.04,400.34,407.41,425.04,426.36,432.97,419.9,417.01,418.73,426.79,443.56,429.93,407.54,405.6,430.14,433.59,419.78,410.18,410.18,400.68,393.29,410.4,417.47,412.8,398.68,409.66,401.85,386.77,366.72,381.88,395.63,384.4,380.31,369.52,382.68,401.35,406,415.69,412.8,416.73,404.24,426.3,421.59,423.44,435.07,417.72,405.41,391.91,398.15,374.38,367.06,376.5,368.99,357.55,352.38,359.46,348.69,348.69,353.34,360.07,362.63,355.86,346.97,352.11,335.04,334.7,352.6,339.43,347.49,350.05,365.46,349.03,346.05,325.28,329.68,319.66,328.39,344.08,339.83,359.4,342.48,340.63,327.47,338.14,327.87,333.84,353.95,367.52,367.52,360.78,352.08,360.9,353.61,353.74,355.8,345.92,329.87,313.38,296.28,297.2,299.66,275.58,276.31,276.31,292.74,288.96,286.93,299.48,300.25,292.28,282.81,279.85,265.36,265.36,264.53,266.26,279.14,280.5,272.59,272.93,274.01,281.97,290.59,286.5,302.15,314.46,319.41,312.73,310.67,304.24,318.24,323.47,325.99,327.28,322.95,335.31,341.62,337.19,331.68,306.55,323.13,324.61,339.53,337.68,333.71,326.05,333.04,321.84,310.09,313.53,312.15,322.98,303.91,296.95,290.74,289.36,282.41,280.65,280.65,277.73,282.81,288.5,296.86,296.22,278.04,278.81,273.52,273.36,275.98,271.06,267.89,261.58,259.27,255.12,258.84,264.53,259.67,252.01,265.3,275.02,274.44,271.06,254.08,243.59,234.7,233.81,244.29,230.14,228.88,231.41,237.65,241.96,253.52,261.27,269.24,271.12,266.2,275.98,271.58,276.19,269.95,265.46,282.07,292.34,299.78,290.31,322.33,339.99,331.01,339.77,320.58,321.29,322.05,323.41,329.25,331.19,331.19,325.5,318.27,317.59,337.13,329.16,328.24,327.38,322.09,326.39,334.08,330.18,336.42,344.11,337.25,321.62,322.15,319.87,318.36,325.75,300.22,299.05,299.05,293.26,289.85,298.8,299.54,299.54,297.54,305.48,301.2,320.73,327.56,332.33,338.54,338.97,338.27,338.27,336.54,337.43,326.55,337.28,351.15,347.55,350.51,355.52,346.05,332.82,342.94,366.07,382.22,369.06,362.01,370.72,356.66,357.06,353.03,358.44,364.32,367.46,354.94,355.09,355.09,342.29,339.62,347.31,342.39,344.72,357.27,360.69,364.35,365.92,364.63,357.95,364.96,360.01,351.86,356.32,370.16,364.44,377.82,377.11,381.54,370.35,365.61,377.67,367.67,365.64,358.04,368.66,375.61,377.82,376.25,369.49,360.87,352.05,352.05,358.35,357.98,348.08,349.03,347.28,343.86,342.26,339.4,351.86,349,349.46,340.23,339.31,343.53,347.68,347.43,345,348.48,345.89,357,356.04,350.17,355,355.15,357.09,372.53,371.95,386.65,399.63,390.5,389.26,382.93,374.44,401.32,418.52,418.52,420.09,410.03,414.73,414.12,411.35,412,415.29,418.95,418.7,430.67,436.14,434.24,430.98,427.35,427.35,426.08,420.39,427.31,418.55,430.02,450.78,443.03,443.65,444.6,447.46,447.46,437.59,431.81,429.31,432.36,423.13,427.22,438.79,439.06,447.55,444.51,436.11,412.3,419.56,425.56,430.82,427.62,449.52,467.33,466.29,469.49,453.18,454.66,448.05,462.57,455.28,446.51,444.82,427.04,436.45,430.88,425.25,423.22,438.82,457.61,454.78,455.24,438.39,444.05,447.31,461.33,464.32,469.89,473.67,473.67,472.5,471.18,455.95,453.8,451.28,442.85,444.72,444.69,425.25,431.47,423.59,421.32,415.84,418.86,420.15,412.43,415.44,425.16,425.87,429.13,420.55,428.48,428.42,431.53,431.1,434.94,437.34,446.02,434.14,433.71,439,435.1,413.5,412.55,412.89,414.95,400.22,402.46,403.88,403.05,407.11,416.15,426.05,429.87,431.74,435.99,443.65,440.39,463.49,460.6,473.95,477.91,476.19,457.06,469.3,459.09,459.8,459.8,462.44,463.89,455.43,459.43,460.72,466.29,456.08,449.55,445.09,456.44,454.38,477.21,483.61,482.9,497.51,498.15,493.26,499.32,482.68,496.43,498.46,498.46,505.32,505.11,501.75,498.52,474.84,465.86,459.27,458.32,466.2,464.56,460.81,467.39,465.24,465.24,472.96,471.76,493.2,516.58,517.69,513.84,535.65,531.01,513.38,518.24,511.35,505.38,513.6,517.32,526.27,518.92,525.68,534.88,571.64,570.72,554.63,572.72,577.24,613.87,613.87,581.79,585.45,614.36,606.46,626.12,623.99,607.63,620.18,646.72,644.39,637.93,652.63,653.98,632.3,619.41,630.39,616.92,617.5,611.04,617.44,619.32,630.76,648.42,646.72,641.22,635.71,639.8,634.36,634.36,641.93,633.99,637.9,625.62,639.34,643,647.22,643.65,655.12,639.37,632.67,644.36,614.86,597.72,583.73,582.77,594.4,603.08,607.51,625.59,631.37,611.04,596.71,608.77,627.78,642.45,637.71,637.83,634.67,645.12,635.59,645.4,668.99,658.35,652.35,676.56,676.1,671.02,670.41,679.45,679.45,680.78,673.79,666.07,661.58,658.91,652.78,687.08,682.1,682.04,701.81,707.38,731.01,730.7,729.1,747.03,762.32,762.32,738.2,724.12,706.98,720.61,714.15,715.26,725.9,730.27,740.88,748.42,748.42,746.2,757.58,773.52,784.28,742.11,748.69,755.31,756.2,676.93,669.49,646.75,687.39,675.64,635.28,622.33,635.1,632.33,605.17,652.72,603.81,559.24,559.49,563.86,549.09,586.13,588.07,593.94,617.66,620.21,651.58,639.5,648.85,634.14,643.25,615.81,623.41,603.6,602.18,593.33,593.6,606.77,606.77,564.04,561,554.41,537.53,546.14,547.68,571.95,563.55,579.73,576.99,580.1,572.56,605.08,591.08,596.86,605.29,606.92,644.76,630.33,621.5,606.58,618.73,613.93,621.26,615.6,617.9,630.76,627.38,630.76,657.92,587.57,567.79,563.64,573.24,567.39,562.9,561.98,565.21,573.73,570.1,584.8,569.98,558.54,564.07,559.27,573.61,576.81,597.02,590.68,580.01,574.01,562.26,572.13,519.47,525.16,520.79,524.42,540.6,537.93,536.91,532.76,526.98,526.98,537.4,563.73,563.4,557.24,529.16,532.21,528.64,517.29,526.39,520.09,520.92,521.1,523.96,508.92,496.59,503.2,515.1,517.9,517.9,515.38,513.17,503.35,500.25,504.06,523.1,545.92,546.97,544.42,544.42,527.99,525.56,534.14,548.69,573.61,590.74,590.74,593.26,601.38,586.59,574.44,536.97,531.68,539.16,558.97,554.75,549.98,549.25,555.74,562.29,553.68,564.93,563.52,556.41,566.81,520.46,520.46,529.07,535.4,541.4,529.01,518.52,509.2,518.33,481.82,486.22,467.95,470.22,477.76,466.13,478.87,461.37,452.14,458.51,461.24,478.81,478.19,472.19,475.12,474.87,467.92,476.62,472.59,463.49,454.26,446.2,446.39,448.05,454.48,416.83,390.5,408.64,396.68,460.57,425.22,445.83,444.57,447.4,425.07,422.82,422.82,416.98,425.41,441.65,461.92,466.16,463.83,460.01,463.58,458.2,477.08,475.58,470.72,479.27,479.85,478.65,516.73,532.24,535.65,537.53,509.29,510.43,509.78,499.02,493.76,484.5,484.5,497.79,497.05,490.56,482.16,483.76,497.51,498.09,505.04,512.89,522.27,534.51,531.5,538.3,524.73,543.06,535.5,531.65,531.65,521.26,528.94,554.23,563.12,564.5,563.55,563.12,565.24,584.47,587.67,587.67,586.83,599.78,601.02,609.14,608.83,606.28,613.01,599.23,592.19,585.79,592.46,575.64,575.24,578.65,571.18,585.27,579.54,582.56,553.86,553.65,562.35,551.06,547.95,563.37,568.66,567.15,579.67,584.53,579.02,497.57,503.01,498.98,495.11,491.66,499.82,498.28,506.03,505.66,508.37,494.49,494.49,484.68,480.62,486.74,500.62,498.46,502.92,502.68,523.38,516.15,525.78,533.8,547.92,583.7,584.74,616.79,617.87,619.62,613.96,627.25,630.42,629.78,669.76,687.76,669.12,688.74,650.75,669.06,677.64,645.8,675.12,671.15,700.03,700.46,692.06,701.72,695.17,678.44,702.77,703.63,711.57,700.22,725.16,715.32,717.01,731.19,708.06,740.97,718.33,707.69,723.1,703.38,709.72,686.65,695.2,703.51,692.46,723.25,677.42,689.05,710.27,745.8,768.9,768.9,775.92,783.61,816.15,826.3,828.79,824.36,824.85,821.72,846.35,830.85,797.32,803.66,796.19,763.67,779.76,788.71,796.71,800.46,802.15,802.15,805.6,809.14,799.66,790.5,827.04,874.56,910.52,898.8,866.32,926.42,945.06,937.77,928.61,981.48,1005.88,1005.88,978.87,1000.43,980.59,991.63,982.65,1023.41,1035.84,1049.95,991.45,1010.15,980.22,915.41,935.07,992.03,1016.83,1012.21,1045.46,1010.12,1091.69,1091.69,1104.68,1135.96,1137.59,1154.66,1149.03,1162.5,1214.86,1155.71,1145.19,1144.82,1080.65,1100.46,1065.92,998.89,1042.57,1063.92,1079.88,1037.43,1050.54,1064.84,1084.16,1074.96,1098.77,1098.31,1112.86,1150.38,1136.08,1041.37,1037.13,993.91,1051.34,1088.28,1071.89,1071.89,1084.65,1089.85,1186.47,1223.65,1228.82,1217.26,1216.98,1212.73,1199.32,1220.98,1204.61,1212.95,1241.1,1242.42,1282.81,1245.34,1172.29,1176.84,1213.44,1196.8,1203.88,1263.67,1318.43,1263.12,1339.4,1364.56,1326.36,1343,1355.15,1343.03,1272.13,1251.65,1312.98,1314.55,1329.31,1329.31,1399.23,1378.81,1383.21,1384.37,1409.32,1507.38,1540.36,1543.22,1393.45,1513.9,1535.56,1528.79,1699.91,1744.85,1801.85,1747.86,1823.81,1898.22,1898.22,1969.18,1802.15,1811.66,2054.75,1928.15,2136.7,2223.93,2002.18,1854.94,1854.94,1823.41,1705.63,1754.84,1810.7,1853.28,1769.89,1832.36,1782.31,1725.41,1629.22,1617.04,1736.54,1703.85,1731.16,1649.49,1589.94,1465.58,1342.51,1543.43,1561.58,1594,1681.39,1643.31,1622.52,1658.38,1606.03,1616.76,1686.1,1644.23,1560.07,1646.6,1582.07,1526.21,1526.33,1514.36,1489.36,1476.59,1475.73,1483.73,1420.09,1410,1359.12,1348.69,1340.85,1398.68,1398.68,1454.29,1442.17,1396.52,1404.15,1304.86,1295.51,1277.7,1283.91,1367.49,1427.99,1453.28,1459.18,1458.78,1491.85,1497.26,1574.93,1572.99,1628.11,1661.15,1668.04,1631.1,1601.51,1567.43,1559.61,1530.39,1427.99,1373.82,1322.7,1258.97,1270.72,1245.71,1257.89,1155.28,1160.38,1192.22,1217.87,1279.61,1297.02,1199.91,1152.05,1174.78,1136.27,982.01,1023.44,1139.8,1145.89,1215.26,1171.79,1139.65,1077.36,1074.22,1083.67,1042.54,930.88,1066.96,995.88,957.18,957.18,990.59,1020.09,1062.93,1018.86,1058.38,989.23,959.89,973.18,1002.71,913.26,953.15,914.4,892.43],"테슬라":[null,100,100.12,103.11,102.57,102.94,105.36,105.36,108.42,108.52,106.02,105.53,105.53,107.16,112.1,111.98,113.1,114.22,113.52,113.45,113.38,117.41,117.41,116.34,117.71,120.38,120.86,122.93,125.74,125.67,124.7,124.92,123.77,124.42,123.09,124.23,124.12,127.3,127.16,129.43,132.94,132.96,138.57,138.76,138.16,132.82,134.44,134.44,136.99,135.07,126.42,126.92,121.6,123.46,123.47,123.7,124.24,124.06,122.77,121.92,120.94,120.35,121.57,127.41,126.29,129.41,129.14,129.35,123.8,125.94,125.82,129.96,133.45,137.02,136.98,137.25,137.44,147.42,149.98,145.69,147.51,149.41,154.27,152.46,146.59,150.13,150.13,148.87,148.28,150.88,149.4,150.92,152.12,154.97,153.18,152.42,155.1,159.43,157.48,153.6,145.91,152.28,151.71,158.65,160.61,159.56,160.41,156,156.56,151.17,154.61,153.5,153.27,150.06,153.2,156.47,160.57,160.57,165.49,168.41,168.09,167.84,171.52,174.26,177.61,182.73,176.46,177.3,185.66,187.99,185.36,183.42,182.63,183.83,185.89,188.95,189.37,186.42,178.96,183.34,178.16,178.58,174.14,174.14,161.53,152.52,154.68,156.08,161.6,162.73,159.72,161.87,157.82,162.1,160.63,162.93,162.18,169.15,167.71,169.81,165.17,165.47,159.75,157.82,160.94,171.41,176.26,175.4,180.36,179.53,175.51,176.73,179.66,178.94,179.22,173.8,171.59,166.85,168.58,174.22,174.3,171.89,170.7,171.54,174.42,175.76,175.51,175.51,172.65,170.15,173.15,169.59,179.61,179.14,180.86,186.5,187.57,190.13,185.24,184.66,180.99,173.39,170.37,170.5,168.39,167.71,168.45,168.67,171.93,175.32,175.48,176.25,169.36,175.61,175.12,175.65,175.6,173.14,175.69,177.61,173.74,170.43,166.44,166.6,160.92,161.08,158.46,158.07,163.73,158.57,147.79,151.16,149.53,151.14,150.32,149.63,149.63,155.76,152.45,153.74,154.33,155.59,152.47,156.95,154.38,154.38,155.83,156.46,156.82,151.88,152.53,151.38,150.72,149.98,154.7,153.71,155.63,162.43,168.42,167.43,166.87,169.61,167.35,163.51,162.47,163.79,160.6,160.6,156.69,153.9,155.74,153.76,158.29,156.67,155.38,156.34,166.14,164.79,165.34,166.9,166.04,166.04,167.94,171.45,170.17,172.86,173.62,174.23,170.82,166.74,169.32,172.62,170.78,174.98,172.48,169.76,164.52,164.93,170.38,155.68,153.3,155.92,159.84,159.17,164.98,165.68,165.68,165.33,164.6,170.96,173.86,176.51,173.34,169.42,163.43,165.5,164.63,162.08,164.11,162.53,161.57,170.63,168.82,161.31,160.8,158.7,154.85,153.37,156.32,152.65,148.92,150.22,137.87,127.31,131.43,131.43,124.69,132.12,141.71,150.98,147.81,143.05,150.48,148.61,145.23,148.32,143.81,142.08,144.87,148.19,143.34,139.94,139.99,138.62,140.98,145.23,145.14,148.12,148.72,140.48,145.24,149.52,149.13,151.54,150.63,148.68,144.19,140.34,141.48,140.52,136.71,140.5,135.81,137.82,137.22,137.71,137.71,140.14,144.07,140.61,144.12,146.55,143.78,157.79,156.1,156.88,164.01,169.28,170.27,176.66,176.88,183.13,174.11,178.88,171.62,164.76,164.46,168.9,170.13,172.81,169.37,165.47,153.52,153.52,152.68,152.55,157.3,159.25,157.52,156.41,157.47,153.14,159.36,159.93,158.15,154.86,149.74,146.89,152.47,151.44,146.76,143.3,147.24,148.57,172.62,171.94,168.89,187.45,182.89,174.06,175.56,176.01,171.68,167.26,165.66,150.87,152.32,158.97,158.84,158.08,159.43,157.67,154.01,150.63,149.71,148.98,148.98,142.7,138.64,138.75,130,140.99,138,143.48,142.95,145.78,145.61,140.73,147.67,147.33,147.71,148,148.64,152.89,151.87,130.76,153.44,148.66,145.59,139.18,129.36,123.74,129.78,126.86,124.56,127.8,128.2,136.59,134.22,130.33,128.4,128.87,145.26,142.48,155.49,163.42,165.37,162.92,166.59,170.02,171.08,168.6,168.43,171.94,173.54,173.1,163.6,167.28,169.88,172.08,174.98,174.56,171.61,167.02,167.02,160.91,170.87,169.85,171.8,168.49,173.09,177.04,177.64,177.64,179.3,176.78,180.33,181.12,181.05,186.08,180.61,172.07,166.44,164.44,155.75,157.92,145.88,145.88,161.04,156.12,164.88,164.35,153.15,148.33,156.89,165.42,165.61,167.18,170.36,171.49,165.14,170.1,170.9,171.52,149.27,149.27,147.62,142.03,143.96,146.69,146.37,146.9,152.49,151.62,154.19,154.52,158.7,156.66,151.86,151.02,154.5,153.99,152.19,150.02,152.05,152.05,150.94,149.42,143.82,145.54,147.55,147.1,155.43,157.97,145.58,140.93,136.57,136.42,136.59,140.32,143.67,139.94,142.7,143.2,136.02,133.09,132.09,135.12,135.33,130.64,128.61,132.24,135.73,137.6,138.21,142.81,141.18,144.11,132.24,135.79,134.92,134.48,136.33,132.56,132.2,131.55,135,133.95,134.95,134.95,129.76,130.33,127.74,122.29,116.12,119.25,117.88,115.57,120.55,125.95,126.1,122.01,120.91,119.5,118.29,112.11,114.73,114.55,112.76,104.22,101.42,101.28,95.18,96.54,94.14,94.14,93.19,93.76,92.95,91.44,88.38,95.61,97.09,101.71,100.99,105.13,107.22,103.34,105.64,106.14,111.13,110.99,111.82,108.46,109.57,110.44,108.53,108.29,110.05,110.36,112.19,110.89,116.01,116.01,115.12,113.75,113.62,117.99,117.83,121.03,125.19,124.64,125.86,125.21,127.5,126.27,128.49,130.81,113,112.62,116.44,119.64,119.32,115.49,115.73,112.76,113.96,115.27,117.68,116.06,113.1,116.06,108.46,106.49,108.62,112.02,111.54,109.06,109.71,104.4,106.18,105.72,106.47,109.49,111.42,111.42,111.12,108.98,113.38,112.33,114.47,116.32,122.03,121.42,121.09,119.91,120.89,120.25,121.78,118.83,119.13,110.23,112.94,119.79,119.58,118.95,120.84,120.07,115.08,114.29,117.4,118.55,120.76,120.87,122.42,126.9,127.36,128.28,129.37,126.9,125.19,126.22,125.77,148,162.05,161.84,156.17,155.57,155.52,154.73,156.78,156.66,161.28,165.71,166.5,170.42,172.81,170.93,172.53,173.92,172.84,177.55,173.94,175.23,164.47,166.1,162.44,163.61,163.61,162.94,165.38,166.03,164.47,163.15,165.88,167.68,172.28,174.18,177.63,176.99,188.4,187.16,194.16,199.54,200.3,207.03,210.01,210.01,212.82,212.54,204.8,206.59,212.48,218.78,222.99,231.65,243.04,237.71,236.14,259.2,265.65,256.06,253.59,252.11,252.11,270.24,281.28,282.58,278.94,275.58,279.96,286.92,316.47,321.29,385.2,438.08,362.83,369.88,369.44,380.9,382.43,378.93,397.06,395.1,395.1,423.92,453.07,444.18,444.96,411.77,395.04,384.61,335.33,329.89,367.24,368.17,370.14,357.82,347.41,300.26,318.7,313.22,276.83,269.95,219.8,212.45,178.39,211.19,211.14,214.47,249.4,266.31,260.83,254.02,247.98,258.78,237.82,224.44,237.05,254.95,269.37,271.05,282.98,282.98,321.47,350.58,360.43,368.02,372.31,368.59,339.14,361.55,348.48,358.12,394.46,379.83,395.33,386.13,346.35,375.91,379.38,386.48,385.22,404.67,400.66,399.73,390.62,396.73,394.67,401.81,399.04,402.77,408.71,403.42,403.42,404.4,405.07,397.95,412.37,443.53,435.36,436.05,426.88,437.38,469.12,464.55,506.22,480.44,461.89,489.36,485.03,489.8,495.81,494.3,491.05,494.73,474.52,486.93,473.97,498.47,533.27,552.93,596.9,596.9,677.36,686.38,674.54,688.57,762.83,739.33,749.07,763.5,741.09,741.19,811.4,774.54,786.37,747.23,699.79,760.33,729.17,740.34,734.6,706.58,733.37,734.36,733.38,735.63,717.42,700.56,678.74,767.82,800.53,815.21,906.53,931.94,927.71,988.61,1012.39,994.72,999.23,1063.35,1105.61,1093.09,1230.48,1173.02,1104.67,1004.99,1032.94,1032.94,815.37,904.44,916.93,920.34,1036.15,1110.57,1090.82,1045.56,1091.78,1109.66,1047.53,939.21,957.55,1005.83,1040.05,1034.79,1059.34,1106.62,1024.96,1051.11,1022.22,1050.18,1051.71,1071.66,1092.15,1102.89,1139.07,1108.4,1085.66,1063.83,1041.88,1043.61,1051.39,1038.64,1037.78,1048.64,1002.57,1014.45,958.17,988.96,1046.72,1039.51,1081.76,1061.66,1040.2,1013.28,1030,1016.74,1008.69,1007.68,1090.45,1201.64,1232.83,1208.97,1288.58,1371.38,1417.35,1417.35,1446.39,1401.55,1443.92,1404.56,1465.21,1479.18,1584.67,1604.72,1492.62,1548.4,1506.22,1579.91,1563.66,1537.78,1619.59,1716.13,1604.67,1581.16,1595.09,1634.08,1634.08,1638.82,1644.5,1715.59,1742.48,1801.99,1815.18,1866.71,2015.01,2173,2003.04,2097.49,2109.76,2086.52,2040,2040,2085.41,2099.98,2086.5,2090.57,2174.92,2180.58,2133.83,2062.89,1959.43,2073.71,2155.14,2110.45,2098.84,2104.38,2132.01,2097.54,1987.31,2004.2,2015.21,2015.21,1966.07,1970.84,1944.24,1929.23,1764.28,1725.62,1832.24,1684.58,1667.98,1773.99,1695,1612.92,1534.5,1476.49,1390.19,1663.24,1649.61,1727.49,1713,1748.09,1671.39,1732.95,1612.82,1617.04,1654.4,1635.04,1556.3,1581.29,1527.75,1509.43,1569.51,1649.29,1634.03,1634.03,1706.38,1707.79,1656.8,1688.48,1671.74,1733.37,1882.36,1808.06,1824.41,1826.71,1764.61,1775.37,1837.42,1777.1,1801.08,1822.81,1740.18,1714.65,1671.69,1751.79,1691.19,1663.29,1656.72,1638.45,1660.25,1553.26,1524.03,1456.59,1411.65,1456.22,1424.34,1426.91,1391.33,1448.91,1434.34,1497.46,1493.14,1528.79,1557.73,1543.83,1543.83,1540.57,1494.2,1414.49,1479.21,1494.22,1490.42,1478.54,1506.54,1505.98,1525.24,1479.97,1493.58,1522.54,1539.11,1532.99,1540.1,1621.24,1678.65,1659.02,1700.63,1680.97,1678.35,1673.96,1676.38,1676.38,1628.67,1591.81,1611.96,1622.18,1693.17,1650.8,1613.36,1606.5,1590.75,1595.68,1630.94,1618.08,1603.19,1588.67,1623.83,1592.13,1597.56,1672.55,1696.87,1752.36,1752.53,1755.44,1764.61,1726.26,1762.46,1753.15,1747.79,1783.42,1770.88,1694.33,1643.81,1701.29,1662.97,1679.74,1744.04,1749.44,1756.14,1731.34,1757.91,1804.81,1816.68,1812.66,1808.46,1811.37,1811.37,1859.15,1861.5,1863.94,1818.04,1834.66,1838.34,1866.34,1869.2,1875.38,1802.98,1825.72,1856.73,1860.93,1912.17,1954.07,1920,1929.26,1914.86,1914.22,1929.8,1927.48,1932.81,1959.63,1939.58,1955.5,1989.53,2002.77,2020.64,2081.66,2148.53,2134.11,2137.88,2207.52,2246.23,2530.64,2514.77,2562.74,2659.49,2750.75,2984.32,2893.97,2997.33,3036.96,3017.66,2871.6,2527.29,2637.04,2626.08,2551.78,2502.32,2604.4,2689.05,2707.24,2807.69,2856.61,2738.48,2755.69,2755.69,2671.54,2807.52,2826.71,2703.84,2678.16,2506.22,2491.51,2597.04,2639.54,2478.64,2511.31,2386.32,2366.81,2409.97,2288.8,2302.76,2222.18,2317.47,2491.16,2634.7,2634.7,2701.22,2687.71,2682.08,2642.95,2609.46,2962.57,2838.63,2686.85,2629.02,2535.83,2612.77,2628.28,2731.54,2547.19,2591.76,2591.76,2544.59,2458.52,2460.05,2330.73,2296.41,2267.77,2314.71,2047.26,2089.86,2313,2299.5,2236.31,2200.45,2279.92,2240.46,2276.66,2301.35,2233.57,2123.56,2162.48,2277.72,2280.09,2163.93,2116.1,2116.1,2028.57,1886.61,1977.31,1999.78,2149.32,2134.35,2172.68,2072.42,2069.95,1986.72,2035.66,2121.02,2069.98,1963.92,1892.37,1980.07,2074.74,2152.2,2235.64,2274.58,2454.39,2467.06,2503.63,2495.53,2696.03,2715.12,2701.34,2660.87,2678.13,2828.41,2694.6,2582.25,2610.65,2532.2,2409.82,2437.03,2524.5,2432.22,2432.22,2479.85,2538.77,2412.96,2490.94,2481.73,2464.37,2164.11,2176.68,2166.8,2150.13,2229.59,2245.17,2352.26,2156.35,2137.51,1943.58,1975.5,1812.44,1797.62,1900.32,1788.66,1880.61,1752.7,1751.74,1639.34,1666.5,1551.09,1626.75,1747.57,1875.72,1875.72,1872.34,1828.16,1913.67,1737.25,1765.12,1769.62,1791.69,1775.69,1720.31,1598.13,1636.3,1726.01,1578.6,1605.71,1605.71,1755.91,1748.88,1741.35,1820.14,1814.31,1723.52,1692.6,1662.85,1683.52,1683.52,1726.5,1716.63,1811.52,1857.6,1735.96,1726.53,1755.94,1765.37,1778.36,1781.92,1818.83,1833.42,2012.74,2016.72,1988.49,1917.58,2035.8,2080.84,2201.22,2202.16,2226.68,2277.12,2286.29,2134.7,2151.39,2098.87,2180.53,2123.29,2222.55,2291.37,2270.95,2251.94,2243.59,2197.64,2147.61,2196.06,2200.82,2193.22,2134.11,2109.88,2057.14,2041.66,2053.14,2001.65,2001.65,2032.84,2101.59,2142.77,2219.96,2255.07,2164.03,2241.67,2250.11,2247.15,2289.52,2287,2228.26,2137.81,2039.58,2044.62,2095.96,2132.03,1986.84,1964.91,1795.64,1847.79,1783.87,1764.01,1652.45,1651.64,1603.78,1609.26,1642.45,1518.52,1624.9,1631.12,1644.82,1535.48,1588.52,1564.89,1647.64,1664.08,1667.42,1692.82,1685.56,1687.64,1592.52,1594.97,1536.89,1459.92,1417.11,1315.55,1412.81,1451.7,1414.51,1440.22,1384.66,1356.88,1334.81,1243.54,1258.65,1357.1,1357.1,1354.59,1355.03,1339.55,1442.29,1442.29,1443.48,1351.55,1332.07,1289.25,1284.8,1326.36,1243.17,1192.28,1161.54,1167.98,1112.87,1110.2,1020.79,1019.09,928.56,912.27,912.27,808.19,834.93,902.41,912.49,912.49,800.78,841.82,817.37,837.52,887.23,880.41,912.79,915.3,906.71,906.71,974.05,953.97,942.05,988.35,1064.87,1065.9,1069.9,1187.24,1317.84,1234.58,1283.17,1343.84,1394.66,1407.33,1442.74,1457.92,1491.11,1535.78,1458.52,1441.85,1550.08,1587.04,1496.67,1543.11,1543.11,1462.07,1487.93,1496.89,1458.44,1538.08,1523.85,1502.07,1414.14,1465.18,1435.7,1390.51,1348.21,1280.95,1284.8,1292.51,1357.55,1336.73,1363.99,1334.36,1357.47,1463.63,1416,1423.92,1410.51,1420.88,1401.48,1436.22,1446.59,1536.82,1442.81,1426.59,1374.29,1370.88,1370.88,1366.81,1383.7,1337.4,1377.1,1370.44,1385.55,1365.33,1337.77,1207.39,1222.88,1204.13,1190.21,1138.95,1186.65,1217.17,1198.8,1187.54,1189.76,1194.13,1259.77,1272.58,1253.02,1248.51,1274.73,1244.36,1232.28,1233.54,1287.92,1310.36,1334.44,1399.11,1376.14,1354.88,1366.51,1430.96,1430.96,1490.15,1510.67,1537.26,1585.04,1612.01,1639.41,1663.56,1739.79,1810.46,1850.68,1916.46,1902.24,1895.65,1930.02,1930.02,2033.06,1922.02,1960.17,1900.83,1785.64,1853.5,1898.17,1907.5,1939.13,2072.84,2072.84,2092.55,2048.55,2032.92,1997.21,1998.54,2014.84,2058.62,2084.4,2151.07,2173,2157.59,1947.5,1926.17,1993.14,1965.13,1958.24,1894.24,1973.73,1981.06,1933.95,1882.39,1920.98,1880.54,1862.68,1849.72,1794.09,1817.42,1797.5,1776.09,1725.71,1671.19,1623.93,1596.3,1713.27,1727.42,1754.61,1704.08,1767.42,1769.12,1905.13,1903.06,1911.8,1814.98,1814.98,1900.02,1866.17,1862.98,1840.83,2026.62,1981.43,2009.73,2044.84,2032.62,1965.13,1974.17,1945.21,1894.17,1814.02,1829.65,1808.39,1781.57,1825.13,1853.57,1863.8,1826.24,1934.61,1926.39,1929.95,1923.58,1952.84,1948.17,1917.65,1860.24,1880.98,1887.87,1797.72,1630.52,1570.37,1571.04,1603.93,1573.56,1524.22,1535.63,1462,1487.78,1523.48,1618.67,1629.41,1624.3,1645.86,1645.34,1555.48,1590.08,1657.19,1758.68,1798.9,1730.38,1735.64,1745.27,1786.75,1734.97,1734.97,1744.16,1748.83,1827.65,1808.53,1778.46,1769.2,1745.12,1768.38,1773.2,1797.42,1806.31,1775.94,1755.72,1772.61,1859.72,1877.87,1867.35,1905.43,1830.76,1885.28,1870.76,1870.76,1900.91,1936.69,1875.5,1840.68,1840.24,1766.38,1762.53,1759.27,1781.2,1740.53,1732.97,1683.19,1621.49,1621.49,1629.04,1596.75,1569.56,1571.86,1546.74,1549.26,1539.56,1352.88,1357.47,1414.37,1419.26,1387.4,1399.03,1391.99,1341.25,1371.18,1389.55,1404.22,1433.92,1393.62,1363.18,1397.92,1484.89,1481.18,1481.18,1435.33,1442.81,1462.37,1422.07,1477.11,1479.55,1496.67,1495.48,1501.11,1393.7,1338.88,1307.77,1323.4,1298.88,1316.88,1315.18,1255.47,1203.76,1211.69,1287.47,1269.1,1301.25,1280.21,1265.47,1278.8,1316.14,1332.14,1302.21,1302.21,1297.99,1234.36,1247.32,1267.54,1221.54,1281.4,1310.29,1272.36,1293.4,1267.1,1196.21,1163.84,1151.54,1110.65,1089.31,1052.27,1071.76,1201.02,1260.65,1246.65,1437.48,1357.7,1333.33,1333.47,1342.21,1368.66,1317.18,1294.29,1273.91,1247.99,1273.32,1315.25,1288.88,1295.18,1314.58,1295.99,1382.29,1334.21,1287.03,1327.77,1327.77,1309.32,1305.18,1324.44,1319.18,1305.92,1294.66,1296.36,1318.14,1314.73,1287.4,1264.21,1313.32,1351.7,1318.66,1388.51,1369.4,1369.4,1345.03,1355.7,1352.51,1387.85,1454.66,1462.44,1465.85,1554.6,1713.12,1825.2,1825.2,1863.2,1873.72,1943.28,1950.17,1785.5,1838.83,1871.5,1900.54,1840.83,1846.24,1771.94,1863.13,1825.13,1600,1631.56,1628.23,1719.34,1649.12,1719.12,1606.45,1538.37,1473.26,1486.3,1420.51,1472.96,1481.55,1462.96,1539.56,1491.78,1586.3,1600.97,1649.86,1637.86,1653.93,1560.52,1632.08,1579.41,1549.78,1524.15,1528.08,1586.08,1586.08,1560.08,1625.34,1705.05,1561.04,1602.08,1675.42,1689.94,1702.38,1705.94,1679.93,1688.01,1683.05,1806.9,1764.9,1851.94,1883.57,1903.95,1883.2,1929.43,1938.1,1911.35,1844.68,1782.75,1852.54,1784.01,1811.2,1785.64,1768.75,1613.41,1623.49,1626.52,1639.56,1636.3,1634.9,1621.19,1614.67,1582.67,1929.58,1994.1,1944.61,1922.47,1907.87,1850.83,1844.39,1798.9,1862.61,2137.36,2199.44,2379.52,2592.72,2433.38,2446.34,2305.15,2375.82,2509.31,2563.09,2533.68,2515.98,2611.68,2508.2,2505.53,2465.97,2465.97,2556.87,2645.24,2603.24,2651.46,2737.1,2883.25,2887.48,2970.44,3146.6,3097.19,3231.49,3429.95,3554.69,3260.38,3231.05,3119.12,3189.79,3424.47,3424.47,3364.09,3197.64,3092.08,2991.56,2809.62,3040.45,3044.97,2921.33,2925.63,2925.63,2924.14,2987.63,2936.14,3172.16,3065.48,3159.42,3159.42,3141.41,3075.04,3054.82,3011.85,2942,2948.96,2882.36,2965.18,2997.19,2842.21,2905.4,2801.4,2772.88,2678.8,2598.13,2433.45,2492.79,2636.72,2635.98,2635.98,2623.17,2670.95,2625.31,2502.35,2448.49,2243.07,2154.18,2088.62,2170.33,2108.62,2015.21,2067.51,1951.58,1945.8,1645.64,1708.08,1837.79,1782.9,1851.8,1763.12,1669.05,1747.2,1750.16,1842.39,2062.25,2134.48,2015.36,2023.29,1952.32,1919.8,1988.69,2094.62,1979.95,1773.64,1728.16,1643.49,2016.4,1869.72,1869.06,1869.35,1882.39,1789.35,1788.01,1788.01,1685.27,1762.83,1857.43,1922.39,2110.85,2117.73,2163.29,2090.18,2078.03,2127.59,2076.1,2039.73,2046.18,2109.88,2209.44,2358.49,2474.71,2575.53,2539.53,2592.57,2534.13,2546.94,2478.79,2526.35,2513.75,2513.75,2688.21,2643.83,2655.17,2566.5,2538.57,2550.27,2459.75,2108.99,2186.33,2285.89,2415.6,2418.12,2363.89,2409.82,2438.12,2343.45,2385.67,2385.67,2386.49,2582.94,2522.12,2426.42,2413.3,2397.38,2353.15,2227.59,2338.26,2336.04,2336.04,2177.44,2206.11,2191.81,2295.45,2322.41,2347.52,2302.19,2382.86,2366.12,2441.97,2433.38,2460.2,2463.53,2261.59,2341.3,2411.9,2379.38,2363.38,2283.59,2241.81,2290.93,2286.93,2369.82,2387.3,2441.97,2511.46,2524.87,2514.05,2485.9,2448.71,2482.79,2439.45,2399.38,2371.3,2518.72,2567.53,2605.09,2589.76,2562.94,2473.23,2473.23,2439.82,2474.86,2507.75,2598.94,2566.05,2570.28,2576.35,2732.06,2933.03,3037.48,3123.27,3154.67,3087.93,3156.23,3216.53,3154.6,3280.09,3136.38,3262.38,3283.2,3294.38,3403.58,3229.79,3184.08,3357.57,3208.23,3249.72,3226.38,3063.04,3229.05,3179.71,3223.49,3176.08,3254.31,3314.46,3278.68,3251.79,3325.94,3212.9,3351.42,3411.65,3418.76,3260.16,3382.09,3469.58,3290.98,3422.91,3303.2,3181.79,3298.16,3256.61,3189.79,2977.85,2995.33,3029.19,2972.37,2992.67,2927.77,2897.11,3094.82,3106.82,3160.01,3160.01,3186.6,3186.38,3179.71,3309.35,3367.06,3370.54,3256.31,3297.72,3344.24,3310.46,3399.87,3520.99,3628.92,3461.36,3580.7,3564.62,3620.4,3596.92,3595.73,3595.73,3520.1,3404.91,3366.31,3331.42,3245.12,3345.87,3207.27,3195.79,3228.31,3296.53,3325.79,3312.76,3253.49,3248.83,3240.9,3240.9,3105.71,3196.01,3328.76,3326.53,3223.86,3192.01,3196.16,3085.78,3188.38,3124.67,3125.78,3007.63,2942.44,3045.41,3091.41,3149.86,3172.53,3089.56,3092.3,3092.3,3041.85,3046.97,3049.85,3050.67,2961.85,3032.59,3092,3026.67,2981.7,2987.7,2907.03,3007.11,3004.22,2938.89,2953.33,2957.48,3021.04,2926.14,2897.92,2930.22,2957.7,2909.63,2817.18,2725.76,2821.25,2837.4,2859.03,2756.51,2680.35,2631.83,2753.84,2824.29,2671.17,2671.17,2613.61,2567.9,2542.72,2560.27,2584.94,2610.65,2697.91,2903.48,2880.88,2967.7,2907.55,2862.51,2870.59,2768.43,2787.54,2805.1,2785.47,2761.62,2827.03,2895.11,2907.63,2884.36,2953.7,3050.45,3173.12,3296.46,3210.9,3298.46,3283.87,3127.86,3037.11,2993.56,3090.97,3095.34,3155.79,3155.79,3211.94,3262.09,3274.98,3228.23,3080.74,3138.97,3138.67,3099.78,2896.44,3029.41,2938.52,2826.73,2956.81,3010.74,3045.71,2997.63,2936.29,2966.74,2966.74,3000.52,2826.88,2781.84,2778.8,2812.81,3050.82,3115.71,3150.53,2914.59,2914.59,3109.56,2984.59,2919.11,3011.63,3020.59,2924.29,2934.81,2922.07,2896.88,2821.18,2737.69,2807.03,2770.58,2368.19,2318.86,2290.63,2277.45,2209.89,2287.89,2305.37,2385.9,2424.93,2381.97,2367.01,2434.05,2451.08,2465.38,2426.12,2518.35,2535.46,2513.46,2495.46,2601.02,2556.64,2687.98,2584.94,2594.57,2561.76,2628.35,2583.46,2725.69,2637.83,2644.65,2788.06,2622.94,2622.94,2727.25,2724.65,2693.17,2707.1,2659.17,2641.46,2652.58,2712.73,2698.43,2780.14,2806.81,2815.84,2799.69,2756.51,2647.91,2613.76,2628.35,2623.17,2745.25,2805.55,2819.99,2798.73,2777.91,2834.95,2800.36,2779.62,2719.84,2684.87,2627.69,2726.5,2768.36,2862.88,2774.8,2757.32,2901.03,3018.37,2994.37,2987.55,2961.7,2991.41,2952,2853.4,2545.98,2653.61,2800.51,2813.32,2895.25,2944.22,2890.66,2813.03,2815.77,2842.51,2773.54,2561.76,2855.4,2849.62,2815.99,2815.99,2963.11,3064.82,3144.3,3145.27,3146.53,3042,2726.95,2701.61,2585.46,2576.94,2586.57,2685.84,2712.58],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1873.26]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
