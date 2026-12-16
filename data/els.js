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
  "updatedAt": "2026-12-16T05:32:46.859Z",
  "checkedAt": "2026-12-16T05:32:46.859Z",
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
  "history": {"updatedAt":"2026-12-16T05:32:47.923Z","range":"10y","source":"Yahoo Finance (일별 종가)","dates":[20161215,20161216,20161219,20161220,20161221,20161222,20161223,20161226,20161227,20161228,20161229,20161230,20170102,20170103,20170104,20170105,20170106,20170109,20170110,20170111,20170112,20170113,20170116,20170117,20170118,20170119,20170120,20170123,20170124,20170125,20170126,20170127,20170130,20170131,20170201,20170202,20170203,20170206,20170207,20170208,20170209,20170210,20170213,20170214,20170215,20170216,20170217,20170220,20170221,20170222,20170223,20170224,20170227,20170228,20170301,20170302,20170303,20170306,20170307,20170308,20170309,20170310,20170313,20170314,20170315,20170316,20170317,20170320,20170321,20170322,20170323,20170324,20170327,20170328,20170329,20170330,20170331,20170403,20170404,20170405,20170406,20170407,20170410,20170411,20170412,20170413,20170414,20170417,20170418,20170419,20170420,20170421,20170424,20170425,20170426,20170427,20170428,20170501,20170502,20170503,20170504,20170505,20170508,20170509,20170510,20170511,20170512,20170515,20170516,20170517,20170518,20170519,20170522,20170523,20170524,20170525,20170526,20170529,20170530,20170531,20170601,20170602,20170605,20170606,20170607,20170608,20170609,20170612,20170613,20170614,20170615,20170616,20170619,20170620,20170621,20170622,20170623,20170626,20170627,20170628,20170629,20170630,20170703,20170704,20170705,20170706,20170707,20170710,20170711,20170712,20170713,20170714,20170717,20170718,20170719,20170720,20170721,20170724,20170725,20170726,20170727,20170728,20170731,20170801,20170802,20170803,20170804,20170807,20170808,20170809,20170810,20170811,20170814,20170815,20170816,20170817,20170818,20170821,20170822,20170823,20170824,20170825,20170828,20170829,20170830,20170831,20170901,20170904,20170905,20170906,20170907,20170908,20170911,20170912,20170913,20170914,20170915,20170918,20170919,20170920,20170921,20170922,20170925,20170926,20170927,20170928,20170929,20171002,20171003,20171004,20171005,20171006,20171009,20171010,20171011,20171012,20171013,20171016,20171017,20171018,20171019,20171020,20171023,20171024,20171025,20171026,20171027,20171030,20171031,20171101,20171102,20171103,20171106,20171107,20171108,20171109,20171110,20171113,20171114,20171115,20171116,20171117,20171120,20171121,20171122,20171123,20171124,20171127,20171128,20171129,20171130,20171201,20171204,20171205,20171206,20171207,20171208,20171211,20171212,20171213,20171214,20171215,20171218,20171219,20171220,20171221,20171222,20171225,20171226,20171227,20171228,20171229,20180102,20180103,20180104,20180105,20180108,20180109,20180110,20180111,20180112,20180115,20180116,20180117,20180118,20180119,20180122,20180123,20180124,20180125,20180126,20180129,20180130,20180131,20180201,20180202,20180205,20180206,20180207,20180208,20180209,20180212,20180213,20180214,20180215,20180216,20180219,20180220,20180221,20180222,20180223,20180226,20180227,20180228,20180301,20180302,20180305,20180306,20180307,20180308,20180309,20180312,20180313,20180314,20180315,20180316,20180319,20180320,20180321,20180322,20180323,20180326,20180327,20180328,20180329,20180330,20180402,20180403,20180404,20180405,20180406,20180409,20180410,20180411,20180412,20180413,20180416,20180417,20180418,20180419,20180420,20180423,20180424,20180425,20180426,20180427,20180430,20180501,20180502,20180503,20180504,20180507,20180508,20180509,20180510,20180511,20180514,20180515,20180516,20180517,20180518,20180521,20180522,20180523,20180524,20180525,20180528,20180529,20180530,20180531,20180601,20180604,20180605,20180606,20180607,20180608,20180611,20180612,20180613,20180614,20180615,20180618,20180619,20180620,20180621,20180622,20180625,20180626,20180627,20180628,20180629,20180702,20180703,20180704,20180705,20180706,20180709,20180710,20180711,20180712,20180713,20180716,20180717,20180718,20180719,20180720,20180723,20180724,20180725,20180726,20180727,20180730,20180731,20180801,20180802,20180803,20180806,20180807,20180808,20180809,20180810,20180813,20180814,20180815,20180816,20180817,20180820,20180821,20180822,20180823,20180824,20180827,20180828,20180829,20180830,20180831,20180903,20180904,20180905,20180906,20180907,20180910,20180911,20180912,20180913,20180914,20180917,20180918,20180919,20180920,20180921,20180924,20180925,20180926,20180927,20180928,20181001,20181002,20181003,20181004,20181005,20181008,20181009,20181010,20181011,20181012,20181015,20181016,20181017,20181018,20181019,20181022,20181023,20181024,20181025,20181026,20181029,20181030,20181031,20181101,20181102,20181105,20181106,20181107,20181108,20181109,20181112,20181113,20181114,20181115,20181116,20181119,20181120,20181121,20181122,20181123,20181126,20181127,20181128,20181129,20181130,20181203,20181204,20181205,20181206,20181207,20181210,20181211,20181212,20181213,20181214,20181217,20181218,20181219,20181220,20181221,20181224,20181225,20181226,20181227,20181228,20181231,20190102,20190103,20190104,20190107,20190108,20190109,20190110,20190111,20190114,20190115,20190116,20190117,20190118,20190121,20190122,20190123,20190124,20190125,20190128,20190129,20190130,20190131,20190201,20190204,20190205,20190206,20190207,20190208,20190211,20190212,20190213,20190214,20190215,20190218,20190219,20190220,20190221,20190222,20190225,20190226,20190227,20190228,20190301,20190304,20190305,20190306,20190307,20190308,20190311,20190312,20190313,20190314,20190315,20190318,20190319,20190320,20190321,20190322,20190325,20190326,20190327,20190328,20190329,20190401,20190402,20190403,20190404,20190405,20190408,20190409,20190410,20190411,20190412,20190415,20190416,20190417,20190418,20190419,20190422,20190423,20190424,20190425,20190426,20190429,20190430,20190501,20190502,20190503,20190506,20190507,20190508,20190509,20190510,20190513,20190514,20190515,20190516,20190517,20190520,20190521,20190522,20190523,20190524,20190527,20190528,20190529,20190530,20190531,20190603,20190604,20190605,20190606,20190607,20190610,20190611,20190612,20190613,20190614,20190617,20190618,20190619,20190620,20190621,20190624,20190625,20190626,20190627,20190628,20190701,20190702,20190703,20190704,20190705,20190708,20190709,20190710,20190711,20190712,20190715,20190716,20190717,20190718,20190719,20190722,20190723,20190724,20190725,20190726,20190729,20190730,20190731,20190801,20190802,20190805,20190806,20190807,20190808,20190809,20190812,20190813,20190814,20190815,20190816,20190819,20190820,20190821,20190822,20190823,20190826,20190827,20190828,20190829,20190830,20190902,20190903,20190904,20190905,20190906,20190909,20190910,20190911,20190912,20190913,20190916,20190917,20190918,20190919,20190920,20190923,20190924,20190925,20190926,20190927,20190930,20191001,20191002,20191003,20191004,20191007,20191008,20191009,20191010,20191011,20191014,20191015,20191016,20191017,20191018,20191021,20191022,20191023,20191024,20191025,20191028,20191029,20191030,20191031,20191101,20191104,20191105,20191106,20191107,20191108,20191111,20191112,20191113,20191114,20191115,20191118,20191119,20191120,20191121,20191122,20191125,20191126,20191127,20191128,20191129,20191202,20191203,20191204,20191205,20191206,20191209,20191210,20191211,20191212,20191213,20191216,20191217,20191218,20191219,20191220,20191223,20191224,20191225,20191226,20191227,20191230,20191231,20200102,20200103,20200106,20200107,20200108,20200109,20200110,20200113,20200114,20200115,20200116,20200117,20200120,20200121,20200122,20200123,20200124,20200127,20200128,20200129,20200130,20200131,20200203,20200204,20200205,20200206,20200207,20200210,20200211,20200212,20200213,20200214,20200217,20200218,20200219,20200220,20200221,20200224,20200225,20200226,20200227,20200228,20200302,20200303,20200304,20200305,20200306,20200309,20200310,20200311,20200312,20200313,20200316,20200317,20200318,20200319,20200320,20200323,20200324,20200325,20200326,20200327,20200330,20200331,20200401,20200402,20200403,20200406,20200407,20200408,20200409,20200410,20200413,20200414,20200415,20200416,20200417,20200420,20200421,20200422,20200423,20200424,20200427,20200428,20200429,20200430,20200501,20200504,20200505,20200506,20200507,20200508,20200511,20200512,20200513,20200514,20200515,20200518,20200519,20200520,20200521,20200522,20200525,20200526,20200527,20200528,20200529,20200601,20200602,20200603,20200604,20200605,20200608,20200609,20200610,20200611,20200612,20200615,20200616,20200617,20200618,20200619,20200622,20200623,20200624,20200625,20200626,20200629,20200630,20200701,20200702,20200703,20200706,20200707,20200708,20200709,20200710,20200713,20200714,20200715,20200716,20200717,20200720,20200721,20200722,20200723,20200724,20200727,20200728,20200729,20200730,20200731,20200803,20200804,20200805,20200806,20200807,20200810,20200811,20200812,20200813,20200814,20200817,20200818,20200819,20200820,20200821,20200824,20200825,20200826,20200827,20200828,20200831,20200901,20200902,20200903,20200904,20200907,20200908,20200909,20200910,20200911,20200914,20200915,20200916,20200917,20200918,20200921,20200922,20200923,20200924,20200925,20200928,20200929,20200930,20201001,20201002,20201005,20201006,20201007,20201008,20201009,20201012,20201013,20201014,20201015,20201016,20201019,20201020,20201021,20201022,20201023,20201026,20201027,20201028,20201029,20201030,20201102,20201103,20201104,20201105,20201106,20201109,20201110,20201111,20201112,20201113,20201116,20201117,20201118,20201119,20201120,20201123,20201124,20201125,20201126,20201127,20201130,20201201,20201202,20201203,20201204,20201207,20201208,20201209,20201210,20201211,20201214,20201215,20201216,20201217,20201218,20201221,20201222,20201223,20201224,20201225,20201228,20201229,20201230,20201231,20210104,20210105,20210106,20210107,20210108,20210111,20210112,20210113,20210114,20210115,20210118,20210119,20210120,20210121,20210122,20210125,20210126,20210127,20210128,20210129,20210201,20210202,20210203,20210204,20210205,20210208,20210209,20210210,20210211,20210212,20210215,20210216,20210217,20210218,20210219,20210222,20210223,20210224,20210225,20210226,20210301,20210302,20210303,20210304,20210305,20210308,20210309,20210310,20210311,20210312,20210315,20210316,20210317,20210318,20210319,20210322,20210323,20210324,20210325,20210326,20210329,20210330,20210331,20210401,20210402,20210405,20210406,20210407,20210408,20210409,20210412,20210413,20210414,20210415,20210416,20210419,20210420,20210421,20210422,20210423,20210426,20210427,20210428,20210429,20210430,20210503,20210504,20210505,20210506,20210507,20210510,20210511,20210512,20210513,20210514,20210517,20210518,20210519,20210520,20210521,20210524,20210525,20210526,20210527,20210528,20210531,20210601,20210602,20210603,20210604,20210607,20210608,20210609,20210610,20210611,20210614,20210615,20210616,20210617,20210618,20210621,20210622,20210623,20210624,20210625,20210628,20210629,20210630,20210701,20210702,20210705,20210706,20210707,20210708,20210709,20210712,20210713,20210714,20210715,20210716,20210719,20210720,20210721,20210722,20210723,20210726,20210727,20210728,20210729,20210730,20210802,20210803,20210804,20210805,20210806,20210809,20210810,20210811,20210812,20210813,20210816,20210817,20210818,20210819,20210820,20210823,20210824,20210825,20210826,20210827,20210830,20210831,20210901,20210902,20210903,20210906,20210907,20210908,20210909,20210910,20210913,20210914,20210915,20210916,20210917,20210920,20210921,20210922,20210923,20210924,20210927,20210928,20210929,20210930,20211001,20211004,20211005,20211006,20211007,20211008,20211011,20211012,20211013,20211014,20211015,20211018,20211019,20211020,20211021,20211022,20211025,20211026,20211027,20211028,20211029,20211101,20211102,20211103,20211104,20211105,20211108,20211109,20211110,20211111,20211112,20211115,20211116,20211117,20211118,20211119,20211122,20211123,20211124,20211125,20211126,20211129,20211130,20211201,20211202,20211203,20211206,20211207,20211208,20211209,20211210,20211213,20211214,20211215,20211216,20211217,20211220,20211221,20211222,20211223,20211224,20211227,20211228,20211229,20211230,20211231,20220103,20220104,20220105,20220106,20220107,20220110,20220111,20220112,20220113,20220114,20220117,20220118,20220119,20220120,20220121,20220124,20220125,20220126,20220127,20220128,20220131,20220201,20220202,20220203,20220204,20220207,20220208,20220209,20220210,20220211,20220214,20220215,20220216,20220217,20220218,20220221,20220222,20220223,20220224,20220225,20220228,20220301,20220302,20220303,20220304,20220307,20220308,20220309,20220310,20220311,20220314,20220315,20220316,20220317,20220318,20220321,20220322,20220323,20220324,20220325,20220328,20220329,20220330,20220331,20220401,20220404,20220405,20220406,20220407,20220408,20220411,20220412,20220413,20220414,20220415,20220418,20220419,20220420,20220421,20220422,20220425,20220426,20220427,20220428,20220429,20220502,20220503,20220504,20220505,20220506,20220509,20220510,20220511,20220512,20220513,20220516,20220517,20220518,20220519,20220520,20220523,20220524,20220525,20220526,20220527,20220530,20220531,20220601,20220602,20220603,20220606,20220607,20220608,20220609,20220610,20220613,20220614,20220615,20220616,20220617,20220620,20220621,20220622,20220623,20220624,20220627,20220628,20220629,20220630,20220701,20220704,20220705,20220706,20220707,20220708,20220711,20220712,20220713,20220714,20220715,20220718,20220719,20220720,20220721,20220722,20220725,20220726,20220727,20220728,20220729,20220801,20220802,20220803,20220804,20220805,20220808,20220809,20220810,20220811,20220812,20220815,20220816,20220817,20220818,20220819,20220822,20220823,20220824,20220825,20220826,20220829,20220830,20220831,20220901,20220902,20220905,20220906,20220907,20220908,20220909,20220912,20220913,20220914,20220915,20220916,20220919,20220920,20220921,20220922,20220923,20220926,20220927,20220928,20220929,20220930,20221003,20221004,20221005,20221006,20221007,20221010,20221011,20221012,20221013,20221014,20221017,20221018,20221019,20221020,20221021,20221024,20221025,20221026,20221027,20221028,20221031,20221101,20221102,20221103,20221104,20221107,20221108,20221109,20221110,20221111,20221114,20221115,20221116,20221117,20221118,20221121,20221122,20221123,20221124,20221125,20221128,20221129,20221130,20221201,20221202,20221205,20221206,20221207,20221208,20221209,20221212,20221213,20221214,20221215,20221216,20221219,20221220,20221221,20221222,20221223,20221226,20221227,20221228,20221229,20221230,20230102,20230103,20230104,20230105,20230106,20230109,20230110,20230111,20230112,20230113,20230116,20230117,20230118,20230119,20230120,20230123,20230124,20230125,20230126,20230127,20230130,20230131,20230201,20230202,20230203,20230206,20230207,20230208,20230209,20230210,20230213,20230214,20230215,20230216,20230217,20230220,20230221,20230222,20230223,20230224,20230227,20230228,20230301,20230302,20230303,20230306,20230307,20230308,20230309,20230310,20230313,20230314,20230315,20230316,20230317,20230320,20230321,20230322,20230323,20230324,20230327,20230328,20230329,20230330,20230331,20230403,20230404,20230405,20230406,20230407,20230410,20230411,20230412,20230413,20230414,20230417,20230418,20230419,20230420,20230421,20230424,20230425,20230426,20230427,20230428,20230501,20230502,20230503,20230504,20230505,20230508,20230509,20230510,20230511,20230512,20230515,20230516,20230517,20230518,20230519,20230522,20230523,20230524,20230525,20230526,20230529,20230530,20230531,20230601,20230602,20230605,20230606,20230607,20230608,20230609,20230612,20230613,20230614,20230615,20230616,20230619,20230620,20230621,20230622,20230623,20230626,20230627,20230628,20230629,20230630,20230703,20230704,20230705,20230706,20230707,20230710,20230711,20230712,20230713,20230714,20230717,20230718,20230719,20230720,20230721,20230724,20230725,20230726,20230727,20230728,20230731,20230801,20230802,20230803,20230804,20230807,20230808,20230809,20230810,20230811,20230814,20230815,20230816,20230817,20230818,20230821,20230822,20230823,20230824,20230825,20230828,20230829,20230830,20230831,20230901,20230904,20230905,20230906,20230907,20230908,20230911,20230912,20230913,20230914,20230915,20230918,20230919,20230920,20230921,20230922,20230925,20230926,20230927,20230928,20230929,20231002,20231003,20231004,20231005,20231006,20231009,20231010,20231011,20231012,20231013,20231016,20231017,20231018,20231019,20231020,20231023,20231024,20231025,20231026,20231027,20231030,20231031,20231101,20231102,20231103,20231106,20231107,20231108,20231109,20231110,20231113,20231114,20231115,20231116,20231117,20231120,20231121,20231122,20231123,20231124,20231127,20231128,20231129,20231130,20231201,20231204,20231205,20231206,20231207,20231208,20231211,20231212,20231213,20231214,20231215,20231218,20231219,20231220,20231221,20231222,20231225,20231226,20231227,20231228,20231229,20240102,20240103,20240104,20240105,20240108,20240109,20240110,20240111,20240112,20240115,20240116,20240117,20240118,20240119,20240122,20240123,20240124,20240125,20240126,20240129,20240130,20240131,20240201,20240202,20240205,20240206,20240207,20240208,20240209,20240212,20240213,20240214,20240215,20240216,20240219,20240220,20240221,20240222,20240223,20240226,20240227,20240228,20240229,20240301,20240304,20240305,20240306,20240307,20240308,20240311,20240312,20240313,20240314,20240315,20240318,20240319,20240320,20240321,20240322,20240325,20240326,20240327,20240328,20240329,20240401,20240402,20240403,20240404,20240405,20240408,20240409,20240410,20240411,20240412,20240415,20240416,20240417,20240418,20240419,20240422,20240423,20240424,20240425,20240426,20240429,20240430,20240501,20240502,20240503,20240506,20240507,20240508,20240509,20240510,20240513,20240514,20240515,20240516,20240517,20240520,20240521,20240522,20240523,20240524,20240527,20240528,20240529,20240530,20240531,20240603,20240604,20240605,20240606,20240607,20240610,20240611,20240612,20240613,20240614,20240617,20240618,20240619,20240620,20240621,20240624,20240625,20240626,20240627,20240628,20240701,20240702,20240703,20240704,20240705,20240708,20240709,20240710,20240711,20240712,20240715,20240716,20240717,20240718,20240719,20240722,20240723,20240724,20240725,20240726,20240729,20240730,20240731,20240801,20240802,20240805,20240806,20240807,20240808,20240809,20240812,20240813,20240814,20240815,20240816,20240819,20240820,20240821,20240822,20240823,20240826,20240827,20240828,20240829,20240830,20240902,20240903,20240904,20240905,20240906,20240909,20240910,20240911,20240912,20240913,20240916,20240917,20240918,20240919,20240920,20240923,20240924,20240925,20240926,20240927,20240930,20241001,20241002,20241003,20241004,20241007,20241008,20241009,20241010,20241011,20241014,20241015,20241016,20241017,20241018,20241021,20241022,20241023,20241024,20241025,20241028,20241029,20241030,20241031,20241101,20241104,20241105,20241106,20241107,20241108,20241111,20241112,20241113,20241114,20241115,20241118,20241119,20241120,20241121,20241122,20241125,20241126,20241127,20241128,20241129,20241202,20241203,20241204,20241205,20241206,20241209,20241210,20241211,20241212,20241213,20241216,20241217,20241218,20241219,20241220,20241223,20241224,20241225,20241226,20241227,20241230,20241231,20250102,20250103,20250106,20250107,20250108,20250109,20250110,20250113,20250114,20250115,20250116,20250117,20250120,20250121,20250122,20250123,20250124,20250127,20250128,20250129,20250130,20250131,20250203,20250204,20250205,20250206,20250207,20250210,20250211,20250212,20250213,20250214,20250217,20250218,20250219,20250220,20250221,20250224,20250225,20250226,20250227,20250228,20250303,20250304,20250305,20250306,20250307,20250310,20250311,20250312,20250313,20250314,20250317,20250318,20250319,20250320,20250321,20250324,20250325,20250326,20250327,20250328,20250331,20250401,20250402,20250403,20250404,20250407,20250408,20250409,20250410,20250411,20250414,20250415,20250416,20250417,20250418,20250421,20250422,20250423,20250424,20250425,20250428,20250429,20250430,20250501,20250502,20250505,20250506,20250507,20250508,20250509,20250512,20250513,20250514,20250515,20250516,20250519,20250520,20250521,20250522,20250523,20250526,20250527,20250528,20250529,20250530,20250602,20250603,20250604,20250605,20250606,20250609,20250610,20250611,20250612,20250613,20250616,20250617,20250618,20250619,20250620,20250623,20250624,20250625,20250626,20250627,20250630,20250701,20250702,20250703,20250704,20250707,20250708,20250709,20250710,20250711,20250714,20250715,20250716,20250717,20250718,20250721,20250722,20250723,20250724,20250725,20250728,20250729,20250730,20250731,20250801,20250804,20250805,20250806,20250807,20250808,20250811,20250812,20250813,20250814,20250815,20250818,20250819,20250820,20250821,20250822,20250825,20250826,20250827,20250828,20250829,20250901,20250902,20250903,20250904,20250905,20250908,20250909,20250910,20250911,20250912,20250915,20250916,20250917,20250918,20250919,20250922,20250923,20250924,20250925,20250926,20250929,20250930,20251001,20251002,20251003,20251006,20251007,20251008,20251009,20251010,20251013,20251014,20251015,20251016,20251017,20251020,20251021,20251022,20251023,20251024,20251027,20251028,20251029,20251030,20251031,20251103,20251104,20251105,20251106,20251107,20251110,20251111,20251112,20251113,20251114,20251117,20251118,20251119,20251120,20251121,20251124,20251125,20251126,20251127,20251128,20251201,20251202,20251203,20251204,20251205,20251208,20251209,20251210,20251211,20251212,20251215,20251216,20251217,20251218,20251219,20251222,20251223,20251224,20251225,20251226,20251229,20251230,20251231,20260102,20260105,20260106,20260107,20260108,20260109,20260112,20260113,20260114,20260115,20260116,20260119,20260120,20260121,20260122,20260123,20260126,20260127,20260128,20260129,20260130,20260202,20260203,20260204,20260205,20260206,20260209,20260210,20260211,20260212,20260213,20260216,20260217,20260218,20260219,20260220,20260223,20260224,20260225,20260226,20260227,20260302,20260303,20260304,20260305,20260306,20260309,20260310,20260311,20260312,20260313,20260316,20260317,20260318,20260319,20260320,20260323,20260324,20260325,20260326,20260327,20260330,20260331,20260401,20260402,20260403,20260406,20260407,20260408,20260409,20260410,20260413,20260414,20260415,20260416,20260417,20260420,20260421,20260422,20260423,20260424,20260427,20260428,20260429,20260430,20260501,20260504,20260505,20260506,20260507,20260508,20260511,20260512,20260513,20260514,20260515,20260518,20260519,20260520,20260521,20260522,20260525,20260526,20260527,20260528,20260529,20260601,20260602,20260603,20260604,20260605,20260608,20260609,20260610,20260611,20260612,20260615,20260616,20260617,20260618,20260619,20260622,20260623,20260624,20260625,20260626,20260629,20260630,20260701,20260702,20260703,20260706,20260707,20260708,20260709,20260710,20260713,20260714,20260715,20260716,20260717,20260720,20260721,20260722,20260723,20260724,20260727,20260728,20260729,20260730,20260731,20260803,20260804,20260805,20260806,20260807,20260810,20260811,20260812,20260813,20260814,20260817,20260818,20260819,20260820,20260821,20260824,20260825,20260826,20260827,20260828,20260831,20260901,20260902,20260903,20260904,20260907,20260908,20260909,20260910,20260911,20260914,20260915,20260916,20260917,20260918,20260921,20260922,20260923,20260924,20260925,20260928,20260929,20260930,20261001,20261002,20261005,20261006,20261007,20261008,20261009,20261012,20261013,20261014,20261015,20261016,20261019,20261020,20261021,20261022,20261023,20261026,20261027,20261028,20261029,20261030,20261102,20261103,20261104,20261105,20261106,20261109,20261110,20261111,20261112,20261113,20261116,20261117,20261118,20261119,20261120,20261123,20261124,20261125,20261126,20261127,20261130,20261201,20261202,20261203,20261204,20261207,20261208,20261209,20261210,20261211,20261214,20261215,20261216],"series":{"AMD":[null,100,102.72,107.97,107.6,108.82,108.63,108.63,113.23,108.35,108.72,106.38,106.38,107.22,107.22,105.44,106.19,107.79,107.32,105.07,100.94,99.25,99.25,92.12,92.68,91.65,91.46,92.96,97.94,97.09,98.69,100.09,99.53,97.28,113.13,115.2,114.82,127.86,124.67,127.2,125.89,127.39,126.55,124.39,124.77,121.67,123.17,123.17,131.33,133.96,134.33,132.46,142.59,135.65,140.34,130.39,122.23,122.33,122.42,124.02,125.05,130.49,133.96,132.27,131.14,128.05,126.55,135.08,129.64,132.27,129.36,128.52,128.52,128.42,128.61,131.8,136.49,137.34,132.83,132.93,124.48,126.83,122.89,122.89,119.7,115.48,115.48,119.98,121.48,120.45,122.98,121.95,123.17,126.55,125.8,127.77,124.77,127.77,96.81,97.47,94.75,95.59,94.18,95.5,101.22,103.85,105.63,107.13,119.61,105.07,105.82,107.04,103.56,102.16,102.16,103,103.19,103.19,104.32,104.97,102.53,102.25,105.44,112.85,116.14,121.01,115.2,113.41,112.2,110.41,107.88,107.32,111.91,118.57,131.14,134.9,132.93,132.08,125.7,124.11,118.2,117.07,113.98,113.98,123.73,122.14,125.33,129.55,130.3,134.05,126.92,130.58,129.46,126.45,127.11,129.46,130.21,132.83,132.36,138.46,132.46,130.86,127.67,128.61,125.42,124.2,123.08,125.98,122.98,120.36,113.7,114.73,119.7,122.14,118.48,115.76,116.04,113.04,114.17,117.07,117.26,116.6,114.73,113.98,118.86,121.95,123.73,123.73,121.2,120.64,118.48,114.92,117.73,115.38,114.63,115.01,117.45,122.7,123.08,128.89,125.8,124.77,118.29,116.79,119.51,119.51,119.61,119.23,125.89,124.86,125.14,124.11,126.36,128.52,130.21,133.21,133.4,133.77,132.83,131.99,130.86,129.55,132.27,133.68,115.67,112.66,111.07,102.16,103.1,101.31,101.78,104.32,111.91,113.04,109.85,104.32,105.63,104.03,104.32,103.85,105.53,106.75,106.38,106.94,106.66,106.66,106.75,108.35,104.78,101.59,102.16,100.66,94.09,92.96,93.81,94.18,93.25,95.31,92.87,94.84,95.03,96.53,103,102.72,103,102.16,98.87,98.87,98.12,98.78,98.97,96.44,103,108.35,113.7,111.44,115.2,110.88,112.2,113.88,112.76,112.76,111.73,114.26,116.98,118.11,118.67,121.39,119.23,116.42,121.48,124.95,120.73,128.89,124.3,116.79,108.54,109.29,108.82,105.25,106.1,109.57,110.51,114.45,114.35,110.88,110.88,112.76,109.94,111.07,113.23,116.51,117.54,113.6,111.63,110.79,111.73,110.32,114.82,112.29,109.76,108.07,109.19,106.57,107.5,107.6,107.22,104.22,105.63,102.35,99.72,97.94,93.81,92.03,94.28,94.28,89.4,89.59,91.65,94,90.15,89.4,93.62,92.12,94.56,93.15,94.65,98.69,97.19,94.84,93.71,94.18,94.65,91.09,103.56,104.22,102.06,104.41,102.91,102.53,105.82,108.72,108.91,112.1,113.79,112.1,114.73,116.79,120.26,120.26,121.95,121.86,121.76,122.89,125.8,127.02,127.02,125.33,129.64,128.8,135.08,139.31,139.31,147,139.68,143.06,147.56,148.69,153.1,152.44,153.28,160.51,156.57,154.97,146.81,148.22,141.74,145.4,140.43,143.62,140.62,142.21,140.71,140.71,145.4,153.47,155.82,155.25,152.63,155.35,152.63,155.53,158.26,158.07,156.75,154.78,156.29,151.88,150.56,172.14,177.67,182.18,171.95,173.36,176.27,173.45,182.27,183.49,183.68,179.17,178.8,185.08,187.8,184.8,181.33,185.46,187.43,191.37,196.06,209.1,224.95,236.96,234.99,236.4,233.49,236.12,236.12,263.23,267.45,261.16,256.85,280.39,282.36,302.16,285.93,306.94,304.22,299.53,292.78,292.5,290.99,305.91,305.53,301.97,305.72,289.77,294.75,272.23,266.7,260.6,256.57,248.22,255.53,234.52,237.34,247.09,246.34,264.35,256.1,249.72,221.95,234.8,235.37,213.79,180.77,165.38,158.07,161.35,170.83,189.68,189.77,186.68,194,204.88,198.87,197.28,178.52,183.96,195.22,201.59,193.81,179.27,180.21,175.7,175.7,181.8,188.37,197.47,200.19,201.03,199.81,222.42,198.12,198.12,199.81,182.55,187.52,187.43,192.12,186.3,186.68,176.64,182.93,170.36,168.29,158.82,156.19,156.19,167.92,164.07,167.17,173.17,176.64,159.94,178.24,192.96,194.65,189.4,185.18,190.15,189.77,191.18,185.08,189.96,194.84,194.84,185.37,185.74,195.59,205.72,189.31,180.58,216.6,228.99,229.92,226.36,218.67,218.2,212.66,216.23,215.38,214.07,214.35,216.98,222.14,222.14,224.67,224.67,224.39,228.52,231.8,227.11,220.26,220.73,222.14,219.23,220.45,210.23,207.13,206.47,215.38,220.36,219.32,214.07,218.48,218.11,243.9,241.09,261.63,247.37,243.62,240.99,233.49,235.08,239.4,247.28,250.94,272.23,272.89,271.86,267.64,255.53,261.07,260.69,261.26,256.38,262.01,257.88,259.66,259.66,264.35,262.38,266.98,259.47,261.54,259.76,259.19,251.5,265.38,264.73,257.22,250.09,254.13,255.25,262.29,246.15,256.29,258.72,262.76,257.97,250.28,256.57,257.13,247.28,248.03,248.03,272.51,263.51,262.95,257.13,258.72,277.39,276.74,298.5,304.03,311.73,304.03,301.88,294.47,284.8,273.92,285.65,286.12,281.52,272.98,274.48,270.73,280.68,288.37,284.9,292.68,293.06,292.59,292.59,295.5,300.56,310.98,316.98,310.13,311.54,322.61,317.54,315.2,309.57,304.97,308.16,314.17,319.98,315.85,319.14,314.07,317.73,285.65,280.11,276.17,262.57,270.73,273.83,318.2,320.73,304.22,301.22,283.68,278.33,292.5,295.31,288.18,297.37,299.25,277.11,284.05,283.3,288.74,295.03,295.03,295.03,289.87,290.34,295.5,286.68,286.12,283.58,279.17,283.4,287.9,289.21,290.71,285.37,284.15,281.89,287.43,276.92,277.11,276.45,269.42,271.95,269.79,265.57,269.04,272.14,271.39,264.82,266.98,266.23,279.08,286.4,288.18,289.02,292.12,290.53,300.47,295.59,294.18,297.56,306.85,316.04,309.85,310.79,318.29,327.3,340.43,339.12,337.05,340.34,340.43,340.62,344.37,351.97,359.76,361.73,374.11,387.34,384.43,370.73,367.26,373.26,365.76,369.7,369.7,367.26,363.32,364.92,372.33,371.67,371.76,365.2,369.98,370.26,399.53,386.02,397.28,401.22,396.81,401.78,414.17,426.45,436.59,436.59,437.43,433.21,427.02,430.21,460.6,455.91,453.94,452.63,448.69,459.38,451.88,457.32,452.25,455.44,466.89,477.77,477.77,478.89,482.46,485.08,472.33,462.1,474.02,445.68,457.6,440.9,450.47,463.88,467.54,462.66,466.51,490.24,504.69,505.53,511.54,518.86,518.86,533.68,552.53,537.24,499.81,460.79,446.25,445.5,412.85,426.64,445.22,438.56,470.08,451.31,455.82,405.91,425.7,428.71,365.95,411.82,363.13,392.87,366.98,373.55,371.58,390.62,433.58,418.67,445.59,436.96,448.97,426.64,409.57,417.35,399.53,445.78,446.15,457.69,453.85,453.85,477.86,515.29,515.85,534.24,530.96,534.43,496.44,524.58,524.39,527.02,529.92,520.73,503.38,491.46,467.92,493.06,489.59,489.31,487.34,498.97,522.89,504.32,489.49,511.35,508.44,512.1,520.36,528.99,512.66,517.54,517.54,498.97,494.75,485.37,504.69,503.1,502.25,494.65,493.71,498.12,496.9,528.99,538.84,495.59,501.88,512.95,510.88,511.73,506.94,508.72,513.7,506.47,491.46,487.15,469.98,471.67,493.53,493.25,490.99,490.99,500.94,496.53,501.22,537.15,524.2,502.72,513.32,519.14,515.2,516.32,539.02,534.71,579.64,558.82,651.03,647,634.24,713.79,733.58,726.36,728.61,797.75,800.28,813.41,795.97,771.48,721.2,774.95,767.73,762.66,773.17,766.04,760.69,776.45,786.21,779.36,810.04,806.94,786.12,802.53,851.97,864.73,846.34,774.3,769.32,769.32,738.18,768.39,740.9,716.14,730.77,740.43,719.14,718.11,702.91,731.14,728.89,701.03,711.26,732.27,745.59,767.07,769.14,796.06,767.35,808.16,792.5,813.23,811.54,779.55,790.71,800,789.96,779.83,780.21,769.23,765.1,742.96,745.03,768.86,771.39,739.96,716.7,731.89,706.29,700.75,718.39,763.13,778.61,805.63,779.74,731.61,762.48,767.73,763.88,785.46,781.99,774.3,802.44,794,800.28,798.03,813.41,813.41,817.92,869.23,868.95,879.36,865.95,882.18,882.46,871.67,842.68,859.85,859.76,889.12,911.07,908.54,908.44,899.81,874.58,873.92,858.82,861.26,861.26,859.29,850.09,865.76,860.32,865.85,870.26,847.37,892.68,887.24,912.29,894.56,860.98,851.69,827.49,827.49,839.12,832.55,858.63,870.45,883.02,888.46,833.4,821.01,803.38,822.33,833.58,824.48,824.01,824.58,858.07,852.81,866.32,869.23,879.64,879.64,857.97,843.71,831.52,840.34,800.84,794.93,815.57,773.17,792.78,810.41,789.21,758.54,729.36,736.59,693.81,736.68,727.2,762.01,760.32,773.92,776.27,775.14,732.83,741.65,753.28,735.27,717.45,715.01,726.17,723.64,712.95,736.4,760.69,760.69,763.88,763.98,771.11,781.89,776.36,737.15,752.25,736.87,778.71,770.64,760.88,743.62,765.57,741.65,776.36,801.22,799.34,788.18,787.15,765.67,736.87,737.43,730.11,730.68,739.31,712.85,720.73,700.19,685.65,699.72,700.28,698.31,715.1,732.27,723.92,726.45,730.39,734.9,735.65,751.22,751.22,758.07,768.95,753.1,765.29,763.13,758.82,750.09,765.1,762.76,765.01,754.88,751.5,793.25,794.09,774.77,784.05,786.3,807.69,803.19,816.89,839.77,881.14,875.33,888.37,888.37,886.21,849.34,841.84,852.72,851.88,846.72,835.37,815.48,805.72,812.2,817.17,838.74,855.63,864.45,861.35,853.94,918.67,965.76,996.15,1019.04,1055.91,1114.17,1053.94,1032.93,1009.19,998.87,1010.13,999.06,1037.05,1008.26,1009.01,970.36,972.8,981.71,1020.36,1009.85,1015.95,1006.29,1045.03,1044.28,1038.65,1031.8,1024.39,1031.14,1031.14,1023.92,995.97,995.78,986.87,983.11,991.84,990.62,996.44,974.48,952.63,964.54,979.17,995.78,992.5,1014.63,952.35,941.37,965.29,961.07,941.28,955.07,972.23,998.59,985.55,981.99,985.37,1024.02,1050.56,1051.78,1092.21,1091.28,1091.84,1119.42,1124.02,1147.84,1153.19,1147.09,1136.59,1127.86,1174.77,1197.28,1224.48,1289.87,1278.99,1408.63,1397,1312.1,1369.7,1387.34,1374.2,1430.11,1419.7,1454.22,1457.88,1430.77,1406.38,1480.3,1480.3,1452.25,1518.86,1485.65,1398.78,1413.51,1350.94,1304.5,1358.82,1362.48,1295.5,1299.72,1255.16,1272.05,1374.3,1300.56,1292.21,1273.92,1353.19,1349.72,1370.92,1370.92,1448.03,1436.68,1390.81,1361.63,1349.91,1409.38,1354.78,1277.2,1277.95,1238.27,1238.27,1288.09,1289.59,1245.22,1284.05,1284.05,1237.62,1203.28,1143.43,1114.54,1093.15,1042.5,1038.56,962.48,987.24,1071.76,1095.5,1151.59,1126.45,1159.47,1160.13,1202.91,1246.25,1179.83,1061.73,1071.95,1139.49,1104.03,1054.13,1067.82,1067.82,1084.9,1029.64,1093.9,1135.65,1157.04,1067.82,1109.57,1050.47,1016.98,965.76,989.96,1041.74,998.69,978.33,959.19,1025.61,1082.27,1047.75,1064.35,1087.43,1076.74,1068.67,1130.68,1122.61,1127.95,1156,1118.39,1025.7,1014.92,1036.87,1002.06,972.51,972.98,947.47,913.41,892.12,916.89,872.98,872.98,880.77,909.29,881.99,842.87,826.83,850.75,798.87,796.53,840.9,802.25,842.78,854.88,932.65,880.58,894.37,810.13,832.36,824.77,816.7,892.31,884.05,961.26,903.19,906.85,877.11,891.84,855.16,869.14,926.36,959.29,959.29,955.53,949.53,1018.67,997.19,991.09,987.62,955.91,926.83,889.49,816.04,816.04,837.71,769.7,765.2,765.2,786.02,785.65,773.26,816.89,808.26,757.79,731.61,717.35,691.09,691.09,705.44,706.85,743.9,744.37,721.86,716.32,727.2,737.34,760.88,763.88,805.63,838.93,854.5,826.45,821.2,799.72,842.59,859.94,886.21,907.88,931.43,920.17,974.77,959.76,938.74,896.25,929.17,920.45,945.87,947.56,939.96,921.86,942.21,900.09,870.92,867.64,869.89,911.63,855.35,830.11,815.57,796.15,772.33,752.72,752.72,738.46,746.81,776.55,801.59,794,722.61,726.55,719.14,717.73,720.17,705.91,698.69,651.97,637.52,621.95,630.11,641.28,601.69,594.37,620.17,636.96,637.34,636.49,548.22,542.31,540.62,542.68,552.91,524.77,543.71,543.34,536.87,541.93,551.78,550.66,576.64,560.32,549.72,581.71,563.41,559.66,550,563.88,583.4,591.74,598.97,562.1,642.31,678.89,689.77,716.42,681.99,693.25,690.15,679.74,705.91,716.7,716.7,704.88,686.59,688.46,728.24,726.83,703.38,690.62,659.19,657.97,661.07,643.43,662.95,672.14,646.62,624.11,613.6,605.91,610.23,634.9,599.06,605.25,605.25,593.53,586.96,608.07,607.6,607.6,600.56,606.57,584.71,600,630.77,638.37,647.84,664.17,666.04,666.04,671.58,661.63,635.18,657.32,717.92,700.75,702.72,705.07,707.32,679.64,704.97,794,828.42,807.6,784.99,805.91,794.47,780.58,764.35,779.83,806.29,799.06,751.22,736.4,736.4,720.17,718.67,748.12,732.55,738.93,737.15,734.43,754.6,764.73,761.35,770.26,800.84,788.27,775.52,769.32,820.36,841.28,906.19,917.82,908.16,899.91,915.38,940.71,918.86,906.29,887.05,901.41,918.2,919.42,905.82,899.34,868.29,867.45,867.45,895.68,882.08,866.14,863.88,860.69,843.06,842.21,843.71,845.31,829.55,821.48,786.12,806.19,820.26,838.37,841.37,843.43,765.67,812.48,842.78,891.56,891.74,910.13,910.88,893.62,913.7,951.97,973.26,1012.48,992.68,1013.13,1014.26,1015.67,1128.99,1191.65,1191.65,1175.14,1108.91,1120.73,1105.63,1106.29,1165.38,1105.35,1135.55,1171.86,1211.91,1168.2,1194.47,1165.48,1126.45,1126.45,1115.67,1051.69,1038.46,1031.99,1008.54,1035.55,1033.49,1043.53,1068.57,1086.49,1086.49,1068.95,1064.54,1061.63,1065.48,1044.28,1074.86,1087.43,1087.62,1109.94,1106.29,1092.21,1034.24,1040.81,1037.62,1060.04,1032.74,1042.21,1059.66,1073.17,1103.19,1025.8,1061.44,1086.49,1095.78,1062.2,1036.3,1034.05,1009.1,1050.47,1044.56,1005.53,979.74,989.21,1015.2,991.18,1026.55,954.97,959.19,962.57,993.62,999.91,991.74,1026.74,1026.74,1039.21,1025.14,999.91,995.22,987.99,987.9,1010.41,1000.28,952.06,960.32,953.19,941.28,901.59,902.44,913.51,900.19,919.98,963.98,964.54,968.76,938.84,976.27,965.38,1006,1003.47,1022.61,1016.04,1020.54,985.83,998.69,986.3,958.44,960.6,955.07,938.18,953.75,901.13,878.71,904.6,902.25,924.02,1013.51,1011.54,1053,1048.31,1064.26,1065.57,1064.63,1112.48,1095.59,1124.58,1106.94,1124.11,1131.52,1140.06,1117.82,1149.25,1149.25,1147.37,1150.56,1144.56,1161.82,1136.59,1138.74,1112.29,1110.51,1095.87,1204.22,1209.38,1260.88,1290.9,1296.34,1294.56,1305.35,1303,1314.73,1270.83,1312.48,1309.57,1309.57,1345.31,1370.26,1395.5,1382.83,1300,1269.42,1275.89,1300,1371.29,1400.19,1393.43,1388.56,1374.86,1374.86,1489.12,1502.53,1525.98,1634.43,1577.67,1579.92,1672.51,1691.65,1662.76,1668.2,1614.07,1573.08,1599.25,1666.6,1634.43,1574.86,1603.56,1588.65,1618.01,1612.66,1609.19,1676.36,1658.16,1631.05,1631.05,1554.32,1541.18,1706,1655.91,1651.13,1669.79,1656.1,1806.1,1900.94,1926.45,1924.3,1975.89,1982.93,1945.5,1861.07,1902.06,1827.3,1754.78,1792.31,1788.46,1701.88,1686.02,1676.17,1685.27,1675.7,1668.57,1684.71,1693.15,1693.15,1719.89,1676.36,1695.78,1555.63,1598.69,1593.81,1602.06,1567.92,1599.44,1531.71,1503.94,1533.4,1444.84,1454.78,1375.61,1394.37,1428.42,1423.45,1442.4,1476.55,1502.81,1485.74,1353.38,1371.11,1412.76,1461.35,1448.69,1441.09,1429.55,1425.14,1412.38,1436.77,1497.84,1525.52,1542.87,1560.32,1544.65,1552.72,1504.97,1560.6,1560.6,1609.85,1549.16,1564.26,1565.67,1534.24,1500.84,1558.82,1564.54,1574.77,1504.13,1491.18,1503.19,1500,1497.47,1485.93,1450.56,1450.56,1517.64,1512.48,1503.28,1503.28,1477.86,1495.97,1521.67,1479.27,1541.37,1537.52,1537.52,1612.57,1676.27,1661.35,1725.7,1706.75,1703.66,1686.96,1665.57,1495.59,1461.26,1421.95,1462.2,1444.65,1356.75,1297.56,1313.23,1310.98,1298.69,1355.35,1243.34,1242.96,1264.73,1221.2,1207.04,1278.8,1259.57,1283.02,1323.92,1320.36,1382.36,1393.62,1456.66,1467.17,1480.39,1423.08,1453.85,1407.04,1411.82,1372.98,1364.82,1393.62,1393.62,1284.62,1321.48,1308.07,1260.32,1295.97,1339.96,1405.82,1414.35,1428.8,1426.64,1414.82,1391.09,1470.36,1462.95,1470.45,1485.18,1519.89,1571.2,1541.74,1539.21,1498.59,1498.87,1527.67,1603.19,1603.85,1621.01,1604.32,1540.15,1574.95,1550.38,1469.42,1464.63,1465.76,1463.13,1481.24,1445.5,1434.43,1439.4,1465.57,1500.19,1559.57,1394,1351.5,1330.77,1319.98,1328.89,1361.16,1405.44,1387.9,1382.27,1347.37,1306.75,1302.44,1265.48,1303.28,1307.6,1290.81,1289.77,1297.84,1323.92,1291.93,1278.05,1278.05,1286.87,1332.65,1331.89,1350.75,1326.08,1300.09,1227.67,1198.31,1220.92,1225.14,1190.53,1188.46,1172.8,1138.93,1115.2,1118.29,1168.86,1184.71,1184.71,1173.17,1174.39,1148.59,1133.11,1131.61,1176.08,1215.29,1194.47,1142.96,1142.96,1088.56,1100.56,1089.02,1125.33,1111.07,1139.4,1139.4,1147.09,1160.88,1154.22,1152.35,1078.89,1071.01,1100.84,1115.01,1087.71,1071.95,1121.01,1050.75,1033.4,1009.01,1036.4,1042.21,1048.03,1048.87,1060.98,1060.98,1072.05,1075.89,1071.01,1039.77,1014.17,975.23,982.55,933.49,936.77,921.48,945.12,953.75,927.3,940.99,906.47,907.69,945.5,920.36,947.19,981.14,971.01,996.53,1005.07,998.5,1068.01,1077.02,1033.68,1000.47,968.29,963.79,964.17,965.85,879.92,804.5,784.62,733.68,908.44,832.08,876.17,886.49,893.9,828.24,820.83,820.83,802.63,809.19,847.94,886.21,906.66,904.22,901.13,913.23,906.66,926.83,943.62,925.14,941.46,954.03,964.73,1014.26,1054.97,1104.32,1078.71,1099.16,1076.36,1064.82,1051.22,1038.56,1034.8,1034.8,1074.67,1058.72,1060.32,1038.74,1075.33,1100.47,1112.38,1085.27,1089.96,1141.93,1156.1,1136.4,1111.63,1089.68,1185.65,1192.31,1189.4,1189.4,1203,1215.57,1298.59,1345.22,1347.84,1349.06,1331.14,1276.83,1299.44,1293.71,1293.71,1264.54,1292.87,1298.41,1352.35,1373.55,1371.86,1459.76,1501.69,1504.78,1472.7,1472.8,1451.41,1488.27,1520.83,1561.63,1629.08,1664.54,1683.96,1653.94,1610.69,1658.35,1635.18,1530.21,1617.26,1620.64,1616.14,1641.18,1730.02,1697.47,1665.2,1652.35,1562.38,1549.72,1535.74,1573.73,1532.46,1563.04,1567.82,1581.43,1525.61,1525.61,1522.7,1520.92,1517.73,1417.82,1420.36,1461.73,1496.62,1460.32,1487.52,1511.82,1505.25,1493.06,1481.43,1476.45,1498.97,1509.38,1509.19,1512.85,1495.87,1513.7,1517.73,1538.56,1592.21,1544.75,1910.98,1984.15,2209.76,2184.71,2015.95,2030.21,2045.87,2238.27,2200.38,2186.49,2256.66,2232.93,2159.76,2204.41,2372.61,2435.93,2420.36,2479.64,2390.62,2402.63,2435.74,2345.68,2404.6,2229.83,2190.81,2288.74,2228.14,2428.61,2326.08,2315.29,2256.29,2160.32,2097.09,1932.65,1911.63,2017.35,1933.68,2009.76,2009.76,2040.62,2061.54,2019.14,2041.28,2026.08,2044.75,2074.2,2078.99,2077.11,2077.2,1977.3,1947.28,1962.2,1858.44,1886.12,2002.16,2016.42,2015.95,2017.26,2017.26,2016.79,2022.61,2020.08,2009.01,2096.34,2073.92,2010.79,1970.17,1920.08,1905.91,1948.31,2072.89,2097.56,2138.09,2174.77,2174.77,2175.61,2343.34,2380.21,2436.02,2357.5,2364.26,2370.92,2365.67,2220.73,2310.23,2271.2,1877.96,1805.82,1955.35,2026.27,2003.47,2003.56,1931.89,1944.84,1944.84,1905.07,1877.3,1907.79,1877.58,1844.28,2006,1978.05,1910.69,1878.14,1863.23,1791.28,1895.59,1871.01,1805.16,1901.31,1906.47,1921.48,1854.97,1814.17,1844.09,1841.56,1871.11,1925.61,1888.65,1901.31,1926.55,2066.32,1911.54,1894.84,1839.02,1908.35,1971.95,2040.34,2040.34,2065.48,2078.14,2174.67,2219.89,2298.69,2315.48,2392.78,2421.39,2610.32,2611.54,2579.27,2668.76,2846.72,2864.26,3262.76,3139.12,3031.99,3162.38,3325.42,3382.18,3203.94,3332.65,3953,3831.71,4270.08,4303.85,4205.35,4179.17,4218.57,3978.42,3949.25,3884.15,4198.69,4217.54,4385.65,4385.65,4726.92,4648.59,4860.13,4841.46,4785.46,4892.5,5089.31,4908.07,4375.05,4599.72,4460.69,4243.9,4582.08,4798.97,5133.77,4758.82,4807.5,5040.99,5040.99,5174.77,4876.64,4875.61,4995.97,4892.87,5060.88,5449.44,5073.92,4857.6,4857.6,5178.71,4841.56,4853.75,5128.71,5233.49,5013.04,5141.93,4963.79,4699.25,4650.66,4723.92,5107.22,5181.33,5062.76,4896.34,4643.06,4264.73,4029.64,4553.38,4466.7,4546.34,4864.73,4522.04,4589.87,4534.33,4404.88,4449.53,4530.3,4531.05,4825.42,4746.72,4544,4375.42,4403.94,4439.49,4284.71,4495.12,4511.54,4471.58,4367.54,4415.76,4311.54,4287.62,4279.17,4480.02,4480.02,4744.28,4888.37,4724.2,4841.74,4628.61,4729.83,4807.69,5113.41,5251.59,5774.11,5851.5,5765.57,5903,5915.85,5702.35,5699.53,5738.84,5776.08,5946.62,5926.36,6092.12,6058.72,5822.51,5704.5,5574.48,5680.39,5354.78,5274.2,4960.13,5047.37,5016.32,5184.99,4764.82,4847.94,4983.87,5255.72,5426.27,5313.51,4735.46,4379.36,4539.4,4585.18,3793.62,4212.38,4770.92,4833.11,5186.68,5490.62,5009.94,4730.58,4722.42,4973.17,4589.02,3981.14,4253.85,3876.83,3808.91,3808.91,3982.55,4012.95,4349.91,4294.09,4600.66,4232.08,4021.48,3930.21,4107.41,3822.23,3942.59,3832.08,3832.08,3832.08],"EuroStoxx50":[100,100.29,100.25,100.91,100.65,100.61,100.75,100.75,100.89,100.89,100.68,101.25,101.25,102.01,102.09,102.05,102.2,101.82,101.74,101.79,101.14,102.3,101.38,101.09,101.36,101.25,101.53,100.72,100.98,102.35,102.14,101.65,100.4,99.41,100.28,100.12,100.72,99.65,99.57,99.64,100.86,100.65,101.71,101.82,102.28,101.89,101.82,101.93,102.76,102.75,102.59,101.67,101.83,102.15,104.32,104.15,104.73,104.24,104.17,104.3,104.93,105.12,105.1,104.61,104.91,105.85,106.11,105.78,105.54,105.26,106.23,105.98,105.77,106.63,106.94,107.13,107.73,106.87,107.14,106.86,107.38,107.57,107.1,106.78,106.73,106.11,106.11,106.11,104.92,105.27,105.86,105.86,110.08,110.26,110.12,109.65,109.53,109.53,110.11,110.35,111.64,112.59,112.07,112.29,112.19,111.5,111.93,112.07,112.07,110.31,109.62,110.38,110.06,110.63,110.37,110.37,110.13,110.13,109.58,109.38,109.76,110.53,110.53,109.37,109.2,109.67,110.35,109.05,109.48,109.15,108.48,109.05,110.15,109.57,109.37,109.42,109.05,109.6,108.88,108.8,106.82,105.91,107.45,107.07,107.04,106.53,106.59,107.03,106.61,108.17,108.56,108.5,108.2,107.04,107.71,107.69,106.21,106.26,106.89,107.43,107.49,106.71,106.14,106.14,106.45,106.67,107.93,107.88,108.18,106.73,105.66,104.82,106.18,106.53,107.23,106.53,106.04,105.35,106.33,105.81,106,105.81,105.27,104.26,104.74,105.28,105.97,105.56,105.27,105.66,106.09,106.09,107.55,108.09,108.41,108.52,108.18,108.52,108.66,108.49,108.92,108.98,108.86,108.82,109.4,109.66,110.62,110.86,110.95,110.62,111.19,110.88,111.1,110.74,111.01,110.95,110.92,110.97,111.02,111.38,110.84,110.93,111.05,111.11,110.52,111.92,112.39,112.69,113.05,113.78,113.51,113.55,113.31,112.59,112.47,111.16,110.59,109.99,109.44,109.11,109.69,109.16,109.59,110.14,109.63,109.92,110.2,109.67,110.27,110.47,109.85,108.55,110.05,109.87,109.6,109.95,110.51,110.23,110.79,110.22,109.43,109.56,111.07,110.23,109.32,109.88,109.34,109.34,109.34,109.24,108.45,107.82,107.82,108,109.82,111.01,111.28,111.48,111.08,110.63,111.17,111.14,111.46,111.17,111.42,112.29,112.79,113,112.11,111.71,112.24,112.1,110.99,111.06,110.08,108.42,107.05,104.47,106.3,103.93,102.35,103.65,102.81,103.7,104.3,105.45,104.86,105.7,105.55,105.61,105.9,106.57,106.41,105.82,104.6,102.31,103.25,103.33,103.93,105.03,105.26,105.53,104.54,104.35,105.06,105.77,104.46,105,104.66,103.03,101.49,100.89,102.07,102.51,103.44,103.44,103.44,102.99,102.79,105.55,104.87,105.08,105.82,105.23,105.98,106.1,105.89,107.02,107.42,107.29,107.52,108.1,108.04,107.26,107.89,108.28,108.82,108.82,109.36,108.6,109.26,109.68,109.48,109.85,109.85,109.72,109.72,109.68,109.63,110.54,109.97,109.97,110.39,108.99,108.37,108.17,107.17,105.49,105.89,104.83,106.27,106.76,106.37,106.5,106.46,106.08,107.09,106.95,107.07,108.54,107.86,106.67,105.71,105.84,104.73,105.9,103.68,103.66,104.54,103.56,104.49,103.77,104.82,104.99,105.88,106.12,106.48,106.88,105.31,106.02,106.3,106.13,106.39,107.24,106.83,106.47,106.29,107.19,106.73,107.99,108.54,108.08,108.49,108.49,106.75,107.16,107.19,107.84,107.5,107.52,105.43,104.92,104.91,103.36,103.93,103.79,104.43,104.98,105.24,105.22,105.47,106.35,106.09,106.35,105.58,104.41,104.47,103.37,102.03,101.42,101.34,101.83,101.91,102.37,102.58,102.92,102.97,103.35,103.66,104.72,105.57,104.95,105.23,105.64,106.16,104.6,105.06,104.28,104.79,103.86,102.95,101.85,102.22,100.53,98.75,98.3,98.79,100.23,99.8,98.83,98.8,98.16,96.65,96.33,97.37,96.47,97.08,96.84,98.39,98.6,98.91,99,98.7,99.89,99.63,99.38,98.29,99.23,98.63,98.17,97.88,97.25,95.89,97.05,96.21,96.54,97.63,97.44,97.49,97.67,97.64,98.93,98.14,96.94,93.73,94.12,92.84,94.02,95.64,95.77,95.16,94.27,93.55,93.9,92.32,92.33,92.33,92.33,92.33,90.39,91.9,91.9,91.9,90.92,93.6,93.35,94.01,94.48,94.65,94.47,94.01,94.41,94.69,94.45,96.47,96.16,95.79,95.77,96.2,97.34,96.54,97.04,97.29,97.22,97.58,97.4,98.93,98.86,96.95,96.49,97.41,98.18,98.54,97.94,99.74,99.85,99.68,100.3,100.43,100.64,100.93,101.22,101.02,101.49,101.92,102.07,102.38,102.31,101.82,101.04,101.68,101.67,102.27,102.84,104.2,104.25,104.9,103.77,103.62,101.72,101.56,102.15,102.22,102.17,103.14,104.17,104.49,105.72,105.91,106.08,105.79,105.15,105.38,105.71,106.1,106.18,106.57,107.02,107.68,107.68,107.68,107.82,107.78,107.45,107.71,107.76,108.15,108.15,107.36,107.78,106.56,104.66,105.15,103.11,103.43,102.19,103.53,104.19,105.81,105.41,103.69,104.21,104.22,102.38,103.11,103.52,103.05,101.48,101.48,100.94,101.55,102.58,102.78,102.73,103.96,103.96,104.66,104.21,104.33,103.98,104.11,106.25,106.31,106.72,106.68,106.33,105.99,105.95,105.93,106.89,107.63,107.95,108.95,109.06,108.56,108.43,108,107.75,107.6,107.63,107.77,108.36,107.75,107.17,107.09,107.39,108.71,108.71,108.01,108.45,108.43,106.56,106.68,106.68,103.89,101.88,101.29,101.85,103.87,102.58,102.36,103.31,101.2,101.02,102.44,103.68,103.09,104.47,103.81,102.6,103.05,103.72,103.56,104.97,105.45,105.63,105.26,106.19,107.23,107.55,107.55,107.67,108.22,108.9,109.24,108.27,108.36,108.56,109.32,109.9,108.84,108.69,108.1,108.69,109.11,109.84,108.26,105.03,105.16,106.06,106.82,105.63,106.53,107.52,109.85,109.43,110.74,110.76,110.43,110.14,110.78,110.93,110.99,111.44,111.54,111.57,111.46,111.4,110.91,111.51,112.78,113.13,113.51,114.06,113.84,113.76,114.23,113.84,113.51,114.21,114.01,113.75,113.36,113.23,113.47,114.09,114.03,114.25,113.99,113.97,111.6,111.12,112.63,112.26,113.62,113,112.99,113.47,114.05,114.81,116.09,115.25,115.06,115.06,116.21,116.21,116.21,116.21,116.21,116.39,115.35,115.35,115.35,116.11,115.47,115.68,116.09,116.81,116.61,116.31,116.16,115.98,116.14,117.19,116.9,116.6,116,114.99,116.29,113.17,114.45,114.97,113.57,112.04,112.66,114.85,116.25,117.1,116.89,116.72,117.73,118.61,118.37,118.19,118.57,118.06,118.94,117.64,116.94,112.25,109.93,110.09,106.34,102.45,102.74,103.76,105.26,103.5,99.46,91.06,89.55,89.41,78.32,79.58,75.4,77.87,73.42,75.52,78.42,76.48,83.55,86.17,87.63,83.97,85.1,85.76,82.48,82.73,81.94,86.04,87.94,87.74,89.02,89.02,89.02,89.78,86.41,86.54,88.88,89.53,85.89,87.23,87.78,86.44,88.69,90.22,92.19,90.1,90.1,86.67,88.5,87.51,88.64,89.49,88.74,88.75,86.49,84.94,85.26,89.6,89.32,90.54,90.54,89.41,91.43,92.29,93.89,95.22,93.86,93.86,97.21,100.61,100.37,104.14,103.59,102.18,101.35,96.76,97.05,96.51,99.78,100.54,100,100.6,99.75,101.51,98.35,99.05,98.6,99.45,99.52,99.34,102.16,101.37,103.09,102.21,101.12,100.35,101.43,103.09,102.2,103.95,103.56,103.57,104.26,104.79,103.72,103.75,101.88,101.63,101.66,101.55,98.72,97.68,99.96,100.14,100.57,99.71,100.09,100.31,102.53,103.49,102.87,101.7,101.73,101.23,102.09,100.75,100.31,102.52,102.46,103.29,102.5,102.02,100.7,100.86,102.71,101.68,100.33,101.98,100.54,102.31,101.94,102.03,102.06,102.54,102.74,102.06,101.04,97.27,97.37,97.86,97.23,96.53,99.18,98.91,98.27,98.29,98.19,99.09,99.49,99.5,100.19,100.72,101.49,100.91,100.72,98.24,99.87,99.78,99.33,97.88,97.59,98.43,95.55,94.49,91.19,91.09,91.03,92.92,95.35,97.27,98.95,98.59,104.87,105.94,106.69,105.49,105.61,106.66,106.73,107.15,106.22,106.7,106.56,107.95,108.07,108.04,108.56,107.47,108.48,108.36,108.23,108.91,108.63,108.5,108.59,108.39,107.27,107.82,108.36,109.02,109.57,109.11,106.12,107.62,108.91,108.91,108.91,110.02,110.2,109.9,109.9,109.68,109.17,111.12,111.47,112.16,111.41,111.15,111.29,112.05,110.76,110.86,110.64,111.52,111.34,110.85,109.34,110.56,108.82,109.46,107.13,108.65,110.48,111.08,112.07,112.49,112.79,112.66,112.27,112.98,113.72,114.91,114.67,113.85,113.27,114.27,113.85,113.52,114.04,113.4,111.9,114.06,114.09,114.25,114,112.92,115.8,116.5,117.55,118.34,117.96,117.85,118.5,118.46,119.01,118.07,117.97,117.76,117.93,117.93,118.98,119.48,120.82,120.6,121.42,121.42,121.42,122.18,121.76,122.4,122.44,121.91,122.07,122.36,122.88,124.1,123.7,121.25,122.36,123.54,123.5,123.73,123.45,123.55,122.99,122.31,123.09,120.77,123.17,123.07,124.14,123.81,121.43,121.47,121.47,123.62,123.3,123.25,121.14,123.08,123.88,123.88,124.2,124.06,124.29,125.26,124.3,125.29,125.81,125.53,125.84,126.09,126.04,126.07,126.04,126.99,127.17,127.5,127.76,127.95,125.65,126.54,126.88,125.42,126.85,126.8,125.85,126.4,125.07,125.51,125.68,125.78,124.71,125.5,122.83,125.18,125.96,126,126.15,124.82,124.19,120.89,121.74,123.91,124.9,126.44,126.24,125.08,126.26,126.68,125.83,126.68,126.72,127.55,128.04,128.46,128.54,128.87,129.44,130.05,130.16,129.32,129.13,128.92,126.92,127.63,128.52,128.57,128.66,128.31,128.96,129.2,129.13,130.08,130.23,129.3,130.66,130.01,128.54,128.54,128.33,128.92,128.98,127.58,128.31,127.11,124.43,126.09,127.71,129.08,127.96,128.18,124.9,125.56,124.57,124.17,122.98,125.1,123.48,126.11,125.34,125.32,124.78,125.65,127.67,128.72,127.75,128.22,128.38,127.88,128.9,128.88,129.98,129.88,130.28,130.8,131.72,132.2,132.61,133.34,134.26,133.93,133.69,133.82,134.1,134.48,134.97,135.44,135.42,134.89,134.06,133.51,131.82,131.59,132.11,125.84,126.46,125.03,128.6,126.41,125.55,127.31,131.59,130.26,129.5,129.22,128.72,127.53,128,129.3,128.05,126.38,128.47,129.77,131.27,131.27,131.95,132.69,131.85,132.51,132.51,133.3,134.4,135.15,133.08,132.5,130.46,131.75,132.82,132.81,131.46,132.38,131.02,131.34,132.31,130.15,124.76,125.49,128.15,128.78,127.3,128.46,129.99,129.92,127.43,125.75,126.8,127.06,129.37,129.15,127.86,125.07,127.51,127.31,126.57,125.37,122.65,122.64,122.27,117.83,122.18,120.76,115.88,117.57,115.14,109.42,108.08,107.86,115.89,112.36,113.45,115.12,115.03,119.69,119.56,120.08,119.45,120.81,119.06,118.88,119.02,119.61,123.15,121.83,120.09,120.58,121.58,120.56,117.69,116.99,118.73,118.15,117.9,117.79,118.43,118.43,118.43,117.88,119.91,120.87,118.16,115.63,114.51,114.92,116.23,117.02,114.85,115.74,114.62,113.75,111.68,108.53,109.39,112.25,111.19,113.96,113.4,115.13,113.57,111.8,112.53,114.11,112.24,113.15,113.15,117.21,118.21,116.6,115.69,116.78,116.43,116.43,117.14,116.59,114.61,110.75,107.78,106.94,108.7,105.48,105.81,106.77,107.52,106.61,105.74,108.72,108.9,109.22,108.14,106.31,106.11,106.24,103.39,105.3,107.35,107.9,106.83,107.3,106.28,104.52,107,108.07,110.39,110.32,110.67,110.67,110.91,110.02,111.02,112.38,114.1,114.1,113.38,114.86,115.54,114.64,115.62,114.33,115.37,115.61,116.22,116.61,117.09,115.58,116.24,114.79,112.57,112.39,112.85,113.07,110.89,109.87,109.61,108.23,106.37,109.07,107.39,107.71,107.77,108.08,109.86,112.21,110.35,109.78,108.99,107.71,107.69,106.69,107.45,105.46,103.04,102.86,102.43,102.63,100.9,102.11,102.84,107.22,106.09,105.65,103.87,103.3,102.79,102.52,103.47,104.06,105.91,106.59,106.82,107.48,106.98,108.56,110.33,110.94,110.92,111.18,111.32,112.35,111.46,110.57,113.5,114.13,115.06,114.72,118.37,119.04,119.63,120.47,119.48,119.35,120.77,120.3,120.93,121.44,121.92,121.93,121.1,121.07,122,122.61,122.41,121.75,121.22,120.65,120.66,121.32,120.68,122.68,122.33,118.03,117.06,117.28,117.01,119.15,117.65,117.46,117.46,117.94,117.2,118.47,116.74,116.74,119.46,122.29,121.84,123.64,125.2,124.85,126.16,126.98,127.73,127.92,128.45,128.45,125.99,126.78,127.73,127.8,127.64,128.44,128.56,127.97,128.12,128.36,130.51,131.03,129.41,129.53,129.52,130.78,129.18,130.51,130.43,131.7,132.23,131.55,131.43,130.79,130.56,131.03,128.59,130.72,130.42,129.73,130.49,132.16,132.74,131.67,131.96,131.89,130.15,126.06,128.61,124.16,126.69,125.09,126.76,128.67,129.11,129.46,127.11,128.15,128.26,130.2,131.87,132.78,132.66,132.79,132.27,132.61,132.61,132.61,133.34,133.37,134.26,135.11,134.4,135.21,135.2,134.93,135.66,135.45,134.71,133.79,134.1,134.14,134.14,132.16,132.63,131.92,133.56,133.82,133.03,132.53,132.62,132.87,132.82,132.8,133.03,133.03,135.25,134.95,133.62,131.2,131.38,133.47,133.47,132.06,129.8,131.01,133.04,132.11,132.17,132.07,132.25,132,132.83,133.78,134.66,134.32,135.24,134.24,133.65,133.02,132.46,131.44,131.72,132.48,133.7,134,135.37,135.34,135.12,133.88,129.95,130.37,130.98,131.9,134.18,135.14,135.4,134.07,134.46,134.23,134.59,135.13,134.87,135.13,133.74,136.86,137.44,137.59,137.59,133.44,132.46,133.33,133.47,131.98,132.85,134.9,132.97,133.25,131.97,131.83,130.1,129.64,130.01,131.1,131.29,130.23,130.36,132.12,133.13,132.79,132.23,131.78,131.7,131.37,130.42,129.89,130.39,130.91,130.54,129.96,131.7,132.17,130.65,130.56,131.58,129.63,129.46,128.24,127.06,127.14,128.06,128.46,127.32,126.03,126.16,126.16,127.53,126.55,129.4,129.27,129.19,127.28,127.7,127.77,126.34,125.87,123.85,124.37,125.1,125.34,124.61,123.53,123.96,124.97,125.91,128.31,128.46,127.97,127.81,128.58,130.14,129.16,130.23,132.06,132.8,132.39,133.57,133.62,133.3,133.92,134.21,134.54,133.99,133.8,134.49,134.86,135.97,135.86,137.02,137.96,137.67,139.19,139.71,139.6,139.4,139.68,139.99,139.12,139.56,139.51,139.24,139.13,139.13,139.13,139.35,138.92,139.14,139.14,136.88,137.67,137.35,138.03,137.46,137.52,136.7,137.86,137.08,136.83,135.49,137.03,136.9,137.87,137.42,140.45,141,142.64,142.76,143.48,143.04,142.74,143.23,143.25,144.35,143.98,144.96,145.12,146.05,144.3,144.91,145.96,146.65,146.57,146.48,146.94,149.41,149.94,149.68,150.34,150.28,150.1,150.62,151.18,150.57,151.26,153.07,152.66,151.72,153.34,153.88,153.65,153.43,153.33,154.1,153.87,155.47,154.82,155.22,155.83,156.37,156.43,156.43,156.43,155.15,155.99,156.04,154.31,155.28,153.58,153.88,152.83,152.47,153.38,151.3,151.22,151.91,151.34,151.92,154.11,153.55,151.98,154.07,153.28,151.43,151.43,150.49,151.44,152.53,154.35,155.03,155.03,156.48,156.29,156.33,156.96,156.09,155.83,155.83,155.3,154.63,155.02,154.95,155.68,154.79,152.73,153.31,153.36,153.97,152.42,154.96,155.98,155.44,154.37,152.78,154.92,151.87,148.91,150.18,151.26,150.33,152.25,151.01,152.35,151.89,151.27,150.86,150.6,151.7,150.98,152.81,153.47,153.22,152.93,150.89,152.59,153.12,155.18,153.34,152.25,150.52,149.86,148.54,150.7,151.3,149.61,148.05,149.63,148.18,148.97,149.95,149.95,142.74,140.68,140.79,143.64,143.67,143.87,143.76,144.47,145.48,147.94,148.95,149.9,149.48,150.33,150.32,151.06,150.68,150.74,151.18,152.82,152.57,153.03,151.17,149.19,148.17,145.8,147.05,146.08,146.58,148.14,149.06,148.55,149.57,148.79,152.12,149.91,150.34,152.03,151.3,154.86,155.93,153.87,152.45,152.73,151.44,152.47,152.93,152.29,153.32,152.95,153.98,155.12,152.22,151.05,152.24,153.44,152.05,151.99,151.48,151.87,152.11,152.93,152.32,150.34,148.55,150.1,149.31,149.87,147.72,149.3,147.79,149.37,146,145.87,148.74,147.55,147.41,146.2,145.54,146.34,147.37,147.7,146.53,145.65,146.43,147.84,149.14,150.12,151.37,152.37,153.17,153.41,152.37,152.61,152.8,152.87,152.23,152.09,152.54,150.14,149.62,149.33,149.33,149.33,149.33,150.75,149.84,149.84,149.84,149.9,153.45,154.22,153.75,154.41,153.16,152.45,153.26,154.85,157.15,158.42,158.92,158.97,160.19,160.55,160.61,159.66,159.88,160.96,162.54,162.69,160.56,162,162.2,164.83,163.87,164.88,165.89,166.34,169.26,169.04,169.85,170.29,168.05,168.05,168.47,167.82,167.64,170.11,168.4,168.12,170.5,165.78,168.91,169.87,168.27,165.77,163.39,164.92,163.96,166.3,167.57,168.78,169.47,167.73,166.9,166.65,168.48,166.53,165.58,164.06,161.5,163.71,163.21,157.34,150.11,143.29,146.89,142.23,148.29,147.31,151.13,152.95,152.83,151.87,151.87,151.87,152.67,156.9,157.4,158.6,159.1,158.84,158.79,158.79,162.63,162.57,161.96,160.94,162.75,163.39,165.93,166.67,166.27,166.54,167.01,167.01,167.85,167.84,166.92,163.9,166.02,166.64,165.5,165.5,165.14,164.8,165.42,166.33,166.49,167.1,167.1,166.64,165.96,164.96,162.8,164.31,162.74,162.07,159.92,161.05,160.69,163,161.61,161.37,163.88,163.19,162.55,163.67,164.42,162.75,164.37,165.3,167.57,167.34,165.66,165.27,164.76,163.03,165.46,164.91,164.41,162.8,164.45,164.79,164.7,164.25,165.53,165.96,163.7,163.7,161.32,161.54,161.96,164.08,164.56,164.07,164.2,165.81,167.23,167.66,167.23,168.73,168.39,168.08,168.88,167.52,165.66,165.95,166.07,164.68,165.15,162.81,163.86,164.53,163.65,165.02,165.21,164.98,165.76,165.88,167.41,165.32,165.23,167.91,167.96,167.46,168.39,168.15,167.55,169.24,169.46,170.17,171.74,173.73,173.91,173.21,172.74,173.85,173.11,170.21,171.34,170.85,172.48,173.92,172.55,174.81,174.99,173.53,174.42,174.61,175.74,175.53,175.58,175.37,174.23,174.76,174.17,174.45,172.67,171.29,174.31,176.19,178.09,176.72,175.21,173.58,170.31,170.54,171.4,169.71,170.13,171.52,174.03,173.96,174.42,174.4,174.97,175.23,175.96,176.14,176.19,175.96,175.65,177.06,176.04,177.01,175.95,174.83,176.68,177.26,176.74,176.92,176.92,176.92,176.92,176.99,178.36,178.36,178.36,182.28,182.53,182.28,181.69,184.55,185.13,185.55,184.79,185.9,185.54,182.35,181.31,181.03,183.28,183.04,183.33,184.46,182.57,181.31,183.02,184.86,184.49,183.72,182.34,184.58,186.45,186.08,185.73,184.98,184.18,183.98,185.3,187.81,186.46,188.67,188.14,188.22,189.96,189.6,188.89,184.23,177.61,180.66,177.95,176.01,174.94,179.62,178.31,176.9,175.91,176.6,177.53,176.53,172.75,169.28,171.53,171.75,173.84,171.27,169.42,170.53,171.39,176.41,175.18,175.18,175.18,173.34,181.96,181.44,182.36,181.71,184.15,182.79,182.58,186.41,184.1,182.48,181.74,181.39,181.04,180.33,179.59,178.98,180.98,180.98,177.36,180.62,185.46,183.79,181.91,181.41,178.74,180.36,180.36,179.33,179.98,180.05,183.89,183.41,185.23,185.23,186.6,186.8,186.33,186.19,185.71,187.95,186.28,187.81,186.54,186.55,186.16,184.94,186.38,190.4,191.69,192.55,193.86,194.58,193.65,194.21,191.72,191.24,192.86,191.45,191.76,194.73,193.32,195.72,197.33,196.88,194.47,190.94,193.38,192.94,192.97,193.25,192.8,193.36,191.73,191.63,193.42,194.38,191.1,193.28,193.31,193.54,192.29,195.23,195.65,197.75,199.61,199.31,200.09,200.75,201.11,201.59,201.06,201.42,201.23,200.95,199.04,198.31,197.62,198.85,198.42,198.65,199.12,197.7,199.58,197.56,195.98,195.77,196.4,196.72,197.06,197.34,194.22,192.91,194.63,192.64,191.91,192.83,194.57,191.9,194.42,194.62,193.86,193.02,193.95,193.9,194.49,192.91,190.03,191.97,192.08,193.01,190.18,188.53,189.97,190.82,189.77,190.49,189.81,190.91,189.09,188.37,191.02,187.31,186.73,188.21,189.7,189.79,191,188.67,190.05,189.08,192.81,191.76,189.88,193.57,194.72,196.74,196.91,196.53,195.35,191.16,189.38,188.13,182.84,186.92,184.75,181.38,185.08,187.37,187.46,188.86,191.11,191.43,190.83,190.43,189.98,191.1,188.35,186.95,186.94,186.94,186.94],"HSCEI":[null,100,99.02,98.03,98.54,97.15,96.95,96.95,96.95,98.21,98.34,99.2,99.2,99.89,99.69,101.36,101.49,101.39,102.05,102.78,102.67,103.35,102.07,102.45,103.51,103.4,102.59,102.71,103.05,102.87,104.06,103.52,103.52,103.52,103.02,102.39,102.25,103.91,103.97,105.12,106.39,106.92,108.32,108.28,110.2,110.4,109.4,110.3,109.91,111.27,111.1,110.01,109.09,108.74,108.63,108.2,107.12,107.4,108.02,108.55,106.6,106.32,108.32,108.92,108.47,111.15,111.02,111.76,112.39,110.42,110.74,110.64,109.42,110.09,110.21,109.35,108.48,108.91,108.91,109.45,108.51,108.48,108.27,107.35,107.79,107.75,107.75,107.75,106.05,105.42,106.19,106.12,106.73,108.47,108.95,108.35,107.91,107.91,107.43,107.43,106.52,104.81,105.41,106.95,107.99,108.31,108.58,110.35,110.17,109.64,108.46,108.42,109.55,109.77,109.72,111.63,111.71,112.13,112.13,111.96,112.14,112.63,111.9,111.99,112.05,112.46,111.85,110.72,111.14,111.03,109.25,109.66,111.09,110.54,109.75,109.85,110.13,111.2,110.85,109.9,110.15,109.45,109.95,108.82,109.61,109.25,108.25,107.86,109.99,111.06,112.75,113.28,113.86,113.57,114.68,114.53,113.9,114.26,113.86,114.37,114.65,113.58,114.33,116.41,116.74,116.18,116.18,116.73,116.99,115.76,113.85,111.64,113.06,113.39,114.23,114.06,112.92,113.53,115.68,115.68,116.69,119.2,119.76,119.28,120.11,119.27,119.17,118.08,118.18,117.51,117.19,117.73,118.49,118.71,118.13,117.22,116.87,118.22,117.48,117.98,118.25,117.3,115.23,115.82,116.53,114.83,115.2,115.2,119.38,120.35,120.35,121,120.22,120.57,120.5,121.44,121.64,122.52,122.15,122.72,119.93,122.05,121.34,120.43,121.36,120.86,122.95,122.1,121.51,122.87,122.47,122.51,121.69,122.97,122.24,124.01,124.03,123.38,122.51,120.51,121.79,122.58,121.84,125.38,126.27,123.94,125.74,124.31,123.6,122.99,121.18,120.9,121.62,121.27,117.87,117.74,119.21,120.71,119.45,121.64,121.77,120.02,120.54,121.87,121.49,122.46,123.05,123.05,123.05,122.68,123.37,123.64,127.44,127.65,128.86,128.95,129.19,129.41,129.76,129.83,131.66,131.68,135.02,135.89,138.27,139.17,139.43,142.45,143.83,141.37,144.92,144.24,141.38,143.2,141.86,142.96,142.34,133.96,131.29,130.73,125.67,125.66,126.76,129.47,132.37,132.37,132.37,130.9,133.96,132.29,134.47,135.52,133.54,130.75,131.24,128.86,126.62,130,128.62,130.25,131.26,134.07,134.6,133.94,134.31,133.82,133.69,133.02,132.22,131.23,128.07,128.8,129.9,126.72,126.69,126.69,126.69,128.15,125.21,125.21,126.37,127.48,130.13,130.14,129.76,129.47,126.8,125.66,126.56,129.24,127.28,126.71,129.3,127.71,126.18,127.41,130.21,130.21,128.76,126.91,125.56,126.36,128.24,128.67,129.18,130.36,132.46,131.37,131.36,129.65,130.46,130.4,130.4,127.67,128.32,127.22,127.93,126.28,124.27,126.48,126.92,129.35,129.45,129.71,131.02,128.46,128.53,128.89,127.09,126.19,125.34,125.34,121.36,121.49,120,119.74,118.36,117.41,114.88,114.76,116.92,116.92,114.8,113.12,112.01,112.17,113.71,114.3,112.54,113.54,113.47,113.03,111.84,111.7,111.12,112.8,113.32,115.88,116.94,116.38,116.65,116.64,116.41,115.87,113.33,112.92,113.01,114.74,115.11,116.36,115.55,113.69,113.45,111.24,110.66,111.02,112.27,113.38,114.57,114.19,113.83,116.67,117.18,117.03,115.81,114.84,114.18,115,112.41,111.7,111.5,110.17,109.11,108.11,110.9,111.67,110.47,111.47,113.42,113.96,116.44,114.33,114.33,116,115.51,116.34,116.34,113.56,113.89,111.38,111.19,109.75,110.03,110.27,106.57,108.75,107.12,107.69,107.69,107.04,107.94,110.77,108.07,107.98,107.46,106.21,105.73,105.58,107.06,108.54,112.86,111.35,112.27,112.37,113.02,110.15,110.24,110.65,109.87,111.46,111.76,112.26,110.51,110.73,110.31,109.7,111.1,111.03,112.3,111.77,112.16,114.91,115.18,113.59,110.67,109.49,108.48,108.18,110,111.47,109.39,109.31,108.03,107.66,106.55,106.66,106.26,106.26,106.26,105.5,105.51,106.91,103.84,103.86,105.91,106.9,107.01,109.38,109.76,110.4,108.68,110.9,111.46,111,112.32,113.12,112.07,112.26,112.89,114.82,114.91,114.75,115.07,116.53,116.83,116.54,116.54,116.54,116.54,115.69,116.33,116.62,118.25,117.95,115.49,117.73,117.39,118.57,119.38,120.66,122.82,121.9,120.98,120.03,121.51,122.23,122.3,122.4,121.01,117.81,119.08,121.07,120.44,120.88,121.52,123.28,123.4,122.75,121.9,121.62,118.6,118.6,119.38,119.27,120.16,122.04,121.92,123.6,123.46,123.46,124.53,124.76,124.22,122.68,123.12,122.82,124.82,125.12,124.27,124.27,124.27,123.87,123.16,121.45,121.55,122.89,121.88,121.88,122.03,122.22,118.62,118.91,117.18,114.52,115.42,115.42,113.66,114.08,114.16,112.87,112.28,112.29,111.98,109.83,110.3,109.85,109.99,109.72,110.35,109.68,110.14,109.19,109.24,109.12,109.12,111.16,112.14,110.82,110.58,110.03,110.12,110.95,113.67,115.33,115.32,115.66,113.43,113.68,115.07,114.9,114.9,115.95,115.33,115.24,115.04,113.25,112.46,113,113.87,113.92,114.45,114.73,114.55,113.88,115.2,113.73,114.15,114.66,115.42,114.6,113.84,114.23,112.72,112.16,109.27,106.45,105.72,105.52,106.03,105.53,105.57,103.97,104.18,104.57,105.22,106.75,106.99,107.46,106.89,107.65,105.74,105.55,105.39,105.52,106.47,106.68,105.97,108.64,109.65,110.14,110,109.85,111.56,111.85,112.86,112.23,110.9,110.65,109.66,109.56,108.63,108.45,107.38,107.83,107.16,107.72,107.72,107.52,107.93,107.15,107.15,107.72,107.38,107.9,110.37,110.96,110.87,111.21,111.8,111.3,111.33,111.16,110.36,111.22,110.52,111.61,111.37,110.65,111.22,112.17,114.18,114.86,114.68,115.48,114.91,112.07,112.89,111.07,110.11,110.08,111.47,112.95,112.13,110.35,110.94,112.23,112.11,112.14,111.53,108.78,109.44,109.35,108.28,108.99,109.89,109.9,109.77,110.9,112.08,114.44,113.82,115.78,116.41,116,116.47,116.71,116.53,116.53,116.53,118.21,118.53,117.93,119.54,118.83,117.9,118.25,116.99,119.12,118.98,120.34,119.9,119.27,119.62,120.59,119.65,115.84,118,115.65,115.9,115.9,115.9,112.13,109.03,108.13,108.42,110.19,110.81,113.66,113.04,112.5,114.13,114.93,114.41,114.71,115.71,114.09,115.19,115.24,113.94,111.59,111.72,110.89,111.86,108.79,110.72,110.72,111.1,113.28,110.42,105.43,107.21,106.34,102.7,101.9,97.44,97.32,92.93,90.38,96.29,92.41,96.98,100.62,99.76,100.37,99.28,101.31,99.31,100.59,100.22,101.92,103.98,102.23,103.6,103.6,103.6,103.98,102.69,102.14,103.64,103.74,101.53,102.11,102.47,101.96,104.28,105.42,106.02,106.02,106.02,101.36,102.41,103.56,103.1,104.2,105.49,103.82,103.86,102.29,102.16,102.7,104.36,104.52,104.01,99.54,99.95,101.32,101.03,100.86,100.96,103.84,104.29,105.25,105.25,106.29,105.69,106.87,107.11,105.01,103.82,101.96,104.2,104.64,104.71,105.32,104.32,105.52,104.92,104.92,104.04,103.03,103.04,103.04,106.19,108.16,113.27,111.93,113.49,113.85,111.31,111.67,109.87,109.72,107.01,107.74,108.71,110.3,108.16,109.03,106.45,106.39,107.2,107.54,106.62,106.01,105.94,107.75,108.3,107.73,106.26,105.49,107.21,107.87,108.18,108.41,109.67,110.09,108.9,107.24,107.83,109.15,108.67,108.76,107.73,107.52,105.5,105.73,105.6,104.96,104.37,103.11,103.8,102.73,102.25,102.98,103.55,103.79,103.96,102.76,103.51,101.8,101.12,100.93,98.95,98.23,99.08,98.01,99.23,99.23,99.23,99.76,100.7,101.68,101.63,101.56,104.31,104.31,104.76,103.08,104.69,105.36,105.47,106.41,106.49,106.92,106.92,105.63,105.21,105.12,103.06,104.92,106.35,106.64,110.65,110.85,112.28,111.79,111.31,111.71,111.35,111.71,111.4,112.35,111.46,111.44,112.63,112.06,111.48,113,113.94,111.36,112.56,111.65,111.78,112.19,110.59,109.92,110.75,109.98,110.37,110.27,109.81,110.47,111.36,110.7,109.84,109.65,110.69,110.14,110.14,108.88,110.34,112.59,113.39,113.23,113.77,115.09,114.01,115.68,116.78,118.45,118.1,119.31,119.54,121.04,123.91,126.18,125.54,123.31,126.29,123.5,123.03,119.68,118.36,120.95,122.58,123.04,122.1,122.08,122.07,122.52,124.71,125.45,125.45,125.45,127.09,129.13,127.15,127.84,125.59,125.76,121.53,123.73,118.76,120.94,119.97,123.19,119.59,119.24,116.31,115.87,116.78,119.75,117.98,117.67,119.63,119.94,121.12,119.15,119.39,117.33,114.55,113.45,115.79,115.55,116.37,115.86,118.45,118.45,118.45,118.45,116.9,117.31,115.91,114.83,114.57,116.14,115.16,116.44,117.13,117.06,114.98,115.51,116.87,115.95,115.98,116.31,116.68,114.31,113.12,113.68,113.22,113.58,112.97,112.47,110.15,111.47,109.18,109.87,110.91,112.5,112.5,112.38,113.01,112.37,113.96,114.63,114.55,113.97,114.98,116.05,115.64,114.32,114.1,113.49,113.3,113.03,113.16,113.52,113.52,112.66,111.54,111.82,112.42,111.38,110.55,112.71,112.74,114.87,114.71,113.59,112.6,112.6,109.98,108.49,108.44,107.18,103.72,104.38,105.02,106.79,106.28,107.43,107.21,105.16,104.16,103.81,105.66,103.89,98.78,93.76,95.78,99.42,97.5,98.59,98.42,99.46,98.16,97.92,98.35,100.3,100.82,99.95,99.02,97.83,95.64,96.62,94.15,92.31,93.09,96.08,95.84,94.37,94.59,94.99,96.97,97.9,98.64,98.11,98.95,99.98,99.78,96.97,99.12,97.56,95.9,94.36,92.98,94.41,91.22,91.24,91.24,92.22,90.86,90.64,92.08,92.5,92.14,92.14,89.98,89.92,88.83,92,92.66,95.03,93.44,93.44,93.44,94.68,94.73,96.47,97.96,97.92,98.8,98.43,97.77,96.02,95.59,94.63,93.97,93.6,93.52,94.54,93.14,92.86,92.99,94.09,95.54,96.24,95.94,97.42,97.07,95.41,94.72,94.29,93.21,92.87,93.02,90.56,89.74,88.37,88.98,89.82,89.28,87.38,90.04,90,91.42,90.58,90.29,88.89,88.1,88.17,86.78,84.93,85.97,86.54,86.63,86.61,86.61,86.53,85.52,85.49,86.97,86.47,86.38,84.64,85.2,86.92,88.33,88.37,90.95,90.84,90.33,89.37,89.22,89.14,92.52,92.79,91.42,89.79,89.88,87.55,86.69,88.17,88.17,88.17,88.17,90.64,90.7,89.89,92.11,92.82,92.76,91.01,90.05,91.64,91.99,90.15,89.29,87.33,87.82,84.8,84.39,84.73,85.03,83.5,83.42,81.17,78.27,76.43,75.92,76.62,74.55,69.22,64.66,72.75,78.22,77.78,76.5,79.6,80.62,79.49,76.91,78.1,79.33,80.35,79.47,79.59,82.06,82.06,80.34,79.15,79.09,76.12,76.71,77.24,77.99,77.99,77.99,75.69,74.95,73.52,73.62,70.59,71.25,71.66,73.06,77.07,77.07,76.74,75.37,75.16,71.9,71.9,70.31,71.48,69.64,71.88,72.08,74.73,74.86,72.85,75.19,74.15,72.68,72.84,72.62,74.78,76.61,78.32,77.56,76.74,76.74,79.19,78.86,81.09,80.32,80.35,77.51,77.44,78.7,76.65,77.8,78.13,79.72,77.45,78.8,80.56,82.54,83.35,81.25,80.96,80.96,80.75,80.7,79.68,79.61,79.74,77.3,75.94,75.45,75.25,73.47,75.7,74.94,75.81,74.97,75.04,74.73,75.87,74.88,74.79,72.71,72.61,70.77,71.14,72.64,72.88,72.03,71.75,70.16,72.05,72.41,71.96,71.04,71.33,70.75,70.96,70.7,70.21,69.33,72.32,73.08,72.57,72.23,72.49,71.19,70.46,69.45,69.22,68.78,67.97,69.99,69.99,70.04,68.33,68.73,67.8,66.93,67.64,66.18,65.42,64.56,64.81,64.94,62.92,62.43,62.45,61.84,61.84,65.73,65.32,64.14,62.1,60.5,60.11,58.72,59.44,59.48,60.78,59.11,58.21,58.26,54.01,54.7,55.09,55.36,53.1,52.15,55.01,56.55,54.6,57.89,59.51,59.16,58.44,57.2,61.95,63.14,66.2,65.74,64.84,64.68,63.38,62.31,62.78,63.27,63.05,62.01,65.86,67.31,67.42,67.25,70.81,70.25,67.93,70.4,72.16,69.99,70.27,70.77,69.6,70.06,69.74,68.34,68.64,70.92,70.14,70.14,70.14,71.52,70.7,70.8,70.8,72.16,74.61,75.74,75.43,76.94,76.7,77.2,77.21,78.05,77.61,77.23,77.51,77.22,79.02,79.02,79.02,79.02,81.38,82.08,79.15,78.4,79.83,79.26,78,75.91,76.37,75.91,77.23,75.25,75.44,75.08,74.11,74.86,73.82,74.59,73.12,72.15,72.44,70.78,70.43,69.5,73.01,72.41,73.28,73.26,72.99,71.03,70.22,68.06,69.59,67.99,69.27,68.45,69.86,68.31,69.16,70.11,72.19,71.75,70.21,71.06,72.64,73.1,73.59,73.29,72.6,72.6,72.8,72.8,72.8,73.39,72.51,72.6,73.01,74.51,73.95,72.74,72.81,71.43,71.1,69.71,70.27,70.49,70.77,70.77,70.54,69.58,70.95,71.78,72.83,71.12,70.57,70.7,70.36,71.59,71.69,70.08,70.91,69.63,70.68,69.73,68.4,66.88,66.88,66.01,66.35,65.08,64.94,67.88,68.25,68.42,69.07,69.06,69.58,69.54,69.88,69.45,71.51,72.15,71.56,70.27,68.7,68.7,67.52,67.29,68.68,68.86,67.86,67.84,69.59,69.83,68.53,66.19,65.46,65.84,66.48,67.35,69.1,69.26,69.26,67.58,67.39,67.2,67.74,66.22,69.74,69.15,70.44,71.89,72.85,72.38,70.42,70.24,71.09,71.11,69.56,69.83,69.99,69.06,67.83,67.23,66.24,66.44,64.91,63.68,64.39,64.59,66.19,65.21,65.96,67.44,67.12,66.87,66.87,68.99,67.55,67.62,66.68,66.68,66.51,66.1,65.84,66.26,66.62,65.57,65.84,65.27,64.4,66.13,64.73,63.68,64.09,63.26,64.92,64.92,62.82,62.12,62.17,63.08,63.34,63.91,64.76,66.18,64.58,63.88,64.33,64.15,62.56,62,62,61.24,61.81,61.87,63.13,62.94,61.9,61.87,62.42,63.91,65.28,64.28,63.78,63.68,62.31,63.24,62.98,65.51,64.59,63.09,64.45,64.17,64.15,65.16,63.79,63.62,62.9,61.44,61.85,60.84,60.22,59.23,59.81,59.3,59.11,58.42,59.29,58.61,58.85,60.19,59.5,59.06,59.27,59.34,57.96,57.96,57.96,59.17,60.87,60.91,59.9,59.44,59.65,59.21,57.87,57.55,57.24,58.02,57.89,57.51,56.42,54.2,54.61,54.14,52.82,54.28,56.52,57.75,56.6,57.11,55.7,54.85,55.16,55.11,55.09,57.8,57.25,56.6,56.04,56.04,56.04,56.88,57.14,58.7,57.92,58.28,59.58,60.81,60.88,60.43,61.32,60.07,59.95,60.49,60.32,58.74,59.9,59.28,59.73,60.7,62.82,62.64,62.37,61.46,61.75,61.03,61.29,62.36,60.8,60.77,61.51,60.49,61.36,61.36,61.36,62.94,62.04,62.04,61.92,61.97,62.25,63.53,63.4,62.08,61.84,60.65,60.71,61.28,60.68,61.57,62.88,64.41,64.63,66.2,66.34,66.25,66.25,67.97,69.13,69.4,68.92,68.18,69.28,70.95,71.4,71.18,71.18,72.56,73.23,73.55,72.02,71.99,70.77,69.75,70.62,70.6,69.24,68.24,67.5,68.97,69.21,69.08,69.22,68.74,68.74,68.13,67.15,67.81,67.31,67.3,67.24,69.56,69.23,68,68.01,68.26,68.4,66.78,66.86,66.86,67.31,68.17,68.33,67.39,66.36,66.27,66.01,67.28,68.98,67.81,66.7,66.5,66.6,65.1,66.04,65.41,64.86,63.53,63.47,64.21,63.22,64.49,64.27,63.09,62.05,61.8,62.65,62.74,63.54,63.67,63.88,63.62,63.73,65.07,65.74,65.42,64.85,65.72,65.67,66.3,66.59,65.74,65.97,66.85,65.59,65.51,64.77,64.47,64.47,63.39,63.63,63.17,63.54,64.11,64.31,65.21,65.21,66.58,67.38,67.46,70.9,71.44,74.83,77.08,79.3,79.3,84.91,83.57,86.13,87.97,79.02,77.78,80.47,80.47,80.04,76.85,76.74,75.81,78.9,77.51,77.75,78.96,77.71,77.98,78.05,78.32,76.94,76.7,77.53,77.8,79.79,77.75,79.69,78.79,77.67,75.26,75.3,73.63,73.7,74.52,74.78,74.87,74.28,72.72,72.46,72.35,74.2,73.12,73.35,74.01,74.68,74.81,74.06,75.36,77.72,77.15,76.55,77.72,75.89,75.32,75.03,75.82,75.52,75.43,76.17,77.12,77.12,77.12,77.14,76.88,76.98,74.87,75.6,75.35,74.44,73.82,73.69,72.84,72.26,73.78,74.04,74.96,75.06,76.4,77.3,75.79,75.65,77.21,77.96,77.95,77.95,77.95,77.95,77.97,80.71,79.89,81.2,82.19,83.91,82.81,85.09,84.5,87.97,87.89,89.49,89.36,87.88,91.51,91.01,89.75,92.85,92.23,88.88,88.91,88.35,91.13,94.38,94.13,92.13,92.45,91.68,91.24,93.75,94.28,96.91,96.76,94.51,92.31,93.46,90.98,91.38,91.63,90.88,89.93,90.15,90.09,88.91,88.91,76.69,78.46,79.57,80.97,82.38,84.11,84.29,82.14,83.39,83.39,83.39,83.95,85.7,85.07,85.32,85.32,85.19,85.28,85.28,86.91,86.91,87.24,87.03,87.64,87.74,90.38,88.55,90.74,89.86,89.42,89.34,90.69,91.45,90.36,90.64,89.1,89.44,89.16,90.38,89.04,88.27,89.96,90.56,91.7,91.12,92.71,92.58,93.62,92.18,91.39,92.18,91.81,90.75,88.81,90.04,90.78,92.5,93.55,92.96,92.53,91.64,91.64,92.13,91.32,90.91,90.9,91.96,90.78,91.53,91.73,92.21,93.74,93.57,93.48,94.89,95.46,95.83,97.58,97.75,96.62,96.9,96.57,95.44,93.8,92.97,93.91,94.52,94.32,94.84,93.93,93.85,94.16,96.62,96.4,95.45,95.39,95.1,95.17,94.77,95.88,97.65,96.6,95.25,94.16,94.48,96.32,96.18,95.56,94.37,95.64,96.32,97.59,98.5,97.78,98.89,99.1,99.11,101.34,99.85,100.02,98.95,98.1,99.71,99.72,98.23,99.83,100.9,100.9,102.68,101.99,101.09,101.09,100.57,100.63,98.82,97.38,95.87,97.68,97.77,95.16,97.49,98.23,97.4,98.21,98.88,99.97,99,99,98.7,96.81,97.77,96.86,96.76,98.79,97.86,99.71,99.91,100.73,101.36,99.24,98.5,96.88,96.63,96.55,94.19,95.87,96.71,96.75,96.77,96.41,96.86,96.96,95.34,96.16,97.13,95.92,94.36,94.56,94.34,95.87,94.16,92.48,93.38,93.36,93.99,94.4,94.12,94.14,94.14,94.14,93.89,94.94,94.12,96.82,96.6,97.61,96.5,95.45,95.55,97.36,98.05,98.37,97.85,97.37,96.45,96.03,96.33,96.24,96.73,96.59,97.62,100.44,100.87,98.38,95.88,95.59,95.54,96.02,95.36,96.81,97.6,97.87,96.88,95.38,95.78,95.78,95.78,95.78,94.61,97.12,95.12,95.4,93.07,93.55,91.89,90.9,89.58,89.24,91.11,90.61,91.97,91.91,91.86,91.56,93.09,93.2,93.3,91.82,90.54,87.72,89.75,90.63,88.59,89.27,88.69,88.43,89.8,89.3,89.3,89.3,89.3,91.63,90.93,91.39,90.83,91.57,92.06,94.03,93.4,93.97,94.44,92.94,92.21,92.66,92.46,91.28,92.98,91.67,91.67,92.65,92.19,92.93,94.18,93.86,93.81,93.79,93.73,93.54,91.77,90.79,91.23,90.86,89.49,90.29,90.29,90.57,89.36,88.32,88.97,89.84,92.53,90.77,89.77,89.08,88.08,87.9,87.84,86.77,88.43,88.44,87.01,86,84.22,84.22,83.57,81.93,81.99,80.34,78.78,80.31,79.81,79.81,80.38,81.3,82.49,82.05,85.36,84.45,84.89,85.17,85.56,86.42,87.83,85.92,88.51,88.28,87.13,88.2,87.34,88.33,89.08,91.06,91.28,90.94,91.36,90.54,90.85,89.74,90.09,91.04,90.05,89.19,88.98,88.07,89.12,89.26,89.45,90.26,91.17,89.45,89.18,90.11,89.65,89.65,89.89,89.36,89.23,88.54,90.34,89.01,88.67,88.37,87.38,87.08,87.48,86.64,86.65,86.33,86.85,88.06,88.3,87.37,87.28,86.22,86.76,86.36,86.8,86.8,84.8,85.02,85.84,85.34,84.59,86.04,86.25,86.32,86.41,85.56,85.83,85.83,84.79,83.88,81.19,81.9,82.38,82.01,82.27,81.89,83.02,83.48,83.87,85.08,88.37,87.37,87.22,87.28,86.28,85.07,83.81,84.28,83.46,82.75,81.2,79.77,79.49,78.69,77.98,79.12,80.72,81.4,81.06,80.31,79.54,78.76,79.14,79.75,79.39,79.63,79.55,80.12,80.12,79.06],"KOSPI200":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100],"Nikkei225":[null,100,99.95,100.48,100.22,100.14,100.14,99.98,100.01,100,98.68,98.52,98.52,98.52,100.99,100.62,100.27,100.27,99.49,99.81,98.63,99.41,98.42,96.97,97.39,98.3,98.64,97.37,96.84,98.23,100.01,100.34,99.83,98.15,98.7,97.49,97.51,97.81,97.47,97.97,97.46,99.89,100.3,99.16,100.19,99.72,99.14,99.23,99.9,99.89,99.85,99.39,98.49,98.55,99.96,100.84,100.35,99.89,99.71,99.24,99.57,101.05,101.2,101.07,100.91,100.97,100.62,100.62,100.28,98.15,98.37,99.29,97.86,98.98,99.05,98.26,97.46,97.85,96.95,97.22,95.86,96.2,96.89,96.63,95.63,94.98,94.51,94.61,94.94,95.01,95,95.98,97.29,98.34,99.42,99.23,98.95,99.53,100.23,100.23,100.23,100.23,102.55,102.28,102.57,102.89,102.49,102.42,102.67,102.13,100.79,100.98,101.43,101.09,101.76,102.12,101.47,101.45,101.43,101.29,102.37,104,103.97,102.98,103.01,102.62,103.16,102.62,102.56,102.49,102.22,102.79,103.44,104.27,103.8,103.66,103.77,103.88,104.25,103.76,104.22,103.26,103.37,103.25,103.51,103.06,102.72,103.5,104.09,103.59,103.6,103.7,103.7,103.09,103.19,103.83,103.6,102.96,102.86,103.35,103.5,102.88,102.7,103.01,103.5,103.24,102.84,103.37,103.07,101.74,101.69,101.69,100.7,101.82,101.69,101.55,100.36,99.96,99.91,100.17,99.76,100.27,100.25,99.8,100.54,101.26,101.5,100.55,99.92,99.78,99.98,99.35,100.75,101.94,102.4,102.09,102.62,102.62,104.63,104.69,104.88,104.61,105.14,104.79,104.46,104.96,104.92,105.15,106.25,106.32,106.33,106.65,106.65,107.33,107.63,108.01,109.04,109.56,109.97,110.11,110.55,110.6,111.83,112.39,111.89,112.05,113.44,113.46,113.46,115.56,116.17,116.17,116.22,118.23,118.11,117.87,116.91,115.36,115.35,113.54,115.21,115.44,114.74,115.54,116.09,116.09,116.23,115.95,115.9,116.47,117.13,117.62,117.04,116.6,114.31,115.96,117.58,118.23,117.86,117.3,116.97,116.25,118.04,117.87,117.99,117.86,118.05,118.24,118,118.09,117.44,117.34,117.34,117.34,121.16,122.23,122.23,122.93,122.61,122.21,121.92,122.23,123.46,123.03,122.48,122.71,122.76,124.34,123.4,122,121.81,121.79,120.05,119.06,121.06,119.96,116.91,111.39,111.57,112.83,110.21,110.21,109.5,109.04,110.64,111.95,114.16,113.01,113.24,112.04,112.84,114.19,115.4,113.75,111.98,109.18,108.46,110.39,109.54,110.14,110.66,112.49,113.23,112.25,112.38,111.73,110.72,110.2,110.2,111.29,106.27,107.04,109.88,108.4,109.06,110.58,110.24,109.75,109.89,111.57,111.17,111.74,112.34,111.78,111.64,112.25,112.55,112.61,114.21,114.38,114.23,113.85,114.83,114.51,115.04,115.81,115.81,116.01,115.83,115.83,115.83,115.8,116.02,115.5,115.96,117.3,117.86,117.61,117.09,117.72,118.19,118.56,118.35,116.95,115.65,115.72,115.88,115.24,113.49,114.44,114.28,115.85,116.18,116.62,117.64,116.98,117.54,117.92,118.38,117.2,117.79,116.9,114.83,116.26,116.97,116.06,115.14,115.16,114.8,114.79,114.96,112.43,112.29,111.94,111.06,112.3,113.66,114.41,113.05,114.36,116.47,116.47,116.99,117.49,117.34,116.99,115.44,116.03,116.56,116.42,117.07,116.2,116.25,117.24,116.04,116.1,116.01,116.81,116.72,116.48,114.93,112.66,115.23,114.45,114.39,114.79,114.42,114.53,115.26,115.51,116.5,117.52,117.59,117.77,117.88,117.85,117.04,116.99,116.39,115.91,114.98,115.32,116.82,116.51,117.63,119.04,119.04,120.72,122.02,122.03,123.03,123.03,123.4,123.88,122.66,124.32,124.97,125.1,124.28,123.58,122.59,122.59,120.97,121.16,116.44,116.98,114.79,116.23,117.73,116.79,116.14,116.56,113.45,113.87,109.63,109.19,109.01,110.6,112.99,111.79,114.65,112.87,114.16,113.84,115.91,114.69,114.79,112.42,112.6,112.38,111.75,112.47,111.25,110.86,111.57,111.57,112.43,113.15,114.31,114.75,115.2,116.36,113.58,112.98,110.83,111.74,109.37,109,111.35,112.45,110.17,110.85,108.84,108.18,105.11,103.94,103.94,98.74,99.62,103.49,103.16,103.16,103.16,103.16,100.83,103.29,104.14,105.29,103.93,104.94,104.94,105.95,105.37,105.16,106.52,106.79,106.3,106.15,106.05,107.07,106.43,106.51,105.96,107.07,107.15,107.64,107.44,107.59,106.96,104.8,104.8,107.54,108.99,108.96,107.73,109.69,109.8,110.47,110.63,110.43,110.96,110.56,111.11,110.23,111.35,112.48,111.98,111.32,110.59,108.37,108.89,110.84,109.74,109.72,110.56,111.25,111.16,111.38,111.38,111.47,108.12,110.45,110.19,108.42,109.3,110.86,110.85,111.92,111.98,112.4,112.17,112.38,111.78,111.91,112.73,114.27,114.54,114.83,113.86,114.43,114.52,114.73,114.43,114.98,114.73,114.73,114.73,114.73,114.73,114.73,114.73,113,111.35,110.31,110.02,109.23,108.59,109.21,108.57,109.53,109.8,109.65,109.7,109.02,108.85,109.18,109.58,108.26,107.94,106.19,105.2,105.19,107.09,107.08,107.65,108.93,109.29,108.91,108.41,108.84,108.88,108.1,109.96,110.63,109.57,109.72,109.24,108.69,109.98,109.66,112,112.13,111.53,111.86,112.09,111,111.15,110.99,111.56,111.78,111.78,111,110.66,108.48,110.65,110.39,111.44,111.9,112.14,111.63,111.42,111.9,110.93,111.03,108.69,106.8,106.1,105.75,106.14,106.62,106.62,105.43,106.46,105.18,105.25,105.99,106.58,106.27,106.32,106.75,104.43,105.44,105.56,105.46,106.72,106.28,106.31,106.43,108.68,109.27,109.88,110.26,111.32,112.16,113.33,113.33,113.4,113.19,113.62,113.8,113.8,113.9,113.5,113.64,112.77,112.14,112.8,112.25,110,110.36,110.18,111.27,110.59,111.09,112.36,112.36,114.46,115.83,115.72,115.93,116.22,116.22,116.62,117.26,117.52,117.87,118.42,117.74,118.17,117.78,117.78,119.85,120.12,120.25,120.57,120.26,121.23,120.2,119.28,120.11,120.7,120.06,119.32,118.75,119.13,120.06,120.47,120.81,120.66,120.06,121.28,120.51,119.25,120.1,120.38,120.77,120.66,120.57,120.74,123.82,123.46,124.04,123.37,123.01,122.76,122.78,122.83,122.58,123.32,122.87,121.93,121.93,121.93,121.93,119.61,121.52,119.61,122.36,122.93,122.93,123.83,123.27,123.36,123.92,124.13,123.01,123.87,122.65,122.81,120.32,119.66,120.51,118.43,119.61,118.41,118.99,120.2,123.05,122.82,122.09,122.09,122.99,122.82,122.09,121.25,119.55,120.62,121.02,120.54,120.54,116.52,115.59,113.13,108.98,110.01,108.67,108.76,109.94,106.95,101.53,102.4,100.08,95.66,89.85,87.63,87.68,86.21,85.32,85.32,87.05,93.25,100.75,96.2,99.94,98.37,97.5,93.12,91.84,91.85,95.75,97.68,99.75,99.71,100.5,98.16,101.22,100.77,99.43,102.56,101.38,99.38,98.64,100.15,99.28,101.97,101.91,101.91,104.09,101.12,101.12,101.12,101.12,101.41,104.01,105.1,104.98,104.46,102.65,103.28,103.78,105.32,106.15,105.93,105.09,106.91,109.64,110.4,112.96,112.77,113.72,115.07,116.56,116.98,117.85,119.47,119.02,119.19,115.83,114.97,110.98,116.4,115.74,115.23,115.86,115.65,116.23,116.15,114.73,116.03,113.37,114.88,114.02,114.15,114.98,117.08,116.56,115.66,116.12,114.89,117.44,116.42,118.27,117.37,116.98,117.09,117.95,117.27,117.27,117.27,117.09,116.78,115.44,115.14,111.9,114.4,116.35,116.05,115.55,115.1,115.1,117.26,117.75,119.84,120.04,119.05,118.81,119.12,117.93,118.14,118.47,120.08,120.05,119.63,117.94,119.27,119.26,119.82,120.95,119.61,119.01,119.96,118.72,119.76,120.64,121.43,120.89,121,120.2,120.41,120.41,120.41,120.34,119,119.6,121.19,121.33,119.5,119.5,118.7,120.16,120.79,120.73,121.88,121.74,121.43,121.65,121.78,121.16,120.67,122.01,121.47,121.85,120.99,121.21,121.1,121.05,120.71,120.26,118.43,120.07,120.07,122.13,124.25,125.38,128.03,128.37,130.66,131.54,130.85,133.53,134.09,132.61,132.13,131.58,131.58,134.87,135.54,136.78,137.34,136.25,138.07,138.14,138.18,137.88,136.83,136.42,138.23,137.91,137.38,137.79,137.56,137.92,138.17,137.95,137.7,136.26,136.72,137.46,137.4,138.41,142.1,141.46,141.46,140.5,139.98,139.46,141.69,145.04,145.04,145.17,146.67,147.92,147,145.57,147.59,147.02,148.22,147.58,148.56,147.14,147.6,145.34,142.59,144.79,146.19,147.65,146.08,148.34,151.48,152.08,152.38,152.38,152.16,155.06,157.04,156.14,155.85,154.72,155.43,155.43,152.94,155.5,149.3,152.9,151.58,152.36,149.12,148.78,148.15,149.62,149.66,150.57,153.18,153.43,154.22,154.19,155.75,153.56,150.37,149.45,146.41,148.08,150.39,151.46,151.71,150.4,151.48,153.88,155.09,153.07,153.24,153.13,153.43,152.25,153.35,152.68,152.79,153,153.01,149.99,146.94,150.45,149.58,150.13,149.43,149.75,149.75,148.51,148.51,148.51,148.51,151.18,151.32,152.15,147.46,145.08,141.48,144.76,143.42,146.42,144.55,144.83,145.96,146.2,147.18,147.63,147.15,150.25,148.75,148.52,149.2,149.78,149.17,149.57,149.29,148.76,149.26,149.21,150.31,151.75,150.98,149.57,149.29,144.38,148.88,148.83,148.83,149.82,149.72,148.51,148.4,147.97,148.36,147.4,147.64,146.21,144.93,144.01,147.25,148.02,147.46,145.76,144.34,142.53,141.17,141.99,141.99,141.99,143.46,144.17,142.17,143.2,140.63,143.19,142.48,142.18,142.92,143.39,143.39,143.74,144.68,144.4,144.2,141.86,141.35,142.19,140.62,139.24,141.71,142.94,142.9,142.99,142.47,143.24,144.78,146.65,147.12,150.14,152.88,154.2,155.56,154.67,156.6,156.94,158.08,157.27,156.3,157.21,157.21,153.8,152.77,152.77,155.91,155.87,155.58,152.28,151.81,148.3,146.61,143.4,141.89,142.66,144.57,146.89,145.51,145.04,147.16,149.83,149.61,150.59,150.79,147.97,148.47,147.42,150.02,149.98,148.55,148.92,152.81,152.16,152.16,153.57,152.63,152.09,150.95,150.03,150.91,152.62,153.48,153.64,153.02,152.56,153.32,153.47,153.47,151.04,152.05,148.2,145.78,143.4,143.99,143.05,144.47,143.95,146.67,148.76,148.06,146.58,147.62,146.55,146.69,149.82,147.13,144,146.99,147.22,148.44,148.36,147.81,149.83,149,148.4,148.4,148.4,151.03,151.19,146.84,146.79,146.79,145.47,148.27,146.84,144.96,146.04,145.65,141.58,143.15,141.86,142.2,139.84,139.23,134.89,137.71,139.18,139.57,141.92,140.41,141.43,140.45,140.63,142.16,142.75,142.75,139.58,138.47,141.54,140.37,139.8,138.71,136.33,136.33,133.86,136.47,136.73,138.37,136.04,136.99,133.94,130,127.78,127.4,132.42,129.7,130.45,130.64,132.79,137.38,138.28,138.28,140.32,144.53,144.89,145.09,144.03,145.62,144.46,143.4,142.6,142.96,143.23,140.97,138.59,139.09,138.25,135.74,138.36,140.05,139.65,138.13,139.09,140.29,142.02,139.71,137.06,137.62,136.01,138.38,138.38,138.23,138.23,138.23,138.23,139.19,135.66,134.87,135.11,132.72,136.22,136.83,137.41,138.71,136.09,137.82,139.17,137.87,137.51,137.13,138.04,141.07,140.61,141.53,141.3,143.09,143.89,144.03,145.53,145.59,143.42,139.1,137.26,135.69,136.24,133.82,132.83,135.28,134.78,134.9,136.55,138.5,139.42,138.16,136.04,133.68,134.81,136.2,134.57,136.54,136.68,138.2,135.75,136.48,137.33,138.08,138.08,138.97,142.67,143.31,143.88,142.77,142.54,142.86,143.37,143.3,144.29,142.23,142.99,143.97,145.23,145.61,144.32,143.39,143.39,147.14,148.81,148.8,150.62,149.18,149.12,148.42,146.65,145.94,146.79,147.63,143.7,145.33,144.79,142.58,142.52,142.36,142.4,141.38,144.66,145.43,147.12,147.49,143.39,143.68,142.09,142.09,142.72,140.78,139.96,139.96,136.24,136.96,134.91,136.19,133.69,135.12,139.13,139.79,140.77,139.77,139.77,136.08,136.06,135.24,139.63,138.01,139.97,140.49,139.2,138.6,139.04,140.46,141.39,140.95,139.71,142.19,142.67,142.59,142.59,140.2,141.89,143.66,142.86,141.47,145.68,144.13,144.27,144.47,143.96,143.8,144.04,144.92,144.92,146.3,145.78,145.16,144.46,144.16,145.49,143.18,143.4,143.73,142.7,142.13,143.81,143.51,144.09,145.13,144.59,141.88,140.39,136.94,136.01,136.63,135.23,136.1,136.32,135.77,134.5,134.5,134.5,134.5,132.55,133.09,133.88,133.88,134.92,136.31,136.33,134.63,133.1,134.73,138.09,136.1,136.87,138.68,140.71,141.2,141.04,141.14,141.4,140.85,140.95,141.24,141.79,142.74,142.7,142.29,142.18,142.63,141.37,142.27,141.75,142.76,141.81,141.91,141.61,139.7,139.7,141.5,141.35,141.46,141.83,141.74,143.95,145.55,145.91,146.61,147.53,145.06,143.46,140.31,140.35,139.22,140.89,138.89,138.89,141.57,141.33,141.15,141.62,141.84,143.72,143.2,144.54,145.29,145.8,143.36,141.6,141.84,142.43,143.93,144.75,145.13,146.86,146.97,147.72,147.45,147.71,147.23,147.38,147.52,146.47,146.68,148.74,150.11,150.29,150.29,150.29,150.29,149.22,150.73,150.11,150.13,151.48,152.7,153.82,155.11,157.59,158.8,160.23,159.57,158.15,158.76,159.35,160.99,161.48,159.21,160.55,162.49,166.06,167.55,164.49,163.09,166.31,167.18,170.19,172.68,172.6,173.73,172,172.1,173.06,171.46,168.97,168.54,167.71,171.09,171.3,171.07,173.98,172.27,171.84,168.92,166.94,165.92,165.99,164.65,167.1,166.96,166.96,167.48,169.56,167.47,166.51,168.55,168.46,168.38,169.53,168.85,170.98,172.55,168.59,165.76,165.93,166.25,166.88,165.99,167.38,167.38,165.25,166.17,163.74,163.01,162.11,162.7,164.2,164.99,166.42,163,165.81,166.11,166.66,168.13,168.6,169.78,170.28,171.34,170.05,168.07,167.35,168.94,168.58,170.96,172.84,172.84,171.34,170.22,167.88,167.01,168.44,166.56,166.86,164.28,164.2,163.7,161.01,157.35,160.17,159.76,159.76,163.63,164.61,167.49,166.57,163.18,165.15,165.16,162,161.12,159.78,160.11,161.18,157.73,159.74,158.22,159.06,162.89,164.68,164.68,168.59,166.34,165.8,168.27,167.87,167.95,168.53,172.77,172.28,173.11,172.09,171.92,172.42,172.42,173.32,172.4,172.2,171.75,172.6,172.32,171.29,168.94,172.39,169.36,166.53,169.02,169.29,169.71,168.48,169.94,168.85,171.22,173.58,170.82,170.96,171.4,171.67,173.6,172.87,172.49,172.49,172.49,171.58,172.04,172.04,174.03,177.52,180.66,183.38,185.05,183.59,182.86,182.8,185.37,188.38,188.22,186.72,186.77,184.27,185.69,185.9,187.03,185.62,186.37,187.38,186.38,186.17,190.01,190.18,190.18,195.68,194.34,196.68,198.38,198.29,197.74,197.22,201.53,201.53,202.22,202.25,202.09,201.88,205.71,206.74,206.68,206.64,204.1,204.57,200.09,199.98,199.45,200.03,199.51,204.84,206.19,206.19,210.38,210.75,208.31,208.22,210.1,207.04,208.08,205.16,205.34,203.35,205,200.98,202.81,205,204.02,203.3,203.72,202.22,198.29,195.67,196.28,191.06,192.97,193.56,198.24,193.95,195.53,195.53,197.96,197.28,197.08,197.08,197.08,200.17,196.91,196.25,197.05,196.79,197.7,197.85,200.61,199.92,201.38,200.75,199.05,201.55,199.19,200.5,200.27,198.73,196.14,198.38,200.62,200.18,198.39,199.49,199.39,201.22,201.71,200.38,199.58,200.06,196.39,198.35,198.81,199.13,198.94,200.01,201.91,204.46,202.78,204.02,204.27,206.56,209.17,210.88,210.88,210.2,214.32,215.62,217.64,212.31,212.31,212.75,211.83,206.82,206.5,204.11,204.08,201.82,195.19,194.15,198.28,198.58,201.54,196.52,185.09,162.15,178.73,180.86,179.53,180.53,180.53,186.75,187.84,189.3,196.19,192.71,196.19,195.62,196.95,197.74,196.43,197.35,197.78,197.73,199.2,199.48,199.4,190.96,188.94,187.57,186.67,186.38,183.6,189.85,188.55,188.55,186.6,187.52,191.51,194.44,194.44,195.56,195.2,200.64,205.29,195.45,199.23,194.88,198.71,199.14,202.73,200.7,202.45,202.98,204.14,204.14,205.71,201.95,200.56,200.92,200.79,197.99,196.41,196.6,195.42,198.99,200.52,202.45,201.44,196.14,196.14,198.31,203.5,202.98,203.6,203.77,202.96,199.58,198.63,199.18,197,198,197.68,196,197.33,199.89,198.14,196.56,197.66,196.94,198.51,202.3,202.44,203.06,201.49,201.85,202.91,202.94,205.4,203.44,203.38,202.9,201.44,200.06,199.48,201.85,201.21,201.69,203.95,207.62,205.63,205.63,205.63,205.63,202.6,206.6,206.08,204.14,202,202,198.31,198.16,198.82,198.19,200.52,201.16,204.35,205.96,205.82,203.94,201.11,203.16,203.67,203.97,198.55,199.98,200.15,201.36,199.92,199.99,199.99,200.83,203.4,201.79,201.92,202.41,201.87,199.36,199.87,199.87,197.09,196.6,197.19,191.51,194.76,192.42,192.87,194.34,190.13,190.86,189.64,189.78,189.63,190.98,192.75,195.07,194.59,194.59,194.2,193.85,194.73,196.01,194.83,191.33,183.58,183.62,184.14,179.04,174.12,160.49,170.16,163.46,178.39,173.11,175.16,176.63,174.84,177.19,179.01,176.69,176.38,179.72,180.6,184.04,184.73,184.73,185.79,187.89,189.84,189.84,189.84,189.57,190.34,193.3,194.03,196.81,196.53,194.6,194.6,193.28,193.44,192.25,190.64,191.54,193.45,194.44,194.43,198.1,195.68,193.14,193.01,194.56,193.57,194.53,196.32,196.95,198.04,196.76,195.01,197.47,198.63,200.43,198.38,197.94,197.69,199.94,200.72,204.03,206.95,208.69,206.1,204.95,205.07,205.2,204.05,204.57,205.25,204.35,203.96,203.39,204.51,204.44,205.66,205.24,205.24,205.01,212.21,215.59,213.68,211.32,209.65,209.55,211.69,210.29,207.67,209.01,210.27,211.63,215.56,215.56,220.18,223.05,219.83,223.59,225.32,224.45,221.06,219.63,219.75,220.65,218.51,219.16,220.75,220.19,217.46,218.08,216.17,219.47,221.73,224.95,224,225.95,228.71,230.75,230.75,231.44,230.86,233.51,232.18,234.49,234.49,235.19,235.84,233.77,232.17,231.6,229.63,231.62,235.91,247.12,247.15,246.04,250.4,247.87,247.87,241.47,245.72,248.84,245.25,253.52,254.19,254.15,250.72,254.11,260.36,258.85,264.46,264.55,270.15,270.15,265.43,258.81,262.27,259.14,262.42,262.06,263.2,264.32,259.66,259.39,251.03,250.18,256.81,250.63,250.63,250.81,255.44,258.58,259.03,254.13,254.13,257.02,263.02,260.25,260.72,261.09,260.82,258.48,262.03,258.58,254.54,255.2,252.57,255.18,259.79,259.84,259.49,259.82,261.58,260.43,259.47,259.47,259.47,267.16,270.7,267.83,263.48,267.72,267.72,276.01,280.09,278.9,278.01,276.19,273.13,272.02,276.73,277.54,272.59,274.9,275.03,275.12,274.84,271.4,282.05,279.85,277.4,279.64,290.52,297.15,297.15,297.09,293.5,292.8,291.56,294.54,296.21,292.9,292.9,295.45,301.96,302.83,303.33,299.25,290.08,279.6,284.92,286.69,271.78,279.61,283.62,280.67,277.4,277.05,276.79,284.72,275.1,275.1,265.53,269.33,277.04,276.29,275.1,267.44,263.2,276.99,270.41,273.82,275.31,275.39,290.23,288.1,293.41,291.23,298.32,299.64,306.78,301.4,303.2,305.91,307.13,304.83,307.8,312.03,308.83,308.83,305.57,306.75,306.75,306.75,306.75,323.87,323.25,321.72,323.4,326.13,322.94,316.52,313.47,312.1,308.25,317.94,326.47,335.85,335.01,335.03,333.45,341.88,345,343.97,352.57,347.77,343.22,330,337.18,330.8,331,340.29,357.29,357.73,360.3,366.23,367.25,372.94,359.71,356.55,373,357.51,358.06,361.12,363.25,354.27,359.48,359.45,351.82,344.41,349.17,353.37,346.59,349.17,354.37,344.49,330.6,330.6,341.38,340.78,342.36,333.03,334.68,321.45,316.65,318.89,331.74,328.61,329.66,341.73,338.55,338.16,345.19,345.19,348.04,352.09,354.17,356.78,347.72,336.71,341.3,340.27,337.75,339.45,341.54,340.87,342.28,341.79,341.3,331.56,330.98,335.14,342.25,336.42,335.77,336.43,329.94,327.26,327.22,329.48,330.58,335.13,335.13,335.13,335.13,337.68,342.06,339.56,337.51,344.07,355.43,352.09,360.53,364.33,360.99,355.87,355.81,355.81,349.35,349.18,332.07,336.7,334.6,330.27,333.08,324.25,323.14,320.55,326.11,329.64,333.28,326.22,325.14,325.14,320.54,314.82,296.04,302.95,311.63,315.7,313.48,315.15,307.52,303.39,304.23,306.4,290.89,290.89,302.27,293.86,296.37,302.62,309.62,311.09,312.52,317.56,308.98,307.32,309.32,305.94,308.3,296.71,302.47,302.47,300.87],"S&P500":[null,100,100.2,100.56,100.31,100.13,100.25,100.25,100.48,99.64,99.61,99.15,99.15,99.99,100.56,100.48,100.84,100.48,100.48,100.76,100.55,100.73,100.73,100.43,100.61,100.25,100.59,100.32,100.97,101.78,101.71,101.62,101.01,100.92,100.95,101.01,101.74,101.53,101.55,101.62,102.21,102.57,103.11,103.52,104.04,103.95,104.12,104.12,104.75,104.64,104.68,104.84,104.95,104.68,106.11,105.48,105.54,105.19,104.89,104.65,104.73,105.07,105.11,104.76,105.63,105.46,105.32,105.11,103.81,104,103.89,103.8,103.7,104.45,104.56,104.87,104.63,104.46,104.52,104.2,104.4,104.32,104.39,104.24,103.85,103.14,103.14,104.03,103.73,103.55,104.33,104.01,105.14,105.78,105.73,105.79,105.59,105.77,105.89,105.76,105.82,106.25,106.26,106.15,106.27,106.04,105.88,106.39,106.32,104.38,104.77,105.48,106.02,106.22,106.48,106.95,106.99,106.99,106.86,106.81,107.62,108.02,107.88,107.58,107.75,107.78,107.69,107.59,108.07,107.96,107.72,107.75,108.65,107.93,107.86,107.81,107.98,108.02,107.14,108.09,107.16,107.32,107.57,107.57,107.73,106.72,107.4,107.5,107.42,108.2,108.4,108.91,108.9,108.97,109.56,109.54,109.5,109.38,109.7,109.73,109.63,109.48,109.4,109.67,109.72,109.48,109.69,109.87,109.6,109.56,107.98,108.12,109.2,109.15,109.3,107.61,107.42,107.54,108.61,108.24,108.01,108.19,108.24,108.34,108.84,109.46,109.68,109.68,108.85,109.19,109.17,109.01,110.19,110.56,110.64,110.52,110.72,110.89,111.01,111.08,110.74,110.81,110.57,110.57,111.03,111.16,111.57,112,112.25,112.39,113.02,112.9,112.69,112.96,113.16,112.97,113.07,113.27,113.34,113.43,113.46,114.04,113.59,113.78,113.24,113.39,114.3,113.94,114.05,114.23,114.25,114.6,114.75,114.73,114.89,114.46,114.36,114.47,114.21,113.58,114.51,114.21,114.35,115.1,115.01,115.01,115.25,115.21,116.34,116.3,117.25,117.01,116.89,116.45,116.44,116.78,117.42,117.8,117.98,117.93,117.45,118.5,119.14,118.75,118.65,118.89,118.83,118.83,118.71,118.8,119.02,118.4,119.39,120.15,120.63,121.48,121.68,121.84,121.71,122.56,123.39,123.39,122.96,124.11,123.91,124.46,125.46,125.73,125.66,125.74,127.23,126.37,124.99,125.05,124.97,122.32,117.31,119.36,118.76,114.3,116.01,117.62,117.93,119.51,120.95,121,121,120.29,119.63,119.75,121.67,123.1,121.53,120.18,118.58,119.18,120.5,120.82,120.76,121.3,123.4,123.25,122.46,121.76,121.67,121.87,120.14,120.32,120.1,117.08,114.62,117.74,115.7,115.36,116.95,116.95,114.34,115.78,117.12,117.93,115.34,115.73,117.66,117.01,117.98,117.64,118.59,119.85,119.95,119.27,118.25,118.26,116.67,116.89,118.11,118.24,117.27,117.57,116.72,116.46,117.95,118.36,118.33,119.47,120.59,120.8,120.91,120.08,120.57,120.46,120.15,121.03,120.65,121.05,120.8,120.52,120.52,119.12,120.63,119.8,121.1,121.65,121.73,122.78,122.69,123.07,123.2,123.42,122.92,123.22,123.1,122.84,122.34,122.55,121.77,122,120.33,120.59,119.55,120.29,120.38,120.75,120.16,120.16,121.19,122.22,123.3,123.73,122.85,123.92,124.06,123.93,124.42,124.69,124.2,124.08,124.31,124.9,126.04,125.66,124.83,124.11,124.72,124.59,125.21,125.79,126.23,126.59,126.55,126.37,125.47,124.97,125.77,124.81,125.8,126.22,126.53,126.79,126.74,126.52,127.31,128.28,128.32,129.05,128.48,128.5,128.5,128.28,127.92,127.46,127.17,127.42,127.89,127.94,128.61,128.65,127.93,128.62,128.78,129.79,129.74,129.29,129.12,128.69,129.05,129.05,129.52,129.47,129.56,128.5,127.79,127.74,127.56,123.37,120.83,122.54,121.82,124.44,124.41,122.62,122.57,122.05,121.37,117.63,119.82,117.74,116.97,118.8,120.09,121.36,120.59,121.27,122.03,124.61,124.3,123.16,120.73,120.55,119.64,120.91,121.18,119.16,117,117.35,117.35,116.58,118.4,118.78,121.51,121.25,122.24,123.57,119.57,119.57,119.39,116.61,116.81,116.77,117.4,117.38,115.14,112.75,112.76,111.02,109.27,107.02,104.12,104.12,109.28,110.22,110.08,111.02,111.16,108.41,112.13,112.91,114.01,114.48,114.99,114.98,114.37,115.6,115.86,116.74,118.27,118.27,116.6,116.86,117.02,118.01,117.08,116.91,118.73,119.75,119.86,120.67,121.24,120.97,119.84,119.92,120.01,121.55,121.92,121.6,122.92,122.92,123.1,123.32,122.89,123.68,123.83,123.73,123.66,123.31,124.16,123.68,123.54,122.74,121.74,121.48,123.26,123.62,124.48,124.38,125,125.46,125.44,125.07,126.43,124.03,123.93,124.82,124.24,124.68,125.52,126.98,126.98,127.25,127.52,128.11,128.24,127.46,127.91,127.91,128.76,128.68,128.74,128.45,128.65,128.65,128.78,129.92,129.64,129.59,130.19,130.33,130.46,129.48,129.2,130.45,129.87,127.72,127.52,127.13,127.6,124.53,125.52,126.26,127.38,126.64,125.78,126.85,126.49,124.98,125.15,125.15,124.11,123.25,123.51,121.88,121.54,124.14,125.16,125.93,127.25,127.84,127.8,127.54,128.06,127.85,127.97,129.21,129.6,130.83,130.66,130.44,129.2,129.04,129.53,130.28,131.28,131.66,132.67,132.67,132.43,131.79,131.95,132.55,132.85,133.47,133.49,133.04,132.17,132.64,131.82,132.19,133.1,133.72,133.02,134,133.79,133.44,131.99,130.8,129.85,125.98,127.62,127.72,130.12,129.25,127.66,129.59,125.8,126.11,127.93,129.48,128.45,129.51,129.44,126.09,127.47,127.06,127.89,129.52,129.6,129.6,128.71,130.1,131.79,131.91,131.9,131.94,132.9,133.28,133.18,132.77,133.11,133.15,133.16,132.51,132.49,131.38,132.19,131.87,131.16,131.83,130.21,127.88,128.9,130.73,130.15,128.12,129.29,130.12,131.54,131.36,132.67,132.4,132.77,132.25,133.15,132.68,133.06,133.31,133.86,134.6,134.49,134.93,134.52,135.82,136.32,136.16,136.26,136.63,136.98,136.71,136.92,137.02,137.14,138.19,138.26,138.18,137.66,137.44,137.74,138.78,139.08,139.66,139.66,139.1,137.9,136.98,137.85,138.06,139.32,138.88,138.73,139.13,140.32,140.33,141.34,141.38,141.32,141.95,142.65,142.78,142.75,142.75,143.48,143.49,142.66,143.08,144.28,143.26,143.76,143.36,144.06,145.02,144.61,145.62,145.4,145.67,146.89,147.45,147.45,147.06,147.11,147.27,145.94,143.65,145.09,144.96,145.42,142.84,143.88,146.04,147.68,148.17,147.37,148.45,148.7,149.66,149.42,149.69,149.69,149.26,149.96,149.39,147.81,142.86,138.53,138.01,131.92,130.83,136.85,133.01,138.62,133.92,131.63,121.63,127.64,121.4,109.86,120.06,105.67,112.01,106.2,106.7,102.07,99.08,108.38,109.63,116.47,112.55,116.32,114.46,109.41,111.91,110.21,117.96,117.77,121.78,123.55,123.55,122.3,126.04,123.26,123.98,127.3,125.03,121.19,123.97,123.9,125.63,127.48,126.81,130.18,128.98,125.36,125.89,127.03,126.14,127.6,129.75,129.77,127.11,124.89,126.32,126.82,130.82,129.44,131.6,130.58,130.88,130.88,132.49,134.46,134.17,134.82,135.32,136.44,138.3,137.83,141.45,143.15,142.03,141.28,132.95,134.69,135.81,138.38,137.88,137.96,137.19,138.08,138.67,135.09,136.57,133.26,135.21,137.3,137.99,138.61,138.61,140.82,139.29,140.38,139.59,141.05,139.73,141.6,142.89,142.4,142.81,144.01,144.25,145.08,143.29,142.41,143.46,142.53,144.3,143.76,144.86,145.9,146.43,147.37,148.32,148.41,148.82,147.63,149.7,149.39,149.37,149.77,150.12,149.46,149.93,150.45,151.96,152.5,154.06,154.32,155.35,155.01,156.18,158.58,153.01,151.76,151.76,147.55,150.52,147.88,147.96,149.84,150.62,149.93,148.67,147,145.3,146.83,143.35,143.78,146.07,148.43,147.71,148.93,149.72,148.29,150.95,148.84,151.43,152.64,153.99,156.52,155.53,154.5,154.26,154.28,151.76,152.48,152.15,152.94,153.47,150.61,150.16,144.86,146.59,144.81,146.6,149.21,152.49,155.46,155.42,157.24,157.02,158.22,156.64,158.77,160.62,159.85,158,158.63,157.55,158.44,161,160.74,160.74,161.13,160.39,162.19,162.48,162.38,163.82,163.5,163.96,162.65,162.44,162.24,161.53,163.62,163.91,164.85,164.27,163.63,163.29,163.41,163.99,163.99,165.42,165.05,165.28,166.34,163.89,165.05,165.99,168.45,169.38,168.27,168.34,168.72,168.09,166.88,166.88,168.24,170.58,170.64,170.12,170.74,170.48,166.11,167.73,164.49,167.13,169.45,169.62,171.46,172.13,173.4,173.21,173.15,173.44,174.26,174.26,174.16,174.1,173.33,173.01,171.67,171.89,173.84,169.58,168.78,172.79,171.4,169.16,166.89,170.14,169.23,171.63,172.66,174.46,174.63,175.77,175.49,176,173.4,173.29,174.51,173.18,172.23,173.14,176.01,175.86,175.31,175.94,178.02,178.02,180.59,180.42,180.68,181.45,182.85,182.81,183.41,182.66,184.69,185.36,184.37,183.12,184.82,183.12,185.12,185.45,185.41,185.25,186.51,185.17,185.67,184.43,184.56,186.07,187.44,185.49,183.88,179.93,182.12,184.84,184.37,182.8,182.27,184.19,184.04,185.87,185.47,185.82,186.04,186.18,186.18,186.09,186.36,185.68,187.32,187.17,187.21,186.87,187.73,188.1,188.44,188.06,187.05,186.97,184.51,187.1,188.06,187.85,188.94,189.57,190.01,190.06,190.32,191.31,192.75,192.75,192.36,193,191.35,193.51,194.18,193.49,193.72,193.09,191.63,188.59,191.45,193.03,193.42,195.38,195.84,194.92,194.89,195.7,194.65,194.29,195.88,194.97,196.15,196.47,196.29,196.48,196.73,197.55,197.87,198.39,196.99,194.87,195.11,196.7,198.38,198.68,199.12,197.96,199.7,200.56,200.29,200.35,200.92,200.85,200.85,200.17,199.91,198.99,197.45,197.9,196.76,198.43,198.12,196.32,192.98,192.83,194.66,197.03,197.31,196.77,192.76,193.06,190.76,192.95,190.45,192.45,193.24,194.85,194.47,193.14,192.67,193.25,196.55,198.02,198.69,200.15,200.89,201.49,201.27,202.23,202.6,201.57,203.56,203.95,204.32,205.07,206.4,207.26,208.03,208.22,207.49,205.78,205.9,207.38,207.38,208.18,207.64,208.34,208.05,207.39,207.73,208.21,208.21,203.48,206.16,202.25,199.86,202.7,200.99,203.34,207.56,208.2,206.7,208.67,206.77,205.22,208.58,206.75,204.63,202.3,205.89,207.99,209.28,209.28,212.18,211.97,212.26,211.63,211.07,212.42,212.28,208.17,207.97,207.13,206.83,208.72,209.31,206.33,206.5,206.5,202.7,200.74,198.52,194.77,195.31,192.93,192.64,191.6,196.27,199.97,201.35,203.24,198.29,199.31,198.57,200.24,203.15,199.47,195.68,194.93,198,198.18,193.98,192.59,192.59,190.64,187.13,189.93,194.18,193.7,190.71,194.26,193.24,191.71,186.05,184.7,189.45,188.64,186.19,184.81,188.77,192.99,195.37,197.65,197.57,199.8,197.35,200.18,201.19,202.63,205.11,203.82,200.63,201.32,202.94,200.4,198.45,199.29,198.77,195.41,194.74,196.92,194.53,194.53,194.49,197.61,197.49,194.58,189.18,190.26,184.9,185.29,189.87,182.99,184.02,184.91,190.44,183.65,182.6,176.75,177.19,174.27,174.05,178.2,177.5,181.08,173.76,172.75,172.77,175.98,174.55,176.2,179.7,184.15,184.15,182.99,181.63,184.97,181.95,182.52,184.26,182.27,177.93,172.75,166.05,165.43,167.84,162.39,162.74,162.74,166.73,166.51,168.1,173.23,172.72,169.24,169.12,167.64,169.41,169.41,169.68,170.28,172.83,172.69,170.7,169.12,168.36,167.86,171.08,169.65,174.34,175.37,177.1,175.44,175.67,173.65,178.19,180.35,182.91,182.4,181.18,184.01,183.87,183.57,183.35,182.57,186.45,186.32,189.55,190.3,190.66,189.28,189.71,187.26,183.25,182.84,183.38,185.96,179.7,178.5,176.53,175.15,175.67,173.79,173.79,173.08,176.25,177.42,180.13,182.03,174.16,174.75,172.77,171.53,172.71,170.76,167.84,166.42,163.56,161.87,161.52,164.7,161.22,158.79,162.9,167.88,167.54,165.83,161.18,159.98,158.93,158.41,162.52,158.68,162.88,164.74,163.64,162.34,166.19,168.17,170.9,169.64,168.61,172.76,171.47,170.77,166.5,164.74,166.98,168.59,169.53,166.01,175.21,176.83,175.25,176.78,175.32,174.78,175.61,174.93,177.3,178.35,178.35,178.3,175.55,175.27,180.69,180.53,180.32,177.09,174.54,174.22,175.53,174.24,176.72,178.01,176.94,172.53,170.6,169.07,169.24,171.76,169.28,170.27,170.27,169.58,167.54,170.47,170.03,170.03,169.35,170.63,168.64,172.5,172.36,173.57,175.8,176.4,177.1,177.1,176.74,173.99,172.66,175.93,178.02,177.89,177.86,179.82,180.27,177.93,180.53,182.42,185.1,183.19,182.06,184.41,182.36,180.75,181.15,183.22,183.17,183.68,181.15,180.64,180.64,177.02,176.75,177.69,175.82,176.36,175.82,174.99,176.32,179.16,179.29,176.54,176.79,173.53,171.01,170.75,173.57,172.36,175.38,173.45,175,177.27,174.35,174.87,175.86,176.15,175.87,178.37,179.39,181.98,182.66,181.6,181.14,181.79,181.79,181.97,181.97,181.21,183.62,183.24,183.84,184,183.99,182.89,183.06,183.21,180.31,179.62,183.14,184.65,184.58,182.44,181.16,179.85,183.18,183.26,182.42,183.24,182.93,182.64,183.18,182.01,184.17,185.91,185.64,185.67,183.59,182.25,183.84,186.24,186.24,186.24,185.11,186.93,189.65,189.27,189.71,188.99,190.16,190.38,192.15,193.48,193.64,196,195.28,195.28,194.36,193.34,194.05,192.57,191.7,193.9,193.83,194.7,197.09,197.32,197.32,196.93,195.37,194.81,195.28,196.6,198.05,199.73,199.53,200.29,201.72,202.2,200.83,200.89,201.7,202.27,202.24,200.94,202.93,203.22,202.68,199.88,199.37,198.31,200.1,199.26,197.86,197.9,197.69,198.83,196.53,195.05,193.54,193.52,194.85,194.31,196.45,193.81,195.11,196.33,199.18,199.94,199.62,199.98,199.98,199.14,197.76,197.12,197.4,198.73,197.6,197.84,199.51,197.09,197.23,196.8,194.95,191.76,191.32,192.09,189.26,189.3,190.41,189.9,189.91,187.3,188.82,188.58,190.8,192.01,193.01,193.84,192.63,191.66,193.69,193.67,191.07,189.45,187.07,186.75,188.11,185.41,183.22,182.34,184.53,185.72,187.68,191.22,193.01,193.35,193.9,194.09,192.53,195.53,195.37,199.09,199.41,199.65,199.91,201.38,200.98,201.79,201.79,201.91,201.52,201.72,201.53,202.29,203.48,202.38,202.26,201.47,203.08,203.91,204.71,205.65,208.46,209.01,208.99,209.94,211.17,208.07,210.21,210.56,210.56,211.45,211.76,211.83,211.23,210.04,208.36,207.64,208.02,210.96,210.64,211.84,211.7,211.85,211.85,211.06,209.88,211.73,214.33,214.8,215.43,215.61,216.74,216.6,218.24,218.11,214.59,217.27,219.6,218.9,219.4,221.21,221.34,222.61,222.4,219.35,221.46,222.74,221.67,221.67,220.34,220.62,225.28,225.36,224.51,224.89,224.52,225.69,227.5,227.23,224.91,226.07,228.4,226.91,226.65,229.19,228.75,228.09,226.61,228.05,229.33,231.38,232.12,231.8,231.09,230.44,232.43,232.69,232.69,232.22,230.54,230.79,227.95,230.48,230.39,230.72,228.54,230.24,226.89,224.17,223.7,222.41,221.92,219.98,221.9,224.55,224.6,223.57,225.85,226.57,223.01,222.24,224.27,227.09,229.43,229.74,229.74,230.91,231.29,231.23,232.35,235.07,234.59,234.86,235.07,235.66,235.02,233.29,234.92,234.92,234.98,233.25,231.86,233.72,233.98,234.33,237.11,237.06,236.79,237.41,238.05,240.07,240.64,240.54,242.39,243,243,242.38,242,241.26,242.21,242.59,242.81,241.82,242.47,243.97,245.21,245.21,246.55,246.8,246.98,249.5,247.31,248.68,249.38,250.98,247.48,245.55,243.79,246.42,246.04,240.34,239.11,241.76,241.96,240.76,244.56,241.21,236.78,229.68,232.06,230.26,235.57,236.67,236.68,240.67,241.59,245.48,245.97,248.36,247.87,248.92,246.7,249.53,248.75,249.14,247.65,247.64,250.14,250.14,244.85,244.46,243.72,239.52,242.29,243.37,245.97,247.81,249.15,249.46,249.53,248.81,253.03,252.54,253.25,253.89,253.41,254.44,254.12,255.19,252.82,252.85,252.43,254.69,252.25,254.69,256.5,255.97,257.52,259.51,257.53,258.74,258.69,259.72,259.25,259.12,256.74,257.29,257.22,257.9,258.31,257.46,252.67,253.7,252.99,256.09,262.57,264.52,265.52,265.77,265,265.07,263.46,259.98,261,262.04,262.04,263.44,264.36,265.15,266.67,265.66,265.66,267.15,267.8,267.92,269.54,269.04,269.71,268.05,267.26,269.44,267.98,267.98,268.99,267.95,260.05,259.83,262.65,264.57,267.49,267.49,267.38,264.42,261.59,260.47,259.89,263.17,264.62,261.68,262.09,262.09,258.05,258.46,258.76,263.5,262.94,265.57,265.57,267.89,269.54,270.97,270.2,266.26,268.71,267.45,268.87,267.51,265.47,267.39,268.44,269.41,266.86,268.66,268.75,268.02,270.81,270.79,270.79,271.45,272.1,270.92,266.3,264.97,263.73,263.77,259.58,263.7,259.06,255.89,258.74,254.13,255.54,248.64,246.76,247.97,244.52,249.72,251.33,248.65,251.33,250.78,250.99,255.42,255.82,252.97,252.13,247.16,248.52,249.46,251.14,238.99,224.71,224.18,220.66,241.66,233.3,237.52,239.41,238.99,233.64,233.95,233.95,228.43,234.17,238.07,242.9,244.69,244.84,246.26,246.63,248.18,251.84,250.23,248.31,249.38,250.83,250.65,258.81,260.69,260.96,262.03,263.87,264.1,263.08,258.83,258.72,256.98,256.98,262.24,260.78,261.82,261.8,262.88,264.4,264.42,263.03,265.73,265.97,267.43,266.7,267.72,264.69,267.18,264.95,264.87,264.87,264.29,266.83,269.8,269.8,271.96,273.38,274.79,274.48,275.79,278.08,278.08,275.9,275.7,277.37,278.13,277.22,277.61,276.51,277.39,278.88,278.86,279.25,279.43,281.61,281.8,282.92,282.97,282.14,281.78,280.74,276.25,280.33,278.96,280.99,280.77,282.96,282.25,285.45,286.38,286.46,285.63,285.6,283.93,283.24,282.11,286.39,285.17,286.35,287.03,287.94,286.1,286.1,284.12,285.57,287.95,287.04,287.64,288.41,289.28,291.73,291.59,292.96,292.58,292.3,293.7,295.14,296.44,294.81,293.97,292.49,294.22,295,296.2,297.21,297.39,297.41,298.5,297.36,299.09,298.27,290.18,294.71,294.25,295.43,293.57,295.12,298.27,298.28,296.69,298.42,300.77,304.47,305.17,305.15,302.13,302.92,303.44,299.88,300.98,297.61,297.99,302.58,303.21,303.4,298.37,298.22,295.49,293.05,294.15,289.57,292.42,296.94,299.63,301.7,301.7,303.32,301.7,302.44,303.34,303.67,304.26,303.2,302.94,304.98,305.61,302.36,301.87,301.15,297.66,300.02,302.67,304.62,306,306.99,306.99,306.9,305.82,305.4,303.16,303.73,305.66,307.56,306.5,306.52,308.51,308.99,308.39,306.75,307.54,307.34,307.34,301,304.49,306.16,306.26,307.8,309.05,309.03,308.63,307.3,308.96,306.36,304.81,301.07,307,308.44,307.42,307.41,302.59,302.74,302.74,303.06,304.74,303.88,305.99,302.81,305.13,307.61,305.96,304.64,304.76,301.88,304.22,302.5,298.49,300.96,300.32,300.07,295.5,293.71,296.69,297.43,293.38,292.57,288.14,291.44,290.35,291.93,286.84,282.05,280.94,289.12,291.19,291.52,291.52,292.81,293.03,300.38,302.23,301.89,304.96,308.55,311.02,311.83,315.58,314.83,312.83,316.11,314.8,317.31,317.7,316.15,316.02,319.26,320.19,318.89,321.48,326.17,324.93,327.67,328.28,327.76,329.67,332.2,328.09,327.85,325.66,329.17,329.74,330.97,330.97,332.99,333.04,334.96,335.69,336.57,337,334.52,335.88,326.99,327.97,327.12,321.82,327.46,329.11,334.55,332.64,328.6,332.17,332.17,330.94,326.18,325.86,325.83,325.68,329.5,332.11,331.4,331.4,331.4,333.8,332.31,331.38,334.07,335.48,332.82,334.07,335.35,333.64,330.27,329.63,332.55,332.1,328.08,328.24,328.3,328.99,324,329.38,331.69,336.59,342.62,342.04,341.44,343.55,343.35,342.25,343.15,345.38,344.8,342.99,340.63,341.35,338.39,339.86,338.91,339.99,339.92,342.37,341.52,340.39,337.96,339.52,343.11,341.82,341.82,339.83,338.18,336.2,339.09,337.46,335.94,334.44,338.24,338.81,343.86,343.86,341.27,341.18,342.92,340.28,339.71,338.85,339.51,342.01,344.27,346.27,345.51,343.89,345.94,345.75,345.67,341.84,342.95,339.2,340.59,341.56,343.53,339.38,337.62,339.97,342,342.95,341.9,335.69,333.98,335.19,340.5,325.66,326.69,334.35,333.07,337.43,336.23,334.87,328.45,325.08,324.33,317.79,306.03,320.5,318.9,318.09,318.09,323.17,325.27,327.9,327.77,327.98,323.16,319.85,321.38,321.43,312.06,312.93,309.32,309.32,309.32],"SK하이닉스":[null,100,97.31,97.31,96.98,98.06,99.78,98.38,98.38,97.74,96.34,96.34,98.71,101.83,100.22,101.19,103.45,106.79,107.22,111.21,109.05,108.41,106.25,106.25,105.28,106.9,105.93,109.48,111.21,111.42,114.87,114.87,114.87,115.73,116.38,113.79,115.73,115.73,114.87,117.67,113.58,107.76,109.27,104.42,103.23,106.9,108.62,107.54,109.7,109.05,108.19,102.37,99.14,100.65,100.65,102.8,101.51,106.36,105.17,103.45,103.45,106.03,109.91,108.41,105.17,105.93,100.75,102.59,102.48,104.85,104.42,106.68,109.27,109.48,110.56,109.7,108.84,111.64,109.91,108.41,106.47,107.33,105.6,105.28,105.6,107.22,107.33,106.03,108.19,107.44,110.78,112.07,112.93,112.93,115.73,115.52,116.38,116.38,119.4,119.4,120.47,120.47,122.63,122.63,119.83,121.55,119.18,119.83,119.18,117.89,120.04,116.81,120.69,118.75,120.26,120.26,123.06,124.78,123.71,122.84,121.55,123.06,120.91,120.91,121.77,122.2,125.65,123.92,126.72,127.8,130.6,130.39,135.34,137.93,139.66,140.09,140.09,145.47,149.14,144.83,147.63,145.26,142.89,141.81,146.55,146.77,143.53,145.04,148.71,148.49,152.16,153.23,153.45,152.59,153.02,153.66,153.45,157.33,151.72,143.97,147.41,139.22,142.24,141.16,146.55,141.16,137.93,138.15,142.89,138.36,138.79,132.33,140.3,140.3,142.46,143.1,144.4,144.83,146.98,146.55,146.77,147.41,146.34,145.69,147.63,147.84,148.06,146.77,150.65,154.53,153.88,156.47,159.05,160.99,163.15,165.52,166.38,171.77,170.69,173.92,179.09,179.09,185.99,185.99,177.59,179.31,178.66,178.66,178.66,178.66,178.66,178.66,178.66,191.16,192.03,190.73,185.56,181.47,179.96,174.35,170.26,175,182.54,176.29,176.08,169.61,168.97,171.98,177.16,183.84,179.74,181.9,179.96,177.59,179.31,177.59,176.72,177.37,179.74,176.72,177.8,178.88,176.94,183.19,187.07,182.54,183.41,179.09,178.02,177.59,165.52,166.81,170.47,167.89,167.03,163.79,169.61,169.61,167.67,165.52,163.79,163.15,166.38,172.84,172.84,165.95,165.3,165.3,159.48,161.85,164.87,164.87,165.09,167.46,166.16,170.91,168.53,165.73,157.11,156.47,160.34,156.68,160.34,159.7,162.07,157.97,153.23,153.66,156.03,163.36,162.72,162.28,157.54,158.41,160.34,155.6,151.29,151.29,153.23,159.27,158.19,160.56,167.46,167.24,167.24,167.24,164.87,162.72,165.73,163.58,166.59,167.03,169.61,165.52,165.52,166.81,168.75,177.59,178.23,179.96,179.53,182.97,193.97,195.47,193.1,193.53,193.75,193.1,190.52,190.95,179.09,181.03,175.43,173.06,173.06,175.22,175.22,176.29,173.28,178.66,173.06,173.71,173.28,175,181.03,181.47,181.03,178.45,182.33,189.44,181.9,181.9,176.94,177.59,186.42,187.72,182.11,182.11,179.09,178.66,178.88,178.88,179.96,179.74,184.91,185.56,184.05,182.33,187.5,186.85,189.44,192.03,192.03,205.39,203.88,205.17,203.66,204.31,204.74,201.29,196.98,193.53,196.12,196.12,195.91,190.52,192.24,190.52,190.52,185.99,187.5,181.03,181.25,189.22,190.73,192.89,182.76,181.68,183.62,179.96,184.7,180.39,185.56,183.19,185.78,183.84,188.79,188.15,187.07,184.48,191.38,192.46,190.95,192.46,194.61,189.44,176.08,180.17,173.49,179.09,185.56,185.13,185.99,184.48,179.31,179.53,171.12,173.92,171.98,168.1,161.85,162.5,163.58,163.58,160.99,160.56,160.99,168.97,171.98,174.78,176.29,179.96,177.59,178.45,178.23,178.88,173.71,175,172.41,169.83,163.58,164.87,165.09,161.85,160.56,167.46,166.38,168.1,169.83,170.47,165.3,165.3,165.3,165.3,161.64,157.54,158.84,154.53,154.53,150.86,151.51,153.45,153.45,151.51,148.71,156.03,151.51,150.22,151.72,148.06,152.59,150.86,148.92,143.75,139.44,144.4,143.97,146.98,146.98,147.2,156.47,151.94,151.08,152.59,157.11,157.11,160.56,154.96,151.72,154.74,151.08,150.43,145.47,146.77,149.35,149.35,152.8,152.59,154.96,154.09,150,151.94,148.71,146.98,142.24,143.97,141.16,139.87,142.67,141.16,133.19,134.05,131.68,129.96,126.29,129.31,130.17,130.17,129.53,132.76,130.39,130.39,130.6,124.35,125.65,126.51,127.59,137.07,140.73,140.3,133.84,137.93,139.66,139.87,139.22,144.4,143.53,143.97,151.94,160.78,154.74,158.19,163.58,159.27,163.58,163.58,163.58,163.58,165.3,158.41,159.7,163.58,164.22,166.81,159.05,160.99,158.84,163.15,165.3,165.3,162.5,162.07,158.84,150.86,150.86,151.08,150.22,146.77,146.77,143.75,143.53,145.91,143.97,145.04,146.77,146.12,146.55,151.94,163.58,164.01,157.11,156.68,158.19,155.82,159.91,165.09,164.66,172.2,168.97,170.26,167.89,167.67,169.4,168.97,168.32,171.77,173.28,172.84,170.69,176.29,173.49,174.57,169.18,172.84,169.4,172.41,170.26,170.26,173.92,173.28,173.28,172.2,173.06,163.79,160.34,158.41,160.78,160.56,154.96,154.31,152.8,151.51,148.49,146.55,145.69,144.18,142.03,142.46,142.03,140.73,143.53,140.3,140.3,140.3,140.95,143.97,144.83,141.59,136.85,135.99,137.28,136.64,144.83,145.04,142.03,144.18,143.75,148.49,151.29,149.78,150.86,153.88,148.92,151.29,147.41,145.26,150.43,157.11,162.72,160.99,164.22,164.01,160.78,160.99,165.52,168.97,169.83,167.24,170.69,171.98,165.95,170.04,165.73,167.46,164.01,162.5,155.17,157.97,155.82,157.97,160.56,160.56,165.73,165.73,164.66,161.85,164.66,163.36,159.05,160.34,154.74,157.33,157.97,157.97,166.81,167.24,165.95,172.41,178.88,176.51,181.68,179.09,178.02,178.02,178.02,171.34,171.12,172.84,178.23,177.16,178.45,179.74,176.51,179.53,175.43,177.16,176.72,171.34,171.34,173.06,173.06,174.35,174.35,170.26,172.41,173.49,175,177.59,174.57,166.81,167.03,170.47,167.46,172.41,178.66,178.66,178.88,175.65,176.72,179.09,182.54,183.41,179.96,180.17,177.37,175.22,179.31,179.74,179.74,183.62,184.27,183.84,178.23,174.35,176.08,176.08,177.37,178.23,178.45,174.35,173.49,169.61,167.46,169.83,173.71,173.92,173.92,173.71,179.74,189.44,190.95,200,200.43,201.72,204.74,203.88,202.16,202.16,204.31,206.9,202.8,202.8,204.09,203.66,203.23,202.59,209.91,213.36,213.15,216.59,216.59,211.64,213.79,213.36,215.3,214.01,217.67,212.72,212.72,212.72,207.54,210.99,202.59,201.51,204.09,209.27,210.56,216.59,214.01,212.93,215.09,215.52,219.83,225.22,226.29,219.83,223.06,224.14,221.98,214.44,211.21,203.88,200,189.44,198.49,200,203.23,204.53,199.57,199.57,192.03,184.27,178.45,177.8,173.71,173.28,157.54,148.71,161.21,149.57,169.61,182.11,173.92,179.53,180.39,179.53,168.97,172.41,171.55,179.09,184.91,182.11,183.19,181.25,175.43,177.37,177.37,175.22,181.25,176.72,175.22,180.82,178.02,175.43,178.02,179.74,180.39,180.39,180.39,174.57,174.57,177.59,177.59,183.19,182.11,184.7,180.17,173.71,176.51,174.78,178.23,181.25,179.74,175.22,175.43,176.51,175.43,180.82,175.65,180.17,179.53,191.16,189.01,194.83,196.12,193.53,195.69,190.73,183.62,176.72,184.05,187.07,185.78,184.05,182.97,181.25,185.34,181.68,182.33,180.17,183.41,183.84,181.9,184.05,185.34,182.76,180.39,178.88,178.45,178.88,178.66,178.88,178.23,178.66,177.16,181.25,179.31,177.59,180.39,178.45,179.09,179.31,183.84,178.45,176.29,175.86,173.92,174.78,173.71,175.43,175.22,174.57,173.92,172.84,172.84,168.32,161.64,154.74,160.56,162.72,165.95,169.83,170.47,167.67,161.85,162.07,162.72,169.61,169.61,168.97,171.12,166.59,165.09,168.97,172.41,176.51,175.65,177.16,180.39,182.11,175.22,180.17,181.68,178.66,177.8,181.03,181.03,181.03,181.03,179.31,178.88,179.74,178.66,178.66,184.27,190.09,186.42,187.72,183.84,186.85,183.62,180.6,179.53,180.82,179.31,178.02,178.66,176.08,172.2,171.55,175.43,179.31,185.56,185.99,185.34,186.42,187.5,189.87,193.32,211.21,211.42,211.21,211.64,208.62,215.52,212.5,209.48,214.22,212.93,210.13,216.59,234.91,240.3,247.84,254.31,247.84,259.7,251.08,248.92,252.16,253.23,253.23,257.54,255.39,250,242.46,250,254.31,254.31,248.92,250,255.39,255.39,271.55,281.25,282.33,289.87,297.41,286.64,278.02,286.64,281.25,274.78,280.17,281.25,281.25,283.41,276.94,290.95,278.02,276.94,265.09,264.01,269.4,280.17,280.17,269.4,274.78,269.4,270.47,271.55,271.55,271.55,284.48,285.56,280.17,271.55,286.64,294.18,298.49,293.1,320.04,304.96,304.96,311.42,316.81,306.03,301.72,292.03,294.18,286.64,295.26,301.72,294.18,302.8,301.72,306.03,297.41,297.41,290.95,287.72,286.64,290.95,284.48,289.87,285.56,302.8,303.88,308.19,308.19,309.27,310.34,301.72,296.34,300.65,295.26,296.34,296.34,297.41,298.49,285.56,286.64,285.56,283.41,290.95,280.17,280.17,275.86,283.41,284.48,284.48,278.02,279.09,280.17,265.09,257.54,253.23,255.39,253.23,260.78,260.78,264.01,264.01,257.54,265.09,265.09,270.47,269.4,273.71,276.94,271.55,278.02,276.94,276.94,274.78,264.01,265.09,275.86,273.71,276.94,279.09,272.63,268.32,262.93,262.93,267.24,271.55,276.94,271.55,269.4,274.78,268.32,264.01,265.09,269.4,266.16,261.85,257.54,258.62,265.09,266.16,266.16,261.85,256.47,255.39,252.16,257.54,255.39,252.16,250,245.69,245.69,242.46,250,258.62,260.78,258.62,254.31,250,242.46,227.37,216.59,218.75,218.75,218.75,224.14,220.91,220.91,221.98,226.29,223.06,224.14,223.06,223.06,229.53,232.76,229.53,230.6,228.45,225.22,228.45,221.98,226.29,229.53,231.68,231.68,224.14,230.6,230.6,230.6,230.6,227.37,224.14,225.22,223.06,215.52,221.98,215.52,215.52,210.99,207.97,206.25,202.59,202.59,197.2,198.28,202.16,212.07,209.27,210.56,210.99,207.54,212.28,215.52,219.83,218.75,229.53,221.98,229.53,231.68,227.37,228.45,230.6,231.68,234.91,233.84,231.68,229.53,239.22,241.38,238.15,237.07,240.3,257.54,256.47,257.54,253.23,248.92,250,245.69,251.08,258.62,254.31,255.39,261.85,258.62,266.16,259.7,261.85,260.78,266.16,267.24,262.93,259.7,268.32,273.71,274.78,275.86,271.55,274.78,273.71,282.33,282.33,282.33,276.94,270.47,269.4,273.71,268.32,275.86,276.94,279.09,276.94,273.71,272.63,273.71,269.4,256.47,256.47,254.31,254.31,244.61,259.7,259.7,259.7,259.7,267.24,268.32,265.09,265.09,265.09,279.09,284.48,285.56,273.71,281.25,286.64,283.41,283.41,283.41,283.41,264.01,265.09,265.09,265.09,269.4,278.02,278.02,257.54,254.31,254.31,254.31,254.31,250,250,250,250,267.24,267.24,266.16,266.16,259.7,254.31,254.31,258.62,260.78,254.31,250,252.16,251.08,243.53,244.61,241.38,240.3,239.22,243.53,237.07,232.76,234.91,242.46,242.46,243.53,238.15,232.76,239.22,233.84,235.99,242.46,238.15,237.07,235.99,235.99,231.68,231.68,237.07,238.15,234.91,242.46,238.15,242.46,244.61,239.22,242.46,243.53,233.84,232.76,221.98,228.45,230.6,232.76,232.76,230.6,230.6,230.6,224.14,228.45,227.37,223.06,213.36,213.58,210.99,209.91,207.76,203.66,205.17,198.71,194.4,197.41,204.74,205.39,202.59,196.12,188.58,192.03,199.35,198.49,202.37,204.31,201.94,201.08,202.59,202.59,212.72,217.67,215.52,219.83,220.91,215.52,215.52,216.59,215.52,214.22,210.99,209.27,207.97,210.13,210.13,212.28,207.54,204.96,197.84,201.08,201.08,201.08,208.41,209.27,206.25,207.76,205.17,201.72,200.86,202.8,204.96,199.35,200.86,205.17,199.14,197.63,196.34,197.84,194.83,194.83,194.83,194.83,204.31,200.43,198.28,196.55,193.97,189.66,189.66,185.34,179.96,177.8,176.72,175,174.14,179.09,179.09,185.78,193.53,193.75,196.55,196.55,194.4,202.59,204.53,205.82,205.17,206.47,200.22,194.4,195.04,197.84,201.51,202.37,193.97,179.74,178.23,180.82,182.11,178.23,182.11,186.42,189.01,192.24,192.03,201.51,195.91,197.41,197.2,189.01,190.52,185.99,183.62,183.62,187.28,183.41,179.09,180.39,183.19,182.54,176.51,174.57,174.57,170.04,169.83,175.65,174.78,177.37,176.29,172.84,168.97,170.26,168.75,168.1,170.69,167.67,165.95,165.95,163.79,161.64,161.64,163.15,162.93,174.57,175.43,179.09,185.34,186.42,188.15,187.07,184.7,184.91,185.34,183.41,184.27,188.79,188.79,188.79,196.98,196.98,197.2,195.47,190.73,196.98,196.98,198.71,192.03,195.69,204.53,204.53,201.51,195.26,201.29,197.63,200.22,198.28,199.35,196.55,192.03,199.78,196.12,193.97,192.67,192.67,189.87,188.15,193.32,191.59,187.07,184.48,179.53,181.68,174.78,170.47,170.26,181.03,180.39,180.17,187.28,190.73,188.15,184.27,190.52,187.28,191.38,190.95,187.93,182.11,182.33,180.6,192.03,195.47,197.84,194.61,191.16,192.46,190.73,188.79,190.09,189.01,192.03,187.93,184.27,188.36,191.38,192.89,192.89,194.4,193.53,191.16,191.16,191.16,188.15,187.28,185.99,187.93,186.21,194.83,198.06,201.72,209.7,211.64,210.99,210.56,223.06,235.34,235.34,237.72,234.05,237.72,237.72,234.27,234.27,232.76,236.42,248.71,247.41,257.54,256.03,256.47,256.25,247.41,250.22,248.06,245.69,244.83,244.61,243.53,246.34,250.43,248.28,253.45,254.09,251.51,245.26,240.95,237.72,244.4,248.71,245.91,254.31,252.59,253.88,253.23,251.94,248.06,245.69,244.4,243.53,267.24,275.86,265.95,269.61,257.54,258.62,258.84,262.72,255.6,255.39,255.39,248.49,247.63,247.63,249.57,247.41,252.59,250.86,251.08,250,260.56,251.08,249.78,255.6,257.33,262.5,258.62,256.9,257.33,254.74,255.39,245.04,249.78,251.51,255.39,263.36,263.79,256.47,256.9,254.31,251.08,252.8,252.16,247.84,247.2,247.2,247.2,247.2,247.2,248.71,259.05,259.48,259.48,257.54,256.9,267.67,268.75,267.46,280.17,280.17,270.91,271.98,267.24,273.28,274.78,258.62,256.68,256.68,250.65,259.27,270.04,271.12,286.64,281.03,275,275.86,281.25,284.05,280.17,289.01,285.13,279.96,283.19,284.48,282.97,280.39,275.86,281.68,283.19,281.03,288.58,285.78,282.54,271.34,270.69,270.69,274.78,277.8,282.33,282.76,294.61,301.72,301.72,297.84,302.8,302.8,303.02,303.02,303.66,302.59,304.96,304.96,306.9,294.83,293.97,296.34,293.1,296.12,287.72,293.1,289.01,289.01,284.7,282.33,293.53,304.53,307.33,303.45,304.96,296.12,293.1,290.95,295.04,290.3,285.99,290.73,285.13,297.41,297.41,307.76,307.76,307.76,323.28,320.47,320.91,316.38,326.08,322.41,321.12,337.28,347.84,348.71,331.47,340.52,336.64,336.64,358.84,357.33,351.08,355.39,370.47,359.05,357.11,352.59,348.92,347.41,354.09,345.26,337.28,366.38,365.95,365.09,380.6,390.52,384.05,394.4,399.78,401.51,386.21,405.17,393.97,390.52,394.18,394.18,406.03,403.88,405.6,385.99,385.13,392.89,373.49,369.83,368.53,387.5,367.67,383.19,379.09,375.43,375.43,374.14,373.28,373.28,387.07,383.62,378.02,387.72,396.12,399.35,399.35,415.95,409.27,409.7,413.79,426.08,431.03,428.02,434.27,436.42,436.42,421.77,407.76,418.53,416.59,417.46,417.46,447.2,448.28,457.97,463.36,478.45,476.29,480.6,505.39,503.23,511.85,504.31,480.6,484.91,510.78,509.7,509.7,507.54,500,508.62,495.69,508.62,503.23,514.01,515.09,519.4,502.16,495.69,502.16,475.22,457.97,451.51,441.81,441.81,449.35,409.48,413.36,421.55,407.11,419.4,416.59,373.28,336.42,352.8,364.87,352.16,369.61,381.47,392.03,402.37,402.37,430.39,417.89,430.39,415.09,411.85,399.78,387.07,377.16,386.42,365.73,374.35,375,362.72,333.62,343.53,337.07,338.36,335.13,338.79,363.79,350.86,350.86,350.86,350.86,329.31,338.58,349.14,352.37,356.25,389.87,396.12,376.29,376.29,364.44,364.44,375.22,398.49,383.62,383.62,402.37,400.86,400.86,415.73,406.68,422.41,403.66,411.42,404.74,422.41,427.16,433.19,422.41,410.13,420.26,401.51,392.67,418.1,416.38,421.98,421.98,432.11,415.09,400.43,394.18,372.84,384.05,370.04,367.67,367.67,363.79,380.82,381.47,381.68,362.72,347.2,344.61,342.24,355.39,362.07,372.84,360.13,364.01,367.24,370.26,379.53,378.23,386.42,396.55,395.47,377.16,363.15,365.52,363.15,363.15,366.59,376.08,374.78,374.78,368.97,392.03,430.6,420.26,419.61,441.81,438.58,418.75,420.26,427.16,452.59,462.28,456.9,469.83,485.99,473.06,476.29,476.29,476.29,476.29,476.29,429.31,411.42,411.85,428.45,438.58,437.5,426.94,430.39,428.66,449.35,452.59,456.9,452.59,470.91,456.9,451.51,441.81,432.11,437.5,429.31,409.91,409.91,401.08,416.16,414.66,414.66,404.96,404.74,428.66,430.39,440.73,443.97,437.5,442.89,452.59,464.44,455.82,448.28,461.21,446.12,429.53,410.99,424.57,426.51,419.4,392.67,355.17,365.3,355.6,394.83,389.66,388.36,389.22,375,377.16,377.16,380.6,374.57,390.09,384.27,397.41,392.24,389.66,382.54,382.54,400.86,400.86,400.86,411.21,410.13,409.7,420.26,427.8,443.97,432.11,440.73,429.74,435.34,432.11,424.35,431.03,437.5,436.42,448.28,456.9,440.73,447.2,447.2,468.75,483.84,483.84,493.53,496.77,517.24,507.54,507.54,534.48,536.64,531.25,530.17,553.88,559.27,600.22,616.38,631.47,612.07,629.31,615.3,601.29,600.22,582.97,584.05,607.76,605.6,640.09,634.7,646.55,643.32,637.93,580.82,579.74,587.28,578.66,579.74,580.82,573.28,564.66,565.73,567.89,589.44,556.03,556.03,567.89,557.11,564.66,552.8,575.43,579.74,599.14,595.91,595.91,576.51,566.81,550.65,528.02,540.95,559.27,563.58,560.34,578.66,579.74,551.72,561.42,565.73,572.2,589.44,596.98,620.69,655.17,661.64,707.97,713.36,750,718.75,766.16,766.16,756.47,778.02,770.47,768.32,725.22,752.16,748.92,775.86,852.37,852.37,852.37,852.37,852.37,852.37,922.41,894.4,886.85,910.56,975.22,1003.23,1046.34,1032.33,1037.72,1031.25,1099.14,1153.02,1122.84,1202.59,1224.14,1204.74,1336.21,1262.93,1247.84,1278.02,1250,1306.03,1334.05,1329.74,1318.97,1206.9,1306.03,1228.45,1211.21,1230.6,1122.84,1120.69,1118.53,1129.31,1172.41,1142.24,1159.48,1202.59,1189.66,1168.1,1172.41,1243.53,1219.83,1265.09,1217.67,1230.6,1193.97,1142.24,1187.5,1189.66,1178.88,1250,1258.62,1267.24,1267.24,1290.95,1379.31,1403.02,1403.02,1459.05,1500,1564.66,1599.14,1629.31,1603.45,1614.22,1590.52,1599.14,1614.22,1629.31,1646.55,1601.29,1594.83,1627.16,1653.02,1586.21,1724.14,1812.5,1855.6,1959.05,1788.79,1954.74,1939.66,1814.66,1808.19,1911.64,1887.93,1853.45,1913.79,1896.55,1896.55,1896.55,1896.55,1926.72,2045.26,2049.57,2165.95,2193.97,2368.53,2286.64,2286.64,2023.71,1829.74,2028.02,1991.38,1801.72,2021.55,2058.19,2004.31,1961.21,2099.14,2090.52,2275.86,2183.19,2170.26,2010.78,2125,2144.4,2010.78,2010.78,1881.47,1739.22,1933.19,1788.79,1887.93,1909.48,1974.14,2226.29,2150.86,2213.36,2241.38,2377.16,2448.28,2489.22,2431.03,2512.93,2637.93,2635.78,2640.09,2633.62,2784.48,2801.72,2786.64,2771.55,2771.55,3118.53,3118.53,3450.43,3564.66,3633.62,4051.72,3954.74,4258.62,4245.69,3920.26,3965.52,3760.78,3760.78,4181.03,4183.19,4183.19,4422.41,4834.05,4933.19,5028.02,5092.67,5086.21,5086.21,4952.59,4461.21,4118.53,4773.71,4413.79,4528.02,4633.62,4931.03,5133.62,5433.19,5786.64,5956.9,6290.95,5506.47,5648.71,6286.64,5760.78,5663.79,5711.21,5517.24,4713.36,5226.29,5049.57,4743.53,4474.14,4711.21,4698.28,3976.29,4122.84,4487.07,3969.83,3969.83,3801.72,3956.9,3943.97,4135.78,3790.95,3913.79,3340.52,3019.4,2849.14,3702.59,3377.16,3398.71,3594.83,3221.98,3064.66,3060.34,3071.12,3241.38,3433.19,3545.26,3545.26,3581.9,3232.76,3644.4,3728.45,3601.29,3616.38,3637.93,3728.45,3562.5,3607.76,3648.71,3476.29,3439.66,3549.57,3842.67,3864.22,4000,3993.53,3905.17,3657.33,3642.24,3790.95,3760.78,4002.16,4025.86,3965.52,4012.93,4012.93,4012.93,3810.34,3803.88,3827.59,3950.43,3967.67,3967.67,3821.12,3713.36,3622.84,3622.84,3459.05,3109.91,3058.19,2719.83,2741.38,2752.16,2635.78,2788.79,2635.78,2752.16,2747.84,2890.09,3204.74,3288.79,3056.03,3172.41,3012.93,3008.62,2724.14,2439.66,2448.28,2612.07,2752.16,2702.59,2620.69,2413.79,2366.38,2465.52,2549.57,2398.71,2338.36,2495.69,2219.83,2269.4,2392.24,2665.95,2715.52,2782.33,2881.47,2700.43,2659.48,2737.07,2648.71,2732.76,2510.78,2566.81,2489.22,2581.9],"마이크론 테크놀로지":[null,100,100.39,101.87,101.53,114.41,114.75,114.75,114.95,112.38,109.87,108.14,108.14,111.25,110.31,109.08,108.73,110.21,110.9,112.43,110.06,109.42,109.42,107.25,110.11,107.1,108.34,107.99,112.73,116.23,116.03,118.25,119.29,118.94,122.1,122.3,121.36,120.08,121.36,119.44,120.62,118.65,117.91,114.06,113.57,113.37,115.19,115.19,117.27,117.17,115.84,114.65,117.22,115.64,121.11,121.85,126.15,126.84,126.49,125.21,124.07,124.22,126.79,126.2,128.86,128.47,127.28,129.3,125.9,128.56,130.59,140.26,141.88,141.54,140.6,142.92,142.58,141.29,141.05,139.42,141.19,140.7,136.36,134.09,131.67,131.92,131.92,133.84,133.89,134.48,137.94,134.78,131.08,133.15,132.17,136.31,136.51,139.57,137,138.14,137.1,139.12,138.43,142.13,144.65,143.22,142.72,142.23,143.17,133.2,135.57,137.25,138.43,139.57,143.02,145.19,146.82,146.82,151.46,151.8,151.75,153.97,153.97,155.75,160.34,160.09,150.96,153.92,155.6,153.23,150.76,147.31,153.92,152.1,157.92,157.33,156.54,160.34,156.19,159.05,155.25,147.31,143.76,143.76,150.52,148.5,148.99,150.47,154.76,155.16,153.58,156.83,156.49,157.38,156.98,157.87,157.92,156.24,147.51,147.06,149.19,144.45,138.73,139.81,141.24,137.3,137.74,141.05,142.28,141,135.62,138.18,144.25,146.42,151.41,146.13,149.88,145.83,150.22,150.22,149.09,149.43,153.33,155.3,155.94,157.72,160.83,160.83,158.21,159.1,161.77,160.09,164.97,169.17,170.65,170.6,170.94,174.79,177.36,177.45,177.16,177.95,172.03,168.62,182.98,187.27,194.03,197.39,199.16,195.17,194.23,195.71,202.07,207.1,205.28,200.2,199.31,204.69,199.26,205.48,203.8,204.74,205.03,205.23,202.57,200.3,201.53,205.48,218.6,218.94,218.75,215.64,213.37,216.82,217.51,214.6,220.92,224.96,225.95,223.78,227.82,227.73,235.03,243.71,242.43,242.43,245.09,237.05,236.46,215.79,209.13,207.15,196.84,203.31,205.13,213.12,213.17,212.19,206.51,207.45,208.39,209.18,215.64,216.97,225.7,219.14,217.66,217.66,208.44,209.57,206.27,202.86,215.44,221.9,231.28,225.95,224.72,211.99,213.67,211.25,211.2,211.2,211.74,218.35,217.02,210.9,211.54,216.82,212.53,212.19,215.44,213.57,205.57,215.69,209.62,201.38,194.38,216.48,207.25,197.34,199.36,208.14,210.31,214.36,214.6,218.11,218.11,221.51,219.73,218.3,229.55,236.7,239.66,240.8,234.93,242.28,256.68,265.12,266.26,272.42,269.31,292.9,293.19,294.92,290.28,298.87,296.69,301.68,301.28,290.68,267.44,274.1,258.51,254.02,257.23,257.23,246.97,254.32,263.39,245.88,239.07,236.61,249.04,249.04,259.45,257.67,254.81,257.82,266.45,253.68,249.73,241.84,232.41,234.83,247.36,234.44,226.84,230.83,226.39,230,234.73,239.17,239.62,251.65,259.79,255.65,261.47,266.45,278.74,269.86,263.39,273.7,291.22,295.86,303.35,302.66,302.66,308.93,308.68,284.11,289.79,291.56,293.09,293.14,294.18,302.86,302.86,298.72,296.25,291.96,287.27,288.36,292.3,290.82,293.24,281.7,262.26,269.31,257.82,262.16,258.71,268.77,253.97,253.97,260.68,262.6,267.93,274.99,267.29,273.56,278,277.01,281.01,283.42,277.36,271.44,267.83,262.31,263.39,265.22,266.21,261.52,260.43,257.97,263.44,260.53,259.84,261.67,263.39,257.82,253.43,253.28,249.73,234.29,232.36,232.41,237.15,246.37,247.85,245.19,250.12,256.88,258.21,255.7,260.29,259.1,259.1,256.19,244.4,220.28,221.31,221.51,215.1,205.92,215.19,218.55,215,223.63,222.3,227.23,220.72,222.79,220.23,218.8,221.95,223.14,222.74,225.75,222.74,217.86,215,212.48,208.53,205.28,207.05,209.52,208.88,213.17,208.93,203.75,199.56,196.15,190.82,174.79,181.45,174.64,170.99,177.65,186.09,197.93,198.91,196.94,196.35,201.92,199.51,192.95,184.71,186.73,187.62,196.89,194.57,181.7,178.19,179.48,179.48,179.58,180.41,182.54,190.97,187.03,190.23,197.48,181.94,181.94,185.84,174.2,171.68,173.7,177.75,172.77,168.72,167.14,168.28,154.96,154.32,149.58,143.17,143.17,152.39,157.52,155.75,156.54,161.57,152.94,161.32,167.74,166.45,174.84,177.16,177.65,171.04,167.69,165.66,167.14,176.42,176.42,167.09,168.92,180.51,192.21,187.86,184.46,188.65,188.55,195.36,194.72,194.23,204.83,194.28,190.33,190.33,199.31,205.62,208.34,207.15,207.15,207.01,208.24,204.88,210.01,210.9,211.94,203.85,201.68,205.13,202.57,197.29,187.12,186.63,190.68,192.55,193.64,191.56,189.49,195.07,195.41,199.16,197.98,217.02,205.33,200.05,198.91,193.54,194.08,203.9,208.44,209.37,216.58,211.59,213.71,211.64,205.82,208.04,208.58,207.25,206.31,210.95,212.88,214.11,214.11,214.11,211,212.28,210.9,207.7,207.75,207.5,206.71,209.97,213.76,207.84,198.62,196.1,193.73,192.11,184.41,189.99,189.49,184.07,177.9,170.79,175.83,171.34,166.85,167.74,167.74,162.51,164.23,164.38,160.88,161.27,170.15,164.48,165.12,167.69,172.37,171.88,162.6,164.68,161.12,159.99,169.17,167.44,168.48,164.04,163.74,161.22,182.73,187.81,190.38,197.88,195.36,195.31,195.31,194.47,199.36,204,211.64,214.5,219.59,219.04,212.43,213.96,220.37,224.57,232.81,231.62,236.75,235.67,234.29,230.98,234.14,221.46,215.1,217.46,206.91,210.26,205.97,210.31,204.83,207.84,217.91,207.4,208.39,214.85,222.05,218.2,217.91,220.92,211.94,214.26,209.37,212.88,220.37,223.33,223.33,221.95,230.93,241.88,241.59,242.38,243.66,249.04,248.84,249.14,247.41,250.81,249.04,245.78,242.53,244.7,239.32,244.06,239.76,213.17,211.4,208.68,207.1,214.41,219.78,217.86,210.36,211.54,213.52,222.5,221.31,229.21,222.79,224.47,214.45,223.09,220.33,220.33,232.36,236.95,240.21,237.35,236.21,234.58,238.68,244.65,240.16,235.22,238.78,232.81,228.22,231.38,228.42,230.88,235.37,235.92,229.8,224.81,224.72,226.3,234.44,230.49,237.59,237.59,234.39,228.86,223.14,228.42,230,236.46,229.16,234.14,243.02,251.46,252.59,261.17,261.47,261.67,269.02,271.63,273.31,273.41,273.41,271.88,266.55,262.51,265.32,273.26,269.02,264.28,287.47,283.77,282.73,279.58,283.42,283.77,277.11,284.56,284.46,284.46,290.92,291.91,292.06,284.95,273.36,278.59,272.82,271.48,261.91,265.32,273.8,280.07,289.49,280.61,282.83,282.44,292.4,292.7,288.6,288.6,284.9,295.95,291.07,281.15,271.39,257.03,258.36,249.53,259.3,269.31,255.55,272.77,265.02,253.92,226.79,236.11,215.69,191.47,212.09,170.05,184.41,171.14,179.03,178.15,188.7,213.47,209.67,220.97,214.5,219.63,207.5,196.79,202.71,203.35,228.76,229.6,238.23,227.58,227.58,227.78,234.93,229.06,224.62,225.46,214.11,204.29,216.63,215.93,217.86,223.38,223.53,245.83,236.26,222.3,219.34,224.03,227.33,229.85,238.04,237.79,225.41,214.75,225.6,219.09,226.54,222.59,230.09,223.09,221.71,221.71,225.95,243.96,229.26,236.36,228.61,230.98,241.34,252.69,265.02,264.92,262.21,258.86,239.37,240.21,242.92,251.7,251.41,249.04,250.76,252.34,245.88,238.23,242.67,239.22,242.48,254.17,245.19,245.83,245.83,251.21,242.18,245.24,246.57,250.12,244.01,245.24,249.19,247.16,244.06,252.64,254.17,254.81,259.69,246.77,254.51,247.11,248.59,250.32,246.97,248.59,253.08,251.85,240.26,240.5,242.48,235.62,239.17,227.63,224.96,223.09,219.04,217.32,212.09,210.46,215.89,222.5,221.81,220.13,225.41,224.52,225.75,235.96,228.56,229.3,229.3,222.15,222.74,221.36,227.38,241.88,241.98,247.71,251.5,250.32,242.48,245.19,245.93,244.06,242.43,245.29,250.17,231.67,236.41,229.65,234.83,233.45,238.83,246.18,246.13,250.02,255.8,254.71,256.24,254.61,259.64,264.08,263,268.28,260.73,257.23,256.34,246.67,249.04,248.35,245.24,252,256.34,269.26,272.13,276.07,273.36,278.05,277.5,285.79,305.18,305.82,299.65,305.03,302.91,316.63,315.49,312.93,312.93,316.87,316.18,330.93,340.95,344.84,361.82,358.21,361.08,352.29,351.65,347.95,352.94,360.88,360.09,356.49,352.54,352.59,347.51,345.09,348.2,348.2,348.59,346.37,354.81,370.89,365.32,381.15,380.41,390.28,381.94,388.11,392.01,394.23,401.09,398.22,398.22,421.81,411.94,419.39,405.92,400.99,392.25,370.45,386.73,386.14,396.79,402.66,390.28,400.84,400.1,414.45,411.05,406.27,426.64,434.19,434.19,432.86,424.52,436.8,448.74,425.65,435.27,456.44,434.73,451.55,467.49,449.38,439.62,416.03,438.73,419.59,440.55,421.36,440.6,433,438.33,451.06,467.49,443.12,446.52,450.32,421.31,409.47,414.85,434.09,427.18,426.94,435.18,455.9,455.9,462.51,461.22,463.54,470.1,470.15,471.58,454.61,447.31,445.34,447.26,436.16,431.57,441.49,417.91,424.42,433.35,441.34,424.42,434.44,424.62,419.44,416.43,420.08,418.35,424.17,398.87,398.03,378.89,380.81,393.19,396.6,389.15,394.33,400.25,398.22,408.98,400.74,405.72,414.06,415.1,415.1,415.15,416.08,404.69,413.22,414.6,397.29,388.06,391.12,391.42,397.09,405.43,397.09,397.83,379.63,380.22,383.13,389.84,397.53,404.69,411.35,409.13,419.24,395.21,396.3,396.3,400,385.89,380.41,388.46,392.5,387.03,387.22,379.48,370.05,367.93,371.93,380.81,372.62,374.64,376.42,366.16,372.72,380.27,382.73,383.03,398.91,404.44,402.02,404.54,395.71,374.49,370.15,346.57,349.88,349.93,349.19,348.4,346.72,346.47,353.92,355.11,365.27,359,365.07,360.93,363.59,363.69,365.02,364.13,364.13,363.3,356.54,359.5,362.6,366.8,362.56,364.18,368.18,366.55,357.03,355.9,364.92,365.27,365.32,370.89,360.63,353.43,350.17,350.22,348.4,347.8,345.04,348,345.93,341.49,329.16,327.48,334.48,333.89,331.82,333.35,336.8,338.63,333.05,339.22,340.11,336.66,343.27,340.9,348.79,349.09,351.5,356.39,359.74,367.83,372.92,362.16,367.78,381.35,378.79,378.93,372.27,379.97,409.62,413.71,421.36,425.31,425.31,411.54,424.96,414.41,420.08,408.88,402.66,406.76,423.43,424.37,418.99,422,416.13,410.9,422.59,407.94,409.47,404.69,447.36,445.68,465.81,465.81,465.86,458.51,474.44,463.2,459.55,472.37,475.28,465.71,471.88,465.96,463.2,464.73,469.22,471.73,480.32,480.32,458.16,444.01,419.68,404.19,409.23,398.22,404.39,388.36,391.07,405.87,401.83,416.92,404.39,400.44,398.96,415,434.73,449.04,442.82,443.32,473.61,473.9,462.41,447.95,447.95,446.82,430.74,438.23,444.5,438.38,425.56,460.29,439.96,404.09,373.46,380.66,391.91,373.56,359.25,342.38,360.68,393.04,397.24,391.76,386.53,390.33,373.21,385.84,385.3,393.98,404.79,390.53,384.26,375.83,383.18,368.08,363.99,361.52,355.9,355.35,355.01,357.08,345.98,345.98,351.01,358.81,361.12,349.88,342.43,345.93,330.93,327.92,346.23,336.41,348.3,351.55,363.2,351.7,347.06,335.13,339.96,330.34,334.04,354.81,347.66,367.44,350.52,342.38,339.91,343.32,328.66,334.83,348.3,361.72,361.72,364.28,362.85,371.83,345.04,347.56,349.09,338.43,325.7,308.93,290.28,289.59,291.66,271.39,275.04,275.04,280.22,277.95,277.36,288.31,289.99,285.45,276.37,272.72,264.68,264.68,279.87,283.03,290.33,291.76,285.2,291.96,290.38,292.8,303.55,298.22,307.84,312.28,313.96,302.37,296.74,294.33,305.33,306.22,305.18,308.53,308.19,316.97,319.93,308.14,303.16,291.81,302.91,307.45,320.87,319.19,315.05,304,310.71,298.52,287.67,285.45,287.67,301.92,284.31,281.25,277.75,278.89,282.73,277.9,277.9,272.47,271.34,273.26,283.37,285.84,264.53,262.01,259.94,260.73,257.03,250.62,247.16,244.99,247.16,241.14,249.53,251.6,246.72,247.16,255.16,266.21,270,269.46,261.03,253.48,264.97,260.24,270.65,260.09,263.94,259.25,261.62,264.92,276.52,277.45,275.63,273.56,257.57,266.6,266.9,270.65,263.69,263.84,277.06,279.03,283.62,276.12,297.34,308.44,304.79,311.3,290.43,289.79,289,281.99,289.2,290.73,290.73,288.16,275.04,271.93,284.41,273.75,269.76,266.6,264.82,265.52,272.32,270.7,273.06,272.52,269.31,256.73,256.88,255.16,250.02,252.54,243.86,247.66,247.66,246.77,242.33,249.88,246.57,246.57,248.5,267.39,269.91,280.07,278.05,282.24,286.43,282.54,280.86,280.86,280.46,278.79,278.05,288.41,304.98,302.22,303.6,309.82,315.1,304.44,297.48,308.83,311.64,307.89,295.91,306.51,297.24,296.89,295.12,296.6,306.22,305.08,296.25,291.12,291.12,284.16,281.11,289.84,287.03,285.64,285.25,282.88,278.39,280.12,280.37,274.1,280.66,274.3,270.99,265.91,267.74,267.04,279.08,279.53,284.36,289.25,286.98,302.61,301.73,294.97,292.45,313.47,311.25,297.68,294.08,282.54,281.3,288.9,288.9,312.14,313.62,305.67,310.8,308.98,308.53,305.53,299.21,303.21,301.58,293.59,286.83,301.04,305.38,317.51,307.6,305.38,300.49,298.52,302.07,300.3,300.59,295.95,303.95,300.54,318.89,314.41,320.28,333.35,336.31,326.74,325.65,328.22,343.41,364.73,364.73,353.68,336.46,340.85,341.24,334.34,333.2,330.83,322.25,322.79,332.76,334.83,341,339.52,333.79,333.79,330.04,324.62,326.84,322.05,322.89,329.5,330.88,317.37,311.35,315.24,315.24,306.17,302.07,299.21,308.24,313.76,314.7,318.35,316.13,321.46,320.37,320.47,319.14,323.88,323.04,324.03,332.41,350.62,351.26,352.2,349.09,336.31,341.29,344.89,342.28,333.74,329.06,322.84,317.56,336.85,322.3,316.82,313.57,313.71,315.54,312.83,321.61,314.21,314.36,322.2,328.96,335.92,345.04,347.26,347.26,346.77,347.36,344.7,346.23,345.49,346.87,349.53,354.17,344.75,347.8,348.84,343.76,334.98,339.81,338.33,335.18,336.51,321.66,335.62,335.27,334.63,336.01,340.65,345.14,342.77,340.75,346.37,344.1,341.44,340.8,340.4,341.1,333.15,331.62,329.95,335.82,328.07,318.35,323.88,325.95,329.9,342.38,347.51,358.07,359.74,359.15,356.59,362.95,371.78,368.92,380.71,380.56,378.24,382.63,387.86,378.44,380.37,380.37,379.23,382.39,375.53,378.34,375.53,374.59,366.5,363.54,360.78,363.34,369.81,383.77,385.59,393.64,405.48,401.63,402.37,405.38,388.21,421.71,426.69,426.69,429.5,427.53,424.27,421.02,406.22,405.82,408.04,411.69,419.09,411.1,406.41,411.4,406.46,406.46,417.41,410.85,418.45,431.72,440.26,431.82,434.53,440.06,434.39,439.42,425.06,423.04,422.35,426.64,429.11,417.37,420.18,418.75,422.1,422.79,402.22,403.7,402.71,392.21,392.21,398.17,402.02,423.83,424.27,441.34,453.13,442.58,447.02,469.41,472.47,466.06,471.44,488.31,481.6,466.26,480.61,464.53,451.06,460.04,462.65,463.74,474.84,541.93,543.71,577.85,586.09,588.31,581.6,581.6,613.22,605.57,631.52,612.19,609.67,606.56,604.98,602.86,629.06,604.44,598.77,600.74,573.9,552.2,526.74,538.33,554.81,551.46,550.47,566.55,564.18,557.28,541.19,554.17,565.86,592.65,588.11,588.65,581.2,598.13,606.81,615.74,630.54,630.93,618.11,636.41,629.01,622.99,622.94,638.83,638.83,654.51,649.14,623.04,616.67,632.31,624.77,659.64,641.69,645.98,665.12,666.35,694.38,706.17,697.39,729.3,757.03,757.03,711.35,688.41,685.79,696.2,702.32,652.34,648.89,648.84,654.12,674.99,674.99,649.24,644.75,646.97,672.87,642.48,658.86,645.63,628.96,589.54,579.43,563.69,568.72,563.64,544.06,530.09,539.76,532.07,505.97,541.79,500.79,457.33,446.08,439.07,428.22,454.22,459.2,466.9,480.71,495.36,527.63,532.76,535.92,532.76,534.44,514.36,507.4,487.96,482.78,467.98,471.48,474.79,474.79,437,440.5,441,426.15,425.6,428.47,447.21,430.24,450.02,430.09,437.74,430.93,440.31,448.45,461.62,463.74,472.47,542.08,530.34,511.64,494.87,492.6,502.32,504.44,507.7,505.87,501.73,521.41,527.48,534.48,514.65,538.92,552.79,548.35,538.14,531.92,518.25,527.13,532.36,524.86,533.7,513.47,491.61,492.01,501.87,520.42,551.7,559.5,552.05,536.01,513.57,492.95,489.29,475.28,481.06,482.14,485.3,506.96,506.36,515.44,502.22,484.46,484.46,483.23,486.19,492.55,509.13,497.63,499.11,507.25,483.97,503.5,484.66,505.67,534.09,535.77,512.58,429.65,444.6,442.62,440.45,440.45,443.12,437.25,420.87,415.19,430.83,443.36,489.69,502.76,490.43,490.43,490.08,468.97,480.32,509.08,506.17,521.71,521.71,539.62,538.88,517.22,509.08,449.48,435.37,439.12,456.34,450.12,443.61,447.26,461.77,466.4,455.35,473.26,464.13,452.29,471.93,490.97,490.97,526.84,514.85,509.03,487.62,470.7,459.89,482.04,452.98,461.91,446.67,449.93,465.42,440.4,458.61,429.6,439.32,471.83,468.08,497.24,508.68,501.83,503.5,508.14,467.29,478.24,464.63,454.51,449.73,436.31,428.66,437.64,437.1,366.75,319.29,337.3,323.33,384.16,345.58,343.12,350.37,350.47,342.03,339.42,339.42,329.26,346.37,359.79,381.94,393.59,387.57,379.28,379.63,383.67,398.22,396.74,397.19,407.6,420.08,423.58,455.3,478.19,470.25,470.89,483.47,486.68,483.97,472.82,467.83,460.63,460.63,475.48,474.49,477.55,466.01,484.36,504.44,509.37,524.37,535.57,547.36,563.1,572.42,573.16,570.3,591.22,593.69,600.99,600.99,609.77,602.27,631.03,627.78,621.61,615.49,608.04,596.4,600.59,603.31,603.31,591.61,613.81,603.06,607.35,614.36,585.15,592.55,574.4,558.76,564.33,558.61,538.83,541.84,551.21,548.89,548.84,552.34,566.06,538.43,517.41,531.67,538.04,536.66,551.9,586.53,610.36,630.24,613.07,618.11,596.3,609.52,602.12,578.24,571.24,580.56,574.35,574.74,580.91,601.87,587.12,587.12,584.51,585.69,612.78,648.1,648.54,667.19,690.68,742.82,775.68,778.34,783.52,789.29,833.2,802.81,812.14,820.97,797.78,773.7,775.88,808.58,825.46,898.62,906.51,926.64,942.08,916.08,969.61,948.84,895.91,951.01,922.84,946.92,999.16,998.42,1020.08,997.98,979.13,1019.78,1080.51,1085.84,1094.77,1118.06,1105.13,1103.95,1157.87,1075.63,1171.68,1175.78,1173.75,1249.63,1189.49,1208.19,1168.97,1217.71,1193.64,1127.28,1114.55,993.44,1023.04,1104.74,1107.7,1135.96,1135.96,1166.65,1186.29,1181.5,1155.2,1118.15,1170.3,1218.15,1245.29,1300.99,1275.09,1189.64,1171.68,1147.06,1112.58,1226.2,1311.89,1364.53,1362.95,1414.31,1414.31,1404.98,1452.24,1443.66,1408.04,1556.09,1539.96,1694.28,1675.14,1613.32,1702.47,1706.31,1668.13,1644.55,1660.73,1789.59,1789.59,1800.69,1919.63,1961.42,1971.63,1919.54,2023.88,2147.41,2149.93,2046.77,2159.84,2069.26,1871.73,1888.95,1947.16,1891.96,1841.39,2024.37,2042.28,2030.88,2030.88,1972.27,2076.71,2058.95,2112.33,2076.81,2062.21,2116.43,2050.12,2034.39,2035.87,1873.11,1977.16,1958.81,1826.84,1920.67,1988.7,2065.56,1999.75,2102.27,2179.58,2277.7,2277.9,2191.76,2086.33,1994.82,1951.31,1885,1753.63,1762.31,1587.57,1666.7,1814.75,1806.81,1806.81,1863.64,1862.75,2006.56,2079.48,2074.94,2104.39,2297.29,2250.76,2255.7,2245.04,2212.23,2216.97,2404.93,2376.52,2450.52,2587.86,2487.86,2557.77,2551.36,2674.94,2843.86,3158.36,3288.55,3190.08,3684.31,3923.68,3781.85,3964.63,3828.37,3575.04,3362.31,3447.16,3611.2,3759.74,3704.98,3704.98,4419.73,4580.22,4556.09,4790.33,5108.53,5249.63,5325.95,4913.67,4262.51,4683.18,4617.12,4400,4913.02,4842.67,5367.49,5035.82,5146.47,5594.43,5594.43,5976.22,5188.8,5172.72,5986.98,5586.24,5650.12,5694.57,5092.65,4812.83,4812.83,4858.16,4629.4,4680.81,4892.16,4831.28,4622.59,4850.12,4461.17,4209.18,4188.21,4269.66,4789.44,4733.5,4885.1,4543.41,4441.05,4048,3645.78,4315.05,4060.34,4092.25,4403.9,4406.46,4348.64,4329.4,4247.66,4284.76,4495.76,4685.89,4793.59,4991.37,4641.14,4623.14,4806.76,4769.51,4491.51,4602.71,4629.5,4614.65,4602.17,4729.8,4605.03,4716.72,4726.99,5015.24,5015.24,4934.68,5070.4,4821.95,4811.35,4558.61,4576.22,4571.04,4822.4,5011.35,5150.27,5407.79,5288.01,5330.69,5339.32,5199.7,5254.46,5254.61,5413.86,5302.86,5248.94,5158.16,5367.54,5110.21,5076.47,4879.33,4702.47,4509.77,4594.18,4335.67,4464.23,4420.67,4507.5,4225.41,4329.3,4458.31,4581.94,4850.67,4609.13,4364.78,4112.43,4218.55,3923.19,3238.23,3404.05,3616.92,3577.26,4002.47,3939.02,3839.71,3547.21,3514.65,3479.38,3406.22,2932.96,3491.37,3107.01,2966.21,2966.21,3191.66,3406.31,3609.18,3549.63,3754.81,3586.98,3345.44,3281.45,3646.18,3501.58,3733.35,3648.99,3648.99,3648.99],"삼성전자":[null,100,100.11,101.06,100.67,100.89,99.39,100.28,100.33,99.72,100.5,100.5,100.67,101.73,100.84,99.16,100.95,103.79,103.85,106.75,108.2,104.46,102.23,103.07,103.01,104.52,103.74,106.13,106.41,109.87,111.27,111.27,111.27,110.04,109.09,109.76,110.04,110.32,108.25,107.08,107.08,106.97,105.86,104.8,105.19,106.02,105.58,107.81,108.59,109.59,109.26,106.58,106.13,107.19,107.19,110.76,110.49,111.77,112.1,112.1,112.1,112.05,113.22,115.34,115.45,116.68,118.24,116.84,118.68,118.4,116.56,115.73,114.89,115.67,116.51,117.07,114.89,115.56,117.35,117.51,116.68,116.01,116.95,116.01,116.84,118.29,117.18,115.9,115.73,114.05,112.33,113.66,115,119.07,119.35,122.25,124.43,124.43,125.21,125.21,126.94,126.94,131.12,131.12,127.16,126.88,127.77,128.56,129.34,129.22,128.11,124.71,125.77,125.26,125.15,127.38,128.5,127.22,124.48,124.65,124.6,128.17,128.11,128.11,126.32,125.93,128.56,126.55,126.6,126.49,127.38,127.11,129.84,134.24,132.4,133.74,132.79,134.63,134.69,133.02,133.69,132.57,131.68,131.07,132.68,134.02,133.46,135.69,136.64,139.1,140.99,140.77,141.22,141.77,141.49,142.78,142.44,141.83,139.43,138.98,138.87,133.18,134.41,135.53,136.64,133.24,133.02,132.68,133.07,129.06,128,124.43,125.49,125.49,128.83,131.18,130.79,130.62,131.07,132.4,132.52,131.12,128.56,128.5,128.83,129.17,129.62,128.39,130.4,131.07,134.19,136.87,138.87,138.32,138.37,140.27,140.55,146.35,145.34,145.62,147.24,147.24,149.53,149.53,144.12,142.94,143,143,143,143,143,143,143,147.24,152.37,152.82,150.59,150.36,152.82,152.7,147.74,150.14,151.42,150.7,150.31,146.12,148.02,150.7,153.6,159.56,159.12,157.22,157.22,156.44,158.28,157.11,157.28,157.22,155.94,154.32,155.55,155.66,153.93,154.16,156.05,154.21,154.66,146.79,148.58,146.68,141.66,141.77,143.17,142.94,139.49,141.49,145.01,144.39,145.29,143.11,142.39,141.16,142.78,143.78,143.78,137.03,138.59,138.59,134.41,137.65,142.11,142.11,142.28,143.95,142.44,145.34,145.06,140.55,136.2,134.52,134.41,135.36,139.43,138.37,139.15,137.53,134.52,137.09,137.59,140.16,141.61,142.83,138.87,139.15,138.93,133.02,133.63,132.24,127.72,128.28,124.65,127.5,132.57,136.64,136.64,136.64,134.91,132.18,131.85,130.4,131.68,132.12,132.12,131.23,131.23,128.33,126.05,131.12,135.58,137.2,138.71,138.71,144.06,144.34,143.73,142.61,141.49,142.78,142.39,144.39,138.65,140.21,139.38,135.81,136.75,137.26,135.36,134.19,130.84,135.92,134.97,137.2,136.31,136.25,136.64,138.87,140.38,139.38,143.22,147.18,143.95,144.73,140.71,140.55,145.4,147.8,147.8,147.8,147.8,147.8,144.73,144.73,146.68,141.94,143.89,143.06,139.71,137.2,139.01,137.76,138.04,139.43,139.43,144.45,143.34,146.96,145.84,143.06,138.04,141.38,143.06,142.5,143.06,143.06,141.1,138.46,139.15,137.76,137.76,134.41,132.88,129.95,131.07,131.07,131.2,131.76,130.09,131.07,133.71,130.51,130.09,127.02,128.69,128.97,128.14,125.21,127.16,129.11,128.28,126.88,129.67,128.42,127.86,129.81,130.79,132.32,129.67,128.69,128.69,130.79,130.79,129.67,128.97,129.81,127.02,127.58,127.72,130.23,130.51,130.79,126.6,125.63,125.91,125.91,123.4,122.98,122.28,124.93,128.56,128.83,128.69,129.11,129.81,130.51,132.88,135.11,132.32,132.88,129.95,128.56,125.21,126.88,125.63,124.23,122.84,127.86,125.91,126.88,128.69,131.76,132.18,132.18,132.18,132.18,132.46,129.53,129.25,127.44,127.44,124.65,124.65,125.35,125.35,126.32,120.19,122.7,122.14,121.58,123.12,122.84,122.42,121.44,120.05,118.66,114.33,114.33,115.45,118.1,118.24,117.54,123.12,122.14,122,122.7,122.84,123.54,126.05,124.09,122.98,123.4,122.7,121.72,119.35,117.4,118.38,118.24,118.8,120.05,120.33,120.33,116.7,120.61,117.54,115.59,112.94,114.19,112.1,112.24,112.8,111.54,108.62,109.17,108.48,109.04,107.78,107.78,108.2,108.2,106.94,106.66,107.92,107.92,108.06,104.85,104.43,108.06,106.25,110.43,110.99,112.94,111.68,114.61,115.59,116.98,117.96,119.21,117.54,117.12,120.05,124.79,125.63,126.88,129.39,128.69,129.25,129.25,129.25,129.25,128.83,124.93,125.49,128.42,128.83,132.46,128.42,128.83,128.14,130.79,130.93,131.48,132.04,130.37,130.37,125.77,125.77,125.07,123.4,122.7,123.95,122.14,121.72,124.51,122.28,122.28,123.26,121.86,122.42,122.84,127.86,129.81,126.88,126.19,126.46,125.07,124.51,125.63,127.58,129.95,130.93,130.65,130.09,130.09,130.23,128.97,130.65,131.2,131.76,131.2,127.16,126.32,126.46,126.05,124.79,124.51,125.07,128.69,127.86,127.86,128,126.32,126.32,125.07,123.4,118.38,119.63,118.93,118.93,118.66,115.87,114.89,117.12,120.33,121.31,122.28,119.07,118.93,118.66,116.56,118.66,118.52,122.14,121.17,122.42,122.42,123.26,124.93,125.07,124.37,122,122.7,122.42,123.68,126.46,126.88,127.44,126.88,127.16,127.44,129.67,131.07,129.95,128.97,126.6,128.28,127.3,123.81,125.77,127.02,128.83,129.11,129.53,130.65,128.42,128.56,130.51,131.62,131.9,129.39,131.62,131.48,128.56,129.81,126.46,126.05,125.35,122.56,121.31,120.47,118.93,120.33,121.86,119.91,121.86,121.86,122.42,121.58,123.95,124.09,122.84,122.56,121.58,122.84,123.12,121.03,122.7,122.14,120.61,122.98,127.44,129.11,130.79,131.07,131.48,131.48,131.48,131.34,130.79,133.02,137.06,137.2,137.48,138.04,136.36,137.2,134.97,136.78,136.22,132.74,132.74,133.85,133.16,136.36,136.36,135.39,137.06,139.43,139.71,141.38,140.83,139.15,140.27,142.78,142.78,141.38,141.94,143.06,142.5,140.55,140.55,142.78,145.84,146.96,148.63,147.52,145.29,143.89,146.68,146.4,147.24,149.75,149.19,149.19,145.01,142.22,143.89,144.45,144.45,145.57,143.06,140.27,140.55,139.15,137.9,138.04,140.55,142.78,143.61,144.73,148.63,152.54,152.54,158.11,157,156.16,156.16,154.77,153.37,153.37,154.49,157.56,155.61,155.61,153.93,154.77,154.77,155.61,158.39,163.41,165.92,167.32,167.32,164.53,169.27,170.94,174.01,171.22,173.73,169.55,169.55,169.55,163.97,164.81,159.51,157.28,159.51,164.25,165.92,170.38,168.43,166.48,167.04,168.71,169.27,172.34,171.5,166.76,167.88,167.32,165.09,158.39,161.46,157.56,155.88,151.14,153.37,154.49,160.07,161.18,157.56,157.56,152.26,145.29,145.29,139.29,136.36,131.9,127.16,119.77,126.6,118.52,130.93,135.67,133.3,134.69,133.44,133.16,127.72,130.51,131.07,135.81,138.32,135.53,136.92,137.34,134.69,136.64,136.64,136.64,143.34,139.71,137.34,139.01,139.01,137.62,139.01,139.71,139.43,139.43,139.43,135.25,135.25,137.2,136.08,136.08,134.97,133.58,135.39,133.85,133.44,136.08,140.27,139.43,139.29,135.95,136.22,137.34,139.15,140.55,141.38,142.78,143.34,151.98,152.26,154.77,153.1,154.77,154.49,151.42,145.84,139.15,145.29,145.57,145.84,147.52,145.01,143.34,147.52,144.73,148.63,146.12,147.24,146.68,147.52,149.47,153.37,148.91,147.8,147.24,146.96,148.91,150.03,152.54,150.03,151.7,151.14,154.21,152.54,150.86,151.14,155.05,163.41,164.53,164.53,161.46,158.39,159.79,158.67,161.74,160.35,161.18,162.3,164.53,163.69,161.74,161.74,162.86,161.18,154.49,155.88,156.44,157.28,157.28,155.05,154.49,150.59,151.14,151.7,157.28,155.05,157.56,163.69,162.86,165.09,164.53,168.43,170.11,170.11,165.92,165.37,165.09,162.3,163.41,161.18,161.46,162.3,162.3,162.3,162.3,162.3,163.69,164.53,167.04,166.48,166.48,168.43,169.83,169.83,167.32,165.92,167.32,169.83,169.83,167.6,167.88,168.43,166.76,164.53,162.02,157.84,160.07,163.97,163.13,168.15,167.6,167.88,167.88,170.94,170.11,176.24,184.89,183.21,180.7,180.15,180.42,188.23,188.79,185.72,189.63,190.18,186,189.07,193.81,194.37,199.39,203.29,199.94,206.08,203.29,204.68,205.8,205.8,205.8,204.41,203.57,203.57,201.62,206.08,216.95,216.95,219.46,218.35,225.88,225.88,231.46,233.97,229.22,231.18,247.63,253.76,252.65,250.14,250.14,245.4,237.03,242.61,243.17,245.68,242.05,249.3,241.77,238.71,233.41,228.67,231.46,235.36,235.92,230.06,232.85,231.46,230.62,227.55,227.55,227.55,234.8,236.75,232.01,228.95,230.34,229.22,228.67,228.67,237.87,230.06,230.06,233.13,234.24,229.78,228.95,228.67,226.99,225.6,228.67,230.9,228.11,230.9,229.5,231.18,228.39,228.67,228.11,225.88,226.44,227.27,227.55,229.22,226.99,231.18,236.48,238.15,239.82,238.71,236.2,233.13,232.01,234.24,234.24,234.52,233.97,232.29,233.97,230.34,229.78,230.9,232.85,231.18,228.95,227.83,227.27,227.83,230.34,230.34,229.5,228.39,232.01,226.44,223.09,218.91,223.37,221.97,221.97,221.97,221.7,223.37,222.25,222.81,222.53,221.97,223.37,224.48,224.76,225.32,230.9,229.22,228.39,228.39,226.16,225.88,225.88,224.48,225.6,228.11,225.6,224.48,222.81,223.09,223.37,226.44,227.55,228.39,225.88,225.04,223.37,223.09,224.21,226.44,225.32,222.81,221.42,222.25,222.53,221.7,224.76,222.53,220.3,220.3,218.91,222.25,221.14,219.74,218.91,220.86,220.3,218.91,221.14,226.99,231.18,228.95,227.27,227.27,223.65,218.91,214.72,207.47,207.47,206.92,206.08,203.85,202.73,204.41,210.82,211.1,208.03,207.19,208.03,213.89,214.17,211.94,213.61,215.56,212.21,212.77,209.98,209.98,212.77,213.61,214.72,212.21,215.28,215.28,215.28,215.28,215.84,215.56,216.68,212.77,206.64,206.64,204.13,204.13,201.34,198.83,199.67,199.39,199.39,192.41,191.86,193.53,195.48,195.76,196.88,196.04,195.76,196.32,195.76,198.27,195.48,197.16,194.65,194.92,199.39,196.32,196.88,195.76,196.88,196.6,195.76,194.92,196.88,199.11,198.83,197.16,195.76,198.55,208.87,209.98,208.59,205.52,201.62,201.62,198.83,207.47,211.38,210.82,212.77,215.84,215.84,218.07,214.45,214.17,214.72,216.4,216.95,217.51,215,217.79,221.42,222.81,224.48,223.65,223.93,219.74,218.35,218.35,218.35,219.46,215.84,214.45,218.35,217.51,220.02,220.02,217.23,215.56,216.12,214.72,212.77,213.33,210.82,209.43,206.36,206.36,198.83,204.41,204.41,204.41,204.41,204.41,206.36,203.57,203.57,203.57,210.26,208.87,205.52,205.52,208.59,209.15,207.19,207.19,207.19,207.19,199.39,200.5,200.5,200.5,199.94,203.29,203.29,195.48,193.81,193.81,193.81,195.2,195.76,195.76,196.32,196.32,197.16,194.92,196.04,196.6,194.65,194.65,194.37,195.76,194.92,194.09,192.69,193.25,192.97,191.02,189.63,189.07,189.35,186.84,191.58,188.23,185.72,186,187.67,187.95,188.79,186.84,184.89,184.33,181.26,180.7,187.95,187.67,188.23,189.35,189.35,185.44,185.44,183.21,183.21,180.98,185.44,184.89,188.51,189.91,188.23,189.63,189.35,185.44,185.16,183.77,185.44,188.79,187.95,187.95,186,186.28,186.28,182.65,182.1,181.82,177.91,173.17,172.62,169.27,169.83,166.76,163.69,163.13,160.62,160.07,162.86,163.97,165.64,161.74,158.95,156.72,159.23,159.51,157.28,162.3,163.69,163.97,162.02,161.74,160.35,167.32,172.62,169.83,168.71,172.34,170.94,170.38,172.06,172.34,172.62,171.22,170.94,172.06,170.94,171.5,171.5,169.55,167.32,164.81,167.04,167.88,167.88,170.11,168.43,171.5,169.83,167.32,164.81,164.53,166.48,167.32,163.41,163.97,166.48,162.86,160.35,159.23,159.23,156.16,155.05,155.05,155.05,162.02,158.39,156.16,156.72,157.28,155.61,154.21,151.7,151.98,150.31,151.14,147.52,146.68,148.08,148.08,153.93,156.16,157,156.72,156.72,154.49,155.61,153.93,157,157.84,157.56,155.61,154.77,155.88,160.35,160.9,165.64,165.92,159.79,165.64,167.32,166.2,165.09,165.64,167.88,172.34,172.89,168.43,175.4,172.62,174.01,174.85,171.22,172.34,171.22,168.99,170.11,171.22,170.11,167.6,168.99,173.45,174.57,168.43,168.15,165.09,164.25,165.09,168.43,165.92,166.48,168.71,165.37,165.92,165.92,163.41,161.74,164.81,162.02,161.46,162.02,157.84,154.21,154.21,154.77,154.49,161.18,162.3,164.53,169.27,168.43,168.71,168.71,169.55,170.38,170.11,168.43,171.5,172.34,172.34,172.34,176.52,177.91,180.15,176.52,171.22,170.11,177.08,177.08,171.78,172.89,175.96,176.52,175.4,175.4,176.24,173.45,177.64,174.57,174.85,173.17,170.38,172.89,170.94,168.71,168.99,168.99,169.55,168.71,171.5,169.27,168.15,167.6,165.92,167.32,164.53,166.76,167.04,170.94,167.88,168.15,170.38,173.73,175.68,173.17,175.4,174.85,176.24,178.47,175.96,177.36,178.19,173.73,181.26,183.21,183.77,184.05,184.33,181.54,182.1,182.93,182.65,182.1,183.21,181.82,177.36,178.75,180.15,182.65,182.65,183.21,182.38,181.54,181.54,183.77,182.1,180.15,179.03,178.75,179.87,182.38,181.26,184.61,190.74,191.02,190.74,191.02,191.86,196.04,196.04,201.62,199.11,197.71,201.34,199.94,199.94,197.99,197.71,200.78,197.99,200.78,200.5,199.39,200.22,198.55,199.11,196.6,198.83,199.67,201.9,202.45,202.73,201.9,201.34,203.57,203.57,200.78,199.67,194.92,193.81,199.39,200.5,200.5,204.68,204.41,200.78,199.94,197.99,196.04,196.32,195.2,194.65,199.94,196.88,194.65,198.27,194.92,191.86,190.46,191.02,188.51,192.14,189.63,188.23,187.67,187.67,186.84,186,184.89,185.72,185.72,187.12,190.18,187.12,186.28,186.28,187.12,186.56,197.99,198.55,197.16,195.2,196.32,196.04,197.43,196.6,197.71,199.94,200.78,195.76,194.65,194.09,192.14,191.86,193.53,191.3,190.74,190.74,190.74,190.74,190.74,188.23,186,184.05,184.05,185.16,190.18,192.14,189.63,187.67,193.53,196.6,193.81,191.86,190.74,191.02,189.63,186,187.67,187.67,186.56,191.3,194.37,194.09,197.71,197.71,194.92,196.04,196.6,196.32,197.43,201.34,203.01,202.18,202.73,203.01,203.01,201.9,199.94,198.83,202.73,202.73,203.01,200.78,202.45,198.55,199.94,199.39,202.45,203.57,204.96,203.01,203.85,204.41,203.29,204.68,208.59,209.15,211.66,211.66,213.61,217.51,218.91,218.91,221.97,214.72,213.61,213.61,213.33,208.31,205.24,204.13,203.85,206.08,202.45,197.99,199.94,208.31,209.43,209.7,206.36,206.64,204.68,207.47,207.19,202.73,205.24,209.7,207.19,207.47,209.15,206.64,206.64,206.64,209.7,206.36,204.13,203.01,205.8,204.41,203.57,203.85,203.29,203.01,203.29,204.13,204.68,204.68,208.87,205.52,203.29,201.34,204.41,201.9,204.41,206.64,207.19,201.62,203.01,203.01,214.45,221.14,220.02,218.07,222.81,222.53,225.32,229.78,228.67,237.03,234.52,237.87,235.64,235.64,233.13,233.13,234.52,233.41,229.22,223.09,220.02,221.97,216.4,212.21,210.54,219.19,212.77,213.89,213.89,216.12,216.12,217.51,216.4,216.4,226.72,226.72,222.25,220.86,218.63,218.35,218.35,218.07,215.84,220.02,218.63,216.68,218.35,211.66,215.28,216.4,209.7,204.96,204.96,211.1,209.98,215.84,215.84,215.56,211.1,209.7,213.33,219.19,221.97,217.79,222.53,226.44,227.55,223.09,224.76,225.32,226.72,227.55,227.27,228.11,228.11,228.11,235.92,242.89,243.73,244.84,244.84,244.28,235.36,241.77,244.56,241.77,242.33,235.36,231.46,233.97,228.67,224.21,225.6,226.44,225.88,233.97,231.73,221.97,199.11,202.18,208.31,204.68,208.31,210.54,212.21,215.28,215.28,223.65,218.35,220.02,218.35,218.35,216.68,212.21,211.38,213.05,206.36,207.19,207.47,202.18,195.2,192.41,192.14,188.23,184.61,180.98,184.89,179.59,179.59,179.59,179.59,175.96,175.68,174.57,176.24,173.45,180.42,179.03,171.5,171.5,170.94,170.94,168.99,170.11,168.15,168.15,164.25,165.37,165.37,170.11,165.92,166.48,165.09,164.53,160.9,164.81,157.84,155.88,162.02,166.2,164.81,165.09,162.58,163.69,160.62,159.79,159.79,158.95,153.37,147.8,141.1,139.15,149.19,158.11,157,154.21,157.28,156.16,161.46,162.58,157,154.77,151.14,149.47,149.47,148.08,149.75,150.86,148.91,150.59,150.59,155.88,156.44,155.05,151.14,153.1,148.08,147.8,149.19,151.7,151.7,149.47,149.75,148.35,148.35,148.91,151.7,155.88,154.49,159.79,156.44,154.21,150.86,150.31,149.75,151.42,149.75,148.91,149.19,151.42,149.75,149.75,149.75,149.75,149.75,149.75,146.12,142.22,146.96,147.52,150.59,149.75,155.05,155.33,155.61,155.61,156.16,156.16,158.67,163.69,162.86,162.3,159.79,159.51,157.84,157,151.98,151.98,151.98,150.59,151.42,149.75,149.75,149.47,153.1,152.54,152.54,160.62,160.62,163.13,167.88,172.06,168.71,166.76,171.22,172.34,167.88,161.18,163.97,163.97,160.62,156.44,148.35,149.19,147.8,157.28,153.93,156.72,157.84,152.54,153.65,154.21,154.49,153.37,155.33,155.33,155.33,155.61,155.61,154.77,154.77,151.42,151.42,151.42,152.26,152.26,152.82,160.62,158.67,160.07,159.79,158.39,155.61,155.88,155.33,152.54,151.14,152.54,150.31,155.88,156.44,156.72,158.39,158.39,161.18,164.81,164.81,166.76,165.09,167.04,165.92,162.58,159.51,162.02,166.76,165.09,165.92,161.74,168.71,170.94,167.88,169.55,166.76,167.88,169.55,177.91,176.52,172.06,171.22,168.43,170.11,174.57,174.29,177.64,180.42,186,187.12,189.07,184.05,185.16,184.05,183.77,196.32,196.88,202.45,199.11,192.14,194.37,194.92,191.86,196.6,200.22,197.99,198.27,200.5,199.67,199.67,195.2,195.2,196.6,196.88,199.11,199.39,196.04,196.88,194.09,194.37,188.51,192.69,194.65,195.48,193.81,195.48,199.39,202.45,204.68,210.26,213.33,221.42,218.07,223.93,223.93,232.85,236.2,238.15,240.1,232.29,234.8,233.97,239.82,250.28,250.28,250.28,250.28,250.28,250.28,263.25,260.18,255.44,264.92,272.45,273.01,273.56,271.89,274.96,269.1,275.52,284.44,277.47,280.26,290.3,299.78,309.82,292.53,280.54,276.63,273.01,280.54,288.62,287.51,286.67,271.05,280.54,272.73,269.1,280.54,264.36,269.66,276.91,286.67,288.62,280.26,281.09,288.34,291.41,293.08,302.29,305.35,302.29,301.17,299.22,303.68,292.25,286.67,300.89,300.06,296.43,308.14,310.93,309.82,309.82,326.27,333.24,334.36,334.36,358.34,385.11,387.34,393.2,387.06,387.62,387.06,383.71,391.24,401.28,415.23,416.34,404.91,416.9,424.71,424.15,424.15,444.79,452.87,448.13,447.57,419.41,467.09,471.56,444.23,442.28,464.03,462.35,467.93,498.05,505.3,505.3,505.3,505.3,529.84,530.12,538.2,557.72,567.48,607.92,603.74,603.74,544.06,480.2,534.3,524.82,483.83,523.98,529.84,523.98,511.71,526.21,540.71,581.43,559.12,556.05,519.52,529,527.05,502.23,502.23,491.63,466.26,528.86,497.49,519.24,538.48,547.96,587.01,568.88,574.46,560.51,575.85,588.4,606.53,602.34,598.16,610.71,606.53,626.05,612.1,626.05,619.07,630.23,614.89,614.89,648.35,648.35,741.77,757.11,748.75,796.15,778.03,791.97,825.43,754.32,783.6,768.27,769.66,835.19,815.67,815.67,833.8,856.11,835.19,883.99,973.23,1005.3,1005.3,980.2,917.46,824.04,897.94,843.56,833.8,899.33,939.77,956.5,966.26,1010.88,987.17,985.78,864.47,949.53,999.72,946.74,900.73,931.4,877.02,797.55,863.08,886.78,825.43,773.84,775.24,794.76,709.7,733.41,779.42,711.1,711.1,680.42,722.25,726.44,752.93,695.76,708.31,613.5,581.43,577.24,732.01,667.88,669.27,686,642.78,644.17,641.38,667.88,712.49,747.35,765.48,765.48,748.75,690.18,755.72,785,716.68,716.68,729.22,741.77,716.68,725.04,727.83,698.55,697.16,712.49,752.93,751.53,751.53,750.14,723.65,694.37,692.97,706.92,704.13,727.83,764.08,771.05,796.15,796.15,796.15,752.93,759.9,748.75,769.66,769.66,769.66,758.51,748.75,730.62,730.62,698.55,646.96,646.96,585.61,600.95,607.92,589.79,623.26,598.16,600.95,593.98,619.07,674.85,646.96,627.44,638.59,612.1,607.92,561.91,526.21,529.56,554.66,574.46,580.03,574.46,548.8,530.67,542.94,549.08,510.6,494.98,528.17,476.02,477.69,499.44,534.58,538.76,545.18,560.51,526.49,517.29,521.47,508.64,521.19,490.52,489.4,478.81,488.01],"어플라이드 머티어리얼즈":[null,100,99.78,100.31,100.22,101.54,101.2,101.2,102.52,101.2,100.46,99.26,99.26,98.25,99.17,98.74,98.55,100.83,101.91,102.95,102.46,103.94,103.94,102.43,103.63,103.81,104.09,103.81,104.68,105.88,104.52,107.78,105.63,105.35,107.75,107.47,108.61,108.21,109.32,109.5,108.92,108.64,109.07,108.37,109.17,108.21,109.72,109.72,112.52,112.3,111.23,111.66,112.06,111.41,113.35,112.24,113.41,113.38,113.72,114.4,114.98,117.26,118.24,117.72,119.72,120.12,120.82,121.72,118.67,119.41,119.5,119.87,119.53,119.41,119.56,119.62,119.66,119.62,119.96,118.06,118.67,119.75,119.53,117.5,116.18,115.41,115.41,116.95,117.04,120.73,122.7,122.39,124.39,125.47,125.22,127.13,124.92,128.27,128.3,127.81,128.02,128.67,127.78,129.31,131.87,133.74,133.62,136.33,138.63,131.53,135.07,135.59,137.59,138.14,137.28,138.48,139.96,139.96,140.14,141.13,141.49,143.96,143.71,143.25,145.37,145.89,137.62,136.39,137.96,135.28,132.76,132.61,136.24,133.37,134.17,133.31,135.62,133.04,128.85,131.31,127.47,127.07,126.15,126.15,129.56,129.53,133.93,135.99,139.65,139.28,139.34,141.86,141.96,143.4,145.12,145.34,143.99,143.89,142.73,145.96,141.62,139.19,136.3,135.65,131.44,131.34,131.71,135.22,135.04,134.76,129.28,132.51,134.67,134.97,136.76,132.64,136.27,133.22,136.73,135.4,134.48,133.22,134.2,135.4,139.86,138.79,138.73,138.73,136.82,137.59,139.1,136.42,140.2,140.42,141.86,144.72,145,147.8,148.45,145.43,145.03,146.94,142.51,141.25,150.23,155.71,160.23,160.2,159.46,158.72,158.2,161.18,162.07,161.77,163.73,163.98,165.92,169.3,169.58,170.22,170.19,172.53,173.39,173.42,170.1,172.04,174.38,171.95,173.58,171.36,173.05,173.95,173.27,173.7,175.08,170.66,173.36,175.42,173.55,171.55,177.91,173.76,177.24,180.87,177.42,177.42,178.13,175.15,176.35,162.75,162.32,159.67,153.09,154.04,156.91,160.87,158.2,158.78,155.24,156.14,157.83,161.61,164.26,162.9,163.92,159.61,160.14,160.14,157.03,158.97,159.09,157.24,163.15,166.04,166.99,167.95,172.01,168.75,163.95,163.64,164.41,164.41,167.64,176.38,176.56,176.56,176.75,177.76,174.96,171.52,175.7,170.19,164.2,164.96,163.89,155.89,148.6,154.57,149.77,140.73,147.89,152.26,152.41,159.83,166.07,169.27,169.27,174.28,172.65,172.47,175.36,180.9,177.3,177.15,175.55,178.5,177.27,184.53,182.77,182.62,189.51,187.54,183.61,185.27,185.42,182.84,179.94,182.19,186.96,181.36,170.35,179.85,170.53,166.29,171.06,171.06,162.69,166.04,170.9,166.99,161,163.09,168.56,169.02,173.58,172.47,174.93,177.98,168.35,157.46,157.15,154.35,149.86,151.15,155.31,151.95,152.78,156.6,155.43,155.98,161.67,161.77,164.41,166.5,170.81,168.69,169.98,166.38,169.7,165.98,152.29,153.8,154.57,154.84,156.17,156.41,156.41,160.01,158.69,156.2,160.69,160.84,162.75,161.58,157.64,157.34,153.46,156.44,156.81,152.85,151.68,148.63,149.34,149.43,150.69,147.52,143.68,143.56,139.19,139.31,142.08,140.51,137.8,137.8,139.77,141.89,143.09,143.77,139.03,140.51,141.89,142.45,145.49,148.51,143.56,143.83,142.82,141.22,141.37,145.09,148.57,147.37,149.58,147.55,147.99,150.23,152.2,152.66,154.35,151.22,148.05,148.42,148.82,146.14,145.89,134.64,133.9,134.6,132.24,131.62,131.44,134.57,133.5,132.57,132.7,132.33,132.33,131.1,130.73,123.87,122.58,121.81,120.52,118.09,119.62,120.27,119.04,120.55,120.09,121.16,121.9,120.27,118.67,117.69,117.96,118.89,117.93,119.66,119.72,116.55,114.55,112.55,109.87,105.91,100.86,103.63,102.83,106.92,107.54,104.34,105.48,103.14,103.11,97.85,100.4,99.54,95.72,99.72,101.14,108.74,108.49,105.57,107.26,108.43,107.47,105.44,100.34,103.01,103.29,107.72,108.89,105.88,110.03,108.24,108.24,107.81,110.77,110.74,114.15,112.4,114.67,117.93,108.98,108.98,106.71,103.48,105.11,104.64,105.2,103.69,100.43,100.49,102.37,96.99,95.05,93.23,89.17,89.17,94.25,97.05,99.6,100.71,102.98,97.02,103.66,105.51,101.23,105.51,106.92,106.98,104.15,103.81,103.48,106.24,109.84,109.84,105.94,105.54,116.33,120.55,119.04,117.5,121.81,120.21,120.92,119.66,120.33,123.9,122.79,122.36,122.73,125.16,125.65,125.22,120.27,120.27,120.89,119.96,119.44,121.29,121.99,121.75,119.29,117.93,118.61,120.21,119.75,117.1,115.56,116.09,118.46,119.07,118.73,119.75,124.24,123.04,124.18,121.72,127.13,122.61,121.19,121.9,119.75,118.46,121.99,126.51,126.08,130.51,131.1,132.39,132.02,129.22,129.71,130.64,132.24,131.37,134.48,135,135.19,135.19,134.7,134.82,136.76,136.73,137.37,136.08,135.56,133.44,134.42,135.22,132.61,129.34,127.9,125.93,125.5,120.24,123.07,127.65,128.15,131.34,124.12,126.95,124.55,122.85,121.5,121.5,119.99,121.1,122.27,119.01,119.29,124.33,124.85,127.28,127.68,132.7,134.57,127.65,128.11,126.82,124.58,130.14,130.82,132.91,132.14,130.21,129.13,134.05,137.47,138.14,140.51,137.37,137.4,137.4,135.28,133.65,135.25,137.56,139.28,143.06,142.36,141.53,142.17,148.17,147.06,156.04,156.97,160.38,156.32,156.08,155.86,156.04,151.86,149.09,146.26,139.83,142.51,143.59,147.22,145.03,142.91,147.83,143.68,145.06,143.43,144.88,143.74,144.05,144.66,138.79,140.3,139.99,141.19,145.52,147.71,147.71,146.45,152.29,154.88,154.11,155.83,154.38,158.6,157.64,157.95,156.63,157.49,160.23,158.97,156.75,159.21,157.37,159.74,160.41,152.05,153.49,153.86,152.14,152.69,156.51,155.8,151.68,156.38,156.91,159.18,159.77,162.75,158.6,160.38,158.97,161.92,159.89,155.43,169.39,171.39,175.18,170.78,169.82,166.9,170.59,171.45,171.89,171.7,172.07,172.35,174.07,173.55,175.7,175.21,190.9,191.79,187.45,183.48,173.61,172.07,179.27,177.08,179.3,179.3,178.1,174.41,170.22,172.53,171.76,174.1,174.1,174.16,181.61,185.67,184.16,184.44,186.99,185.73,186.62,190.13,187.88,189.17,189.17,188.59,188.16,187.42,187.76,191.33,188.28,184.22,189.54,189.42,190.62,189.08,190.13,191.79,190.5,194.43,193.33,193.33,194.4,196.52,196.52,190.71,181.64,185.14,184,185.33,178.38,183.7,193.82,196.25,194.37,189.82,193.54,198.25,201.08,207.23,205.63,205.63,200.43,207.35,204.24,197.69,187.88,181.05,183.97,175.33,178.78,185.05,178.53,186.16,181.88,177.76,160.17,172.78,161.46,138.76,156.54,124.67,137.99,120.52,123.62,116.86,123.56,138.85,137.59,151.34,138.57,145.49,140.94,133.19,133.01,130.05,141.96,146.29,158.29,152.54,152.54,153.43,161.4,154.94,160.66,163.64,155.74,148.66,160.29,156.57,159.15,156.97,155.09,167.15,152.81,144.23,146.35,150.26,155.34,157.64,165.52,166.13,160.97,158.38,167.43,160.07,167.21,170.62,174.96,169.24,167.3,167.3,169.61,173.49,168.16,172.81,171.3,171.61,177.82,178.81,185.14,184.25,183.91,184.13,170.44,173.95,175.48,180.07,184.56,185.73,187.48,188.47,187.14,184.47,184.5,179.58,181.67,185.94,183.57,187.63,187.63,195.2,191.26,193.08,195.29,192.53,189.2,192.37,191.02,191.76,191.63,196.03,196.28,197.54,195.72,186.47,193.82,191.63,194.56,198.15,197.88,199.97,199.48,199.54,195.66,195.54,200.68,198.28,204.55,200.15,208,205.91,204.34,202.61,196.22,191.54,196.06,197.02,196.12,190.8,194,189.48,190.37,200.18,189.05,187.51,187.51,171.12,169.79,169.55,169.18,173.67,175.95,173.7,173.3,172.72,176.31,178.07,176.1,177.76,179.11,182.59,183.48,182.87,186.56,179.05,186.4,185.79,188,192.56,194.68,198.95,198.98,196.8,195.36,193.79,190.86,191.51,191.05,189.79,187.48,183.05,180.96,176.31,183.02,182.19,185.57,190.19,199.51,215.16,216.95,219.32,213.44,218.89,214.7,223.96,229.1,228.76,232.88,237.62,235.99,247.62,255.15,249.58,249.58,254.26,253.71,259.21,262.35,264.84,273.27,274.19,276.07,270.13,270.35,271.61,272.22,272.13,272.38,269.15,264.81,265.8,263.43,258.47,262.47,262.47,261.06,259.21,267.55,265.46,267.21,275.61,279.39,290.86,293.94,301.32,307.63,301.6,325.44,317.26,317.26,335.96,331.71,332.11,327.07,332.57,324.61,303.23,311.14,297.39,311.32,318.64,307.2,317.56,309.78,326.64,324.15,325.68,347.59,358.97,358.97,364.04,355.92,348.91,367.46,354.44,357.24,377.76,350.45,363.55,376.04,361.43,355.09,332.94,348.97,325.07,351.34,346.6,360.47,351.55,353.37,364.5,368.81,351.52,353.31,367.06,357.98,372.5,368.26,395.69,386.68,389.91,410.95,435.31,435.31,440.02,429.22,427.99,428.64,427.28,415.26,415.56,412.61,413.44,411.35,402.61,395.54,415.41,405.26,414.83,422.33,420.73,417.38,416.46,408.21,408.64,395.94,400.77,405.2,408.95,383.54,380.04,353.37,368.87,383.97,380.1,374.68,383.88,400.83,395.76,413.96,422.95,421.1,423.93,424.88,424.88,425.13,427.59,419.5,430.18,427.47,417.9,414.18,421.9,420.86,427.65,426.45,421.35,422.39,403.66,409.26,410.46,416.79,425.28,418.92,433.68,436.54,438.02,424.33,424.98,424.98,420.73,414.86,407.66,414.95,420.79,419.22,417.26,409.72,394.28,395.63,405.94,424.48,421.96,425.81,425.96,414.95,422.05,422.95,430.42,436.82,437.28,439.13,437.62,438.79,436.79,424.67,414.7,397.48,399.57,405.08,396.19,391.79,397.42,391.26,404.46,404.31,408.55,407.54,420.02,418.49,415.66,410.52,413.57,417.81,417.81,419.84,410.83,415.26,420.92,428.91,431.07,434.42,443.22,433.1,416.89,415.81,424.79,434.05,436.54,439.06,408.77,394.56,395.97,397.2,385.11,393.94,389.17,393.36,388.25,392.19,389.91,394.37,406.24,404.77,409.97,414.03,412.12,410.15,418.12,417.59,406.03,406.52,418.39,420.33,429.13,434.36,439.1,461.8,471.52,470.5,480.74,462.63,473.39,482.37,480.68,485.57,479.79,488.28,461.49,453.86,458.07,458.35,458.35,440.76,465.15,452.75,466.53,450.6,448.57,453.34,482.59,483.82,469.55,469.79,452.48,454.41,472.65,451.25,449.55,446.05,465.76,468.53,478.28,478.28,500.52,491.05,495.17,485.94,484.04,491.94,487.11,472.9,480.9,463.89,460.14,468.93,490.77,483.48,513.69,513.69,468.66,440.08,428.02,415.44,428.45,409.07,417.04,400.34,407.41,425.04,426.36,432.97,419.9,417.01,418.73,426.79,443.56,429.93,407.54,405.6,430.14,433.59,419.78,410.18,410.18,400.68,393.29,410.4,417.47,412.8,398.68,409.66,401.85,386.77,366.72,381.88,395.63,384.4,380.31,369.52,382.68,401.35,406,415.69,412.8,416.73,404.24,426.3,421.59,423.44,435.07,417.72,405.41,391.91,398.15,374.38,367.06,376.5,368.99,357.55,352.38,359.46,348.69,348.69,353.34,360.07,362.63,355.86,346.97,352.11,335.04,334.7,352.6,339.43,347.49,350.05,365.46,349.03,346.05,325.28,329.68,319.66,328.39,344.08,339.83,359.4,342.48,340.63,327.47,338.14,327.87,333.84,353.95,367.52,367.52,360.78,352.08,360.9,353.61,353.74,355.8,345.92,329.87,313.38,296.28,297.2,299.66,275.58,276.31,276.31,292.74,288.96,286.93,299.48,300.25,292.28,282.81,279.85,265.36,265.36,264.53,266.26,279.14,280.5,272.59,272.93,274.01,281.97,290.59,286.5,302.15,314.46,319.41,312.73,310.67,304.24,318.24,323.47,325.99,327.28,322.95,335.31,341.62,337.19,331.68,306.55,323.13,324.61,339.53,337.68,333.71,326.05,333.04,321.84,310.09,313.53,312.15,322.98,303.91,296.95,290.74,289.36,282.41,280.65,280.65,277.73,282.81,288.5,296.86,296.22,278.04,278.81,273.52,273.36,275.98,271.06,267.89,261.58,259.27,255.12,258.84,264.53,259.67,252.01,265.3,275.02,274.44,271.06,254.08,243.59,234.7,233.81,244.29,230.14,228.88,231.41,237.65,241.96,253.52,261.27,269.24,271.12,266.2,275.98,271.58,276.19,269.95,265.46,282.07,292.34,299.78,290.31,322.33,339.99,331.01,339.77,320.58,321.29,322.05,323.41,329.25,331.19,331.19,325.5,318.27,317.59,337.13,329.16,328.24,327.38,322.09,326.39,334.08,330.18,336.42,344.11,337.25,321.62,322.15,319.87,318.36,325.75,300.22,299.05,299.05,293.26,289.85,298.8,299.54,299.54,297.54,305.48,301.2,320.73,327.56,332.33,338.54,338.97,338.27,338.27,336.54,337.43,326.55,337.28,351.15,347.55,350.51,355.52,346.05,332.82,342.94,366.07,382.22,369.06,362.01,370.72,356.66,357.06,353.03,358.44,364.32,367.46,354.94,355.09,355.09,342.29,339.62,347.31,342.39,344.72,357.27,360.69,364.35,365.92,364.63,357.95,364.96,360.01,351.86,356.32,370.16,364.44,377.82,377.11,381.54,370.35,365.61,377.67,367.67,365.64,358.04,368.66,375.61,377.82,376.25,369.49,360.87,352.05,352.05,358.35,357.98,348.08,349.03,347.28,343.86,342.26,339.4,351.86,349,349.46,340.23,339.31,343.53,347.68,347.43,345,348.48,345.89,357,356.04,350.17,355,355.15,357.09,372.53,371.95,386.65,399.63,390.5,389.26,382.93,374.44,401.32,418.52,418.52,420.09,410.03,414.73,414.12,411.35,412,415.29,418.95,418.7,430.67,436.14,434.24,430.98,427.35,427.35,426.08,420.39,427.31,418.55,430.02,450.78,443.03,443.65,444.6,447.46,447.46,437.59,431.81,429.31,432.36,423.13,427.22,438.79,439.06,447.55,444.51,436.11,412.3,419.56,425.56,430.82,427.62,449.52,467.33,466.29,469.49,453.18,454.66,448.05,462.57,455.28,446.51,444.82,427.04,436.45,430.88,425.25,423.22,438.82,457.61,454.78,455.24,438.39,444.05,447.31,461.33,464.32,469.89,473.67,473.67,472.5,471.18,455.95,453.8,451.28,442.85,444.72,444.69,425.25,431.47,423.59,421.32,415.84,418.86,420.15,412.43,415.44,425.16,425.87,429.13,420.55,428.48,428.42,431.53,431.1,434.94,437.34,446.02,434.14,433.71,439,435.1,413.5,412.55,412.89,414.95,400.22,402.46,403.88,403.05,407.11,416.15,426.05,429.87,431.74,435.99,443.65,440.39,463.49,460.6,473.95,477.91,476.19,457.06,469.3,459.09,459.8,459.8,462.44,463.89,455.43,459.43,460.72,466.29,456.08,449.55,445.09,456.44,454.38,477.21,483.61,482.9,497.51,498.15,493.26,499.32,482.68,496.43,498.46,498.46,505.32,505.11,501.75,498.52,474.84,465.86,459.27,458.32,466.2,464.56,460.81,467.39,465.24,465.24,472.96,471.76,493.2,516.58,517.69,513.84,535.65,531.01,513.38,518.24,511.35,505.38,513.6,517.32,526.27,518.92,525.68,534.88,571.64,570.72,554.63,572.72,577.24,613.87,613.87,581.79,585.45,614.36,606.46,626.12,623.99,607.63,620.18,646.72,644.39,637.93,652.63,653.98,632.3,619.41,630.39,616.92,617.5,611.04,617.44,619.32,630.76,648.42,646.72,641.22,635.71,639.8,634.36,634.36,641.93,633.99,637.9,625.62,639.34,643,647.22,643.65,655.12,639.37,632.67,644.36,614.86,597.72,583.73,582.77,594.4,603.08,607.51,625.59,631.37,611.04,596.71,608.77,627.78,642.45,637.71,637.83,634.67,645.12,635.59,645.4,668.99,658.35,652.35,676.56,676.1,671.02,670.41,679.45,679.45,680.78,673.79,666.07,661.58,658.91,652.78,687.08,682.1,682.04,701.81,707.38,731.01,730.7,729.1,747.03,762.32,762.32,738.2,724.12,706.98,720.61,714.15,715.26,725.9,730.27,740.88,748.42,748.42,746.2,757.58,773.52,784.28,742.11,748.69,755.31,756.2,676.93,669.49,646.75,687.39,675.64,635.28,622.33,635.1,632.33,605.17,652.72,603.81,559.24,559.49,563.86,549.09,586.13,588.07,593.94,617.66,620.21,651.58,639.5,648.85,634.14,643.25,615.81,623.41,603.6,602.18,593.33,593.6,606.77,606.77,564.04,561,554.41,537.53,546.14,547.68,571.95,563.55,579.73,576.99,580.1,572.56,605.08,591.08,596.86,605.29,606.92,644.76,630.33,621.5,606.58,618.73,613.93,621.26,615.6,617.9,630.76,627.38,630.76,657.92,587.57,567.79,563.64,573.24,567.39,562.9,561.98,565.21,573.73,570.1,584.8,569.98,558.54,564.07,559.27,573.61,576.81,597.02,590.68,580.01,574.01,562.26,572.13,519.47,525.16,520.79,524.42,540.6,537.93,536.91,532.76,526.98,526.98,537.4,563.73,563.4,557.24,529.16,532.21,528.64,517.29,526.39,520.09,520.92,521.1,523.96,508.92,496.59,503.2,515.1,517.9,517.9,515.38,513.17,503.35,500.25,504.06,523.1,545.92,546.97,544.42,544.42,527.99,525.56,534.14,548.69,573.61,590.74,590.74,593.26,601.38,586.59,574.44,536.97,531.68,539.16,558.97,554.75,549.98,549.25,555.74,562.29,553.68,564.93,563.52,556.41,566.81,520.46,520.46,529.07,535.4,541.4,529.01,518.52,509.2,518.33,481.82,486.22,467.95,470.22,477.76,466.13,478.87,461.37,452.14,458.51,461.24,478.81,478.19,472.19,475.12,474.87,467.92,476.62,472.59,463.49,454.26,446.2,446.39,448.05,454.48,416.83,390.5,408.64,396.68,460.57,425.22,445.83,444.57,447.4,425.07,422.82,422.82,416.98,425.41,441.65,461.92,466.16,463.83,460.01,463.58,458.2,477.08,475.58,470.72,479.27,479.85,478.65,516.73,532.24,535.65,537.53,509.29,510.43,509.78,499.02,493.76,484.5,484.5,497.79,497.05,490.56,482.16,483.76,497.51,498.09,505.04,512.89,522.27,534.51,531.5,538.3,524.73,543.06,535.5,531.65,531.65,521.26,528.94,554.23,563.12,564.5,563.55,563.12,565.24,584.47,587.67,587.67,586.83,599.78,601.02,609.14,608.83,606.28,613.01,599.23,592.19,585.79,592.46,575.64,575.24,578.65,571.18,585.27,579.54,582.56,553.86,553.65,562.35,551.06,547.95,563.37,568.66,567.15,579.67,584.53,579.02,497.57,503.01,498.98,495.11,491.66,499.82,498.28,506.03,505.66,508.37,494.49,494.49,484.68,480.62,486.74,500.62,498.46,502.92,502.68,523.38,516.15,525.78,533.8,547.92,583.7,584.74,616.79,617.87,619.62,613.96,627.25,630.42,629.78,669.76,687.76,669.12,688.74,650.75,669.06,677.64,645.8,675.12,671.15,700.03,700.46,692.06,701.72,695.17,678.44,702.77,703.63,711.57,700.22,725.16,715.32,717.01,731.19,708.06,740.97,718.33,707.69,723.1,703.38,709.72,686.65,695.2,703.51,692.46,723.25,677.42,689.05,710.27,745.8,768.9,768.9,775.92,783.61,816.15,826.3,828.79,824.36,824.85,821.72,846.35,830.85,797.32,803.66,796.19,763.67,779.76,788.71,796.71,800.46,802.15,802.15,805.6,809.14,799.66,790.5,827.04,874.56,910.52,898.8,866.32,926.42,945.06,937.77,928.61,981.48,1005.88,1005.88,978.87,1000.43,980.59,991.63,982.65,1023.41,1035.84,1049.95,991.45,1010.15,980.22,915.41,935.07,992.03,1016.83,1012.21,1045.46,1010.12,1091.69,1091.69,1104.68,1135.96,1137.59,1154.66,1149.03,1162.5,1214.86,1155.71,1145.19,1144.82,1080.65,1100.46,1065.92,998.89,1042.57,1063.92,1079.88,1037.43,1050.54,1064.84,1084.16,1074.96,1098.77,1098.31,1112.86,1150.38,1136.08,1041.37,1037.13,993.91,1051.34,1088.28,1071.89,1071.89,1084.65,1089.85,1186.47,1223.65,1228.82,1217.26,1216.98,1212.73,1199.32,1220.98,1204.61,1212.95,1241.1,1242.42,1282.81,1245.34,1172.29,1176.84,1213.44,1196.8,1203.88,1263.67,1318.43,1263.12,1339.4,1364.56,1326.36,1343,1355.15,1343.03,1272.13,1251.65,1312.98,1314.55,1329.31,1329.31,1399.23,1378.81,1383.21,1384.37,1409.32,1507.38,1540.36,1543.22,1393.45,1513.9,1535.56,1528.79,1699.91,1744.85,1801.85,1747.86,1823.81,1898.22,1898.22,1969.18,1802.15,1811.66,2054.75,1928.15,2136.7,2223.93,2002.18,1854.94,1854.94,1823.41,1705.63,1754.84,1810.7,1853.28,1769.89,1832.36,1782.31,1725.41,1629.22,1617.04,1736.54,1703.85,1731.16,1649.49,1589.94,1465.58,1342.51,1543.43,1561.58,1594,1681.39,1643.31,1622.52,1658.38,1606.03,1616.76,1686.1,1644.23,1560.07,1646.6,1582.07,1526.21,1526.33,1514.36,1489.36,1476.59,1475.73,1483.73,1420.09,1410,1359.12,1348.69,1340.85,1398.68,1398.68,1454.29,1442.17,1396.52,1404.15,1304.86,1295.51,1277.7,1283.91,1367.49,1427.99,1453.28,1459.18,1458.78,1491.85,1497.26,1574.93,1572.99,1628.11,1661.15,1668.04,1631.1,1601.51,1567.43,1559.61,1530.39,1427.99,1373.82,1322.7,1258.97,1270.72,1245.71,1257.89,1155.28,1160.38,1192.22,1217.87,1279.61,1297.02,1199.91,1152.05,1174.78,1136.27,982.01,1023.44,1139.8,1145.89,1215.26,1171.79,1139.65,1077.36,1074.22,1083.67,1042.54,930.88,1066.96,995.88,957.18,957.18,990.59,1020.09,1062.93,1018.86,1058.38,989.23,959.89,973.18,1002.71,913.26,953.15,914.4,914.4,914.4],"테슬라":[null,100,100.12,103.11,102.57,102.94,105.36,105.36,108.42,108.52,106.02,105.53,105.53,107.16,112.1,111.98,113.1,114.22,113.52,113.45,113.38,117.41,117.41,116.34,117.71,120.38,120.86,122.93,125.74,125.67,124.7,124.92,123.77,124.42,123.09,124.23,124.12,127.3,127.16,129.43,132.94,132.96,138.57,138.76,138.16,132.82,134.44,134.44,136.99,135.07,126.42,126.92,121.6,123.46,123.47,123.7,124.24,124.06,122.77,121.92,120.94,120.35,121.57,127.41,126.29,129.41,129.14,129.35,123.8,125.94,125.82,129.96,133.45,137.02,136.98,137.25,137.44,147.42,149.98,145.69,147.51,149.41,154.27,152.46,146.59,150.13,150.13,148.87,148.28,150.88,149.4,150.92,152.12,154.97,153.18,152.42,155.1,159.43,157.48,153.6,145.91,152.28,151.71,158.65,160.61,159.56,160.41,156,156.56,151.17,154.61,153.5,153.27,150.06,153.2,156.47,160.57,160.57,165.49,168.41,168.09,167.84,171.52,174.26,177.61,182.73,176.46,177.3,185.66,187.99,185.36,183.42,182.63,183.83,185.89,188.95,189.37,186.42,178.96,183.34,178.16,178.58,174.14,174.14,161.53,152.52,154.68,156.08,161.6,162.73,159.72,161.87,157.82,162.1,160.63,162.93,162.18,169.15,167.71,169.81,165.17,165.47,159.75,157.82,160.94,171.41,176.26,175.4,180.36,179.53,175.51,176.73,179.66,178.94,179.22,173.8,171.59,166.85,168.58,174.22,174.3,171.89,170.7,171.54,174.42,175.76,175.51,175.51,172.65,170.15,173.15,169.59,179.61,179.14,180.86,186.5,187.57,190.13,185.24,184.66,180.99,173.39,170.37,170.5,168.39,167.71,168.45,168.67,171.93,175.32,175.48,176.25,169.36,175.61,175.12,175.65,175.6,173.14,175.69,177.61,173.74,170.43,166.44,166.6,160.92,161.08,158.46,158.07,163.73,158.57,147.79,151.16,149.53,151.14,150.32,149.63,149.63,155.76,152.45,153.74,154.33,155.59,152.47,156.95,154.38,154.38,155.83,156.46,156.82,151.88,152.53,151.38,150.72,149.98,154.7,153.71,155.63,162.43,168.42,167.43,166.87,169.61,167.35,163.51,162.47,163.79,160.6,160.6,156.69,153.9,155.74,153.76,158.29,156.67,155.38,156.34,166.14,164.79,165.34,166.9,166.04,166.04,167.94,171.45,170.17,172.86,173.62,174.23,170.82,166.74,169.32,172.62,170.78,174.98,172.48,169.76,164.52,164.93,170.38,155.68,153.3,155.92,159.84,159.17,164.98,165.68,165.68,165.33,164.6,170.96,173.86,176.51,173.34,169.42,163.43,165.5,164.63,162.08,164.11,162.53,161.57,170.63,168.82,161.31,160.8,158.7,154.85,153.37,156.32,152.65,148.92,150.22,137.87,127.31,131.43,131.43,124.69,132.12,141.71,150.98,147.81,143.05,150.48,148.61,145.23,148.32,143.81,142.08,144.87,148.19,143.34,139.94,139.99,138.62,140.98,145.23,145.14,148.12,148.72,140.48,145.24,149.52,149.13,151.54,150.63,148.68,144.19,140.34,141.48,140.52,136.71,140.5,135.81,137.82,137.22,137.71,137.71,140.14,144.07,140.61,144.12,146.55,143.78,157.79,156.1,156.88,164.01,169.28,170.27,176.66,176.88,183.13,174.11,178.88,171.62,164.76,164.46,168.9,170.13,172.81,169.37,165.47,153.52,153.52,152.68,152.55,157.3,159.25,157.52,156.41,157.47,153.14,159.36,159.93,158.15,154.86,149.74,146.89,152.47,151.44,146.76,143.3,147.24,148.57,172.62,171.94,168.89,187.45,182.89,174.06,175.56,176.01,171.68,167.26,165.66,150.87,152.32,158.97,158.84,158.08,159.43,157.67,154.01,150.63,149.71,148.98,148.98,142.7,138.64,138.75,130,140.99,138,143.48,142.95,145.78,145.61,140.73,147.67,147.33,147.71,148,148.64,152.89,151.87,130.76,153.44,148.66,145.59,139.18,129.36,123.74,129.78,126.86,124.56,127.8,128.2,136.59,134.22,130.33,128.4,128.87,145.26,142.48,155.49,163.42,165.37,162.92,166.59,170.02,171.08,168.6,168.43,171.94,173.54,173.1,163.6,167.28,169.88,172.08,174.98,174.56,171.61,167.02,167.02,160.91,170.87,169.85,171.8,168.49,173.09,177.04,177.64,177.64,179.3,176.78,180.33,181.12,181.05,186.08,180.61,172.07,166.44,164.44,155.75,157.92,145.88,145.88,161.04,156.12,164.88,164.35,153.15,148.33,156.89,165.42,165.61,167.18,170.36,171.49,165.14,170.1,170.9,171.52,149.27,149.27,147.62,142.03,143.96,146.69,146.37,146.9,152.49,151.62,154.19,154.52,158.7,156.66,151.86,151.02,154.5,153.99,152.19,150.02,152.05,152.05,150.94,149.42,143.82,145.54,147.55,147.1,155.43,157.97,145.58,140.93,136.57,136.42,136.59,140.32,143.67,139.94,142.7,143.2,136.02,133.09,132.09,135.12,135.33,130.64,128.61,132.24,135.73,137.6,138.21,142.81,141.18,144.11,132.24,135.79,134.92,134.48,136.33,132.56,132.2,131.55,135,133.95,134.95,134.95,129.76,130.33,127.74,122.29,116.12,119.25,117.88,115.57,120.55,125.95,126.1,122.01,120.91,119.5,118.29,112.11,114.73,114.55,112.76,104.22,101.42,101.28,95.18,96.54,94.14,94.14,93.19,93.76,92.95,91.44,88.38,95.61,97.09,101.71,100.99,105.13,107.22,103.34,105.64,106.14,111.13,110.99,111.82,108.46,109.57,110.44,108.53,108.29,110.05,110.36,112.19,110.89,116.01,116.01,115.12,113.75,113.62,117.99,117.83,121.03,125.19,124.64,125.86,125.21,127.5,126.27,128.49,130.81,113,112.62,116.44,119.64,119.32,115.49,115.73,112.76,113.96,115.27,117.68,116.06,113.1,116.06,108.46,106.49,108.62,112.02,111.54,109.06,109.71,104.4,106.18,105.72,106.47,109.49,111.42,111.42,111.12,108.98,113.38,112.33,114.47,116.32,122.03,121.42,121.09,119.91,120.89,120.25,121.78,118.83,119.13,110.23,112.94,119.79,119.58,118.95,120.84,120.07,115.08,114.29,117.4,118.55,120.76,120.87,122.42,126.9,127.36,128.28,129.37,126.9,125.19,126.22,125.77,148,162.05,161.84,156.17,155.57,155.52,154.73,156.78,156.66,161.28,165.71,166.5,170.42,172.81,170.93,172.53,173.92,172.84,177.55,173.94,175.23,164.47,166.1,162.44,163.61,163.61,162.94,165.38,166.03,164.47,163.15,165.88,167.68,172.28,174.18,177.63,176.99,188.4,187.16,194.16,199.54,200.3,207.03,210.01,210.01,212.82,212.54,204.8,206.59,212.48,218.78,222.99,231.65,243.04,237.71,236.14,259.2,265.65,256.06,253.59,252.11,252.11,270.24,281.28,282.58,278.94,275.58,279.96,286.92,316.47,321.29,385.2,438.08,362.83,369.88,369.44,380.9,382.43,378.93,397.06,395.1,395.1,423.92,453.07,444.18,444.96,411.77,395.04,384.61,335.33,329.89,367.24,368.17,370.14,357.82,347.41,300.26,318.7,313.22,276.83,269.95,219.8,212.45,178.39,211.19,211.14,214.47,249.4,266.31,260.83,254.02,247.98,258.78,237.82,224.44,237.05,254.95,269.37,271.05,282.98,282.98,321.47,350.58,360.43,368.02,372.31,368.59,339.14,361.55,348.48,358.12,394.46,379.83,395.33,386.13,346.35,375.91,379.38,386.48,385.22,404.67,400.66,399.73,390.62,396.73,394.67,401.81,399.04,402.77,408.71,403.42,403.42,404.4,405.07,397.95,412.37,443.53,435.36,436.05,426.88,437.38,469.12,464.55,506.22,480.44,461.89,489.36,485.03,489.8,495.81,494.3,491.05,494.73,474.52,486.93,473.97,498.47,533.27,552.93,596.9,596.9,677.36,686.38,674.54,688.57,762.83,739.33,749.07,763.5,741.09,741.19,811.4,774.54,786.37,747.23,699.79,760.33,729.17,740.34,734.6,706.58,733.37,734.36,733.38,735.63,717.42,700.56,678.74,767.82,800.53,815.21,906.53,931.94,927.71,988.61,1012.39,994.72,999.23,1063.35,1105.61,1093.09,1230.48,1173.02,1104.67,1004.99,1032.94,1032.94,815.37,904.44,916.93,920.34,1036.15,1110.57,1090.82,1045.56,1091.78,1109.66,1047.53,939.21,957.55,1005.83,1040.05,1034.79,1059.34,1106.62,1024.96,1051.11,1022.22,1050.18,1051.71,1071.66,1092.15,1102.89,1139.07,1108.4,1085.66,1063.83,1041.88,1043.61,1051.39,1038.64,1037.78,1048.64,1002.57,1014.45,958.17,988.96,1046.72,1039.51,1081.76,1061.66,1040.2,1013.28,1030,1016.74,1008.69,1007.68,1090.45,1201.64,1232.83,1208.97,1288.58,1371.38,1417.35,1417.35,1446.39,1401.55,1443.92,1404.56,1465.21,1479.18,1584.67,1604.72,1492.62,1548.4,1506.22,1579.91,1563.66,1537.78,1619.59,1716.13,1604.67,1581.16,1595.09,1634.08,1634.08,1638.82,1644.5,1715.59,1742.48,1801.99,1815.18,1866.71,2015.01,2173,2003.04,2097.49,2109.76,2086.52,2040,2040,2085.41,2099.98,2086.5,2090.57,2174.92,2180.58,2133.83,2062.89,1959.43,2073.71,2155.14,2110.45,2098.84,2104.38,2132.01,2097.54,1987.31,2004.2,2015.21,2015.21,1966.07,1970.84,1944.24,1929.23,1764.28,1725.62,1832.24,1684.58,1667.98,1773.99,1695,1612.92,1534.5,1476.49,1390.19,1663.24,1649.61,1727.49,1713,1748.09,1671.39,1732.95,1612.82,1617.04,1654.4,1635.04,1556.3,1581.29,1527.75,1509.43,1569.51,1649.29,1634.03,1634.03,1706.38,1707.79,1656.8,1688.48,1671.74,1733.37,1882.36,1808.06,1824.41,1826.71,1764.61,1775.37,1837.42,1777.1,1801.08,1822.81,1740.18,1714.65,1671.69,1751.79,1691.19,1663.29,1656.72,1638.45,1660.25,1553.26,1524.03,1456.59,1411.65,1456.22,1424.34,1426.91,1391.33,1448.91,1434.34,1497.46,1493.14,1528.79,1557.73,1543.83,1543.83,1540.57,1494.2,1414.49,1479.21,1494.22,1490.42,1478.54,1506.54,1505.98,1525.24,1479.97,1493.58,1522.54,1539.11,1532.99,1540.1,1621.24,1678.65,1659.02,1700.63,1680.97,1678.35,1673.96,1676.38,1676.38,1628.67,1591.81,1611.96,1622.18,1693.17,1650.8,1613.36,1606.5,1590.75,1595.68,1630.94,1618.08,1603.19,1588.67,1623.83,1592.13,1597.56,1672.55,1696.87,1752.36,1752.53,1755.44,1764.61,1726.26,1762.46,1753.15,1747.79,1783.42,1770.88,1694.33,1643.81,1701.29,1662.97,1679.74,1744.04,1749.44,1756.14,1731.34,1757.91,1804.81,1816.68,1812.66,1808.46,1811.37,1811.37,1859.15,1861.5,1863.94,1818.04,1834.66,1838.34,1866.34,1869.2,1875.38,1802.98,1825.72,1856.73,1860.93,1912.17,1954.07,1920,1929.26,1914.86,1914.22,1929.8,1927.48,1932.81,1959.63,1939.58,1955.5,1989.53,2002.77,2020.64,2081.66,2148.53,2134.11,2137.88,2207.52,2246.23,2530.64,2514.77,2562.74,2659.49,2750.75,2984.32,2893.97,2997.33,3036.96,3017.66,2871.6,2527.29,2637.04,2626.08,2551.78,2502.32,2604.4,2689.05,2707.24,2807.69,2856.61,2738.48,2755.69,2755.69,2671.54,2807.52,2826.71,2703.84,2678.16,2506.22,2491.51,2597.04,2639.54,2478.64,2511.31,2386.32,2366.81,2409.97,2288.8,2302.76,2222.18,2317.47,2491.16,2634.7,2634.7,2701.22,2687.71,2682.08,2642.95,2609.46,2962.57,2838.63,2686.85,2629.02,2535.83,2612.77,2628.28,2731.54,2547.19,2591.76,2591.76,2544.59,2458.52,2460.05,2330.73,2296.41,2267.77,2314.71,2047.26,2089.86,2313,2299.5,2236.31,2200.45,2279.92,2240.46,2276.66,2301.35,2233.57,2123.56,2162.48,2277.72,2280.09,2163.93,2116.1,2116.1,2028.57,1886.61,1977.31,1999.78,2149.32,2134.35,2172.68,2072.42,2069.95,1986.72,2035.66,2121.02,2069.98,1963.92,1892.37,1980.07,2074.74,2152.2,2235.64,2274.58,2454.39,2467.06,2503.63,2495.53,2696.03,2715.12,2701.34,2660.87,2678.13,2828.41,2694.6,2582.25,2610.65,2532.2,2409.82,2437.03,2524.5,2432.22,2432.22,2479.85,2538.77,2412.96,2490.94,2481.73,2464.37,2164.11,2176.68,2166.8,2150.13,2229.59,2245.17,2352.26,2156.35,2137.51,1943.58,1975.5,1812.44,1797.62,1900.32,1788.66,1880.61,1752.7,1751.74,1639.34,1666.5,1551.09,1626.75,1747.57,1875.72,1875.72,1872.34,1828.16,1913.67,1737.25,1765.12,1769.62,1791.69,1775.69,1720.31,1598.13,1636.3,1726.01,1578.6,1605.71,1605.71,1755.91,1748.88,1741.35,1820.14,1814.31,1723.52,1692.6,1662.85,1683.52,1683.52,1726.5,1716.63,1811.52,1857.6,1735.96,1726.53,1755.94,1765.37,1778.36,1781.92,1818.83,1833.42,2012.74,2016.72,1988.49,1917.58,2035.8,2080.84,2201.22,2202.16,2226.68,2277.12,2286.29,2134.7,2151.39,2098.87,2180.53,2123.29,2222.55,2291.37,2270.95,2251.94,2243.59,2197.64,2147.61,2196.06,2200.82,2193.22,2134.11,2109.88,2057.14,2041.66,2053.14,2001.65,2001.65,2032.84,2101.59,2142.77,2219.96,2255.07,2164.03,2241.67,2250.11,2247.15,2289.52,2287,2228.26,2137.81,2039.58,2044.62,2095.96,2132.03,1986.84,1964.91,1795.64,1847.79,1783.87,1764.01,1652.45,1651.64,1603.78,1609.26,1642.45,1518.52,1624.9,1631.12,1644.82,1535.48,1588.52,1564.89,1647.64,1664.08,1667.42,1692.82,1685.56,1687.64,1592.52,1594.97,1536.89,1459.92,1417.11,1315.55,1412.81,1451.7,1414.51,1440.22,1384.66,1356.88,1334.81,1243.54,1258.65,1357.1,1357.1,1354.59,1355.03,1339.55,1442.29,1442.29,1443.48,1351.55,1332.07,1289.25,1284.8,1326.36,1243.17,1192.28,1161.54,1167.98,1112.87,1110.2,1020.79,1019.09,928.56,912.27,912.27,808.19,834.93,902.41,912.49,912.49,800.78,841.82,817.37,837.52,887.23,880.41,912.79,915.3,906.71,906.71,974.05,953.97,942.05,988.35,1064.87,1065.9,1069.9,1187.24,1317.84,1234.58,1283.17,1343.84,1394.66,1407.33,1442.74,1457.92,1491.11,1535.78,1458.52,1441.85,1550.08,1587.04,1496.67,1543.11,1543.11,1462.07,1487.93,1496.89,1458.44,1538.08,1523.85,1502.07,1414.14,1465.18,1435.7,1390.51,1348.21,1280.95,1284.8,1292.51,1357.55,1336.73,1363.99,1334.36,1357.47,1463.63,1416,1423.92,1410.51,1420.88,1401.48,1436.22,1446.59,1536.82,1442.81,1426.59,1374.29,1370.88,1370.88,1366.81,1383.7,1337.4,1377.1,1370.44,1385.55,1365.33,1337.77,1207.39,1222.88,1204.13,1190.21,1138.95,1186.65,1217.17,1198.8,1187.54,1189.76,1194.13,1259.77,1272.58,1253.02,1248.51,1274.73,1244.36,1232.28,1233.54,1287.92,1310.36,1334.44,1399.11,1376.14,1354.88,1366.51,1430.96,1430.96,1490.15,1510.67,1537.26,1585.04,1612.01,1639.41,1663.56,1739.79,1810.46,1850.68,1916.46,1902.24,1895.65,1930.02,1930.02,2033.06,1922.02,1960.17,1900.83,1785.64,1853.5,1898.17,1907.5,1939.13,2072.84,2072.84,2092.55,2048.55,2032.92,1997.21,1998.54,2014.84,2058.62,2084.4,2151.07,2173,2157.59,1947.5,1926.17,1993.14,1965.13,1958.24,1894.24,1973.73,1981.06,1933.95,1882.39,1920.98,1880.54,1862.68,1849.72,1794.09,1817.42,1797.5,1776.09,1725.71,1671.19,1623.93,1596.3,1713.27,1727.42,1754.61,1704.08,1767.42,1769.12,1905.13,1903.06,1911.8,1814.98,1814.98,1900.02,1866.17,1862.98,1840.83,2026.62,1981.43,2009.73,2044.84,2032.62,1965.13,1974.17,1945.21,1894.17,1814.02,1829.65,1808.39,1781.57,1825.13,1853.57,1863.8,1826.24,1934.61,1926.39,1929.95,1923.58,1952.84,1948.17,1917.65,1860.24,1880.98,1887.87,1797.72,1630.52,1570.37,1571.04,1603.93,1573.56,1524.22,1535.63,1462,1487.78,1523.48,1618.67,1629.41,1624.3,1645.86,1645.34,1555.48,1590.08,1657.19,1758.68,1798.9,1730.38,1735.64,1745.27,1786.75,1734.97,1734.97,1744.16,1748.83,1827.65,1808.53,1778.46,1769.2,1745.12,1768.38,1773.2,1797.42,1806.31,1775.94,1755.72,1772.61,1859.72,1877.87,1867.35,1905.43,1830.76,1885.28,1870.76,1870.76,1900.91,1936.69,1875.5,1840.68,1840.24,1766.38,1762.53,1759.27,1781.2,1740.53,1732.97,1683.19,1621.49,1621.49,1629.04,1596.75,1569.56,1571.86,1546.74,1549.26,1539.56,1352.88,1357.47,1414.37,1419.26,1387.4,1399.03,1391.99,1341.25,1371.18,1389.55,1404.22,1433.92,1393.62,1363.18,1397.92,1484.89,1481.18,1481.18,1435.33,1442.81,1462.37,1422.07,1477.11,1479.55,1496.67,1495.48,1501.11,1393.7,1338.88,1307.77,1323.4,1298.88,1316.88,1315.18,1255.47,1203.76,1211.69,1287.47,1269.1,1301.25,1280.21,1265.47,1278.8,1316.14,1332.14,1302.21,1302.21,1297.99,1234.36,1247.32,1267.54,1221.54,1281.4,1310.29,1272.36,1293.4,1267.1,1196.21,1163.84,1151.54,1110.65,1089.31,1052.27,1071.76,1201.02,1260.65,1246.65,1437.48,1357.7,1333.33,1333.47,1342.21,1368.66,1317.18,1294.29,1273.91,1247.99,1273.32,1315.25,1288.88,1295.18,1314.58,1295.99,1382.29,1334.21,1287.03,1327.77,1327.77,1309.32,1305.18,1324.44,1319.18,1305.92,1294.66,1296.36,1318.14,1314.73,1287.4,1264.21,1313.32,1351.7,1318.66,1388.51,1369.4,1369.4,1345.03,1355.7,1352.51,1387.85,1454.66,1462.44,1465.85,1554.6,1713.12,1825.2,1825.2,1863.2,1873.72,1943.28,1950.17,1785.5,1838.83,1871.5,1900.54,1840.83,1846.24,1771.94,1863.13,1825.13,1600,1631.56,1628.23,1719.34,1649.12,1719.12,1606.45,1538.37,1473.26,1486.3,1420.51,1472.96,1481.55,1462.96,1539.56,1491.78,1586.3,1600.97,1649.86,1637.86,1653.93,1560.52,1632.08,1579.41,1549.78,1524.15,1528.08,1586.08,1586.08,1560.08,1625.34,1705.05,1561.04,1602.08,1675.42,1689.94,1702.38,1705.94,1679.93,1688.01,1683.05,1806.9,1764.9,1851.94,1883.57,1903.95,1883.2,1929.43,1938.1,1911.35,1844.68,1782.75,1852.54,1784.01,1811.2,1785.64,1768.75,1613.41,1623.49,1626.52,1639.56,1636.3,1634.9,1621.19,1614.67,1582.67,1929.58,1994.1,1944.61,1922.47,1907.87,1850.83,1844.39,1798.9,1862.61,2137.36,2199.44,2379.52,2592.72,2433.38,2446.34,2305.15,2375.82,2509.31,2563.09,2533.68,2515.98,2611.68,2508.2,2505.53,2465.97,2465.97,2556.87,2645.24,2603.24,2651.46,2737.1,2883.25,2887.48,2970.44,3146.6,3097.19,3231.49,3429.95,3554.69,3260.38,3231.05,3119.12,3189.79,3424.47,3424.47,3364.09,3197.64,3092.08,2991.56,2809.62,3040.45,3044.97,2921.33,2925.63,2925.63,2924.14,2987.63,2936.14,3172.16,3065.48,3159.42,3159.42,3141.41,3075.04,3054.82,3011.85,2942,2948.96,2882.36,2965.18,2997.19,2842.21,2905.4,2801.4,2772.88,2678.8,2598.13,2433.45,2492.79,2636.72,2635.98,2635.98,2623.17,2670.95,2625.31,2502.35,2448.49,2243.07,2154.18,2088.62,2170.33,2108.62,2015.21,2067.51,1951.58,1945.8,1645.64,1708.08,1837.79,1782.9,1851.8,1763.12,1669.05,1747.2,1750.16,1842.39,2062.25,2134.48,2015.36,2023.29,1952.32,1919.8,1988.69,2094.62,1979.95,1773.64,1728.16,1643.49,2016.4,1869.72,1869.06,1869.35,1882.39,1789.35,1788.01,1788.01,1685.27,1762.83,1857.43,1922.39,2110.85,2117.73,2163.29,2090.18,2078.03,2127.59,2076.1,2039.73,2046.18,2109.88,2209.44,2358.49,2474.71,2575.53,2539.53,2592.57,2534.13,2546.94,2478.79,2526.35,2513.75,2513.75,2688.21,2643.83,2655.17,2566.5,2538.57,2550.27,2459.75,2108.99,2186.33,2285.89,2415.6,2418.12,2363.89,2409.82,2438.12,2343.45,2385.67,2385.67,2386.49,2582.94,2522.12,2426.42,2413.3,2397.38,2353.15,2227.59,2338.26,2336.04,2336.04,2177.44,2206.11,2191.81,2295.45,2322.41,2347.52,2302.19,2382.86,2366.12,2441.97,2433.38,2460.2,2463.53,2261.59,2341.3,2411.9,2379.38,2363.38,2283.59,2241.81,2290.93,2286.93,2369.82,2387.3,2441.97,2511.46,2524.87,2514.05,2485.9,2448.71,2482.79,2439.45,2399.38,2371.3,2518.72,2567.53,2605.09,2589.76,2562.94,2473.23,2473.23,2439.82,2474.86,2507.75,2598.94,2566.05,2570.28,2576.35,2732.06,2933.03,3037.48,3123.27,3154.67,3087.93,3156.23,3216.53,3154.6,3280.09,3136.38,3262.38,3283.2,3294.38,3403.58,3229.79,3184.08,3357.57,3208.23,3249.72,3226.38,3063.04,3229.05,3179.71,3223.49,3176.08,3254.31,3314.46,3278.68,3251.79,3325.94,3212.9,3351.42,3411.65,3418.76,3260.16,3382.09,3469.58,3290.98,3422.91,3303.2,3181.79,3298.16,3256.61,3189.79,2977.85,2995.33,3029.19,2972.37,2992.67,2927.77,2897.11,3094.82,3106.82,3160.01,3160.01,3186.6,3186.38,3179.71,3309.35,3367.06,3370.54,3256.31,3297.72,3344.24,3310.46,3399.87,3520.99,3628.92,3461.36,3580.7,3564.62,3620.4,3596.92,3595.73,3595.73,3520.1,3404.91,3366.31,3331.42,3245.12,3345.87,3207.27,3195.79,3228.31,3296.53,3325.79,3312.76,3253.49,3248.83,3240.9,3240.9,3105.71,3196.01,3328.76,3326.53,3223.86,3192.01,3196.16,3085.78,3188.38,3124.67,3125.78,3007.63,2942.44,3045.41,3091.41,3149.86,3172.53,3089.56,3092.3,3092.3,3041.85,3046.97,3049.85,3050.67,2961.85,3032.59,3092,3026.67,2981.7,2987.7,2907.03,3007.11,3004.22,2938.89,2953.33,2957.48,3021.04,2926.14,2897.92,2930.22,2957.7,2909.63,2817.18,2725.76,2821.25,2837.4,2859.03,2756.51,2680.35,2631.83,2753.84,2824.29,2671.17,2671.17,2613.61,2567.9,2542.72,2560.27,2584.94,2610.65,2697.91,2903.48,2880.88,2967.7,2907.55,2862.51,2870.59,2768.43,2787.54,2805.1,2785.47,2761.62,2827.03,2895.11,2907.63,2884.36,2953.7,3050.45,3173.12,3296.46,3210.9,3298.46,3283.87,3127.86,3037.11,2993.56,3090.97,3095.34,3155.79,3155.79,3211.94,3262.09,3274.98,3228.23,3080.74,3138.97,3138.67,3099.78,2896.44,3029.41,2938.52,2826.73,2956.81,3010.74,3045.71,2997.63,2936.29,2966.74,2966.74,3000.52,2826.88,2781.84,2778.8,2812.81,3050.82,3115.71,3150.53,2914.59,2914.59,3109.56,2984.59,2919.11,3011.63,3020.59,2924.29,2934.81,2922.07,2896.88,2821.18,2737.69,2807.03,2770.58,2368.19,2318.86,2290.63,2277.45,2209.89,2287.89,2305.37,2385.9,2424.93,2381.97,2367.01,2434.05,2451.08,2465.38,2426.12,2518.35,2535.46,2513.46,2495.46,2601.02,2556.64,2687.98,2584.94,2594.57,2561.76,2628.35,2583.46,2725.69,2637.83,2644.65,2788.06,2622.94,2622.94,2727.25,2724.65,2693.17,2707.1,2659.17,2641.46,2652.58,2712.73,2698.43,2780.14,2806.81,2815.84,2799.69,2756.51,2647.91,2613.76,2628.35,2623.17,2745.25,2805.55,2819.99,2798.73,2777.91,2834.95,2800.36,2779.62,2719.84,2684.87,2627.69,2726.5,2768.36,2862.88,2774.8,2757.32,2901.03,3018.37,2994.37,2987.55,2961.7,2991.41,2952,2853.4,2545.98,2653.61,2800.51,2813.32,2895.25,2944.22,2890.66,2813.03,2815.77,2842.51,2773.54,2561.76,2855.4,2849.62,2815.99,2815.99,2963.11,3064.82,3144.3,3145.27,3146.53,3042,2726.95,2701.61,2585.46,2576.94,2586.57,2685.84,2685.84,2685.84],"팔란티어 테크":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,100,99.58,96.84,95.05,104.21,105.26,105.26,104.74,104.11,99.68,98.32,104.32,102.21,100.74,97.58,96.84,101.89,99.89,104.74,115.26,114.21,113.16,106.63,110.95,110.53,112.84,125.05,145.58,154.42,147.37,168,153.47,166.32,167.68,187.89,188.42,199.79,191.05,221.47,250.74,305.79,305.79,291.16,285.37,270.21,236.95,252.95,251.05,304.63,300.95,280.32,284.63,286.32,286.74,278.21,272.84,286.63,273.37,300.11,295.16,302,292.11,292.11,269.79,259.58,264.21,247.89,246,258.95,247.79,263.16,265.26,272.95,275.58,268.42,262.32,269.89,269.89,280.21,277.26,273.47,342.95,381.37,372.32,410.53,375.37,370.32,357.47,326.53,334.32,337.37,358.42,379.47,401.79,375.79,348.53,335.89,335.89,293.05,285.05,264.95,305.26,294.74,281.58,277.79,252.21,251.58,261.16,257.68,248.32,260.32,252.11,237.05,255.37,260.53,281.37,283.37,282,269.58,265.37,252.42,256,254.95,244.84,230.32,237.68,237.68,228.74,232,245.16,242.84,242.84,246.74,244.95,241.05,246.42,253.05,245.68,267.58,249.47,243.68,236.53,230.95,229.26,238.21,240.63,246.42,253.79,251.37,251.05,246,242.53,234.74,227.79,222.63,211.47,207.89,194.42,212.74,198.84,193.37,211.37,215.37,223.58,217.58,216.95,218.42,223.37,226.11,232.84,238.95,241.58,241.58,242.74,257.37,248.74,252.95,257.47,256.63,254.42,254.11,259.68,263.16,256.95,261.05,267.89,267.05,267.58,267.37,276.53,279.26,281.89,288.21,280.32,277.47,260.21,257.26,257.26,259.79,240.95,242.95,245.16,241.58,236.32,226.95,226,224.95,226.74,233.47,237.05,232.32,229.58,232.95,228.21,237.47,233.47,228.53,232.63,234.11,234.74,237.05,229.68,241.37,241.26,235.26,262,262.11,257.89,252.32,266.11,254.32,252.74,261.26,264.21,256.32,261.79,270.63,271.16,277.26,275.79,279.05,280.42,280.42,281.05,269.26,275.05,276.63,271.89,276.42,285.05,301.37,302.21,279.47,280.21,288.74,302.84,300.63,289.16,266.74,258.11,253.05,256.11,243.89,244.32,248.21,249.79,247.37,247.68,249.37,254,256.32,252.63,255.37,259.89,254.95,260.84,257.16,267.47,268.63,263.79,269.89,272.42,279.58,272.84,274.95,278.63,273.68,281.58,255.26,237.05,242,240.32,246.42,243.47,236.74,226.32,225.37,217.37,216.74,222.21,222.21,221.37,221.79,217.37,204,207.26,199.79,197.89,204.84,208.63,202.21,199.37,193.68,196.21,198.53,193.05,200.63,189.05,198.95,198.74,199.26,199.26,199.37,195.47,191.26,196.74,191.68,195.05,191.26,178.53,176.21,174.32,173.68,177.79,176,168.53,168.53,168.53,157.58,153.26,153.89,142.42,141.05,137.47,134.21,129.26,133.79,144.32,149.47,140.21,131.05,136.21,136.63,138.42,146,142.74,138.21,139.58,149.16,147.05,123.89,116,116,110.32,109.79,124.53,120.74,124.74,128.21,126.95,119.37,115.37,116.95,116.21,122.63,124.95,119.89,110.53,113.37,124.11,129.68,134.95,132.53,139.68,138.74,140.95,136.53,141.26,149.47,146.11,144.53,145.58,154,146.21,136.84,135.16,133.68,133.26,131.16,135.79,130.74,130.74,127.89,135.89,134.63,129.79,125.89,127.47,117.05,111.16,115.26,109.47,113.05,111.05,115.58,106.53,99.79,78.53,76.74,70.63,77.26,87.79,84.63,88,84.32,87.47,85.05,84.32,79.47,83.79,88,93.16,93.16,91.37,89.05,97.89,94.11,94.53,96.11,96.63,91.37,86.95,80.42,82.32,85.47,80.74,86.74,86.74,91.68,94.84,99.58,107.26,101.26,98,97.16,95.47,97.58,97.58,106,103.16,107.16,107.05,100.63,99.89,97.68,93.68,95.16,95.05,98.32,106.42,110.42,103.58,101.89,98.95,105.47,106.63,108.95,110.21,114.95,117.89,119.16,120.53,103.37,97.37,100.95,99.16,104.32,104.32,102.53,99.26,96.32,89.58,84.95,84.32,85.26,88.63,83.58,82.21,82,81.26,78.84,77.89,77.89,76.63,77.79,79.26,82,84.32,78.74,80.32,84.32,81.89,82.74,80.21,80.95,77.58,77.89,79.26,80.32,83.58,85.05,85.58,86.74,89.05,88.63,89.16,85.79,84.84,84.63,84.95,85.05,79.26,83.58,85.89,83.26,84.63,87.26,87.05,91.16,90.21,90.53,90.95,92.53,91.05,86.53,85.05,83.47,73.89,75.89,73.47,80.42,88.53,85.26,87.79,84.84,80.21,77.79,75.68,76,77.58,77.58,76.63,75.37,74.53,78.95,82.74,80.63,75.68,73.58,74.42,74.95,74.84,76.74,78.95,77.37,73.79,72.63,66.84,66.42,68.42,66.53,66.21,66.21,63.16,63.89,67.37,67.58,67.58,67.26,69.26,66.53,67.37,68.42,70.53,73.47,73.79,73.26,73.26,74.42,72.63,70.84,73.89,77.68,73.89,76,76.21,79.47,77.58,81.89,86.32,94.63,88.53,87.47,87.68,86.53,83.68,79.05,80.11,97.05,106.42,102.21,96.84,96.84,89.16,88,86,85.16,84.53,82.53,80.95,83.89,87.68,87.16,87.16,85.58,80.95,77.37,82.84,83.05,83.16,84,82.95,85.05,88.95,86.42,87.68,86.32,84.63,84.21,86.53,85.79,88.95,88.21,87.89,84,85.16,85.16,88.32,90.63,87.68,90.32,92.74,92.63,91.89,89.37,85.79,86.11,85.26,81.47,81.47,82.32,81.58,81.89,79.89,79.58,77.68,78,81.47,100.53,104.63,104,100,100.21,99.68,107.89,123.58,123.26,124.63,133.05,128.74,135.16,143.68,143.68,154.84,154.84,153.05,152.84,160.42,162.74,154.63,159.89,158.11,164.74,168.42,167.47,174.74,171.58,171.58,166.21,154.11,147.89,147.68,146.74,153.79,160.84,160,161.37,163.37,163.37,165.26,159.26,161.47,171.58,173.58,174.63,176.21,172.63,183.16,190.32,190,180.32,172.95,171.79,174.21,172.95,170,187.47,208.84,210.42,199.68,196.95,191.58,189.37,179.37,160.53,162.21,162.21,165.47,161.79,162.63,148.95,151.58,152.63,154.42,161.05,148.84,152.95,154.11,162.11,171.89,157.68,159.79,159.79,160.11,161.05,160.11,159.26,166.21,164.11,164.21,166.63,161.37,162.74,159.47,155.16,147.37,148.74,149.68,146.95,156.32,166,168.42,167.16,156.84,165.58,166.42,174.84,185.37,187.37,188.63,188.84,182.74,182.74,187.79,181.05,179.58,169.58,170.53,175.16,164.11,160.95,158.63,154.63,155.79,157.05,189.16,198.84,195.16,197.89,194.63,192.32,207.05,207.47,209.89,210,208.11,215.68,224.63,208.42,207.26,207.26,202.11,200.84,207.47,208.84,211.05,213.37,193.68,192.63,180.32,181.26,187.05,187.05,184.21,188.11,191.68,191.58,187.79,188.95,181.58,185.16,183.26,183.26,186.11,183.89,184.84,180.74,174.53,169.37,171.05,168.21,175.47,172.53,176.74,175.58,176.42,176.42,174,172.53,172.63,176.63,185.26,182.42,176.32,173.26,172.11,179.89,176.21,169.37,171.89,179.16,176,230.21,248.42,258,256.63,263.68,252.74,265.16,267.47,257.26,257.26,246.32,239.37,248.32,241.79,248,258.21,257.05,264,262.42,253.05,250.63,275.37,278.53,274.11,266.84,260,263.16,257.16,247.26,252.63,250.53,258.63,257.79,254.53,258,262,258,242.21,242.21,240.63,239.16,238.95,236.63,241.68,242.11,240.11,236,240.42,238.63,230.53,230.32,224.32,222.42,215.47,220.74,227.79,227.26,228.53,237.05,240.32,231.26,232.84,237.37,245.58,265.37,225.26,226.95,222.53,216.84,220.42,225.68,228.11,227.89,229.05,227.58,223.58,222.84,218.11,221.16,221.16,221.58,220.42,228.74,228.21,224.42,232.63,241.68,250.42,245.37,243.47,251.05,250.21,244.95,248.11,263.37,271.79,271.79,269.05,250.95,254.32,258.53,253.68,265.47,266.63,272.42,271.89,272.11,272.11,286.63,291.58,288.32,299.16,290.95,295.47,301.79,301.79,297.05,301.47,300.84,299.58,303.26,280,280.32,286.11,285.05,277.58,283.05,274.53,260.42,253.58,279.89,277.05,308.21,315.89,309.26,319.89,326.32,328.63,337.68,342.11,340.21,342.53,336,334.53,324.74,324.63,319.58,326.32,331.37,331.37,321.16,322,317.47,319.26,364.21,365.89,366.84,367.47,374.63,382.21,383.68,382.95,387.68,391.58,399.47,388.42,390.74,390.53,387.79,391.58,383.79,394.63,413.05,421.16,409.37,436.32,454,458.11,458,456.84,446.63,441.37,442.11,452.32,449.47,452,448.32,458.53,472.21,473.37,472.95,459.89,437.47,441.26,435.89,538.21,584.53,588.21,614.63,634.11,630,638.95,622.95,692.32,644.84,662.95,653.89,645.89,677.37,680.53,692,695.26,695.26,706.11,698.84,746.95,735.26,756.53,803.58,762.74,746.21,763.26,770.53,800.74,797.37,783.05,752.74,781.16,847.89,849.37,867.16,867.16,864.63,832.42,812.42,796.11,791.47,840.95,799.16,736.74,718.21,718.21,708,684,693.79,717.26,728.84,755.47,755.47,769.16,809.16,831.37,831.37,794.11,844.53,839.58,854.95,868.32,881.47,1092.95,1066.95,1171.37,1166.84,1227.89,1185.47,1235.68,1241.16,1254.32,1254.32,1311.79,1179.58,1118.63,1066.84,954.53,924.63,940.11,892.32,893.89,878.11,888.42,948.74,846.95,893.79,804,821.58,880.53,838.11,907.79,919.47,883.05,906.32,919.89,957.47,1018.42,1015.79,971.37,948.32,903.68,888.42,891.37,920.53,880,779.05,819.37,813.89,968.53,932.53,932.11,974.95,1035.79,975.89,987.16,987.16,955.79,989.37,1061.26,1134.53,1187.16,1206.84,1221.89,1246.74,1223.16,1308.21,1302.84,1145.89,1162.95,1254.21,1234.74,1246.95,1348.42,1370.32,1348.63,1363.37,1329.79,1322,1269.26,1287.26,1298,1298,1298.84,1302.74,1287.58,1387.16,1389.89,1401.79,1368.53,1262.21,1344.42,1390.11,1398,1435.68,1423.05,1446.32,1488.53,1454.74,1473.26,1473.26,1445.26,1472.84,1507.68,1504.21,1518.42,1376.21,1434.95,1375.58,1390.74,1414.32,1414.32,1464.42,1470.63,1506.63,1500,1495.79,1570,1564,1588.53,1620.95,1616,1597.79,1569.16,1627.68,1630.11,1671.58,1661.89,1644.63,1669.58,1666.84,1623.89,1691.16,1823.89,1889.89,1917.89,1968,1922.95,1968.11,1940.74,1905.47,1864.95,1831.89,1660.53,1642.21,1644,1670.95,1654.42,1693.37,1649.68,1664.42,1649.58,1649.58,1653.58,1630.53,1643.58,1611.68,1643.16,1709.05,1755.16,1730.11,1804.53,1802.21,1792.21,1771.89,1862.84,1919.89,1887.68,1921.58,1890.11,1885.47,1869.16,1882.74,1920.21,1946.84,1968.95,1821.79,1889.79,1917.58,1932.21,1952.32,1846.74,1865.37,1892,1890.74,1874.95,1875.26,1911.47,1910.63,1847.26,1899.79,1943.47,1991.37,1995.79,2092.74,2047.89,2110.21,2180.84,2007.79,1977.89,1842.63,1872.95,2038,2010.11,1938.63,1812,1831.68,1802.63,1761.37,1741.26,1639.42,1630,1707.89,1721.58,1744.95,1744.95,1773.16,1763.05,1796.74,1853.47,1872.84,1913.26,1910.42,1914.11,1978,1974.11,1932.32,1928.95,1976.32,1866.21,1954.63,2035.58,2041.89,2043.47,2043.89,2043.89,1986.42,1938.74,1903.58,1871.05,1766.95,1832,1891.68,1912.42,1861.68,1868.32,1888.53,1883.79,1877.89,1863.89,1799.58,1799.58,1774,1740.32,1746.32,1785.26,1762.84,1744.21,1656.32,1598.53,1543.05,1555.37,1661.89,1468.84,1368.53,1430.53,1504.32,1468.53,1428.21,1359.26,1383.26,1383.26,1400.21,1425.05,1419.89,1423.58,1374.74,1356.21,1412.53,1430.95,1444.11,1528.11,1549.68,1612.53,1607.05,1654.32,1646.63,1590.95,1595.79,1615.79,1588.95,1607.58,1632.42,1608.11,1638.74,1586.11,1693.05,1629.26,1631.16,1553.26,1505.89,1447.89,1539.79,1542,1562.74,1562.74,1557.16,1579.68,1481.68,1373.58,1348,1393.37,1428.42,1496.32,1502.74,1540.95,1535.68,1536.53,1606.53,1490.21,1506.21,1506.32,1486.11,1452.32,1464.32,1516.53,1537.16,1430.63,1408.32,1442.63,1450.53,1440.95,1431.58,1368.95,1407.68,1410.42,1422.53,1423.79,1443.68,1446.47,1440.84,1440.84,1437.89,1394.84,1508.84,1647.79,1691.05,1601.79,1496.84,1491.58,1426.63,1436.53,1390.21,1370.63,1379.79,1347.26,1418,1402.63,1375.05,1352.32,1352.32,1257.89,1228.42,1194.74,1129.16,1188.74,1217.89,1228.11,1323.47,1361.05,1361.05,1395.16,1414.42,1391.79,1358.32,1334.63,1368.84,1407.58,1408,1415.16,1393.47,1419.47,1396.42,1311.26,1298.63,1293.89,1384.53,1300.32,1294.74,1286.95,1295.37,1322.63,1712.21,1667.68,1641.26,1810.63,1844.53,1841.47,1800.42,1884.32,1832,1816.32,1805.68,1844.11,1831.16,1894.11,1851.47,1818.21,1868.42,1957.16,1960.95,1961.89,1893.89,1783.79,1921.37,1835.05,1835.05,1792.63,1784.53,1745.89,1760.32,1824.32,1816.42,1835.16,1855.16,1869.89,1927.26,1947.26,2018.84,2027.26,1996.53,1973.47,1968.11,1968.95,2000.42,1986.84,1993.68,2021.79,2043.37,2092.42,2200.53,2200,2196.53,2115.47,2110.53,1958.21,2043.68,2027.37,2123.37,2065.16,2071.05,2093.05,2091.89,2071.68,2067.58,1938,1877.26,1846.32,1807.37,1631.47,1688.21,1781.05,1777.05,1814.74,1806.11,1768.32,1688.32,1648,1649.16,1617.68,1510.42,1677.47,1696.63,1722,1722,1812.32,1772.53,1900.53,1935.16,1913.37,1872.84,1869.05,1941.26,1983.26,1903.89,1892.95,1851.47,1851.47,1851.47]},"symbols":{"AMD":"AMD","EuroStoxx50":"^STOXX50E","HSCEI":"^HSCE","KOSPI200":"^KS200","Nikkei225":"^N225","S&P500":"^GSPC","SK하이닉스":"000660.KS","마이크론 테크놀로지":"MU","삼성전자":"005930.KS","어플라이드 머티어리얼즈":"AMAT","테슬라":"TSLA","팔란티어 테크":"PLTR"},"missing":[]}
};
